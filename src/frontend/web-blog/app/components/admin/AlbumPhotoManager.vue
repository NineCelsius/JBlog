<!-- @file AlbumPhotoManager.vue @description 相册内照片的增删改：媒体库或外链二选一，编辑按版本号提交 -->
<template>
  <section class="album-photos">
    <header class="album-photos__header">
      <h2>{{ $t('admin-media.albumEditor.photos') }}</h2>
      <span class="album-photos__header-actions">
        <button type="button" class="admin-btn admin-btn--ghost" :disabled="busy" @click="startCreate">
          {{ $t('admin-media.albumEditor.photoAdd') }}
        </button>
        <button type="button" class="admin-btn admin-btn--ghost" :disabled="busy" @click="startBatch">
          {{ $t('admin-media.albumEditor.batchAdd') }}
        </button>
        <button type="button" class="admin-btn admin-btn--ghost" :disabled="busy" @click="startBatchExternal">
          {{ $t('admin-media.albumEditor.batchExternal') }}
        </button>
      </span>
    </header>
    <p v-if="!photos.length && !editing" class="album-photos__empty">{{ $t('admin-media.albumEditor.photosEmpty') }}</p>
    <ul v-else class="album-photos__list">
      <li v-for="photo in photos" :key="photo.id" class="album-photos__item">
        <CommonImageFrame :src="photo.src" :alt="photo.caption" fit="cover" sizes="88px" />
        <div class="album-photos__body">
          <p class="album-photos__caption">{{ photo.caption || $t('admin-media.albumEditor.photoUntitled') }}</p>
          <p class="album-photos__meta">
            {{ $t('admin-media.albumList.statusLabel.' + photo.status) }} ·
            {{ $t('admin-media.albumEditor.sortShort', { sort: photo.sortOrder }) }} ·
            {{ $t('admin-media.albumEditor.revisionShort', { revision: photo.revision }) }}
          </p>
        </div>
        <div class="album-photos__actions">
          <button type="button" class="admin-btn admin-btn--ghost" :disabled="busy" @click="startEdit(photo)">
            {{ $t('admin-media.albumEditor.edit') }}
          </button>
          <button type="button" class="admin-btn admin-btn--ghost" :disabled="busy" @click="$emit('remove', photo)">
            {{ $t('admin-media.albumEditor.delete') }}
          </button>
        </div>
      </li>
    </ul>
    <AdminAlbumPhotoEditorModal
      v-model:body="editing"
      :open="!!editing"
      :title="editingTitle"
      :busy="busy"
      :existing-src="editingPreview"
      @close="cancel"
      @submit="submit"
    />
    <AdminAlbumBatchExternalModal
      :open="batchExternalOpen"
      :busy="busy"
      @close="batchExternalOpen = false"
      @create="addExternalPhotos"
    />
    <AdminMediaPicker v-model:open="batchPickerOpen" multiple @multi-selected="addPickedMedia" />
  </section>
</template>
<script setup lang="ts">
import type { AlbumPhotoEditable, ManagedAlbumPhoto } from '~/features/album/types'
import { emptyAlbumPhoto } from '~/features/album/editor'
import type { MediaAsset } from '~/features/media/types'
import { siteDayKey } from '~/features/site/timeZone'

const photos = defineModel<ManagedAlbumPhoto[]>('photos', { required: true })
const props = defineProps<{ busy?: boolean }>()
const emit = defineEmits<{
  create: [body: AlbumPhotoEditable]
  createMany: [bodies: AlbumPhotoEditable[]]
  update: [photo: ManagedAlbumPhoto, body: AlbumPhotoEditable]
  remove: [photo: ManagedAlbumPhoto]
}>()
const batchPickerOpen = ref(false)
const batchExternalOpen = ref(false)
const editing = ref<(AlbumPhotoEditable & { id?: number }) | null>(null)
const editingTitle = ref('')
const { t } = useI18n()
const timeZone = useSiteTimeZone()
const editingPreview = computed(
  () => photos.value.find((item) => item.id === editing.value?.id)?.src ?? '',
)
function startCreate() {
  editingTitle.value = t('admin-media.albumEditor.photoCreateTitle')
  editing.value = emptyAlbumPhoto(photos.value.length ? photos.value[0]!.sortOrder + 1 : 0)
}
function startEdit(photo: ManagedAlbumPhoto) {
  editingTitle.value = t('admin-media.albumEditor.photoEditTitle')
  editing.value = {
    id: photo.id,
    source: photo.mediaId ? 'media' : 'external',
    mediaId: photo.mediaId ?? '',
    externalUrl: photo.externalUrl ?? '',
    caption: photo.caption,
    takenOn: photo.takenOn ? siteDayKey(photo.takenOn, timeZone.value) : null,
    location: photo.location,
    device: photo.device,
    status: photo.status,
    sortOrder: photo.sortOrder,
  }
}
/** 批量来源：媒体库多选一次性追加，或一次粘贴多行外链 */
function addPickedMedia(assets: MediaAsset[]) {
  if (!assets.length) return
  emit(
    'createMany',
    assets.map((asset) => ({ ...emptyAlbumPhoto(), source: 'media', mediaId: asset.id })),
  )
}
function startBatch() {
  editing.value = null
  batchExternalOpen.value = false
  batchPickerOpen.value = true
}
function startBatchExternal() {
  editing.value = null
  batchPickerOpen.value = false
  batchExternalOpen.value = true
}
function addExternalPhotos(urls: string[]) {
  if (!urls.length) return
  emit(
    'createMany',
    urls.map((url) => ({ ...emptyAlbumPhoto(), source: 'external', externalUrl: url })),
  )
  batchExternalOpen.value = false
}
function cancel() {
  editing.value = null
}
function submit(body: AlbumPhotoEditable, id?: number) {
  if (id === undefined) emit('create', body)
  else {
    const photo = photos.value.find((item) => item.id === id)
    if (photo) emit('update', photo, body)
  }
  editing.value = null
}
// 照片列表来自父组件重读，编辑态在提交后自动关闭，避免持有过期 revision
watch(
  () => props.busy,
  (busy) => {
    if (busy) {
      editing.value = null
      batchExternalOpen.value = false
    }
  },
)
</script>
<style scoped lang="scss">
.album-photos {
  display: grid;
  gap: 1rem;
  padding: 1.25rem;
  border: 1px solid var(--border);
  border-radius: 1rem;
  background: var(--surface-1);
}
.album-photos__header {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
  justify-content: space-between;
}
.album-photos__header h2 {
  margin: 0;
  font-size: 1rem;
}
.album-photos__empty {
  margin: 0;
  color: var(--text-soft);
  font-size: 0.875rem;
}
.album-photos__list {
  display: grid;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.album-photos__item {
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr) auto;
  gap: 0.75rem;
  align-items: center;
  padding: 0.5rem;
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  background: var(--surface-2);
}
.album-photos__item :deep(.image-frame) {
  width: 72px;
  height: 72px;
  border-radius: 0.5rem;
  overflow: hidden;
}
.album-photos__caption {
  margin: 0;
  overflow-wrap: anywhere;
}
.album-photos__meta {
  margin: 0.2rem 0 0;
  color: var(--text-soft);
  font-size: 0.75rem;
}
.album-photos__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
@media (max-width: 640px) {
  .album-photos__item {
    grid-template-columns: 60px minmax(0, 1fr);
  }
  .album-photos__actions {
    grid-column: 1 / -1;
  }
}
</style>
