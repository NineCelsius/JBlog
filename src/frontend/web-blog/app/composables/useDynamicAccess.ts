/**
 * @file useDynamicAccess.ts
 * @description 隐私内容访问状态：后台按主导航栏目选择保护范围，博主登录直接放行，访客用密码换取同源 HttpOnly Cookie。
 *   未设置密码时后端返回 unlocked=true，页面保持公开。
 */
interface DynamicAccessStatus {
  configured: boolean
  unlocked: boolean
  protectedScopes: string[]
}

async function requestStatus(headers?: Record<string, string>): Promise<DynamicAccessStatus> {
  const result = await $fetch<{ code: number; data: DynamicAccessStatus }>('/api/v1/dynamic-access', {
    headers,
    credentials: 'include',
    retry: 0,
    timeout: 10000,
  })
  return result.data
}

async function postUnlock(password: string): Promise<void> {
  await $fetch('/api/v1/dynamic-access', {
    method: 'POST',
    body: { password },
    credentials: 'include',
    retry: 0,
    timeout: 10000,
  })
}

export function useDynamicAccess() {
  const unlocked = useState<boolean>('dynamic-access-unlocked', () => false)
  const configured = useState<boolean>('dynamic-access-configured', () => false)
  const protectedScopes = useState<string[]>('dynamic-access-scopes', () => [])
  const checked = useState<boolean>('dynamic-access-checked', () => false)
  const auth = useCurrentUser()
  const staticSite = useStaticSite()

  async function check(): Promise<boolean> {
    // 静态发布没有后端可校验密码，页面数据本身已随构建公开导出，保持可访问。
    if (staticSite) {
      configured.value = false
      protectedScopes.value = []
      unlocked.value = true
      checked.value = true
      return true
    }
    if (import.meta.server) {
      try {
        const cookie = useRequestHeaders(['cookie']).cookie
        const status = await requestStatus(cookie ? { cookie } : undefined)
        configured.value = status.configured
        protectedScopes.value = status.protectedScopes
        unlocked.value = status.unlocked
      } catch {
        unlocked.value = false
      }
      checked.value = true
      return unlocked.value
    }
    if (!auth.initialized.value) await auth.restore()
    if (auth.isLoggedIn.value) {
      unlocked.value = true
      checked.value = true
      return true
    }
    try {
      const status = await requestStatus()
      configured.value = status.configured
      protectedScopes.value = status.protectedScopes
      unlocked.value = status.unlocked
    } catch {
      unlocked.value = false
    }
    checked.value = true
    return unlocked.value
  }

  function markUnlocked(): void {
    unlocked.value = true
    checked.value = true
  }

  return { unlocked, configured, protectedScopes, checked, check, unlock: postUnlock, markUnlocked }
}
