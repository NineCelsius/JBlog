/** @file useAdminUsers.ts @description 用户管理：列表搜索分页与增删改；列表响应与写操作共享错误、提示和刷新入口 */
import type { Ref } from 'vue'
import type {
  AdminUserPage,
  AdminUserSummary,
  CreateAdminUserInput,
  UpdateAdminUserInput,
} from '~/features/user/types'

interface UserQuery {
  page: number
  pageSize: number
  q?: string
}
interface UserListState {
  data: Ref<AdminUserPage | null>
  pending: Ref<boolean>
  error: Ref<string>
  notice: Ref<string>
  query: Ref<UserQuery>
  filter: (patch: Record<string, string | number | undefined>) => Promise<unknown>
  load: () => Promise<void>
  clearError: () => void
  isLoggedIn: Ref<boolean>
  restoringPending: Ref<boolean>
}
interface ListRuntime {
  generation: number
  alive: boolean
  mounted: boolean
}

function useUserQuery() {
  const route = useRoute()
  const router = useRouter()
  const query = computed<UserQuery>(() => {
    const page = Number(route.query.page)
    const q = typeof route.query.q === 'string' ? route.query.q.trim() : ''
    return { page: Number.isInteger(page) && page > 0 ? page : 1, pageSize: 12, q: q || undefined }
  })
  const key = computed(() => JSON.stringify(query.value))
  const filter = (patch: Record<string, string | number | undefined>) =>
    router.push({ query: { ...route.query, page: undefined, ...patch } })
  return { query, key, filter }
}

interface LoaderContext {
  api: ReturnType<typeof useAdminApi>
  auth: ReturnType<typeof useCurrentUser>
  t: ReturnType<typeof currentTranslate>
  query: Ref<UserQuery>
  data: Ref<AdminUserPage | null>
  pending: Ref<boolean>
  error: Ref<string>
  runtime: ListRuntime
}

function createUserLoader(ctx: LoaderContext) {
  const { api, auth, t, query, data, pending, error, runtime } = ctx
  return async function load() {
    if (!runtime.mounted) return
    const version = ++runtime.generation
    const actor = auth.currentUser.value?.id
    pending.value = true
    error.value = ''
    try {
      if (!actor) throw new Error(t('admin-system.users.loginRequired'))
      const result = await api<AdminUserPage>('/admin/users', { query: query.value })
      if (runtime.alive && runtime.generation === version && auth.currentUser.value?.id === actor) data.value = result
    } catch (cause) {
      if (runtime.alive && runtime.generation === version)
        error.value = cause instanceof Error ? cause.message : t('admin-system.users.loadFailed')
    } finally {
      if (runtime.alive && runtime.generation === version) pending.value = false
    }
  }
}

interface WatchContext {
  key: Ref<string>
  auth: ReturnType<typeof useCurrentUser>
  data: Ref<AdminUserPage | null>
  pending: Ref<boolean>
  runtime: ListRuntime
  load: () => Promise<void>
}

function bindUserListWatch(ctx: WatchContext) {
  const { key, auth, data, pending, runtime, load } = ctx
  watch(key, () => void load())
  watch(
    () => auth.currentUser.value?.id,
    () => {
      runtime.generation++
      data.value = null
      if (auth.currentUser.value) void load()
      else pending.value = false
    },
  )
  onMounted(async () => {
    await auth.restore()
    runtime.mounted = true
    await load()
  })
  onScopeDispose(() => {
    runtime.alive = false
    runtime.generation++
  })
}

function useAdminUserList(): UserListState {
  const api = useAdminApi()
  const auth = useCurrentUser()
  const t = currentTranslate()
  const { query, key, filter } = useUserQuery()
  const data = ref<AdminUserPage | null>(null)
  const pending = ref(false)
  const error = ref('')
  const notice = ref('')
  const runtime: ListRuntime = { generation: 0, alive: true, mounted: false }
  const load = createUserLoader({ api, auth, t, query, data, pending, error, runtime })
  bindUserListWatch({ key, auth, data, pending, runtime, load })
  return {
    data,
    pending,
    error,
    notice,
    query,
    filter,
    load,
    clearError: () => {
      error.value = ''
    },
    isLoggedIn: auth.isLoggedIn,
    restoringPending: auth.restoringPending,
  }
}

function useAdminUserMutations(state: Pick<UserListState, 'error' | 'notice' | 'load'>) {
  const api = useAdminApi()
  const t = currentTranslate()
  const saving = ref(false)
  const busy = ref<string | null>(null)

  async function mutate(request: () => Promise<unknown>, noticeKey: 'created' | 'updated') {
    saving.value = true
    state.error.value = ''
    state.notice.value = ''
    try {
      await request()
      state.notice.value = t(`admin-system.users.${noticeKey}`)
      await state.load()
      return true
    } catch (cause) {
      state.error.value = cause instanceof Error ? cause.message : t('admin-system.users.saveFailed')
      return false
    } finally {
      saving.value = false
    }
  }
  function create(input: CreateAdminUserInput) {
    return mutate(() => api<AdminUserSummary>('/admin/users', { method: 'POST', body: input }), 'created')
  }
  function update(id: string, input: UpdateAdminUserInput) {
    return mutate(
      () => api<AdminUserSummary>(`/admin/users/${encodeURIComponent(id)}`, { method: 'PATCH', body: input }),
      'updated',
    )
  }
  async function remove(user: AdminUserSummary) {
    if (busy.value || saving.value) return false
    busy.value = user.id
    state.error.value = ''
    state.notice.value = ''
    try {
      await api<{ id: string; deleted: number }>(`/admin/users/${encodeURIComponent(user.id)}`, { method: 'DELETE' })
      state.notice.value = t('admin-system.users.deleted')
      await state.load()
      return true
    } catch (cause) {
      state.error.value = cause instanceof Error ? cause.message : t('admin-system.users.deleteFailed')
      return false
    } finally {
      busy.value = null
    }
  }
  return { saving, busy, create, update, remove }
}

export function useAdminUsers() {
  const list = useAdminUserList()
  const mutations = useAdminUserMutations(list)
  return { ...list, ...mutations }
}
