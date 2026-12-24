/**
 * @file overlay.ts
 * @description 主题切换前置动效共用的全屏覆盖层、画布与基础工具；覆盖层只存在于切换前，不进入页面快照
 * @author TixXin
 * @since 2026-12-23
 */

/** 一个参与新主题揭示的落点；delay 为相对总时长的起跑延迟（0～1） */
export interface ThemeEffectPoint {
  x: number
  y: number
  delay?: number
}

export interface ThemeCanvas {
  root: HTMLDivElement
  canvas: HTMLCanvasElement
  ctx: CanvasRenderingContext2D
  width: number
  height: number
  remove: () => void
}

export function wait(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

export function nextFrame() {
  return new Promise<void>((resolve) => {
    requestAnimationFrame(() => resolve())
  })
}

export function rand(min: number, max: number) {
  return min + Math.random() * (max - min)
}

export function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value))
}

export function easeOutCubic(value: number) {
  return 1 - Math.pow(1 - value, 3)
}

/** 覆盖层固定覆盖视口，层级高于页面与浮层，但不接收指针事件 */
export function createThemeOverlay(modifier: string) {
  const root = document.createElement('div')
  root.className = `theme-transition-fx ${modifier}`
  root.setAttribute('aria-hidden', 'true')
  document.body.appendChild(root)
  return root
}

export function createThemeCanvas(modifier: string): ThemeCanvas {
  const root = createThemeOverlay(modifier)
  const canvas = document.createElement('canvas')
  canvas.className = 'theme-transition-fx__canvas'
  root.appendChild(canvas)
  const width = Math.max(1, window.innerWidth)
  const height = Math.max(1, window.innerHeight)
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    root.remove()
    throw new Error('主题切换动效无法创建画布')
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  return {
    root,
    canvas,
    ctx,
    width,
    height,
    remove: () => root.remove(),
  }
}

/** 读取站点强调色，暗色主题下也能与按钮和链接保持同一色系 */
export function accentColor() {
  const value = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()
  return value || '#5b7cfa'
}
