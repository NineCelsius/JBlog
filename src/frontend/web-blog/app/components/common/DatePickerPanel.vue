<!--
  @file DatePickerPanel.vue
  @description 日期选择器的面板（参考 shadcn/ui calendar 与 Spectrum UI datetime-picker）：月份与年份用下拉选择，
               月名按站点界面语言取本地化名称；月历固定 6 行；可选时间与「今天」「清除」快捷操作；
               键盘：方向键逐日、PageUp/PageDown 切月（Shift 切年）、Home/End 到本周首尾，roving tabindex；
               只负责浏览与选择，弹出、定位与关闭由 CommonDatePicker 负责
-->
<template>
  <div ref="root" class="date-picker-panel" role="dialog" :aria-label="dialogLabel">
    <div class="date-picker-panel__header">
      <button
        type="button"
        class="date-picker__nav"
        :aria-label="t('common.datePicker.previousMonth')"
        @click="shift(-1)"
      >
        <Icon name="lucide:chevron-left" aria-hidden="true" />
      </button>
      <div class="date-picker-panel__selects">
        <span class="date-picker__select">
          <select
            :value="cursor.month"
            class="date-picker__select-input"
            :aria-label="t('common.datePicker.month')"
            @change="chooseMonth(Number(($event.target as HTMLSelectElement).value))"
          >
            <option v-for="(name, month) in monthNames" :key="month" :value="month">{{ name }}</option>
          </select>
          <Icon name="lucide:chevron-down" aria-hidden="true" />
        </span>
        <span class="date-picker__select">
          <select
            :value="cursor.year"
            class="date-picker__select-input"
            :aria-label="t('common.datePicker.year')"
            @change="chooseYear(Number(($event.target as HTMLSelectElement).value))"
          >
            <option v-for="year in years" :key="year" :value="year">{{ year }}</option>
          </select>
          <Icon name="lucide:chevron-down" aria-hidden="true" />
        </span>
      </div>
      <button type="button" class="date-picker__nav" :aria-label="t('common.datePicker.nextMonth')" @click="shift(1)">
        <Icon name="lucide:chevron-right" aria-hidden="true" />
      </button>
    </div>

    <div class="date-picker-panel__days" role="grid" :aria-label="title">
      <div class="date-picker-panel__row" role="row">
        <span v-for="name in weekdays" :key="name" class="date-picker-panel__weekday" role="columnheader">{{
          name
        }}</span>
      </div>
      <div v-for="(week, row) in weeks" :key="row" class="date-picker-panel__row" role="row">
        <button
          v-for="cell in week"
          :key="cell.iso"
          type="button"
          role="gridcell"
          class="date-picker__day"
          :class="{
            'is-outside': !cell.inMonth,
            'is-today': cell.iso === todayIso,
            'is-selected': cell.iso === selectedIso,
          }"
          :tabindex="cell.iso === cursorIso ? 0 : -1"
          :disabled="outOfRange(cell.iso)"
          :aria-selected="cell.iso === selectedIso"
          :aria-current="cell.iso === todayIso ? 'date' : undefined"
          :aria-label="formatLong(cell)"
          :data-iso="cell.iso"
          @click="pick(cell)"
          @keydown="onDayKey($event, cell)"
        >
          {{ cell.day }}
        </button>
      </div>
    </div>

    <div v-if="withTime" class="date-picker-panel__time">
      <span class="date-picker__select date-picker__select--time">
        <select
          :value="hour"
          class="date-picker__select-input"
          :aria-label="t('common.datePicker.hour')"
          @change="setHour(Number(($event.target as HTMLSelectElement).value))"
        >
          <option v-for="option in hours" :key="option" :value="option">{{ pad(option) }}</option>
        </select>
        <Icon name="lucide:chevron-down" aria-hidden="true" />
      </span>
      <span class="date-picker-panel__colon">:</span>
      <span class="date-picker__select date-picker__select--time">
        <select
          :value="minute"
          class="date-picker__select-input"
          :aria-label="t('common.datePicker.minute')"
          @change="setMinute(Number(($event.target as HTMLSelectElement).value))"
        >
          <option v-for="option in minutes" :key="option" :value="option">{{ pad(option) }}</option>
        </select>
        <Icon name="lucide:chevron-down" aria-hidden="true" />
      </span>
    </div>

    <div class="date-picker-panel__footer">
      <button v-if="clearable && value" type="button" class="date-picker__clear" @click="emit('select', '')">
        {{ t('common.datePicker.clear') }}
      </button>
      <button type="button" class="date-picker__today" :disabled="outOfRange(todayIso)" @click="pick(today)">
        {{ t('common.datePicker.today') }}
      </button>
      <button v-if="withTime" type="button" class="date-picker__confirm" @click="emit('done')">
        {{ t('common.datePicker.confirm') }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { addDays, addMonths, monthGrid, parseIsoDate, toIsoDate, todayDate, weekdayColumn } from '~/utils/calendarGrid'
import type { CalendarDate } from '~/utils/calendarGrid'

const props = defineProps<{
  /** withTime 时是 YYYY-MM-DDTHH:mm，否则是 YYYY-MM-DD；空串表示未选 */
  value: string
  min?: string
  max?: string
  clearable?: boolean
  /** 需要选择时间（datetime） */
  withTime?: boolean
}>()
const emit = defineEmits<{ select: [value: string]; done: [] }>()
const { t, locale } = useI18n()

const root = useTemplateRef<HTMLElement>('root')
const today = todayDate()
const todayIso = toIsoDate(today)

const pad = (value: number) => String(value).padStart(2, '0')
const raw = computed(() => props.value ?? '')
// utc-day-ok：只取用户输入的日期段，时间部分由 timePart 单独处理
const datePart = computed(() => raw.value.slice(0, 10))
const selected = computed(() => parseIsoDate(datePart.value))
const selectedIso = computed(() => (selected.value ? toIsoDate(selected.value) : ''))
const timePart = computed(() => {
  const match = /^(\d{2}):(\d{2})/.exec(raw.value.slice(11))
  if (match) return { hour: Number(match[1]), minute: Number(match[2]) }
  const now = new Date()
  return { hour: now.getHours(), minute: now.getMinutes() }
})
const hour = ref(timePart.value.hour)
const minute = ref(timePart.value.minute)
watch(timePart, (next) => {
  hour.value = next.hour
  minute.value = next.minute
})

const cursor = ref<CalendarDate>(selected.value ?? today)
const cursorIso = computed(() => toIsoDate(cursor.value))

// 中文习惯周一开头，英文周日开头
const weekStart = computed<0 | 1>(() => (locale.value === 'en' ? 0 : 1))
const weeks = computed(() => {
  const cells = monthGrid(cursor.value.year, cursor.value.month, weekStart.value)
  return Array.from({ length: 6 }, (_, row) => cells.slice(row * 7, row * 7 + 7))
})
const weekdays = computed(() => {
  const format = new Intl.DateTimeFormat(locale.value, { weekday: 'narrow' })
  // 2023-01-01 为周日
  return Array.from({ length: 7 }, (_, index) => format.format(new Date(2023, 0, 1 + weekStart.value + index)))
})
/** 月份名跟随界面语言：zh-CN 为「1月…12月」，en 为「Jan…Dec」 */
const monthNames = computed(() => {
  const format = new Intl.DateTimeFormat(locale.value, { month: 'short' })
  return Array.from({ length: 12 }, (_, month) => format.format(new Date(2023, month, 1)))
})
const years = computed(() => {
  const base = today.year
  const list = Array.from({ length: 101 }, (_, index) => base - 50 + index)
  if (!list.includes(cursor.value.year)) list.push(cursor.value.year)
  return list.sort((a, b) => a - b)
})
const hours = Array.from({ length: 24 }, (_, index) => index)
const minutes = Array.from({ length: 60 }, (_, index) => index)
const title = computed(() =>
  new Intl.DateTimeFormat(locale.value, { year: 'numeric', month: 'long' }).format(
    new Date(cursor.value.year, cursor.value.month, 1),
  ),
)
const dialogLabel = computed(() =>
  props.withTime ? t('common.datePicker.dialogDateTime') : t('common.datePicker.dialog'),
)

function formatLong(date: CalendarDate) {
  return new Intl.DateTimeFormat(locale.value, { dateStyle: 'long' }).format(new Date(date.year, date.month, date.day))
}
function outOfRange(iso: string) {
  return (!!props.min && iso < props.min) || (!!props.max && iso > props.max)
}
/** 组装对外值：日期或日期+时间 */
function compose(iso: string) {
  return props.withTime ? `${iso}T${pad(hour.value)}:${pad(minute.value)}` : iso
}
function pick(date: CalendarDate) {
  const iso = toIsoDate(date)
  if (outOfRange(iso)) return
  emit('select', compose(iso))
  // 选时间时停在面板里，等确认或改时间
  if (!props.withTime) return
  cursor.value = date
}
function shift(direction: 1 | -1) {
  cursor.value = addMonths(cursor.value, direction)
}
function chooseYear(year: number) {
  cursor.value = addMonths(cursor.value, (year - cursor.value.year) * 12)
}
async function chooseMonth(month: number) {
  cursor.value = addMonths(cursor.value, month - cursor.value.month)
  await focusCursor()
}
function setHour(value: number) {
  hour.value = value
  emit('select', compose(selectedIso.value || cursorIso.value))
}
function setMinute(value: number) {
  minute.value = value
  emit('select', compose(selectedIso.value || cursorIso.value))
}

/** 把键盘焦点交给光标所在日期 */
async function focusCursor() {
  await nextTick()
  root.value?.querySelector<HTMLElement>(`[data-iso="${cursorIso.value}"]`)?.focus()
}
/** 手动输入合法日期时让面板跟随（不移动焦点） */
function reveal(date: CalendarDate) {
  cursor.value = date
}

function onDayKey(event: KeyboardEvent, cell: CalendarDate) {
  const moves: Record<string, () => CalendarDate> = {
    ArrowLeft: () => addDays(cell, -1),
    ArrowRight: () => addDays(cell, 1),
    ArrowUp: () => addDays(cell, -7),
    ArrowDown: () => addDays(cell, 7),
    PageUp: () => addMonths(cell, event.shiftKey ? -12 : -1),
    PageDown: () => addMonths(cell, event.shiftKey ? 12 : 1),
    Home: () => addDays(cell, -weekdayColumn(cell, weekStart.value)),
    End: () => addDays(cell, 6 - weekdayColumn(cell, weekStart.value)),
  }
  const move = moves[event.key]
  if (!move) return
  event.preventDefault()
  cursor.value = move()
  void focusCursor()
}

defineExpose({ focusCursor, reveal })
</script>

<style scoped lang="scss">
.date-picker-panel__header {
  display: flex;
  gap: 0.25rem;
  align-items: center;
  margin-bottom: 0.5rem;
}
.date-picker-panel__selects {
  display: flex;
  flex: 1;
  gap: 0.25rem;
  justify-content: center;
  min-width: 0;
}
.date-picker__select {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-width: 0;

  svg,
  .iconify {
    position: absolute;
    right: 0.4rem;
    color: var(--text-soft);
    font-size: 0.75rem;
    pointer-events: none;
  }
}
.date-picker__select-input {
  min-height: 2rem;
  max-width: 8.5rem;
  padding: 0.25rem 1.35rem 0.25rem 0.5rem;
  border: 0;
  border-radius: $radius-sm;
  background: none;
  color: var(--text-main);
  font: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  appearance: none;
  cursor: pointer;

  &:hover {
    background: var(--hover);
  }
  &:focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 1px;
  }
}
.date-picker__select--time .date-picker__select-input {
  min-width: 3.6rem;
  max-width: 4rem;
  font-variant-numeric: tabular-nums;
  text-align: center;
}
.date-picker__nav,
.date-picker__day,
.date-picker__clear,
.date-picker__today,
.date-picker__confirm {
  border: 0;
  background: none;
  color: var(--text-main);
  cursor: pointer;

  &:hover:not(:disabled) {
    background: var(--hover);
  }
  &:focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 1px;
  }
}
.date-picker__nav {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: $radius-sm;
  color: var(--text-muted);
}
.date-picker-panel__days {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
}
.date-picker-panel__row {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 0.125rem;
}
.date-picker-panel__weekday {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 1.875rem;
  color: var(--text-soft);
  font-size: 0.75rem;
  font-weight: 500;
}
.date-picker__day {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 2.25rem;
  border-radius: $radius-sm;
  font-size: 0.8125rem;
  font-variant-numeric: tabular-nums;

  &.is-outside {
    color: var(--text-soft);
  }
  &.is-today:not(.is-selected) {
    background: var(--surface-2);
    font-weight: 600;
  }
  &.is-selected,
  &.is-selected:hover {
    background: var(--accent-action);
    color: #fff;
    font-weight: 600;
  }
  &:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }
}
.date-picker-panel__time {
  display: flex;
  gap: 0.25rem;
  align-items: center;
  justify-content: center;
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid var(--border-soft);
}
.date-picker-panel__colon {
  color: var(--text-muted);
  font-weight: 600;
}
.date-picker-panel__footer {
  display: flex;
  gap: 0.25rem;
  align-items: center;
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid var(--border-soft);
}
.date-picker__today {
  margin-left: auto;
  padding: 0.375rem 0.75rem;
  border-radius: $radius-sm;
  color: var(--accent);
  font-size: 0.8125rem;
  font-weight: 600;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
}
.date-picker__clear {
  padding: 0.375rem 0.75rem;
  border-radius: $radius-sm;
  color: var(--text-muted);
  font-size: 0.8125rem;
}
.date-picker__confirm {
  margin-left: auto;
  padding: 0.375rem 0.875rem;
  border-radius: $radius-sm;
  background: var(--accent-action);
  color: #fff;
  font-size: 0.8125rem;
  font-weight: 600;

  &:hover:not(:disabled) {
    background: var(--accent);
  }
}
</style>
