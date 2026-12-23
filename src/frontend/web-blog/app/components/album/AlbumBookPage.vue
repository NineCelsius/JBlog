<!--
  @file AlbumBookPage.vue
  @description 相簿单页：纸张纹理、照片与页脚说明；左右页由父组件决定脊线阴影方向
-->
<template>
  <div class="album-book-page" :class="spine ? `album-book-page--${spine}` : undefined">
    <div class="album-book-page__inner">
      <div class="album-book-page__media">
        <CommonImageFrame
          :src="photo.src"
          :alt="photo.caption || $t('misc.album.detail.viewer')"
          fit="cover"
          :priority="priority"
          sizes="(max-width: 640px) 88vw, 360px"
        />
      </div>
      <footer class="album-book-page__footer">
        <span class="album-book-page__caption">{{ caption }}</span>
        <span class="album-book-page__number">{{ number }}</span>
      </footer>
    </div>
    <span class="album-book-page__dither" aria-hidden="true" />
  </div>
</template>
<script setup lang="ts">
import type { AlbumPhotoItem } from '~/features/album/types'

defineProps<{
  photo: AlbumPhotoItem
  caption: string
  number: string
  spine?: 'left' | 'right'
  priority?: boolean
}>()
</script>
<style scoped lang="scss">
.album-book-page {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--surface-1);
  color: var(--text-main);
}
.album-book-page__inner {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  padding: 0.75rem;
}
.album-book-page__media {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: hidden;
  border-radius: 0.55rem;
  background: var(--surface-2);
}
.album-book-page__media :deep(.image-frame) {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  /* 相簿页统一裁切，覆盖 ImageFrame 依原图比例写入的行内 aspect-ratio */
  aspect-ratio: auto !important;
}
.album-book-page__media :deep(img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.album-book-page__footer {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  justify-content: space-between;
  min-height: 1.5rem;
  padding: 0.45rem 0.15rem 0;
  color: var(--text-soft);
  font-size: 0.6875rem;
}
.album-book-page__caption {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.album-book-page__number {
  flex: 0 0 auto;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.08em;
}
.album-book-page__dither {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: radial-gradient(currentColor 0.5px, transparent 0.5px);
  background-size: 3px 3px;
  color: var(--text-main);
  opacity: 0.05;
}
.album-book-page--left {
  box-shadow: inset -12px 0 20px -16px var(--book-crease, rgb(0 0 0 / 55%));
}
.album-book-page--right {
  box-shadow: inset 12px 0 20px -16px var(--book-crease, rgb(0 0 0 / 55%));
}
@media (max-width: 640px) {
  .album-book-page__inner {
    padding: 0.5rem;
  }
  .album-book-page__footer {
    font-size: 0.625rem;
  }
}
</style>
