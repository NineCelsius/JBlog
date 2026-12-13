/** @file useAlbums.ts @description 相册列表的 URL 状态、服务端首屏与分页；关键字与页码共享查询串 */
import type { AlbumItem, AlbumQuery } from '~/features/album/types'
import { albumQuery } from '~/features/album/query'

export async function useAlbums() {
  const route = useRoute()
  const router = useRouter()
  const repo = useAlbumRepository()
  const query = computed<AlbumQuery>(() => albumQuery(route.query))
  const ready = ref(false)
  onMounted(() => {
    ready.value = true
  })
  const feed = await useAsyncData('album-feed', () => repo.list(query.value), { watch: [query] })
  const albums = computed<AlbumItem[]>(() => feed.data.value?.items ?? [])
  const total = computed(() => feed.data.value?.total ?? null)
  const pageSize = computed(() => feed.data.value?.pageSize ?? query.value.pageSize)
  function changeQuery(patch: Record<string, string | number | undefined>) {
    return router.push({ path: '/albums', query: { ...route.query, ...patch } })
  }
  return {
    query,
    ready,
    albums,
    total,
    pageSize,
    pending: feed.pending,
    error: feed.error,
    refresh: feed.refresh,
    changeQuery,
  }
}
