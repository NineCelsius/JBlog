/** @file album-photo.entity.ts @description 相册内的照片；媒体或外链二选一，删除保留提交去重依据 */
import { Check, Entity, Index, ManyToOne, OptionalProps, PrimaryKey, Property, Unique } from '@mikro-orm/core'
import { MediaAsset } from './media-asset.entity'
import { Album } from './album.entity'

export const ALBUM_PHOTO_STATUSES = ['draft', 'published', 'withdrawn'] as const
export type AlbumPhotoStatus = (typeof ALBUM_PHOTO_STATUSES)[number]

@Entity({ tableName: 'album_photo' })
@Index({ name: 'album_photo_album_order_idx', properties: ['album', 'deletedAt', 'sortOrder', 'id'] })
@Unique({ properties: ['requestId'] })
@Check({
  name: 'album_photo_source_check',
  expression:
    '(media_id is not null and external_url is null) or (media_id is null and external_url is not null and length(external_url) > 0)',
})
export class AlbumPhoto {
  [OptionalProps]?:
    | 'id'
    | 'caption'
    | 'location'
    | 'device'
    | 'status'
    | 'sortOrder'
    | 'revision'
    | 'createdAt'
    | 'updatedAt'
  @PrimaryKey({ type: 'integer', autoincrement: true }) id!: number
  @ManyToOne({ entity: () => Album, deleteRule: 'cascade' }) @Index() album!: Album
  @ManyToOne({ entity: () => MediaAsset, deleteRule: 'restrict', nullable: true }) media?: MediaAsset | null
  @Property({ type: 'text', nullable: true }) externalUrl?: string | null
  @Property({ type: 'text', default: '' }) caption: string = ''
  @Property({ type: 'date', nullable: true }) takenOn?: string | null
  @Property({ type: 'text', default: '' }) location: string = ''
  @Property({ type: 'text', default: '' }) device: string = ''
  @Property({ type: 'text', default: 'published' }) status: AlbumPhotoStatus = 'published'
  @Property({ type: 'integer', default: 0 }) sortOrder: number = 0
  @Property({ type: 'integer', default: 0 }) revision: number = 0
  @Property({ type: 'text', nullable: true }) requestId?: string
  @Property({ type: 'text', nullable: true }) requestHash?: string
  @Property({ type: 'datetime', nullable: true }) deletedAt?: Date | null
  @Property({ type: 'datetime' }) createdAt: Date = new Date()
  @Property({ type: 'datetime', onUpdate: () => new Date() }) updatedAt: Date = new Date()
}
