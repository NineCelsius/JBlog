<!-- @file index.vue @description 相册列表，关键字与页码共享 URL，空态与失败可重试 -->
<template>
  <CommonPageFrame class="main-inner" header-key="albums">
    <template #header>
      <CommonPageHeader :title="$t('misc.album.page.title')" :subtitle="$t('misc.album.page.subtitle')" icon="lucide:images">
        <template #action>
          <CommonSearchBox
            v-model="keyword"
            :label="$t('misc.album.page.searchLabel')"
            :placeholder="$t('misc.album.page.searchPlaceholder')"
          />
        </template>
      </CommonPageHeader>
    </template>
    <template #default>
      <CommonCustomScrollbar class="albums-body" viewport-class="albums-viewport" :show-back-to-top="false" primary>
        <CommonRequestFeedback
          v-if="pending || error"
          :pending="pending"
          :compact="albums.length > 0"
          :title="error?.message || $t('misc.album.page.loading')"
          @retry="refresh()"
        />
        <p v-if="total" role="status" class="albums-result">
          {{ $t('misc.album.page.summary', { count: total, page: query.page }, total) }}
        </p>
        <CommonStateBlock
          v-if="!pending && !error && !albums.length"
          icon="lucide:images"
          :title="filtered ? $t('misc.album.empty.filteredTitle') : $t('misc.album.empty.title')"
          :description="filtered ? $t('misc.album.empty.filteredDescription') : $t('misc.album.empty.description')"
          :action-label="filtered ? $t('misc.album.page.clearFilters') : undefined"
          @action="clearFilters"
        />
        <AlbumCollection v-else :albums="albums" />
        <nav
          v-if="total !== null && (total > pageSize || query.page > 1)"
          class="albums-pagination"
          :aria-label="$t('misc.album.page.pagination')"
        >
          <button type="button" :disabled="pending || query.page <= 1" @click="changeQuery({ page: query.page - 1 })">
            {{ $t('misc.shared.prevPage') }}
          </button>
          <span>{{ query.page }} / {{ Math.max(1, Math.ceil(total / pageSize)) }}</span>
          <button
            type="button"
            :disabled="pending || query.page * pageSize >= total"
            @click="changeQuery({ page: query.page + 1 })"
          >
            {{ $t('misc.shared.nextPage') }}
          </button>
        </nav>
      </CommonCustomScrollbar>
    </template>
  </CommonPageFrame>
</template>
<script setup lang="ts">
const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const { query, albums, total, pageSize, pending, error, refresh, changeQuery } = await useAlbums()
usePageSeo({
  title: () => t('misc.album.page.title'),
  description: () => t('misc.album.page.seoDescription'),
  type: 'website',
  image: () => albums.value[0]?.cover ?? undefined,
  imageAlt: () => albums.value[0]?.title,
})
const keyword = computed({
  get: () => (typeof route.query.q === 'string' ? route.query.q : ''),
  set: (q: string) => {
    void router.replace({ path: '/albums', query: { ...route.query, q: q || undefined, page: undefined } })
  },
})
const filtered = computed(() => !!query.value.q)
function clearFilters() {
  void changeQuery({ q: undefined })
}
</script>
<style scoped lang="scss">
.albums-body {
  flex: 1;
  padding: 0;
}
:deep(.albums-viewport) {
  padding: 1.5rem 2rem 2rem;
}
.albums-result {
  color: var(--text-soft);
  font-size: 0.8125rem;
  margin-bottom: 1rem;
}
.albums-pagination {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
  justify-content: center;
  margin-top: 1.25rem;
}
.albums-pagination button {
  min-height: 44px;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: var(--surface-2);
  color: var(--text-main);
  font-size: 0.875rem;
}
.albums-pagination button:disabled {
  opacity: 0.5;
}
@media (max-width: 640px) {
  :deep(.albums-viewport) {
    padding: 1rem;
  }
}
</style>
