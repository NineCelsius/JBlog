<!-- @file AlbumLightBox.vue @description 相册照片全屏灯箱：与朋友圈图片详情同款整屏遮罩、右上关闭与两侧切换，上一张/下一张仍走页面 URL -->
<template>
  <Teleport to="body">
    <Transition name="album-lightbox-fade">
      <div
        v-if="photo"
        ref="root"
        class="album-lightbox"
        role="dialog"
        aria-modal="true"
        tabindex="-1"
        :aria-label="photo.caption || $t('misc.album.detail.viewer')"
        @click.self="onOverlayClick"
        @pointerdown="onPointerDown"
        @pointerup="onPointerUp"
        @pointercancel="swipeStart = null"
        @keydown.left.stop.prevent="$emit('move', -1)"
        @keydown.right.stop.prevent="$emit('move', 1)"
      >
        <button
          type="button"
          class="album-lightbox__close"
          :aria-label="$t('misc.album.detail.close')"
          @click="$emit('close')"
        >
          <Icon name="lucide:x" size="24" />
        </button>
        <button
          v-if="canPrevious"
          type="button"
          class="album-lightbox__nav album-lightbox__nav--prev"
          :aria-label="$t('misc.album.detail.previous')"
          @click="$emit('move', -1)"
        >
          <Icon name="lucide:chevron-left" size="28" />
        </button>
        <div class="album-lightbox__content">
          <figure class="album-lightbox__panel">
            <CommonImageViewer
              :src="photo.srcLarge"
              :alt="photo.caption"
              :width="photo.width"
              :height="photo.height"
              max-height="82vh"
              sizes="100vw"
              class="album-lightbox__img"
            />
            <figcaption v-if="photo.caption || photoMeta" class="album-lightbox__caption">
              <span v-if="photo.caption">{{ photo.caption }}</span>
              <span v-if="photoMeta" class="album-lightbox__meta">{{ photoMeta }}</span>
            </figcaption>
          </figure>
        </div>
        <button
          v-if="canNext"
          type="button"
          class="album-lightbox__nav album-lightbox__nav--next"
          :aria-label="$t('misc.album.detail.next')"
          @click="$emit('move', 1)"
        >
          <Icon name="lucide:chevron-right" size="28" />
        </button>
      </div>
    </Transition>
  </Teleport>
</template>
<script setup lang="ts">
import type { AlbumPhotoItem } from '~/features/album/types'

const props = defineProps<{ photo: AlbumPhotoItem | null; canPrevious: boolean; canNext: boolean }>()
const emit = defineEmits<{ close: []; move: [offset: -1 | 1] }>()
const root = ref<HTMLElement | null>(null)
// 说明行与图库灯箱一致：拍摄时间、地点与器材按填写的字段拼在一起
const photoMeta = computed(() => {
  const photo = props.photo
  if (!photo) return ''
  return [photo.takenOn ? formatDate(photo.takenOn) : '', photo.location, photo.device].filter(Boolean).join(' · ')
})

// 整屏遮罩接管焦点：Esc 关闭、Tab 循环、背景隔离与关闭后回焦缩略图都交给模态栈
useModalFocus(() => !!props.photo, root, { close: () => emit('close') })

// 触摸与触控笔左右滑动切换：水平位移超过阈值且明显大于垂直位移才算，单击仍交给背景关闭
const SWIPE_MIN_PX = 48
const swipeStart = ref<{ x: number; y: number } | null>(null)
// 滑动结束浏览器仍会补一次 click，命中遮罩时不能当成“点空白关闭”
let swiped = false
function onPointerDown(event: PointerEvent) {
  swiped = false
  swipeStart.value = event.pointerType === 'mouse' ? null : { x: event.clientX, y: event.clientY }
}
function onPointerUp(event: PointerEvent) {
  const start = swipeStart.value
  swipeStart.value = null
  if (!start) return
  const dx = event.clientX - start.x
  const dy = event.clientY - start.y
  if (Math.abs(dx) < SWIPE_MIN_PX || Math.abs(dx) < Math.abs(dy) * 1.5) return
  swiped = true
  if (dx < 0 ? props.canNext : props.canPrevious) emit('move', dx < 0 ? 1 : -1)
}
function onOverlayClick() {
  if (swiped) {
    swiped = false
    return
  }
  emit('close')
}
// 切换照片后焦点留在灯箱内，读屏名称随片更新
watch(
  () => props.photo?.id,
  () => void nextTick(() => root.value?.focus({ preventScroll: true })),
)
</script>
<style scoped lang="scss">
.album-lightbox {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgb(0 0 0 / 92%);
  backdrop-filter: blur(4px);
  // 水平滑动交给切换逻辑，保留纵向滚动与双指缩放
  touch-action: pan-y pinch-zoom;
}

.album-lightbox__close {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border: none;
  border-radius: $radius-full;
  background: rgb(255 255 255 / 10%);
  color: #fff;
  cursor: var(--interaction-cursor, pointer);
  transition: background 0.2s;

  &:hover {
    background: rgb(255 255 255 / 20%);
  }

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}

.album-lightbox__nav {
  position: absolute;
  top: 50%;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  transform: translateY(-50%);
  border: none;
  border-radius: $radius-full;
  background: rgb(255 255 255 / 10%);
  color: #fff;
  cursor: var(--interaction-cursor, pointer);
  transition: background 0.2s;

  &:hover {
    background: rgb(255 255 255 / 25%);
  }

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
  }

  &--prev {
    left: 1.5rem;
  }

  &--next {
    right: 1.5rem;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}

.album-lightbox__content {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 72rem;
  max-height: 100%;
  // 空白处点击落到整屏遮罩上关闭，图片自身仍可交互（滑动、长按保存）
  pointer-events: none;
}

.album-lightbox__panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  max-height: 100%;
  margin: 0;
  pointer-events: none;
}

.album-lightbox__img {
  display: block;
  width: 100%;
  max-width: 100%;
  max-height: 82vh;
  border-radius: $radius-md;
  box-shadow: 0 25px 50px -12px rgb(0 0 0 / 50%);
  pointer-events: auto;
}

.album-lightbox__caption {
  display: grid;
  gap: 0.2rem;
  color: rgb(255 255 255 / 88%);
  text-align: center;
  font-size: 0.875rem;
}

.album-lightbox__meta {
  color: rgb(255 255 255 / 60%);
  font-size: 0.75rem;
}

.album-lightbox-fade-enter-active {
  transition: opacity 0.25s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}

.album-lightbox-fade-leave-active {
  transition: opacity 0.2s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}

.album-lightbox-fade-enter-from,
.album-lightbox-fade-leave-to {
  opacity: 0;
}

@media (max-width: 640px) {
  .album-lightbox {
    padding: 0.5rem;
  }

  .album-lightbox__close {
    top: 0.75rem;
    right: 0.75rem;
  }

  .album-lightbox__nav {
    width: 2.5rem;
    height: 2.5rem;

    &--prev {
      left: 0.5rem;
    }

    &--next {
      right: 0.5rem;
    }
  }
}
</style>
