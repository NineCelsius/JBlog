/**
 * @file flash-type.service.ts
 * @description 闪念类型字典：内置类型保底、自定义类型新增与类型值校验。
 */
import { EntityManager } from '@mikro-orm/postgresql'
import { BadRequestException, Injectable, OnModuleInit } from '@nestjs/common'
import { randomUUID } from 'node:crypto'
import { FlashTypeDefinition } from '../../entities/flash-type-definition.entity'
import { msg } from '../../common/i18n'

export const BUILTIN_FLASH_TYPE_DEFINITIONS = [
  { value: 'idea', label: '灵感', sortOrder: 0 },
  { value: 'todo', label: '待办', sortOrder: 1 },
  { value: 'memo', label: '随记', sortOrder: 2 },
] as const

export interface FlashTypeOption {
  value: string
  label: string
  builtin: boolean
}

@Injectable()
export class FlashTypeService implements OnModuleInit {
  constructor(private readonly em: EntityManager) {}

  async onModuleInit(): Promise<void> {
    await this.ensureDefaults()
  }

  /** 旧库或测试库补上内置类型；已有同名自定义类型不覆盖。模块启动时没有请求上下文，必须 fork。 */
  private async ensureDefaults(): Promise<void> {
    const em = this.em.fork()
    const existing = await em.find(FlashTypeDefinition, {})
    const values = new Set(existing.map((item) => item.value))
    const labels = new Set(existing.map((item) => item.label.toLocaleLowerCase()))
    let changed = false
    for (const item of BUILTIN_FLASH_TYPE_DEFINITIONS) {
      if (values.has(item.value) || labels.has(item.label.toLocaleLowerCase())) continue
      em.create(FlashTypeDefinition, { ...item, builtin: true, createdAt: new Date() })
      changed = true
    }
    if (changed) await em.flush()
  }

  async list(): Promise<{ items: FlashTypeOption[] }> {
    const items = await this.em.find(FlashTypeDefinition, {}, { orderBy: { sortOrder: 'asc', createdAt: 'asc' } })
    return { items: items.map((item) => ({ value: item.value, label: item.label, builtin: item.builtin })) }
  }

  async assertValue(value: string, manager: EntityManager = this.em): Promise<void> {
    const exists = await manager.findOne(FlashTypeDefinition, { value })
    if (!exists) throw new BadRequestException(msg('flash.typeUnknown'))
  }

  async create(name: string, manager: EntityManager = this.em): Promise<FlashTypeOption> {
    const label = name.trim()
    const all = await manager.find(FlashTypeDefinition, {})
    if (all.some((item) => item.label.toLocaleLowerCase() === label.toLocaleLowerCase())) {
      throw new BadRequestException(msg('flash.typeDuplicate'))
    }
    const [last] = await manager.find(FlashTypeDefinition, {}, { orderBy: { sortOrder: 'desc' }, limit: 1 })
    const item = manager.create(FlashTypeDefinition, {
      // utc-day-ok: slice 取 UUID 片段作为类型编号，与日期无关。
      value: `custom-${randomUUID().replace(/-/g, '').slice(0, 10)}`,
      label,
      builtin: false,
      sortOrder: (last?.sortOrder ?? 0) + 1,
      createdAt: new Date(),
    })
    await manager.persistAndFlush(item)
    return { value: item.value, label: item.label, builtin: false }
  }

  /** 内容包迁入：同名类型复用现有编号（含内置），否则新建。返回目标站点的类型值。 */
  async resolveForImport(label: string, manager: EntityManager = this.em): Promise<string> {
    const all = await manager.find(FlashTypeDefinition, {})
    const hit = all.find((item) => item.label.toLocaleLowerCase() === label.trim().toLocaleLowerCase())
    if (hit) return hit.value
    return (await this.create(label, manager)).value
  }
}
