/**
 * @file datePicker.test.ts
 * @description 通用日期选择器：日期纯函数（解析、月历网格、跨月移动）与组件交互（打开聚焦、键盘移动、
 *              年月视图跳转、范围限制、Esc 关闭）
 * @author TixXin
 * @since 2026-10-20
 */
import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import DatePicker from '../../app/components/common/DatePicker.vue'
import {
  addDays,
  addMonths,
  monthGrid,
  parseIsoDate,
  parseTypedDate,
  toIsoDate,
  todayDate,
  weekdayColumn,
} from '../../app/utils/calendarGrid'

describe('calendarGrid', () => {
  it('解析 YYYY-MM-DD，拒绝格式错误与不存在的日期', () => {
    expect(parseIsoDate('2026-10-20')).toEqual({ year: 2026, month: 9, day: 20 })
    for (const value of ['', '2026/10/20', '2026-02-30', '2026-13-01', '20261020'])
      expect(parseIsoDate(value)).toBeNull()
    expect(toIsoDate({ year: 987, month: 0, day: 5 })).toBe('0987-01-05')
  })

  it('手动输入接受常见分隔符与紧凑写法', () => {
    for (const value of ['2019-03-15', '2019/3/15', '2019.03.15', ' 2019 3 15 ', '20190315'])
      expect(parseTypedDate(value)).toEqual({ year: 2019, month: 2, day: 15 })
    for (const value of ['', '2019-3', '19-03-15', '2019-02-30', '2019/13/01']) expect(parseTypedDate(value)).toBeNull()
  })

  it('月历固定 42 格，按周起始日对齐，并标出本月以外的日期', () => {
    // 2026-10-01 是周四
    const monday = monthGrid(2026, 9, 1)
    expect(monday).toHaveLength(42)
    expect(monday[0]!.iso).toBe('2026-09-28')
    expect(monday[3]).toMatchObject({ iso: '2026-10-01', inMonth: true })
    expect(monday[0]!.inMonth).toBe(false)
    const sunday = monthGrid(2026, 9, 0)
    expect(sunday[0]!.iso).toBe('2026-09-27')
    expect(sunday[4]!.iso).toBe('2026-10-01')
  })

  it('按天、按月移动可跨月跨年，月末日期按目标月份截断', () => {
    expect(toIsoDate(addDays({ year: 2026, month: 11, day: 31 }, 1))).toBe('2027-01-01')
    expect(toIsoDate(addMonths({ year: 2026, month: 2, day: 31 }, -1))).toBe('2026-02-28')
    expect(toIsoDate(addMonths({ year: 2024, month: 1, day: 29 }, 12))).toBe('2025-02-28')
    expect(weekdayColumn({ year: 2026, month: 9, day: 20 }, 1)).toBe(1)
    expect(weekdayColumn({ year: 2026, month: 9, day: 20 }, 0)).toBe(2)
  })
})

const mounted: { unmount: () => void }[] = []
afterEach(() => {
  for (const item of mounted.splice(0)) item.unmount()
})

async function mountPicker(props: Record<string, unknown>) {
  const host = document.body.appendChild(document.createElement('div'))
  // 面板挂到 body 以免被滚动容器裁掉；单测里把 teleport 就地渲染，便于用 wrapper 查询
  const wrapper = await mountSuspended(DatePicker, {
    props,
    attachTo: host,
    global: { stubs: { teleport: true } },
  })
  mounted.push({
    unmount: () => {
      wrapper.unmount()
      host.remove()
    },
  })
  return wrapper
}

