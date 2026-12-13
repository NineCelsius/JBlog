/**
 * @file compress-dynamic-response.ts
 * @description 动态响应按 Accept-Encoding 压缩。nitro 的 compressPublicAssets 只在构建期压缩
 *              public 下的静态文件，SSR 出的 HTML、RSS、sitemap 与同源网关转发的 JSON 一直以明文返回；
 *              首页 HTML 123KB 压缩后约 16KB。已带 Content-Encoding 的响应（静态资源）直接跳过。
 */
import { brotliCompressSync, gzipSync, constants as zlibConstants } from 'node:zlib'
import type { H3Event } from 'h3'
import { appendResponseHeader, getRequestHeader, getResponseHeader, setResponseHeader } from 'h3'

/** 小于该字节数压缩收益不抵开销，直接原样返回 */
const MIN_BYTES = 1024

/**
 * 同源网关（server/api/v1/[...path].ts）转发的响应是 Web Response，压缩它需要整块读入内存。
 * 超过该上限的 JSON 原样透传，避免大响应在手机容器里占满内存。
 */
const MAX_IN_MEMORY_BYTES = 512 * 1024

/** 只有文本类响应值得压缩；图片、字体等已是压缩格式 */
const COMPRESSIBLE_MIME_TYPES = new Set([
  'text/html',
  'text/css',
  'text/plain',
  'text/xml',
  'text/javascript',
  'application/xml',
  'application/atom+xml',
  'application/rss+xml',
  'application/json',
  'application/javascript',
  'image/svg+xml',
])

/** 按 q 值解析 Accept-Encoding，`*` 视为通配 */
function acceptsEncoding(header: string, token: string): boolean {
  let wildcard = false
  for (const segment of header.split(',')) {
    const [rawName, ...params] = segment.trim().toLowerCase().split(';')
    const name = rawName?.trim()
    if (!name) continue
    const qParam = params.find((param) => param.trim().startsWith('q='))
    const q = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1
    // q=0 表示明确拒绝，NaN 视为无效声明按默认接受
    if (!Number.isNaN(q) && q <= 0) continue
    if (name === token) return true
    if (name === '*') wildcard = true
  }
  return wildcard
}

/** 从 content-type 取主类型，非压缩友好类型返回 undefined */
function compressibleMime(contentType: string | null | undefined): string | undefined {
  const mime = (contentType ?? '').split(';')[0]?.trim().toLowerCase() ?? ''
  return COMPRESSIBLE_MIME_TYPES.has(mime) ? mime : undefined
}

/** 按协商出的编码压缩，压缩后不更小则返回 undefined（保留原文） */
function compress(source: Buffer, acceptEncoding: string): { data: Buffer; encoding: string } | undefined {
  const useBrotli = acceptsEncoding(acceptEncoding, 'br')
  const useGzip = !useBrotli && acceptsEncoding(acceptEncoding, 'gzip')
  if (!useBrotli && !useGzip) return undefined
  try {
    const data = useBrotli
      ? brotliCompressSync(source, {
          params: {
            [zlibConstants.BROTLI_PARAM_QUALITY]: 5,
            [zlibConstants.BROTLI_PARAM_SIZE_HINT]: source.byteLength,
          },
        })
      : gzipSync(source, { level: 6 })
    if (data.byteLength >= source.byteLength) return undefined
    return { data, encoding: useBrotli ? 'br' : 'gzip' }
  } catch {
    return undefined
  }
}

/**
 * 网关转发的 Web Response：必须换成一个新的 Response 而不是只换 body，
 * 否则 sendWebResponse 不再把上游响应头（content-type、cache-control 等）复制到最终响应。
 * 返回 undefined 表示不压缩，原样透传。
 */
async function compressWebResponse(upstream: Response, acceptEncoding: string): Promise<Response | undefined> {
  if (!compressibleMime(upstream.headers.get('content-type'))) return undefined
  if (upstream.body === null) return undefined
  const declaredLength = Number(upstream.headers.get('content-length') ?? 0)
  // 长度未知或超出缓冲上限时不做整块读入，直接透传
  if (!declaredLength || declaredLength < MIN_BYTES || declaredLength > MAX_IN_MEMORY_BYTES) return undefined
  const source = Buffer.from(await upstream.arrayBuffer())
  const result = compress(source, acceptEncoding)
  if (!result) return undefined
  const headers = new Headers(upstream.headers)
  headers.set('content-encoding', result.encoding)
  headers.set('content-length', String(result.data.byteLength))
  headers.append('vary', 'Accept-Encoding')
  return new Response(result.data, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers,
  })
}

/** SSR 返回的字符串或 Buffer，直接替换 body 并补响应头 */
function compressEventBody(event: H3Event, body: unknown, acceptEncoding: string): Buffer | undefined {
  if (!compressibleMime(getResponseHeader(event, 'content-type'))) return undefined
  const source = typeof body === 'string' ? Buffer.from(body, 'utf8') : Buffer.isBuffer(body) ? body : undefined
  if (!source || source.byteLength < MIN_BYTES) return undefined
  const result = compress(source, acceptEncoding)
  if (!result) return undefined
  setResponseHeader(event, 'content-encoding', result.encoding)
  // 同一个地址按 Accept-Encoding 返回不同字节，缓存必须按该头分桶
  appendResponseHeader(event, 'vary', 'Accept-Encoding')
  setResponseHeader(event, 'content-length', String(result.data.byteLength))
  return result.data
}

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('beforeResponse', async (event, response) => {
    if (event.method !== 'GET' && event.method !== 'HEAD') return
    // 已经有编码（静态资源的 br / gzip）或已写入响应体的不再处理
    if (getResponseHeader(event, 'content-encoding')) return
    const acceptEncoding = getRequestHeader(event, 'accept-encoding') ?? ''
    if (!acceptEncoding) return

    if (typeof Response !== 'undefined' && response.body instanceof Response) {
      const replacement = await compressWebResponse(response.body, acceptEncoding)
      if (replacement) response.body = replacement
      return
    }

    const compressed = compressEventBody(event, response.body, acceptEncoding)
    if (compressed) response.body = compressed
  })
})
