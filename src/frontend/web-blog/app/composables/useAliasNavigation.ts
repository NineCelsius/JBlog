/**
 * @file useAliasNavigation.ts
 * @description 处理 alias 路由的导航：同一页面路由的别名名称与参数相同，NuxtLink 和普通 push 会当成原地跳转忽略
 */

export function useAliasNavigation() {
  const router = useRouter()
  const route = useRoute()
  /** 程序化跳转：别名指向同一路由记录时强制切换，其余保持默认行为 */
  function navigate(path: string) {
    const target = router.resolve(path)
    const current = router.resolve(route.fullPath)
    if (target.name && target.name === current.name && target.path !== current.path) {
      return router.push({ path, force: true })
    }
    return router.push(path)
  }
  function onClick(event: MouseEvent, path: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (path === route.path) {
      event.preventDefault()
      return
    }
    const target = router.resolve(path)
    const current = router.resolve(route.fullPath)
    if (!target.name || target.name !== current.name) return
    event.preventDefault()
    void navigate(path)
  }
  return { onClick, navigate }
}
