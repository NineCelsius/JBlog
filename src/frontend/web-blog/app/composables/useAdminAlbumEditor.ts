/** @file useAdminAlbumEditor.ts @description 相册编辑：相册字段与照片增删改共用同一份详情，写操作按 revision 校验 */
import type {
  AlbumEditable,
  AlbumPhotoEditable,
  ManagedAlbum,
  ManagedAlbumPhoto,
} from '~/features/album/types'
import { albumPhotoPayload } from '~/features/album/editor'
import { randomUuid } from '~/utils/secureCrypto'

export function useAdminAlbumEditor(initialId: number | null) {
  const repo = useAlbumRepository()
  const auth = useCurrentUser()
  const router = useRouter()
  const app = useNuxtApp()
  const t = currentTranslate()
  const tenant = useState<string>('page-content-context', () => '')
  const id = ref<number | null>(initialId)
  const loaded = ref<{ album: ManagedAlbum; photos: ManagedAlbumPhoto[] } | null>(null)
  const form = ref<AlbumEditable>({ title: '', description: '', coverMediaId: null, status: 'draft', sortOrder: 0 })
  const baseline = ref('')
  const pending = ref(false)
  const saving = ref(false)
  const photoBusy = ref(false)
  const error = ref('')
  const notice = ref('')
  let alive = true

  const dirty = computed(() => JSON.stringify(form.value) !== baseline.value)
  const canSave = computed(() => !!form.value.title.trim() && !saving.value && !pending.value)

  function snapshot(album: ManagedAlbum) {
    form.value = {
      title: album.title,
      description: album.description,
      coverMediaId: album.coverMediaId,
      status: album.status,
      sortOrder: album.sortOrder,
    }
    baseline.value = JSON.stringify(form.value)
  }

  async function load() {
    if (!alive) return
    pending.value = true
    error.value = ''
    try {
      await auth.restore()
      if (!auth.currentUser.value) throw new Error(t('admin-media.albumEditor.loginRequired'))
      if (id.value === null) {
        snapshot({
          id: 0,
          title: '',
          description: '',
          cover: null,
          photoCount: 0,
          publishedAt: null,
          coverMediaId: null,
          status: 'draft',
          revision: 0,
          sortOrder: 0,
          createdAt: '',
          updatedAt: '',
        })
        return
      }
      const result = await repo.adminDetail(id.value)
      if (!alive) return
      loaded.value = { album: result, photos: result.photos as ManagedAlbumPhoto[] }
      snapshot(result)
    } catch (cause) {
      if (alive) error.value = cause instanceof Error ? cause.message : t('admin-media.albumEditor.loadFailed')
    } finally {
      if (alive) pending.value = false
    }
  }

  async function save() {
    if (!canSave.value || !auth.currentUser.value) return
    const user = auth.currentUser.value.id
    const currentTenant = tenant.value
    saving.value = true
    error.value = ''
    notice.value = ''
    try {
      if (id.value === null) {
        const created = await repo.create(form.value, randomUuid())
        if (!alive || auth.currentUser.value?.id !== user || tenant.value !== currentTenant) return
        id.value = created.id
        await app.runWithContext(() => refreshNuxtData(['album-feed']))
        notice.value = t('admin-media.albumEditor.created')
        await router.replace(`/admin/albums/${created.id}`)
        return
      }
      const album = loaded.value?.album
      if (!album) throw new Error(t('admin-media.albumEditor.loadFailed'))
      const saved = await repo.update(id.value, form.value, album.revision)
      if (!alive || auth.currentUser.value?.id !== user || tenant.value !== currentTenant) return
      loaded.value = { album: saved, photos: loaded.value?.photos ?? [] }
      snapshot(saved)
      notice.value = t('admin-media.albumEditor.saved')
      void app.runWithContext(() => refreshNuxtData(['album-feed', `album-${saved.id}`]))
    } catch (cause) {
      if (!alive || auth.currentUser.value?.id !== user) return
      error.value = cause instanceof Error ? cause.message : t('admin-media.albumEditor.saveFailed')
      if ((cause as { statusCode?: number }).statusCode === 409)
        error.value += t('admin-media.albumEditor.conflictHint')
    } finally {
      if (alive) saving.value = false
    }
  }

  /** 照片写操作统一串行：成功后重读详情，版本号与计数一次对齐 */
  async function mutatePhotos(task: () => Promise<unknown>, success: string) {
    if (id.value === null || photoBusy.value || !auth.currentUser.value) return false
    const user = auth.currentUser.value.id
    const currentTenant = tenant.value
    photoBusy.value = true
    error.value = ''
    notice.value = ''
    try {
      await task()
      if (!alive || auth.currentUser.value?.id !== user || tenant.value !== currentTenant) return false
      const result = await repo.adminDetail(id.value)
      if (!alive) return false
      loaded.value = { album: result, photos: result.photos as ManagedAlbumPhoto[] }
      snapshot(result)
      notice.value = success
      void app.runWithContext(() => refreshNuxtData(['album-feed', `album-${id.value}`]))
      return true
    } catch (cause) {
      if (!alive || auth.currentUser.value?.id !== user) return false
      error.value = cause instanceof Error ? cause.message : t('admin-media.albumEditor.saveFailed')
      if ((cause as { statusCode?: number }).statusCode === 409)
        error.value += t('admin-media.albumEditor.conflictHint')
      return false
    } finally {
      if (alive) photoBusy.value = false
    }
  }

  function addPhoto(body: AlbumPhotoEditable) {
    const albumId = id.value
    if (albumId === null) return Promise.resolve(false)
    return mutatePhotos(() => repo.createPhoto(albumId, body, randomUuid()), t('admin-media.albumEditor.photoAdded'))
  }

  /** 批量追加：按当前最大 sortOrder 递增分配，保持与单张添加一致的排序语义 */
  function addPhotos(bodies: AlbumPhotoEditable[]) {
    const albumId = id.value
    if (albumId === null || !bodies.length) return Promise.resolve(false)
    const current = loaded.value?.photos ?? []
    const base = current.reduce((max, photo) => Math.max(max, photo.sortOrder), -1) + 1
    const prepared = bodies.map((body, index) => ({ ...body, sortOrder: base + index }))
    return mutatePhotos(
      () => repo.appendPhotos(albumId, prepared, randomUuid()),
      t('admin-media.albumEditor.photosAdded', { count: prepared.length }),
    )
  }

  function updatePhoto(photo: ManagedAlbumPhoto, body: AlbumPhotoEditable) {
    const albumId = id.value
    if (albumId === null) return Promise.resolve(false)
    if (JSON.stringify(albumPhotoPayload(body)) === JSON.stringify(albumPhotoPayload(photo)))
      return Promise.resolve(false)
    return mutatePhotos(
      () => repo.updatePhoto(albumId, photo.id, body, photo.revision),
      t('admin-media.albumEditor.photoSaved'),
    )
  }

  function removePhoto(photo: ManagedAlbumPhoto) {
    const albumId = id.value
    if (albumId === null || !window.confirm(t('admin-media.albumEditor.photoDeleteConfirm'))) return Promise.resolve(false)
    return mutatePhotos(
      () => repo.removePhoto(albumId, photo.id, photo.revision),
      t('admin-media.albumEditor.photoDeleted'),
    )
  }

  async function removeAlbum() {
    const album = loaded.value?.album
    if (!album || saving.value || !window.confirm(t('admin-media.albumEditor.deleteConfirm', { title: album.title })))
      return
    saving.value = true
    error.value = ''
    try {
      await repo.remove(album.id, album.revision)
      if (!alive) return
      void app.runWithContext(() => refreshNuxtData(['album-feed']))
      await router.replace('/admin/albums')
    } catch (cause) {
      if (alive) error.value = cause instanceof Error ? cause.message : t('admin-media.albumEditor.saveFailed')
    } finally {
      if (alive) saving.value = false
    }
  }

  onMounted(() => void load())
  onScopeDispose(() => {
    alive = false
  })

  return {
    id,
    form,
    album: computed(() => loaded.value?.album ?? null),
    photos: computed(() => loaded.value?.photos ?? []),
    pending,
    saving,
    photoBusy,
    dirty,
    canSave,
    error,
    notice,
    save,
    reload: load,
    addPhoto,
    addPhotos,
    updatePhoto,
    removePhoto,
    removeAlbum,
    isLoggedIn: auth.isLoggedIn,
  }
}
