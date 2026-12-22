/** @file moment-field-suggestions.service.spec.ts @description 动态字段候选：按内容流过滤、空值清理与结果映射 */
import type { EntityManager } from '@mikro-orm/postgresql'
import { MomentFieldSuggestionsService } from './moment-field-suggestions.service'

function createService(rows: { value: string }[][]) {
  const execute = jest.fn()
  rows.forEach((result) => execute.mockResolvedValueOnce(result))
  const em = { getConnection: jest.fn().mockReturnValue({ execute }) }
  return {
    service: new MomentFieldSuggestionsService(em as unknown as EntityManager),
    execute,
  }
}

describe('动态字段候选', () => {
  it('按朋友圈聚合话题、地点、设备与心情并保留排序', async () => {
    const { service, execute } = createService([
      [{ value: '旅行' }, { value: '摄影' }],
      [{ value: '苏州' }],
      [{ value: 'iPhone' }],
      [{ value: '😊 平静' }],
    ])

    await expect(service.list('moment')).resolves.toEqual({
      topics: ['旅行', '摄影'],
      locations: ['苏州'],
      devices: ['iPhone'],
      moods: ['😊 平静'],
    })
    expect(execute).toHaveBeenCalledTimes(4)
    execute.mock.calls.forEach(([, params]) => expect(params).toEqual(['moment']))
    expect(execute.mock.calls[0]![0]).toContain("status <> 'draft'")
    expect(execute.mock.calls[0]![0]).toContain('jsonb_array_elements_text')
  })

  it('忆梦使用独立内容流，并清理空候选', async () => {
    const { service, execute } = createService([
      [],
      [{ value: '杭州' }],
      [],
      [{ value: '雨后' }],
    ])

    await expect(service.list('dream')).resolves.toEqual({
      topics: [],
      locations: ['杭州'],
      devices: [],
      moods: ['雨后'],
    })
    execute.mock.calls.forEach(([, params]) => expect(params).toEqual(['dream']))
  })
})
