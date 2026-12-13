/**
 * @file tab.service.spec.ts
 * @description 标签页书签回归：地址协议与凭据校验、导入上限与分类引用校验、DTO 长度边界
 */
import 'reflect-metadata'
import { plainToInstance } from 'class-transformer'
import { validateSync } from 'class-validator'
import type { EntityManager } from '@mikro-orm/postgresql'
import { CreateTabBookmarkDto, ImportTabDto } from './dto/tab.dto'
import { IMPORT_LIMITS, TabService, isWebUrl } from './tab.service'

function service(em: Record<string, unknown> = {}) {
  return new TabService(em as unknown as EntityManager)
}

function dtoErrors<T extends object>(cls: new () => T, payload: Record<string, unknown>) {
  // 与 bootstrap 的全局 ValidationPipe 一致：白名单之外的多余字段直接拒绝
  return validateSync(plainToInstance(cls, payload), { whitelist: true, forbidNonWhitelisted: true })
}

describe('标签页书签地址校验', () => {
  it('只接受不含账号密码的 HTTP(S) 地址', () => {
    expect(isWebUrl('https://example.com/a?b=1')).toBe(true)
    expect(isWebUrl('http://192.168.1.2:3456/')).toBe(true)
    expect(isWebUrl('javascript:alert(1)')).toBe(false)
    expect(isWebUrl('chrome://apps/')).toBe(false)
    expect(isWebUrl('file:///etc/passwd')).toBe(false)
    expect(isWebUrl('https://user:pass@example.com/')).toBe(false)
    expect(isWebUrl('not a url')).toBe(false)
  })

  it('创建书签时先拒绝非法地址，不进入事务', async () => {
    const em = { transactional: jest.fn() }
    await expect(
      service(em).createBookmark({ name: '内部页', url: 'chrome://apps/' } as CreateTabBookmarkDto),
    ).rejects.toThrow('书签地址只允许不含账号密码的 HTTP 或 HTTPS 地址')
    expect(em.transactional).not.toHaveBeenCalled()
  })

  it('更新书签时同样校验地址', async () => {
    const em = { transactional: jest.fn() }
    await expect(service(em).updateBookmark('bm-1', { url: 'about:blank' })).rejects.toThrow(
      '书签地址只允许不含账号密码的 HTTP 或 HTTPS 地址',
    )
    expect(em.transactional).not.toHaveBeenCalled()
  })
})

describe('标签页批量导入校验', () => {
  const base = { mode: 'merge' as const, categories: [{ name: '工具' }], bookmarks: [] }

  it('引用不存在的分类时拒绝', async () => {
    const payload = { ...base, bookmarks: [{ name: '示例', url: 'https://example.com', categoryName: '不存在' }] }
    await expect(service().importBulk(payload)).rejects.toThrow('书签「示例」引用了导入内容里不存在的分类')
  })

  it('同名分类重复时拒绝', async () => {
    const payload = { ...base, categories: [{ name: '工具' }, { name: '工具' }] }
    await expect(service().importBulk(payload)).rejects.toThrow('导入内容里有重名的分类')
  })

  it('书签地址不合规时拒绝', async () => {
    const payload = {
      ...base,
      bookmarks: [{ name: '示例', url: 'https://user:pw@example.com', categoryName: '工具' }],
    }
    await expect(service().importBulk(payload)).rejects.toThrow('书签地址只允许不含账号密码的 HTTP 或 HTTPS 地址')
  })

  it('超出上限时给出上限说明', async () => {
    const bookmarks = Array.from({ length: IMPORT_LIMITS.bookmarks + 1 }, (_v, index) => ({
      name: `书签 ${index}`,
      url: `https://example.com/${index}`,
      categoryName: '工具',
    }))
    await expect(service().importBulk({ ...base, bookmarks })).rejects.toThrow(
      `单次导入最多 ${IMPORT_LIMITS.categories} 个分类和 ${IMPORT_LIMITS.bookmarks} 个书签`,
    )
  })
})

describe('标签页 DTO 边界', () => {
  it('跳过空白与超长名称', () => {
    expect(dtoErrors(CreateTabBookmarkDto, { name: '   ', url: 'https://example.com' })).not.toHaveLength(0)
    expect(
      dtoErrors(CreateTabBookmarkDto, { name: '书签'.repeat(120), url: 'https://example.com' }),
    ).not.toHaveLength(0)
    expect(dtoErrors(CreateTabBookmarkDto, { name: '正常', url: 'https://example.com' })).toHaveLength(0)
  })

  it('导入模式只接受三种策略，未声明的字段被拒绝', () => {
    expect(dtoErrors(ImportTabDto, { mode: 'overwrite', categories: [], bookmarks: [] })).not.toHaveLength(0)
    expect(
      dtoErrors(ImportTabDto, { mode: 'merge', categories: [], bookmarks: [], extra: true }),
    ).not.toHaveLength(0)
  })
})
