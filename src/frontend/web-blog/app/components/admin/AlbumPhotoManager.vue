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
    <form v-if="editing" class="admin-card album-photos__form" @submit.prevent="submit">
      <h3>
        {{ editing.id ? $t('admin-media.albumEditor.photoEditTitle') : $t('admin-media.albumEditor.photoCreateTitle') }}
      </h3>
      <div class="album-photos__source">
        <label>
          <input v-model="editing.source" type="radio" value="media" :disabled="busy" />
          {{ $t('admin-media.albumEditor.sourceMedia') }}
        </label>
        <label>
          <input v-model="editing.source" type="radio" value="external" :disabled="busy" />
          {{ $t('admin-media.albumEditor.sourceExternal') }}
        </label>
      </div>
      <div v-if="editing.source === 'media'" class="album-photos__media">
        <div v-if="editing.mediaId" class="album-photos__media-preview">
          <CommonImageFrame :src="mediaPreview" alt="" fit="cover" sizes="120px" />
        </div>
        <button type="button" class="admin-btn admin-btn--ghost" :disabled="busy" @click="pickerOpen = true">
          {{ $t('admin-media.albumEditor.pickMedia') }}
        </button>
      </div>
      <label v-else>
        {{ $t('admin-media.albumEditor.externalUrl') }}
        <input v-model="editing.externalUrl" type="url" maxlength="1000" :disabled="busy" />
      </label>
      <label>
        {{ $t('admin-media.albumEditor.caption') }}
        <input v-model="editing.caption" maxlength="300" :disabled="busy" />
      </label>
      <div class="album-photos__row">
        <label>
          {{ $t('admin-media.albumEditor.takenOn') }}
          <CommonDatePicker v-model="editing.takenOn" :disabled="busy" clearable />
        </label>
        <label>
          {{ $t('admin-media.albumEditor.location') }}
          <input v-model="editing.location" maxlength="120" :disabled="busy" />
        </label>
      </div>
      <div class="album-photos__row">
        <label>
          {{ $t('admin-media.albumEditor.device') }}
          <input v-model="editing.device" maxlength="120" :disabled="busy" />
        </label>
        <label>
          {{ $t('admin-media.albumEditor.sortOrder') }}
          <input v-model.number="editing.sortOrder" type="number" min="-1000000" max="1000000" :disabled="busy" />
        </label>
        <label>
          {{ $t('admin-media.albumEditor.status') }}
          <select v-model="editing.status" :disabled="busy">
            <option value="draft">{{ $t('admin-media.albumList.statusLabel.draft') }}</option>
            <option value="published">{{ $t('admin-media.albumList.statusLabel.published') }}</option>
            <option value="withdrawn">{{ $t('admin-media.albumList.statusLabel.withdrawn') }}</option>
          </select>
        </label>
      </div>
      <div class="album-photos__form-actions">
        <button type="submit" class="admin-btn admin-btn--primary" :disabled="busy || !canSubmit">
          {{ $t('admin-media.albumEditor.save') }}
        </button>
        <button type="button" class="admin-btn admin-btn--ghost" :disabled="busy" @click="cancel">
          {{ $t('admin-media.albumEditor.cancel') }}
        </button>
      </div>
    </form>
    <form v-if="batch" class="admin-card album-photos__form" @submit.prevent="submitBatch">
      <h3>{{ $t('admin-media.albumEditor.batchTitle') }}</h3>
      <label>
        {{ $t('admin-media.albumEditor.batchUrls') }}
        <textarea
          v-model="batch.urls"
          rows="5"
          maxlength="20000"
          :disabled="busy"
          :placeholder="$t('admin-media.albumEditor.batchUrlsHint')"
        />
      </label>
      <p class="album-photos__meta">{{ $t('admin-media.albumEditor.batchCount', { count: batchUrls.length }) }}</p>
      <p v-if="batchInvalid" class="album-photos__meta album-photos__meta--warn">
        {{ $t('admin-media.albumEditor.batchInvalid', { count: batchInvalid }) }}
      </p>
      <div class="album-photos__form-actions">
        <button type="submit" class="admin-btn admin-btn--primary" :disabled="busy || !batchUrls.length">
          {{ $t('admin-media.albumEditor.batchSubmit', { count: batchUrls.length }) }}
        </button>
        <button type="button" class="admin-btn admin-btn--ghost" :disabled="busy" @click="batch = null">
          {{ $t('admin-media.albumEditor.cancel') }}
        </button>
      </div>
    </form>
    <AdminMediaPicker v-model:open="pickerOpen" @selected="selectMedia" />
    <AdminMediaPicker v-model:open="batchPickerOpen" multiple @multi-selected="addPickedMedia" />
  </section>
