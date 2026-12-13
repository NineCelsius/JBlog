<!--
  @file MediaPicker.vue
  @description 可复用媒体选择对话框，上传中的关闭需要明确确认。
               multiple 模式下点“使用”把资源累加到已选列表，确认后一次性发出全部选中项。
-->
<template>
  <dialog
    ref="dialog"
    class="media-picker"
    aria-labelledby="media-picker-title"
    @cancel.prevent="close"
    @close="open = false"
  >
    <header class="media-picker__toolbar">
      <h2 id="media-picker-title">{{ $t('admin-media.mediaPicker.title') }}</h2>
      <button type="button" @click="close">{{ $t('admin-media.mediaPicker.close') }}</button>
    </header>
    <AdminMediaWorkspace v-if="open" selectable @selected="select" @busy="busy = $event" />
    <footer v-if="multiple" class="media-picker__footer">
      <ul v-if="picked.length" class="media-picker__picked">
        <li v-for="asset in picked" :key="asset.id">
          <span>{{ asset.name }}</span>
          <button type="button" :disabled="busy" @click="toggle(asset)">
            {{ $t('admin-media.mediaPicker.removePicked') }}
          </button>
        </li>
      </ul>
      <p v-else class="media-picker__hint">{{ $t('admin-media.mediaPicker.multipleHint') }}</p>
      <div class="media-picker__actions">
        <button type="button" class="admin-btn admin-btn--primary" :disabled="busy || !picked.length" @click="confirm">
          {{ $t('admin-media.mediaPicker.confirmMultiple', { count: picked.length }) }}
        </button>
        <button type="button" class="admin-btn admin-btn--ghost" :disabled="busy || !picked.length" @click="picked = []">
          {{ $t('admin-media.mediaPicker.clearPicked') }}
        </button>
      </div>
    </footer>
  </dialog>
</template>
<script setup lang="ts">
import type { MediaAsset } from '~/features/media/types'
const open = defineModel<boolean>('open', { required: true })
const props = withDefaults(defineProps<{ multiple?: boolean }>(), { multiple: false })
const emit = defineEmits<{ selected: [asset: MediaAsset]; multiSelected: [assets: MediaAsset[]] }>()
const dialog = ref<HTMLDialogElement | null>(null)
const busy = ref(false)
const picked = ref<MediaAsset[]>([])
const { t } = useI18n()
watch(
  open,
  async (value) => {
    await nextTick()
    if (value && !dialog.value?.open) dialog.value?.showModal()
    else if (!value) dialog.value?.close()
    // 每次打开都从空选开始，避免带上上一次的残留
    if (value) picked.value = []
  },
  { immediate: true },
)
function close() {
  if (busy.value && !window.confirm(t('admin-media.mediaPicker.closeConfirm'))) return
  open.value = false
  dialog.value?.close()
}
function toggle(asset: MediaAsset) {
  const index = picked.value.findIndex((item) => item.id === asset.id)
  if (index >= 0) picked.value.splice(index, 1)
  else picked.value.push(asset)
}
function select(asset: MediaAsset) {
  if (busy.value) return
  if (props.multiple) {
    toggle(asset)
    return
  }
  emit('selected', asset)
  open.value = false
  dialog.value?.close()
}
function confirm() {
  if (busy.value || !picked.value.length) return
  emit('multiSelected', [...picked.value])
  open.value = false
  dialog.value?.close()
}
</script>
<style scoped lang="scss">
.media-picker {
  /* 全局重置清掉了原生 dialog 的 margin:auto，需补回才能在视口居中 */
  margin: auto;
  width: min(1000px, calc(100vw - 2rem));
  max-height: 90dvh;
  overflow: auto;
  border: 1px solid var(--border);
  border-radius: 1rem;
  padding: 1rem;
  color: var(--text-main);
  background: var(--surface-1);
}
.media-picker::backdrop {
  background: rgba(0, 0, 0, 0.6);
}
.media-picker__toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem;
  align-items: center;
}
h2 {
  min-width: 0;
  font-size: 1.25rem;
  font-weight: 600;
}
.media-picker__footer {
  position: sticky;
  bottom: 0;
  display: grid;
  gap: 0.6rem;
  margin-top: 1rem;
  border-top: 1px solid var(--border);
  padding-top: 0.75rem;
  background: var(--surface-1);
}
.media-picker__picked {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.media-picker__picked li {
  display: flex;
  gap: 0.4rem;
  align-items: center;
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 0.25rem 0.5rem;
  background: var(--surface-2);
  font-size: 0.8125rem;
}
.media-picker__picked span {
  max-width: 12rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.media-picker__picked button {
  border: 0;
  padding: 0;
  color: var(--text-soft);
  background: none;
  font-size: 0.75rem;
  cursor: pointer;
}
.media-picker__hint {
  margin: 0;
  color: var(--text-soft);
  font-size: 0.8125rem;
}
.media-picker__actions {
  display: flex;
  gap: 0.75rem;
}
</style>
