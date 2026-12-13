/** @file useAlbumDetail.ts @description 相册详情与照片灯箱选择，选中照片由 URL 的 photo 参数承载 */
import type { AlbumPhotoItem } from '~/features/album/types'
import { albumId } from '~/features/album/query'

export async function useAlbumDetail(id: number) {
  const route = useRoute()
  const router = useRouter()
  const repo = useAlbumRepository()
  const ready = ref(false)
  onMounted(() => {
    ready.value = true
  })
  const feed = await useAsyncData(`album-${id}`, () => repo.detail(id))
  const photos = computed<AlbumPhotoItem[]>(() => feed.data.value?.photos ?? [])
  const selectedId = computed(() => (ready.value ? albumId(route.query.photo) : null))
  const selectedIndex = computed(() => photos.value.findIndex((photo) => photo.id === selectedId.value))
  const selectedPhoto = computed<AlbumPhotoItem | null>(() =>
    selectedIndex.value >= 0 ? photos.value[selectedIndex.value]! : null,
  )
  function open(photo: AlbumPhotoItem) {
    return router.push({ query: { ...route.query, photo: photo.id } })
  }
  function close() {
    return router.push({ query: { ...route.query, photo: undefined } })
  }
  function move(offset: -1 | 1) {
    const target = photos.value[selectedIndex.value + offset]
    if (target) return open(target)
    return Promise.resolve()
  }
  return {
    ready,
    album: computed(() => feed.data.value ?? null),
    photos,
    pending: feed.pending,
    error: feed.error,
    refresh: feed.refresh,
    selectedId,
    selectedPhoto,
    canPrevious: computed(() => selectedIndex.value > 0),
    canNext: computed(() => selectedIndex.value >= 0 && selectedIndex.value < photos.value.length - 1),
    open,
    close,
    move,
  }
}
