/**
 * @file routes.ts
 * @description 内置导航模块清单与站点导航配置到前台导航项的转换；隐藏只影响展示，不做访问控制；
 *              内置名称在取值时按当前界面语言翻译
 */
import { currentTranslate } from '~/utils/format'
import type { NavItem, SiteNavEntry, SiteNavKey } from './types'

/** 内置模块的默认顺序，与服务端 SITE_NAV_KEYS 保持一致 */
export const SITE_NAV_KEYS: readonly SiteNavKey[] = [
  'home',
  'archive',
  'projects',
  'gallery',
  'albums',
  'flash',
  'moments',
  'links',
  'guestbook',
  'subscriptions',
  'about',
  'prompts',
  'tabs',
]

/** 移动端底部导航常驻的主入口；其余栏目收在“更多”菜单里 */
export const MOBILE_PRIMARY_PATHS: readonly string[] = ['/', '/moments', '/albums', '/flash']

/** 内置模块名称的字典 key；名称跟随界面语言，由代码维护 */
export const navLabelKeys: Record<SiteNavKey, string> = {
  home: 'layout.nav.home',
  archive: 'layout.nav.archive',
  projects: 'layout.nav.projects',
  gallery: 'layout.nav.gallery',
  albums: 'layout.nav.albums',
  flash: 'layout.nav.flash',
  moments: 'layout.nav.moments',
  links: 'layout.nav.links',
  guestbook: 'layout.nav.guestbook',
  subscriptions: 'layout.nav.subscriptions',
  about: 'layout.nav.about',
  prompts: 'layout.nav.prompts',
  tabs: 'layout.nav.tabs',
}

/** 内置模块的图标与路由；label 为取值时按当前界面语言翻译的 getter，展开复制时得到当时的名称 */
function routeItem(key: SiteNavKey, item: Omit<NavItem, 'label'>): NavItem {
  return {
    ...item,
    get label() {
      return currentTranslate()(navLabelKeys[key])
    },
  }
}

/** 内置模块的图标、名称与路由；名称与图标由代码维护，博主只调整显隐与顺序 */
export const navRouteCatalog: Record<SiteNavKey, NavItem> = {
  home: routeItem('home', { icon: 'lucide:home', to: '/' }),
  archive: routeItem('archive', { icon: 'lucide:archive', to: '/archive' }),
  projects: routeItem('projects', { icon: 'lucide:layers', to: '/projects' }),
  gallery: routeItem('gallery', { icon: 'lucide:image', to: '/gallery' }),
  albums: routeItem('albums', { icon: 'lucide:images', to: '/albums' }),
  flash: routeItem('flash', { icon: 'lucide:zap', to: '/flash' }),
  moments: routeItem('moments', { icon: 'lucide:activity', to: '/moments' }),
  links: routeItem('links', { icon: 'lucide:link', to: '/links', desktopOnly: true }),
  guestbook: routeItem('guestbook', { icon: 'lucide:message-circle', to: '/guestbook' }),
  subscriptions: routeItem('subscriptions', { icon: 'lucide:credit-card', to: '/subscriptions' }),
  about: routeItem('about', { icon: 'lucide:user', to: '/about' }),
  prompts: routeItem('prompts', { icon: 'lucide:aperture', to: '/prompts' }),
  tabs: routeItem('tabs', { icon: 'lucide:layout-grid', to: '/tabs' }),
}

/** 外链导航项上限，与服务端一致 */
export const MAX_EXTERNAL_NAV = 4

/** 当前路径是否命中导航项；忆梦属于「动态」分组，与朋友圈共用同一主导航高亮 */
export function isNavItemActive(path: string, to: string): boolean {
  const current = path.replace(/\/$/, '') || '/'
  const target = to.replace(/\/$/, '') || '/'
  const inTimeline = current === '/dreams' || current.startsWith('/dreams/')
  if (target === '/moments' && inTimeline) return true
  return current === target || (target !== '/' && current.startsWith(target + '/'))
}

/** 缺失的内置模块插到下一个相邻模块之前，保留博主已保存的导航顺序 */
function insertMissingNavigation(list: SiteNavEntry[], key: SiteNavKey) {
  const keyIndex = SITE_NAV_KEYS.indexOf(key)
  const nextKey = SITE_NAV_KEYS.slice(keyIndex + 1).find((candidate) =>
    list.some((entry) => entry.type === 'route' && entry.key === candidate),
  )
  const entry: SiteNavEntry = { type: 'route', key, visible: true }
  if (!nextKey) {
    list.push(entry)
    return
  }
  const nextIndex = list.findIndex((item) => item.type === 'route' && item.key === nextKey)
  list.splice(nextIndex, 0, entry)
}

/** 缺省导航：全部内置模块按默认顺序显示，等于此前写死的导航 */
export function defaultNavigation(): SiteNavEntry[] {
  return SITE_NAV_KEYS.map((key) => ({ type: 'route', key, visible: true }))
}

/**
 * 站点导航配置转前台导航项。旧接口未返回配置时使用缺省导航；
 * 未知模块忽略，缺失的内置模块按默认相邻位置补齐，首页始终显示。
 */
export function buildNavItems(entries: readonly SiteNavEntry[] | undefined | null): NavItem[] {
  const list: SiteNavEntry[] = Array.isArray(entries) ? [...(entries as SiteNavEntry[])] : defaultNavigation()
  for (const key of SITE_NAV_KEYS)
    if (!list.some((entry) => entry.type === 'route' && entry.key === key)) insertMissingNavigation(list, key)
  return list.flatMap((entry): NavItem[] => {
    if (entry.type === 'route') {
      const route = navRouteCatalog[entry.key]
      if (!route || (!entry.visible && entry.key !== 'home')) return []
      return [{ ...route }]
    }
    if (!entry.visible || !/^https?:\/\//i.test(entry.url)) return []
    return [{ icon: 'lucide:external-link', label: entry.label, to: entry.url, external: true, newTab: entry.newTab }]
  })
}
