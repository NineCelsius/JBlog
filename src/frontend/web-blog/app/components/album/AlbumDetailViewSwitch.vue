<!-- @file AlbumDetailViewSwitch.vue @description 相册详情视图切换：瀑布流与相簿，沿用相册列表的分段标签样式 -->
<template>
  <div class="album-view-switch" role="tablist" :aria-label="$t('misc.album.detail.view.label')">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      role="tab"
      class="album-view-switch__tab"
      :class="{ 'album-view-switch__tab--active': modelValue === option.value }"
      :aria-selected="modelValue === option.value"
      @click="$emit('update:modelValue', option.value)"
    >
      <Icon :name="option.icon" size="15" aria-hidden="true" />
      <span>{{ $t(option.label) }}</span>
    </button>
  </div>
</template>
<script setup lang="ts">
defineProps<{ modelValue: 'waterfall' | 'book' }>()
defineEmits<{ 'update:modelValue': [value: 'waterfall' | 'book'] }>()

const options = [
  { value: 'waterfall', icon: 'lucide:gallery-vertical-end', label: 'misc.album.detail.view.waterfall' },
  { value: 'book', icon: 'lucide:book-open', label: 'misc.album.detail.view.book' },
] as const
</script>
<style scoped lang="scss">
.album-view-switch {
  display: inline-flex;
  gap: 0.25rem;
  padding: 0.25rem;
  border: 1px solid var(--border);
  border-radius: $radius-full;
  background: var(--surface-2);
}
.album-view-switch__tab {
  display: inline-flex;
  gap: 0.375rem;
  align-items: center;
  min-height: 44px;
  border: 0;
  border-radius: $radius-full;
  padding: 0 0.875rem;
  background: transparent;
  color: var(--text-muted);
  font: inherit;
  font-size: 0.8125rem;
  font-weight: 500;
  cursor: var(--interaction-cursor, pointer);
  transition: $transition-fast;
}
.album-view-switch__tab:hover {
  color: var(--text-main);
}
.album-view-switch__tab:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
}
.album-view-switch__tab--active {
  background: var(--accent-action);
  color: #fff;
}
.album-view-switch__tab--active:hover {
  color: #fff;
}
@media (max-width: 640px) {
  .album-view-switch__tab {
    padding: 0 0.7rem;
  }
}
@media (prefers-reduced-motion: reduce) {
  .album-view-switch__tab {
    transition: none;
  }
}
</style>
