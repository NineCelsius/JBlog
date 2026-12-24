<!-- @file AdminOptionSelect.vue @description 历史候选选择框：可搜索、可新建、多选 chips 与单选值，交互参考 beUI Multi Select -->
<template>
  <div ref="rootEl" class="option-select" :class="{ 'is-open': open, 'is-disabled': disabled }">
    <div class="option-select__trigger" :class="{ 'is-open': open }" @click="onTriggerClick">
      <div class="option-select__values">
        <span v-for="value in selectedValues" :key="value" class="option-select__chip">
          <span class="option-select__chip-label">{{ displayValue(value) }}</span>
          <button
            class="option-select__remove"
            type="button"
            :aria-label="removeLabel(value)"
            :disabled="disabled"
            @pointerdown.stop
            @click.stop="remove(value)"
          >
            <Icon name="lucide:x" size="12" />
          </button>
        </span>
        <input
          :id="fieldId"
          ref="inputEl"
          v-model="query"
          class="option-select__input"
          type="text"
          role="combobox"
          :aria-label="inputLabel"
          aria-autocomplete="list"
          aria-haspopup="listbox"
          :aria-expanded="open"
          :aria-controls="listId"
          :aria-activedescendant="activeDescendant"
          :placeholder="inputPlaceholder"
          :maxlength="maxlength"
          autocomplete="off"
          :disabled="disabled"
          @focus="openPanel"
          @keydown="onKeydown"
          @blur="onBlur"
        />
      </div>
      <Icon class="option-select__chevron" name="lucide:chevrons-up-down" size="16" />
    </div>
    <AnimatePresence>
      <motion.div
        v-if="open"
        :id="panelId"
        :key="panelId"
        class="option-select__panel"
        :class="{ 'is-up': openUp }"
        :initial="panelMotion.initial"
        :animate="panelMotion.animate"
        :exit="panelMotion.exit"
        :transition="panelMotion.transition"
      >
        <ul
          :id="listId"
          class="option-select__list"
          role="listbox"
          :aria-label="inputLabel"
          :aria-multiselectable="multiple ? 'true' : undefined"
        >
          <li
            v-for="(option, index) in filteredOptions"
            :id="optionId(index)"
            :key="option"
            class="option-select__option"
            :class="{
              'is-active': index === activeIndex,
              'is-selected': isSelected(option),
              'is-disabled': !canPick(option),
            }"
            role="option"
            :aria-selected="isSelected(option)"
            :aria-disabled="!canPick(option)"
            @pointerdown.prevent
            @mouseenter="activeIndex = index"
            @click="pick(option)"
          >
            <span class="option-select__check">
              <Icon v-if="isSelected(option)" name="lucide:check" size="14" />
            </span>
            <span class="option-select__label">{{ displayValue(option) }}</span>
          </li>
          <li
            v-if="createCandidate"
            :id="createId"
            class="option-select__option option-select__option--create"
            :class="{ 'is-active': activeIndex === filteredOptions.length }"
            role="option"
            aria-selected="false"
            @pointerdown.prevent
            @mouseenter="activeIndex = filteredOptions.length"
            @click="pick(query)"
          >
            <Icon name="lucide:plus" size="14" />
            <span class="option-select__label">{{ createLabel }}</span>
          </li>
          <li v-if="!filteredOptions.length && !createCandidate" class="option-select__empty" role="status">
            {{ emptyLabel || $t('admin-content.momentForm.selectEmpty') }}
          </li>
        </ul>
      </motion.div>
    </AnimatePresence>
  </div>
</template>

<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core'
import { AnimatePresence, motion } from 'motion-v'

const props = withDefaults(
  defineProps<{
    modelValue: string | string[]
    options: string[]
    inputLabel: string
    inputId?: string
    placeholder?: string
    multiple?: boolean
    max?: number
    maxlength?: number
    prefix?: string
    disabled?: boolean
    emptyLabel?: string
  }>(),
  {
    inputId: undefined,
    placeholder: '',
    multiple: false,
    max: undefined,
    maxlength: 160,
    prefix: '',
    disabled: false,
    emptyLabel: '',
  },
)
const emit = defineEmits<{ 'update:modelValue': [value: string | string[]] }>()
const { t } = useI18n()

