/**
 * @file publishedAt.ts
 * @description 动态自定义发布时间与后台 datetime-local 输入框的换算：库内保存 UTC 的 ISO 字符串，
 *   输入框按浏览者本机时区编辑；空串表示不指定，发布时由服务端取当前时间。
 */
const pad = (value: number) => String(value).padStart(2, '0')

/** ISO 字符串 → 本机时区的 datetime-local 值（YYYY-MM-DDTHH:mm）；空串或非法值返回空串 */
export function toLocalDateTimeInput(iso: string): string {
  const at = iso ? new Date(iso) : null
  if (!at || Number.isNaN(at.getTime())) return ''
  return `${at.getFullYear()}-${pad(at.getMonth() + 1)}-${pad(at.getDate())}T${pad(at.getHours())}:${pad(at.getMinutes())}`
}

/** datetime-local 值（按本机时区理解）→ UTC 的 ISO 字符串；空串表示不指定 */
export function fromLocalDateTimeInput(value: string): string {
  if (!value) return ''
  const at = new Date(value)
  return Number.isNaN(at.getTime()) ? '' : at.toISOString()
}
