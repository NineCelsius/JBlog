<!--
  @file PostTabs.vue
  @description 文章内容导航，统一图标、标签间距和选中状态
  @author TixXin
  @since 2025-03-17
-->

<template>
  <div class="post-tabs">
    <div class="page-title__icon-wrap" aria-hidden="true">
      <Icon :name="tabIcon" size="18" />
    </div>
    <span v-if="heading" class="post-tabs__heading">{{ heading }}</span>
    <nav class="post-tabs__links no-scrollbar" :aria-label="$t('article.tabs.label')">
      <NuxtLink
        v-for="tab in tabs"
        :key="tab.value"
        :to="tabPath(tab.value)"
        class="tab-btn post-tabs__link"
        :data-focus-key="`content-tab-${tab.value}`"
        :class="{ 'tab-active': modelValue === tab.value }"
        :aria-current="modelValue === tab.value ? 'page' : undefined"
      >
        {{ tabLabel(tab) }}
      </NuxtLink>
    </nav>
  </div>
</template>

<script setup lang="ts">
import type { PostTab } from '~/features/post/types'

const props = defineProps<{
  modelValue: string
  tabs: PostTab[]
  heading?: string
}>()

const { t } = useI18n()
// 固定入口（全部文章）按界面语言显示；其他标签沿用传入的名称
const tabLabelKeys: Record<string, string> = {
  all: 'article.tabs.all',
}
const tabPaths: Record<string, string> = { all: '/' }
const tabIcons: Record<string, string> = { all: 'lucide:newspaper' }
function tabLabel(tab: PostTab) {
  const key = tabLabelKeys[tab.value]
  return key ? t(key) : tab.label
}
function tabPath(value: string) {
  return tabPaths[value] ?? '/'
}
const tabIcon = computed(() => tabIcons[props.modelValue] ?? 'lucide:newspaper')
</script>

<style lang="scss" scoped>
.post-tabs {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  min-width: 0;
  max-width: 100%;
}

.post-tabs__links {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  min-width: 0;
  overflow-x: auto;
}

.post-tabs__heading {
  flex-shrink: 0;
  color: var(--text-main);
  font-size: 0.9375rem;
  font-weight: 700;
  white-space: nowrap;
}

.post-tabs__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  min-height: 44px;

  &.tab-active::after {
    bottom: 0;
  }

  // 焦点轮廓放在链接内部，避免被可横向滚动的导航容器裁切。
  &:focus-visible {
    outline-offset: -2px;
  }
}
</style>
