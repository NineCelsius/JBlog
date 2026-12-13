/**
  @file datePicker.ts
  @description 端到端用例的日期选择辅助：通过 CommonDatePicker 面板的月份、年份下拉与日期网格选择日期，
               与用户真实操作一致，替代对原生日期输入框的 fill
  @author TixXin
  @since 2026-10-20
 */
import { expect } from '@playwright/test'
import type { Locator, Page } from '@playwright/test'

/** 打开触发按钮对应的面板，选中 YYYY-MM-DD；面板关闭后触发按钮显示所选日期 */
export async function pickDate(page: Page, trigger: Locator, iso: string) {
  const [year, month] = iso.split('-').map(Number) as [number, number]
  await trigger.click()
  const panel = page.locator('.date-picker-panel')
  await expect(panel).toBeVisible()
  // 月份是 0 起的下拉，年份是同一下拉行里的第二个 select
  const selects = panel.locator('.date-picker__select-input')
  await selects.nth(1).selectOption(String(year))
  await selects.nth(0).selectOption(String(month - 1))
  await panel.locator(`[data-iso="${iso}"]`).click()
  await expect(panel).toHaveCount(0)
}