const uid = useId()
const fieldId = computed(() => props.inputId ?? `${uid}-input`)
const listId = `option-list-${uid}`
const panelId = `option-panel-${uid}`
const createId = `${uid}-create`
const rootEl = ref<HTMLElement | null>(null)
const inputEl = ref<HTMLInputElement | null>(null)
const open = ref(false)
const openUp = ref(false)
const reduceMotion = usePreferredReducedMotion()
const panelMotion = computed(() => {
  const up = openUp.value
  if (reduceMotion.value === 'reduce') {
    return {
      initial: false as const,
      animate: { opacity: 1 },
      exit: { opacity: 0, transition: { duration: 0 } },
      transition: { duration: 0 },
    }
  }
  return {
    initial: { opacity: 0, y: up ? 8 : -8, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: {
      opacity: 0,
      y: up ? 4 : -4,
      scale: 0.98,
      transition: { duration: 0.12, ease: 'easeIn' as const },
    },
    transition: { type: 'spring' as const, stiffness: 520, damping: 36, mass: 0.7 },
  }
})
const query = ref('')
const activeIndex = ref(0)

const selectedValues = computed(() => {
  const source = Array.isArray(props.modelValue) ? props.modelValue : props.modelValue ? [props.modelValue] : []
  return Array.from(new Set(source.map((value) => value.trim()).filter(Boolean)))
})
const normalizedOptions = computed(() =>
  Array.from(new Set(props.options.map((option) => option.trim()).filter(Boolean))),
)
const queryLower = computed(() => query.value.trim().toLocaleLowerCase())
const filteredOptions = computed(() => {
  if (!queryLower.value) return normalizedOptions.value
  return normalizedOptions.value.filter((option) => matchesQuery(option, queryLower.value))
})
const atLimit = computed(() => selectedValues.value.length >= (props.max ?? Number.POSITIVE_INFINITY))
const createCandidate = computed(() => {
  const value = query.value.trim()
  if (!value) return false
  if (normalizedOptions.value.some((option) => option.toLocaleLowerCase() === value.toLocaleLowerCase())) return false
  if (selectedValues.value.some((item) => item.toLocaleLowerCase() === value.toLocaleLowerCase())) return false
  return !props.multiple || !atLimit.value
})
const optionCount = computed(() => filteredOptions.value.length + (createCandidate.value ? 1 : 0))
const activeDescendant = computed(() => {
  if (!open.value || !optionCount.value) return undefined
  return activeIndex.value < filteredOptions.value.length ? optionId(activeIndex.value) : createId
})
const inputPlaceholder = computed(() => (selectedValues.value.length ? '' : props.placeholder))
const createLabel = computed(() =>
  t('admin-content.momentForm.selectCreate', {
    value: displayValue(query.value.trim()),
  }),
)

function optionId(index: number) {
  return `${uid}-option-${index}`
}
function matchesQuery(value: string, needle: string) {
  let index = 0
  for (const character of value.toLocaleLowerCase()) {
    if (character === needle[index]) index += 1
    if (index === needle.length) return true
  }
  return false
}
function displayValue(value: string) {
  return `${props.prefix}${value}`
}
function normalizeValue(value: string) {
  let next = value.trim()
  while (props.prefix && next.startsWith(props.prefix)) next = next.slice(props.prefix.length).trim()
  return next
}
function isSelected(value: string) {
  return selectedValues.value.includes(value)
}
function canPick(value: string) {
  if (!props.multiple || isSelected(value)) return true
  return !atLimit.value
}
function removeLabel(value: string) {
  return t('admin-content.momentForm.removeValue', {
    value: displayValue(value),
  })
}
function updateOpenSide() {
  const rect = rootEl.value?.getBoundingClientRect()
  openUp.value = rect ? window.innerHeight - rect.bottom < 290 && rect.top > 290 : false
}
function openPanel() {
  if (props.disabled || open.value) return
  open.value = true
  updateOpenSide()
  nextTick(() => inputEl.value?.focus({ preventScroll: true }))
}
function closePanel() {
  open.value = false
  query.value = ''
  activeIndex.value = 0
}
function moveActive(delta: number) {
  if (!optionCount.value) return
  activeIndex.value = (activeIndex.value + delta + optionCount.value) % optionCount.value
}
function pick(value: string) {
  const trimmed = normalizeValue(value)
  if (!trimmed) return
  if (props.multiple && /[,，]/.test(trimmed)) {
    commitMany(trimmed)
    query.value = ''
    activeIndex.value = 0
    nextTick(() => inputEl.value?.focus({ preventScroll: true }))
    return
  }
  if (!canPick(trimmed)) return
  if (!props.multiple) {
    emit('update:modelValue', trimmed)
    closePanel()
    return
  }
  const next = isSelected(trimmed)
    ? selectedValues.value.filter((item) => item !== trimmed)
    : [...selectedValues.value, trimmed]
  emit('update:modelValue', next)
  query.value = ''
  activeIndex.value = 0
  nextTick(() => inputEl.value?.focus({ preventScroll: true }))
}
function remove(value: string) {
  if (props.disabled) return
  const next = selectedValues.value.filter((item) => item !== value)
  emit('update:modelValue', props.multiple ? next : '')
  nextTick(() => inputEl.value?.focus({ preventScroll: true }))
}
function commitDraft() {
  const raw = query.value.trim()
  if (!raw || props.disabled) return
  if (props.multiple && /[,，]/.test(raw)) {
    commitMany(raw)
    query.value = ''
    return
  }
  const value = normalizeValue(raw)
  const matched = normalizedOptions.value.find((option) => option.toLocaleLowerCase() === value.toLocaleLowerCase())
  if (matched) {
    if (!props.multiple || !isSelected(matched)) pick(matched)
    query.value = ''
    return
  }
  if (createCandidate.value) pick(raw)
  else query.value = ''
}
function commitMany(raw: string) {
  const next = [...selectedValues.value]
  for (const item of raw.split(/[,，]/)) {
    const value = normalizeValue(item)
    if (!value) continue
    if (next.some((existing) => existing.toLocaleLowerCase() === value.toLocaleLowerCase())) continue
    if (next.length >= (props.max ?? Number.POSITIVE_INFINITY)) break
    next.push(value)
  }
  if (next.length > selectedValues.value.length) emit('update:modelValue', next)
}
function onTriggerClick() {
  if (props.disabled) return
  if (!open.value) openPanel()
  else inputEl.value?.focus({ preventScroll: true })
}
function onKeydown(event: KeyboardEvent) {
  if (event.isComposing) return
  if (handleArrowKey(event)) return
  if (handleEnterKey(event)) return
  if (handleEscapeKey(event)) return
  if (handleBackspaceKey(event)) return
  handleTabKey(event)
}
function handleArrowKey(event: KeyboardEvent) {
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return false
  event.preventDefault()
  if (!open.value) openPanel()
  else moveActive(event.key === 'ArrowDown' ? 1 : -1)
  return true
}
function handleEnterKey(event: KeyboardEvent) {
  if (event.key !== 'Enter') return false
  event.preventDefault()
  if (!open.value) {
    if (query.value.trim()) commitDraft()
    else openPanel()
    return true
  }
  if (activeIndex.value < filteredOptions.value.length) pick(filteredOptions.value[activeIndex.value] ?? '')
  else if (createCandidate.value) pick(query.value)
  return true
}
function handleEscapeKey(event: KeyboardEvent) {
  if (event.key !== 'Escape' || !open.value) return false
  event.preventDefault()
  closePanel()
  return true
}
function handleBackspaceKey(event: KeyboardEvent) {
  if (event.key !== 'Backspace' || query.value || !props.multiple || !selectedValues.value.length) return false
  event.preventDefault()
  remove(selectedValues.value[selectedValues.value.length - 1] ?? '')
  return true
}
function handleTabKey(event: KeyboardEvent) {
  if (event.key !== 'Tab' || !open.value) return
  commitDraft()
  open.value = false
}
function onBlur(event: FocusEvent) {
  const next = event.relatedTarget as Node | null
  if (next && rootEl.value?.contains(next)) return
  commitDraft()
  open.value = false
}
function onDocumentPointerDown(event: PointerEvent) {
  if (!open.value || rootEl.value?.contains(event.target as Node)) return
  commitDraft()
  open.value = false
}

watch([query, filteredOptions], () => {
  activeIndex.value = createCandidate.value ? filteredOptions.value.length : 0
})
onMounted(() => document.addEventListener('pointerdown', onDocumentPointerDown, true))
onBeforeUnmount(() => document.removeEventListener('pointerdown', onDocumentPointerDown, true))
</script>

<style scoped lang="scss">
@use '~/assets/styles/moment-editor' as moment;
@include moment.option-select;
</style>
