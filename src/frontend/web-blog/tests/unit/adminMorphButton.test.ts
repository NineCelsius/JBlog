/**
 * @file adminMorphButton.test.ts
 * @description 后台异步动作按钮：空闲文案作为无障碍名称、处理中显示弧线与忙碌状态、成功画勾、
 *              失败画叉、禁用时不可点、状态经礼貌直播区播报
 * @author TixXin
 * @since 2026-12-11
 */
import { describe, expect, it } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import AdminMorphButton from '../../app/components/admin/AdminMorphButton.vue'

async function mountButton(props: Record<string, unknown> = {}) {
  return mountSuspended(AdminMorphButton, { props: { label: '保存并生效', ...props } })
}

describe('AdminMorphButton', () => {
  it('空闲时显示文案，无障碍名称固定为动作名', async () => {
    const wrapper = await mountButton()
    await flushPromises()
    const button = wrapper.find('button')
    expect(button.text()).toContain('保存并生效')
    expect(button.attributes('aria-label')).toBe('保存并生效')
    expect(button.attributes('type')).toBe('submit')
    expect(button.attributes('aria-busy')).toBeUndefined()
  })

  it('处理中显示弧线与进度文案，并标记忙碌', async () => {
    const wrapper = await mountButton({ state: 'loading', loadingLabel: '处理中…' })
    await flushPromises()
    const button = wrapper.find('button')
    expect(button.classes()).toContain('admin-morph--loading')
    expect(button.attributes('aria-busy')).toBe('true')
    expect(wrapper.find('.admin-morph__spinner').exists()).toBe(true)
    expect(wrapper.text()).toContain('处理中…')
    expect(wrapper.get('[role="status"]').text()).toBe('处理中…')
  })

  it('成功画勾、失败画叉，各自播报结果', async () => {
    const success = await mountButton({ state: 'success', successLabel: '已保存' })
    await flushPromises()
    expect(success.find('.admin-morph__icon').exists()).toBe(true)
    expect(success.text()).toContain('已保存')
    expect(success.get('[role="status"]').text()).toBe('已保存')

    const error = await mountButton({ state: 'error', errorLabel: '保存失败' })
    await flushPromises()
    expect(error.classes()).toContain('admin-morph--error')
    expect(error.findAll('.admin-morph__icon path').length).toBe(2)
    expect(error.get('[role="status"]').text()).toBe('保存失败')
  })

  it('禁用后不可点击，提示与快捷键作为属性保留', async () => {
    const wrapper = await mountButton({ disabled: true, title: '保存（Ctrl/⌘+S）', keyshortcuts: 'Control+S Meta+S' })
    await flushPromises()
    const button = wrapper.find('button')
    expect(button.attributes('disabled')).toBeDefined()
    expect(button.attributes('title')).toBe('保存（Ctrl/⌘+S）')
    expect(button.attributes('aria-keyshortcuts')).toBe('Control+S Meta+S')
  })
})
