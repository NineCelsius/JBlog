/** @file useAboutSectionTabs.ts @description 关于页后台栏目标签状态：固定栏目与自定义栏目共用标签，维护选中项与增删排序 */
import type { Ref } from 'vue'
import type { AboutCustomSection, AboutSettings, AboutSection } from '~/features/about/types'
import { aboutSectionLabel, isAlwaysPublicSection } from '~/features/about/settings'
import type { Translate } from '~/utils/format'

const CUSTOM_PREFIX = 'custom:'
const customIcons = {
  card: 'lucide:layout-grid',
  list: 'lucide:list-tree',
  tag: 'lucide:tags',
} as const
const sectionIcons: Record<AboutSection['kind'], string> = {
  now: 'lucide:clock',
  experience: 'lucide:route',
  work: 'lucide:briefcase',
  skill: 'lucide:zap',
  uses: 'lucide:hammer',
  interest: 'lucide:heart',
  reading: 'lucide:book-open',
}
/** 未公开且没有条目的栏目不占标签位；除非本次会话里临时展开 */
function isHiddenEmptySection(section: { visible: boolean; items: unknown[] }, alwaysPublic = false) {
  return !alwaysPublic && !section.visible && section.items.length === 0
}
/** 固定栏目在前、自定义栏目在后；未公开且无条目的栏目不进标签栏，始终公开的栏目不受影响 */
function buildTabs(value: AboutSettings, t: Translate, revealed: ReadonlySet<string>) {
  const items = value.sections
    .filter(
      (section) => !isHiddenEmptySection(section, isAlwaysPublicSection(section.kind)) || revealed.has(section.kind),
    )
    .map((section) => {
      const item: {
        value: string
        label: string
        icon?: string
        badge?: string
      } = {
        value: section.kind,
        label: aboutSectionLabel(section.kind, t),
        icon: sectionIcons[section.kind],
      }
      if (!section.visible && !isAlwaysPublicSection(section.kind))
        item.badge = t('admin-system.siteAbout.sectionHidden')
      return item
    })
  for (const section of value.customSections ?? []) {
    const key = `${CUSTOM_PREFIX}${section.id}`
    if (isHiddenEmptySection(section) && !revealed.has(key)) continue
    items.push({
      value: key,
      label: section.title || t('admin-system.siteAbout.custom.untitled'),
      icon: customIcons[section.layout],
      ...(section.visible ? {} : { badge: t('admin-system.siteAbout.sectionHidden') }),
    })
  }
  return items
}
/** 被标签栏收起的空栏目，可临时展开继续编辑，不改动是否公开 */
function buildHiddenEmpty(value: AboutSettings, t: Translate) {
  const items: { value: string; label: string; icon?: string }[] = []
  for (const section of value.sections) {
    if (isHiddenEmptySection(section, isAlwaysPublicSection(section.kind)))
      items.push({
        value: section.kind,
        label: aboutSectionLabel(section.kind, t),
        icon: sectionIcons[section.kind],
      })
  }
  for (const section of value.customSections ?? []) {
    if (isHiddenEmptySection(section))
      items.push({
        value: `${CUSTOM_PREFIX}${section.id}`,
        label: section.title || t('admin-system.siteAbout.custom.untitled'),
        icon: customIcons[section.layout],
      })
  }
  return items
}
/** 自定义栏目的增删排序与弹窗状态；保存后立即展开并切到对应标签 */
function useCustomSectionActions(value: Ref<AboutSettings>, activeTab: Ref<string>, revealed: Ref<Set<string>>) {
  const dialogOpen = ref(false)
  const editing = ref<AboutCustomSection | null>(null)
  function openCreate() {
    editing.value = null
    dialogOpen.value = true
  }
  function openEdit(section: AboutCustomSection) {
    editing.value = section
    dialogOpen.value = true
  }
  function saveCustom(section: AboutCustomSection) {
    // 弹窗里编辑的是响应式对象，条目可能是 Proxy；存成纯 JSON 后保存请求才能正常冻结正文
    const plain = JSON.parse(JSON.stringify(section)) as AboutCustomSection
    const list = value.value.customSections ?? (value.value.customSections = [])
    const index = list.findIndex((item) => item.id === plain.id)
    if (index >= 0) list.splice(index, 1, plain)
    else list.push(plain)
    const key = `${CUSTOM_PREFIX}${plain.id}`
    // 新建或改回未公开时也先留在标签栏；否则 activeTab 指向不存在的标签，界面会误显示其他栏目。
    revealed.value.add(key)
    activeTab.value = key
    dialogOpen.value = false
    editing.value = null
  }
  function moveCustom(section: AboutCustomSection, direction: number) {
    const list = value.value.customSections ?? []
    const index = list.indexOf(section)
    const target = index + direction
    if (index < 0 || target < 0 || target >= list.length) return
    list.splice(index, 1)
    list.splice(target, 0, section)
  }
  function removeCustom(section: AboutCustomSection) {
    const list = value.value.customSections ?? []
    const index = list.indexOf(section)
    if (index < 0) return
    list.splice(index, 1)
    revealed.value.delete(`${CUSTOM_PREFIX}${section.id}`)
    if (!list.length) delete value.value.customSections
    const next = list[Math.min(index, list.length - 1)]
    activeTab.value =
      next !== undefined
        ? `${CUSTOM_PREFIX}${next.id}`
        : (value.value.sections.find((section) => !isHiddenEmptySection(section, isAlwaysPublicSection(section.kind)))
            ?.kind ?? '')
  }
  return {
    dialogOpen,
    editing,
    openCreate,
    openEdit,
    saveCustom,
    moveCustom,
    removeCustom,
  }
}
export function useAboutSectionTabs(value: Ref<AboutSettings>, t: Translate) {
  const customSections = computed(() => value.value.customSections ?? [])
  // 只在当前表单会话里临时展开被收起的空栏目，不改变其公开状态
  const revealed = ref(new Set<string>())
  const tabItems = computed(() => buildTabs(value.value, t, revealed.value))
  const hiddenEmptyItems = computed(() =>
    buildHiddenEmpty(value.value, t).filter((item) => !revealed.value.has(item.value)),
  )
  const activeTab = ref<string>(tabItems.value[0]?.value ?? '')
  const activeSection = computed(() => {
    if (activeTab.value.startsWith(CUSTOM_PREFIX)) return undefined
    const found = value.value.sections.find((section) => section.kind === activeTab.value)
    if (found) return found
    const first = tabItems.value[0]?.value
    return value.value.sections.find((section) => section.kind === first)
  })
  const activeIndex = computed(() => (activeSection.value ? value.value.sections.indexOf(activeSection.value) : -1))
  const activeCustom = computed(() => {
    if (!activeTab.value.startsWith(CUSTOM_PREFIX)) return undefined
    return customSections.value.find((section) => section.id === activeTab.value.slice(CUSTOM_PREFIX.length))
  })
  const activeCustomIndex = computed(() => (activeCustom.value ? customSections.value.indexOf(activeCustom.value) : -1))
  const custom = useCustomSectionActions(value, activeTab, revealed)
  function addSection(kind: AboutSection['kind']) {
    if (value.value.sections.some((section) => section.kind === kind)) return
    value.value.sections.push({ kind, visible: false, items: [] })
    revealed.value.add(kind)
    activeTab.value = kind
  }
  function revealHiddenTab(key: string) {
    revealed.value.add(key)
    activeTab.value = key
  }
  return {
    customSections,
    activeTab,
    activeSection,
    activeIndex,
    activeCustom,
    activeCustomIndex,
    tabItems,
    hiddenEmptyItems,
    ...custom,
    addSection,
    revealHiddenTab,
  }
}
