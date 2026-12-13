/**
 * @file types.ts
 * @description 相册模块类型定义：公开投影只含展示字段，管理字段单列
 * @author TixXin
 * @since 2026-11-07
 */

export type AlbumStatus = 'draft' | 'published' | 'withdrawn'
export const albumStatuses: readonly AlbumStatus[] = ['draft', 'published', 'withdrawn']

/** 公开相册条目，列表与详情共用；photoCount 只统计已公开照片 */
export interface AlbumItem {
  id: number
  title: string
  description: string
  cover: string | null
  photoCount: number
  publishedAt: string | null
}

/** 相册内的一张照片，媒体或外链二选一，服务端只输出解析后的地址 */
export interface AlbumPhotoItem {
  id: number
  albumId: number
  src: string
  srcLarge: string
  width?: number
  height?: number
  format?: string
  caption: string
  takenOn: string | null
  location: string
  device: string
}

export interface AlbumDetail extends AlbumItem {
  photos: AlbumPhotoItem[]
}

export interface AlbumQuery {
  q?: string
  page: number
  pageSize: number
}

export interface AlbumPage<T = AlbumItem> {
  items: T[]
  total: number
  page: number
  pageSize: number
}

/** 相册的可编辑字段，封面可分派给媒体库或留空 */
export interface AlbumEditable {
  title: string
  description: string
  coverMediaId: string | null
  status: AlbumStatus
  sortOrder: number
}

export interface ManagedAlbum extends AlbumItem {
  coverMediaId: string | null
  status: AlbumStatus
  revision: number
  sortOrder: number
  createdAt: string
  updatedAt: string
}

/** 相册照片的可编辑字段，source 只在前端区分选择器，提交时按 source 二选一 */
export interface AlbumPhotoEditable {
  source: 'media' | 'external'
  mediaId: string
  externalUrl: string
  caption: string
  takenOn: string | null
  location: string
  device: string
  status: AlbumStatus
  sortOrder: number
}

export interface ManagedAlbumPhoto extends AlbumPhotoItem {
  mediaId: string | null
  externalUrl: string | null
  status: AlbumStatus
  revision: number
  sortOrder: number
  createdAt: string
  updatedAt: string
}
