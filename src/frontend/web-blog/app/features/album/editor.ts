/** @file editor.ts @description 相册与照片表单到请求正文的映射：媒体与外部地址二选一，空串收敛为 null */
import type { AlbumEditable, AlbumPhotoEditable, ManagedAlbumPhoto } from './types'

export function albumPayload(body: AlbumEditable) {
  return {
    title: body.title.trim(),
    description: body.description.trim(),
    coverMediaId: body.coverMediaId || null,
    status: body.status,
    sortOrder: body.sortOrder,
  }
}

/** 提交时按 source 收敛来源字段，未选中的一方显式置空以满足互斥约束 */
export function albumPhotoPayload(body: AlbumPhotoEditable | ManagedAlbumPhoto) {
  // 表单带 source，服务端返回的照片没有该字段：回落到 mediaId 判定来源，避免读到 null 地址
  const media = 'source' in body ? body.source === 'media' : !!body.mediaId
  return {
    mediaId: media ? body.mediaId || null : null,
    externalUrl: media ? null : (body.externalUrl ?? '').trim() || null,
    caption: body.caption.trim(),
    takenOn: body.takenOn || null,
    location: body.location.trim(),
    device: body.device.trim(),
    status: body.status,
    sortOrder: body.sortOrder,
  }
}

export function emptyAlbumPhoto(sortOrder = 0): AlbumPhotoEditable {
  return {
    source: 'media',
    mediaId: '',
    externalUrl: '',
    caption: '',
    takenOn: null,
    location: '',
    device: '',
    status: 'published',
    sortOrder,
  }
}
