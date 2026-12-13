/** @file site-quotes.spec.ts @description 每日一言接口契约：字段路径、文本清洗、地址边界、缓存与来源决策 */
import { EventEmitter } from 'node:events'
import type { RequestOptions } from 'node:https'
import { lookup } from 'node:dns/promises'
import { request } from 'node:https'
import { BadRequestException, ServiceUnavailableException } from '@nestjs/common'
import type { SiteSettingsService } from './site-settings.service'
import { SITE_LIMITS } from './site-navigation'
import {
  normalizeQuoteTexts,
  parseQuoteResponse,
  quoteFieldTokens,
  readQuoteField,
  sanitizeQuoteText,
} from './site-quotes'
import { fetchQuoteApi, quoteApiUrl, SiteQuotesService } from './site-quotes.service'
jest.mock('node:dns/promises', () => ({ lookup: jest.fn() }))
jest.mock('node:https', () => ({ request: jest.fn() }))
const lookupMock = jest.mocked(lookup)
const requestMock = jest.mocked(request)
type ReplyOptions = {
  statusCode?: number
  contentType?: string
  contentLength?: string
  chunks?: Buffer[]
  requestError?: Error
  responseError?: Error
}
/** 固定一次响应；参数为响应体文本 */
function reply(body: string, options: ReplyOptions = {}) {
  requestMock.mockImplementation((_options: unknown, callback: unknown) => {
    const req = new EventEmitter() as EventEmitter & { end: () => void }
    req.end = () => {
      if (options.requestError) {
        req.emit('error', options.requestError)
        return
      }
      let destroyed = false
      const res = new EventEmitter() as EventEmitter & {
        statusCode: number
        headers: object
        destroy: (error?: Error) => void
      }
      res.statusCode = options.statusCode ?? 200
      res.headers = {
        'content-type': options.contentType ?? 'application/json; charset=utf-8',
        'content-length': options.contentLength,
      }
      res.destroy = jest.fn((error?: Error) => {
        destroyed = true
        if (error) res.emit('error', error)
      })
      ;(callback as (res: unknown) => void)(res)
      if (destroyed) return
      if (options.responseError) {
        res.emit('error', options.responseError)
        return
      }
      for (const chunk of options.chunks ?? [Buffer.from(body)]) {
        res.emit('data', chunk)
        if (destroyed) return
      }
      res.emit('end')
    }
    return req as never
  })
}
/** 构造只提供 get 的站点资料桩，按需返回不同设置 */
const settingsStub = (values: Record<string, unknown>) =>
  ({ get: async () => values }) as unknown as SiteSettingsService
beforeEach(() => {
  jest.resetAllMocks()
  lookupMock.mockResolvedValue([{ address: '8.8.8.8', family: 4 }] as never)
})
afterEach(() => {
  jest.useRealTimers()
  jest.restoreAllMocks()
})

