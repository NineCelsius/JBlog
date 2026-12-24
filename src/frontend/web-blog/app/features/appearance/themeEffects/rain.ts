/**
 * @file rain.ts
 * @description Rain：雨滴斜落在旧页面上积成水洼；切换时从这些水洼同时扩散出新主题
 * @author TixXin
 * @since 2026-12-23
 */
import {
  accentColor,
  clamp,
  createThemeCanvas,
  easeOutCubic,
  rand,
  type ThemeCanvas,
  type ThemeEffectPoint,
} from './overlay'

const PUDDLE_COUNT = 18
const AMBIENT_COUNT = 56
const DURATION_MS = 760
const RIPPLE_MS = 280
const WIND_TAN = Math.tan((9 * Math.PI) / 180)

interface RainDrop {
  landX: number
  landY: number
  len: number
  width: number
  alpha: number
  spawn: number
  land: number
  puddle: boolean
  splashed: boolean
}

interface Ripple {
  x: number
  y: number
  born: number
  puddle: boolean
}

function stratified(count: number, width: number, height: number) {
  const cols = Math.max(1, Math.round(Math.sqrt((count * width) / height)))
  const rows = Math.max(1, Math.ceil(count / cols))
  const cells: { x: number; y: number }[] = []
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      cells.push({
        x: ((col + rand(0.18, 0.82)) * width) / cols,
        y: ((row + rand(0.18, 0.82)) * height) / rows,
      })
    }
  }
  return cells.sort(() => Math.random() - 0.5).slice(0, count)
}

function makeDrop(landX: number, landY: number, puddle: boolean, index: number): RainDrop {
  const depth = puddle ? rand(0.6, 1) : rand(0.15, 0.55)
  const speed = 1100 + 900 * depth
  const len = 16 + 34 * depth
  const spawn = puddle ? 120 + index * 12 + rand(0, 70) : rand(0, 480)
  const land = Math.max(spawn + 40, spawn + ((landY + len) / speed) * 1000)
  return {
    landX,
    landY,
    len,
    width: 0.9 + 1.2 * depth,
    alpha: 0.22 + 0.5 * depth,
    spawn,
    land,
    puddle,
    splashed: false,
  }
}

function drawPuddles(ctx: CanvasRenderingContext2D, drops: RainDrop[], elapsed: number, color: string) {
  ctx.fillStyle = color
  for (const drop of drops) {
    if (!drop.puddle || elapsed < drop.land) continue
    const progress = easeOutCubic(clamp((elapsed - drop.land) / 380, 0, 1))
    const radius = 3 + 14 * progress
    ctx.globalAlpha = 0.12 + 0.16 * drop.alpha
    ctx.beginPath()
    ctx.ellipse(drop.landX, drop.landY, radius, radius * 0.72, 0, 0, Math.PI * 2)
    ctx.fill()
  }
}

function drawStreaks(ctx: CanvasRenderingContext2D, drops: RainDrop[], elapsed: number, color: string) {
  ctx.strokeStyle = color
  ctx.lineCap = 'round'
  for (const drop of drops) {
    if (elapsed < drop.spawn || elapsed >= drop.land) continue
    const progress = clamp((elapsed - drop.spawn) / Math.max(1, drop.land - drop.spawn), 0, 1)
    const y = -drop.len + (drop.landY + drop.len) * progress
    const x = drop.landX - WIND_TAN * (drop.landY - y)
    ctx.globalAlpha = drop.alpha
    ctx.lineWidth = drop.width
    ctx.beginPath()
    ctx.moveTo(x - WIND_TAN * drop.len, y - drop.len)
    ctx.lineTo(x, y)
    ctx.stroke()
  }
}

function markLandings(drops: RainDrop[], ripples: Ripple[], elapsed: number) {
  for (const drop of drops) {
    if (drop.splashed || elapsed < drop.land) continue
    drop.splashed = true
    ripples.push({ x: drop.landX, y: drop.landY, born: drop.land, puddle: drop.puddle })
  }
}

function drawRipples(ctx: CanvasRenderingContext2D, ripples: Ripple[], elapsed: number, color: string) {
  ctx.strokeStyle = color
  ctx.lineWidth = 1.1
  for (let index = ripples.length - 1; index >= 0; index--) {
    const ripple = ripples[index]
    if (!ripple) continue
    const progress = (elapsed - ripple.born) / RIPPLE_MS
    if (progress >= 1) {
      ripples.splice(index, 1)
      continue
    }
    const radius = 2 + (ripple.puddle ? 22 : 13) * easeOutCubic(progress)
    ctx.globalAlpha = (1 - progress) * 0.5
    ctx.beginPath()
    ctx.ellipse(ripple.x, ripple.y, radius, radius * 0.68, 0, 0, Math.PI * 2)
    ctx.stroke()
  }
}

async function animateRain(view: ThemeCanvas, drops: RainDrop[], color: string) {
  const { ctx, width, height } = view
  const ripples: Ripple[] = []
  const startedAt = performance.now()
  await new Promise<void>((resolve) => {
    const frame = (now: number) => {
      const elapsed = now - startedAt
      ctx.clearRect(0, 0, width, height)
      drawPuddles(ctx, drops, elapsed, color)
      markLandings(drops, ripples, elapsed)
      drawStreaks(ctx, drops, elapsed, color)
      drawRipples(ctx, ripples, elapsed, color)
      ctx.globalAlpha = 1
      if (elapsed >= DURATION_MS) {
        resolve()
        return
      }
      requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame)
  })
}

export async function playRain(origin: ThemeEffectPoint): Promise<ThemeEffectPoint[]> {
  const view = createThemeCanvas('theme-transition-fx--rain')
  const puddles = stratified(PUDDLE_COUNT, view.width, view.height)
  const drops = puddles.map((point, index) => makeDrop(point.x, point.y, true, index))
  for (let index = 0; index < AMBIENT_COUNT; index++) {
    drops.push(makeDrop(rand(0, view.width), rand(0, view.height), false, index))
  }

  try {
    await animateRain(view, drops, accentColor())
    const maxDistance = Math.hypot(view.width, view.height) || 1
    return puddles.map((point) => ({
      x: point.x,
      y: point.y,
      delay: clamp(Math.hypot(point.x - origin.x, point.y - origin.y) / maxDistance, 0, 0.28),
    }))
  } finally {
    view.remove()
  }
}
