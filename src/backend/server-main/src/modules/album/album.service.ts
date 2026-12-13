/** @file album.service.ts @description 相册公开投影、稳定分页与带去重和版本保护的管理事务 */
import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common'
import { EntityManager } from '@mikro-orm/postgresql'
import { LockMode } from '@mikro-orm/core'
import type { FilterQuery } from '@mikro-orm/core'
import { Album } from '../../entities/album.entity'
import { AlbumPhoto } from '../../entities/album-photo.entity'
import { MediaAsset } from '../../entities/media-asset.entity'
import { MediaReference } from '../../entities/media-reference.entity'
import { lockMedia, mediaUrl, synchronizeMediaReferences } from '../media/media-references'
import { submissionHash } from '../moment/moment-values'
import { galleryExternalUrl } from '../gallery/gallery-values'
import { msg } from '../../common/i18n'
import type {
  AdminAlbumQuery,
  AlbumQuery,
  AppendAlbumPhotosDto,
  SaveAlbumDto,
  SaveAlbumPhotoDto,
} from './album.dto'

const publicAlbums = { deletedAt: null, status: 'published' } as const
const publicPhotos = { deletedAt: null, status: 'published' } as const

function albumId(id: number) {
  if (!Number.isSafeInteger(id) || id < 1 || id > 2147483647) throw new BadRequestException(msg('album.idInvalid'))
}
function photoId(id: number) {
  if (!Number.isSafeInteger(id) || id < 1 || id > 2147483647)
    throw new BadRequestException(msg('album.photoIdInvalid'))
}
/** 只保留调用方明确提供的字段；DTO 装饰器会把未提交属性留在实例上 */
function providedValues(input: object, skip: string[]) {
  return Object.fromEntries(
    Object.entries(input).filter(([key, value]) => !skip.includes(key) && value !== undefined),
  )
}
function photoSource(photo: AlbumPhoto) {
  return photo.media ? mediaUrl(photo.media.id) : photo.externalUrl!
}

@Injectable()
export class AlbumService {
  constructor(private readonly em: EntityManager) {}

  serializeAlbum(album: Album, coverSrc: string | null, photoCount: number, admin = false) {
    const base = {
      id: album.id,
      title: album.title,
      description: album.description,
      cover: album.coverMedia ? mediaUrl(album.coverMedia.id) : coverSrc,
      photoCount,
      publishedAt: album.publishedAt?.toISOString() ?? null,
    }
    return admin
      ? {
          ...base,
          coverMediaId: album.coverMedia?.id ?? null,
          status: album.status,
          revision: album.revision,
          sortOrder: album.sortOrder,
          createdAt: album.createdAt.toISOString(),
          updatedAt: album.updatedAt.toISOString(),
        }
      : base
  }

  serializePhoto(photo: AlbumPhoto, admin = false) {
    const src = photoSource(photo)
    const base = {
      id: photo.id,
      albumId: photo.album.id,
      src,
      srcLarge: src,
      width: photo.media?.width,
      height: photo.media?.height,
      format: photo.media?.mimeType,
      caption: photo.caption,
      takenOn: photo.takenOn ?? null,
      location: photo.location,
      device: photo.device,
    }
    return admin
      ? {
          ...base,
          mediaId: photo.media?.id ?? null,
          externalUrl: photo.externalUrl ?? null,
          status: photo.status,
          revision: photo.revision,
          sortOrder: photo.sortOrder,
          createdAt: photo.createdAt.toISOString(),
          updatedAt: photo.updatedAt.toISOString(),
        }
      : base
  }

  /** 相册封面缺省时回落为相册内第一张公开照片，与前台展示顺序一致 */
  private async coverFallback(em: EntityManager, ids: number[]) {
    if (!ids.length) return new Map<number, string>()
    const rows = await em.execute<{ albumId: number; mediaId: string | null; externalUrl: string | null }[]>(
      `select distinct on (album_id) album_id::int as "albumId", media_id as "mediaId", external_url as "externalUrl"
       from album_photo where album_id in (?) and deleted_at is null and status='published'
       order by album_id, sort_order desc, id desc`,
      [ids],
    )
    return new Map(rows.map((row) => [row.albumId, row.mediaId ? mediaUrl(row.mediaId) : row.externalUrl!]))
  }

