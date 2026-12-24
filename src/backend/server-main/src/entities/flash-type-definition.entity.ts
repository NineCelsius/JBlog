/**
 * @file flash-type-definition.entity.ts
 * @description 闪念类型字典；内置灵感/待办/随记由迁移写入，博主可在后台追加自定义类型。
 */
import { Entity, PrimaryKey, Property } from '@mikro-orm/core'

@Entity({ tableName: 'flash_type_definition' })
export class FlashTypeDefinition {
  /** 持久化到 FlashNote.type 的稳定值；自定义类型使用 custom- 前缀 */
  @PrimaryKey({ type: 'text' })
  value!: string

  /** 展示名称，自定义类型由博主输入 */
  @Property({ type: 'text' })
  label!: string

  /** 内置类型不可删除，名称跟随界面语言翻译 */
  @Property({ type: 'boolean', default: false })
  builtin: boolean = false

  @Property({ type: 'integer', default: 0 })
  sortOrder: number = 0

  @Property({ type: 'datetime' })
  createdAt: Date = new Date()
}
