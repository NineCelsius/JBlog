/**
 * @file useTheme.ts
 * @description 明暗主题切换组合式函数，用 View Transitions API 驱动七种切换动画预设
 * @author TixXin
 * @since 2025-03-17
 */
import type { ColorModeTransitionPreset, ThemeOption } from '~/features/appearance/types'
import { COLOR_MODE_OPTIONS, DEFAULT_COLOR_MODE_TRANSITION_PRESET } from '~/features/appearance/types'
import {
  buildThemeRevealFrames,
  isThemeRevealPreset,
  playThemeEffect,
  type ThemeEffectPoint,
  type ThemeRevealPreset,
} from '~/features/appearance/themeEffects'
import { hasColorMotion, runColorMotion } from '~/utils/colorMotion'

// View Transitions API 类型自 TS 5.6 起已内置于 DOM lib,无需本地声明

/** 重动效播放期间阻止第二次点击叠加前置动画 */
let revealInFlight = false
let revealTimer = 0

interface ThemeSwitchContext {
  preset: ColorModeTransitionPreset
  theme: ThemeOption
  event?: Event | null
  getValue: () => string
  apply: () => void
}

interface RevealAnimationInput {
  preset: ThemeRevealPreset
  origin: ThemeEffectPoint
  radius: number
  vw: number
  vh: number
  points: ThemeEffectPoint[]
  duration: number
}

/**
 * 解析指针原点，用于圆形展开动画的圆心定位（视口 CSS 像素）。
 * 优先级：
 *   1. Pointer/Mouse 的 `clientX/Y`（允许贴边为 0；仅当二者均为 0 时再走下方）
 *   2. 触发元素 `getBoundingClientRect` 中心（键盘激活按钮时常见 0,0）
 *   3. 视口中心 fallback
 */
function getEventOrigin(event?: Event | null): { x: number; y: number } {
  if (event && 'clientX' in event && 'clientY' in event) {
    const pe = event as PointerEvent | MouseEvent
    const cx = pe.clientX
    const cy = pe.clientY
    if (Number.isFinite(cx) && Number.isFinite(cy) && (cx !== 0 || cy !== 0)) {
      return { x: cx, y: cy }
    }
    const target = (pe.currentTarget ?? pe.target) as HTMLElement | null
    if (target && typeof target.getBoundingClientRect === 'function') {
      const rect = target.getBoundingClientRect()
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
    }
  }
  const vw = window.innerWidth
  const vh = window.innerHeight
  return { x: vw / 2, y: vh / 2 }
}

function isInstantSwitch() {
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    typeof document.startViewTransition !== 'function' ||
    document.visibilityState !== 'visible'
  )
}

function startInstant(ctx: ThemeSwitchContext) {
  runColorMotion({ doc: document, key: ctx.theme, preset: 'instant', apply: ctx.apply })
}

function createRevealAnimation(input: RevealAnimationInput) {
  const root = document.documentElement
  if (input.preset === 'droplet') {
    return root.animate(
      {
        clipPath: [
          `circle(0 at ${input.origin.x}px ${input.origin.y}px)`,
          `circle(${input.radius}px at ${input.origin.x}px ${input.origin.y}px)`,
        ],
      },
      {
        duration: input.duration,
        easing: 'cubic-bezier(0.32, 0.72, 0, 1)',
        pseudoElement: '::view-transition-new(root)',
        fill: 'forwards',
      },
    )
  }
  return root.animate(buildThemeRevealFrames(input.points, input.vw, input.vh), {
      duration: input.duration,
      easing: 'linear',
      pseudoElement: '::view-transition-new(root)',
      fill: 'forwards',
    },
  )
}

async function runReveal(ctx: ThemeSwitchContext, preset: ThemeRevealPreset) {
  const { x, y } = getEventOrigin(ctx.event)
  const vw = window.innerWidth || 1
  const vh = window.innerHeight || 1
  const radius = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y))
  const duration = preset === 'droplet' ? 820 : 920

  try {
    const points = await playThemeEffect(preset, { x, y })
    if (!points.length) {
      startInstant(ctx)
      revealInFlight = false
      return
    }
    runColorMotion({
      doc: document,
      key: ctx.theme,
      preset,
      apply: ctx.apply,
      animate: () => createRevealAnimation({ preset, origin: { x, y }, radius, vw, vh, points, duration }),
    })
    window.clearTimeout(revealTimer)
    revealTimer = window.setTimeout(() => {
      revealInFlight = false
    }, duration + 160)
  } catch {
    // 动效失败也必须完成主题切换，不能停在旧主题
    startInstant(ctx)
    revealInFlight = false
  }
}

function startClassic(ctx: ThemeSwitchContext) {
  const root = document.documentElement
  const { x, y } = getEventOrigin(ctx.event)
  const vw = window.innerWidth || 1
  const vh = window.innerHeight || 1
  const origin = `${(x / vw) * 100}% ${(y / vh) * 100}%`
  const radius = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y))
  const frames = [`circle(0 at ${origin})`, `circle(${radius}px at ${origin})`]
  const target = ctx.theme === 'system' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : ctx.theme
  const direction = ctx.getValue() === 'dark' && target === 'light' ? 'retract' : 'expand'
  const preset = ctx.preset === 'fade' ? 'fade' : ctx.preset === 'blur' ? 'blur' : 'circle'

  runColorMotion({
    doc: document,
    key: ctx.theme,
    preset,
    direction: preset === 'circle' ? direction : undefined,
    apply: ctx.apply,
    animate:
      preset === 'circle'
        ? () =>
            root.animate(
              { clipPath: direction === 'retract' ? [...frames].reverse() : frames },
              {
                duration: 320,
                easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
                pseudoElement:
                  direction === 'retract' ? '::view-transition-old(root)' : '::view-transition-new(root)',
                fill: 'forwards',
              },
            )
        : undefined,
  })
}

function switchTheme(ctx: ThemeSwitchContext) {
  const instant = isInstantSwitch()
  if (isThemeRevealPreset(ctx.preset)) {
    if (instant) startInstant(ctx)
    else if (!revealInFlight) {
      revealInFlight = true
      void runReveal(ctx, ctx.preset)
    }
    return
  }
  if (instant || ctx.preset === 'none') {
    startInstant(ctx)
    return
  }
  startClassic(ctx)
}

export function useTheme() {
  const colorMode = useColorMode()
  const themeOptions = COLOR_MODE_OPTIONS
  // 在setup中读取纯状态，事件回调不能再次创建包含媒体查询订阅的composable。
  const colorModeTransitionPreset = useState<ColorModeTransitionPreset>(
    'appearance-color-mode-transition-preset',
    () => DEFAULT_COLOR_MODE_TRANSITION_PRESET,
  )
  const currentPreference = computed(() => colorMode.preference as ThemeOption)

  /**
   * 切换明暗主题。不支持 View Transitions 或开启减少动效时，直接瞬间切换。
   * @param theme  目标主题（light / dark / system）
   * @param event  可选指针/点击事件，用于取动效原点（建议 pointerdown）
   */
  function setTheme(theme: ThemeOption, event?: Event | null) {
    if (!import.meta.client) {
      colorMode.preference = theme
      return
    }
    if (currentPreference.value === theme && !hasColorMotion(document)) return
    switchTheme({
      preset: colorModeTransitionPreset.value,
      theme,
      event,
      getValue: () => colorMode.value,
      apply: () => {
        colorMode.preference = theme
      },
    })
  }

  return {
    currentPreference,
    themeOptions,
    setTheme,
  }
}
