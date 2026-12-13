<!-- @file [id].vue @description 相册详情：封面信息、照片网格与灯箱；灯箱选中项由 URL photo 参数承载 -->
<template>
  <CommonPageFrame class="main-inner" :header-key="`album-${id}`">
    <template #header>
      <CommonPageHeader
        :title="album?.title || $t('misc.album.detail.title')"
        :subtitle="album?.description || ''"
        icon="lucide:images"
      >
        <template #action>
          <NuxtLink class="album-detail__back" to="/albums">{{ $t('misc.album.detail.back') }}</NuxtLink>
        </template>
      </CommonPageHeader>
    </template>
    <template #default>
      <CommonCustomScrollbar class="album-detail-body" viewport-class="album-detail-viewport" :show-back-to-top="false" primary>
        <CommonRequestFeedback
          v-if="pending || error"
          :pending="pending"
          :compact="photos.length > 0"
          :title="error?.message || $t('misc.album.detail.loading')"
          @retry="refresh()"
        />
        <template v-if="album">
          <p class="album-detail__meta">
            <span>{{ $t('misc.album.card.count', { count: album.photoCount }, album.photoCount) }}</span>
            <time v-if="album.publishedAt" :datetime="album.publishedAt">{{ formatDate(album.publishedAt) }}</time>
          </p>
          <CommonStateBlock
            v-if="!photos.length"
            icon="lucide:image-off"
            :title="$t('misc.album.detail.emptyTitle')"
            :description="$t('misc.album.detail.emptyDescription')"
          />
          <AlbumPhotoMasonry v-else :photos="photos" @open="open" />
        </template>
        <CommonStateBlock
          v-else-if="!pending && !error"
          icon="lucide:image-off"
          :title="$t('misc.album.detail.notFoundTitle')"
          :description="$t('misc.album.detail.notFoundDescription')"
          :action-label="$t('misc.album.detail.back')"
          action-href="/albums"
        />
      </CommonCustomScrollbar>
    </template>
    <template #overlays>
      <ClientOnly>
        <AlbumLightBox
          :photo="selectedPhoto"
          :can-previous="canPrevious"
          :can-next="canNext"
          @close="close"
          @move="move"
        />
      </ClientOnly>
    </template>
  </CommonPageFrame>
</template>
<script setup lang="ts">
const { t } = useI18n()
const route = useRoute()
const id = Number(route.params.id)
const { album, photos, pending, error, refresh, selectedPhoto, canPrevious, canNext, open, close, move } =
  await useAlbumDetail(id)
usePageSeo({
  title: () => album.value?.title || t('misc.album.detail.title'),
  description: () => album.value?.description || t('misc.album.detail.seoDescription'),
  type: 'website',
  image: () => album.value?.cover ?? photos.value[0]?.src,
  imageAlt: () => album.value?.title,
})
</script>
<style scoped lang="scss">
.album-detail-body {
  flex: 1;
  padding: 0;
}
:deep(.album-detail-viewport) {
  padding: 1.5rem 2rem 2rem;
}
.album-detail__back {
  color: var(--text-muted);
  font-size: 0.875rem;
  text-decoration: none;
}
.album-detail__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
  color: var(--text-soft);
  font-size: 0.8125rem;
  margin-bottom: 1rem;
}
@media (max-width: 640px) {
  :deep(.album-detail-viewport) {
    padding: 1rem;
  }
}
</style>
