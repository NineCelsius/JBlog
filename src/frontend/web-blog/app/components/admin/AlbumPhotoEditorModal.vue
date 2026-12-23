<!-- @file AlbumPhotoEditorModal.vue @description 相册照片新增/编辑弹窗：来源、媒体选择与说明字段 -->
<template>
  <AdminAnimatedModal
    :open="open"
    :title="title"
    :close-label="$t('admin-media.albumEditor.cancel')"
    :close-disabled="busy"
    size="md"
    initial-focus="#album-photo-caption"
    @close="$emit('close')"
  >
    <form v-if="body" :id="formId" class="album-photo-form" @submit.prevent="submit">
      <div class="album-photo-form__source">
        <label>
          <input v-model="body.source" type="radio" value="media" :disabled="busy" />
          {{ $t('admin-media.albumEditor.sourceMedia') }}
        </label>
        <label>
          <input v-model="body.source" type="radio" value="external" :disabled="busy" />
          {{ $t('admin-media.albumEditor.sourceExternal') }}
        </label>
      </div>
      <div v-if="body.source === 'media'" class="album-photo-form__media">
        <div v-if="body.mediaId" class="album-photo-form__media-preview">
          <CommonImageFrame :src="mediaPreview" alt="" fit="cover" sizes="120px" />
        </div>
        <button type="button" class="admin-btn admin-btn--ghost" :disabled="busy" @click="pickerOpen = true">
          {{ $t('admin-media.albumEditor.pickMedia') }}
        </button>
      </div>
      <label v-else>
        {{ $t('admin-media.albumEditor.externalUrl') }}
        <input v-model="body.externalUrl" type="url" maxlength="1000" :disabled="busy" />
      </label>
      <label>
        {{ $t('admin-media.albumEditor.caption') }}
        <input id="album-photo-caption" v-model="body.caption" maxlength="300" :disabled="busy" />
      </label>
      <div class="album-photo-form__row">
        <label>
          {{ $t('admin-media.albumEditor.takenOn') }}
          <CommonDatePicker
            :model-value="body.takenOn ?? ''"
            :disabled="busy"
            clearable
            @update:model-value="body.takenOn = $event || null"
          />
        </label>
        <label>
          {{ $t('admin-media.albumEditor.location') }}
          <input v-model="body.location" maxlength="120" :disabled="busy" />
        </label>
      </div>
      <div class="album-photo-form__row">
        <label>
          {{ $t('admin-media.albumEditor.device') }}
          <input v-model="body.device" maxlength="120" :disabled="busy" />
        </label>
        <label>
          {{ $t('admin-media.albumEditor.sortOrder') }}
          <input v-model.number="body.sortOrder" type="number" min="-1000000" max="1000000" :disabled="busy" />
        </label>
        <label>
          {{ $t('admin-media.albumEditor.status') }}
          <select v-model="body.status" :disabled="busy">
            <option value="draft">{{ $t('admin-media.albumList.statusLabel.draft') }}</option>
            <option value="published">{{ $t('admin-media.albumList.statusLabel.published') }}</option>
            <option value="withdrawn">{{ $t('admin-media.albumList.statusLabel.withdrawn') }}</option>
          </select>
        </label>
      </div>
    </form>
    <AdminMediaPicker v-if="body" v-model:open="pickerOpen" @selected="selectMedia" />
    <template #footer>
      <button type="button" class="admin-btn admin-btn--ghost" :disabled="busy" @click="$emit('close')">
        {{ $t('admin-media.albumEditor.cancel') }}
      </button>
      <button
        type="submit"
        class="admin-btn admin-btn--primary"
        :form="formId"
        :disabled="busy || !canSubmit"
      >
        {{ $t('admin-media.albumEditor.save') }}
      </button>
    </template>
  </AdminAnimatedModal>
</template>
<script setup lang="ts">
import type { AlbumPhotoEditable } from '~/features/album/types'
import type { MediaAsset } from '~/features/media/types'

type EditablePhoto = AlbumPhotoEditable & { id?: number }

const props = defineProps<{ open: boolean; title: string; busy?: boolean; existingSrc?: string }>()
const emit = defineEmits<{ close: []; submit: [body: AlbumPhotoEditable, id?: number] }>()
const body = defineModel<EditablePhoto | null>('body', { required: true })
const pickerOpen = ref(false)
const pickedUrl = ref('')
const formId = `album-photo-form-${useId()}`
const mediaPreview = computed(() => pickedUrl.value || props.existingSrc || '')
const canSubmit = computed(() => {
  const value = body.value
  if (!value) return false
  return value.source === 'media' ? !!value.mediaId : /^https?:\/\//i.test(value.externalUrl.trim())
})
watch(
  () => props.open,
  (open) => {
    if (open) pickedUrl.value = ''
  },
)
function selectMedia(asset: MediaAsset) {
  if (!body.value) return
  body.value.mediaId = asset.id
  pickedUrl.value = asset.url
}
function submit() {
  const value = body.value
  if (!value || !canSubmit.value) return
  const { id, ...rest } = value
  emit('submit', rest, id)
}
</script>
<style scoped lang="scss">
.album-photo-form {
  display: grid;
  gap: 0.85rem;
  padding: 0;
}
.album-photo-form label {
  display: grid;
  gap: 0.35rem;
  color: var(--text-muted);
  font-size: 0.8125rem;
}
.album-photo-form input,
.album-photo-form select {
  width: 100%;
  min-height: 44px;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: var(--surface-1);
  color: var(--text-main);
  font: inherit;
}
.album-photo-form__row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 0.85rem;
}
.album-photo-form__source {
  display: flex;
  gap: 1rem;
}
.album-photo-form__source label {
  display: flex;
  gap: 0.4rem;
  align-items: center;
}
.album-photo-form__source input {
  width: auto;
  min-height: auto;
}
.album-photo-form__media {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
}
.album-photo-form__media-preview :deep(.image-frame) {
  width: 88px;
  height: 88px;
  border-radius: 0.5rem;
  overflow: hidden;
}
</style>
