/**
 * @file droplet.ts
 * @description Droplet：新主题的水滴从视口上方落到切换点，溅起涟漪后由圆形水幕铺开
 * @author TixXin
 * @since 2026-12-23
 */
import type { ThemeEffectPoint } from './overlay'
import { clamp, createThemeOverlay, nextFrame, wait } from './overlay'

const FALL_MS = 420
const SPLASH_MS = 260

export async function playDroplet(origin: ThemeEffectPoint): Promise<ThemeEffectPoint[]> {
  const x = clamp(origin.x, 24, Math.max(24, window.innerWidth - 24))
  const y = clamp(origin.y, 24, Math.max(24, window.innerHeight - 24))
  const overlay = createThemeOverlay('theme-transition-fx--drop')
  const drop = document.createElement('div')
  drop.className = 'theme-transition-fx__drop'
  drop.style.left = `${x}px`
  drop.style.top = `${y}px`
  drop.innerHTML = `
    <svg viewBox="0 0 24 32" aria-hidden="true">
      <path d="M12 0.5C12 0.5 2 12.6 2 21a10 10 0 0 0 20 0C22 12.6 12 0.5 12 0.5Z" fill="currentColor" />
      <ellipse cx="8.2" cy="20" rx="2" ry="3.6" transform="rotate(18 8.2 20)" fill="#fff" opacity="0.35" />
    </svg>`
  overlay.appendChild(drop)

  try {
    await nextFrame()
    drop.classList.add('is-falling')
    await wait(FALL_MS)
    drop.classList.add('is-hit')

    for (let index = 0; index < 2; index++) {
      const ripple = document.createElement('span')
      ripple.className = 'theme-transition-fx__ripple'
      ripple.style.left = `${x}px`
      ripple.style.top = `${y}px`
      ripple.style.animationDelay = `${index * 120}ms`
      overlay.appendChild(ripple)
    }

    await wait(SPLASH_MS)
    return [{ x, y }]
  } finally {
    overlay.remove()
  }
}
