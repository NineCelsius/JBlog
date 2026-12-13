<!--
  @file TabSidebarFloating.vue
  @description 标签页悬浮侧栏：脱离内容流，悬浮在视口左侧空白区域，支持折叠/展开
  @author TixXin
  @since 2026-04-11
-->

<!--
  @file TabSidebarFloating.vue
  @description 标签页悬浮侧栏：脱离内容流，悬浮在视口左侧空白区域，支持折叠/展开
  @author TixXin
  @since 2026-04-11
-->

<template>
  <aside class="tab-side" :class="{ 'tab-side--collapsed': collapsed }" :style="sidebarStyle">
    <!-- 折叠/展开切换 -->
    <button
      type="button"
      class="tab-side__toggle"
      :aria-label="$t('misc.tab.sidebar.toggle')"
      @click="collapsed = !collapsed"
    >
      <Icon :name="collapsed ? 'lucide:chevron-right' : 'lucide:chevron-left'" size="14" />
    </button>

    <!-- 用户头像 + 名称 -->
    <div class="tab-side__header">
      <div class="tab-side__avatar">
        <Icon v-if="!user?.avatar" name="lucide:user" size="18" />
        <img v-else :src="user.avatar" :alt="user.nickname" />
      </div>
      <div v-if="!collapsed" class="tab-side__user">
        <div class="tab-side__name">{{ user?.nickname || $t('misc.tab.sidebar.notLoggedIn') }}</div>
        <div class="tab-side__sub">{{ $t('misc.tab.common.bookmarkCount', { count: totalCount }, totalCount) }}</div>
      </div>
    </div>

    <div class="tab-side__divider" />

    <!-- 分类列表（不再提供「全部」按钮，默认选中首个分类；支持拖拽排序） -->
    <nav ref="navEl" class="tab-side__nav">
      <!-- 当前分类指示点：切换分类时沿弧线弹到新位置（参考 bounce-sidebar） -->
      <span ref="dotEl" aria-hidden="true" class="tab-side__dot" />
      <span v-if="!collapsed" class="tab-side__group">{{ $t('misc.tab.sidebar.categories') }}</span>
      <button
        v-for="cat in localCategories"
        :key="cat.id"
        type="button"
        :data-category-id="cat.id"
        :data-focus-key="`category:${cat.id}`"
        :title="collapsed ? cat.name : undefined"
        :aria-label="
          $t('misc.tab.sidebar.categoryLabel', {
            name: cat.name,
            count: $t('misc.tab.common.bookmarkCount', { count: counts[cat.id] || 0 }, counts[cat.id] || 0),
          })
        "
        :aria-pressed="activeId === cat.id"
        class="tab-side__cat"
        :class="{
          'tab-side__cat--active': activeId === cat.id,
          'tab-side__cat--drop': dropTargetId === cat.id,
        }"
        @click="emit('select', cat.id)"
        @contextmenu.prevent="onCategoryContextMenu($event, cat.id)"
        @dragenter.prevent="onDragEnter(cat.id)"
        @dragover.prevent="onDragOver($event)"
        @dragleave="onDragLeave(cat.id)"
        @drop.prevent="onDrop($event, cat.id)"
        @keydown.alt.up.prevent.stop="moveCategory(cat.id, -1)"
        @keydown.alt.down.prevent.stop="moveCategory(cat.id, 1)"
      >
        <Icon v-if="cat.icon" :name="cat.icon" size="15" class="tab-side__cat-icon" />
        <span v-if="!collapsed" class="tab-side__cat-name">{{ cat.name }}</span>
        <!-- 名称与数量之间保留空白文本，否则可见文字连成“AI10”，与可访问名对不上；弹性布局中不占位 -->
        <template v-if="!collapsed && tabSettings.showCounts">{{ ' ' }}</template>
        <span v-if="!collapsed && tabSettings.showCounts" class="tab-side__cat-count">
          {{ counts[cat.id] || 0 }}
        </span>
      </button>
    </nav>

    <!-- 新建分类 -->
    <TabSidebarAddCategory v-if="!readOnly" :collapsed="collapsed" @add="emit('addCategory')" />

    <!-- 底部弹性空间 + 功能按钮 -->
    <div class="tab-side__spacer" />
    <TabSidebarBottom :collapsed="collapsed" @settings="emit('openSettings')" @donate="emit('openDonate')" />
  </aside>
