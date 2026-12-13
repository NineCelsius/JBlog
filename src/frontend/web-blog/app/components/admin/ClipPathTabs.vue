<!-- @file ClipPathTabs.vue @description 后台的裁剪区标签组：选中底块以 clip-path 平移过渡，标签文字随裁剪区域换色 -->
<template>
  <div class="clip-tabs">
    <div ref="stageRef" class="clip-tabs__stage">
      <div class="clip-tabs__list" role="tablist" :aria-label="ariaLabel">
        <button
          v-for="(item, index) in items"
          :key="item.value"
          :ref="(el) => setTrigger(item.value, el)"
          type="button"
          role="tab"
          class="clip-tabs__cell clip-tabs__trigger"
          :class="{ 'clip-tabs__trigger--current': item.value === current?.value }"
          :aria-selected="item.value === current?.value"
          :tabindex="item.value === current?.value ? 0 : -1"
          @click="select(item.value)"
          @keydown="move($event, index)"
        >
          <Icon v-if="item.icon" :name="item.icon" size="15" aria-hidden="true" />
          <span class="clip-tabs__label">{{ item.label }}</span>
          <span v-if="item.badge" class="clip-tabs__badge">{{ item.badge }}</span>
        </button>
      </div>
      <!-- 选中态单独一层：与标签网格同尺寸，只露出当前标签那块裁剪区域，过渡时跨过间隙连成一片 -->
      <div class="clip-tabs__layer" aria-hidden="true" :style="{ clipPath, transitionDuration }">
        <span v-for="item in items" :key="item.value" class="clip-tabs__cell clip-tabs__cell--current">
          <Icon v-if="item.icon" :name="item.icon" size="15" />
          <span class="clip-tabs__label">{{ item.label }}</span>
          <span v-if="item.badge" class="clip-tabs__badge">{{ item.badge }}</span>
        </span>
      </div>
    </div>
    <div class="clip-tabs__panel" role="tabpanel" :aria-label="current?.label">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  items: { value: string; label: string; icon?: string; badge?: string }[]
  modelValue: string
  ariaLabel: string
}>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

// 传入值失效时回落到第一个标签，避免面板空白
const current = computed(() => props.items.find((item) => item.value === props.modelValue) ?? props.items[0])
const stageRef = ref<HTMLElement>()
const triggers = new Map<string, HTMLElement>()
const clipPath = ref('inset(0 100% 0 0 round 9999px)')
const transitionDuration = ref('0ms')
let measured = false
let frame = 0

function setTrigger(value: string, el: unknown) {
  if (el instanceof HTMLElement) triggers.set(value, el)
  else triggers.delete(value)
}
function select(value: string) {
  if (value !== current.value?.value) emit('update:modelValue', value)
}
/** 手动启用：方向键与 Home/End 在标签间移动焦点并立即切换 */
function move(event: KeyboardEvent, index: number) {
  const last = props.items.length - 1
  const target =
    event.key === 'ArrowRight'
      ? (index + 1) % props.items.length
      : event.key === 'ArrowLeft'
        ? (index - 1 + props.items.length) % props.items.length
        : event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? last
            : -1
  if (target < 0) return
  event.preventDefault()
  const item = props.items[target]
  if (!item) return
  select(item.value)
  triggers.get(item.value)?.focus()
}
const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const px = (value: number) => `${Math.max(0, Math.round(value * 100) / 100)}px`
/** 用选中标签相对舞台的矩形换算 inset，首次测量与窗口尺寸变化不做过渡 */
function updateClip(animate: boolean) {
  const stage = stageRef.value
  const active = current.value ? triggers.get(current.value.value) : undefined
  if (!stage || !active) return
  const stageRect = stage.getBoundingClientRect()
  const rect = active.getBoundingClientRect()
  if (!rect.width) return
  clipPath.value = `inset(${px(rect.top - stageRect.top)} ${px(stageRect.right - rect.right)} ${px(
    stageRect.bottom - rect.bottom,
  )} ${px(rect.left - stageRect.left)} round ${px(rect.height / 2)})`
  transitionDuration.value = animate && measured && !reducedMotion() ? '260ms' : '0ms'
  measured = true
}
function schedule(animate: boolean) {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(() => updateClip(animate))
}
const itemsKey = computed(() => props.items.map((item) => item.value).join('\u0000'))
watch(current, () => void nextTick(() => schedule(true)))
watch(itemsKey, () => void nextTick(() => schedule(false)))
let observer: ResizeObserver | undefined
onMounted(() => {
  void nextTick(() => {
    schedule(false)
    if (typeof ResizeObserver === 'undefined') return
    observer = new ResizeObserver(() => schedule(false))
    if (stageRef.value) observer.observe(stageRef.value)
    triggers.forEach((trigger) => observer?.observe(trigger))
  })
  window.addEventListener('resize', onResize)
})
function onResize() {
  schedule(false)
}
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  observer?.disconnect()
  window.removeEventListener('resize', onResize)
})
</script>

<style scoped lang="scss">
.clip-tabs {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.clip-tabs__stage {
  position: relative;
  min-width: 0;
}
.clip-tabs__list,
.clip-tabs__layer {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
}
.clip-tabs__layer {
  position: absolute;
  inset: 0;
  background: var(--accent-action);
  pointer-events: none;
  transition-property: clip-path;
  transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}
.clip-tabs__cell {
  display: flex;
  flex: 1 1 6.75rem;
  gap: 0.375rem;
  align-items: center;
  justify-content: center;
  min-width: 0;
  min-height: 2.25rem;
  border: 0;
  border-radius: $radius-full;
  padding: 0 0.75rem;
  font-size: 0.8125rem;
  font-weight: 500;
  white-space: nowrap;
}
.clip-tabs__trigger {
  background: transparent;
  color: var(--text-muted);
  cursor: var(--interaction-cursor, pointer);
  transition: $transition-fast;
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
  &:hover {
    color: var(--text-main);
  }
  &:focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }
}
.clip-tabs__cell--current {
  overflow: hidden;
  color: #fff;
}
.clip-tabs__label {
  overflow: hidden;
  text-overflow: ellipsis;
}
.clip-tabs__badge {
  flex: none;
  border-radius: $radius-full;
  padding: 0.0625rem 0.375rem;
  background: var(--surface-3);
  color: var(--text-muted);
  font-size: 0.6875rem;
  font-weight: 600;
}
.clip-tabs__cell--current .clip-tabs__badge {
  background: rgba(255, 255, 255, 0.22);
  color: #fff;
}
</style>
