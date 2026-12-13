/**
 * @file gridRevealTree.ts
 * @description Rare UI grid-reveal 的分裂树与颜色取样：按面积对半分裂的格子、
 * 决定分裂先后的亮度细节重排，以及从已就绪图片取样平均色；纯计算，不绘制
 * @author TixXin
 * @since 2026-12-12
 */

/** 一格分裂树节点，坐标是 0–1 的相对值 */
export interface GridCell {
  x: number
  y: number
  w: number
  h: number
  r: number
  g: number
  b: number
  tone: number
  detail: number
  splitAt: number
  parent: GridCell | null
  kids: [GridCell, GridCell] | null
}

/** 分裂树：叶子全部在 branches 里，root 用于递归绘制 */
export interface GridTree {
  root: GridCell
  branches: GridCell[]
}

/** 等待期间的分裂上限，给图片抵达后的收拢留出空间 */
export const GRID_WAIT_CAP = 0.72
/** 自走进度永远逼近但到不了 1，慢图只会继续缓慢分裂 */
export const GRID_HOLD = 0.9
/** 照片完整淡入所需的毫秒数 */
export const GRID_COLOR_MS = 320
/** 一格从父格分开所占的进度区间 */
export const GRID_MORPH = 0.055
/** 最后一次分裂的位置 */
const LAST_SPLIT = 0.92
/** 开局就已经分开的格子数，第一帧不会是整块 */
const OPENING_CELLS = 4
/** 取样画布边长 */
const SAMPLE = 128

export const clamp01 = (n: number) => (n > 0 ? (n < 1 ? n : 1) : 0)
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

export function smoothstep(a: number, b: number, x: number) {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

/** 没有真实进度时按耗时自行推进，越到后面越慢 */
export function gridSelfPaced(elapsed: number, duration: number) {
  const span = duration > 0 ? duration : 1
  return GRID_HOLD * (1 - Math.exp(-elapsed / span))
}

function hash(x: number, y: number, z: number) {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453
  return n - Math.floor(n)
}

interface Box {
  x: number
  y: number
  w: number
  h: number
}

function makeCell(box: Box, parent: GridCell | null): GridCell {
  return {
    x: box.x,
    y: box.y,
    w: box.w,
    h: box.h,
    r: 0,
    g: 0,
    b: 0,
    tone: hash(box.x + 3.1, box.y + 1.7, box.w * 31.7),
    detail: 0,
    splitAt: 0,
    parent,
    kids: null,
  }
}

/**
 * 每次分裂面积最大的格子，格子数一格一格上涨，形状保持接近正方形；
 * cells 由显示面积决定，小缩略图不必跑满 180 格
 */
export function buildGridTree(aspect: number, cells: number): GridTree {
  const root = makeCell({ x: 0, y: 0, w: 1, h: 1 }, null)
  const leaves: GridCell[] = [root]
  const branches: GridCell[] = []
  const limit = Math.max(4, Math.round(cells))

  while (leaves.length < limit) {
    let pick = 0
    let widest = -1
    for (let i = 0; i < leaves.length; i++) {
      const cell = leaves[i]
      // 抖动只用来打破同样大小的平手
      const area = cell.w * aspect * cell.h * (1 + 0.12 * hash(cell.x, cell.y, 7.3))
      if (area > widest) {
        widest = area
        pick = i
      }
    }

    const parent = leaves.splice(pick, 1)[0]
    const wide = parent.w * aspect >= parent.h
    const half = wide ? parent.w / 2 : parent.h / 2
    const a = wide
      ? makeCell({ x: parent.x, y: parent.y, w: half, h: parent.h }, parent)
      : makeCell({ x: parent.x, y: parent.y, w: parent.w, h: half }, parent)
    const b = wide
      ? makeCell({ x: parent.x + half, y: parent.y, w: half, h: parent.h }, parent)
      : makeCell({ x: parent.x, y: parent.y + half, w: parent.w, h: half }, parent)

    parent.kids = [a, b]
    branches.push(parent)
    leaves.push(a, b)
  }

  const opening = Math.min(OPENING_CELLS, branches.length) - 1
  const rest = Math.max(1, branches.length - opening)
  // 开局的几次分裂排在 0 之前，第一帧那几格就已经分开
  branches.forEach((cell, i) => {
    cell.splitAt = i < opening ? -GRID_MORPH : (LAST_SPLIT * (i - opening + 1)) / rest
  })

  return { root, branches }
}

interface Sums {
  n: number
  r: number
  g: number
  b: number
  l: number
  l2: number
}

/** 求每个格子的平均色，以及决定分裂先后的亮度方差 */
function measureTree(root: GridCell, pixels: Uint8ClampedArray, size: number) {
  function gather(cell: GridCell): Sums {
    let sums: Sums
    if (cell.kids) {
      const a = gather(cell.kids[0])
      const b = gather(cell.kids[1])
      sums = { n: a.n + b.n, r: a.r + b.r, g: a.g + b.g, b: a.b + b.b, l: a.l + b.l, l2: a.l2 + b.l2 }
    } else {
      sums = { n: 0, r: 0, g: 0, b: 0, l: 0, l2: 0 }
      const x0 = Math.round(cell.x * size)
      const y0 = Math.round(cell.y * size)
      const x1 = Math.max(x0 + 1, Math.round((cell.x + cell.w) * size))
      const y1 = Math.max(y0 + 1, Math.round((cell.y + cell.h) * size))
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          const i = (y * size + x) * 4
          const r = pixels[i]
          const g = pixels[i + 1]
          const b = pixels[i + 2]
          const l = 0.299 * r + 0.587 * g + 0.114 * b
          sums.n++
          sums.r += r
          sums.g += g
          sums.b += b
          sums.l += l
          sums.l2 += l * l
        }
      }
    }
    const n = sums.n || 1
    cell.r = sums.r / n
    cell.g = sums.g / n
    cell.b = sums.b / n
    cell.detail = Math.max(0, sums.l2 / n - (sums.l / n) * (sums.l / n))
    return sums
  }
  gather(root)
}

