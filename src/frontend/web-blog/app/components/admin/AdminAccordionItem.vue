<!--
  @file AdminAccordionItem.vue
  @description 后台设置区的折叠面板（参考 shadcn/ui accordion）：标题行整行可点，右侧箭头随展开旋转，
  内容区保持挂载、用 grid-template-rows 做高度过渡，收起后不丢表单状态。
-->
<template>
  <section class="admin-accordion" :class="{ 'is-open': open }">
    <h2 class="admin-accordion__heading">
      <button
        :id="triggerId"
        type="button"
        class="admin-accordion__trigger"
        :aria-expanded="open"
        :aria-controls="panelId"
        @click="open = !open"
      >
        <span class="admin-accordion__title">{{ title }}</span>
        <span v-if="description" class="admin-accordion__description">{{ description }}</span>
        <Icon name="lucide:chevron-down" class="admin-accordion__chevron" aria-hidden="true" />
      </button>
    </h2>
    <div :id="panelId" class="admin-accordion__panel" role="region" :aria-labelledby="triggerId">
      <div class="admin-accordion__body">
        <div class="admin-accordion__content">
          <slot />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{ title: string; description?: string; defaultOpen?: boolean; storageKey?: string }>(),
  { description: '', defaultOpen: false, storageKey: '' },
)
/** 记住展开状态的分组前缀：同一浏览器刷新后沿用上次的展开/收起 */
const STORAGE_PREFIX = 'admin-accordion:'
const open = ref(props.defaultOpen)
const uid = useId()
const triggerId = `${uid}-trigger`
const panelId = `${uid}-panel`

/** 未记录过的分组按默认值收起；存储不可用时保持默认，不影响页面 */
function readStored(): boolean | null {
  if (!props.storageKey || typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + props.storageKey)
    return raw === null ? null : raw === 'open'
  } catch {
    return null
  }
}
onMounted(() => {
  const stored = readStored()
  if (stored !== null) open.value = stored
})
watch(open, (value) => {
  if (!props.storageKey || typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_PREFIX + props.storageKey, value ? 'open' : 'closed')
  } catch {
    // 隐私模式或配额不足时只是不记忆状态，不打断编辑
  }
})
</script>

<style scoped lang="scss">
.admin-accordion {
  min-width: 0;
  margin: 0 0 var(--admin-gap, 1.125rem);
  border: 1px solid var(--border-soft);
  border-radius: 1rem;
  background: var(--surface-1);
  transition:
    border-color 0.16s ease,
    box-shadow 0.16s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
  &:hover {
    border-color: var(--border);
  }
  &.is-open {
    box-shadow: var(--admin-card-shadow);
  }
}

.admin-accordion__heading {
  margin: 0;
  font-size: inherit;
}

.admin-accordion__trigger {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 0.625rem;
  width: 100%;
  min-height: 0;
  padding: 1rem 1.25rem;
  border: 0;
  border-radius: 1rem;
  background: none;
  box-shadow: none;
  color: var(--text-main);
  font: inherit;
  font-size: 0.9375rem;
  font-weight: 600;
  text-align: left;
  cursor: var(--interaction-cursor, pointer);

  &:where(:hover:not(:disabled)) {
    border-color: transparent;
    background: color-mix(in srgb, var(--surface-2) 70%, transparent);
  }
  &:where(:focus-visible) {
    outline: 2px solid var(--focus-ring);
    outline-offset: -2px;
  }
}

.admin-accordion__title {
  min-width: 0;
}

.admin-accordion__description {
  flex: 1 1 12rem;
  color: var(--text-muted);
  font-size: 0.8125rem;
  font-weight: 400;
}

.admin-accordion__chevron {
  flex: none;
  width: 1rem;
  height: 1rem;
  margin-left: auto;
  color: var(--text-muted);
  transition: transform 0.2s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}
.is-open .admin-accordion__chevron {
  transform: rotate(180deg);
}

.admin-accordion__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.24s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}
.is-open > .admin-accordion__panel {
  grid-template-rows: 1fr;
}

.admin-accordion__body {
  min-height: 0;
  overflow: hidden;
}

.admin-accordion__content {
  padding: 0 1.25rem 1.125rem;
}
</style>
