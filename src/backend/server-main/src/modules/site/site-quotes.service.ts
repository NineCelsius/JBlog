/**
 * @file site-quotes.service.ts
 * @description 每日一言的来源决策与外部接口读取。接口地址与字段都由博主填写，代码不绑定任何供应商；
 * 请求前校验解析到公网地址、只接受 JSON、限制响应体积，结果按地址与字段缓存，接口故障时回退旧缓存或本地候选。
 * @author TixXin
 * @since 2026-12-12
 */
import { BadRequestException, Injectable, ServiceUnavailableException } from '@nestjs/common'
import { lookup } from 'node:dns/promises'
import { request } from 'node:https'
import { msg } from '../../common/i18n'
import { publicAddress } from '../../common/utils/public-address'
import { QUOTE_API_TEXT_LIMIT } from './site-navigation'
import { normalizeQuoteTexts, parseQuoteResponse, QUOTE_API_SAMPLE_LIMIT } from './site-quotes'
import { SiteSettingsService } from './site-settings.service'

/** 接口响应上限：一言类接口只返回短文本，过大的响应不读取 */
const MAX_BYTES = 256 * 1024
const TIMEOUT_MS = 6000
/** 成功结果缓存；同一页面刷新与访客请求不再逐次打第三方 */
const CACHE_TTL = 5 * 60 * 1000
/** 失败后仍可用的旧缓存时长 */
const STALE_TTL = 30 * 60 * 1000
/** 单次缓存最多保留的句子数 */
const CACHE_QUOTES = 20

/** 只接受不带凭据的 http(s) 地址；其余在请求前直接拒绝 */
export function quoteApiUrl(url: string) {
  try {
    const parsed = new URL(url)
    if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password || /[\s\\]/.test(url))
      return null
    return parsed
  } catch {
    return null
  }
}

/** 解析目标主机并确认全是公网地址，避免接口地址指向本机或内网 */
async function resolveHost(host: string) {
  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    const addresses = await Promise.race([
      lookup(host, { all: true }),
      new Promise<never>((_resolve, reject) => {
        timer = setTimeout(() => reject(new Error('一言接口解析超时')), 3000)
      }),
    ])
    if (!addresses.length || addresses.some((item) => !publicAddress(item.address)))
      throw new Error('一言接口地址不安全')
    return addresses.find((item) => item.family === 4) ?? addresses[0]!
  } finally {
    if (timer) clearTimeout(timer)
  }
}

/** 请求外部接口并返回原始文本；状态码、内容类型或体积不符合预期时抛错 */
function requestText(target: URL, chosen: { address: string; family: number }) {
  return new Promise<string>((resolveText, reject) => {
    const req = request(
      {
        hostname: target.hostname,
        servername: target.hostname,
        port: target.port || 443,
        path: `${target.pathname}${target.search}`,
        method: 'GET',
        family: chosen.family,
        lookup: (_host, _options, callback) => callback(null, chosen.address, chosen.family),
        agent: false,
        headers: { Accept: 'application/json', 'User-Agent': 'TixXinBlog-Quotes/1.0' },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      },
      (response) => {
        const type = String(response.headers['content-type'] ?? '')
        if (
          response.statusCode !== 200 ||
          !/(?:application\/(?:[a-z0-9.+-]*\+)?json|text\/json)/i.test(type) ||
          Number(response.headers['content-length'] ?? 0) > MAX_BYTES
        ) {
          response.destroy()
          reject(new Error('一言接口响应不合法'))
          return
        }
        const chunks: Buffer[] = []
        let size = 0
        response.on('data', (chunk: Buffer) => {
          size += chunk.length
          if (size > MAX_BYTES) {
            response.destroy()
            reject(new Error('一言接口响应过大'))
            return
          }
          chunks.push(chunk)
        })
        response.on('error', reject)
        response.on('end', () => resolveText(Buffer.concat(chunks).toString('utf8')))
      },
    )
    req.on('error', reject)
    req.end()
  })
}