describe('一言接口地址与字段路径', () => {
  it.each([
    ['https://example.com/quote', true],
    ['http://example.com/quote?c=d', true],
    ['ftp://example.com/quote', false],
    ['https://user:secret@example.com/quote', false],
    ['https://example.com/a b', false],
    ['not a url', false],
  ])('校验接口地址 %s', (url, ok) => {
    expect(quoteApiUrl(url) === null).toBe(!ok)
  })
  it('分词支持属性、数组下标与开头下标', () => {
    expect(quoteFieldTokens('data.content')).toEqual(['data', 'content'])
    expect(quoteFieldTokens('data.list[0].text')).toEqual(['data', 'list', 0, 'text'])
    expect(quoteFieldTokens('[0].text')).toEqual([0, 'text'])
    expect(quoteFieldTokens('')).toEqual([])
  })
  it.each([
    [{ hitokoto: '一句' }, 'hitokoto', ['一句']],
    [{ data: { content: '两句' } }, 'data.content', ['两句']],
    [{ data: [{ text: 'A' }, { text: 'B' }] }, 'data[1].text', ['B']],
    [{ data: { list: ['A', 'B', 3] } }, 'data.list', ['A', 'B']],
    [{ data: { list: [{ text: 'A' }] } }, 'data.list', []],
    [['A', 'B'], '', ['A', 'B']],
    ['单句', '', ['单句']],
    [['A', 'B'], 'data.list', []],
  ])('按字段取值 %j / %s', (json, field, expected) => {
    expect(readQuoteField(json, field as string)).toEqual(expected)
  })
  it('响应不是 JSON 时返回空数组', () => {
    expect(parseQuoteResponse('<html>', 'hitokoto')).toEqual([])
  })
  it('清洗文本：合并空白、限制长度、去重', () => {
    expect(sanitizeQuoteText(' 两行\n一句 ')).toBe('两行 一句')
    expect(sanitizeQuoteText('   ')).toBeNull()
    expect(sanitizeQuoteText('字'.repeat(SITE_LIMITS.quote + 1))).toBeNull()
    expect(normalizeQuoteTexts(['A', ' A ', 'B', ''])).toEqual(['A', 'B'])
  })
})

describe('一言接口读取边界', () => {
  it('连接固定目标并绑定已验证地址，路径与查询原样保留', async () => {
    reply(JSON.stringify({ data: { content: '路漫漫其修远兮。' } }))
    await expect(fetchQuoteApi('https://example.com/api/quote?c=d', 'data.content')).resolves.toEqual([
      '路漫漫其修远兮。',
    ])
    const options = requestMock.mock.calls[0]![0] as RequestOptions
    expect(options).toMatchObject({
      hostname: 'example.com',
      port: 443,
      path: '/api/quote?c=d',
      method: 'GET',
      family: 4,
      agent: false,
    })
  })
  it('解析到内网地址时不发起请求', async () => {
    lookupMock.mockResolvedValue([{ address: '192.168.1.5', family: 4 }] as never)
    await expect(fetchQuoteApi('https://example.com/q', '')).rejects.toThrow('不安全')
    expect(requestMock).not.toHaveBeenCalled()
  })
  it('非 http(s) 地址直接按配置错误拒绝', async () => {
    await expect(fetchQuoteApi('ftp://example.com/q', '')).rejects.toBeInstanceOf(BadRequestException)
  })
  it.each([
    { name: '重定向', options: { statusCode: 302 } },
    { name: '服务端错误', options: { statusCode: 500 } },
    { name: '非 JSON 类型', options: { contentType: 'text/html' } },
    { name: '声明体积超限', options: { contentLength: String(256 * 1024 + 1) } },
    { name: '分块累计超限', options: { chunks: [Buffer.alloc(256 * 1024), Buffer.from('x')] } },
    { name: '请求中断', options: { requestError: new Error('连接中断') } },
    { name: '响应中断', options: { responseError: new Error('响应中断') } },
  ])('异常响应按失败处理：$name', async ({ options }) => {
    reply(JSON.stringify({ text: '不应采信' }), options)
    await expect(fetchQuoteApi('https://example.com/q', 'text')).rejects.toThrow()
  })
  it('接口返回里没有可用句子时得到空数组', async () => {
    reply(JSON.stringify({ data: { list: [{ text: 'A' }] } }))
    await expect(fetchQuoteApi('https://example.com/q', 'data.list')).resolves.toEqual([])
  })
})