</template>

<script setup lang="ts">
import TabSidebarAddCategory from './TabSidebarAddCategory.vue'
import TabSidebarBottom from './TabSidebarBottom.vue'
import type { BookmarkCategory, CategoryReorderUpdate } from '~/features/tab/types'
import type { CurrentUser } from '~/features/auth/types'
import { tabSidebarStyle, useTabSidebarCategories } from '~/features/tab/useTabSidebarCategories'

const props = defineProps<{
  user: CurrentUser | null
  categories: BookmarkCategory[]
  activeId: string | null
  counts: Record<string, number>
  totalCount: number
  readOnly?: boolean
}>()

const emit = defineEmits<{
  select: [id: string | null]
  addCategory: []
  removeCategory: [id: string]
  openSettings: []
  openDonate: []
  bookmarkDropped: [payload: { bookmarkId: string; targetCategoryId: string }]
  reorderCategories: [updates: CategoryReorderUpdate[]]
  categoryContextMenu: [payload: { categoryId: string; x: number; y: number }]
}>()

const collapsed = defineModel<boolean>('collapsed', { default: false })

const { settings: tabSettings } = useTabSettings()

const navEl = ref<HTMLElement | null>(null)
const { dropTargetId, localCategories, moveCategory, onDragEnter, onDragOver, onDragLeave, onDrop } =
  useTabSidebarCategories({
    props,
    settings: tabSettings,
    navEl,
    onReorder: (updates) => emit('reorderCategories', updates),
    onBookmarkDropped: (payload) => emit('bookmarkDropped', payload),
  })

function onCategoryContextMenu(e: MouseEvent, categoryId: string) {
  emit('categoryContextMenu', { categoryId, x: e.clientX, y: e.clientY })
}

/**
 * 底部栏避让：Dock 的浮岛导航、Nexus 的底部状态栏都贴在视口底部，
 * 高度随主题与视口密度档位变化，这里直接量当前底栏占用的高度，让侧栏停在它上方，
 * 不按主题写死尺寸；底栏不存在（移动端、其他主题）时回落到样式里的默认 bottom。
 */
const BOTTOM_BAR_SELECTOR = '.dock-bar, .nexus-bar'
const bottomInset = ref<string | undefined>(undefined)
let bottomBarObserver: ResizeObserver | null = null
let bottomBarEl: HTMLElement | null = null

function measureBottomInset() {
  const bar = document.querySelector<HTMLElement>(BOTTOM_BAR_SELECTOR)
  if (bar !== bottomBarEl) {
    bottomBarObserver?.disconnect()
    bottomBarEl = bar
    if (bar) {
      bottomBarObserver = new ResizeObserver(() => updateBottomInset())
      bottomBarObserver.observe(bar)
    }
  }
  updateBottomInset()
}

function updateBottomInset() {
  const bar = bottomBarEl
  if (!bar || getComputedStyle(bar).display === 'none') {
    bottomInset.value = undefined
    return
  }
  const rect = bar.getBoundingClientRect()
  const occupied = window.innerHeight - rect.top
  // 只避让真正贴在视口底部的底栏；滚出视口的页内底栏不占位
  bottomInset.value =
    rect.height > 0 && occupied > 0 && occupied < window.innerHeight * 0.5
      ? `${Math.round(occupied + 12)}px`
      : undefined
}

const sidebarStyle = computed(() => ({ ...tabSidebarStyle(tabSettings.value), bottom: bottomInset.value }))

/**
 * 当前分类指示点（参考 Rare UI bounce-sidebar）：
 * 静止时停在选中分类左侧的垂直中心，换分类时沿一段弧线弹过去，落点用 easeOut 收尾。
 * 轨迹自己用 rAF 算，避免为了一个指示点引入动画库；减少动效时直接落位。
 */
