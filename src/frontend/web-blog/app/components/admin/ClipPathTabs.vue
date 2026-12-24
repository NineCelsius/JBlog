<!-- @file ClipPathTabs.vue @description 后台标签组：选中胶囊跟随标签宽度弹动，图标只在选中标签展开，文字按胶囊裁剪换色 -->
<template>
  <div class="clip-tabs">
    <div class="clip-tabs__head">
      <div ref="stageRef" class="clip-tabs__stage">
        <div ref="listRef" class="clip-tabs__list" role="tablist" :aria-label="ariaLabel">
          <span ref="pillRef" class="clip-tabs__pill" aria-hidden="true" />
          <button
            v-for="(item, index) in items"
            :key="item.value"
            type="button"
            role="tab"
            class="clip-tabs__trigger"
            :class="{ 'clip-tabs__trigger--current': item.value === current?.value }"
            :aria-selected="item.value === current?.value"
            :aria-label="item.label"
            :tabindex="item.value === current?.value ? 0 : -1"
            @click="select(item.value)"
            @keydown="move($event, index)"
          >
            <span v-if="item.icon" class="clip-tabs__icon" aria-hidden="true">
              <Icon :name="item.icon" size="15" />
            </span>
            <span class="clip-tabs__label">{{ item.label }}</span>
            <span v-if="item.badge" class="clip-tabs__badge">{{ item.badge }}</span>
          </button>
        </div>
      </div>
      <div v-if="$slots.action" class="clip-tabs__action">
        <slot name="action" />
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

const current = computed(() => props.items.find((item) => item.value === props.modelValue) ?? props.items[0])
const stageRef = ref<HTMLElement>()
const listRef = ref<HTMLElement>()
const pillRef = ref<HTMLElement>()
const box = reactive({ x: 0, y: 0, width: 0, height: 36 })
const velocity = { x: 0, y: 0, width: 0, height: 0 }
let frame = 0
let lastTime = 0
let animateUntil = 0
let stageWidth = 0

function select(value: string) {
  if (value !== current.value?.value) emit('update:modelValue', value)
}
/** 方向键与 Home/End 在标签间移动焦点并立即切换 */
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
  listRef.value?.querySelectorAll<HTMLElement>('.clip-tabs__trigger')[target]?.focus()
}
const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
/** 选中标签此刻的实际盒子；图标展开时会连续变化，胶囊逐帧跟随 */
function targetBox() {
  const list = listRef.value
  const active = list?.querySelector<HTMLElement>('.clip-tabs__trigger--current')
  if (!list || !active) return undefined
  const listRect = list.getBoundingClientRect()
  const rect = active.getBoundingClientRect()
  return {
    x: rect.left - listRect.left + list.scrollLeft,
    y: rect.top - listRect.top + list.scrollTop,
    width: rect.width,
    height: rect.height,
  }
}
function render() {
  const pill = pillRef.value
  if (!pill) return
  pill.style.transform = `translate3d(${box.x}px, ${box.y}px, 0)`
  pill.style.width = `${box.width}px`
  pill.style.height = `${box.height}px`
}
function snap() {
  const target = targetBox()
  if (!target) return
  Object.assign(box, target)
  velocity.x = velocity.y = velocity.width = velocity.height = 0
  render()
}
/** 刚度与阻尼对齐 beUI 的 spring，选中胶囊先冲到目标附近再收住 */
function step(target: ReturnType<typeof targetBox>, elapsed: number) {
  if (!target) return
  const stiffness = 245
  const damping = 36
  const mass = 1.2
  const substeps = 4
  const delta = Math.min(0.032, elapsed / 1000) / substeps
  const keys = ['x', 'y', 'width', 'height'] as const
  for (let index = 0; index < substeps; index += 1) {
    for (const key of keys) {
      const acceleration = ((target[key] - box[key]) * stiffness) / mass - (velocity[key] * damping) / mass
      velocity[key] += acceleration * delta
      box[key] += velocity[key] * delta
    }
  }
}
function animate() {
  cancelAnimationFrame(frame)
  const target = targetBox()
  if (!target) return
  if (reducedMotion()) {
    Object.assign(box, target)
    render()
    return
  }
  animateUntil = performance.now() + 700
  lastTime = performance.now()
  const tick = (now: number) => {
    const live = targetBox()
    if (live) step(live, now - lastTime)
    lastTime = now
    render()
    const settled =
      Math.abs(velocity.x) + Math.abs(velocity.y) + Math.abs(velocity.width) < 0.05 &&
      (!live || Math.abs(live.x - box.x) + Math.abs(live.width - box.width) < 0.5)
    if (now < animateUntil && !settled) frame = requestAnimationFrame(tick)
    else snap()
  }
  frame = requestAnimationFrame(tick)
}
const contentKey = computed(() =>
  props.items.map((item) => `${item.value}\u0000${item.label}\u0000${item.badge ?? ''}`).join('\u0001'),
)
watch(current, () => void nextTick(animate))
// 增删标签后当前项可能换位，图标也会重新展开；用动画跟随而不是立即定格，避免量到展开前的窄宽度
watch(contentKey, () => void nextTick(animate))
const observer =
  typeof ResizeObserver === 'undefined'
    ? undefined
    : new ResizeObserver(() => {
        const width = stageRef.value?.clientWidth ?? 0
        if (width && width !== stageWidth) {
          stageWidth = width
          void nextTick(snap)
        }
      })
