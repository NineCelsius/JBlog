/** @file adminUserTable.test.ts @description 用户数据表的选择、批量删除、搜索与分页事件 */
import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import UserTable from '../../app/components/admin/UserTable.vue'
import type { AdminUserSummary } from '../../app/features/user/types'

const users: AdminUserSummary[] = [
  {
    id: '1',
    username: 'owner',
    createdAt: '2026-12-01T08:00:00.000Z',
    lastLoginAt: '2026-12-22T08:00:00.000Z',
    activeSessions: 2,
    isSelf: true,
  },
  {
    id: '2',
    username: 'alice',
    createdAt: '2026-12-02T08:00:00.000Z',
    activeSessions: 0,
    isSelf: false,
  },
  {
    id: '3',
    username: 'bob',
    createdAt: '2026-12-03T08:00:00.000Z',
    activeSessions: 1,
    isSelf: false,
  },
]

const baseProps = {
  users,
  page: 1,
  total: 30,
  pageSize: 12,
  search: '',
  emptyTitle: '还没有可管理的用户',
  emptyDescription: '新建一个用户后，它就能使用登录名和密码进入管理后台。',
}

describe('AdminUserTable', () => {
  it('当前账号不可选，批量删除只提交其他账号', async () => {
    const wrapper = await mountSuspended(UserTable, { props: baseProps })
    expect(wrapper.text()).toContain('账号列表')
    expect(wrapper.text()).toContain('共 30 个账号')
    const rowChecks = wrapper.findAll("tbody input[type='checkbox']")
    expect(rowChecks).toHaveLength(3)
    expect((rowChecks[0].element as HTMLInputElement).disabled).toBe(true)

    await wrapper.find("thead input[type='checkbox']").setValue(true)
    expect(wrapper.text()).toContain('已选择 2 个用户')
    await wrapper.find('.user-table__bulk .admin-btn--danger').trigger('click')

    const emitted = wrapper.emitted('remove-many')
    expect(emitted).toBeTruthy()
    expect((emitted?.[0]?.[0] as AdminUserSummary[]).map((user) => user.username)).toEqual(['alice', 'bob'])
  })

  it('回车提交搜索，清除按钮发出空搜索', async () => {
    const wrapper = await mountSuspended(UserTable, { props: baseProps })
    const input = wrapper.find('.user-table__search input')
    await input.setValue(' alice ')
    await input.trigger('keydown.enter')
    expect(wrapper.emitted('search')?.[0]).toEqual(['alice'])

    await wrapper.setProps({ search: 'alice' })
    await wrapper.find('.user-table__search button').trigger('click')
    expect(wrapper.emitted('search')?.at(-1)).toEqual([undefined])
  })

  it('页码与每页条数发出对应查询', async () => {
    const wrapper = await mountSuspended(UserTable, { props: baseProps })
    const pageTwo = wrapper.findAll('.user-table__pager button').find((button) => button.text() === '2')
    await pageTwo?.trigger('click')
    expect(wrapper.emitted('page')?.[0]).toEqual([2])

    await wrapper.find('.user-table__page-size select').setValue('24')
    expect(wrapper.emitted('page-size')?.[0]).toEqual([24])
  })
})
