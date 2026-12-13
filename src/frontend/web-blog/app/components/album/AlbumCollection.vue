<!-- @file AlbumCollection.vue @description 相册列表的集合视图：列表、卡片、叠放三种排布共用一份 DOM，切换时按新位置补位并错峰淡入 -->
<template>
  <section class="album-collection" :class="`album-collection--${view}`">
    <div class="album-collection__bar">
      <div class="album-collection__tabs" role="tablist" :aria-label="$t('misc.album.detail.view.label')">
        <button
          v-for="option in viewOptions"
          :key="option.value"
          type="button"
          role="tab"
          class="album-collection__tab"
          :class="{ 'album-collection__tab--active': view === option.value }"
          :aria-selected="view === option.value"
          :data-focus-key="`album-view-${option.value}`"
          @click="setView(option.value)"
        >
          <Icon :name="option.icon" size="15" aria-hidden="true" />
          <span>{{ $t(option.label) }}</span>
        </button>
      </div>
    </div>

    <div class="album-collection__stage">
      <ul class="album-collection__items">
        <li
          v-for="(album, position) in orderedAlbums"
          :key="album.id"
          ref="itemRefs"
          class="album-collection__item"
          :data-album-id="album.id"
          :data-front="view === 'pack' && position === 0 ? 'true' : undefined"
          :style="itemStyle(position)"
        >
          <a
            :href="`/albums/${album.id}`"
            class="album-collection__card"
            :data-focus-key="`album-${album.id}`"
            :aria-label="cardLabel(album)"
            @click="handleCardClick($event, album)"
          >
            <span class="album-collection__media">
              <CommonImageFrame
                v-if="album.cover"
                :src="album.cover"
                :alt="album.title"
                fit="cover"
                sizes="(max-width: 640px) 45vw, 260px"
              />
              <span v-else class="album-collection__placeholder" aria-hidden="true">
                <Icon name="lucide:images" size="26" />
              </span>
              <span v-if="view === 'card'" class="album-collection__count">
                {{ $t('misc.album.card.count', { count: album.photoCount }, album.photoCount) }}
              </span>
            </span>
            <span v-if="view !== 'pack'" class="album-collection__meta">
              <span class="album-collection__title">{{ album.title }}</span>
              <span class="album-collection__sub">{{ metaText(album) }}</span>
              <span v-if="album.description" class="album-collection__desc">{{ album.description }}</span>
            </span>
          </a>
        </li>
      </ul>
      <p v-if="view === 'pack'" class="album-collection__pack-note">{{ packNote }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { AlbumItem } from '~/features/album/types'

type ViewMode = 'list' | 'card' | 'pack'

const props = defineProps<{ albums: AlbumItem[] }>()

// 视图偏好写进 Cookie：服务端首屏就能按上次选择渲染，进出相册详情返回列表时也不会跳回默认卡片
const viewCookie = useCookie<string>('album-view', {
  default: () => 'card',
  maxAge: 60 * 60 * 24 * 365,
  sameSite: 'lax',
})
function isViewMode(value: string | null | undefined): value is ViewMode {
  return value === 'list' || value === 'card' || value === 'pack'
}
const view = ref<ViewMode>(isViewMode(viewCookie.value) ? viewCookie.value : 'card')
// 说明行合成一段文本，详情页与列表用同一套「张数 · 日期」写法
const { t } = useI18n()
function metaText(album: AlbumItem) {
  const count = t('misc.album.card.count', { count: album.photoCount }, album.photoCount)
  return album.publishedAt ? `${count} · ${formatDate(album.publishedAt)}` : count
}
const viewOptions = [
  { value: 'list', icon: 'lucide:list', label: 'misc.album.detail.view.list' },
  { value: 'card', icon: 'lucide:layout-grid', label: 'misc.album.detail.view.card' },
  { value: 'pack', icon: 'lucide:layers', label: 'misc.album.detail.view.pack' },
] as const
// 叠放姿态沿用组件原稿：前两张左右错开，其余按奇偶轻旋转，形成牌堆厚度
const packPoses = [
  { rotate: -9, x: -34, y: 8 },
  { rotate: 8, x: 36, y: -10 },
] as const

const itemRefs = ref<HTMLElement[]>([])
// 叠放视图点一次把相册置顶、再点一次才进入：记住最前面那张，切走再回来也还是它
const frontCookie = useCookie<string>('album-pack-front', {
  default: () => '',
  maxAge: 60 * 60 * 24 * 365,
  sameSite: 'lax',
})
const packFrontId = ref<string>(frontCookie.value)
const orderedAlbums = computed(() => {
  if (view.value !== 'pack') return props.albums
  const start = props.albums.findIndex((album) => String(album.id) === packFrontId.value)
  if (start <= 0) return props.albums
  return [...props.albums.slice(start), ...props.albums.slice(0, start)]
})
const packNote = computed(() => {
  const titles = orderedAlbums.value.map((album) => album.title).filter(Boolean)
  const head = titles.slice(0, 3).join(' · ')
  return titles.length > 3 ? `${head} …` : head
})
// 牌堆最前面那张；没有显式置顶记录时就是排序里的第一张
const frontAlbumId = computed(() => (view.value === 'pack' ? String(orderedAlbums.value[0]?.id ?? '') : ''))
function cardLabel(album: AlbumItem) {
  if (view.value !== 'pack' || String(album.id) === frontAlbumId.value) return undefined
  return `${album.title} · ${t('misc.album.detail.view.toFront')}`
}
// 最前面一张摆正，后面几张沿用原稿姿态，按位置递减叠开
function itemStyle(position: number) {
  if (view.value !== 'pack') return undefined
  const depth = position - 1
  const pose =
    position === 0
      ? { rotate: 0, x: 0, y: 0 }
      : (packPoses[depth] ?? { rotate: depth % 2 === 0 ? -4 : 4, x: 0, y: 0 })
  return {
    zIndex: String(props.albums.length - position),
    '--pack-rotate': `${pose.rotate}deg`,
    '--pack-x': `${pose.x}px`,
    '--pack-y': `${pose.y}px`,
  }
}
function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
// 记录旧位置，DOM 更新后按位移补一帧，卡片从原位置滑到新位置并错峰淡入
function captureRects() {
  const rects = new Map<string, DOMRect>()
  if (prefersReducedMotion()) return rects
  for (const el of itemRefs.value) rects.set(el.dataset.albumId ?? '', el.getBoundingClientRect())
  return rects
}
function animateFrom(rects: Map<string, DOMRect>, duration = 320) {
  if (!rects.size) return
  itemRefs.value.forEach((el, position) => {
    el.animate([{ opacity: 0.4 }, { opacity: 1 }], {
      duration: 200,
      delay: position * 8,
      easing: 'ease-out',
      fill: 'backwards',
    })
    const from = rects.get(el.dataset.albumId ?? '')
    if (!from) return
    const to = el.getBoundingClientRect()
    const dx = from.left - to.left
    const dy = from.top - to.top
    if (!dx && !dy) return
    el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'translate(0, 0)' }], {
      duration,
      delay: position * 10,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      fill: 'backwards',
    })
  })
}
async function setView(next: ViewMode) {
  if (next === view.value) return
  const before = captureRects()
  view.value = next
  viewCookie.value = next
  await nextTick()
  animateFrom(before)
}
async function bringToFront(album: AlbumItem) {
  const id = String(album.id)
  if (id === packFrontId.value) return
  const before = captureRects()
  packFrontId.value = id
  frontCookie.value = id
  await nextTick()
  animateFrom(before, 360)
}
function handleCardClick(event: MouseEvent, album: AlbumItem) {
  // 叠放视图里，后排相册第一次点击只置顶，再点一次才进入
  if (view.value === 'pack' && String(album.id) !== frontAlbumId.value) {
    event.preventDefault()
    void bringToFront(album)
    return
  }
  // 交给浏览器处理新标签页、下载等原生行为
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
  event.preventDefault()
  void navigateTo(`/albums/${album.id}`)
}