onMounted(() => {
  void nextTick(() => {
    stageWidth = stageRef.value?.clientWidth ?? 0
    snap()
    if (observer && stageRef.value) observer.observe(stageRef.value)
  })
  window.addEventListener('resize', snap)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  observer?.disconnect()
  window.removeEventListener('resize', snap)
})
</script>

<style scoped lang="scss">
.clip-tabs {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.clip-tabs__head {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
}
.clip-tabs__action {
  flex: none;
  padding-top: 0.125rem;
}
@media (max-width: 640px) {
  .clip-tabs__head {
    flex-wrap: wrap;
  }
  .clip-tabs__action {
    width: 100%;
    padding-top: 0;
  }
}
.clip-tabs__stage {
  flex: 1;
  min-width: 0;
}
.clip-tabs__list {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  align-items: center;
}
.clip-tabs__pill {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
  border-radius: $radius-full;
  background: var(--accent-action);
  pointer-events: none;
  will-change: transform, width, height;
}
.clip-tabs__trigger {
  position: relative;
  z-index: 1;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  min-height: 2.25rem;
  border: 0;
  border-radius: $radius-full;
  gap: 0.375rem;
  padding: 0 0.875rem;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.8125rem;
  font-weight: 500;
  white-space: nowrap;
  cursor: var(--interaction-cursor, pointer);
  transition: color 0.16s ease;
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
  &:hover {
    color: var(--text-main);
  }
  &.clip-tabs__trigger--current {
    color: #fff;
  }
  &:focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }
}

// 图标宽度从 0 弹簧展开，选中标签因此变宽，胶囊随每一帧重新测量
.clip-tabs__icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 0;
  height: 15px;
  margin-inline-end: 0;
  overflow: hidden;
  opacity: 0;
  transform: scale(0.6);
  transition:
    width 280ms cubic-bezier(0.34, 1.56, 0.64, 1),
    margin-inline-end 280ms cubic-bezier(0.34, 1.56, 0.64, 1),
    opacity 160ms ease,
    transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1);
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}
.clip-tabs__trigger--current .clip-tabs__icon {
  width: 15px;
  margin-inline-end: 0.375rem;
  opacity: 1;
  transform: scale(1);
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
.clip-tabs__trigger--current .clip-tabs__badge {
  background: rgba(255, 255, 255, 0.22);
  color: #fff;
}
</style>

