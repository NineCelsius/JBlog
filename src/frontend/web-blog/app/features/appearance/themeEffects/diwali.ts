/**
 * @file diwali.ts
 * @description Diwali：烟花从切换点升空，在页面各处绽放；切换时从爆点扩散出新主题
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

const DURATION_MS = 1120
const GRAVITY = 150

interface Shell {
  tx: number
  ty: number
  launch: number
  flight: number
  burstAt: number
  burst: boolean
  prevX: number
  prevY: number
}

interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  born: number
  life: number
  size: number
}

interface Flash {
  x: number
  y: number
  born: number
}

function shellTargets(width: number, height: number, origin: ThemeEffectPoint) {
  const points: { x: number; y: number }[] = []
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      if (row === 1 && col === 1) continue
      const x = ((col + 0.5 + rand(-0.2, 0.2)) * width) / 3
      const y = ((row + 0.5 + rand(-0.2, 0.2)) * height) / 3
      if (Math.hypot(x - origin.x, y - origin.y) >= 90) points.push({ x, y })
    }
  }
  return points
}

function createShell(point: { x: number; y: number }, index: number, origin: ThemeEffectPoint): Shell {
  return {
    tx: point.x,
    ty: point.y,
    launch: index * 26 + rand(0, 24),
    flight: clamp(360 + Math.hypot(point.x - origin.x, point.y - origin.y) * 0.34, 380, 620),
    burstAt: 0,
    burst: false,
    prevX: origin.x,
    prevY: origin.y,
  }
}

function spawnBurst(shell: Shell, sparks: Spark[], flashes: Flash[]) {
  shell.burst = true
  flashes.push({ x: shell.tx, y: shell.ty, born: shell.burstAt })
  const count = 30 + Math.round(rand(0, 12))
  for (let index = 0; index < count; index++) {
    const angle = (index / count) * Math.PI * 2 + rand(-0.08, 0.08)
    const speed = rand(90, 250)
    sparks.push({
      x: shell.tx,
      y: shell.ty,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      born: shell.burstAt,
      life: rand(620, 960),
      size: rand(1.2, 2.6),
    })
  }
}

function drawRockets(
  ctx: CanvasRenderingContext2D,
  shells: Shell[],
  elapsed: number,
  origin: ThemeEffectPoint,
) {
  for (const shell of shells) {
    if (shell.burst || elapsed < shell.launch) continue
    const progress = clamp((elapsed - shell.launch) / shell.flight, 0, 1)
    const eased = 1 - Math.pow(1 - progress, 2)
    const x = origin.x + (shell.tx - origin.x) * eased
    const y = origin.y + (shell.ty - origin.y) * eased
    ctx.globalAlpha = 0.9
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(shell.prevX || origin.x, shell.prevY || origin.y)
    ctx.lineTo(x, y)
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(x, y, 2.4, 0, Math.PI * 2)
    ctx.fill()
    shell.prevX = x
    shell.prevY = y
  }
}

function drawFlashes(ctx: CanvasRenderingContext2D, flashes: Flash[], elapsed: number, color: string) {
  for (let index = flashes.length - 1; index >= 0; index--) {
    const flash = flashes[index]
    if (!flash) continue
    const progress = (elapsed - flash.born) / 260
    if (progress >= 1) {
      flashes.splice(index, 1)
      continue
    }
    const radius = 18 + 52 * easeOutCubic(progress)
    const gradient = ctx.createRadialGradient(flash.x, flash.y, 0, flash.x, flash.y, radius)
    gradient.addColorStop(0, color)
    gradient.addColorStop(0.35, color)
    gradient.addColorStop(1, 'transparent')
    ctx.globalAlpha = (1 - progress) * 0.38
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(flash.x, flash.y, radius, 0, Math.PI * 2)
    ctx.fill()
  }
}

function drawSparks(ctx: CanvasRenderingContext2D, sparks: Spark[], elapsed: number, color: string) {
  ctx.fillStyle = color
  for (let index = sparks.length - 1; index >= 0; index--) {
    const spark = sparks[index]
    if (!spark) continue
    const age = elapsed - spark.born
    if (age >= spark.life) {
      sparks.splice(index, 1)
      continue
    }
    const seconds = age / 1000
    const fade = 1 - age / spark.life
    const x = spark.x + spark.vx * seconds
    const y = spark.y + spark.vy * seconds + 0.5 * GRAVITY * seconds * seconds
    ctx.globalAlpha = fade
    ctx.beginPath()
    ctx.arc(x, y, spark.size * (0.6 + fade * 0.6), 0, Math.PI * 2)
    ctx.fill()
  }
}

async function animateDiwali(
  view: ThemeCanvas,
  shells: Shell[],
  origin: ThemeEffectPoint,
  color: string,
) {
  const { ctx, width, height } = view
  const sparks: Spark[] = []
  const flashes: Flash[] = []
  const startedAt = performance.now()
  await new Promise<void>((resolve) => {
    const frame = (now: number) => {
      const elapsed = now - startedAt
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = color
      ctx.strokeStyle = color
      for (const shell of shells) {
        if (!shell.burst && elapsed >= shell.burstAt) spawnBurst(shell, sparks, flashes)
      }
      drawRockets(ctx, shells, elapsed, origin)
      drawFlashes(ctx, flashes, elapsed, color)
      drawSparks(ctx, sparks, elapsed, color)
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

export async function playDiwali(origin: ThemeEffectPoint): Promise<ThemeEffectPoint[]> {
  const view = createThemeCanvas('theme-transition-fx--diwali')
  const targets = shellTargets(view.width, view.height, origin)
  const shells = targets.map((point, index) => {
    const shell = createShell(point, index, origin)
    shell.burstAt = shell.launch + shell.flight
    return shell
  })

  try {
    await animateDiwali(view, shells, origin, accentColor())
    const maxDistance = Math.hypot(view.width, view.height) || 1
    return targets.map((point) => ({
      x: point.x,
      y: point.y,
      delay: clamp(Math.hypot(point.x - origin.x, point.y - origin.y) / maxDistance, 0, 0.22),
    }))
  } finally {
    view.remove()
  }
}
