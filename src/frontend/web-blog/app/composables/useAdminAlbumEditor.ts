/** @file useAdminAlbumEditor.ts @description 相册编辑：相册字段与照片增删改共用同一份详情，写操作按 revision 校验 */
import type { AlbumEditable } from '~/features/album/types'
import type { AlbumEditorContext, AlbumEditorDetail } from '~/features/admin/albumEditor'
import {
  addAlbumPhoto,
  addAlbumPhotos,
  loadAdminAlbum,
  removeAlbumPhoto,
  removeManagedAlbum,
  saveAdminAlbum,
  updateAlbumPhoto,
} from '~/features/admin/albumEditor'

function createContext(initialId: number | null, redirectOnCreate: boolean): AlbumEditorContext {
  return {
    redirectOnCreate,
    repo: useAlbumRepository(),
    auth: useCurrentUser(),
    router: useRouter(),
    app: useNuxtApp(),
    t: currentTranslate(),
    tenant: useState<string>('page-content-context', () => ''),
    id: ref<number | null>(initialId),
    loaded: ref<AlbumEditorDetail | null>(null),
    form: ref<AlbumEditable>({ title: '', description: '', coverMediaId: null, status: 'draft', sortOrder: 0 }),
    baseline: ref(''),
    pending: ref(false),
    saving: ref(false),
    photoBusy: ref(false),
    error: ref(''),
    notice: ref(''),
    alive: ref(true),
  }
}

export function useAdminAlbumEditor(
  initialId: number | null,
  options: { redirectOnCreate?: boolean } = {},
) {
  const ctx = createContext(initialId, options.redirectOnCreate ?? true)
  const dirty = computed(() => JSON.stringify(ctx.form.value) !== ctx.baseline.value)
  const canSave = computed(
    () => !!ctx.form.value.title.trim() && !ctx.saving.value && !ctx.pending.value,
  )
  const load = () => loadAdminAlbum(ctx)
  const save = () => saveAdminAlbum(ctx)

  onMounted(() => void load())
  onScopeDispose(() => {
    ctx.alive.value = false
  })

  return {
    id: ctx.id,
    form: ctx.form,
    album: computed(() => ctx.loaded.value?.album ?? null),
    photos: computed(() => ctx.loaded.value?.photos ?? []),
    pending: ctx.pending,
    saving: ctx.saving,
    photoBusy: ctx.photoBusy,
    dirty,
    canSave,
    error: ctx.error,
    notice: ctx.notice,
    save,
    reload: load,
    addPhoto: (body: Parameters<typeof addAlbumPhoto>[1]) => addAlbumPhoto(ctx, body),
    addPhotos: (bodies: Parameters<typeof addAlbumPhotos>[1]) => addAlbumPhotos(ctx, bodies),
    updatePhoto: (photo: Parameters<typeof updateAlbumPhoto>[1], body: Parameters<typeof updateAlbumPhoto>[2]) =>
      updateAlbumPhoto(ctx, photo, body),
    removePhoto: (photo: Parameters<typeof removeAlbumPhoto>[1]) => removeAlbumPhoto(ctx, photo),
    removeAlbum: () => removeManagedAlbum(ctx),
    isLoggedIn: ctx.auth.isLoggedIn,
  }
}
