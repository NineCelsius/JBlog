<!--
  @file AdminMultiSelect.vue
  @description 后台多选下拉：搜索、可移除标签与键盘选择，视觉沿用 beUI Multi Select 的交互并适配本站后台主题。
-->
<template>
  <div ref="root" class="admin-multi-select" :class="{ 'is-disabled': disabled }">
    <div
      class="admin-multi-select__trigger"
      :data-open="open ? 'true' : 'false'"
      @click="focusInput"
    >
      <div class="admin-multi-select__values">
        <span v-for="value in modelValue" :key="value" class="admin-multi-select__chip">
          <span class="admin-multi-select__chip-label">{{ labelFor(value) }}</span>
          <button
            type="button"
            class="admin-multi-select__chip-remove"
            :aria-label="t('admin-system.account.privacyScopeRemove', { label: labelFor(value) })"
            :disabled="disabled"
            @click.stop="remove(value)"
          >
            <Icon name="lucide:x" size="12" />
          </button>
        </span>
        <input
          ref="input"
          v-model="query"
          class="admin-multi-select__input"
          type="text"
          role="combobox"
          autocomplete="off"
          :aria-label="placeholder"
          :aria-expanded="open"
          :aria-controls="listId"
          :aria-activedescendant="activeId"
          :disabled="disabled"
          :placeholder="modelValue.length ? '' : placeholder"
          @focus="open = true"
          @keydown="onKeydown"
        />
      </div>
      <Icon name="lucide:chevrons-up-down" size="16" class="admin-multi-select__caret" />
    </div>
    <Transition name="admin-multi-select">
      <div v-if="open" :id="listId" class="admin-multi-select__panel" role="listbox" aria-multiselectable="true">
        <button
          v-for="(option, index) in filtered"
          :id="`${listId}-${option.value}`"
          :key="option.value"
          type="button"
          role="option"
          class="admin-multi-select__option"
          :class="{ 'is-active': index === activeIndex, 'is-selected': modelValue.includes(option.value) }"
          :aria-selected="modelValue.includes(option.value)"
          @mouseenter="activeIndex = index"
          @click="toggle(option.value)"
        >
          <span>{{ option.label }}</span>
          <Icon v-if="modelValue.includes(option.value)" name="lucide:check" size="15" />
        </button>
        <p v-if="!filtered.length" class="admin-multi-select__empty">
          {{ t('admin-system.account.privacyScopeEmpty') }}
        </p>
      </div>
    </Transition>
  </div>
</template>
<script setup lang="ts">
import { onClickOutside } from '@vueuse/core'

interface MultiSelectOption {
  value: string
  label: string
}

