<!-- @file AdminMomentEditModal.vue @description 朋友圈/忆梦编辑弹窗，复用完整动态编辑表单与本地恢复副本 -->
<template>
  <AdminAnimatedModal
    :open="open"
    :title="title"
    :close-label="$t('admin-content.momentForm.close')"
    :close-disabled="saving"
    size="lg"
    initial-focus="#moment-editor-content"
    @close="requestClose"
  >
    <AdminMomentForm
      :id="id"
      :value="form"
      :ready="ready"
      :loading="loading"
      :saving="saving"
      :dirty="dirty"
      :saved="saved"
      :server-version="serverVersion"
      :recovery="recovery"
      :error="error"
      :notice="notice"
      :local-error="localError"
      :suggestions="suggestions"
      :article-choices="articleChoices"
      :articles-pending="articlesPending"
      :articles-error="articlesError"
      embedded
      @change="change"
      @save="saveMoment"
      @reload="reload"
      @restore="restoreRecovery"
      @discard="discardRecovery"
      @persist="persistLocal"
      @search-articles="searchArticles"
    />
    <template #footer>
      <button type="button" class="admin-btn" :disabled="saving" @click="requestClose">
        {{ $t('admin-content.momentForm.close') }}
      </button>
    </template>
  </AdminAnimatedModal>
</template>
<script setup lang="ts">
const props = defineProps<{ open: boolean; momentId: string; kind: 'moment' | 'dream' }>()
const emit = defineEmits<{ close: []; saved: [] }>()
const { t } = useI18n()
const {
  form,
  id,
  saved,
  serverVersion,
  dirty,
  ready,
  loading,
  saving,
  error,
  notice,
  localError,
  recovery,
  suggestions,
  articleChoices,
  articlesPending,
  articlesError,
  change,
  save,
  reload,
  restoreRecovery,
  discardRecovery,
  persistLocal,
  searchArticles,
} = useAdminMomentEditor(props.momentId)
const title = computed(() =>
  props.kind === 'dream'
    ? t('admin-content.moments.dreamEditTitle')
    : t('admin-content.moments.momentEditTitle'),
)
async function saveMoment(status: Parameters<typeof save>[0]) {
  const done = await save(status)
  if (done) emit('saved')
}
function requestClose() {
  if (saving.value) return
  if (dirty.value && !window.confirm(t('admin-content.momentEditor.leaveConfirm'))) return
  emit('close')
}
</script>