describe('CommonDatePicker', () => {
  it('日历按钮打开后聚焦选中日期，方向键与 PageUp 移动光标，点击选中并关闭', async () => {
    const wrapper = await mountPicker({ modelValue: '2026-10-20', id: 'launch' })
    expect((wrapper.find('#launch').element as HTMLInputElement).value).toBe('2026年10月20日')
    await wrapper.find('.date-picker__toggle').trigger('click')
    await flushPromises()
    expect(document.activeElement?.getAttribute('data-iso')).toBe('2026-10-20')
    const key = async (key: string, shiftKey = false) => {
      await wrapper.find('[data-iso]:focus').trigger('keydown', { key, shiftKey })
      await flushPromises()
    }
    await key('ArrowLeft')
    await key('ArrowUp')
    expect(document.activeElement?.getAttribute('data-iso')).toBe('2026-10-12')
    await key('PageUp')
    expect(document.activeElement?.getAttribute('data-iso')).toBe('2026-09-12')
    await key('Home')
    expect(document.activeElement?.getAttribute('data-iso')).toBe('2026-09-07')
    await wrapper.find('[data-iso="2026-09-07"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([['2026-09-07']])
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false)
  })

  it('月份与年份用下拉选择，切换后回到对应月份', async () => {
    const wrapper = await mountPicker({ modelValue: '2026-10-20' })
    await wrapper.find('.date-picker__toggle').trigger('click')
    await flushPromises()
    const selects = wrapper.findAll('.date-picker__select-input')
    // 第一个是月份（0 起），第二个是年份
    expect((selects[0]!.element as HTMLSelectElement).value).toBe('9')
    expect((selects[1]!.element as HTMLSelectElement).value).toBe('2026')
    await selects[1]!.setValue('2019')
    await selects[0]!.setValue('2')
    await flushPromises()
    expect(wrapper.find('.date-picker-panel__days').attributes('aria-label')).toBe('2019年3月')
    expect(wrapper.find('[data-iso="2019-03-15"]').exists()).toBe(true)
  })

  it('月份名跟随界面语言：中文为「1月」，英文为「Jan」', async () => {
    const wrapper = await mountPicker({ modelValue: '2026-10-20' })
    await wrapper.find('.date-picker__toggle').trigger('click')
    await flushPromises()
    const options = wrapper.findAll('.date-picker__select-input')[0]!.findAll('option')
    expect(options[0]!.text()).toBe('1月')
    expect(options[11]!.text()).toBe('12月')
  })

  it('面板按视口定位：默认贴输入框左侧，靠右或窄屏时不超出视口', async () => {
    const width = vi.spyOn(window, 'innerWidth', 'get')
    const wrapper = await mountPicker({ modelValue: '2026-10-20' })
    const trigger = wrapper.find('.date-picker__toggle')
    const open = async (left: number, triggerWidth: number, viewport: number) => {
      width.mockReturnValue(viewport)
      vi.spyOn(wrapper.find('.date-picker').element, 'getBoundingClientRect').mockReturnValue({
        left,
        right: left + triggerWidth,
        width: triggerWidth,
        top: 100,
        bottom: 144,
        height: 44,
        x: left,
        y: 100,
        toJSON: () => ({}),
      })
      await trigger.trigger('click')
      await flushPromises()
      // 上一次关闭的面板可能仍在离场过渡中，取最新打开的那个
      const style = (wrapper.findAll('.date-picker__popover').at(-1)!.element as HTMLElement).style.left
      await trigger.trigger('click')
      await flushPromises()
      return style
    }
    // 空间充足：与输入框左缘对齐
    expect(await open(100, 400, 1440)).toBe('100px')
    // 靠右：输入框 1200–1400px，面板宽 296px，右移到 1136px 才不越过视口右侧 8px 安全线
    expect(await open(1200, 200, 1440)).toBe('1136px')
    // 320 宽窄屏、输入框 100–300px：面板最多放到 312px，贴左边缘 16px
    expect(await open(100, 200, 320)).toBe('16px')
    width.mockRestore()
  })

  it('超出范围的日期与「今天」不可选；Esc 关闭并把焦点还给输入框', async () => {
    const wrapper = await mountPicker({ modelValue: '2020-01-10', min: '2020-01-05', max: '2020-01-20' })
    await wrapper.find('.date-picker__toggle').trigger('click')
    await flushPromises()
    expect(wrapper.find('[data-iso="2020-01-04"]').attributes('disabled')).toBeDefined()
    expect(wrapper.find('[data-iso="2020-01-21"]').attributes('disabled')).toBeDefined()
    expect(wrapper.find('[data-iso="2020-01-05"]').attributes('disabled')).toBeUndefined()
    expect(wrapper.find('.date-picker__today').attributes('disabled')).toBeDefined()
    await wrapper.find('[role="dialog"]').trigger('keydown', { key: 'Escape' })
    await flushPromises()
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false)
    expect(document.activeElement?.classList.contains('date-picker__input')).toBe(true)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('clearable 时可清空并同时发出 change', async () => {
    const wrapper = await mountPicker({ modelValue: '2026-10-20', clearable: true })
    await wrapper.find('.date-picker__toggle').trigger('click')
    await flushPromises()
    await wrapper.find('.date-picker__clear').trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([['']])
    expect(wrapper.emitted('change')).toEqual([['']])
  })

  it('点输入框打开面板且焦点留在输入框，输入合法日期时面板跟随，↓ 把焦点交给面板', async () => {
    const wrapper = await mountPicker({ modelValue: '2026-10-20' })
    const input = wrapper.find('.date-picker__input')
    await input.trigger('focus')
    await input.trigger('click')
    await flushPromises()
    expect((input.element as HTMLInputElement).value).toBe('2026-10-20')
    expect(wrapper.find('[role="dialog"]').exists()).toBe(true)
    await input.setValue('2019/3/15')
    await flushPromises()
    await input.trigger('keydown', { key: 'ArrowDown' })
    await flushPromises()
    expect(document.activeElement?.getAttribute('data-iso')).toBe('2019-03-15')
  })

  it('指针按在字段框内才打开；<label> 把标签文字、留白的点击转发给输入框时不打开', async () => {
    const wrapper = await mountPicker({ modelValue: '2026-10-20' })
    const field = wrapper.find('.date-picker__field')
    const input = wrapper.find('.date-picker__input')
    // 标签转发：只有 click（detail 为 1），字段上没有 pointerdown
    await input.trigger('focus')
    await input.trigger('click', { detail: 1 })
    await flushPromises()
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false)
    // 框内按下即打开
    await field.trigger('pointerdown')
    await flushPromises()
    expect(wrapper.find('[role="dialog"]').exists()).toBe(true)
    expect(document.activeElement).not.toBe(field.element)
    // 日历按钮自己切换，不会先被字段按下打开
    await field.trigger('pointerdown', { button: 0 })
    await wrapper.find('.date-picker__toggle').trigger('click')
    await flushPromises()
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false)
  })

  it('手动输入：回车或失焦确认并写入 ISO 日期；回车不提交外层表单', async () => {
    const wrapper = await mountPicker({ modelValue: '2026-10-20' })
    const input = wrapper.find('.date-picker__input')
    await input.trigger('focus')
    await input.setValue('20190315')
    const enter = new KeyboardEvent('keydown', { key: 'Enter', cancelable: true })
    input.element.dispatchEvent(enter)
    expect(enter.defaultPrevented).toBe(true)
    expect(wrapper.emitted('update:modelValue')).toEqual([['2019-03-15']])
    await input.setValue('2020.1.2')
    await input.trigger('blur')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['2020-01-02'])
    expect(wrapper.emitted('change')).toHaveLength(2)
  })

  it('不存在或超出范围的输入恢复原值并标为无效；可清空时清空输入即清除', async () => {
    const wrapper = await mountPicker({ modelValue: '2020-01-10', max: '2020-01-20', clearable: true })
    const input = wrapper.find('.date-picker__input')
    for (const value of ['2020-02-30', '2020-01-25', 'abc']) {
      await input.trigger('focus')
      await input.setValue(value)
      await input.trigger('blur')
      expect(input.attributes('aria-invalid')).toBe('true')
      expect((input.element as HTMLInputElement).value).toBe('2020年1月10日')
    }
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    await input.trigger('focus')
    await input.setValue('')
    await input.trigger('blur')
    expect(wrapper.emitted('update:modelValue')).toEqual([['']])
    expect(input.attributes('aria-invalid')).toBeUndefined()
  })

  it('面板点选后焦点回到输入框仍显示新日期，失焦不会把旧值回写', async () => {
    const wrapper = await mountPicker({ modelValue: '', clearable: true })
    const input = wrapper.find('.date-picker__input')
    await wrapper.find('.date-picker__toggle').trigger('click')
    await flushPromises()
    await wrapper.find('.date-picker__today').trigger('click')
    await flushPromises()
    const iso = toIsoDate(todayDate())
    expect(wrapper.emitted('update:modelValue')).toEqual([[iso]])
    // 父级的回写还没进 props，焦点已回到输入框：草稿应保持刚选的日期而不是退回旧值
    expect((input.element as HTMLInputElement).value).toBe(iso)
    await wrapper.setProps({ modelValue: iso })
    await input.trigger('blur')
    expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
    expect(wrapper.emitted('change')).toHaveLength(1)
    expect((input.element as HTMLInputElement).value).not.toBe('')
  })

  it('选日期+时间：v-model 为本地 datetime 字符串，选完日期不关闭面板，确认后关闭', async () => {
    const wrapper = await mountPicker({ modelValue: '2026-10-20T09:30', withTime: true })
    const input = wrapper.find('.date-picker__input')
    expect((input.element as HTMLInputElement).readOnly).toBe(true)
    expect((input.element as HTMLInputElement).value).toBe('2026年10月20日 09:30')
    await wrapper.find('.date-picker__toggle').trigger('click')
    await flushPromises()
    expect(wrapper.find('.date-picker-panel__time').exists()).toBe(true)
    await wrapper.find('[data-iso="2026-10-22"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['2026-10-22T09:30'])
    expect(wrapper.find('[role="dialog"]').exists()).toBe(true)
    await wrapper.find('.date-picker__confirm').trigger('click')
    await flushPromises()
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false)
  })
})
