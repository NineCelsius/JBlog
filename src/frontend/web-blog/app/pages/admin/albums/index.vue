<!-- @file index.vue @description 相册管理列表：状态筛选、搜索、排序调整、发布/撤回与删除 -->
<template>
  <section class="admin-albums">
    <AdminPageHeader :title="$t('admin-media.albumList.title')" :intro="$t('admin-media.albumList.intro')">
      <template #actions>
        <button type="button" class="admin-btn admin-btn--primary" @click="openCreate">{{
          $t('admin-media.albumList.create')
        }}</button>
        <NuxtLink class="admin-btn admin-btn--ghost" to="/albums">{{ $t('admin-media.albumList.viewPublic') }}</NuxtLink>
      </template>
    </AdminPageHeader>
    <ClientOnly>
      <template v-if="isLoggedIn">
        <div class="admin-card admin-toolbar admin-albums__filters">
          <label>
            {{ $t('admin-media.albumList.search') }}
            <input
              :value="query.q ?? ''"
              :aria-label="$t('admin-media.albumList.search')"
              maxlength="200"
              @change="filter({ q: ($event.target as HTMLInputElement).value || undefined })"
            />
          </label>
          <label>
            {{ $t('admin-media.albumList.status') }}
            <select
              :value="query.status"
              :aria-label="$t('admin-media.albumList.statusFilter')"
              @change="filter({ status: ($event.target as HTMLSelectElement).value })"
            >
              <option value="all">{{ $t('admin-media.albumList.allStatuses') }}</option>
              <option value="draft">{{ $t('admin-media.albumList.statusLabel.draft') }}</option>
              <option value="published">{{ $t('admin-media.albumList.statusLabel.published') }}</option>
              <option value="withdrawn">{{ $t('admin-media.albumList.statusLabel.withdrawn') }}</option>
            </select>
          </label>
        </div>
        <p v-if="notice" class="admin-albums__notice" role="status">{{ notice }}</p>
        <p v-if="error" class="admin-albums__error" role="alert">{{ error }}</p>
        <p v-if="stale" class="admin-albums__notice">{{ $t('admin-media.albumList.stale') }}</p>
        <AdminListSkeleton v-if="pending && !data" :label="$t('admin-media.albumList.loading')" :rows="4" />
        <AdminEmptyState
          v-else-if="data && !data.items.length"
          icon="lucide:images"
          :title="$t('admin-media.albumList.empty')"
        />
        <ul v-else-if="data" class="admin-albums__list">
          <li v-for="album in data.items" :key="album.id" class="admin-albums__item">
            <div class="admin-albums__thumb">
              <CommonImageFrame v-if="album.cover" :src="album.cover" :alt="album.title" fit="cover" sizes="120px" />
              <span v-else class="admin-albums__thumb-empty" aria-hidden="true"><Icon name="lucide:images" size="20" /></span>
            </div>
            <div class="admin-albums__body">
              <h2>{{ album.title }}</h2>
              <p class="admin-albums__meta">
                {{ $t('admin-media.albumList.meta', {
                  status: $t('admin-media.albumList.statusLabel.' + album.status),
                  count: album.photoCount,
                  sort: album.sortOrder,
                  revision: album.revision,
                }) }}
              </p>
              <p v-if="album.description" class="admin-albums__description">{{ album.description }}</p>
            </div>
            <div class="admin-albums__actions">
              <button
                type="button"
                class="admin-btn admin-btn--ghost"
                :disabled="busy.includes(album.id)"
                @click="openEdit(album)"
                >{{ $t('admin-media.albumList.edit') }}</button
              >
              <button
                v-if="album.status === 'published'"
                type="button"
                class="admin-btn admin-btn--ghost"
                :disabled="busy.includes(album.id)"
                @click="mutate(album, { status: 'withdrawn' })"
              >
                {{ $t('admin-media.albumList.withdraw') }}
              </button>
              <button
                v-else
                type="button"
                class="admin-btn admin-btn--ghost"
                :disabled="busy.includes(album.id)"
                @click="mutate(album, { status: 'published' })"
              >
                {{ $t('admin-media.albumList.publish') }}
              </button>
              <button
                type="button"
                class="admin-btn admin-btn--ghost"
                :disabled="busy.includes(album.id)"
                @click="mutate(album, { sortOrder: album.sortOrder + 1 })"
              >
                {{ $t('admin-media.albumList.raiseSort') }}
              </button>
              <button
                type="button"
                class="admin-btn admin-btn--ghost"
                :disabled="busy.includes(album.id)"
                @click="mutate(album, { sortOrder: album.sortOrder - 1 })"
              >
                {{ $t('admin-media.albumList.lowerSort') }}
              </button>
              <button
                type="button"
                class="admin-btn admin-btn--ghost"
                :disabled="busy.includes(album.id)"
                @click="mutate(album)"
              >
                {{ $t('admin-media.albumList.delete') }}
              </button>
            </div>
          </li>
        </ul>
        <AdminCollectionPagination
          v-if="data"
          :page="data.page"
          :total="data.total"
          :disabled="pending"
          :label="$t('admin-media.albumList.pagination')"
          :prev-label="$t('admin-media.albumList.previous')"
          :next-label="$t('admin-media.albumList.next')"
          :summary="
            $t('admin-media.albumList.pageSummary', {
              page: data.page,
              pages: Math.max(1, Math.ceil(data.total / data.pageSize)),
              total: data.total,
            })
          "
          @go="filter({ page: $event })"
        />
      </template>
      <template v-else>
        <p class="admin-albums__notice">{{ $t('admin-media.albumList.loginRequired') }}</p>
      </template>
    </ClientOnly>
    <AdminAlbumEditorModal
      v-if="albumModalOpen"
      :open="albumModalOpen"
      :album-id="editingAlbumId"
      @close="closeAlbumModal"
      @saved="load"
    />
  </section>
