<!--
  @file AdminMorphButton.vue
  @description 后台异步动作按钮（参考 Spectrum UI 的 morph button）：空闲、处理中、成功、失败四态之间宽度
  随内容收放，处理中显示旋转弧线，成功画勾、失败画叉并轻抖，状态变化经礼貌直播区播报；宽度由内容测量驱动，
  不引入第三方动效库，跟随明暗主题与降低动效偏好
-->
<template>
  <button
    ref="button"
    class="admin-morph"
    :class="`admin-morph--${state}`"
    :type="type"
    :disabled="disabled"
    :aria-busy="state === 'loading' || undefined"
    :aria-label="label"
    :aria-keyshortcuts="keyshortcuts || undefined"
    :title="title || undefined"
    :style="width ? `width: ${width}px` : undefined"
  >
    <span :key="state" ref="content" class="admin-morph__content">
      <template v-if="state === 'loading'">
        <svg class="admin-morph__spinner" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
        </svg>
        <span v-if="loadingLabel">{{ loadingLabel }}</span>
      </template>
      <template v-else-if="state === 'success'">
        <svg class="admin-morph__icon admin-morph__icon--pop" viewBox="0 0 24 24" aria-hidden="true">
          <path pathLength="1" d="M5 13l4.5 4.5L19 7" />
        </svg>
        <span v-if="successLabel">{{ successLabel }}</span>
      </template>
      <template v-else-if="state === 'error'">
        <svg class="admin-morph__icon" viewBox="0 0 24 24" aria-hidden="true">
          <path pathLength="1" d="M7 7l10 10" />
          <path pathLength="1" class="admin-morph__late" d="M17 7L7 17" />
        </svg>
        <span v-if="errorLabel">{{ errorLabel }}</span>
      </template>
      <template v-else>{{ label }}</template>
    </span>
    <span class="sr-only" role="status" aria-live="polite">{{ announcement }}</span>
  </button>
</template>

<script setup lang="ts">
type MorphState = 'idle' | 'loading' | 'success' | 'error'
const props = withDefaults(
  defineProps<{
    /** 空闲状态的按钮文案，同时作为无障碍名称 */
    label: string
    /** 受控状态：由调用方按提交进度切换 */
    state?: MorphState
    loadingLabel?: string
    successLabel?: string
    errorLabel?: string
    title?: string
    keyshortcuts?: string
    disabled?: boolean
    type?: 'button' | 'submit'
  }>(),
  {
    state: 'idle',
    loadingLabel: '',
    successLabel: '',
    errorLabel: '',
    title: '',
    keyshortcuts: '',
    disabled: false,
    type: 'submit',
  },
)
/** 左右内边距（px），与下样式中的 padding 保持一致，用于按内容宽度反推按钮宽度 */
const PADDING_X = 20
const button = ref<HTMLButtonElement | null>(null)
const content = ref<HTMLElement | null>(null)
const width = ref(0)
const announcement = computed(() => {
  if (props.state === 'loading') return props.loadingLabel || props.label
  if (props.state === 'success') return props.successLabel
  if (props.state === 'error') return props.errorLabel
  return ''
})
/** 内容不可压缩，量出它的实际宽度再给按钮定宽，宽高过渡才会平滑 */
function measure() {
  const el = content.value
  if (!el) return
  const next = Math.ceil(el.scrollWidth) + PADDING_X * 2
  // 测试环境与未挂载时量不到宽度，保持自适应，不写死 0
  if (next > PADDING_X * 2) width.value = next
}
watch(
  () => [props.state, props.label, props.loadingLabel, props.successLabel, props.errorLabel],
  () => nextTick(measure),
)
onMounted(() => {
  measure()
  if (typeof document !== 'undefined' && document.fonts) void document.fonts.ready.then(measure)
})
</script>

<style scoped lang="scss">
.admin-morph {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 2.75rem;
  padding: 0 1.25rem;
  overflow: hidden;
  border: 0;
  border-radius: 999px;
  background: var(--accent-action);
  box-shadow: 0 10px 24px color-mix(in srgb, var(--accent-action) 32%, transparent);
  color: #fff;
  font: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition:
    width 0.32s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.3s ease,
    box-shadow 0.3s ease,
    transform 0.18s ease;

  &:where(:hover:not(:disabled)) {
    background: var(--accent);
  }
  &:where(:active:not(:disabled)) {
    transform: scale(0.97);
  }
  &:where(:focus-visible) {
    outline: 2px solid var(--focus-ring);
    outline-offset: 3px;
  }
  &:where(:disabled) {
    box-shadow: none;
    cursor: not-allowed;
    opacity: 0.55;
  }

  &--loading {
    background: color-mix(in srgb, var(--accent-action) 90%, var(--text-main));
  }
  // 处理中虽然禁用，但要看起来仍在工作：不降透明度，光标交给全局的 progress 规则
  &--loading:disabled {
    cursor: progress;
    opacity: 1;
  }
  // 成功、失败用语义色打底，文字取当前主题的表面色，明暗两套都保持足够对比
  &--success {
    background: var(--success-text);
    box-shadow: 0 10px 24px color-mix(in srgb, var(--success-text) 30%, transparent);
    color: var(--surface-1);
  }
  &--error {
    background: var(--danger);
    box-shadow: 0 10px 24px color-mix(in srgb, var(--danger) 28%, transparent);
    color: var(--surface-1);
    animation: admin-morph-shake 0.25s ease-in-out;
  }
}

@media (prefers-reduced-motion: reduce) {
  .admin-morph {
    transition: none;
  }
  .admin-morph--error {
    animation: none;
  }
  .admin-morph__content,
  .admin-morph__icon path,
  .admin-morph__spinner {
    animation: none;
  }
}

.admin-morph__content {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  animation: admin-morph-in 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}

.admin-morph__spinner {
  flex: none;
  width: 1rem;
  height: 1rem;
  animation: admin-morph-spin 0.8s linear infinite;

  circle {
    fill: none;
    stroke: currentColor;
    stroke-width: 2.5;
    stroke-linecap: round;
    /* 圆周约 62.83，只画 75% 作为弧线 */
    stroke-dasharray: 47 63;
  }
}

.admin-morph__icon {
  flex: none;
  width: 1rem;
  height: 1rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2.5;

  path {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    animation: admin-morph-draw 0.25s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }
  &--pop {
    animation: admin-morph-pop 0.26s cubic-bezier(0.34, 1.4, 0.64, 1);
  }
}

.admin-morph__late {
  animation-delay: 0.05s;
}

@keyframes admin-morph-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes admin-morph-spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes admin-morph-draw {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes admin-morph-pop {
  from {
    transform: scale(0.6);
  }
  to {
    transform: scale(1);
  }
}

@keyframes admin-morph-shake {
  0%,
  100% {
    translate: 0;
  }
  20% {
    translate: -3px;
  }
  40% {
    translate: 3px;
  }
  60% {
    translate: -2px;
  }
  80% {
    translate: 2px;
  }
}
</style>
