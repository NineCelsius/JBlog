<!-- @file AlbumEditorModal.vue @description 新建/编辑相册弹窗：字段、封面与照片增删改在同一弹窗内完成 -->
<template>
  <AdminAnimatedModal
    :open="open"
    :title="title"
    :description="description"
    :close-label="$t('admin-media.albumEditor.cancel')"
    :close-disabled="saving || photoBusy"
    size="lg"
    initial-focus="#album-form-title"
    @close="requestClose"
  >
    <p v-if="notice" class="album-modal__notice" role="status">{{ notice }}</p>
    <p v-if="error" class="album-modal__error" role="alert">{{ error }}</p>
    <p v-if="pending && !album" class="album-modal__notice">{{ $t('admin-media.albumEditor.loading') }}</p>
    <AdminAlbumForm
      v-model="form"
      embedded
      :form-id="formId"
      :disabled="saving"
      :cover-src="album?.cover ?? null"
      @save="saveAlbum"
    />
    <AdminAlbumPhotoManager
      v-if="id !== null"
      :photos="photos"
      :busy="photoBusy"
      @create="addPhoto"
      @create-many="addPhotos"
      @update="updatePhoto"
      @remove="removePhoto"
    />
    <template #footer>
      <button class="admin-btn" type="button" :disabled="saving || photoBusy" @click="requestClose">
        {{ $t('admin-media.albumEditor.cancel') }}
      </button>
      <button
        class="admin-btn admin-btn--primary"
        type="submit"
        :form="formId"
        :disabled="saving || !canSave"
      >
        {{ $t('admin-media.albumEditor.save') }}
      </button>
    </template>
  </AdminAnimatedModal>
</template>
<script setup lang="ts">
const props = defineProps<{ open: boolean; albumId: number | null }>()
const emit = defineEmits<{ close: []; saved: [] }>()
const { t } = useI18n()
const formId = `album-form-${useId()}`
const {
  id,
  form,
  album,
  photos,
  pending,
  saving,
  photoBusy,
  canSave,
  dirty,
  error,
  notice,
  save,
  addPhoto,
  addPhotos,
  updatePhoto,
  removePhoto,
} = useAdminAlbumEditor(props.albumId, { redirectOnCreate: false })
const title = computed(() =>
  id.value === null ? t('admin-media.albumEditor.createTitle') : t('admin-media.albumEditor.editTitle'),
)
const description = computed(() =>
  id.value === null ? t('admin-media.albumEditor.createIntro') : t('admin-media.albumEditor.editIntro'),
)
async function saveAlbum() {
  const saved = await save()
  if (saved) emit('saved')
}
function requestClose() {
  if (saving.value || photoBusy.value) return
  if (dirty.value && !window.confirm(t('admin-media.albumEditor.dirtyCloseConfirm'))) return
  emit('close')
}
</script>
<style scoped lang="scss">
.album-modal__notice {
  margin: 0 0 1rem;
  color: var(--text-muted);
  font-size: 0.8125rem;
}
.album-modal__error {
  margin: 0 0 1rem;
  color: var(--danger, #dc2626);
  font-size: 0.8125rem;
}
:deep(.album-photos) {
  margin-top: 1.25rem;
  border: 0;
  background: transparent;
  padding: 0;
}
</style>
