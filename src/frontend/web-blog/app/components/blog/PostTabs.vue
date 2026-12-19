<!--
  @file PostTabs.vue
  @description 文章与朋友圈共用的内容导航，统一图标、标签间距和选中状态
  @author TixXin
  @since 2025-03-17
-->

<template>
  <div class="post-tabs">
    <div class="page-title__icon-wrap" aria-hidden="true">
      <Icon :name="tabIcon" size="18" />
    </div>
    <nav class="post-tabs__links no-scrollbar" :aria-label="$t('article.tabs.label')">
      <NuxtLink
        v-for="tab in tabs"
        :key="tab.value"
        :to="tabPath(tab.value)"
        class="tab-btn post-tabs__link"
        :data-focus-key="`content-tab-${tab.value}`"
        :class="{ 'tab-active': modelValue === tab.value }"
        :aria-current="modelValue === tab.value ? 'page' : undefined"
        @click="onTabClick($event, tab.value)"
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
}>()

const { t } = useI18n()
// 固定入口（全部文章、朋友圈、忆梦）按界面语言显示；其他标签沿用传入的名称
const tabLabelKeys: Record<string, string> = {
  all: 'article.tabs.all',
  moments: 'article.tabs.moments',
  dreams: 'article.tabs.dreams',
}
const tabPaths: Record<string, string> = { moments: '/moments', dreams: '/dreams' }
const tabIcons: Record<string, string> = { moments: 'lucide:messages-square', dreams: 'lucide:moon-star' }
function tabLabel(tab: PostTab) {
  const key = tabLabelKeys[tab.value]
  return key ? t(key) : tab.label
}
function tabPath(value: string) {
  return tabPaths[value] ?? '/'
}
const tabIcon = computed(() => tabIcons[props.modelValue] ?? 'lucide:newspaper')

const router = useRouter()
const route = useRoute()
// 朋友圈与忆梦用 alias 指向同一个页面路由，名称与参数相同，NuxtLink 会当成原地跳转而忽略；
// 命中同一路由记录时显式 force 推入，保留 SPA 切换。
function onTabClick(event: MouseEvent, value: string) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const path = tabPath(value)
  if (path === route.path) {
    event.preventDefault()
    return
  }
  const target = router.resolve(path)
  const current = router.resolve(route.fullPath)
  if (!target.name || target.name !== current.name) return
  event.preventDefault()
  void router.push({ path, force: true })
}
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