  private async photoCounts(em: EntityManager, ids: number[]) {
    if (!ids.length) return new Map<number, number>()
    const rows = await em.execute<{ albumId: number; count: number }[]>(
      `select album_id::int as "albumId", count(*)::int as count from album_photo
       where album_id in (?) and deleted_at is null and status='published' group by album_id`,
      [ids],
    )
    return new Map(rows.map((row) => [row.albumId, row.count]))
  }

  async list(query: AlbumQuery | AdminAlbumQuery, admin = false) {
    const where: FilterQuery<Album> = admin ? { deletedAt: null } : { ...publicAlbums }
    const status = (query as AdminAlbumQuery).status
    if (admin && status && status !== 'all') where.status = status
    if (query.q) {
      const pattern = `%${query.q.replace(/[\\%_]/g, '\\$&')}%`
      where.$or = ['title', 'description'].map((key) => ({ [key]: { $ilike: pattern } }))
    }
    const [items, total] = await this.em.findAndCount(Album, where, {
      populate: ['coverMedia'],
      orderBy: { sortOrder: 'DESC', id: 'DESC' },
      limit: query.pageSize,
      offset: (query.page - 1) * query.pageSize,
    })
    const ids = items.map((item) => item.id)
    const [covers, counts] = await Promise.all([
      this.coverFallback(this.em, ids),
      admin
        ? Promise.resolve(new Map<number, number>())
        : this.photoCounts(this.em, ids),
    ])
    if (admin) {
      const all = await this.em.execute<{ albumId: number; count: number }[]>(
        `select album_id::int as "albumId", count(*)::int as count from album_photo
         where album_id in (?) and deleted_at is null group by album_id`,
        [ids],
      )
      for (const row of all) counts.set(row.albumId, row.count)
    }
    return {
      items: items.map((item) => this.serializeAlbum(item, covers.get(item.id) ?? null, counts.get(item.id) ?? 0, admin)),
      total,
      page: query.page,
      pageSize: query.pageSize,
    }
  }

  async detail(id: number, admin = false) {
    albumId(id)
    const album = await this.em.findOne(Album, admin ? { id, deletedAt: null } : { id, ...publicAlbums }, {
      populate: ['coverMedia'],
    })
    if (!album) throw new NotFoundException(msg('album.notFoundOrPrivate'))
    const photos = await this.em.find(
      AlbumPhoto,
      admin ? { album: id, deletedAt: null } : { album: id, ...publicPhotos },
      { populate: ['media'], orderBy: { sortOrder: 'DESC', id: 'DESC' } },
    )
    const cover = album.coverMedia ? mediaUrl(album.coverMedia.id) : (photos[0] ? photoSource(photos[0]) : null)
    return {
      ...this.serializeAlbum(album, cover, photos.length, admin),
      photos: photos.map((photo) => this.serializePhoto(photo, admin)),
    }
  }

  async save(id: number | null, input: SaveAlbumDto) {
    if (id !== null) albumId(id)
    if (id === null && input.revision !== undefined) throw new BadRequestException(msg('album.createRejectsRevision'))
    if (id === null && (!input.title || !input.requestId))
      throw new BadRequestException(msg('album.createRequiresFields'))
    if (id !== null && (input.revision === undefined || input.requestId !== undefined))
      throw new BadRequestException(msg('album.editRequiresRevision'))
    const { requestId, coverMediaId } = input
    const values = providedValues(input, ['requestId', 'coverMediaId', 'revision'])
    const hash = submissionHash({ coverMediaId, ...values })
    const savedId = await this.em.transactional(async (em) => {
      await lockMedia(em)
      if (id === null) {
        const prior = await em.findOne(Album, { requestId })
        if (prior) {
          if (prior.deletedAt || prior.requestHash !== hash) throw new ConflictException(msg('album.submissionHandled'))
          return prior.id
        }
      }
      const media = coverMediaId
        ? await em.findOne(MediaAsset, { id: coverMediaId, deletedAt: null })
        : undefined
      if (coverMediaId && !media) throw new BadRequestException(msg('album.coverMediaInvalid'))
      const album =
        id === null
          ? em.create(Album, { title: input.title!, requestId, requestHash: hash })
          : await em.findOne(Album, { id, deletedAt: null }, { lockMode: LockMode.PESSIMISTIC_WRITE })
      if (!album) throw new NotFoundException(msg('album.notFoundOrDeleted'))
      if (id !== null && album.revision !== input.revision) throw new ConflictException(msg('album.modifiedKeepInput'))
      Object.assign(album, values)
      if (coverMediaId !== undefined) album.coverMedia = media ?? null
      if (album.status === 'published' && !album.publishedAt) album.publishedAt = new Date()
      if (id !== null) album.revision++
      await em.flush()
      return album.id
    })
    return this.detail(savedId, true)
  }

