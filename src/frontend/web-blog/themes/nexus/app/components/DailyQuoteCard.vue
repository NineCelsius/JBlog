<!--
  @file DailyQuoteCard.vue
  @description Nexus 左侧栏每日一言卡片，随机展示站点设置中的一言并支持刷新；列表为空时不展示
  @author TixXin
  @since 2026-04-10
-->

<template>
  <section v-if="dailyQuote" class="card daily-quote-card">
    <!-- 装饰引号 -->
    <Icon name="lucide:quote" size="20" class="daily-quote-card__decor-icon" />

    <!-- 名言文本：逐字乱序显现 -->
    <p class="daily-quote-card__text">
      <CommonHyperText :text="dailyQuote" :duration="900" />
    </p>

    <!-- 刷新按钮 -->
    <button class="daily-quote-card__refresh" :aria-label="$t('theme.nexus.quote.refresh')" @click="refresh">
      <Icon
        name="lucide:refresh-cw"
        size="12"
        class="daily-quote-card__refresh-icon"
        :style="{ transform: `rotate(${rotation}deg)` }"
      />
    </button>
  </section>
</template>

<script setup lang="ts">
const { dailyQuote, refreshQuote } = useSiteInfo()
const rotation = ref(0)

async function refresh() {
  rotation.value += 180
  await refreshQuote()
}
</script>

<style lang="scss" scoped>
.daily-quote-card {
  padding: calc(1rem * var(--nx-card-pad-scale, 1)) 1.25rem;
  position: relative;
  border-left: 2px solid var(--accent);
}

/* 装饰引号图标 */
.daily-quote-card__decor-icon {
  color: var(--accent-text);
  opacity: 0.25;
  margin-bottom: 0.25rem;
}

/* 名言文本 */
.daily-quote-card__text {
  font-size: 0.8125rem;
  color: var(--text-muted);
  line-height: 1.7;
  font-style: italic;
}

/* 刷新按钮 */
.daily-quote-card__refresh {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: var(--text-faint);
  cursor: var(--interaction-cursor, pointer);
  transition: $transition-fast;
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }

  &:hover {
    background: var(--surface-2);
    color: var(--text-soft);
  }
}

.daily-quote-card__refresh-icon {
  transition: transform 0.4s ease;
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}
</style>