</template>
<script setup lang="ts">
import type { AlbumPhotoEditable, ManagedAlbumPhoto } from '~/features/album/types'
import { emptyAlbumPhoto } from '~/features/album/editor'
import type { MediaAsset } from '~/features/media/types'

const photos = defineModel<ManagedAlbumPhoto[]>('photos', { required: true })
const props = defineProps<{ busy?: boolean }>()
const emit = defineEmits<{
  create: [body: AlbumPhotoEditable]
  createMany: [bodies: AlbumPhotoEditable[]]
  update: [photo: ManagedAlbumPhoto, body: AlbumPhotoEditable]
  remove: [photo: ManagedAlbumPhoto]
}>()
const pickerOpen = ref(false)
const batchPickerOpen = ref(false)
const batch = ref<{ urls: string } | null>(null)
const editing = ref<(AlbumPhotoEditable & { id?: number }) | null>(null)
// 预览优先用本次挑选到的媒体地址；编辑既有照片时回落到记录自带地址
const pickedUrl = ref('')
const mediaPreview = computed(
  () => pickedUrl.value || photos.value.find((item) => item.id === editing.value?.id)?.src || '',
)
const canSubmit = computed(() => {
  const body = editing.value
  if (!body) return false
  return body.source === 'media' ? !!body.mediaId : /^https?:\/\//i.test(body.externalUrl.trim())
})
function startCreate() {
  pickedUrl.value = ''
  editing.value = emptyAlbumPhoto(photos.value.length ? photos.value[0]!.sortOrder + 1 : 0)
}
function startEdit(photo: ManagedAlbumPhoto) {
  pickedUrl.value = ''
  editing.value = {
    id: photo.id,
    source: photo.mediaId ? 'media' : 'external',
    mediaId: photo.mediaId ?? '',
    externalUrl: photo.externalUrl ?? '',
    caption: photo.caption,
    takenOn: photo.takenOn ? photo.takenOn.slice(0, 10) : null,
    location: photo.location,
    device: photo.device,
    status: photo.status,
    sortOrder: photo.sortOrder,
  }
}
function selectMedia(asset: MediaAsset) {
  if (!editing.value) return
  editing.value.mediaId = asset.id
  pickedUrl.value = asset.url
}
/** 批量来源：媒体库多选一次性追加，或一次粘贴多行外链 */
function addPickedMedia(assets: MediaAsset[]) {
  if (!assets.length) return
  emit(
    'createMany',
    assets.map((asset) => ({ ...emptyAlbumPhoto(), source: 'media', mediaId: asset.id })),
  )
}
const batchUrls = computed(() =>
  (batch.value?.urls ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => /^https?:\/\//i.test(line)),
)
const batchInvalid = computed(() => {
  const total = (batch.value?.urls ?? '').split('\n').filter((line) => line.trim()).length
  return Math.max(0, total - batchUrls.value.length)
})
function startBatch() {
  editing.value = null
  batch.value = null
  batchPickerOpen.value = true
}
function startBatchExternal() {
  editing.value = null
  batchPickerOpen.value = false
  batch.value = { urls: '' }
}
function submitBatch() {
  if (!batchUrls.value.length) return
  emit(
    'createMany',
    batchUrls.value.map((url) => ({ ...emptyAlbumPhoto(), source: 'external', externalUrl: url })),
  )
  batch.value = null
}
function cancel() {
  editing.value = null
}
function submit() {
  const body = editing.value
  if (!body || !canSubmit.value) return
  const { id, ...rest } = body
  if (id === undefined) emit('create', rest)
  else {
    const photo = photos.value.find((item) => item.id === id)
    if (photo) emit('update', photo, rest)
  }
  editing.value = null
}
// 照片列表来自父组件重读，编辑态在提交后自动关闭，避免持有过期 revision
watch(
  () => props.busy,
  (busy) => {
    if (busy) editing.value = null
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
.album-photos__form {
  display: grid;
  gap: 0.85rem;
}
.album-photos__form h3 {
  margin: 0;
  font-size: 0.9375rem;
}
.album-photos__form label {
  display: grid;
  gap: 0.35rem;
  color: var(--text-muted);
  font-size: 0.8125rem;
}
.album-photos__form input,
.album-photos__form select {
  width: 100%;
  min-height: 44px;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: var(--surface-1);
  color: var(--text-main);
  font: inherit;
}
.album-photos__row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 0.85rem;
}
.album-photos__source {
  display: flex;
  gap: 1rem;
}
.album-photos__source label {
  display: flex;
  gap: 0.4rem;
  align-items: center;
}
.album-photos__source input {
  width: auto;
  min-height: auto;
}
.album-photos__media {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
}
.album-photos__media-preview :deep(.image-frame) {
  width: 88px;
  height: 88px;
  border-radius: 0.5rem;
  overflow: hidden;
}
.album-photos__form-actions {
  display: flex;
  gap: 0.75rem;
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
