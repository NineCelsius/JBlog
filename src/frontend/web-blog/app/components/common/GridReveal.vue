<!--
  @file GridReveal.vue
  @description 图片加载态：灰阶分格网格边等待边分裂，图片就绪后收拢并淡入真实照片
  （Rare UI grid-reveal 的 Vue 实现，供 CommonImageFrame 全站复用）
  @author TixXin
  @since 2026-12-12
-->
<template>
  <canvas
    ref="canvas"
    class="grid-reveal"
    :class="{ 'grid-reveal--contain': containsPhoto }"
    aria-hidden="true"
  />
</template>

<script setup lang="ts">
import {
  buildGridTree,
  gridSelfPaced,
  readGridColors,
  smoothstep,
  GRID_COLOR_MS,
  GRID_HOLD,
  GRID_WAIT_CAP,
  type GridTree,
} from '~/utils/gridRevealTree'
import { paintGrid, type GridScene } from '~/utils/gridRevealPaint'

const props = withDefaults(
  defineProps<{
    /** 正在加载或已就绪的图片元素：就绪后向它取样颜色，并把照片画在网格上 */
    image?: HTMLImageElement | null
    ready?: boolean
    /** 拿不到真实进度时的预估耗时（毫秒），越短分裂越快 */
    duration?: number
    /** 与容器一致的填充方式 */
    fit?: 'cover' | 'contain'
    /** 图片固有宽高比；contain 时网格只铺在照片将要出现的位置 */
    aspect?: number
  }>(),
  { image: null, ready: false, duration: 1600, fit: 'cover', aspect: undefined },
)
const emit = defineEmits<{ done: [] }>()
const { reducedMotion } = useMotionPreference()
const canvas = ref<HTMLCanvasElement | null>(null)

/** 第一帧就已经分开的进度，避免闪一下整块色板 */
const START_SPLIT = 0.2
/** 就绪后向 1 收敛、以及格子跟随目标的速率 */
const READY_SLEW = 11
const FOLLOW_SLEW = 8

let tree: GridTree | null = null
let scene: GridScene | null = null
let frameId = 0
let resizeObserver: ResizeObserver | null = null
let visibilityObserver: IntersectionObserver | null = null
let startedAt = 0
let loadedAt = -1
let elapsed = 0
let last = 0
let eased = START_SPLIT
let stopped = false
let finished = false

/** 结束动画：画布交给父级移除，真实图片随即显示 */
function finish() {
  if (finished) return
  finished = true
  stopped = true
  if (frameId) cancelAnimationFrame(frameId)
  frameId = 0
  emit('done')
}

function render(now: number) {
  if (!scene) return
  scene.dark = document.documentElement.classList.contains('dark')
  scene.fade = loadedAt < 0 ? 0 : smoothstep(0, GRID_COLOR_MS, now - loadedAt)
  paintGrid(scene)
}

/** contain 容器里网格只铺在照片将出现的位置，宽高按固有比例内切 */
const containsPhoto = computed(() => props.fit === 'contain' && !!props.aspect && props.aspect > 0)

function layout() {
  const element = canvas.value
  const host = element?.parentElement
  if (!element || !host || !containsPhoto.value) return
  const rect = host.getBoundingClientRect()
  const width = Math.min(rect.width, rect.height * (props.aspect as number))
  if (!(width > 0)) return
  element.style.width = `${Math.round(width)}px`
  element.style.height = `${Math.round(width / (props.aspect as number))}px`
}

function resize() {
  const element = canvas.value
  if (!element || !scene) return
  layout()
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const rect = element.getBoundingClientRect()
  const width = Math.max(1, Math.round(rect.width * dpr))
  const height = Math.max(1, Math.round(rect.height * dpr))
  scene.scale = dpr
  if (width === scene.width && height === scene.height) return
  scene.width = width
  scene.height = height
  element.width = width
  element.height = height
  // 改尺寸会清空画布，必须重画一帧
  render(performance.now())
}

