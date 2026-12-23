<!-- @file AlbumBatchExternalModal.vue @description 批量添加外链照片弹窗：逐行解析 http(s) 地址并显示有效与忽略数量 -->
<template>
  <AdminAnimatedModal
    :open="open"
    :title="$t('admin-media.albumEditor.batchTitle')"
    :close-label="$t('admin-media.albumEditor.cancel')"
    :close-disabled="busy"
    size="md"
    initial-focus="#album-batch-urls"
    @close="$emit('close')"
  >
    <form :id="formId" class="album-batch-form" @submit.prevent="submit">
      <label>
        {{ $t('admin-media.albumEditor.batchUrls') }}
        <textarea
          id="album-batch-urls"
          v-model="urls"
          rows="5"
          maxlength="20000"
          :disabled="busy"
          :placeholder="$t('admin-media.albumEditor.batchUrlsHint')"
        />
      </label>
      <p class="album-batch-form__meta">{{ $t('admin-media.albumEditor.batchCount', { count: validUrls.length }) }}</p>
      <p v-if="invalidCount" class="album-batch-form__meta album-batch-form__meta--warn">
        {{ $t('admin-media.albumEditor.batchInvalid', { count: invalidCount }) }}
      </p>
    </form>
    <template #footer>
      <button type="button" class="admin-btn admin-btn--ghost" :disabled="busy" @click="$emit('close')">
        {{ $t('admin-media.albumEditor.cancel') }}
      </button>
      <button
        type="submit"
        class="admin-btn admin-btn--primary"
        :form="formId"
        :disabled="busy || !validUrls.length"
      >
        {{ $t('admin-media.albumEditor.batchSubmit', { count: validUrls.length }) }}
      </button>
    </template>
  </AdminAnimatedModal>
</template>
<script setup lang="ts">
const props = defineProps<{ open: boolean; busy?: boolean }>()
const emit = defineEmits<{ close: []; create: [urls: string[]] }>()
const urls = ref('')
const formId = `album-batch-form-${useId()}`
const validUrls = computed(() =>
  urls.value
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => /^https?:\/\//i.test(line)),
)
const invalidCount = computed(() => {
  const total = urls.value.split('\n').filter((line) => line.trim()).length
  return Math.max(0, total - validUrls.value.length)
})
watch(
  () => props.open,
  (open) => {
    if (open) urls.value = ''
  },
)
function submit() {
  if (!validUrls.value.length) return
  emit('create', validUrls.value)
}
</script>
<style scoped lang="scss">
.album-batch-form {
  display: grid;
  gap: 0.85rem;
  padding: 0;
}
.album-batch-form label {
  display: grid;
  gap: 0.35rem;
  color: var(--text-muted);
  font-size: 0.8125rem;
}
.album-batch-form textarea {
  width: 100%;
  min-height: 8rem;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: var(--surface-1);
  color: var(--text-main);
  font: inherit;
  resize: vertical;
}
.album-batch-form__meta {
  margin: 0;
  color: var(--text-soft);
  font-size: 0.75rem;
}
.album-batch-form__meta--warn {
  color: var(--warning, #d97706);
}
</style>
