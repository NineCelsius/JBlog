/**
 * @file tabRepositoryHttp.test.ts
 * @description 服务端书签仓库：整份快照只读一次、字段映射补齐 userId、写入走管理员接口
 */
import { describe, expect, it, vi } from 'vitest'
import { registerEndpoint } from '@nuxt/test-utils/runtime'
import { HttpTabRepository } from '../../app/features/tab/repository.http'

const snapshot = {
  categories: [{ id: 'cat-1', name: '开发', icon: 'lucide:code', color: '#234567', description: '', sortOrder: 1, collapsed: false }],
  bookmarks: [
    {
      id: 'bm-1',
      name: 'Vue',
      url: 'https://vuejs.org',
      icon: '',
      color: '',
      categoryId: 'cat-1',
      sortOrder: 1,
      description: '',
      faviconUrl: '',
      faviconFailed: false,
      pinned: false,
      createdAt: '2026-12-13T00:00:00.000Z',
      updatedAt: '2026-12-13T00:00:00.000Z',
    },
    {
      id: 'bm-2',
      name: '未分类',
      url: 'https://example.com',
      icon: '',
      color: '',
      categoryId: '',
      sortOrder: 1,
      description: '',
      faviconUrl: '',
      faviconFailed: false,
      pinned: false,
      createdAt: '2026-12-13T00:00:00.000Z',
      updatedAt: '2026-12-13T00:00:00.000Z',
    },
  ],
}

describe('服务端书签仓库读取', () => {
  it('一次快照同时供分类与书签使用，并补齐 userId 与未分类空串', async () => {
    const endpoint = vi.fn(() => ({ code: 0, data: snapshot, message: 'ok' }))
    registerEndpoint('/api/v1/tabs', endpoint)
    const repo = new HttpTabRepository('/api/v1', vi.fn())
    const [categories, bookmarks] = await Promise.all([repo.listCategories('owner-001'), repo.listBookmarks('owner-001')])
    expect(endpoint).toHaveBeenCalledTimes(1)
    expect(categories[0]).toMatchObject({ id: 'cat-1', userId: 'owner-001' })
    expect(bookmarks.map((b) => b.categoryId)).toEqual(['cat-1', ''])
    expect(bookmarks.every((b) => b.userId === 'owner-001')).toBe(true)
    expect(repo.remote).toBe(true)
  })

  it('导出沿用同一份快照，字段可直接写回 JSON 备份', async () => {
    registerEndpoint('/api/v1/tabs', () => ({ code: 0, data: snapshot, message: 'ok' }))
    const repo = new HttpTabRepository('/api/v1', vi.fn())
    const exported = await repo.exportBulk('owner-001')
    expect(exported.categories).toHaveLength(1)
    expect(exported.bookmarks).toHaveLength(2)
    expect(exported.bookmarks[0]!.url).toBe('https://vuejs.org')
  })
})

describe('服务端书签仓库写入', () => {
  it('导入按服务端契约提交分类名与来源，不携带 userId', async () => {
    const admin = vi.fn().mockResolvedValue(snapshot)
    const repo = new HttpTabRepository('/api/v1', admin)
    await repo.importBulk(
      'owner-001',
      {
        categories: [{ name: '工具', icon: 'lucide:wrench', color: '#123456' }],
        bookmarks: [{ name: '示例', url: 'https://example.com', icon: '', color: '', categoryName: '工具' }],
      },
      'merge',
    )
    expect(admin).toHaveBeenCalledWith(
      '/admin/tabs/import',
      expect.objectContaining({
        method: 'POST',
        body: expect.objectContaining({
          mode: 'merge',
          categories: [{ name: '工具', icon: 'lucide:wrench', color: '#123456', description: undefined }],
        }),
      }),
    )
    const body = admin.mock.calls[0]![1].body as { bookmarks: Record<string, unknown>[] }
    expect(body.bookmarks[0]).toMatchObject({ name: '示例', categoryName: '工具' })
    expect(body.bookmarks[0]).not.toHaveProperty('userId')
  })

  it('写入失败保留状态码并使用可读文案', async () => {
    const admin = vi.fn().mockRejectedValue({ statusCode: 409, data: { message: '书签不存在，请重新读取后再试' } })
    const repo = new HttpTabRepository('/api/v1', admin)
    await expect(repo.removeBookmark('bm-1')).rejects.toMatchObject({
      statusCode: 409,
      message: '书签不存在，请重新读取后再试',
    })
    const offline = vi.fn().mockRejectedValue({ statusCode: 502 })
    await expect(new HttpTabRepository('/api/v1', offline).createCategory('owner-001', {
      name: '开发',
      icon: '',
      color: '',
    })).rejects.toMatchObject({ message: '暂时无法读取本站保存的书签，请稍后重试。', statusCode: 502 })
  })
})
