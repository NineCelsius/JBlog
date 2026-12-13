<!--
  @file ScrollableDialog.vue
  @description 头部与底部固定、内容区独立滚动的对话框；移植 qiuye-ui 的 scrollable-dialog 结构，
              配色与圆角全部走本站主题变量，三个主题下外观一致
-->
<template>
  <Teleport to="body">
    <Transition name="scrollable-dialog">
      <div v-if="open" class="scroll-dialog__overlay" @click.self="close">
        <div
          ref="panelRef"
          class="scroll-dialog"
          :class="`scroll-dialog--${size}`"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
          :aria-describedby="description ? descriptionId : undefined"
          tabindex="-1"
        >
          <header class="scroll-dialog__header">
            <div class="scroll-dialog__heading">
              <h2 :id="titleId" class="scroll-dialog__title">{{ title }}</h2>
              <p v-if="description" :id="descriptionId" class="scroll-dialog__description">{{ description }}</p>
            </div>
            <button type="button" class="scroll-dialog__close" :aria-label="closeLabel" @click="close">
              <Icon name="lucide:x" size="16" aria-hidden="true" />
            </button>
          </header>
          <div class="scroll-dialog__body">
            <slot />
          </div>
          <footer v-if="$slots.footer" class="scroll-dialog__footer">
            <slot name="footer" />
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
<script setup lang="ts">
const open = defineModel<boolean>('open', { required: true })
withDefaults(
  defineProps<{
    title: string
    description?: string
    /** 关闭按钮的读屏名称，各页面按自己的语言包传入 */
    closeLabel: string
    size?: 'md' | 'lg'
  }>(),
  { description: '', size: 'md' },
)
const titleId = useId()
const descriptionId = useId()
const panelRef = ref<HTMLElement | null>(null)
function close() {
  open.value = false
}
// 焦点进入内容区第一个真实表单控件；蜜罐等 tabindex="-1" 的字段跳过，Esc 关闭、Tab 循环与背景隔离交给模态栈
useModalFocus(() => open.value, panelRef, {
  close,
  initialFocus: () =>
    panelRef.value?.querySelector<HTMLElement>(
      'input:not([type="hidden"]):not([tabindex="-1"]), textarea:not([tabindex="-1"]), select:not([tabindex="-1"])',
    ) ?? null,
})
</script>
<style scoped lang="scss">
.scroll-dialog__overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem 1rem;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

.scroll-dialog {
  display: flex;
  flex-direction: column;
  width: min(560px, 100%);
  max-height: min(88dvh, 46rem);
  min-height: 0;
  border: 1px solid var(--border);
  border-radius: $radius-lg;
  background: var(--surface-1);
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  color: var(--text-main);

  &--lg {
    width: min(720px, 100%);
  }
}

.scroll-dialog__header {
  display: flex;
  flex: 0 0 auto;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.875rem 1rem;
  border-bottom: 1px solid var(--border-soft);
  background: var(--surface-1);
}

.scroll-dialog__heading {
  flex: 1;
  min-width: 0;
}

.scroll-dialog__title {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.5;
  color: var(--text-main);
}

.scroll-dialog__description {
  margin: 0.25rem 0 0;
  font-size: 0.8125rem;
  line-height: 1.6;
  color: var(--text-soft);
  overflow-wrap: anywhere;
}

.scroll-dialog__close {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 1.75rem;
  height: 1.75rem;
  border: none;
  border-radius: $radius-full;
  background: transparent;
  color: var(--text-soft);
  cursor: var(--interaction-cursor, pointer);
  transition:
    background-color 0.18s,
    color 0.18s;

  &:hover {
    background: var(--surface-2);
    color: var(--text-main);
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}

.scroll-dialog__body {
  flex: 1 1 auto;
  min-height: 0;
  padding: 1.25rem;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.scroll-dialog__footer {
  display: flex;
  flex: 0 0 auto;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.5rem;
  padding: 0.875rem 1rem;
  border-top: 1px solid var(--border-soft);
  background: var(--surface-1);
}

/* ---- 进入与退出 ---- */
.scrollable-dialog-enter-active,
.scrollable-dialog-leave-active {
  transition: opacity 0.2s ease;

  .scroll-dialog {
    transition:
      transform 0.2s ease,
      opacity 0.2s ease;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    .scroll-dialog {
      transition: none;
    }
  }
}

.scrollable-dialog-enter-from,
.scrollable-dialog-leave-to {
  opacity: 0;

  .scroll-dialog {
    transform: translateY(8px) scale(0.98);
    opacity: 0;
  }
}

@media (max-width: 640px) {
  .scroll-dialog__overlay {
    padding: 0.75rem;
  }

  .scroll-dialog {
    max-height: 92dvh;
  }
}
</style>