  async remove(id: number, revision: number) {
    albumId(id)
    return this.em.transactional(async (em) => {
      await lockMedia(em)
      const album = await em.findOne(Album, { id }, { lockMode: LockMode.PESSIMISTIC_WRITE })
      if (!album) throw new NotFoundException(msg('album.notFound'))
      if (album.deletedAt) return { ok: true }
      if (album.revision !== revision) throw new ConflictException(msg('album.changedBeforeDelete'))
      album.deletedAt = new Date()
      album.revision++
      await em.nativeDelete(MediaReference, { albumPhoto: { album: id } })
      await em.nativeDelete(AlbumPhoto, { album: id })
      await em.flush()
      return { ok: true }
    })
  }

  /** 单张照片新增或编辑：媒体与外部地址二选一，两者互斥由数据表约束兜底 */
  async savePhoto(albumIdValue: number, photoIdValue: number | null, input: SaveAlbumPhotoDto) {
    albumId(albumIdValue)
    if (photoIdValue !== null) photoId(photoIdValue)
    if (photoIdValue === null && input.revision !== undefined)
      throw new BadRequestException(msg('album.photoCreateRejectsRevision'))
    if (photoIdValue !== null && input.revision === undefined)
      throw new BadRequestException(msg('album.photoEditRequiresRevision'))
    if (input.externalUrl !== undefined && input.externalUrl !== null) galleryExternalUrl(input.externalUrl)
    const { requestId, mediaId } = input
    const values = providedValues(input, ['requestId', 'mediaId', 'revision'])
    const hash = submissionHash(
      Object.fromEntries(
        Object.entries({ mediaId, ...values }).filter(
          ([key, value]) => !(key === 'externalUrl' && value === null),
        ),
      ),
    )
    const savedId = await this.em.transactional(async (em) => {
      await lockMedia(em)
      const album = await em.findOne(Album, { id: albumIdValue, deletedAt: null })
      if (!album) throw new NotFoundException(msg('album.notFoundOrDeleted'))
      if (photoIdValue === null) {
        const prior = await em.findOne(AlbumPhoto, { requestId })
        if (prior) {
          if (prior.deletedAt || prior.requestHash !== hash)
            throw new ConflictException(msg('album.submissionHandled'))
          return prior.id
        }
      }
      const media = mediaId ? await em.findOne(MediaAsset, { id: mediaId, deletedAt: null }) : undefined
      if (mediaId && (!media || !media.mimeType.startsWith('image/') || media.width < 1 || media.height < 1))
        throw new BadRequestException(msg('album.mediaInvalid'))
      const photo =
        photoIdValue === null
          ? em.create(AlbumPhoto, { album, requestId, requestHash: hash })
          : await em.findOne(
              AlbumPhoto,
              { id: photoIdValue, album: albumIdValue, deletedAt: null },
              { lockMode: LockMode.PESSIMISTIC_WRITE },
            )
      if (!photo) throw new NotFoundException(msg('album.photoNotFound'))
      if (photoIdValue !== null && photo.revision !== input.revision)
        throw new ConflictException(msg('album.modifiedKeepInput'))
      Object.assign(photo, values)
      if (mediaId !== undefined) photo.media = media ?? null
      if (Boolean(photo.media) === Boolean(photo.externalUrl)) throw new BadRequestException(msg('album.sourceExclusive'))
      if (photoIdValue !== null) photo.revision++
      await em.flush()
      await synchronizeMediaReferences(
        em,
        `album-photo:${photo.id}`,
        'album',
        photo.media ? [mediaUrl(photo.media.id)] : [],
        { albumPhoto: photo },
      )
      await em.flush()
      return photo.id
    })
    return this.photoDetail(albumIdValue, savedId)
  }

