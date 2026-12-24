<!--
  @file DatePicker.vue
  @description 通用日期选择器（替代样式无法定制的原生日期弹窗）：可手动输入的组合框 + 日期面板。
               未聚焦时显示本地化长日期，聚焦时切换为 YYYY-MM-DD 便于编辑；回车或失焦确认输入，
               接受 2019-03-15、2019/3/15、20190315 等写法，非法或超出范围时恢复原值并标为无效。
               点字段框打开面板且焦点留在输入框，↓ 或日历按钮把焦点交给面板；被 <label> 包住时，
               点标签文字或留白不会打开。面板默认与输入框起始边对齐，
               右侧放不下时与右缘对齐，仍放不下时贴视口边缘；下方不足时向上弹出。v-model 为 YYYY-MM-DD
-->
<template>
  <div ref="root" class="date-picker">
    <div
      class="input-field date-picker__field"
      :class="{ 'is-open': open, 'is-invalid': invalid === 'true' || typedInvalid, 'is-disabled': disabled }"
      @pointerdown="onFieldPointerDown"
    >
      <input
        :id="id"
        ref="input"
        class="date-picker__input"
        type="text"
        inputmode="numeric"
        autocomplete="off"
        spellcheck="false"
        role="combobox"
        aria-haspopup="dialog"
        :aria-expanded="open"
        :aria-controls="open ? panelId : undefined"
        :aria-invalid="invalid ?? (typedInvalid ? 'true' : undefined)"
        :aria-describedby="describedby"
        :aria-label="ariaLabel"
        :disabled="disabled"
        :placeholder="focused && !withTime ? 'YYYY-MM-DD' : placeholder || chooseLabel"
        :readonly="withTime"
        :value="text"
        @focus="onFocus"
        @blur="onBlur"
        @input="onInput"
        @keydown="onKeydown"
        @click="onInputClick"
      />
      <button
        type="button"
        class="date-picker__toggle"
        :aria-label="t('common.datePicker.open')"
        :disabled="disabled"
        @click="toggle"
      >
        <Icon name="lucide:calendar-days" aria-hidden="true" />
      </button>
    </div>

    <!-- 面板挂到 body 并用 fixed 定位：后台的折叠面板、滚动容器都带 overflow，留在原处会被裁掉 -->
    <Teleport to="body">
      <Transition name="date-picker-pop">
        <!-- 可能被 <label> 包裹：@click.prevent 阻止点击面板空白处被转发给输入框 -->
        <div
          v-if="open"
          :id="panelId"
          class="date-picker__popover"
          :style="popoverStyle"
          @keydown.esc.stop.prevent="close(true)"
          @click.prevent
        >
          <CommonDatePickerPanel
            ref="panel"
            :value="modelValue"
            :min="min"
            :max="max"
            :clearable="clearable"
            :with-time="withTime"
            @select="pick"
            @done="close(true)"
          />
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { parseIsoDate, parseTypedDate, toIsoDate } from '~/utils/calendarGrid'
import type { CalendarDate } from '~/utils/calendarGrid'

const props = defineProps<{
  modelValue: string
  id?: string
  /** 可选范围，YYYY-MM-DD，含端点 */
  min?: string
  max?: string
  placeholder?: string
  invalid?: 'true'
  describedby?: string
  /** 没有可见标签包裹时的可访问名称 */
  ariaLabel?: string
  disabled?: boolean
  /** 允许清空（筛选条件与可选字段） */
  clearable?: boolean
  /** 需要选择时间：v-model 为 YYYY-MM-DDTHH:mm（本地时间，与原生 datetime-local 一致） */
  withTime?: boolean
}>()
const emit = defineEmits<{ 'update:modelValue': [value: string]; change: [value: string] }>()
const { t, locale } = useI18n()
const chooseLabel = computed(() =>
  props.withTime ? t('common.datePicker.chooseDateTime') : t('common.datePicker.choose'),
)

const root = useTemplateRef<HTMLElement>('root')
const input = useTemplateRef<HTMLInputElement>('input')
const panel = useTemplateRef<{ focusCursor: () => Promise<void>; reveal: (date: CalendarDate) => void }>('panel')
const panelId = useId()
const open = ref(false)
/** 面板的视口坐标（position: fixed） */
const position = ref({ left: 0, top: 0 })
const popoverStyle = computed(() => ({ left: `${position.value.left}px`, top: `${position.value.top}px` }))
const focused = ref(false)
const draft = ref('')
const typedInvalid = ref(false)
// 面板选择或手动输入已写入新值：焦点回到输入框时不拿尚未回写的父级值覆盖草稿
const edited = ref(false)

