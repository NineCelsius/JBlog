/**
 * @file tab-bookmark.entity.ts
 * @description 标签页书签，字段对齐前端 features/tab/types.ts 的 Bookmark
 * @author TixXin
 * @since 2026-12-13
 *
 * 分类删除时书签一并删除（on delete cascade），与前端「删除分类连带书签」的既有语义一致；
 * favicon 由浏览器抓取后回写 favicon_url，抓取失败记 favicon_failed，避免重复重试。
 */
import { Entity, Index, ManyToOne, OptionalProps, PrimaryKey, Property } from '@mikro-orm/core'
import { randomUUID } from 'node:crypto'
import { TabCategory } from './tab-category.entity'

@Entity({ tableName: 'tab_bookmark' })
@Index({ name: 'tab_bookmark_category_order_idx', properties: ['category', 'sortOrder', 'id'] })
export class TabBookmark {
  [OptionalProps]?:
    | 'id'
    | 'icon'
    | 'color'
    | 'description'
    | 'faviconUrl'
    | 'faviconFailed'
    | 'pinned'
    | 'sortOrder'
    | 'createdAt'
    | 'updatedAt'

  @PrimaryKey({ type: 'text' })
  id: string = randomUUID()

  @ManyToOne({ entity: () => TabCategory, deleteRule: 'cascade', nullable: true }) @Index() category?: TabCategory | null

  @Property({ type: 'text' })
  name!: string

  @Property({ type: 'text' })
  url!: string

  @Property({ type: 'text', default: '' })
  icon: string = ''

  @Property({ type: 'text', default: '' })
  color: string = ''

  @Property({ type: 'text', default: '' })
  description: string = ''

  @Property({ type: 'text', nullable: true })
  faviconUrl?: string | null

  @Property({ type: 'boolean', default: false })
  faviconFailed: boolean = false

  @Property({ type: 'boolean', default: false })
  pinned: boolean = false

  @Property({ type: 'integer', default: 0 })
  sortOrder: number = 0

  @Property({ type: 'datetime' })
  createdAt: Date = new Date()

  @Property({ type: 'datetime', onUpdate: () => new Date() })
  updatedAt: Date = new Date()
}
