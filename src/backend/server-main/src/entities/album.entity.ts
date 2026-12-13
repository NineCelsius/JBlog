/** @file album.entity.ts @description 相册是一组照片的容器；封面可选引用受管媒体，删除保留提交去重依据 */
import { Entity, Index, ManyToOne, OptionalProps, PrimaryKey, Property, Unique } from '@mikro-orm/core'
import { MediaAsset } from './media-asset.entity'

export const ALBUM_STATUSES = ['draft', 'published', 'withdrawn'] as const
export type AlbumStatus = (typeof ALBUM_STATUSES)[number]

@Entity({ tableName: 'album' })
@Index({ name: 'album_visibility_order_idx', properties: ['status', 'deletedAt', 'sortOrder', 'id'] })
@Unique({ properties: ['requestId'] })
export class Album {
  [OptionalProps]?:
    | 'id'
    | 'description'
    | 'status'
    | 'sortOrder'
    | 'revision'
    | 'createdAt'
    | 'updatedAt'
  @PrimaryKey({ type: 'integer', autoincrement: true }) id!: number
  @ManyToOne({ entity: () => MediaAsset, deleteRule: 'restrict', nullable: true }) coverMedia?: MediaAsset | null
  @Property({ type: 'text' }) title!: string
  @Property({ type: 'text', default: '' }) description: string = ''
  @Property({ type: 'text', default: 'draft' }) status: AlbumStatus = 'draft'
  @Property({ type: 'integer', default: 0 }) sortOrder: number = 0
  @Property({ type: 'integer', default: 0 }) revision: number = 0
  @Property({ type: 'text', nullable: true }) requestId?: string
  @Property({ type: 'text', nullable: true }) requestHash?: string
  @Property({ type: 'datetime', nullable: true }) publishedAt?: Date | null
  @Property({ type: 'datetime', nullable: true }) deletedAt?: Date | null
  @Property({ type: 'datetime' }) createdAt: Date = new Date()
  @Property({ type: 'datetime', onUpdate: () => new Date() }) updatedAt: Date = new Date()
}
