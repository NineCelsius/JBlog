<!--
  @file AboutCustomSectionDialog.vue
  @description 关于页自定义栏目的添加/编辑弹窗：先选卡片、列表或标签，再按展示方式填写首个条目。
               弹窗沿用本站后台的动画模态框与主题变量，不引入 React 运行时。
-->
<template>
  <AdminAnimatedModal
    :open="open"
    :title="isEditing ? t('admin-system.siteAbout.custom.editTitle') : t('admin-system.siteAbout.custom.dialogTitle')"
    :description="t('admin-system.siteAbout.custom.dialogDescription')"
    :close-label="t('admin-system.siteAbout.custom.cancel')"
    :close-disabled="disabled"
    size="lg"
    initial-focus=".custom-dialog__layout-option"
    @close="emit('close')"
  >
    <form :id="formId" class="custom-dialog" @submit.prevent="save">
      <fieldset class="custom-dialog__layouts">
        <legend>{{ t('admin-system.siteAbout.custom.layoutLegend') }}</legend>
        <div class="custom-dialog__layout-options">
          <button
            v-for="option in layouts"
            :key="option"
            type="button"
            class="custom-dialog__layout-option"
            :class="{ 'is-selected': layout === option }"
            :aria-pressed="layout === option"
            :disabled="disabled"
            @click="chooseLayout(option)"
          >
            <Icon :name="layoutIcons[option]" size="18" aria-hidden="true" />
            <span>
              <strong>{{ t(`admin-system.siteAbout.custom.layout.${option}`) }}</strong>
              <small>{{ t(`admin-system.siteAbout.custom.layoutHint.${option}`) }}</small>
            </span>
          </button>
        </div>
      </fieldset>
      <fieldset v-if="layout && layout !== 'tag'" class="custom-dialog__fields">
        <legend>{{ t('admin-system.siteAbout.custom.fieldOrder') }}</legend>
        <p class="custom-dialog__hint">{{ t('admin-system.siteAbout.custom.fieldOrderHint') }}</p>
        <ol class="custom-dialog__field-list">
          <li v-for="(field, index) in fields" :key="field" class="custom-dialog__field">
            <span>{{ fieldLabel(field) }}</span>
            <div class="custom-dialog__field-actions">
              <button
                type="button"
                :aria-label="t('admin-system.siteAbout.custom.moveFieldUp', { field: fieldLabel(field) })"
                :disabled="disabled || index === 0"
                @click="moveField(index, -1)"
              >
                <Icon name="lucide:arrow-up" size="14" />
              </button>
              <button
                type="button"
                :aria-label="t('admin-system.siteAbout.custom.moveFieldDown', { field: fieldLabel(field) })"
                :disabled="disabled || index === fields.length - 1"
                @click="moveField(index, 1)"
              >
                <Icon name="lucide:arrow-down" size="14" />
              </button>
            </div>
          </li>
        </ol>
      </fieldset>
      <p v-else-if="layout === 'tag'" class="custom-dialog__hint">
        {{ t('admin-system.siteAbout.custom.tagFixedHint') }}
      </p>
      <div v-if="layout" class="custom-dialog__preview">
        <div class="custom-dialog__preview-head">
          <strong>{{ t('admin-system.siteAbout.custom.preview') }}</strong>
          <small>{{ t('admin-system.siteAbout.custom.previewHint') }}</small>
        </div>
        <div class="custom-dialog__preview-stage">
          <AboutCustomSectionView :section="previewSection" />
        </div>
      </div>
      <template v-if="layout">
        <label
          >{{ t('admin-system.siteAbout.custom.name')
          }}<input
            v-model.trim="draft.title"
            maxlength="40"
            :placeholder="t('admin-system.siteAbout.custom.namePlaceholder')"
            :disabled="disabled"
        /></label>
        <label
          >{{ t('admin-system.siteAbout.custom.nameEn')
          }}<input v-model.trim="draft.titleEn" maxlength="40" lang="en" :disabled="disabled"
        /></label>
        <fieldset v-if="!isEditing && draft.items[0]" class="custom-dialog__item">
          <legend>{{ t('admin-system.siteAbout.custom.firstItem') }}</legend>
          <AboutCustomItemFields v-model="draft.items[0]" :layout="layout" />
        </fieldset>
        <p v-else class="custom-dialog__hint">{{ t('admin-system.siteAbout.custom.editItemsHint') }}</p>
      </template>
      <p v-else class="custom-dialog__hint">{{ t('admin-system.siteAbout.custom.chooseLayoutHint') }}</p>
    </form>
    <template #footer>
      <button class="admin-btn" type="button" :disabled="disabled" @click="emit('close')">
        {{ t('admin-system.siteAbout.custom.cancel') }}
      </button>
      <button
        class="admin-btn admin-btn--primary"
        type="submit"
        :form="formId"
        :disabled="disabled || !canSave"
      >
        {{ isEditing ? t('admin-system.siteAbout.custom.update') : t('admin-system.siteAbout.custom.save') }}
      </button>
    </template>
  </AdminAnimatedModal>