</template>
<script setup lang="ts">
import type { ManagedAlbum } from '~/features/album/types'

definePageMeta({ layout: 'admin' })
const { t } = useI18n()
useSeoMeta({ title: () => t('admin-media.albumList.title'), robots: 'noindex, nofollow' })
const { data, pending, error, notice, busy, query, filter, mutate, load, isLoggedIn, stale } = useAdminAlbums()
const albumModalOpen = ref(false)
const editingAlbumId = ref<number | null>(null)
function openCreate() {
  editingAlbumId.value = null
  albumModalOpen.value = true
}
function openEdit(album: ManagedAlbum) {
  editingAlbumId.value = album.id
  albumModalOpen.value = true
}
function closeAlbumModal() {
  albumModalOpen.value = false
  editingAlbumId.value = null
}
</script>
<style scoped lang="scss">
.admin-albums {
  display: grid;
  gap: 1rem;
}
.admin-albums__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
.admin-albums__filters label {
  display: grid;
  gap: 0.35rem;
  color: var(--text-muted);
  font-size: 0.8125rem;
}
.admin-albums__filters input,
.admin-albums__filters select {
  min-height: 44px;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: var(--surface-2);
  color: var(--text-main);
  font: inherit;
}
.admin-albums__notice {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.8125rem;
}
.admin-albums__error {
  margin: 0;
  color: var(--danger, #dc2626);
  font-size: 0.8125rem;
}
.admin-albums__list {
  display: grid;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.admin-albums__item {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr) auto;
  gap: 1rem;
  align-items: center;
  padding: 0.85rem;
  border: 1px solid var(--border);
  border-radius: 0.9rem;
  background: var(--surface-1);
}
.admin-albums__thumb {
  width: 96px;
  height: 72px;
  overflow: hidden;
  border-radius: 0.5rem;
  background: var(--surface-2);
}
.admin-albums__thumb :deep(.image-frame) {
  width: 100%;
  height: 100%;
}
.admin-albums__thumb-empty {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  color: var(--text-soft);
}
.admin-albums__body h2 {
  margin: 0;
  font-size: 1rem;
  overflow-wrap: anywhere;
}
.admin-albums__meta {
  margin: 0.25rem 0 0;
  color: var(--text-soft);
  font-size: 0.75rem;
}
.admin-albums__description {
  margin: 0.35rem 0 0;
  color: var(--text-muted);
  font-size: 0.8125rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.admin-albums__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: flex-end;
}
@media (max-width: 720px) {
  .admin-albums__item {
    grid-template-columns: 72px minmax(0, 1fr);
  }
  .admin-albums__thumb {
    width: 72px;
    height: 56px;
  }
  .admin-albums__actions {
    grid-column: 1 / -1;
    justify-content: flex-start;
  }
}
</style>
