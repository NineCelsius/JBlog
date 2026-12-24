<!--
  @file AboutCustomSection.vue
  @description 关于页自定义栏目：卡片、列表、标签三种展示方式，沿用站点的表面、边框与文字主题变量。
               列表优先用起止日期生成时间段，没有日期时回退到条目自带的补充文字。
-->
<template>
  <section class="custom-section">
    <h2 class="custom-section__heading">
      <Icon :name="icon" size="18" /> {{ section.title }}
    </h2>
    <!-- 列表：时间线，日期范围或补充文字作为标签 -->
    <ol v-if="section.layout === 'list'" class="profile-timeline">
      <li v-for="(item, index) in section.items" :key="index" class="profile-timeline__item">
        <span class="profile-timeline__dot" aria-hidden="true" />
        <template v-for="field in orderedFields" :key="field">
          <p v-if="field === 'period' && periodOf(item)" class="profile-timeline__period">{{ periodOf(item) }}</p>
          <h3 v-if="field === 'title'" class="profile-timeline__title"><AboutItemTitle :item="item" /></h3>
          <p v-if="field === 'detail' && item.detail" class="custom-section__detail">{{ item.detail }}</p>
        </template>
      </li>
    </ol>
    <!-- 标签：说明放在提示里，有链接时标题即外链 -->
    <ul v-else-if="section.layout === 'tag'" class="profile-chips">
      <li v-for="(item, index) in section.items" :key="index">
        <CommonTooltip :content="item.detail || undefined" :disabled="!item.detail">
          <a
            v-if="item.url"
            :href="item.url"
            class="profile-chips__item profile-chips__item--link"
            target="_blank"
            rel="noopener"
          >
            {{ item.title }}
          </a>
          <span
            v-else
            class="profile-chips__item"
            :class="{ 'profile-chips__item--detail': item.detail }"
            :tabindex="item.detail ? 0 : undefined"
          >
            {{ item.title }}
          </span>
        </CommonTooltip>
      </li>
    </ul>
    <!-- 卡片：默认标题与补充文字在顶部、说明在下；调整字段顺序后改为按顺序纵向排列 -->
    <ul v-else class="profile-grid">
      <li v-for="(item, index) in section.items" :key="index" class="profile-grid__item">
        <template v-if="defaultCardOrder">
          <div class="profile-grid__head">
            <h3 class="profile-grid__title"><AboutItemTitle :item="item" /></h3>
            <span v-if="periodOf(item)" class="profile-grid__meta">{{ periodOf(item) }}</span>
          </div>
          <p v-if="item.detail" class="custom-section__detail">{{ item.detail }}</p>
        </template>
        <div v-else class="profile-grid__stack">
          <template v-for="field in orderedFields" :key="field">
            <h3 v-if="field === 'title'" class="profile-grid__title"><AboutItemTitle :item="item" /></h3>
            <span v-if="field === 'period' && periodOf(item)" class="profile-grid__meta profile-grid__meta--stack">
              {{ periodOf(item) }}
            </span>
            <p v-if="field === 'detail' && item.detail" class="custom-section__detail">{{ item.detail }}</p>
          </template>
        </div>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import type { AboutCustomItem, AboutCustomLayout, AboutCustomSection } from '~/features/about/types'
import { customFieldOrder } from '~/features/about/settings'

const props = defineProps<{ section: AboutCustomSection }>()
const { t, locale } = useI18n()
const orderedFields = computed(() => customFieldOrder(props.section))
const defaultCardOrder = computed(
  () => orderedFields.value.join('\u0000') === 'title\u0000period\u0000detail',
)
const layoutIcons: Record<AboutCustomLayout, string> = {
  card: 'lucide:layout-grid',
  list: 'lucide:list-tree',
  tag: 'lucide:tags',
}
const icon = computed(() => layoutIcons[props.section.layout])
/** 日期按 UTC 解析 YYYY-MM-DD，避免时区让 SSR 与客户端差一天 */
function formatDay(day: string) {
  return new Intl.DateTimeFormat(locale.value, { dateStyle: 'medium', timeZone: 'UTC' }).format(
    new Date(`${day}T00:00:00Z`),
  )
}
function periodOf(item: AboutCustomItem) {
  if (!item.startDate) return item.period
  const start = formatDay(item.startDate)
  const end = item.endDate ? formatDay(item.endDate) : t('misc.about.custom.present')
  return `${start} – ${end}`
}
</script>

<style scoped lang="scss">
.custom-section {
  margin-block: 2rem;
}
.custom-section__heading {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  font-size: 1.1rem;
  font-weight: 600;
}
.custom-section__detail {
  white-space: pre-wrap;
  line-height: 1.7;
  font-size: 0.85rem;
  color: var(--text-muted);
}
.profile-timeline {
  list-style: none;
  padding: 0 0 0 1.5rem;
  margin: 0;
  border-left: 2px solid var(--border);
}
.profile-timeline__item {
  position: relative;
  padding-bottom: 1.5rem;
  &:last-child {
    padding-bottom: 0;
  }
}
.profile-timeline__dot {
  position: absolute;
  left: calc(-1.5rem - 1px - 0.3125rem);
  top: 0.35rem;
  width: 0.625rem;
  height: 0.625rem;
  border-radius: 50%;
  background: var(--text-soft);
  box-shadow: 0 0 0 3px var(--surface-1, var(--bg-card));
}
.profile-timeline__period {
  display: inline-block;
  padding: 0.125rem 0.5rem;
  margin-bottom: 0.375rem;
  border-radius: 0.375rem;
  font-size: 0.75rem;
  color: var(--text-muted);
  background: var(--surface-2);
}
.profile-timeline__title {
  margin-bottom: 0.25rem;
  font-weight: 600;
}
.profile-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0;
  margin: 0;
  list-style: none;
}
.profile-chips__item {
  display: inline-block;
  padding: 0.375rem 0.75rem;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  background: var(--surface-2);
  color: var(--text-main);
  font-size: 0.85rem;
}
.profile-chips__item--link {
  text-decoration: none;
  &:hover {
    border-color: var(--border-hover);
  }
}
.profile-chips__item--detail {
  cursor: help;
  transition: border-color 0.15s ease;
  &:hover {
    border-color: var(--border-hover);
  }
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}
.profile-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 15rem), 1fr));
  gap: 0.75rem;
  padding: 0;
  margin: 0;
  list-style: none;
}
.profile-grid__item {
  padding: 0.875rem 1rem;
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  background: var(--surface-2);
}
.profile-grid__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.25rem;
}
.profile-grid__stack {
  display: grid;
  gap: 0.25rem;
}
.profile-grid__meta--stack {
  align-self: flex-start;
  line-height: 1.5;
}
.profile-grid__title {
  display: flex;
  align-items: flex-start;
  gap: 0.375rem;
  min-width: 0;
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.5;
}
.profile-grid__meta {
  flex-shrink: 0;
  color: var(--text-soft);
  font-size: 0.75rem;
  line-height: calc(0.95rem * 1.5);
}
</style>
