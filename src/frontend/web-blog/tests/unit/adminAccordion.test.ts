/**
 * @file adminAccordion.test.ts
 * @description 后台折叠面板：默认收起、点击展开写入本地记忆、刷新后沿用上次状态、无记忆键时不落盘
 * @author TixXin
 * @since 2026-12-11
 */
import { beforeEach, describe, expect, it } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import AdminAccordionItem from '../../app/components/admin/AdminAccordionItem.vue'

const STORAGE_PREFIX = 'admin-accordion:'

async function mountItem(props: Record<string, unknown>) {
  return mountSuspended(AdminAccordionItem, {
    props,
    slots: { default: '<p class="accordion-body">内容</p>' },
  })
}

function expanded(wrapper: Awaited<ReturnType<typeof mountItem>>) {
  return wrapper.find('.admin-accordion__trigger').attributes('aria-expanded')
}

beforeEach(() => {
  localStorage.clear()
})

describe('AdminAccordionItem', () => {
  it('默认收起，点击后展开并记住状态', async () => {
    const wrapper = await mountItem({ title: '站点和博主资料', storageKey: 'site-profile' })
    await flushPromises()
    expect(expanded(wrapper)).toBe('false')
    expect(wrapper.find('.accordion-body').exists()).toBe(true)
    await wrapper.find('.admin-accordion__trigger').trigger('click')
    await flushPromises()
    expect(expanded(wrapper)).toBe('true')
    expect(localStorage.getItem(`${STORAGE_PREFIX}site-profile`)).toBe('open')
    await wrapper.find('.admin-accordion__trigger').trigger('click')
    await flushPromises()
    expect(localStorage.getItem(`${STORAGE_PREFIX}site-profile`)).toBe('closed')
  })

  it('刷新后沿用上次展开状态', async () => {
    localStorage.setItem(`${STORAGE_PREFIX}site-seo`, 'open')
    const wrapper = await mountItem({ title: '公告与默认 SEO', storageKey: 'site-seo' })
    await flushPromises()
    expect(expanded(wrapper)).toBe('true')
  })

  it('记录为收起时仍收起，不受默认展开影响', async () => {
    localStorage.setItem(`${STORAGE_PREFIX}site-seo`, 'closed')
    const wrapper = await mountItem({ title: '公告与默认 SEO', storageKey: 'site-seo', defaultOpen: true })
    await flushPromises()
    expect(expanded(wrapper)).toBe('false')
  })

  it('没有记忆键的分组不读写本地存储', async () => {
    const wrapper = await mountItem({ title: '未记忆分组' })
    await flushPromises()
    expect(expanded(wrapper)).toBe('false')
    await wrapper.find('.admin-accordion__trigger').trigger('click')
    await flushPromises()
    expect(expanded(wrapper)).toBe('true')
    expect(localStorage.length).toBe(0)
  })
})
