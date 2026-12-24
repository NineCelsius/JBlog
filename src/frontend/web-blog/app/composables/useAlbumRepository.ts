/** @file useAlbumRepository.ts @description 相册真实 API 仓储，公开读取与认证写入共用同一错误归一化 */
import type {
  AlbumDetail,
  AlbumEditable,
  AlbumPage,
  AlbumPhotoEditable,
  AlbumQuery,
  ManagedAlbum,
  ManagedAlbumPhoto,
} from '~/features/album/types'
import { albumPayload, albumPhotoPayload } from '~/features/album/editor'

type Translate = ReturnType<typeof currentTranslate>

function albumFailure(value: unknown, t: Translate): Error {
  const cause = value as { statusCode?: number; status?: number; data?: { message?: unknown } }
  const statusCode = cause?.statusCode ?? cause?.status
  const message =
    !statusCode || statusCode >= 500
      ? t('misc.album.repository.unavailable')
      : typeof cause.data?.message === 'string'
        ? cause.data.message
        : statusCode === 404
          ? t('misc.album.repository.notFound')
          : t('misc.shared.requestRejected')
  return Object.assign(new Error(message, { cause: value }), { statusCode })
}

function albumReader(base: string, t: Translate, token: () => string | null) {
  return async function read<T>(path: string, query?: AlbumQuery, signal?: AbortSignal): Promise<T> {
    try {
      const result = await $fetch<{ code: number; data: T }>(base + path, {
        query: query ? { ...query } : undefined,
        headers: token() ? { Authorization: `Bearer ${token()}` } : undefined,
        signal,
        timeout: 10000,
        retry: 0,
      })
      if (result.code !== 0) throw new Error(t('misc.album.repository.incomplete'))
      return result.data
    } catch (cause) {
      throw albumFailure(cause, t)
    }
  }
}

export function useAlbumRepository() {
  const base = String(useRuntimeConfig().public.apiBaseUrl).replace(/\/$/, '')
  const admin = useAdminApi()
  const auth = useCurrentUser()
  // 在创建时取翻译函数：失败处理发生在 await 之后，已脱离 Nuxt 上下文
  const t = currentTranslate()
  const read = albumReader(base, t, () => auth.accessToken.value)
  async function manage<T>(path: string, options?: Parameters<typeof admin>[1]): Promise<T> {
    try {
      return await admin<T>(path, options)
    } catch (cause) {
      throw albumFailure(cause, t)
    }
  }
  return {
    list: (query: AlbumQuery, signal?: AbortSignal) => read<AlbumPage>('/albums', query, signal),
    detail: (id: number, signal?: AbortSignal) => read<AlbumDetail>(`/albums/${id}`, undefined, signal),
    adminList: (query: AlbumQuery & { status?: string }) =>
      manage<AlbumPage<ManagedAlbum>>('/admin/albums', { query: { ...query } }),
    adminDetail: (id: number) => manage<AlbumDetail & ManagedAlbum>('/admin/albums/' + id),
    create: (body: AlbumEditable, requestId: string) =>
      manage<ManagedAlbum>('/admin/albums', { method: 'POST', body: { ...albumPayload(body), requestId } }),
    update: (id: number, body: AlbumEditable, revision: number) =>
      manage<ManagedAlbum>(`/admin/albums/${id}`, { method: 'PATCH', body: { ...albumPayload(body), revision } }),
    remove: (id: number, revision: number) =>
      manage<{ ok: boolean }>(`/admin/albums/${id}`, { method: 'DELETE', query: { revision } }),
    createPhoto: (albumId: number, body: AlbumPhotoEditable, requestId: string) =>
      manage<ManagedAlbumPhoto>(`/admin/albums/${albumId}/photos/new`, {
        method: 'POST',
        body: { ...albumPhotoPayload(body), requestId },
      }),
    // 批量追加：一次请求写入多张，顺序按数组下标由服务端确定
    appendPhotos: (albumId: number, bodies: AlbumPhotoEditable[], requestId: string) =>
      manage<ManagedAlbumPhoto[]>(`/admin/albums/${albumId}/photos`, {
        method: 'POST',
        body: { requestId, photos: bodies.map((body) => albumPhotoPayload(body)) },
      }),
    updatePhoto: (albumId: number, photoId: number, body: AlbumPhotoEditable, revision: number) =>
      manage<ManagedAlbumPhoto>(`/admin/albums/${albumId}/photos/${photoId}`, {
        method: 'PATCH',
        body: { ...albumPhotoPayload(body), revision },
      }),
    removePhoto: (albumId: number, photoId: number, revision: number) =>
      manage<{ ok: boolean }>(`/admin/albums/${albumId}/photos/${photoId}`, {
        method: 'DELETE',
        query: { revision },
      }),
  }
}
