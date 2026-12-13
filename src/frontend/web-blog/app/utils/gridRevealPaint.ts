/**
 * @file gridRevealPaint.ts
 * @description 把 gridRevealTree 的分裂树画成一帧：递归插值父子矩形、只在内部边留缝、
 * 颜色随取样结果靠拢照片，最后按进度整幅淡入真实图片
 * @author TixXin
 * @since 2026-12-12
 */
import { GRID_MORPH, clamp01, easeOut, fitRect, mix, smoothstep, type GridCell } from '~/utils/gridRevealTree'

/** 一帧画布状态 */
export interface GridScene {
  ctx: CanvasRenderingContext2D
  root: GridCell
  width: number
  height: number
  scale: number
  dark: boolean
  clock: number
  split: number
  fade: number
  hasColors: boolean
  image: HTMLImageElement | null
  /** 与容器一致的填充方式，contain 时照片整幅落在盒内 */
  fit: 'cover' | 'contain'
}

/** 格间缝隙随进度出现与消失的范围 */
const GUTTER_FROM = 0.35
const GUTTER_TO = 0.75
/** 照片开始叠加的进度 */
const PHOTO_FROM = 0.93
/** 盖在缝隙下面的底色压暗量，缝隙越暗分格越清楚 */
const BACKDROP_SHADE = 0.8

function greyOf(tone: number, dark: boolean, clock: number) {
  // 深浅两侧都留出可辨的明暗差，否则格子贴在卡片底色上看不出来
  const base = dark ? 58 : 226
  const spread = dark ? 26 : 20
  return base + (tone - 0.5) * spread + Math.sin(clock * 1.5 + tone * 6.28) * 3
}

/** 取到颜色后网格渐变成照片的局部，没取到就保持灰阶 */
function shadeOf(scene: GridScene, grey: number, target: number) {
  const tint = scene.hasColors ? scene.fade : 0
  return Math.round(mix(grey, target, tint))
}

interface Patch {
  x: number
  y: number
  w: number
  h: number
  r: number
  g: number
  b: number
  tone: number
}

/** 单格留缝后的内框；落在画布边界的一侧不留缝 */
interface PatchEdges {
  x: number
  y: number
  innerW: number
  innerH: number
  onLeft: boolean
  onTop: boolean
  onRight: boolean
  onBottom: boolean
}

function patchEdges(patch: Patch, width: number, height: number, gutter: number): PatchEdges | null {
  // 对齐整像素，相邻格子之间不会留下接缝
  const x = Math.round(patch.x)
  const y = Math.round(patch.y)
  const w = Math.round(patch.x + patch.w) - x
  const h = Math.round(patch.y + patch.h) - y

  const onLeft = x <= 0
  const onTop = y <= 0
  const onRight = x + w >= width
  const onBottom = y + h >= height
  const left = onLeft ? 0 : gutter
  const top = onTop ? 0 : gutter
  const innerW = w - left - (onRight ? 0 : gutter)
  const innerH = h - top - (onBottom ? 0 : gutter)
  if (innerW <= 0 || innerH <= 0) return null
  return { x: x + left, y: y + top, innerW, innerH, onLeft, onTop, onRight, onBottom }
}

const cornerRadii = (edges: PatchEdges, radius: number) => [
  !edges.onLeft && !edges.onTop ? radius : 0,
  !edges.onRight && !edges.onTop ? radius : 0,
  !edges.onRight && !edges.onBottom ? radius : 0,
  !edges.onLeft && !edges.onBottom ? radius : 0,
]

function fillBackdrop(scene: GridScene) {
  const { ctx, root, width, height } = scene
  const base = greyOf(root.tone, scene.dark, scene.clock)
  const r = Math.round(shadeOf(scene, base, root.r) * BACKDROP_SHADE)
  const g = Math.round(shadeOf(scene, base, root.g) * BACKDROP_SHADE)
  const b = Math.round(shadeOf(scene, base, root.b) * BACKDROP_SHADE)
  // 缝隙透出的底色，比格子略暗，像凹进去的网格
  ctx.fillStyle = `rgb(${r},${g},${b})`
  ctx.fillRect(0, 0, width, height)
}

/** 绘制单个格子：只在内部边留缝，外轮廓保持完整画框 */
function createPainter(scene: GridScene) {
  const { ctx, width, height, split } = scene
  const soft = 1 - smoothstep(GUTTER_FROM, GUTTER_TO, split)
  const gutter = scene.scale * 1.25 * soft
  const rounded = soft > 0.01 && typeof ctx.roundRect === 'function'

  return (patch: Patch) => {
    const edges = patchEdges(patch, width, height, gutter)
    if (!edges) return

    const grey = greyOf(patch.tone, scene.dark, scene.clock)
    const r = shadeOf(scene, grey, patch.r)
    const g = shadeOf(scene, grey, patch.g)
    const b = shadeOf(scene, grey, patch.b)
    ctx.fillStyle = `rgb(${r},${g},${b})`

    if (!rounded) {
      ctx.fillRect(edges.x, edges.y, edges.innerW, edges.innerH)
      return
    }
    const radius = Math.min(edges.innerW, edges.innerH) * 0.12 * soft
    ctx.beginPath()
    ctx.roundRect(edges.x, edges.y, edges.innerW, edges.innerH, cornerRadii(edges, radius))
    ctx.fill()
  }
}

/** 子格从父格矩形出发，随时间分开到自己的位置 */
function createWalker(scene: GridScene, paint: (patch: Patch) => void) {
  const { width, height, split } = scene
  const walk = (cell: GridCell, patch: Patch) => {
    if (!cell.kids || split < cell.splitAt) {
      paint(patch)
      return
    }
    const t = easeOut(clamp01((split - cell.splitAt) / GRID_MORPH))
    for (const kid of cell.kids) {
      walk(kid, {
        x: mix(patch.x, kid.x * width, t),
        y: mix(patch.y, kid.y * height, t),
        w: mix(patch.w, kid.w * width, t),
        h: mix(patch.h, kid.h * height, t),
        r: mix(patch.r, kid.r, t),
        g: mix(patch.g, kid.g, t),
        b: mix(patch.b, kid.b, t),
        tone: mix(patch.tone, kid.tone, t),
      })
    }
  }
  return walk
}

function drawPhoto(scene: GridScene) {
  const { ctx, image } = scene
  if (!image) return
  const photo = scene.hasColors ? smoothstep(PHOTO_FROM, 1, scene.split) * scene.fade : scene.fade
  if (photo <= 0.002) return
  const rect = fitRect(
    image.naturalWidth || 1,
    image.naturalHeight || 1,
    { w: scene.width, h: scene.height },
    scene.fit,
  )
  ctx.globalAlpha = photo
  ctx.drawImage(image, rect.dx, rect.dy, rect.dw, rect.dh)
  ctx.globalAlpha = 1
}

/** 绘制一帧 */
export function paintGrid(scene: GridScene) {
  const { root, width, height } = scene
  fillBackdrop(scene)
  createWalker(scene, createPainter(scene))(root, {
    x: 0,
    y: 0,
    w: width,
    h: height,
    r: root.r,
    g: root.g,
    b: root.b,
    tone: root.tone,
  })
  drawPhoto(scene)
}
