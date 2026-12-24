/**
 * @file index.ts
 * @description 主题切换三组重动效的统一入口；前置动效与揭示关键帧分文件维护
 * @author TixXin
 * @since 2026-12-23
 */
import { playDiwali } from './diwali'
import { playDroplet } from './droplet'
import type { ThemeEffectPoint } from './overlay'
import { playRain } from './rain'

export type { ThemeEffectPoint } from './overlay'
export { buildThemeRevealFrames } from './reveal'

export const THEME_REVEAL_PRESETS = ['droplet', 'rain', 'diwali'] as const
export type ThemeRevealPreset = (typeof THEME_REVEAL_PRESETS)[number]

export function isThemeRevealPreset(value: string): value is ThemeRevealPreset {
  return (THEME_REVEAL_PRESETS as readonly string[]).includes(value)
}

/** 播放切换前的页面动效，返回新主题快照开始扩散的落点 */
export function playThemeEffect(preset: ThemeRevealPreset, origin: ThemeEffectPoint) {
  switch (preset) {
    case 'rain':
      return playRain(origin)
    case 'diwali':
      return playDiwali(origin)
    case 'droplet':
    default:
      return playDroplet(origin)
  }
}