/** 读取外部接口：先校验地址再连，连接绑定已验证的地址，避免二次解析绕回内网 */
export async function fetchQuoteApi(url: string, field: string): Promise<string[]> {
  const target = quoteApiUrl(url)
  if (!target) throw new BadRequestException(msg('site.quoteApiUrlInvalid'))
  const chosen = await resolveHost(target.hostname)
  const body = await requestText(target, chosen)
  return normalizeQuoteTexts(parseQuoteResponse(body, field), QUOTE_API_TEXT_LIMIT)
}

/** 从候选里随机取一条，返回文本与来源 */
function pickQuote(quotes: readonly string[], random = Math.random) {
  if (!quotes.length) return ''
  return quotes[Math.floor(random() * quotes.length)] ?? ''
}

@Injectable()
export class SiteQuotesService {
  /** 地址与字段相同的结果共用一条缓存；失败时保留旧值一段时间 */
  private readonly cache = new Map<string, { at: number; quotes: string[] }>()
  private readonly pending = new Map<string, Promise<string[]>>()

  constructor(private readonly settings: SiteSettingsService) {}

  private key(url: string, field: string) {
    return `${url}|${field}`
  }

  /** 管理端预览：强制重新读取，返回清洗后的样本；没有可用句子时按配置错误返回 */
  async preview(url: string, field: string) {
    const quotes = await this.load(url, field, true)
    if (!quotes.length) throw new BadRequestException(msg('site.quoteApiNoText'))
    return { samples: quotes.slice(0, QUOTE_API_SAMPLE_LIMIT), total: quotes.length }
  }

  /**
   * 读取接口结果。force 为真时不读新鲜缓存（页面刷新要能换一条），
   * 只在请求失败时回退尚未过期的旧结果，接口抖动不会让页面空掉。
   */
  async load(url: string, field: string, force = false) {
    const key = this.key(url, field)
    const cached = this.cache.get(key)
    if (!force && cached && Date.now() - cached.at < CACHE_TTL) return cached.quotes
    const running = this.pending.get(key)
    if (running && !force) return running
    const task = (async () => {
      try {
        const quotes = (await fetchQuoteApi(url, field)).slice(0, CACHE_QUOTES)
        this.cache.set(key, { at: Date.now(), quotes })
        return quotes
      } catch (error) {
        if (cached && Date.now() - cached.at < STALE_TTL) return cached.quotes
        throw error instanceof BadRequestException ? error : new ServiceUnavailableException(msg('site.quoteApiFailed'))
      }
    })()
    this.pending.set(key, task)
    try {
      return await task
    } finally {
      this.pending.delete(key)
    }
  }

  /** 站点展示用：按来源决定候选池，接口不可用时退回自己添加的句子 */
  async current(random = Math.random) {
    // 这里要读完整资料：公开视图会清空接口地址与字段，只有后台视图才有真实配置
    const settings = await this.settings.get(false)
    const local = (Array.isArray(settings.quotes) ? settings.quotes : []).filter(Boolean)
    const source = settings.quoteSource ?? 'local'
    const url = (settings.quoteApiUrl ?? '').trim()
    if (source === 'local' || !url) return { text: pickQuote(local, random), source: 'local' as const }
    // 展示时每次都向接口要最新结果，刷新才能换一条；接口失败才用旧结果兜底
    const remote = await this.load(url, settings.quoteApiField ?? '', true).catch((): string[] => [])
    if (source === 'api') {
      const text = pickQuote(remote, random)
      return text ? { text, source: 'api' as const } : { text: pickQuote(local, random), source: 'local' as const }
    }
    const pool = [...local, ...remote]
    const index = pool.length ? Math.floor(random() * pool.length) : -1
    const text = index >= 0 ? (pool[index] ?? '') : ''
    return { text, source: index >= local.length ? ('api' as const) : ('local' as const) }
  }
}
