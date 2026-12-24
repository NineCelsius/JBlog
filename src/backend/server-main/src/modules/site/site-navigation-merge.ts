/**
 * @file site-navigation-merge.ts
 * @description 站点导航缺省补齐：把新增的内置模块插到默认顺序中的相邻位置，保留博主已保存的顺序。
 */
import type { SiteNavItem, SiteNavKey, SiteNavRouteItem } from './site-navigation'

export function insertMissingRouteNavItem(
  navigation: SiteNavItem[],
  order: readonly SiteNavKey[],
  key: SiteNavKey,
) {
  const nextKey = order
    .slice(order.indexOf(key) + 1)
    .find((candidate) => navigation.some((item) => item.type === 'route' && item.key === candidate))
  const entry: SiteNavRouteItem = { type: 'route', key, visible: true }
  if (!nextKey) {
    navigation.push(entry)
    return
  }
  const nextIndex = navigation.findIndex((item) => item.type === 'route' && item.key === nextKey)
  navigation.splice(nextIndex, 0, entry)
}
