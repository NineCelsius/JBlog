/**
 * @file scopes.ts
 * @description 隐私访问栏目与前台主导航的对应关系；页面路径决定当前栏目，栏目被选中时由布局统一显示密码门。
 */
import type { SiteNavKey } from '~/features/nav/types'
import { SITE_NAV_KEYS, navLabelKeys } from '~/features/nav/routes'

export type PrivacyScope = SiteNavKey

interface PrivacyScopeOption {
  value: PrivacyScope
  labelKey: string
}

export const privacyScopeOptions: readonly PrivacyScopeOption[] = SITE_NAV_KEYS.map((key) => ({
  value: key,
  labelKey: navLabelKeys[key],
}))

/** 各栏目覆盖的前台路径；首页同时覆盖文章详情、分类、标签与搜索。 */
const privacyScopePaths: Record<PrivacyScope, readonly string[]> = {
  home: ['/', '/articles', '/categories', '/tags', '/search'],
  archive: ['/archive'],
  projects: ['/projects'],
  gallery: ['/gallery'],
  albums: ['/albums'],
  flash: ['/flash'],
  moments: ['/moments', '/dreams'],
  links: ['/links'],
  guestbook: ['/guestbook'],
  subscriptions: ['/subscriptions'],
  about: ['/about'],
  prompts: ['/prompts'],
  tabs: ['/tabs'],
}

function normalizePath(value: string): string {
  return value.replace(/\/+$/, '') || '/'
}

/** 当前路径所属主导航栏目；不属于任何栏目时返回 null，保持公开。 */
export function privacyScopeForPath(value: string): PrivacyScope | null {
  const path = normalizePath(value)
  for (const [scope, prefixes] of Object.entries(privacyScopePaths) as [
    PrivacyScope,
    readonly string[],
  ][]) {
    if (
      prefixes.some((prefix) => {
        const normalized = normalizePath(prefix)
        return normalized === '/' ? path === '/' : path === normalized || path.startsWith(normalized + '/')
      })
    )
      return scope
  }
  return null
}

export function privacyScopeTitleKey(scope: PrivacyScope): string {
  return navLabelKeys[scope]
}
