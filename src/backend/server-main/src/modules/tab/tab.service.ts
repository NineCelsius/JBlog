/**
 * @file tab.service.ts
 * @description 标签页书签与分类的读取和写入：单博主一份数据，公开只读、管理员改写，导入保留前端既有语义
 * @author TixXin
 * @since 2026-12-13
 *
 * 与 LocalStorage 实现保持一致的部分：
 * - merge 按分类名补齐缺失分类，同分类同地址的书签跳过；append 全部追加；replace 先清空再写入
 * - 新建分类与书签排在所属范围末尾，排序由拖拽接口整批提交
 * 差异：书签必须落在存在的分类里（未分类落库为 NULL），地址只接受不含凭据的 http(s)
 */
import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common'
import { EntityManager } from '@mikro-orm/postgresql'
import { TabBookmark } from '../../entities/tab-bookmark.entity'
import { TabCategory } from '../../entities/tab-category.entity'
import { msg } from '../../common/i18n'
import { importTabData } from './tab-import'
import { IMPORT_LIMITS, isWebUrl } from './tab.rules'
import type {
  CreateTabBookmarkDto,
  CreateTabCategoryDto,
  ImportTabDto,
  ReorderTabBookmarksDto,
  ReorderTabCategoriesDto,
  UpdateTabBookmarkDto,
  UpdateTabCategoryDto,
} from './dto/tab.dto'

export { IMPORT_LIMITS, isWebUrl }

export interface TabCategoryView {
  id: string
  name: string
  icon: string
  color: string
  description: string
  sortOrder: number
  collapsed: boolean
}

export interface TabBookmarkView {
  id: string
  name: string
  url: string
  icon: string
  color: string
  categoryId: string
  sortOrder: number
  description: string
  faviconUrl: string
  faviconFailed: boolean
  pinned: boolean
  createdAt: string
  updatedAt: string
}

export interface TabSnapshot {
  categories: TabCategoryView[]
  bookmarks: TabBookmarkView[]
}

export function isWebUrlPlaceholderRemoved(): void {
  // 规则集中在 tab.rules.ts，此处仅保留再导出以兼容既有引用
}

function categoryView(row: TabCategory): TabCategoryView {
  return {
    id: row.id,
    name: row.name,
    icon: row.icon,
    color: row.color,
    description: row.description,
    sortOrder: row.sortOrder,
    collapsed: row.collapsed,
  }
}

function bookmarkView(row: TabBookmark): TabBookmarkView {
  return {
    id: row.id,
    name: row.name,
    url: row.url,
    icon: row.icon,
    color: row.color,
    categoryId: row.category?.id ?? '',
    sortOrder: row.sortOrder,
    description: row.description,
    faviconUrl: row.faviconUrl ?? '',
    faviconFailed: row.faviconFailed,
    pinned: row.pinned,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  }
}

@Injectable()
export class TabService {
  constructor(private readonly em: EntityManager) {}

  /** 公开读取：一次返回全部分类与书签，页面首屏只发一个请求 */
  async list(): Promise<TabSnapshot> {
    const [categories, bookmarks] = await Promise.all([
      this.em.find(TabCategory, {}, { orderBy: { sortOrder: 'asc', id: 'asc' } }),
      this.em.find(TabBookmark, {}, { populate: ['category'], orderBy: { sortOrder: 'asc', id: 'asc' } }),
    ])
    return { categories: categories.map(categoryView), bookmarks: bookmarks.map(bookmarkView) }
  }

  async createCategory(dto: CreateTabCategoryDto): Promise<TabCategoryView> {
    return this.em.transactional(async (em) => {
      const max = await em.findOne(TabCategory, {}, { orderBy: { sortOrder: 'desc' } })
      const row = em.create(TabCategory, {
        name: dto.name,
        icon: dto.icon ?? '',
        color: dto.color ?? '',
        description: dto.description ?? '',
        sortOrder: (max?.sortOrder ?? 0) + 1,
      })
      await em.persistAndFlush(row)
      return categoryView(row)
    })
  }

  async updateCategory(id: string, dto: UpdateTabCategoryDto): Promise<TabCategoryView> {
    return this.em.transactional(async (em) => {
      const row = await this.findCategory(em, id)
      if (dto.name !== undefined) row.name = dto.name
      if (dto.icon !== undefined) row.icon = dto.icon
      if (dto.color !== undefined) row.color = dto.color
      if (dto.description !== undefined) row.description = dto.description
      if (dto.collapsed !== undefined) row.collapsed = dto.collapsed
      if (dto.sortOrder !== undefined) row.sortOrder = dto.sortOrder
      await em.flush()
      return categoryView(row)
    })
  }

  /** 删除分类连带其下书签（数据库级 cascade） */
  async removeCategory(id: string): Promise<void> {
    await this.em.transactional(async (em) => {
      const row = await this.findCategory(em, id)
      await em.removeAndFlush(row)
    })
  }

