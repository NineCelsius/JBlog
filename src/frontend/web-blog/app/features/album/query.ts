/** @file query.ts @description 相册 URL 状态规范化，页码与关键字超界时回落到第一页 */
import type { AlbumQuery } from './types'

export function albumQuery(query: Record<string, unknown>): AlbumQuery {
  const page = Number(query.page)
  return {
    q: typeof query.q === 'string' ? query.q.slice(0, 200).trim() || undefined : undefined,
    page: Number.isInteger(page) && page >= 1 && page <= 10000 ? page : 1,
    pageSize: 12,
  }
}

/** 相册编号只接受正整数，其余取值视为未选择 */
export function albumId(value: unknown): number | null {
  if (typeof value === 'number') return Number.isSafeInteger(value) && value > 0 ? value : null
  return typeof value === 'string' && /^[1-9]\d*$/.test(value) && Number.isSafeInteger(Number(value))
    ? Number(value)
    : null
}
