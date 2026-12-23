/** @file adminAnimatedModal.test.ts @description 用户管理动画弹窗的标题、初始焦点、关闭与 Esc 行为 */
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import UserForm from '../../app/components/admin/UserForm.vue'

const wrappers: { unmount(): void }[] = []
afterEach(() => wrappers.splice(0).forEach((wrapper) => wrapper.unmount()))

async function mountForm() {
  const wrapper = await mountSuspended(UserForm, {
    attachTo: document.body,
    props: { open: true, user: null, saving: false, error: '' },
  })
  wrappers.push(wrapper)
  await nextTick()
  await nextTick()
  return wrapper
}

describe('用户管理动画弹窗', () => {
  it('显示标题与说明，打开后聚焦登录名', async () => {
    await mountForm()
    const dialog = document.querySelector<HTMLElement>('[role="dialog"]')!
    expect(dialog).toBeTruthy()
    expect(dialog.getAttribute('aria-modal')).toBe('true')
    expect(document.getElementById(dialog.getAttribute('aria-labelledby')!)).toBeTruthy()
    expect(dialog.textContent).toContain('新建用户')
    expect(dialog.textContent).toContain('创建后该账号可立即登录后台。')
    expect(document.activeElement?.id).toBe('user-form-username')
  })

  it('关闭按钮与 Esc 都通知父级取消', async () => {
    const wrapper = await mountForm()
    document.querySelector<HTMLButtonElement>('.animated-modal__close')!.click()
    await nextTick()
    expect(wrapper.emitted('cancel')).toHaveLength(1)

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await nextTick()
    expect(wrapper.emitted('cancel')).toHaveLength(2)
  })
})
