/**
 * @file adminAccordion.ts
 * @description 端到端用例的折叠面板辅助：站点设置的分组默认收起并记住上次状态，
 *              需要填写字段的用例先把收起的分组展开，与管理员的实际操作一致
 * @author TixXin
 * @since 2026-12-11
 */
import { expect } from '@playwright/test'
import type { Page } from '@playwright/test'

/** 展开站点设置里所有收起的分组（含嵌套的预览分组），已展开的保持不动 */
export async function expandAdminSections(page: Page) {
  await expect(page.locator('.admin-accordion__trigger').first()).toBeAttached()
  const collapsed = page.locator('.admin-accordion__trigger[aria-expanded="false"]:visible')
  for (let step = 0; step < 40 && (await collapsed.count()); step += 1) await collapsed.first().click()
  await expect(collapsed).toHaveCount(0)
}
