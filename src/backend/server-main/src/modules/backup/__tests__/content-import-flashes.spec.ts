/**
 * @file content-import-flashes.spec.ts
 * @description 闪念迁入按目标站点类型编号映射，不直接沿用来源站点的自定义类型值。
 */
import 'reflect-metadata'
import { importFlashes } from '../content-import-flashes'
import type { AdminFlashService } from '../../flash/admin-flash.service'
import type { ContentImportPlan, ContentImportResult } from '../../../entities/content-import.entity'
import type { ContentPackage } from '../content-package'

describe('闪念迁入类型映射', () => {
  it('把来源站点的自定义类型换成目标站点编号', async () => {
    const save = jest.fn(async () => ({ id: 'note-1' }))
    const em = { findOneOrFail: jest.fn(async () => ({ createdAt: new Date() })) }
    const current = { flashes: [{ sourceId: 'f1', skip: false }] } as unknown as ContentImportPlan
    const payload = {
      flashes: [
        {
          sourceId: 'f1',
          createdAt: '2026-10-01T00:00:00.000Z',
          values: { content: '书摘', tags: [], images: [], type: 'custom-source', isPinned: false },
          comments: [],
        },
      ],
    } as unknown as ContentPackage
    const result = { flashes: [], comments: 0 } as unknown as ContentImportResult
    await importFlashes(
      em as never,
      { save } as unknown as AdminFlashService,
      current,
      payload,
      result,
      new Map([['custom-source', 'custom-target']]),
    )
    expect(save).toHaveBeenCalledWith(
      null,
      expect.objectContaining({ type: 'custom-target', content: '书摘', isDraft: true, isArchived: false }),
    )
    expect(result.flashes).toEqual([{ sourceId: 'f1', id: 'note-1' }])
  })

  it('内置类型无需映射，未声明的自定义类型交给保存校验', async () => {
    const save = jest.fn(async () => ({ id: 'note-2' }))
    const em = { findOneOrFail: jest.fn(async () => ({ createdAt: new Date() })) }
    const current = { flashes: [{ sourceId: 'f2', skip: false }] } as unknown as ContentImportPlan
    const payload = {
      flashes: [
        {
          sourceId: 'f2',
          createdAt: '2026-10-01T00:00:00.000Z',
          values: { content: '想法', tags: [], images: [], type: 'idea', isPinned: false },
          comments: [],
        },
      ],
    } as unknown as ContentPackage
    await importFlashes(
      em as never,
      { save } as unknown as AdminFlashService,
      current,
      payload,
      { flashes: [], comments: 0 } as unknown as ContentImportResult,
      new Map(),
    )
    expect(save).toHaveBeenCalledWith(null, expect.objectContaining({ type: 'idea' }))
  })
})
