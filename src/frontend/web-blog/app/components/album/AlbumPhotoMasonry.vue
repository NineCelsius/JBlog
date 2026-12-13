<!-- @file AlbumPhotoMasonry.vue @description 相册内照片瀑布流：按容器宽度自适应列数并稳定分列，位置变化沿缓出曲线滑动，点击交给父组件打开灯箱 -->
<template>
  <div ref="root" class="album-masonry" :class="{ 'album-masonry--ready': measured }" :style="rootStyle">
    <ul class="album-masonry__list">
      <li
        v-for="(photo, index) in photos"
        :key="photo.id"
        class="album-masonry__item"
        :style="itemStyle(photo, index)"
      >
        <button
          type="button"
          class="album-masonry__card"
          :aria-label="photo.caption || $t('misc.album.detail.openPhoto')"
          :data-focus-key="`album-photo-${photo.id}`"
          @click="$emit('open', photo)"
        >
          <CommonImageFrame
            :src="photo.src"
            :alt="photo.caption"
            :width="photo.width"
            :height="photo.height"
            fit="cover"
            sizes="(max-width: 640px) 50vw, 260px"
          />
          <span v-if="photo.caption" class="album-masonry__caption">{{ photo.caption }}</span>
        </button>
      </li>
    </ul>
  </div>
</template>
<script setup lang="ts">
import type { AlbumPhotoItem } from '~/features/album/types'

const props = defineProps<{ photos: AlbumPhotoItem[] }>()
defineEmits<{ open: [photo: AlbumPhotoItem] }>()

// 与上游组件同一套排布口径：最小列宽决定列数，向上取整到上限，列间距统一
const MIN_COLUMN_WIDTH = 190
const MAX_COLUMNS = 4
// 手机竖屏按两列展示：容器窄于这个宽度时不再按最小列宽算，否则会掉成单列
const NARROW_MAX_WIDTH = 600
const NARROW_COLUMNS = 2
const COLUMN_GAP = 12
const ROW_GAP = 12
// 缺尺寸的照片按 4:3 摆，避免首屏和加载完成后高度跳变
const FALLBACK_RATIO = 4 / 3

const root = ref<HTMLElement | null>(null)
const width = ref(0)
const height = ref(0)
const measured = ref(false)
// key 为照片 id，值为该照片的左上角位置与列宽
const positions = shallowRef<Record<number, { x: number; y: number; w: number }>>({})
// 记住每张照片落在哪一列：列数不变时沿用旧列，插入、筛选只影响新增项与下方位置
const lanes = new Map<number, number>()
let laneColumns = 0
let observer: ResizeObserver | null = null

const rootStyle = computed(() => (measured.value ? { height: `${height.value}px` } : undefined))

function photoHeight(photo: AlbumPhotoItem, columnWidth: number) {
  const ratio = photo.width && photo.height ? photo.width / photo.height : FALLBACK_RATIO
  // 卡片上下各 1px 边框，计入高度才能让相邻两项的间距准确
  return Math.round((columnWidth / ratio + 2) * 100) / 100
}

function shortestLane(cursors: number[]) {
  let lane = 0
  for (let index = 1; index < cursors.length; index += 1) {
    // 高度相差不到半像素视为并列，取最左的一列
    if (cursors[index] < cursors[lane] - 0.5) lane = index
  }
  return lane
}

function columnCount(available: number) {
  const fit = Math.max(1, Math.floor((available + COLUMN_GAP) / (MIN_COLUMN_WIDTH + COLUMN_GAP)))
  // 窄屏固定两列；只有一张照片时铺满一行，避免半宽卡片悬在左侧
  if (available <= NARROW_MAX_WIDTH) return Math.min(NARROW_COLUMNS, Math.max(1, props.photos.length || 1))
  return Math.min(MAX_COLUMNS, fit)
}