  /** 批量追加照片：顺序按数组下标落库，整体在一个事务内完成，任一失败全部回滚 */
  async appendPhotos(albumIdValue: number, input: AppendAlbumPhotosDto) {
    albumId(albumIdValue)
    if (!input.photos.length) throw new BadRequestException(msg('album.photosEmpty'))
    for (const photo of input.photos) {
      if (photo.revision !== undefined || photo.requestId !== undefined)
        throw new BadRequestException(msg('album.appendRejectsSubmission'))
      if (photo.externalUrl !== undefined && photo.externalUrl !== null) galleryExternalUrl(photo.externalUrl)
      if (Boolean(photo.mediaId) === Boolean(photo.externalUrl))
        throw new BadRequestException(msg('album.sourceExclusive'))
    }
    await this.em.transactional(async (em) => {
      await lockMedia(em)
      const album = await em.findOne(Album, { id: albumIdValue, deletedAt: null })
      if (!album) throw new NotFoundException(msg('album.notFoundOrDeleted'))
      const mediaIds = [...new Set(input.photos.map((photo) => photo.mediaId).filter((id): id is string => !!id))]
      const assets = mediaIds.length
        ? await em.find(MediaAsset, { id: { $in: mediaIds }, deletedAt: null })
        : []
      const byId = new Map(assets.map((asset) => [asset.id, asset]))
      for (const id of mediaIds) {
        const asset = byId.get(id)
        if (!asset || !asset.mimeType.startsWith('image/') || asset.width < 1 || asset.height < 1)
          throw new BadRequestException(msg('album.mediaInvalid'))
      }
      for (const [index, input_] of input.photos.entries()) {
        const values = providedValues(input_, ['requestId', 'mediaId', 'revision', 'externalUrl', 'sortOrder'])
        const photo = em.create(AlbumPhoto, {
          album,
          media: input_.mediaId ? byId.get(input_.mediaId)! : null,
          externalUrl: input_.mediaId ? null : input_.externalUrl!,
          sortOrder: input_.sortOrder ?? -index,
          ...values,
        })
        await em.flush()
        await synchronizeMediaReferences(
          em,
          `album-photo:${photo.id}`,
          'album',
          photo.media ? [mediaUrl(photo.media.id)] : [],
          { albumPhoto: photo },
        )
      }
      await em.flush()
    })
    return this.detail(albumIdValue, true)
  }

  async photoDetail(albumIdValue: number, photoIdValue: number, admin = true) {
    albumId(albumIdValue)
    photoId(photoIdValue)
    const photo = await this.em.findOne(
      AlbumPhoto,
      admin
        ? { id: photoIdValue, album: albumIdValue, deletedAt: null }
        : { id: photoIdValue, album: albumIdValue, ...publicPhotos },
      { populate: ['media'] },
    )
    if (!photo) throw new NotFoundException(msg('album.photoNotFound'))
    return this.serializePhoto(photo, admin)
  }

  async removePhoto(albumIdValue: number, photoIdValue: number, revision: number) {
    albumId(albumIdValue)
    photoId(photoIdValue)
    return this.em.transactional(async (em) => {
      await lockMedia(em)
      const photo = await em.findOne(
        AlbumPhoto,
        { id: photoIdValue, album: albumIdValue },
        { lockMode: LockMode.PESSIMISTIC_WRITE },
      )
      if (!photo) throw new NotFoundException(msg('album.photoNotFound'))
      if (photo.deletedAt) return { ok: true }
      if (photo.revision !== revision) throw new ConflictException(msg('album.changedBeforeDelete'))
      photo.deletedAt = new Date()
      photo.revision++
      await em.nativeDelete(MediaReference, { albumPhoto: photo })
      await em.flush()
      return { ok: true }
    })
  }
}
