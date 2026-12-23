/** @file useAdminUserTable.ts @description 用户数据表的交互状态：搜索输入与防抖、当前页选择、批量选择、分页窗口和每页条数 */
import type { Ref } from 'vue'
import type { AdminUserSummary } from '~/features/user/types'

export const USER_TABLE_PAGE_SIZES = [12, 24, 48] as const

interface UserTableOptions {
  users: Ref<AdminUserSummary[]>
  search: Ref<string>
  page: Ref<number>
  total: Ref<number>
  pageSize: Ref<number>
  onSearch: (value: string | undefined) => void
  onPage: (page: number) => void
  onPageSize: (size: number) => void
}

function useUserSelection(users: Ref<AdminUserSummary[]>) {
  const selectedIds = ref<string[]>([])
  const selectAllEl = ref<HTMLInputElement | null>(null)
  const selectableUsers = computed(() => users.value.filter((user) => !user.isSelf))
  const selectedUsers = computed(() => users.value.filter((user) => selectedIds.value.includes(user.id)))
  const allSelected = computed(
    () =>
      selectableUsers.value.length > 0 && selectableUsers.value.every((user) => selectedIds.value.includes(user.id)),
  )
  watch(users, (rows) => {
    const ids = new Set(rows.filter((user) => !user.isSelf).map((user) => user.id))
    selectedIds.value = selectedIds.value.filter((id) => ids.has(id))
  })
  watchEffect(() => {
    if (selectAllEl.value) selectAllEl.value.indeterminate = selectedIds.value.length > 0 && !allSelected.value
  })
  function isSelected(id: string) {
    return selectedIds.value.includes(id)
  }
  function toggleUser(user: AdminUserSummary, event: Event) {
    const checked = (event.target as HTMLInputElement).checked
    selectedIds.value = checked
      ? Array.from(new Set([...selectedIds.value, user.id]))
      : selectedIds.value.filter((id) => id !== user.id)
  }
  function toggleAll(event: Event) {
    const checked = (event.target as HTMLInputElement).checked
    selectedIds.value = checked ? selectableUsers.value.map((user) => user.id) : []
  }
  function clearSelection() {
    selectedIds.value = []
  }
  return {
    selectAllEl,
    selectedUsers,
    allSelected,
    selectableUsers,
    isSelected,
    toggleUser,
    toggleAll,
    clearSelection,
  }
}

function useUserSearch(search: Ref<string>, onSearch: (value: string | undefined) => void) {
  const term = ref(search.value)
  let timer: ReturnType<typeof setTimeout> | undefined
  watch(search, (value) => {
    if (value !== term.value.trim()) term.value = value
  })
  onBeforeUnmount(() => clearTimeout(timer))
  function scheduleSearch() {
    clearTimeout(timer)
    timer = setTimeout(applySearch, 280)
  }
  function applySearch() {
    clearTimeout(timer)
    timer = undefined
    const value = term.value.trim()
    term.value = value
    if (value !== search.value) onSearch(value || undefined)
  }
  function clearSearch() {
    clearTimeout(timer)
    timer = undefined
    term.value = ''
    if (search.value) onSearch(undefined)
  }
  return { term, scheduleSearch, applySearch, clearSearch }
}

function useUserPagination(options: {
  page: Ref<number>
  total: Ref<number>
  pageSize: Ref<number>
  onPage: (page: number) => void
  onPageSize: (size: number) => void
}) {
  const { page, total, pageSize, onPage, onPageSize } = options
  const totalPages = computed(() => Math.max(1, Math.ceil(total.value / pageSize.value)))
  const rangeStart = computed(() => (total.value ? (page.value - 1) * pageSize.value + 1 : 0))
  const rangeEnd = computed(() => Math.min(page.value * pageSize.value, total.value))
  const visiblePages = computed(() => {
    const count = Math.min(5, totalPages.value)
    const start = Math.max(1, Math.min(page.value - 2, totalPages.value - count + 1))
    return Array.from({ length: count }, (_, index) => start + index)
  })
  function go(target: number) {
    const next = Math.min(Math.max(1, target), totalPages.value)
    if (next !== page.value) onPage(next)
  }
  function changePageSize(event: Event) {
    const value = Number((event.target as HTMLSelectElement).value)
    if (USER_TABLE_PAGE_SIZES.includes(value as (typeof USER_TABLE_PAGE_SIZES)[number]) && value !== pageSize.value)
      onPageSize(value)
  }
  return {
    totalPages,
    rangeStart,
    rangeEnd,
    visiblePages,
    go,
    changePageSize,
  }
}

export function useAdminUserTable(options: UserTableOptions) {
  return {
    ...useUserSelection(options.users),
    ...useUserSearch(options.search, options.onSearch),
    ...useUserPagination({
      page: options.page,
      total: options.total,
      pageSize: options.pageSize,
      onPage: options.onPage,
      onPageSize: options.onPageSize,
    }),
  }
}