const text = computed(() => {
  if (focused.value && !props.withTime) return draft.value
  const raw = props.modelValue ?? ''
  // utc-day-ok：只取用户输入的日期段，时间部分由 withTime 分支单独处理
  const date = parseIsoDate(raw.slice(0, 10))
  if (!date) return ''
  const local = new Date(date.year, date.month, date.day)
  if (props.withTime) {
    const match = /T(\d{2}):(\d{2})/.exec(raw)
    if (match) local.setHours(Number(match[1]), Number(match[2]))
    return new Intl.DateTimeFormat(locale.value, { dateStyle: 'long', timeStyle: 'short' }).format(local)
  }
  return new Intl.DateTimeFormat(locale.value, { dateStyle: 'long' }).format(local)
})

function outOfRange(iso: string) {
  return (!!props.min && iso < props.min) || (!!props.max && iso > props.max)
}

/** 面板 18.5rem 宽、日期约 22rem / 含时间约 26rem 高：先贴输入框左下，放不下再左移或上翻，始终留在视口内 */
const PANEL = { width: 296, height: { date: 368, datetime: 424 }, margin: 8, gap: 6 }
function place() {
  const rect = root.value?.getBoundingClientRect()
  if (!rect) return
  const height = props.withTime ? PANEL.height.datetime : PANEL.height.date
  const maxLeft = Math.max(PANEL.margin, window.innerWidth - PANEL.margin - PANEL.width)
  const left = Math.min(Math.max(rect.left, PANEL.margin), maxLeft)
  const below = rect.bottom + PANEL.gap
  const above = rect.top - height - PANEL.gap
  const top = below + height > window.innerHeight - PANEL.margin && above > PANEL.margin ? above : below
  position.value = {
    left: Math.round(left),
    top: Math.round(Math.max(PANEL.margin, Math.min(top, window.innerHeight - PANEL.margin - 48))),
  }
}

/** focusPanel 为 true 时把焦点交给面板（↓ 与日历按钮），否则焦点留在输入框继续输入 */
async function openPanel(focusPanel: boolean) {
  if (props.disabled) return
  if (!open.value) {
    place()
    open.value = true
  }
  await nextTick()
  const typed = focused.value ? parseTypedDate(draft.value) : null
  if (typed) panel.value?.reveal(typed)
  if (focusPanel) await panel.value?.focusCursor()
}
function close(returnFocus = false) {
  open.value = false
  if (returnFocus) input.value?.focus()
}
function toggle() {
  if (open.value) close(true)
  else void openPanel(true)
}

/**
 * 指针按在字段框里就打开面板（日历按钮自己处理）。
 * 组件常被 <label> 包住，浏览器会把点标签文字、留白产生的点击转发给输入框；
 * 这类转发只有 click 没有字段上的 pointerdown，据此区分，触发范围只落在框内。
 */
function onFieldPointerDown(event: Event) {
  const click = event as PointerEvent
  if (props.disabled || (click.button !== undefined && click.button !== 0)) return
  if ((event.target as HTMLElement | null)?.closest('button')) return
  void openPanel(false)
}
/** 键盘与辅助技术合成的点击没有指针事件（detail 为 0），补开一次 */
function onInputClick(event: MouseEvent) {
  if (event.detail === 0) void openPanel(false)
}

function emitValue(value: string) {
  typedInvalid.value = false
  draft.value = value
  edited.value = true
  if (value === props.modelValue) return
  emit('update:modelValue', value)
  emit('change', value)
}
function pick(value: string) {
  emitValue(value)
  // 选日期+时间时停留在面板，等确认后再关闭
  if (!props.withTime) close(true)
}

/** 确认手动输入：空串在可清空时清除，合法且在范围内时写入，否则恢复原值并标为无效 */
function commitTyped() {
  if (props.withTime) return
  const value = draft.value.trim()
  if (value === props.modelValue) return
  if (!value && props.clearable) return emitValue('')
  const date = value ? parseTypedDate(value) : null
  const iso = date ? toIsoDate(date) : ''
  if (iso && !outOfRange(iso)) return emitValue(iso)
  typedInvalid.value = true
  draft.value = props.modelValue
}

