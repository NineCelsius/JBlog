/**
 * @file useAliasNavigation.ts
 * @description 处理 alias 路由的链接点击：同一页面路由的别名名称与参数相同，NuxtLink 会当成原地跳转忽略
 */

export function useAliasNavigation() {
  const router = useRouter()
  const route = useRoute()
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
    void router.push({ path, force: true })
  }
  return { onClick }
}