/** 只调整次序、沿用原有时间槽，所以节奏不变、只是细节多的格子先分 */
function orderByDetail(branches: GridCell[], openedBefore: number) {
  const pending = branches.filter((cell) => cell.splitAt > openedBefore)
  if (pending.length < 2) return

  const slots = pending.map((cell) => cell.splitAt).sort((a, b) => a - b)
  const queue = pending.filter((cell) => !cell.parent || cell.parent.splitAt <= openedBefore)
  let next = 0
  while (queue.length && next < slots.length) {
    let pick = 0
    for (let i = 1; i < queue.length; i++) {
      if (queue[i].detail > queue[pick].detail) pick = i
    }
    const cell = queue.splice(pick, 1)[0]
    cell.splitAt = slots[next++]
    for (const kid of cell.kids ?? []) {
      if (kid.kids) queue.push(kid)
    }
  }
}

function coverRect(iw: number, ih: number, w: number, h: number) {
  const s = Math.max(w / iw, h / ih)
  return { dx: (w - iw * s) / 2, dy: (h - ih * s) / 2, dw: iw * s, dh: ih * s }
}

function containRect(iw: number, ih: number, w: number, h: number) {
  const s = Math.min(w / iw, h / ih)
  return { dx: (w - iw * s) / 2, dy: (h - ih * s) / 2, dw: iw * s, dh: ih * s }
}

/** 与容器 object-fit 对应的绘制矩形 */
export function fitRect(iw: number, ih: number, size: { w: number; h: number }, fit: 'cover' | 'contain') {
  return fit === 'contain' ? containRect(iw, ih, size.w, size.h) : coverRect(iw, ih, size.w, size.h)
}

/**
 * 从已经就绪的图片元素取样颜色；跨域且没有 CORS 头会污染画布，
 * 此时返回 false，网格保持灰阶、照片仍照常淡入
 */
export function readGridColors(
  tree: GridTree,
  image: HTMLImageElement,
  at: number,
  fit: 'cover' | 'contain' = 'cover',
): boolean {
  const iw = image.naturalWidth
  const ih = image.naturalHeight
  if (!iw || !ih) return false
  const buffer = document.createElement('canvas')
  buffer.width = SAMPLE
  buffer.height = SAMPLE
  const ctx = buffer.getContext('2d', { willReadFrequently: true })
  if (!ctx) return false

  const rect = fitRect(iw, ih, { w: SAMPLE, h: SAMPLE }, fit)
  ctx.drawImage(image, rect.dx, rect.dy, rect.dw, rect.dh)
  try {
    measureTree(tree.root, ctx.getImageData(0, 0, SAMPLE, SAMPLE).data, SAMPLE)
    orderByDetail(tree.branches, at)
    return true
  } catch {
    return false
  }
}
