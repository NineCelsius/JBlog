/**
 * @file reveal.ts
 * @description 把落点列表编译成 View Transition 新主题层的 clip-path 关键帧；多个圆形按非零填充并集展开
 * @author TixXin
 * @since 2026-12-23
 */
import type { ThemeEffectPoint } from './overlay'
import { clamp } from './overlay'

const STEPS = 22

function easeInOutCubic(value: number) {
  return value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2
}

/** 一条顺时针圆弧，所有关键帧命令结构一致，浏览器才能连续插值 path() */
function circlePath(x: number, y: number, radius: number) {
  const r = Math.max(0.01, radius)
  return `M ${(x + r).toFixed(2)} ${y.toFixed(2)} a ${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(-2 * r).toFixed(2)} 0 a ${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(2 * r).toFixed(2)} 0 Z`
}

export function buildThemeRevealFrames(
  points: ThemeEffectPoint[],
  width: number,
  height: number,
): Keyframe[] {
  if (!points.length) return []
  const spots = points.map((point) => ({
    x: point.x,
    y: point.y,
    delay: clamp(point.delay ?? 0, 0, 0.8),
    radius: Math.hypot(Math.max(point.x, width - point.x), Math.max(point.y, height - point.y)) + 24,
  }))

  const frames: Keyframe[] = []
  for (let step = 0; step <= STEPS; step++) {
    const progress = step / STEPS
    const path = spots
      .map((spot) => {
        const local = clamp((progress - spot.delay) / Math.max(0.01, 1 - spot.delay), 0, 1)
        return circlePath(spot.x, spot.y, spot.radius * easeInOutCubic(local))
      })
      .join(' ')
    frames.push({
      offset: progress,
      clipPath: `path('${path}')`,
    })
  }
  return frames
}
