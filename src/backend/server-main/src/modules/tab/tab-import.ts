/**
 * @file tab-import.ts
 * @description 标签页批量导入：语义与前端 LocalStorage 仓库一致，先整体校验再一次事务写入
 * @author TixXin
 * @since 2026-12-13
 *
 * - merge：按分类名补齐缺失分类，同分类同地址的书签跳过
 * - append：分类与书签全部新增，允许同名分类与重复地址
 * - replace：清空后重建
 */
import { BadRequestException } from '@nestjs/common'
import type { EntityManager } from '@mikro-orm/postgresql'
import { TabBookmark } from '../../entities/tab-bookmark.entity'
import { TabCategory } from '../../entities/tab-category.entity'
import { msg } from '../../common/i18n'
import type { ImportTabDto } from './dto/tab.dto'
import { IMPORT_LIMITS, isWebUrl } from './tab.rules'

/** 写入前拒绝整批数据：上限、重名分类、未知分类引用与非法地址 */
export function validateImport(dto: ImportTabDto): void {
  if (dto.categories.length > IMPORT_LIMITS.categories || dto.bookmarks.length > IMPORT_LIMITS.bookmarks) {
    throw new BadRequestException(msg('tab.importTooMany', IMPORT_LIMITS))
  }
  const names = new Set(dto.categories.map((category) => category.name))
  if (names.size !== dto.categories.length) throw new BadRequestException(msg('tab.importCategoryDuplicate'))
  for (const bookmark of dto.bookmarks) {
    if (!isWebUrl(bookmark.url)) throw new BadRequestException(msg('tab.urlInvalid'))
    if (!names.has(bookmark.categoryName))
      throw new BadRequestException(msg('tab.importCategoryUnknown', { name: bookmark.name }))
  }
}

/** 补齐导入里的分类，返回分类名到编号的映射（merge 命中同名分类时沿用旧编号） */
function addCategories(em: EntityManager, dto: ImportTabDto, existing: TabCategory[]) {
  const nameToId = new Map(existing.map((row) => [row.name, row.id] as const))
  let order = existing.reduce((max, row) => Math.max(max, row.sortOrder), 0)
  const rows = [...existing]
  for (const draft of dto.categories) {
    if (dto.mode === 'merge' && nameToId.has(draft.name)) continue
    const row = em.create(TabCategory, {
      name: draft.name,
      icon: draft.icon ?? '',
      color: draft.color ?? '',
      description: draft.description ?? '',
      sortOrder: ++order,
    })
    em.persist(row)
    nameToId.set(row.name, row.id)
    rows.push(row)
  }
  return { nameToId, rows }
}

interface BookmarkContext {
  em: EntityManager
  dto: ImportTabDto
  nameToId: Map<string, string>
  categories: TabCategory[]
  existing: TabBookmark[]
}

/** 书签排序接在目标分类末尾；merge 跳过库里已存在与本批重复的地址 */
function addBookmarks({ em, dto, nameToId, categories, existing }: BookmarkContext) {
  const categoryById = new Map(categories.map((row) => [row.id, row] as const))
  const orderByCategory = new Map<string, number>()
  const knownUrls = new Set<string>()
  for (const row of existing) {
    const key = row.category?.id ?? ''
    orderByCategory.set(key, Math.max(orderByCategory.get(key) ?? 0, row.sortOrder))
    knownUrls.add(`${key}\u0000${row.url}`)
  }
  const seen = new Set<string>()
  for (const draft of dto.bookmarks) {
    const categoryId = nameToId.get(draft.categoryName)!
    const key = `${categoryId}\u0000${draft.url}`
    if (dto.mode === 'merge' && (knownUrls.has(key) || seen.has(key))) continue
    seen.add(key)
    const order = (orderByCategory.get(categoryId) ?? 0) + 1
    orderByCategory.set(categoryId, order)
    em.persist(
      em.create(TabBookmark, {
        category: categoryById.get(categoryId)!,
        name: draft.name,
        url: draft.url,
        icon: draft.icon ?? '',
        color: draft.color ?? '',
        description: draft.description ?? '',
        sortOrder: order,
      }),
    )
  }
}

/** 在一个事务内完成清空（replace）与写入，调用方负责返回最新快照 */
export async function importTabData(em: EntityManager, dto: ImportTabDto): Promise<void> {
  validateImport(dto)
  await em.transactional(async (tx) => {
    const replacing = dto.mode === 'replace'
    if (replacing) {
      await tx.nativeDelete(TabBookmark, {})
      await tx.nativeDelete(TabCategory, {})
    }
    const { nameToId, rows } = addCategories(tx, dto, replacing ? [] : await tx.find(TabCategory, {}))
    const existing = replacing ? [] : await tx.find(TabBookmark, {}, { populate: ['category'] })
    addBookmarks({ em: tx, dto, nameToId, categories: rows, existing })
    await tx.flush()
  })
}
