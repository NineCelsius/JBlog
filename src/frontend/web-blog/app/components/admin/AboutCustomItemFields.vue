<!--
  @file AboutCustomItemFields.vue
  @description 自定义栏目条目的输入：卡片式带单日期与补充文字，列表式带起止日期，标签式只保留名称、说明与链接。
               日期选择器复用后台通用组件，配色和控件风格随本站主题。
-->
<template>
  <label>{{ t('admin-system.siteAbout.itemTitle') }}<input v-model="item.title" maxlength="120" /></label>
  <template v-if="layout === 'list'">
    <div class="custom-item__range">
      <label
        >{{ t('admin-system.siteAbout.custom.startDate')
        }}<CommonDatePicker
          :model-value="startDate"
          :aria-label="t('admin-system.siteAbout.custom.startDate')"
          @update:model-value="setStart"
      /></label>
      <label
        >{{ t('admin-system.siteAbout.custom.endDate')
        }}<CommonDatePicker
          :model-value="endDate"
          :min="startDate || undefined"
          :aria-label="t('admin-system.siteAbout.custom.endDate')"
          clearable
          @update:model-value="setEnd"
      /></label>
    </div>
    <p class="custom-item__hint">{{ t('admin-system.siteAbout.custom.endDateHint') }}</p>
  </template>
  <template v-else-if="layout === 'card'">
    <label
      >{{ t('admin-system.siteAbout.custom.date')
      }}<CommonDatePicker
        :model-value="startDate"
        :aria-label="t('admin-system.siteAbout.custom.date')"
        clearable
        @update:model-value="setStart"
    /></label>
    <label
      >{{ t('admin-system.siteAbout.custom.period')
      }}<input v-model="item.period" maxlength="80" :placeholder="t('admin-system.siteAbout.custom.periodHint')"
    /></label>
  </template>
  <label
    >{{ t('admin-system.siteAbout.itemDetail') }}<textarea v-model="item.detail" maxlength="1000" rows="3" />
  </label>
  <label
    >{{ t('admin-system.siteAbout.itemUrl')
    }}<input v-model.trim="url" type="url" inputmode="url" maxlength="500" placeholder="https://"
  /></label>
  <details class="custom-item__en" :open="hasEnglish">
    <summary>{{ t('admin-system.siteAbout.englishLegend') }}</summary>
    <label>{{ t('admin-system.siteAbout.itemTitleEn') }}<input v-model="enTitle" maxlength="120" lang="en" /></label>
    <label v-if="layout !== 'tag'"
      >{{ t('admin-system.siteAbout.itemPeriodEn') }}<input v-model="enPeriod" maxlength="80" lang="en"
    /></label>
    <label
      >{{ t('admin-system.siteAbout.itemDetailEn') }}<textarea v-model="enDetail" maxlength="1000" rows="2" lang="en" />
    </label>
  </details>
</template>

<script setup lang="ts">
import type { AboutCustomItem, AboutCustomLayout } from '~/features/about/types'

const { t } = useI18n()
const item = defineModel<AboutCustomItem>({ required: true })
const { layout } = defineProps<{ layout: AboutCustomLayout }>()
const blank = () => ({ title: '', detail: '', period: '' })
const startDate = computed(() => item.value.startDate ?? '')
const endDate = computed(() => item.value.endDate ?? '')
function setStart(value: string) {
  if (value) item.value.startDate = value
  else delete item.value.startDate
  if (item.value.endDate && (!value || item.value.endDate < value)) delete item.value.endDate
}
function setEnd(value: string) {
  if (value) item.value.endDate = value
  else delete item.value.endDate
}
/** 空链接不写入字段，保存的数据与未用过链接的旧条目一致 */
const url = computed({
  get: () => item.value.url ?? '',
  set: (value: string) => {
    if (value) item.value.url = value
    else delete item.value.url
  },
})
/** 英文字段全部为空时删除 en，避免保存一组空翻译 */
function englishField(key: 'title' | 'detail' | 'period') {
  return computed({
    get: () => item.value.en?.[key] ?? '',
    set: (value: string) => {
      const next = { ...blank(), ...item.value.en, [key]: value }
      if (next.title || next.detail || next.period) item.value.en = next
      else delete item.value.en
    },
  })
}
const enTitle = englishField('title')
const enPeriod = englishField('period')
const enDetail = englishField('detail')
const hasEnglish = computed(() => !!item.value.en)
</script>

<style scoped lang="scss">
label {
  display: grid;
  gap: 0.5rem;
  margin-block: 0.75rem;
}
.custom-item__range {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
  gap: 0.75rem;
}
.custom-item__hint {
  margin: -0.25rem 0 0.75rem;
  color: var(--text-muted);
  font-size: 0.8125rem;
}
.custom-item__en {
  margin-block: 0.75rem;
  summary {
    cursor: pointer;
    color: var(--text-muted);
  }
}
</style>