</template>

<script setup lang="ts">
import type {
  AboutCustomField,
  AboutCustomItem,
  AboutCustomLayout,
  AboutCustomSection,
} from '~/features/about/types'
import {
  ABOUT_CUSTOM_LAYOUTS,
  customFieldOrder,
  defaultCustomFieldOrder,
  emptyCustomItem,
  emptyCustomSection,
} from '~/features/about/settings'
import AboutCustomSectionView from '../about/AboutCustomSection.vue'
import AboutCustomItemFields from './AboutCustomItemFields.vue'

const props = withDefaults(
  defineProps<{
    open: boolean
    section?: AboutCustomSection | null
    disabled?: boolean
  }>(),
  { section: null, disabled: false },
)
const emit = defineEmits<{ close: []; save: [section: AboutCustomSection] }>()
const { t } = useI18n()
const formId = useId()
const layouts = ABOUT_CUSTOM_LAYOUTS
const layoutIcons: Record<AboutCustomLayout, string> = {
  card: 'lucide:layout-grid',
  list: 'lucide:list-tree',
  tag: 'lucide:tags',
}
const fieldLabelKeys: Record<AboutCustomField, string> = {
  title: 'admin-system.siteAbout.custom.fieldTitle',
  period: 'admin-system.siteAbout.custom.fieldPeriod',
  detail: 'admin-system.siteAbout.custom.fieldDetail',
}
const layout = ref<AboutCustomLayout | ''>('')
const draft = ref<AboutCustomSection>(emptyCustomSection('card', newId()))
const fields = computed(() =>
  customFieldOrder({ layout: layout.value || 'card', fieldOrder: draft.value.fieldOrder }),
)
function fieldLabel(field: AboutCustomField) {
  return t(fieldLabelKeys[field])
}
const isEditing = computed(() => !!props.section)
const canSave = computed(() => !!layout.value && !!draft.value.title.trim())

function newId() {
  const random =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10)
  return `custom-${random}`
}
function reset() {
  const section = props.section
  draft.value = section ? (JSON.parse(JSON.stringify(section)) as AboutCustomSection) : emptyCustomSection('card', newId())
  layout.value = section?.layout ?? ''
  if (!section && layout.value) draft.value.items = [emptyCustomItem()]
}
watch(
  [() => props.open, () => props.section],
  ([open]) => {
    if (open) reset()
  },
)
function chooseLayout(next: AboutCustomLayout) {
  layout.value = next
  draft.value.layout = next
  // 换版式时把已调整的字段顺序恢复成该版式的默认顺序，避免卡片顺序带到列表里
  if (draft.value.fieldOrder) draft.value.fieldOrder = defaultCustomFieldOrder(next)
  if (!isEditing.value && !draft.value.items.length) draft.value.items = [emptyCustomItem()]
}
function moveField(index: number, delta: number) {
  const target = index + delta
  if (target < 0 || target >= fields.value.length) return
  const next = [...fields.value]
  const moved = next.splice(index, 1)[0]
  if (!moved) return
  next.splice(target, 0, moved)
  draft.value.fieldOrder = next
}
/** 新建时丢弃完全空白的首个条目；用户填了任意内容就保留 */
function blankItem(item: AboutCustomItem) {
  return (
    !item.title &&
    !item.detail &&
    !item.period &&
    !item.startDate &&
    !item.endDate &&
    !item.url &&
    !item.en
  )
}
/** 弹窗里的实时预览：标题或条目还没填时用示例文案撑起版式，公开开关关闭的条目不进预览 */
const previewSection = computed<AboutCustomSection>(() => {
  const currentLayout: AboutCustomLayout = layout.value || 'card'
  const visibleItems = draft.value.items.filter((item) => item.visible && !blankItem(item))
  const sample: AboutCustomItem = {
    title: t('admin-system.siteAbout.custom.previewItemTitle'),
    detail: t('admin-system.siteAbout.custom.previewItemDetail'),
    period: t('admin-system.siteAbout.custom.previewPeriod'),
    visible: true,
  }
  return {
    ...draft.value,
    title: draft.value.title.trim() || t('admin-system.siteAbout.custom.untitled'),
    layout: currentLayout,
    items: visibleItems.length ? visibleItems : [sample],
  }
})
function save() {
  if (!canSave.value || !layout.value) return
  const next: AboutCustomSection = {
    ...draft.value,
    title: draft.value.title.trim(),
    layout: layout.value,
  }
  if (next.titleEn) next.titleEn = next.titleEn.trim()
  else delete next.titleEn
  if (!isEditing.value) next.items = next.items.filter((item) => !blankItem(item))
  emit('save', next)
}
</script>

