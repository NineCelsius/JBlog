/** @file albumEditor.ts @description 后台相册编辑的写操作：相册字段与照片增删改共用详情，按 revision 校验并串行提交 */
import type {
  AlbumEditable,
  AlbumPhotoEditable,
  AlbumPhotoItem,
  ManagedAlbum,
  ManagedAlbumPhoto,
} from '~/features/album/types'
import { albumPhotoPayload } from '~/features/album/editor'
import { randomUuid } from '~/utils/secureCrypto'

export type AlbumEditorDetail = { album: ManagedAlbum; photos: ManagedAlbumPhoto[] }

export type AlbumEditorContext = {
  redirectOnCreate: boolean
  repo: ReturnType<typeof useAlbumRepository>
  auth: ReturnType<typeof useCurrentUser>
  router: ReturnType<typeof useRouter>
  app: ReturnType<typeof useNuxtApp>
  t: ReturnType<typeof currentTranslate>
  tenant: Ref<string>
  id: Ref<number | null>
  loaded: Ref<AlbumEditorDetail | null>
  form: Ref<AlbumEditable>
  baseline: Ref<string>
  pending: Ref<boolean>
  saving: Ref<boolean>
  photoBusy: Ref<boolean>
  error: Ref<string>
  notice: Ref<string>
  alive: Ref<boolean>
}

function blankAlbum(): ManagedAlbum {
  return {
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
  }
}
function snapshot(ctx: AlbumEditorContext, album: ManagedAlbum) {
  ctx.form.value = {
    title: album.title,
    description: album.description,
    coverMediaId: album.coverMediaId,
    status: album.status,
    sortOrder: album.sortOrder,
  }
  ctx.baseline.value = JSON.stringify(ctx.form.value)
}
function applyDetail(ctx: AlbumEditorContext, result: ManagedAlbum & { photos: AlbumPhotoItem[] }) {
  ctx.loaded.value = { album: result, photos: result.photos as ManagedAlbumPhoto[] }
  snapshot(ctx, result)
}
function isCurrentSession(ctx: AlbumEditorContext, user: string, tenant: string) {
  return ctx.alive.value && ctx.auth.currentUser.value?.id === user && ctx.tenant.value === tenant
}
function refresh(ctx: AlbumEditorContext, keys: string[]) {
  void ctx.app.runWithContext(() => refreshNuxtData(keys))
}
function conflictMessage(ctx: AlbumEditorContext, cause: unknown, fallback: string) {
  const message = cause instanceof Error ? cause.message : ctx.t(fallback)
  return (cause as { statusCode?: number }).statusCode === 409
    ? message + ctx.t('admin-media.albumEditor.conflictHint')
    : message
}

export async function loadAdminAlbum(ctx: AlbumEditorContext) {
  if (!ctx.alive.value) return
  ctx.pending.value = true
  ctx.error.value = ''
  try {
    await ctx.auth.restore()
    if (!ctx.auth.currentUser.value) throw new Error(ctx.t('admin-media.albumEditor.loginRequired'))
    if (ctx.id.value === null) {
      snapshot(ctx, blankAlbum())
      return
    }
    const result = await ctx.repo.adminDetail(ctx.id.value)
    if (ctx.alive.value) applyDetail(ctx, result)
  } catch (cause) {
    if (ctx.alive.value)
      ctx.error.value = cause instanceof Error ? cause.message : ctx.t('admin-media.albumEditor.loadFailed')
  } finally {
    if (ctx.alive.value) ctx.pending.value = false
  }
}

async function createAlbum(ctx: AlbumEditorContext, user: string, tenant: string) {
  const created = await ctx.repo.create(ctx.form.value, randomUuid())
  if (!isCurrentSession(ctx, user, tenant)) return null
  ctx.id.value = created.id
  ctx.loaded.value = { album: created, photos: [] }
  snapshot(ctx, created)
  refresh(ctx, ['album-feed'])
  ctx.notice.value = ctx.t('admin-media.albumEditor.created')
  if (ctx.redirectOnCreate) await ctx.router.replace(`/admin/albums/${created.id}`)
  return created
}
async function updateAlbum(ctx: AlbumEditorContext, user: string, tenant: string) {
  const album = ctx.loaded.value?.album
  if (!album) throw new Error(ctx.t('admin-media.albumEditor.loadFailed'))
  const saved = await ctx.repo.update(ctx.id.value!, ctx.form.value, album.revision)
  if (!isCurrentSession(ctx, user, tenant)) return null
  ctx.loaded.value = { album: saved, photos: ctx.loaded.value?.photos ?? [] }
  snapshot(ctx, saved)
  ctx.notice.value = ctx.t('admin-media.albumEditor.saved')
  refresh(ctx, ['album-feed', `album-${saved.id}`])
  return saved
}
export async function saveAdminAlbum(ctx: AlbumEditorContext): Promise<ManagedAlbum | null> {
  if (!ctx.form.value.title.trim() || ctx.saving.value || ctx.pending.value || !ctx.auth.currentUser.value)
    return null
  const user = ctx.auth.currentUser.value.id
  const tenant = ctx.tenant.value
  ctx.saving.value = true
  ctx.error.value = ''
  ctx.notice.value = ''
  try {
    return ctx.id.value === null
      ? await createAlbum(ctx, user, tenant)
      : await updateAlbum(ctx, user, tenant)
  } catch (cause) {
    if (isCurrentSession(ctx, user, tenant))
      ctx.error.value = conflictMessage(ctx, cause, 'admin-media.albumEditor.saveFailed')
    return null
  } finally {
    if (ctx.alive.value) ctx.saving.value = false
  }
}

