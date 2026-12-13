/**
 * @file site-quotes.ts
 * @description 每日一言的来源与外部接口契约：来源枚举、接口字段路径解析、文本清洗与预览 DTO。
 * 接口地址与 JSON 字段都由博主填写，代码不绑定任何具体供应商；字段路径只做只读取值，不猜测结构。
 * @author TixXin
 * @since 2026-12-12
 */
import { Transform } from 'class-transformer'
import { IsString, MaxLength, MinLength, ValidateIf } from 'class-validator'
import { QUOTE_API_TEXT_LIMIT, SITE_LIMITS } from './site-navigation'

/** 一次预览返回的样本条数 */
export const QUOTE_API_SAMPLE_LIMIT = 5
const trim = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value)

/** 清洗接口文本：换行与控制字符压成单空格，去掉首尾空白；空白或超长视为不可用 */
export function sanitizeQuoteText(input: unknown, max: number = SITE_LIMITS.quote) {
  if (typeof input !== 'string') return null
  const text = Array.from(input)
    .map((char) => {
      const code = char.codePointAt(0) ?? 0
      return code < 0x20 || code === 0x7f ? ' ' : char
    })
    .join('')
    .replace(/\s+/g, ' ')
    .trim()
  if (!text || text.length > max) return null
  return text
}

/** 路径分词：`a.b[0].c` → ['a', 'b', 0, 'c']；纯下标 `[0].text` 也支持 */
export function quoteFieldTokens(field: string) {
  const tokens: (string | number)[] = []
  const pattern = /([^.[\]]+)|\[(\d+)\]/g
  let match: RegExpExecArray | null
  while ((match = pattern.exec(field))) tokens.push(match[1] !== undefined ? match[1] : Number(match[2]))
  return tokens
}

function resolvePath(json: unknown, tokens: readonly (string | number)[]) {
  let node: unknown = json
  for (const token of tokens) {
    if (node === null || typeof node !== 'object') return undefined
    node = (node as Record<string | number, unknown>)[token]
  }
  return node
}

/** 只接受字符串与字符串数组；对象不猜字段，避免把接口元信息当句子展示 */
function collectTexts(node: unknown, out: string[]): void {
  if (typeof node === 'string') out.push(node)
  else if (Array.isArray(node)) for (const item of node) if (typeof item === 'string') out.push(item)
}

/** 按字段路径取出一组候选文本；路径为空时直接取整个响应（字符串或字符串数组） */
export function readQuoteField(json: unknown, field: string) {
  const texts: string[] = []
  if (field) collectTexts(resolvePath(json, quoteFieldTokens(field)), texts)
  else collectTexts(json, texts)
  return texts
}

/** 解析接口响应体：JSON 不合法或没有可用文本时返回空数组 */
export function parseQuoteResponse(body: string, field: string) {
  try {
    return readQuoteField(JSON.parse(body), field)
  } catch {
    return []
  }
}

/** 清洗、去重并限制条数，保持接口返回顺序 */
export function normalizeQuoteTexts(texts: readonly string[], max = QUOTE_API_TEXT_LIMIT) {
  const quotes: string[] = []
  const seen = new Set<string>()
  for (const raw of texts) {
    const text = sanitizeQuoteText(raw, max)
    if (!text || seen.has(text)) continue
    seen.add(text)
    quotes.push(text)
  }
  return quotes
}

export class PreviewQuoteApiDto {
  @Transform(trim) @IsString() @MinLength(1) @MaxLength(SITE_LIMITS.quoteApiUrl) url!: string
  @ValidateIf((_object, value) => value !== undefined)
  @Transform(trim)
  @IsString()
  @MaxLength(SITE_LIMITS.quoteApiField)
  field?: string
}