describe('一言来源决策', () => {
  const service = (settings: Record<string, unknown>) => new SiteQuotesService(settingsStub(settings))

  it('默认只用自己添加的候选，不请求接口', async () => {
    const result = await service({ quotes: ['本地一句'], quoteSource: 'local' }).current()
    expect(result).toEqual({ text: '本地一句', source: 'local' })
    expect(requestMock).not.toHaveBeenCalled()
  })
  it('接口来源读取接口文本', async () => {
    reply(JSON.stringify({ text: '接口一句' }))
    const picker = service({
      quotes: ['本地一句'],
      quoteSource: 'api',
      quoteApiUrl: 'https://example.com/q',
      quoteApiField: 'text',
    })
    await expect(picker.current()).resolves.toEqual({ text: '接口一句', source: 'api' })
  })
  it('读取完整站点资料，公开视图清空的接口配置不影响来源判断', async () => {
    reply(JSON.stringify({ text: '接口一句' }))
    const settings = {
      get: jest.fn(async (publicView: boolean) => ({
        quotes: ['本地一句'],
        quoteSource: 'api',
        // 公开视图会清空地址与字段，这里模拟真实行为
        quoteApiUrl: publicView ? '' : 'https://example.com/q',
        quoteApiField: publicView ? '' : 'text',
      })),
    }
    const picker = new SiteQuotesService(settings as unknown as SiteSettingsService)
    await expect(picker.current()).resolves.toEqual({ text: '接口一句', source: 'api' })
    expect(settings.get).toHaveBeenCalledWith(false)
  })
  it('接口失败时退回本地候选', async () => {
    reply('{}', { statusCode: 500 })
    const picker = service({
      quotes: ['本地一句'],
      quoteSource: 'api',
      quoteApiUrl: 'https://example.com/q',
      quoteApiField: 'text',
    })
    await expect(picker.current()).resolves.toEqual({ text: '本地一句', source: 'local' })
  })
  it('混合来源在两份候选里取值，并标明来源', async () => {
    reply(JSON.stringify({ text: '接口一句' }))
    const picker = service({
      quotes: ['本地一句'],
      quoteSource: 'mixed',
      quoteApiUrl: 'https://example.com/q',
      quoteApiField: 'text',
    })
    await expect(picker.current(() => 0)).resolves.toEqual({ text: '本地一句', source: 'local' })
    await expect(picker.current(() => 0.99)).resolves.toEqual({ text: '接口一句', source: 'api' })
  })
  it('展示时每次刷新都向接口要最新结果', async () => {
    reply(JSON.stringify({ text: '接口一句' }))
    const picker = service({
      quotes: [],
      quoteSource: 'api',
      quoteApiUrl: 'https://example.com/q',
      quoteApiField: 'text',
    })
    await picker.current()
    await picker.current()
    expect(requestMock).toHaveBeenCalledTimes(2)
  })
  it('接口暂时失败时沿用最近一次成功的结果，不退回本地', async () => {
    reply(JSON.stringify({ text: '上一次' }))
    const picker = service({
      quotes: ['本地一句'],
      quoteSource: 'api',
      quoteApiUrl: 'https://example.com/q',
      quoteApiField: 'text',
    })
    await expect(picker.current()).resolves.toEqual({ text: '上一次', source: 'api' })
    reply('{}', { statusCode: 500 })
    await expect(picker.current()).resolves.toEqual({ text: '上一次', source: 'api' })
  })
  it('预览强制重新读取并限制样本条数', async () => {
    reply(JSON.stringify({ list: ['A', 'B', 'C', 'A'] }))
    const picker = service({ quotes: [] })
    await expect(picker.preview('https://example.com/q', 'list')).resolves.toEqual({
      samples: ['A', 'B', 'C'],
      total: 3,
    })
    await picker.preview('https://example.com/q', 'list')
    expect(requestMock).toHaveBeenCalledTimes(2)
  })
  it('预览没有可用句子时按配置错误提示', async () => {
    reply(JSON.stringify({ data: {} }))
    const picker = service({ quotes: [] })
    await expect(picker.preview('https://example.com/q', 'data.content')).rejects.toBeInstanceOf(BadRequestException)
  })
  it('接口不可用且没有旧缓存时按服务不可用报错', async () => {
    reply('{}', { statusCode: 500 })
    const picker = service({ quotes: [] })
    await expect(picker.preview('https://example.com/q', 'text')).rejects.toBeInstanceOf(ServiceUnavailableException)
  })
})