export async function mutateAlbumPhotos(
  ctx: AlbumEditorContext,
  task: () => Promise<unknown>,
  success: string,
) {
  if (ctx.id.value === null || ctx.photoBusy.value || !ctx.auth.currentUser.value) return false
  const user = ctx.auth.currentUser.value.id
  const tenant = ctx.tenant.value
  ctx.photoBusy.value = true
  ctx.error.value = ''
  ctx.notice.value = ''
  try {
    await task()
    return await refreshAfterMutation(ctx, user, tenant, success)
  } catch (cause) {
    if (isCurrentSession(ctx, user, tenant))
      ctx.error.value = conflictMessage(ctx, cause, 'admin-media.albumEditor.saveFailed')
    return false
  } finally {
    if (ctx.alive.value) ctx.photoBusy.value = false
  }
}
async function refreshAfterMutation(
  ctx: AlbumEditorContext,
  user: string,
  tenant: string,
  success: string,
) {
  if (!isCurrentSession(ctx, user, tenant)) return false
  const result = await ctx.repo.adminDetail(ctx.id.value!)
  if (!ctx.alive.value) return false
  applyDetail(ctx, result)
  ctx.notice.value = success
  refresh(ctx, ['album-feed', `album-${ctx.id.value}`])
  return true
}

export function addAlbumPhoto(ctx: AlbumEditorContext, body: AlbumPhotoEditable) {
  const albumId = ctx.id.value
  if (albumId === null) return Promise.resolve(false)
  return mutateAlbumPhotos(
    ctx,
    () => ctx.repo.createPhoto(albumId, body, randomUuid()),
    ctx.t('admin-media.albumEditor.photoAdded'),
  )
}
/** 批量追加：按当前最大 sortOrder 递增分配，保持与单张添加一致的排序语义 */
export function addAlbumPhotos(ctx: AlbumEditorContext, bodies: AlbumPhotoEditable[]) {
  const albumId = ctx.id.value
  if (albumId === null || !bodies.length) return Promise.resolve(false)
  const current = ctx.loaded.value?.photos ?? []
  const base = current.reduce((max, photo) => Math.max(max, photo.sortOrder), -1) + 1
  const prepared = bodies.map((body, index) => ({ ...body, sortOrder: base + index }))
  return mutateAlbumPhotos(
    ctx,
    () => ctx.repo.appendPhotos(albumId, prepared, randomUuid()),
    ctx.t('admin-media.albumEditor.photosAdded', { count: prepared.length }),
  )
}
export function updateAlbumPhoto(ctx: AlbumEditorContext, photo: ManagedAlbumPhoto, body: AlbumPhotoEditable) {
  const albumId = ctx.id.value
  if (albumId === null) return Promise.resolve(false)
  if (JSON.stringify(albumPhotoPayload(body)) === JSON.stringify(albumPhotoPayload(photo)))
    return Promise.resolve(false)
  return mutateAlbumPhotos(
    ctx,
    () => ctx.repo.updatePhoto(albumId, photo.id, body, photo.revision),
    ctx.t('admin-media.albumEditor.photoSaved'),
  )
}
export function removeAlbumPhoto(ctx: AlbumEditorContext, photo: ManagedAlbumPhoto) {
  const albumId = ctx.id.value
  if (albumId === null || !window.confirm(ctx.t('admin-media.albumEditor.photoDeleteConfirm')))
    return Promise.resolve(false)
  return mutateAlbumPhotos(
    ctx,
    () => ctx.repo.removePhoto(albumId, photo.id, photo.revision),
    ctx.t('admin-media.albumEditor.photoDeleted'),
  )
}
export async function removeManagedAlbum(ctx: AlbumEditorContext) {
  const album = ctx.loaded.value?.album
  if (!album || ctx.saving.value || !window.confirm(ctx.t('admin-media.albumEditor.deleteConfirm', { title: album.title })))
    return
  ctx.saving.value = true
  ctx.error.value = ''
  try {
    await ctx.repo.remove(album.id, album.revision)
    if (!ctx.alive.value) return
    refresh(ctx, ['album-feed'])
    await ctx.router.replace('/admin/albums')
  } catch (cause) {
    if (ctx.alive.value)
      ctx.error.value = cause instanceof Error ? cause.message : ctx.t('admin-media.albumEditor.saveFailed')
  } finally {
    if (ctx.alive.value) ctx.saving.value = false
  }
}
