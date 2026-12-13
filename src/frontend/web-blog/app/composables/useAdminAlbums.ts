/** @file useAdminAlbums.ts @description 相册管理列表与版本化操作，迟到响应不跨查询或账号更新 */
import type { AlbumQuery, ManagedAlbum, AlbumPage } from '~/features/album/types'
import { albumQuery } from '~/features/album/query'

export function useAdminAlbums() {
  const repo = useAlbumRepository()
  const auth = useCurrentUser()
  const route = useRoute()
  const router = useRouter()
  const app = useNuxtApp()
  const t = currentTranslate()
  const context = useState<string>('page-content-context', () => '')
  const data = ref<AlbumPage<ManagedAlbum> | null>(null)
  const pending = ref(false)
  const error = ref('')
  const notice = ref('')
  const busy = ref<number[]>([])
  const mounted = ref(false)
  const acceptedKey = ref('')
  const query = computed<AlbumQuery & { status: string }>(() => ({
    ...albumQuery(route.query),
    status: ['draft', 'published', 'withdrawn'].includes(String(route.query.status))
      ? String(route.query.status)
      : 'all',
  }))
  const key = computed(() => JSON.stringify(query.value))
  let generation = 0
  let alive = true
  async function load() {
    if (!mounted.value) return
    const version = ++generation
    const user = auth.currentUser.value?.id
    const requested = key.value
    const currentContext = context.value
    pending.value = true
    error.value = ''
    try {
      if (!user) throw new Error(t('admin-media.albumList.loginRequired'))
      const result = await repo.adminList(query.value)
      if (
        alive &&
        generation === version &&
        auth.currentUser.value?.id === user &&
        key.value === requested &&
        context.value === currentContext
      ) {
        data.value = result
        acceptedKey.value = requested
      }
    } catch (cause) {
      if (alive && generation === version)
        error.value = cause instanceof Error ? cause.message : t('admin-media.albumList.loadFailed')
    } finally {
      if (alive && generation === version) pending.value = false
    }
  }
  function filter(patch: Record<string, string | number | undefined>) {
    return router.push({ query: { ...route.query, page: undefined, ...patch } })
  }
  /** 列表上的状态切换与排序调整复用同一条版本化 PATCH，删除走确认后的 DELETE */
  async function mutate(album: ManagedAlbum, patch?: { status?: string; sortOrder?: number }) {
    if (busy.value.includes(album.id) || pending.value || !auth.currentUser.value) return
    if (!patch && !window.confirm(t('admin-media.albumList.deleteConfirm', { title: album.title }))) return
    const user = auth.currentUser.value.id
    const currentContext = context.value
    const requested = key.value
    busy.value.push(album.id)
    error.value = ''
    notice.value = ''
    try {
      if (patch)
        await repo.update(
          album.id,
          {
            title: album.title,
            description: album.description,
            coverMediaId: album.coverMediaId,
            status: (patch.status ?? album.status) as ManagedAlbum['status'],
            sortOrder: patch.sortOrder ?? album.sortOrder,
          },
          album.revision,
        )
      else await repo.remove(album.id, album.revision)
      if (!alive || auth.currentUser.value?.id !== user || currentContext !== context.value) return
      notice.value = patch ? t('admin-media.albumList.updated') : t('admin-media.albumList.deleted')
      void app.runWithContext(() => refreshNuxtData(['album-feed']))
      if (requested === key.value) await load()
    } catch (cause) {
      if (!alive || auth.currentUser.value?.id !== user || currentContext !== context.value) return
      error.value = cause instanceof Error ? cause.message : t('admin-media.albumList.mutateFailed')
      if ((cause as { statusCode?: number }).statusCode === 409)
        error.value += t('admin-media.albumList.conflictHint')
    } finally {
      if (alive && auth.currentUser.value?.id === user) busy.value = busy.value.filter((id) => id !== album.id)
    }
  }
  watch(key, () => {
    void load()
  })
  watch(
    () => auth.currentUser.value?.id,
    () => {
      generation++
      data.value = null
      busy.value = []
      if (auth.currentUser.value) void load()
      else pending.value = false
    },
  )
  watch(context, () => {
    generation++
    data.value = null
    busy.value = []
    void load()
  })
  onMounted(async () => {
    await auth.restore()
    mounted.value = true
    await load()
  })
  onScopeDispose(() => {
    alive = false
    generation++
  })
  return {
    data,
    pending,
    error,
    notice,
    busy,
    query,
    filter,
    load,
    mutate,
    isLoggedIn: auth.isLoggedIn,
    restoringPending: auth.restoringPending,
    stale: computed(() => !!data.value && acceptedKey.value !== key.value),
  }
}