function onFocus() {
  focused.value = true
  // 刚通过面板或输入写入新值时，父级回写还没到组件，草稿保持新值，避免显示旧值后被失焦回滚
  if (!edited.value) draft.value = props.modelValue
  edited.value = false
  void nextTick(() => input.value?.select())
}
function onBlur() {
  commitTyped()
  focused.value = false
}
function onInput(event: Event) {
  draft.value = (event.target as HTMLInputElement).value
  typedInvalid.value = false
  const date = parseTypedDate(draft.value)
  if (date && open.value) panel.value?.reveal(date)
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter') {
    // 回车只确认日期，不提交外层表单
    event.preventDefault()
    commitTyped()
    close()
  } else if (event.key === 'ArrowDown') {
    event.preventDefault()
    void openPanel(true)
  } else if (event.key === 'Escape' && open.value) {
    event.preventDefault()
    close()
  }
}

// 点击组件外部关闭
function onPointerDown(event: PointerEvent) {
  const target = event.target as Node
  if (open.value && root.value && !root.value.contains(target)) {
    // 面板已挂到 body，不在 root 内，点击面板自身不算外部
    const node = target as HTMLElement
    if (!node.closest?.('.date-picker__popover')) close()
  }
}
/** 页面滚动或窗口缩放时面板跟随输入框 */
function onViewportChange() {
  if (open.value) place()
}
onMounted(() => {
  document.addEventListener('pointerdown', onPointerDown)
  window.addEventListener('scroll', onViewportChange, true)
  window.addEventListener('resize', onViewportChange)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  window.removeEventListener('scroll', onViewportChange, true)
  window.removeEventListener('resize', onViewportChange)
})
</script>

<style scoped lang="scss">
.date-picker {
  position: relative;
  min-width: 0;
}
.date-picker__field {
  display: flex;
  align-items: center;
  min-height: 2.5rem;
  padding: 0 0.25rem 0 0.75rem;
  border-color: var(--border);
  border-radius: 0.5rem;
  background: var(--surface-1);

  &.is-open,
  &:focus-within {
    border-color: var(--border-hover);
    box-shadow: 0 0 0 3px var(--accent-soft);
  }
  &.is-invalid {
    border-color: var(--danger);
  }
  &.is-disabled {
    opacity: 0.6;
  }
}
// 百分比宽度让输入框的最小内容宽度按 0 计（窄列并排字段不被撑出横向滚动），
// 首选宽度仍取默认宽度（筛选栏等按内容定宽的位置不会缩成只剩按钮）
.date-picker__input {
  flex: 1 1 auto;
  width: 100%;
  min-width: 0;
  padding: 0.5rem 0;
  border: 0;
  background: none;
  color: var(--text-main);
  font: inherit;
  outline: none;

  &::placeholder {
    color: var(--text-soft);
  }
  &:disabled {
    cursor: not-allowed;
  }
  &[readonly] {
    cursor: pointer;
  }
}
// 图标放在起始侧，与 shadcn / Spectrum 的日期触发按钮一致
.date-picker__toggle {
  display: inline-flex;
  flex-shrink: 0;
  order: -1;
  align-items: center;
  justify-content: center;
  width: 1.75rem;
  height: 1.75rem;
  margin-right: 0.25rem;
  padding: 0;
  border: 0;
  border-radius: $radius-sm;
  background: none;
  color: var(--text-muted);
  cursor: pointer;

  &:hover:not(:disabled) {
    background: var(--hover);
    color: var(--text-main);
  }
  &:focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 1px;
  }
  &:disabled {
    cursor: not-allowed;
  }
}
.date-picker__popover {
  position: fixed;
  // 高于后台动画弹窗（240），否则挂在 body 的面板会被遮罩盖住
  z-index: 260;
  width: 18.5rem;
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: $radius-lg;
  background: var(--surface-1);
  box-shadow:
    var(--shadow-card),
    0 12px 32px rgba(0, 0, 0, 0.12);
}
.date-picker-pop-enter-active,
.date-picker-pop-leave-active {
  transition:
    opacity 0.14s ease,
    transform 0.14s ease;
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}
.date-picker-pop-enter-from,
.date-picker-pop-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