const DOT_SIZE = 6
const DOT_DURATION = 250
const dotEl = ref<HTMLSpanElement | null>(null)
const motionReduced = useState<boolean>('motion-reduced')
let dotY = 0
let dotPlaced = false
let dotFrame = 0
let dotSettleTimer = 0

function activeCategoryButton(): HTMLElement | null {
  const buttons = navEl.value?.querySelectorAll<HTMLElement>('[data-category-id]')
  if (!buttons) return null
  return Array.from(buttons).find((el) => el.dataset.categoryId === props.activeId) ?? null
}

function dotTargetY(): number | null {
  const el = activeCategoryButton()
  if (!el) return null
  return el.offsetTop + el.offsetHeight / 2 - DOT_SIZE / 2
}

function settleDot(y: number) {
  const dot = dotEl.value
  dotY = y
  dotPlaced = true
  if (!dot) return
  dot.style.transform = `translate3d(0, ${y}px, 0)`
  dot.style.opacity = '1'
}

/** 沿弧线从当前位置弹到目标位置；animate=false 时直接落位 */
function moveDot(animate: boolean) {
  const dot = dotEl.value
  const next = dotTargetY()
  if (!dot) return
  if (next === null) {
    dot.style.opacity = '0'
    return
  }
  const ratio = window.devicePixelRatio || 1
  const to = Math.round(next * ratio) / ratio
  cancelAnimationFrame(dotFrame)
  if (!animate || motionReduced.value || !dotPlaced) {
    settleDot(to)
    return
  }
  const from = dotY
  const delta = to - from
  const distance = Math.abs(delta)
  if (distance < 0.5) {
    settleDot(to)
    return
  }
  // 与 bounce-sidebar 的 arc() 一致：位移越小，弧越弯；上限 7px 左右
  const strength = Math.min(0.8, 14 / distance)
  const direction = delta > 0 ? 1 : -1
  const started = performance.now()
  const tick = (now: number) => {
    const progress = Math.min(1, (now - started) / DOT_DURATION)
    const eased = 1 - (1 - progress) ** 3
    const offset = direction * strength * distance * 0.5 * Math.sin(Math.PI * progress)
    dot.style.transform = `translate3d(${offset.toFixed(2)}px, ${(from + delta * eased).toFixed(2)}px, 0)`
    if (progress < 1) {
      dotFrame = requestAnimationFrame(tick)
    } else {
      settleDot(to)
    }
  }
  dotFrame = requestAnimationFrame(tick)
}

function onViewportResize() {
  moveDot(false)
  measureBottomInset()
}

onMounted(() => {
  void nextTick(() => moveDot(false))
  // 主题壳层与本组件都在首帧后才挂好底栏，等一帧再量
  requestAnimationFrame(measureBottomInset)
  window.addEventListener('resize', onViewportResize)
  window.addEventListener('scroll', updateBottomInset, { passive: true })
})

onBeforeUnmount(() => {
  cancelAnimationFrame(dotFrame)
  window.clearTimeout(dotSettleTimer)
  bottomBarObserver?.disconnect()
  window.removeEventListener('resize', onViewportResize)
  window.removeEventListener('scroll', updateBottomInset)
})

// 切换主题会换掉整棵布局壳层，重新找底栏
const { currentThemeId } = useLayoutTheme()
watch(currentThemeId, async () => {
  bottomBarEl = null
  await nextTick()
  requestAnimationFrame(measureBottomInset)
})

watch(
  () => props.activeId,
  async () => {
    await nextTick()
    moveDot(true)
  },
)

/** 分类增删或拖拽排序会改变列表高度与顺序，位置重新对齐但不做弧线动画 */
watch(
  () => localCategories.value.map((category) => category.id).join(','),
  async () => {
    await nextTick()
    moveDot(false)
  },
)

/** 折叠切换改变宽度与行高，指示点直接落位；展开的宽度过渡结束后再对齐一次 */
watch(collapsed, async () => {
  await nextTick()
  moveDot(false)
  window.clearTimeout(dotSettleTimer)
  dotSettleTimer = window.setTimeout(() => moveDot(false), 320)
})

</script>

<style lang="scss" scoped>
@use '~/assets/styles/tab-sidebar' as sidebar;

@include sidebar.sidebar;
</style>
