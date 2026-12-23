<!-- @file AlbumForm.vue @description 相册字段表单：标题、描述、封面、状态与排序；封面从媒体库挑选 -->
<template>
  <form :id="formId" class="album-form" :class="{ 'album-form--embedded': embedded }" @submit.prevent="$emit('save')">
    <label>
      {{ $t('admin-media.albumEditor.title') }}
      <input id="album-form-title" v-model="form.title" maxlength="160" required :disabled="disabled" />
    </label>
    <label>
      {{ $t('admin-media.albumEditor.description') }}
      <textarea v-model="form.description" rows="4" maxlength="5000" :disabled="disabled" />
    </label>
    <div class="album-form__row">
      <label>
        {{ $t('admin-media.albumEditor.status') }}
        <select v-model="form.status" :disabled="disabled">
          <option value="draft">{{ $t('admin-media.albumList.statusLabel.draft') }}</option>
          <option value="published">{{ $t('admin-media.albumList.statusLabel.published') }}</option>
          <option value="withdrawn">{{ $t('admin-media.albumList.statusLabel.withdrawn') }}</option>
        </select>
      </label>
      <label>
        {{ $t('admin-media.albumEditor.sortOrder') }}
        <input v-model.number="form.sortOrder" type="number" min="-1000000" max="1000000" :disabled="disabled" />
      </label>
    </div>
    <div class="album-form__cover">
      <span class="album-form__label">{{ $t('admin-media.albumEditor.cover') }}</span>
      <div class="album-form__cover-body">
        <div v-if="form.coverMediaId" class="album-form__cover-preview">
          <CommonImageFrame :src="coverSrc ?? ''" alt="" fit="cover" sizes="160px" />
          <button type="button" class="admin-btn admin-btn--ghost" :disabled="disabled" @click="form.coverMediaId = null">
            {{ $t('admin-media.albumEditor.coverClear') }}
          </button>
        </div>
        <button v-else type="button" class="admin-btn admin-btn--ghost" :disabled="disabled" @click="pickerOpen = true">
          {{ $t('admin-media.albumEditor.coverPick') }}
        </button>
        <p class="album-form__hint">{{ $t('admin-media.albumEditor.coverHint') }}</p>
      </div>
    </div>
    <AdminMediaPicker v-model:open="pickerOpen" @selected="selectCover" />
    <div v-if="!embedded" class="album-form__actions">
      <button type="submit" class="admin-btn admin-btn--primary" :disabled="disabled">{{ $t('admin-media.albumEditor.save') }}</button>
      <slot name="actions" />
    </div>
  </form>
</template>
<script setup lang="ts">
import type { AlbumEditable } from '~/features/album/types'
import type { MediaAsset } from '~/features/media/types'

const form = defineModel<AlbumEditable>({ required: true })
withDefaults(
  defineProps<{ disabled?: boolean; coverSrc?: string | null; formId?: string; embedded?: boolean }>(),
  {
    disabled: false,
    coverSrc: null,
    formId: undefined,
    embedded: false,
  },
)
defineEmits<{ save: [] }>()
const pickerOpen = ref(false)
function selectCover(asset: MediaAsset) {
  form.value.coverMediaId = asset.id
}
</script>
<style scoped lang="scss">
.album-form {
  display: grid;
  gap: 1rem;
  padding: 1.25rem;
}
.album-form--embedded {
  padding: 0;
}
.album-form label {
  display: grid;
  gap: 0.4rem;
  color: var(--text-muted);
  font-size: 0.8125rem;
}
.album-form input,
.album-form select,
.album-form textarea {
  width: 100%;
  min-height: 44px;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: var(--surface-2);
  color: var(--text-main);
  font: inherit;
}
.album-form textarea {
  resize: vertical;
}
.album-form__row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
}
.album-form__label {
  color: var(--text-muted);
  font-size: 0.8125rem;
}
.album-form__cover-body {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
}
.album-form__cover-preview {
  display: flex;
  gap: 0.75rem;
  align-items: center;
}
.album-form__cover-preview :deep(.image-frame) {
  width: 96px;
  height: 96px;
  border-radius: 0.5rem;
  overflow: hidden;
}
.album-form__hint {
  margin: 0;
  color: var(--text-soft);
  font-size: 0.75rem;
}
.album-form__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
</style>
