<!--
  @file CommonAnimatedModal.vue
  @description 带弹性倾斜入场与模糊遮罩的模态弹窗；结构参考 Velora animated-modal，
              颜色、圆角、边框与阴影全部取自本站后台主题变量
-->
<template>
  <Teleport to="body">
    <Transition name="animated-modal" appear :duration="{ enter: 460, leave: 220 }">
      <div v-if="open" class="animated-modal">
        <div class="animated-modal__backdrop" aria-hidden="true" />
        <div class="animated-modal__viewport" @click.self="close">
          <div
            ref="panelRef"
            class="animated-modal__panel admin-shell admin-ui"
            :class="`animated-modal__panel--${size}`"
            role="dialog"
            aria-modal="true"
            :aria-labelledby="titleId"
            :aria-describedby="description ? descriptionId : undefined"
            tabindex="-1"
          >
            <header class="animated-modal__header">
              <div class="animated-modal__heading">
                <h2 :id="titleId" class="animated-modal__title">{{ title }}</h2>
                <p v-if="description" :id="descriptionId" class="animated-modal__description">
                  {{ description }}
                </p>
              </div>
              <button
                type="button"
                class="animated-modal__close"
                :aria-label="closeLabel"
                :disabled="closeDisabled"
                @click="close"
              >
                <Icon name="lucide:x" size="16" aria-hidden="true" />
              </button>
            </header>
            <div class="animated-modal__body">
              <slot />
            </div>
            <footer v-if="$slots.footer" class="animated-modal__footer">
              <slot name="footer" />
            </footer>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    open: boolean
    title: string
    description?: string
    closeLabel: string
    size?: 'sm' | 'md' | 'lg'
    closeDisabled?: boolean
    /** 弹窗打开时优先聚焦的元素选择器 */
    initialFocus?: string
  }>(),
  {
    description: '',
    size: 'md',
    closeDisabled: false,
    initialFocus: '',
  },
)
const emit = defineEmits<{ close: [] }>()
const titleId = useId()
const descriptionId = useId()
const panelRef = ref<HTMLElement | null>(null)

function close() {
  if (props.closeDisabled) return
  emit('close')
}
useModalFocus(() => props.open, panelRef, {
  close,
  initialFocus: () => {
    const selector = props.initialFocus
    return selector ? (panelRef.value?.querySelector<HTMLElement>(selector) ?? null) : null
  },
})
</script>

<style scoped lang="scss">
.animated-modal {
  position: fixed;
  inset: 0;
  z-index: 240;
  display: grid;
  place-items: center;
  padding: 1.25rem;
  perspective: 1400px;
}

.animated-modal__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(8, 12, 20, 0.52);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.animated-modal__viewport {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  min-height: 0;
  padding: 0.5rem;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.animated-modal__panel {
  position: relative;
  display: flex;
  flex-direction: column;
  width: min(560px, 100%);
  max-height: min(88dvh, 46rem);
  overflow: hidden;
  border: 1px solid var(--admin-card-border);
  border-radius: 1rem;
  background: var(--surface-1);
  color: var(--text-main);
  box-shadow:
    0 30px 70px rgba(15, 23, 42, 0.32),
    0 12px 24px rgba(15, 23, 42, 0.18);
  transform-origin: 50% 50%;
  transform-style: preserve-3d;
  will-change: transform, opacity;

  &--sm {
    width: min(420px, 100%);
  }
  &--lg {
    width: min(720px, 100%);
  }
}

.animated-modal__header {
  display: flex;
  flex: 0 0 auto;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1.25rem 3.25rem 0.875rem 1.5rem;
  border-bottom: 1px solid var(--border-soft);
}

.animated-modal__heading {
  flex: 1;
  min-width: 0;
}

.animated-modal__title {
  margin: 0;
  color: var(--text-main);
  font-size: 1.125rem;
  font-weight: 650;
  letter-spacing: -0.01em;
  line-height: 1.4;
}

.animated-modal__description {
  margin: 0.3rem 0 0;
  color: var(--text-muted);
  font-size: 0.8125rem;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.animated-modal__close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  min-height: 0;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 999px;
  background: transparent;
  box-shadow: none;
  color: var(--text-muted);
  cursor: var(--interaction-cursor, pointer);
  transition:
    background-color 0.16s,
    border-color 0.16s,
    color 0.16s;

  &:where(:hover:not(:disabled)) {
    border-color: var(--admin-card-border);
    background: var(--surface-2);
    color: var(--text-main);
  }
  &:where(:focus-visible) {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }
  &:where(:disabled) {
    opacity: 0.5;
  }
}

.animated-modal__body {
  flex: 1 1 auto;
  min-height: 0;
  padding: 1.25rem 1.5rem;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.animated-modal__footer {
  display: flex;
  flex: 0 0 auto;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
  padding: 0.875rem 1.5rem;
  border-top: 1px solid var(--border-soft);
  background: color-mix(in srgb, var(--surface-2) 38%, transparent);
}

/* ---- 弹性倾斜入场 ---- */
.animated-modal-enter-active .animated-modal__backdrop,
.animated-modal-leave-active .animated-modal__backdrop {
  transition: opacity 0.2s ease;
}
.animated-modal-enter-from .animated-modal__backdrop,
.animated-modal-leave-to .animated-modal__backdrop {
  opacity: 0;
}
.animated-modal-enter-active .animated-modal__panel {
  animation: animated-modal-spring-in 0.46s cubic-bezier(0.2, 0.9, 0.2, 1) both;
}
.animated-modal-leave-active {
  pointer-events: none;
}
.animated-modal-leave-active .animated-modal__panel {
  pointer-events: none;
  animation: animated-modal-spring-out 0.22s ease both;
}

@keyframes animated-modal-spring-in {
  0% {
    opacity: 0;
    transform: translateY(24px) scale(0.9) rotateX(14deg);
  }
  62% {
    opacity: 1;
    transform: translateY(-3px) scale(1.012) rotateX(-1deg);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1) rotateX(0);
  }
}

@keyframes animated-modal-spring-out {
  0% {
    opacity: 1;
    transform: translateY(0) scale(1) rotateX(0);
  }
  100% {
    opacity: 0;
    transform: translateY(16px) scale(0.96) rotateX(6deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .animated-modal-enter-active .animated-modal__backdrop,
  .animated-modal-leave-active .animated-modal__backdrop,
  .animated-modal-enter-active .animated-modal__panel,
  .animated-modal-leave-active .animated-modal__panel,
  .animated-modal__close {
    transition: none;
    animation: none;
  }
}

@media (max-width: 640px) {
  .animated-modal {
    padding: 0.75rem;
  }
  .animated-modal__viewport {
    padding: 0;
  }
  .animated-modal__panel {
    max-height: 92dvh;
    border-radius: 0.875rem;
  }
  .animated-modal__header {
    padding: 1rem 3rem 0.75rem 1rem;
  }
  .animated-modal__body {
    padding: 1rem;
  }
  .animated-modal__footer {
    padding: 0.75rem 1rem;
  }
}
</style>