const props = withDefaults(
  defineProps<{
    modelValue: string[]
    options: MultiSelectOption[]
    placeholder?: string
    disabled?: boolean
  }>(),
  { placeholder: '', disabled: false },
)
const emit = defineEmits<{ 'update:modelValue': [value: string[]] }>()
const { t } = useI18n()
const root = ref<HTMLElement | null>(null)
const input = ref<HTMLInputElement | null>(null)
const open = ref(false)
const query = ref('')
const activeIndex = ref(0)
const listId = `admin-multi-select-${useId()}`
const activeId = computed(() => {
  const option = filtered.value[activeIndex.value]
  return open.value && option ? `${listId}-${option.value}` : undefined
})
const filtered = computed(() => {
  const needle = query.value.trim().toLowerCase()
  if (!needle) return props.options
  return props.options.filter((option) => option.label.toLowerCase().includes(needle))
})
const labelFor = (value: string) => props.options.find((option) => option.value === value)?.label ?? value
const focusInput = () => {
  if (props.disabled) return
  open.value = true
  input.value?.focus({ preventScroll: true })
}
const commit = (value: string[]) => emit('update:modelValue', value)
const toggle = (value: string) => {
  if (props.disabled) return
  commit(
    props.modelValue.includes(value)
      ? props.modelValue.filter((item) => item !== value)
      : [...props.modelValue, value],
  )
  query.value = ''
  focusInput()
}
const remove = (value: string) => {
  if (props.disabled) return
  commit(props.modelValue.filter((item) => item !== value))
  focusInput()
}
const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault()
    if (!open.value) {
      open.value = true
      return
    }
    if (!filtered.value.length) return
    const step = event.key === 'ArrowDown' ? 1 : -1
    activeIndex.value = (activeIndex.value + step + filtered.value.length) % filtered.value.length
  } else if (event.key === 'Enter') {
    if (event.isComposing) return
    event.preventDefault()
    const option = filtered.value[activeIndex.value]
    if (open.value && option) toggle(option.value)
    else open.value = true
  } else if (event.key === 'Escape' && open.value) {
    event.preventDefault()
    open.value = false
  } else if (event.key === 'Backspace' && !query.value && props.modelValue.length) {
    event.preventDefault()
    remove(props.modelValue.at(-1)!)
  }
}
watch(filtered, () => {
  activeIndex.value = 0
})
watch(open, (value) => {
  if (!value) query.value = ''
})
onClickOutside(root, () => {
  open.value = false
})
</script>
<style scoped lang="scss">
.admin-multi-select {
  position: relative;
  min-width: 0;
}
.admin-multi-select__trigger {
  display: flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.5rem;
  padding: 0.3rem 0.65rem;
  border: 1px solid var(--border);
  border-radius: 0.65rem;
  background: var(--surface-1);
  cursor: text;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.admin-multi-select__trigger[data-open='true'] {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent) 18%, transparent);
}
.admin-multi-select.is-disabled .admin-multi-select__trigger {
  cursor: not-allowed;
  opacity: 0.55;
}
.admin-multi-select__values {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem;
}
.admin-multi-select__chip {
  display: inline-flex;
  max-width: 100%;
  height: 1.75rem;
  align-items: center;
  gap: 0.2rem;
  padding: 0 0.2rem 0 0.65rem;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 12%, var(--surface-2));
  color: var(--text);
  font-size: 0.8rem;
  font-weight: 500;
}
.admin-multi-select__chip-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.admin-multi-select__chip-remove {
  display: grid;
  width: 1.3rem;
  height: 1.3rem;
  place-items: center;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
}
.admin-multi-select__chip-remove:hover {
  background: color-mix(in srgb, var(--text) 10%, transparent);
  color: var(--text);
}
.admin-multi-select__input,
.admin-multi-select__input:focus,
.admin-multi-select__input:focus-visible {
  min-width: 3rem;
  flex: 1 1 3rem;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  box-shadow: none;
  color: var(--text);
  font: inherit;
  appearance: none;
}
.admin-multi-select__input::placeholder {
  color: var(--text-muted);
}
.admin-multi-select__caret {
  flex: none;
  color: var(--text-muted);
}
.admin-multi-select__panel {
  position: absolute;
  z-index: 30;
  top: calc(100% + 0.35rem);
  right: 0;
  left: 0;
  max-height: 16rem;
  overflow-y: auto;
  padding: 0.35rem;
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  background: var(--surface-1);
  box-shadow: 0 16px 40px rgb(0 0 0 / 14%);
}
.admin-multi-select__option {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.55rem 0.65rem;
  border: 0;
  border-radius: 0.5rem;
  background: transparent;
  color: var(--text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.admin-multi-select__option.is-active {
  background: var(--surface-2);
}
.admin-multi-select__option.is-selected {
  color: var(--accent);
}
.admin-multi-select__empty {
  margin: 0;
  padding: 0.65rem;
  color: var(--text-muted);
  font-size: 0.9rem;
}
.admin-multi-select-enter-active,
.admin-multi-select-leave-active {
  transition: opacity 0.14s ease, transform 0.14s ease;
}
.admin-multi-select-enter-from,
.admin-multi-select-leave-to {
  opacity: 0;
  transform: translateY(-0.25rem);
}
</style>
