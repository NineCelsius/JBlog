<!--
  @file AboutCustomSectionFields.vue
  @description 自定义栏目的后台编辑面板：栏目标题、显隐、排序、条目增删与日期范围输入。
               与固定栏目的编辑面板保持相同的信息层级和后台主题变量。
-->
<template>
  <fieldset class="custom-fields">
    <legend>{{ section.title || t('admin-system.siteAbout.custom.untitled') }}</legend>
    <p class="custom-fields__layout">
      {{ t('admin-system.siteAbout.custom.currentLayout') }}
      <strong>{{ t(`admin-system.siteAbout.custom.layout.${section.layout}`) }}</strong>
    </p>
    <label class="custom-fields__toggle"
      ><input v-model="section.visible" type="checkbox" />{{ t('admin-system.siteAbout.sectionVisible') }}</label
    >
    <div class="custom-fields__actions">
      <button type="button" @click="emit('edit')">{{ t('admin-system.siteAbout.custom.edit') }}</button>
      <button
        type="button"
        :disabled="index === 0"
        :aria-label="t('admin-system.siteAbout.custom.moveUpLabel', { name: section.title })"
        @click="emit('move', -1)"
      >
        {{ t('admin-system.siteAbout.moveSectionUp') }}
      </button>
      <button
        type="button"
        :disabled="index === count - 1"
        :aria-label="t('admin-system.siteAbout.custom.moveDownLabel', { name: section.title })"
        @click="emit('move', 1)"
      >
        {{ t('admin-system.siteAbout.moveSectionDown') }}
      </button>
      <button
        type="button"
        class="custom-fields__remove"
        :aria-label="t('admin-system.siteAbout.custom.removeLabel', { name: section.title })"
        @click="removeSection"
      >
        {{ t('admin-system.siteAbout.custom.remove') }}
      </button>
    </div>
    <p role="status" aria-live="polite">{{ movement }}</p>
    <fieldset v-for="(item, itemIndex) in section.items" :key="itemKey(item)">
      <legend>
        {{ t('admin-system.siteAbout.itemLegend', { section: section.title, index: itemIndex + 1 }) }}
      </legend>
      <AboutCustomItemFields v-model="section.items[itemIndex]!" :layout="section.layout" />
      <label class="custom-fields__toggle"
        ><input v-model="item.visible" type="checkbox" />{{ t('admin-system.siteAbout.itemVisible') }}</label
      >
      <div class="custom-fields__actions">
        <button
          type="button"
          :disabled="itemIndex === 0"
          :aria-label="t('admin-system.siteAbout.moveUpLabel', { name: itemName(item.title, itemIndex) })"
          @click="moveItem(itemIndex, -1, $event)"
        >
          {{ t('admin-system.siteAbout.moveUp') }}
        </button>
        <button
          type="button"
          :disabled="itemIndex === section.items.length - 1"
          :aria-label="t('admin-system.siteAbout.moveDownLabel', { name: itemName(item.title, itemIndex) })"
          @click="moveItem(itemIndex, 1, $event)"
        >
          {{ t('admin-system.siteAbout.moveDown') }}
        </button>
        <button
          type="button"
          :aria-label="t('admin-system.siteAbout.removeLabel', { name: itemName(item.title, itemIndex) })"
          @click="removeItem(itemIndex, $event)"
        >
          {{ t('admin-system.siteAbout.removeItem') }}
        </button>
      </div>
    </fieldset>
    <button type="button" :disabled="section.items.length >= 30" @click="addItem">
      {{ t('admin-system.siteAbout.custom.addItem', { section: section.title }) }}
    </button>
  </fieldset>
</template>

<script setup lang="ts">
import type { AboutCustomSection } from '~/features/about/types'
import { emptyCustomItem } from '~/features/about/settings'
import AboutCustomItemFields from './AboutCustomItemFields.vue'

const props = defineProps<{ section: AboutCustomSection; index: number; count: number }>()
const { index, count } = props
const section = computed(() => props.section)
const emit = defineEmits<{ edit: []; move: [direction: number]; remove: [] }>()
const { t } = useI18n()
const itemName = (title: string, at: number) =>
  title || t('admin-system.siteAbout.itemFallback', { index: at + 1 })
const movement = ref('')
const keys = new WeakMap<object, number>()
let nextKey = 0
function itemKey(item: object) {
  const raw = toRaw(item)
  if (!keys.has(raw)) keys.set(raw, ++nextKey)
  return keys.get(raw)!
}
function addItem() {
  section.value.items.push(emptyCustomItem())
}
function removeSection() {
  if (window.confirm(t('admin-system.siteAbout.custom.removeConfirm', { name: section.value.title })))
    emit('remove')
}
async function moveItem(at: number, direction: number, event: Event) {
  const target = at + direction
  if (target < 0 || target >= section.value.items.length) return
  const group = (event.currentTarget as HTMLElement).closest('fieldset')
  const item = section.value.items.splice(at, 1)[0]!
  section.value.items.splice(target, 0, item)
  await nextTick()
  group?.querySelector<HTMLInputElement>('input')?.focus()
  movement.value = t('admin-system.siteAbout.moved', { position: target + 1 })
}
async function removeItem(at: number, event: Event) {
  const group = (event.currentTarget as HTMLElement).closest('fieldset')?.parentElement
  section.value.items.splice(at, 1)
  await nextTick()
  const rows = group?.querySelectorAll(':scope > fieldset')
  const next = rows?.[Math.min(at, section.value.items.length - 1)]
  if (next) next.querySelector<HTMLInputElement>('input')?.focus()
  else group?.querySelector<HTMLButtonElement>(':scope > button')?.focus()
  movement.value = t('admin-system.siteAbout.removed')
}
</script>

<style scoped lang="scss">
fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  box-shadow: none;
}
fieldset fieldset {
  margin-top: 0.75rem;
  padding: 0.75rem 0.75rem 0.25rem;
  border: 1px solid var(--border-soft);
  border-radius: 0.75rem;
  background: var(--surface-3);
}
legend {
  float: none;
  width: auto;
  margin: 0 0 0.625rem;
  padding-inline: 0;
  font-size: 0.9375rem;
  font-weight: 600;
}
.custom-fields__layout {
  margin-block: 0.75rem;
  color: var(--text-muted);
  strong {
    margin-left: 0.375rem;
    color: var(--text-main);
  }
}
.custom-fields__toggle {
  display: flex;
  align-items: center;
  margin-block: 0.75rem;
}
.custom-fields__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-block: 0.75rem;
}
.custom-fields__remove {
  margin-left: auto;
}
</style>
