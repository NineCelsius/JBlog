<!--
  @file TimelineTabs.vue
  @description 「动态」主导航下的内容分类切换：朋友圈与忆梦各自独立页面，同一页内并排切换
  @author TixXin
  @since 2026-12-24
-->
<template>
  <nav class="moment-tabs no-scrollbar" :aria-label="$t('flash-moment.dynamic.tabsLabel')">
    <NuxtLink
      to="/moments"
      class="tab-btn moment-tabs__link"
      :class="{ 'tab-active': kind === 'moment' }"
      :aria-current="kind === 'moment' ? 'page' : undefined"
    >
      <Icon name="lucide:messages-square" size="14" />
      <span>{{ $t('flash-moment.moments.title') }}</span>
    </NuxtLink>
    <NuxtLink
      to="/dreams"
      class="tab-btn moment-tabs__link"
      :class="{ 'tab-active': kind === 'dream' }"
      :aria-current="kind === 'dream' ? 'page' : undefined"
    >
      <Icon name="lucide:moon-star" size="14" />
      <span>{{ $t('flash-moment.dreams.title') }}</span>
    </NuxtLink>
  </nav>
</template>

<script setup lang="ts">
const { kind } = useTimeline()
</script>

<style lang="scss" scoped>
.moment-tabs {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  min-width: 0;
  max-width: 100%;
  margin-left: 0.25rem;
  overflow-x: auto;
}

.moment-tabs__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  gap: 0.375rem;
  min-height: 44px;
}

.moment-tabs__link:focus-visible {
  outline-offset: -2px;
}

@media (max-width: 640px) {
  .moment-tabs {
    gap: 1rem;
    margin-left: 0;
  }
}
</style>