function tick(now: number) {
  if (stopped || !scene) return
  frameId = requestAnimationFrame(tick)
  if (!last) last = now
  const delta = Math.min((now - last) / 1000, 0.05)
  last = now
  elapsed += delta
  scene.clock = elapsed

  const arrived = scene.image !== null
  // 自走进度只逼近上限，图片抵达才是真正的终点
  const target = arrived ? 1 : START_SPLIT + (GRID_WAIT_CAP - START_SPLIT) * (gridSelfPaced(elapsed * 1000, props.duration) / GRID_HOLD)
  const slew = arrived ? READY_SLEW : FOLLOW_SLEW
  eased += (target - eased) * (1 - Math.exp(-delta * slew))
  const wanted = Math.min(eased, arrived ? 1 : GRID_WAIT_CAP)
  scene.split += (wanted - scene.split) * (1 - Math.exp(-delta * FOLLOW_SLEW))
  render(now)

  if (arrived && eased > 0.995 && now - loadedAt > GRID_COLOR_MS) finish()

  // 迟迟不抵达时停在最后一帧，别让空转的帧率一直耗电
  if (!arrived && elapsed > 5) {
    if (frameId) cancelAnimationFrame(frameId)
    frameId = 0
  }
}

function start() {
  if (stopped || !scene) return
  last = 0
  if (frameId) cancelAnimationFrame(frameId)
  frameId = requestAnimationFrame(tick)
}

onMounted(() => {
  const element = canvas.value
  const ctx = element?.getContext('2d')
  // 已就绪、偏好减少动效、已有完整图或拿不到画布时直接交还，不闪一帧网格
  const cached = !!props.image?.complete && !!props.image.naturalWidth
  if (!element || !ctx || reducedMotion.value || props.ready || cached) {
    finish()
    return
  }
  // 先按 contain 缩到照片位置，再按实际盒子建分裂树
  layout()
  const rect = element.getBoundingClientRect()
  if (rect.width < 2 || rect.height < 2) {
    finish()
    return
  }

  // 格子数随显示面积走，缩略图不必跑满 180 格
  const cells = Math.min(180, Math.max(16, Math.round((rect.width * rect.height) / 1800)))
  tree = buildGridTree(rect.width / rect.height, cells)
  scene = {
    ctx,
    root: tree.root,
    width: 0,
    height: 0,
    scale: 1,
    dark: false,
    clock: 0,
    split: START_SPLIT,
    fade: 0,
    hasColors: false,
    image: null,
    fit: props.fit,
  }
  startedAt = performance.now()

  resize()
  if (typeof ResizeObserver === 'function') {
    resizeObserver = new ResizeObserver(resize)
    // contain 时画布尺寸由外层盒子决定，所以观察父级
    resizeObserver.observe(element.parentElement ?? element)
  }
  // 不在视口内就没有必要跑帧
  if (typeof IntersectionObserver === 'function') {
    visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start()
        else if (frameId) {
          cancelAnimationFrame(frameId)
          frameId = 0
        }
      },
      { rootMargin: '150px' },
    )
    visibilityObserver.observe(element)
  }
  start()
})

watch(
  () => props.ready,
  (ready) => {
    if (!ready || finished) return
    const image = props.image
    // 缓存命中、装上就就绪的图片不该被网格拖慢
    if (!scene || !tree || !image || !image.naturalWidth || performance.now() - startedAt < 120) {
      finish()
      return
    }
    scene.image = image
    loadedAt = performance.now()
    scene.hasColors = readGridColors(tree, image, scene.split, props.fit)
    // 等待过久已经停帧时重新跑起来，把收拢与淡入演完
    if (!frameId) start()
  },
  { flush: 'post' },
)

watch(reducedMotion, (reduced) => {
  if (reduced) finish()
})

onBeforeUnmount(() => {
  stopped = true
  if (frameId) cancelAnimationFrame(frameId)
  frameId = 0
  resizeObserver?.disconnect()
  visibilityObserver?.disconnect()
  scene = null
  tree = null
})
</script>

<style lang="scss" scoped>
.grid-reveal {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  // 盖住仍在加载的原图，收尾时随组件一起移除
  z-index: 1;
  pointer-events: none;

  // contain 容器：宽高由脚本按图像比例设定，永远居中
  &--contain {
    inset: 0;
    width: auto;
    height: auto;
    margin: auto;
  }
}
</style>
