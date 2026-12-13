/**
 * @file secureCrypto.ts
 * @description 非安全上下文（http + 局域网 IP）下 crypto.randomUUID 与 crypto.subtle 均不存在，
 *              这里提供带退化的替代实现：随机 id 退到 getRandomValues，去重摘要退到本地非密码学哈希。
 *              安全上下文（https / localhost / 127.0.0.1）行为与原实现完全一致。
 * @author TixXin
 * @since 2026-11-27
 */

/** 生成 RFC 4122 v4 UUID；randomUUID 仅在安全上下文可用，其余情况自行拼装 */
export function randomUuid(): string {
  const cryptoApi = globalThis.crypto
  if (typeof cryptoApi?.randomUUID === 'function') return cryptoApi.randomUUID()
  const bytes = new Uint8Array(16)
  if (typeof cryptoApi?.getRandomValues === 'function') cryptoApi.getRandomValues(bytes)
  else for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256)
  bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x40
  bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
}

/**
 * 计算本地去重键用的摘要（十六进制）。
 * 安全上下文用 SHA-256；非安全上下文的 crypto.subtle 不可用，退化为 FNV-1a 变体，
 * 该值只用作 sessionStorage 的键，不承载安全职责。
 */
export async function digestHex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input)
  const subtle = globalThis.crypto?.subtle
  if (subtle) {
    const digest = await subtle.digest('SHA-256', bytes)
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
  }
  let hi = 0x811c9dc5
  let lo = 0x01000193
  for (const byte of bytes) {
    hi = Math.imul(hi ^ byte, 0x01000193) >>> 0
    lo = Math.imul(lo ^ byte, 0x5bd1e995) >>> 0
    lo = (lo ^ (lo >>> 13)) >>> 0
  }
  return `${hi.toString(16).padStart(8, '0')}${lo.toString(16).padStart(8, '0')}`
}