function relayout() {
  const available = width.value
  if (available <= 0) return
  const columns = columnCount(available)
  const columnWidth = (available - COLUMN_GAP * (columns - 1)) / columns
  if (laneColumns !== columns) {
    lanes.clear()
    laneColumns = columns
  }
  const cursors = new Array<number>(columns).fill(0)
  const next: Record<number, { x: number; y: number; w: number }> = {}
  for (const photo of props.photos) {
    let lane = lanes.get(photo.id)
    if (lane === undefined || lane >= columns) lane = shortestLane(cursors)
    lanes.set(photo.id, lane)
    next[photo.id] = {
      x: Math.round(lane * (columnWidth + COLUMN_GAP) * 100) / 100,
      y: Math.round(cursors[lane] * 100) / 100,
      w: Math.round(columnWidth * 100) / 100,
    }
    cursors[lane] += photoHeight(photo, columnWidth) + ROW_GAP
  }
  positions.value = next
  height.value = Math.max(0, Math.max(...cursors) - ROW_GAP)
  measured.value = true
}

function measure() {
  const element = root.value
  if (!element) return
  const style = getComputedStyle(element)
  const next =
    element.clientWidth - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0)
  if (next <= 0 || Math.abs(next - width.value) < 0.5) return
  width.value = next
  relayout()
}

function itemStyle(photo: AlbumPhotoItem, index: number) {
  const position = positions.value[photo.id]
  if (!measured.value || !position) return { '--album-masonry-index': String(index) }
  return {
    width: `${position.w}px`,
    transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
    '--album-masonry-index': String(index),
  }
}

onMounted(() => {
  measure()
  if (typeof ResizeObserver !== 'undefined' && root.value) {
    observer = new ResizeObserver(() => measure())
    observer.observe(root.value)
  }
})
onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
})
watch(
  () => props.photos,
  () => relayout(),
  { flush: 'post' },
)
</script>
<style scoped lang="scss">
.album-masonry {
  position: relative;
  transition: height 0.4s cubic-bezier(0.22, 1.12, 0.36, 1);
}
.album-masonry__list {
  position: relative;
  margin: 0;
  padding: 0;
  list-style: none;
}
// 首帧还没有测量结果（服务端渲染、脚本未就绪）：先用多列流占位，和最终瀑布流接近，避免空白
.album-masonry:not(.album-masonry--ready) .album-masonry__list {
  columns: 190px;
  column-gap: 0.75rem;
}
.album-masonry:not(.album-masonry--ready) .album-masonry__item {
  break-inside: avoid;
  margin-bottom: 0.75rem;
}
// 手机竖屏占位同样是两列，脚本测量前后不跳列
@media (max-width: 640px) {
  .album-masonry:not(.album-masonry--ready) .album-masonry__list {
    columns: 2;
  }
}
.album-masonry--ready .album-masonry__item {
  position: absolute;
  top: 0;
  left: 0;
  transition:
    transform 0.5s cubic-bezier(0.22, 1.12, 0.36, 1),
    width 0.3s ease;
}
.album-masonry__card {
  position: relative;
  display: block;
  width: 100%;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  padding: 0;
  background: var(--surface-2);
  cursor: var(--interaction-cursor, pointer);
  animation: album-masonry-enter 0.55s cubic-bezier(0.22, 0.9, 0.32, 1) both;
  animation-delay: calc(min(var(--album-masonry-index, 0), 12) * 35ms);
}
.album-masonry__card:hover :deep(img),
.album-masonry__card:focus-visible :deep(img) {
  transform: scale(1.04);
}
.album-masonry__card :deep(img) {
  transition: transform 0.25s ease;
}
.album-masonry__caption {
  position: absolute;
  inset: auto 0 0;
  padding: 0.4rem 0.6rem;
  background: linear-gradient(transparent, rgb(0 0 0 / 65%));
  color: #fff;
  font-size: 0.75rem;
  text-align: start;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
@keyframes album-masonry-enter {
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
@media (prefers-reduced-motion: reduce) {
  .album-masonry,
  .album-masonry--ready .album-masonry__item {
    transition: none;
  }
  .album-masonry__card {
    animation: none;
  }
}
</style>