</script>

<style scoped lang="scss">
.album-collection {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.album-collection__bar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
}
.album-collection__tabs {
  display: inline-flex;
  gap: 0.25rem;
  padding: 0.25rem;
  border: 1px solid var(--border);
  border-radius: $radius-full;
  background: var(--surface-2);
}
.album-collection__tab {
  display: inline-flex;
  gap: 0.375rem;
  align-items: center;
  min-height: 44px;
  border: 0;
  border-radius: $radius-full;
  padding: 0 0.875rem;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.8125rem;
  font-weight: 500;
  cursor: var(--interaction-cursor, pointer);
  transition: $transition-fast;
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
  &:hover {
    color: var(--text-main);
  }
  &:focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }
}
.album-collection__tab--active {
  background: var(--accent-action);
  color: #fff;
  &:hover {
    color: #fff;
  }
}
.album-collection__items {
  margin: 0;
  padding: 0;
  list-style: none;
}
.album-collection__item {
  min-width: 0;
}
.album-collection__card {
  display: flex;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 0.9rem;
  background: var(--surface-1);
  color: inherit;
  text-decoration: none;
  transition:
    transform 0.18s ease,
    border-color 0.18s ease;
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
  &:hover,
  &:focus-visible {
    border-color: var(--accent);
    transform: translateY(-2px);
  }
  &:focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }
}
.album-collection__media {
  position: relative;
  display: block;
  flex: 0 0 auto;
  overflow: hidden;
  background: var(--surface-2);
}
.album-collection__media :deep(.image-frame) {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  /* 集合统一裁切，覆盖 ImageFrame 依原图比例写入的行内 aspect-ratio */
  aspect-ratio: auto !important;
}
.album-collection__placeholder {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  color: var(--text-soft);
}
.album-collection__count {
  position: absolute;
  right: 0.55rem;
  bottom: 0.55rem;
  border-radius: $radius-full;
  padding: 0.15rem 0.55rem;
  background: rgb(0 0 0 / 55%);
  color: #fff;
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
}
.album-collection__meta {
  display: grid;
  gap: 0.3rem;
  min-width: 0;
}
.album-collection__title {
  color: var(--text-main);
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.album-collection__sub {
  display: flex;
  gap: 0.3rem;
  align-items: center;
  color: var(--text-soft);
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
}
.album-collection__desc {
  display: -webkit-box;
  margin: 0;
  overflow: hidden;
  color: var(--text-muted);
  font-size: 0.8125rem;
  line-height: 1.55;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
}
.album-collection--list .album-collection__items {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
}
.album-collection--list .album-collection__card {
  gap: 0.875rem;
  align-items: center;
  padding: 0.5rem;
}
.album-collection--list .album-collection__media {
  width: 6rem;
  height: 4.5rem;
  border-radius: 0.65rem;
}
.album-collection--list .album-collection__meta {
  flex: 1;
}
.album-collection--list .album-collection__desc {
  -webkit-line-clamp: 1;
  line-clamp: 1;
}
.album-collection--card .album-collection__items {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 15rem), 1fr));
  gap: 1rem;
}
.album-collection--card .album-collection__card {
  flex-direction: column;
}
.album-collection--card .album-collection__media {
  aspect-ratio: 4 / 3;
  width: 100%;
}
.album-collection--card .album-collection__meta {
  padding: 0.85rem 1rem 1rem;
}
.album-collection--pack {
  padding-bottom: 1.5rem;
}
.album-collection--pack .album-collection__items {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 16rem;
}
.album-collection--pack .album-collection__item {
  position: absolute;
}
.album-collection--pack .album-collection__card {
  width: 14rem;
  height: 14rem;
  border: 0;
  border-radius: 1.75rem;
  box-shadow: 0 18px 40px rgb(0 0 0 / 18%);
  transform: rotate(var(--pack-rotate, 0deg)) translate(var(--pack-x, 0), var(--pack-y, 0));
  transition: transform var(--motion-normal, 0.2s) ease;
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
  &:hover,
  &:focus-visible {
    transform: rotate(var(--pack-rotate, 0deg)) translate(var(--pack-x, 0), calc(var(--pack-y, 0px) - 8px));
  }
}
.album-collection--pack .album-collection__media {
  width: 100%;
  height: 100%;
  border-radius: inherit;
}
.album-collection__pack-note {
  margin: 0.75rem 0 0;
  color: var(--text-soft);
  font-size: 0.75rem;
  text-align: center;
  overflow-wrap: anywhere;
}
@media (max-width: 640px) {
  .album-collection--pack .album-collection__items {
    min-height: 12.5rem;
  }
  .album-collection--pack .album-collection__card {
    width: 11rem;
    height: 11rem;
  }
  .album-collection--list .album-collection__media {
    width: 5rem;
    height: 3.75rem;
  }
}
</style>
