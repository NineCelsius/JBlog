/** @file momentPublishedAt.test.ts @description 动态自定义发布时间与 datetime-local 输入框的换算：空值表示不指定、非法输入回退为空串、往返后不丢时区信息 */
// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { fromLocalDateTimeInput, toLocalDateTimeInput } from '../../app/features/moment/publishedAt'

const pad = (value: number) => String(value).padStart(2, '0')
const localInput = (at: Date) =>
  `${at.getFullYear()}-${pad(at.getMonth() + 1)}-${pad(at.getDate())}T${pad(at.getHours())}:${pad(at.getMinutes())}`

describe('朋友圈发布时间换算', () => {
  it('ISO 字符串按浏览者本机时区呈现为 datetime-local 值', () => {
    const iso = '2026-04-04T10:30:00.000Z'
    expect(toLocalDateTimeInput(iso)).toBe(localInput(new Date(iso)))
  })

  it('空字符串与非法值都呈现为空，表示不指定发布时间', () => {
    for (const value of ['', '昨天', '2026-13-04T10:30:00Z']) expect(toLocalDateTimeInput(value)).toBe('')
  })

  it('datetime-local 值按本机时区解析为 UTC 的 ISO 字符串', () => {
    const iso = fromLocalDateTimeInput('2026-04-04T18:30')
    expect(iso).toBe(new Date('2026-04-04T18:30').toISOString())
    expect(iso.endsWith('Z')).toBe(true)
  })

  it('空值表示不指定，非法输入回退为空串而不是抛出', () => {
    expect(fromLocalDateTimeInput('')).toBe('')
    expect(fromLocalDateTimeInput('不是时间')).toBe('')
  })

  it('纯日期值按 ECMAScript 规则解析为当日 UTC 零点', () => {
    expect(fromLocalDateTimeInput('2026-04-04')).toBe(new Date('2026-04-04').toISOString())
  })

  it('往返换算保持同一时刻，且秒级以下按分钟截断', () => {
    for (const iso of ['2026-04-04T10:30:00.000Z', '2026-01-01T00:00:00.000Z', '2026-12-31T23:59:00.000Z']) {
      const back = fromLocalDateTimeInput(toLocalDateTimeInput(iso))
      expect(back).toBe(new Date(toLocalDateTimeInput(iso)).toISOString())
    }
    const rounded = fromLocalDateTimeInput(toLocalDateTimeInput('2026-04-04T10:30:45.000Z'))
    expect(rounded).toBe(new Date(localInput(new Date('2026-04-04T10:30:45.000Z'))).toISOString())
  })
})
