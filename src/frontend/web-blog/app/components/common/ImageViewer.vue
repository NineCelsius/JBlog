<!--
  @file ImageViewer.vue
  @description 图片查看器画面：移植 qiuye-ui image-viewer 的缩放、平移、触控与加载过渡，
              默认 scale 1.05、bounce 入场；配色与圆角走本站变量，供文章、图库、朋友圈、闪念与相册灯箱共用
-->
<template>
  <div
    ref="root"
    class="image-viewer"
    :class="[`image-viewer--${animation}`, { 'image-viewer--zoomed': zoom > 1, 'image-viewer--dragging': dragging }]"
    :style="rootStyle"
    @wheel.prevent="onWheel"
    @dblclick.stop.prevent="toggleZoom"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
    @dragstart.prevent
  >
    <CommonImageFrame
      class="image-viewer__frame"
      :style="frameStyle"
      :src="src"
      :alt="alt"
      :width="width"
      :height="height"
      :sizes="sizes"
      :max-height="maxHeight"
      fit="contain"
      loading="eager"
    />
  </div>
</template>
<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    src: string
    alt: string
    width?: number
    height?: number
    sizes?: string
    maxHeight?: string
    /** 悬停放大倍数，默认 1.05 */
    scale?: number
    /** 打开动画，默认 bounce */
    animation?: 'bounce' | 'fade'
  }>(),
  {
    width: undefined,
    height: undefined,
    sizes: undefined,
    maxHeight: '82vh',
    scale: 1.05,
    animation: 'bounce',
  },
)

const MAX_ZOOM = 5
const DOUBLE_CLICK_ZOOM = 2.2
const root = ref<HTMLElement | null>(null)
const zoom = ref(1)
const offset = reactive({ x: 0, y: 0 })
const dragging = ref(false)

const rootStyle = computed(() => ({ '--image-viewer-scale': String(props.scale) }))
const frameStyle = computed(() =>
  zoom.value === 1
    ? undefined
    : {
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom.value})`,
      },
)

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}
function reset() {
  zoom.value = 1
  offset.x = 0
  offset.y = 0
}
function applyZoom(next: number) {
  zoom.value = clamp(next, 1, MAX_ZOOM)
  if (zoom.value === 1) {
    offset.x = 0
    offset.y = 0
  }
}
function toggleZoom() {
  if (zoom.value > 1) reset()
  else applyZoom(DOUBLE_CLICK_ZOOM)
}
function onWheel(event: WheelEvent) {
  // 触控板与滚轮都按倍率缩放，向上放大；在 1 倍时向下滚动不会把查看器关掉
  applyZoom(zoom.value * (event.deltaY < 0 ? 1.2 : 1 / 1.2))
}

// 指针：单指在放大后拖动平移，双指捏合缩放；未放大时不拦截事件，父级滑动切换仍然可用
const pointers = new Map<number, { x: number; y: number }>()
let dragStart: { x: number; y: number; ox: number; oy: number } | null = null
let pinchStart: { distance: number; zoom: number } | null = null

function pointerDistance() {
  const [a, b] = [...pointers.values()]
  return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0
}
function onPointerDown(event: PointerEvent) {
  if (event.pointerType === 'mouse' && event.button !== 0) return
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
  if (pointers.size === 2) {
    dragging.value = false
    dragStart = null
    pinchStart = { distance: pointerDistance(), zoom: zoom.value }
    event.stopPropagation()
    return
  }
  if (zoom.value > 1) {
    dragging.value = true
    dragStart = { x: event.clientX, y: event.clientY, ox: offset.x, oy: offset.y }
    root.value?.setPointerCapture(event.pointerId)
    event.stopPropagation()
  }
}
function onPointerMove(event: PointerEvent) {
  if (!pointers.has(event.pointerId)) return
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
  if (pointers.size === 2 && pinchStart) {
    const distance = pointerDistance()
    if (pinchStart.distance > 0) applyZoom(pinchStart.zoom * (distance / pinchStart.distance))
    event.stopPropagation()
    return
  }
  if (dragging.value && dragStart) {
    offset.x = dragStart.ox + (event.clientX - dragStart.x)
    offset.y = dragStart.oy + (event.clientY - dragStart.y)
    event.stopPropagation()
  }
}
function onPointerUp(event: PointerEvent) {
  pointers.delete(event.pointerId)
  if (pointers.size < 2) pinchStart = null
  if (dragging.value) {
    dragging.value = false
    dragStart = null
    event.stopPropagation()
  }
}

watch(
  () => props.src,
  () => reset(),
)
</script>
<style scoped lang="scss">
.image-viewer {
  position: relative;
  // 入场动画只作用在容器上，结束后把缩放交回悬停与查看者自己的 transform
  animation: image-viewer-bounce 0.5s cubic-bezier(0.22, 1.2, 0.36, 1) both;

  &--fade {
    animation: image-viewer-fade 0.24s ease both;
  }

  &--zoomed {
    cursor: grab;

    .image-viewer__frame {
      transition: transform 0.24s ease;
    }
  }

  &--dragging {
    cursor: grabbing;

    .image-viewer__frame {
      transition: none;
    }
  }
}

.image-viewer__frame {
  display: block;
  max-width: 100%;
  border-radius: inherit;
  box-shadow: inherit;
  background: transparent;
  transform-origin: center center;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);

  // 鼠标悬停轻微放大，触屏不触发
  @media (hover: hover) and (pointer: fine) {
    .image-viewer:not(.image-viewer--zoomed):hover & {
      transform: scale(var(--image-viewer-scale, 1.05));
    }
  }
}

@keyframes image-viewer-bounce {
  0% {
    opacity: 0;
    transform: scale(0.92) translateY(10px);
  }
  60% {
    opacity: 1;
    transform: scale(1.015) translateY(0);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@keyframes image-viewer-fade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .image-viewer {
    animation: none;
  }

  .image-viewer__frame {
    transition: none;
  }
}
</style>
