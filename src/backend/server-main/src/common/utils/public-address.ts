/**
 * @file public-address.ts
 * @description 判断 DNS 解析结果是否为可访问的公网地址；固定供应商代理在建立连接前用它拒绝内网、保留与转换段，
 *              避免域名被解析到本机或内网后泄露服务器可达的内部服务。
 * @author TixXin
 * @since 2026-12-12
 */
import { isIP } from 'node:net'

/** 不可访问的 IPv4 段：0/8、10/8、100.64/10、127/8、169.254/16、172.16/12、192.0.0/24、192.0.2/24、192.88.99/24、
 *  192.168/16、198.18/15、198.51.100/24、203.0.113/24、224/3（组播与保留） */
const BLOCKED_V4: readonly [number, number][] = [
  [0x00000000, 8],
  [0x0a000000, 8],
  [0x64400000, 10],
  [0x7f000000, 8],
  [0xa9fe0000, 16],
  [0xac100000, 12],
  [0xc0000000, 24],
  [0xc0000200, 24],
  [0xc0586300, 24],
  [0xc0a80000, 16],
  [0xc6120000, 15],
  [0xc6336400, 24],
  [0xcb007100, 24],
  [0xe0000000, 3],
]

const maskOf = (bits: number) => (bits === 0 ? 0 : (0xffffffff << (32 - bits)) >>> 0)
const toV4 = (parts: readonly number[]) =>
  (((parts[0] ?? 0) << 24) | ((parts[1] ?? 0) << 16) | ((parts[2] ?? 0) << 8) | (parts[3] ?? 0)) >>> 0

function publicV4(address: string) {
  const parts = address.split('.').map(Number)
  if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) return false
  const value = toV4(parts)
  return !BLOCKED_V4.some(([base, bits]) => ((value & maskOf(bits)) >>> 0) === base)
}

/** 仅接受全球单播 IPv6，拒绝映射 IPv4、链路本地、ULA、组播及文档/转换保留段 */
function publicV6(address: string) {
  if (isIP(address) !== 6) return false
  const value = new URL(`https://[${address}]`).hostname.slice(1, -1)
  const [first, second] = value.split(':').map((part) => Number.parseInt(part || '0', 16))
  if (first === undefined || second === undefined) return false
  if (first < 0x2000 || first > 0x3fff) return false
  if (first === 0x2001 && (second <= 0x1ff || second === 0xdb8)) return false
  return first !== 0x2002 && first !== 0x3fff
}

export function publicAddress(address: string) {
  return isIP(address) === 4 ? publicV4(address) : publicV6(address)
}