<style scoped lang="scss">
.custom-dialog {
  display: grid;
  gap: 0.75rem;
}
fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}
legend {
  margin-bottom: 0.625rem;
  font-size: 0.9375rem;
  font-weight: 600;
}
label {
  display: grid;
  gap: 0.5rem;
}
.custom-dialog__layout-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr));
  gap: 0.5rem;
}
.custom-dialog__layout-option {
  display: flex;
  align-items: flex-start;
  gap: 0.625rem;
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  background: var(--surface-2);
  color: var(--text-main);
  text-align: left;
  cursor: var(--interaction-cursor, pointer);
  transition: $transition-fast;
  &:hover {
    border-color: var(--border-hover);
  }
  &.is-selected {
    border-color: var(--accent-action);
    background: color-mix(in srgb, var(--accent-action) 10%, var(--surface-2));
  }
  &:focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
  span {
    display: grid;
    gap: 0.125rem;
    min-width: 0;
  }
  strong {
    font-size: 0.875rem;
  }
  small {
    color: var(--text-muted);
    font-size: 0.75rem;
    line-height: 1.5;
  }
}
.custom-dialog__field-list {
  display: grid;
  gap: 0.375rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.custom-dialog__field {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.375rem 0.5rem 0.375rem 0.75rem;
  border: 1px solid var(--border-soft);
  border-radius: 0.5rem;
  background: var(--surface-2);
  font-size: 0.875rem;
}
.custom-dialog__field-actions {
  display: flex;
  gap: 0.25rem;
  button {
    display: grid;
    place-items: center;
    width: 1.75rem;
    height: 1.75rem;
    border: 1px solid var(--border);
    border-radius: 0.375rem;
    background: var(--surface-1);
    color: var(--text-main);
    cursor: var(--interaction-cursor, pointer);
    transition: $transition-fast;
    &:hover:not(:disabled) {
      border-color: var(--border-hover);
      background: var(--surface-3);
    }
    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
    &:focus-visible {
      outline: 2px solid var(--focus-ring);
      outline-offset: 1px;
    }
    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  }
}
.custom-dialog__item {
  margin-top: 0.25rem;
  padding: 0.875rem 1rem 0.25rem;
  border: 1px solid var(--border-soft);
  border-radius: 0.75rem;
  background: var(--surface-2);
}
.custom-dialog__preview {
  display: grid;
  gap: 0.5rem;
  padding: 0.75rem;
  border: 1px solid var(--border-soft);
  border-radius: 0.75rem;
  background: var(--surface-1);
}
.custom-dialog__preview-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.25rem 0.75rem;
  strong {
    font-size: 0.8125rem;
    font-weight: 600;
  }
  small {
    color: var(--text-muted);
    font-size: 0.75rem;
  }
}
.custom-dialog__preview-stage {
  max-height: 16rem;
  overflow: auto;
  padding: 0.25rem 0.125rem;
  border-radius: 0.5rem;
  :deep(.custom-section) {
    margin-block: 0.25rem;
  }
  :deep(.custom-section__heading) {
    margin-bottom: 0.75rem;
    font-size: 1rem;
  }
  :deep(.profile-grid) {
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 12rem), 1fr));
  }
}
.custom-dialog__hint {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.8125rem;
  line-height: 1.6;
}
</style>
