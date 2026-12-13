/**
 * @file site-quote-settings.ts
 * @description 每日一言的来源、接口字段与候选：缺省值、来源校验、字段路径校验与读取补齐。
 * 这些是站点资料 JSON 的后加键，旧记录与旧内容包可能缺失，读取时按这里的缺省补齐（等同于此前只用候选）。
 */
import { msg, siteDefaultLocale, type ApiLocale, type LocalizedMessage } from '../../common/i18n'
import { SITE_LIMITS, SiteExtrasError, isHttpUrl } from './site-navigation'

/** 一言来源：只用候选、只用接口或两者混合；旧记录按 local 读取 */
export const QUOTE_SOURCES = ['local', 'api', 'mixed'] as const
export type QuoteSource = (typeof QUOTE_SOURCES)[number]
/** 接口返回单条文本上限：只在页面展示，不写入候选列表 */
export const QUOTE_API_TEXT_LIMIT = 200
/** 接口字段路径允许的字符：属性名与数组下标 */
export const QUOTE_FIELD_PATTERN = /^[A-Za-z0-9_$[\]\-.]*$/

export interface QuoteSettingsValues {
  quotes: string[]
  quoteSource: QuoteSource
  quoteApiUrl: string
  quoteApiField: string
}

/** 缺省候选是公共领域的古语或谚语，不含博主身份；保存前按部署的站点默认语言取值 */
export function defaultQuoteSettings(locale: ApiLocale = siteDefaultLocale()): QuoteSettingsValues {
  const quotes =
    locale === 'en'
      ? [
          'A journey of a thousand miles begins with a single step.',
          'Stay curious, keep exploring.',
          'The best time to plant a tree was twenty years ago. The second best time is now.',
          'Well begun is half done.',
          'Little by little, one travels far.',
        ]
      : [
          '路漫漫其修远兮，吾将上下而求索。',
          '保持热爱，奔赴山海。',
          '种一棵树最好的时间是十年前，其次是现在。',
          '心之所向，素履以往。',
          '不积跬步，无以至千里。',
        ]
  return { quotes, quoteSource: 'local', quoteApiUrl: '', quoteApiField: '' }
}

const fail = (message: LocalizedMessage): never => {
  throw new SiteExtrasError(message)
}
const trimmedText = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

/** 每日一言：去掉首尾空白后非空、限长、不重复 */
export function normalizeQuotes(value: unknown): string[] {
  if (!Array.isArray(value)) return fail(msg('site.quotesFormatInvalid'))
  const quotes = (value as unknown[]).map(trimmedText)
  if (quotes.length > SITE_LIMITS.quotes) fail(msg('site.quotesTooMany', { max: SITE_LIMITS.quotes }))
  if (quotes.some((quote) => !quote || quote.length > SITE_LIMITS.quote))
    fail(msg('site.quoteLength', { max: SITE_LIMITS.quote }))
  if (new Set(quotes).size !== quotes.length) fail(msg('site.quotesDuplicate'))
  return quotes
}

/** 一言来源与接口配置：来源限定三种，地址只接受 http(s)，字段路径只允许属性名与数组下标 */
export function normalizeQuoteApi(
  input: { quoteSource?: unknown; quoteApiUrl?: unknown; quoteApiField?: unknown },
  result: Partial<QuoteSettingsValues>,
) {
  const source = input.quoteSource
  if (source !== undefined) {
    if (!(QUOTE_SOURCES as readonly string[]).includes(String(source))) fail(msg('site.quoteSourceInvalid'))
    result.quoteSource = source as QuoteSource
  }
  if (input.quoteApiUrl !== undefined) {
    const url = trimmedText(input.quoteApiUrl)
    if (url.length > SITE_LIMITS.quoteApiUrl || (url && !isHttpUrl(url))) fail(msg('site.quoteApiUrlInvalid'))
    result.quoteApiUrl = url
  }
  if (input.quoteApiField !== undefined) {
    const field = trimmedText(input.quoteApiField)
    if (field.length > SITE_LIMITS.quoteApiField || !QUOTE_FIELD_PATTERN.test(field))
      fail(msg('site.quoteApiFieldInvalid'))
    result.quoteApiField = field
  }
}

/** 读取时补齐缺失字段；来源无法识别（旧值或空串）时按只用候选处理 */
export function withQuoteDefaults(values: Partial<QuoteSettingsValues>): QuoteSettingsValues {
  const defaults = defaultQuoteSettings()
  return {
    quotes: values.quotes ?? defaults.quotes,
    quoteSource: (QUOTE_SOURCES as readonly string[]).includes(String(values.quoteSource))
      ? (values.quoteSource as QuoteSource)
      : defaults.quoteSource,
    quoteApiUrl: values.quoteApiUrl ?? '',
    quoteApiField: values.quoteApiField ?? '',
  }
}
