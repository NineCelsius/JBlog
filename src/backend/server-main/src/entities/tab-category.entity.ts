/**
 * @file tab-category.entity.ts
 * @description 标签页书签分类，字段对齐前端 features/tab/types.ts 的 BookmarkCategory
 * @author TixXin
 * @since 2026-12-13
 *
 * 主键为 text（uuid）：前端契约里分类 id 是 string，导入的草稿也需要稳定编号；
 * 站点为单博主，分类与书签不按账号区分，公开读取即博主本人这一份。
 */
import { Entity, Index, OptionalProps, PrimaryKey, Property } from '@mikro-orm/core'
import { randomUUID } from 'node:crypto'

@Entity({ tableName: 'tab_category' })
@Index({ name: 'tab_category_order_idx', properties: ['sortOrder', 'id'] })
export class TabCategory {
  [OptionalProps]?: 'id' | 'icon' | 'color' | 'description' | 'sortOrder' | 'collapsed' | 'createdAt' | 'updatedAt'


  @PrimaryKey({ type: 'text' })
  id: string = randomUUID()

  /** 分类名称，允许与其它分类同名（导入「追加」策略会保留重复名字） */
  @Property({ type: 'text' })
  name!: string

  /** lucide 图标名，可为空 */
  @Property({ type: 'text', default: '' })
  icon: string = ''

  /** 主题色，可为空 */
  @Property({ type: 'text', default: '' })
  color: string = ''

  /** 分类描述，可为空 */
  @Property({ type: 'text', default: '' })
  description: string = ''

  @Property({ type: 'integer', default: 0 })
  sortOrder: number = 0

  /** List 视图下侧栏折叠状态，随数据一起保存，换设备后保持同一视图 */
  @Property({ type: 'boolean', default: false })
  collapsed: boolean = false

  @Property({ type: 'datetime' })
  createdAt: Date = new Date()

  @Property({ type: 'datetime', onUpdate: () => new Date() })
  updatedAt: Date = new Date()
}