  async createBookmark(dto: CreateTabBookmarkDto): Promise<TabBookmarkView> {
    if (!isWebUrl(dto.url)) throw new BadRequestException(msg('tab.urlInvalid'))
    return this.em.transactional(async (em) => {
      const category = dto.categoryId ? await this.findCategory(em, dto.categoryId) : null
      const max = await em.findOne(
        TabBookmark,
        category ? { category: category.id } : { category: null },
        { orderBy: { sortOrder: 'desc' } },
      )
      const row = em.create(TabBookmark, {
        category,
        name: dto.name,
        url: dto.url,
        icon: dto.icon ?? '',
        color: dto.color ?? '',
        description: dto.description ?? '',
        pinned: dto.pinned ?? false,
        sortOrder: (max?.sortOrder ?? 0) + 1,
      })
      await em.persistAndFlush(row)
      return bookmarkView(row)
    })
  }

  async updateBookmark(id: string, dto: UpdateTabBookmarkDto): Promise<TabBookmarkView> {
    if (dto.url !== undefined && !isWebUrl(dto.url)) throw new BadRequestException(msg('tab.urlInvalid'))
    return this.em.transactional(async (em) => {
      const row = await this.findBookmark(em, id)
      if (dto.categoryId !== undefined) {
        row.category = dto.categoryId ? await this.findCategory(em, dto.categoryId) : null
      }
      if (dto.name !== undefined) row.name = dto.name
      if (dto.url !== undefined) row.url = dto.url
      if (dto.icon !== undefined) row.icon = dto.icon
      if (dto.color !== undefined) row.color = dto.color
      if (dto.description !== undefined) row.description = dto.description
      if (dto.faviconUrl !== undefined) row.faviconUrl = dto.faviconUrl || null
      if (dto.faviconFailed !== undefined) row.faviconFailed = dto.faviconFailed
      if (dto.pinned !== undefined) row.pinned = dto.pinned
      if (dto.sortOrder !== undefined) row.sortOrder = dto.sortOrder
      await em.flush()
      return bookmarkView(row)
    })
  }

  async removeBookmark(id: string): Promise<void> {
    await this.em.transactional(async (em) => {
      const row = await this.findBookmark(em, id)
      await em.removeAndFlush(row)
    })
  }

  async reorderBookmarks(dto: ReorderTabBookmarksDto): Promise<void> {
    await this.em.transactional(async (em) => {
      const rows = await em.find(TabBookmark, { id: { $in: dto.updates.map((u) => u.id) } })
      const byId = new Map(rows.map((row) => [row.id, row] as const))
      if (byId.size !== new Set(dto.updates.map((u) => u.id)).size) throw new ConflictException(msg('tab.reorderUnknown'))
      const categoryIds = [...new Set(dto.updates.map((u) => u.categoryId).filter(Boolean))]
      const categories = categoryIds.length
        ? await em.find(TabCategory, { id: { $in: categoryIds } })
        : []
      const byCategory = new Map(categories.map((row) => [row.id, row] as const))
      if (byCategory.size !== categoryIds.length) throw new ConflictException(msg('tab.reorderUnknown'))
      for (const update of dto.updates) {
        const row = byId.get(update.id)!
        row.category = update.categoryId ? byCategory.get(update.categoryId)! : null
        row.sortOrder = update.sortOrder
      }
      await em.flush()
    })
  }

  async reorderCategories(dto: ReorderTabCategoriesDto): Promise<void> {
    await this.em.transactional(async (em) => {
      const rows = await em.find(TabCategory, { id: { $in: dto.updates.map((u) => u.id) } })
      const byId = new Map(rows.map((row) => [row.id, row] as const))
      if (byId.size !== new Set(dto.updates.map((u) => u.id)).size) throw new ConflictException(msg('tab.reorderUnknown'))
      for (const update of dto.updates) byId.get(update.id)!.sortOrder = update.sortOrder
      await em.flush()
    })
  }

  /**
   * 批量导入：merge 按分类名与同分类同地址去重，append 全部追加，replace 清空后重建。
   * 校验与写入实现见 tab-import.ts，完成后返回最新快照。
   */
  async importBulk(dto: ImportTabDto): Promise<TabSnapshot> {
    await importTabData(this.em, dto)
    return this.list()
  }

  private async findCategory(em: EntityManager, id: string): Promise<TabCategory> {
    const row = await em.findOne(TabCategory, { id })
    if (!row) throw new NotFoundException(msg('tab.categoryNotFound'))
    return row
  }

  private async findBookmark(em: EntityManager, id: string): Promise<TabBookmark> {
    const row = await em.findOne(TabBookmark, { id }, { populate: ['category'] })
    if (!row) throw new NotFoundException(msg('tab.bookmarkNotFound'))
    return row
  }
}
