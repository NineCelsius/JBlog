/**
 * @file repository.http.ts
 * @description TabBookmarkRepository 的后端实现：公开读取整份标签页，写入走管理员接口
 * @author TixXin
 * @since 2026-12-13
 *
 * 服务端只有一份标签页数据，`userId` 参数保留接口兼容但不再参与筛选，
 * 访客与博主读到相同内容，写入需要博主登录。分类与书签的 id 由服务端生成。
 */
import { currentTranslate } from '~/utils/format'
import type { TabBookmarkRepository } from './repository'
import type {
  Bookmark,
  BookmarkCategory,
  BookmarkCategoryDraft,
  BookmarkDraft,
  BookmarkReorderUpdate,
  CategoryReorderUpdate,
  ImportMode,
  ImportPayload,
} from './types'

type AdminFetch = <T>(
  path: string,
  options?: {
    method?: 'GET' | 'POST' | 'PATCH' | 'DELETE'
    body?: unknown
    query?: Record<string, string | number | undefined>
  },
) => Promise<T>

interface Envelope<T> {
  code: number
  data: T
  message: string
}

type ServerCategory = Omit<BookmarkCategory, 'userId'>
type ServerBookmark = Omit<Bookmark, 'userId'>
interface TabSnapshot {
  categories: ServerCategory[]
  bookmarks: ServerBookmark[]
}

function tabRequestError(cause: unknown): Error {
  const failure = cause as { statusCode?: number; status?: number; data?: { message?: unknown } } | null
  const statusCode = failure?.statusCode ?? failure?.status
  const t = currentTranslate()
  const message =
    !statusCode || statusCode >= 500
      ? t('misc.tab.request.unavailable')
      : typeof failure?.data?.message === 'string'
        ? failure.data.message
        : statusCode === 401
          ? t('misc.tab.request.sessionExpired')
          : t('misc.tab.request.rejected')
  return Object.assign(new Error(message, { cause }), { statusCode })
}

export class HttpTabRepository implements TabBookmarkRepository {
  /** 标记为远程仓库：加载时不再注入本地种子，也不按登录身份分表 */
  readonly remote = true
  private readonly base: string
  /** listCategories 与 listBookmarks 是同一个快照，短时间内复用避免一次加载发两次请求 */
  private cached?: { at: number; value: Promise<TabSnapshot> }

  constructor(
    base: string,
    private readonly admin: AdminFetch,
  ) {
    this.base = base.replace(/\/$/, '')
  }

  private async publicRequest<T>(path: string, options: { method?: 'GET'; query?: Record<string, string> } = {}) {
    let result: Envelope<T>
    try {
      result = await $fetch<Envelope<T>>(`${this.base}${path}`, { ...options, timeout: 10000, retry: 0 })
    } catch (cause) {
      throw tabRequestError(cause)
    }
    if (result.code !== 0) throw new Error(result.message)
    return result.data
  }

  private async adminRequest<T>(path: string, options?: Parameters<AdminFetch>[1]): Promise<T> {
    try {
      return await this.admin<T>(path, options)
    } catch (cause) {
      throw tabRequestError(cause)
    }
  }

  private snapshot(): Promise<TabSnapshot> {
    const now = Date.now()
    if (this.cached && now - this.cached.at < 1000) return this.cached.value
    const value = this.publicRequest<TabSnapshot>('/tabs')
    this.cached = { at: now, value }
    // 失败不留缓存，下一次读取重新请求
    value.catch(() => {
      if (this.cached?.value === value) this.cached = undefined
    })
    return value
  }

  private invalidate() {
    this.cached = undefined
  }

  private withUser<T extends object>(row: T, userId: string): T & { userId: string } {
    return { ...row, userId }
  }

  async listCategories(userId: string): Promise<BookmarkCategory[]> {
    const { categories } = await this.snapshot()
    return categories.map((row) => this.withUser(row, userId))
  }

  async listBookmarks(userId: string): Promise<Bookmark[]> {
    const { bookmarks } = await this.snapshot()
    return bookmarks.map((row) => this.withUser(row, userId))
  }

  async createCategory(userId: string, draft: BookmarkCategoryDraft): Promise<BookmarkCategory> {
    const created = await this.adminRequest<ServerCategory>('/admin/tabs/categories', {
      method: 'POST',
      body: { name: draft.name, icon: draft.icon, color: draft.color, description: draft.description },
    })
    this.invalidate()
    return this.withUser(created, userId)
  }

  async updateCategory(id: string, patch: Partial<Omit<BookmarkCategory, 'id' | 'userId'>>) {
    const updated = await this.adminRequest<ServerCategory>(`/admin/tabs/categories/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: patch,
    })
    this.invalidate()
    return { ...updated, userId: '' }
  }

  async removeCategory(id: string): Promise<void> {
    await this.adminRequest(`/admin/tabs/categories/${encodeURIComponent(id)}`, { method: 'DELETE' })
    this.invalidate()
  }

  async createBookmark(userId: string, draft: BookmarkDraft): Promise<Bookmark> {
    const created = await this.adminRequest<ServerBookmark>('/admin/tabs/bookmarks', {
      method: 'POST',
      body: {
        name: draft.name,
        url: draft.url,
        icon: draft.icon,
        color: draft.color,
        categoryId: draft.categoryId,
        description: draft.description,
      },
    })
    this.invalidate()
    return this.withUser(created, userId)
  }

  async updateBookmark(id: string, patch: Partial<Omit<Bookmark, 'id' | 'userId'>>) {
    const updated = await this.adminRequest<ServerBookmark>(`/admin/tabs/bookmarks/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: patch,
    })
    this.invalidate()
    return { ...updated, userId: '' }
  }

  async removeBookmark(id: string): Promise<void> {
    await this.adminRequest(`/admin/tabs/bookmarks/${encodeURIComponent(id)}`, { method: 'DELETE' })
    this.invalidate()
  }

  async reorderBookmarks(_userId: string, updates: BookmarkReorderUpdate[]): Promise<void> {
    await this.adminRequest('/admin/tabs/bookmarks/order', { method: 'PATCH', body: { updates } })
    this.invalidate()
  }

  async reorderCategories(_userId: string, updates: CategoryReorderUpdate[]): Promise<void> {
    await this.adminRequest('/admin/tabs/categories/order', { method: 'PATCH', body: { updates } })
    this.invalidate()
  }

  async importBulk(_userId: string, data: ImportPayload, mode: ImportMode): Promise<void> {
    await this.adminRequest('/admin/tabs/import', {
      method: 'POST',
      body: {
        mode,
        categories: data.categories.map((c) => ({
          name: c.name,
          icon: c.icon,
          color: c.color,
          description: c.description,
        })),
        bookmarks: data.bookmarks.map((b) => ({
          name: b.name,
          url: b.url,
          icon: b.icon,
          color: b.color,
          description: b.description,
          categoryName: b.categoryName,
        })),
      },
    })
    this.invalidate()
  }

  async exportBulk(userId: string): Promise<{ categories: BookmarkCategory[]; bookmarks: Bookmark[] }> {
    this.invalidate()
    const { categories, bookmarks } = await this.snapshot()
    return {
      categories: categories.map((row) => this.withUser(row, userId)),
      bookmarks: bookmarks.map((row) => this.withUser(row, userId)),
    }
  }
}
