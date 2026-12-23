<!--
  @file UserTable.vue
  @description 用户管理的数据表：工具栏搜索、行选择与批量删除、账号信息列、分页与每页条数；
               窄屏下每行改为带字段标签的卡片，样式复用后台主题变量
-->
<template>
  <section class="admin-card admin-card--table user-table-card" :aria-label="$t('admin-system.users.tableRegion')">
    <header class="user-table__toolbar">
      <div class="user-table__heading">
        <h2>{{ $t('admin-system.users.tableTitle') }}</h2>
        <p role="status" aria-live="polite">
          {{ loading ? $t('admin-system.users.loading') : $t('admin-system.users.tableCount', { count: total }) }}
        </p>
      </div>
      <div class="user-table__tools">
        <div class="user-table__search">
          <Icon name="lucide:search" size="16" aria-hidden="true" />
          <input
            v-model="term"
            type="text"
            maxlength="64"
            :aria-label="$t('admin-system.users.searchLabel')"
            :placeholder="$t('admin-system.users.search')"
            @input="scheduleSearch"
            @keydown.enter.prevent="applySearch"
            @keydown.esc.prevent="clearSearch"
          />
          <button v-if="term" type="button" :aria-label="$t('admin-system.users.clearFilters')" @click="clearSearch">
            <Icon name="lucide:x" size="14" aria-hidden="true" />
          </button>
        </div>
        <button
          class="admin-btn admin-btn--ghost user-table__refresh"
          type="button"
          :disabled="pending || loading"
          @click="emit('refresh')"
        >
          <Icon name="lucide:refresh-cw" size="15" aria-hidden="true" />
          <span>{{ $t('admin-system.users.refresh') }}</span>
        </button>
      </div>
    </header>

    <div v-if="selectedUsers.length" class="user-table__bulk" role="status">
      <p>
        {{
          $t('admin-system.users.selectedCount', {
            count: selectedUsers.length,
          })
        }}
      </p>
      <div>
        <button
          class="admin-btn admin-btn--danger admin-btn--sm"
          type="button"
          :disabled="disabled || loading"
          @click="emit('remove-many', selectedUsers)"
        >
          <Icon name="lucide:trash-2" size="14" aria-hidden="true" />
          {{ $t('admin-system.users.deleteSelected') }}
        </button>
        <button class="admin-btn admin-btn--ghost admin-btn--sm" type="button" @click="clearSelection">
          {{ $t('admin-system.users.clearSelection') }}
        </button>
      </div>
    </div>

    <div class="user-table__scroll" tabindex="0">
      <table class="admin-table user-table">
        <thead>
          <tr>
            <th class="user-table__check" scope="col">
              <input
                ref="selectAllEl"
                type="checkbox"
                :checked="allSelected"
                :disabled="disabled || loading || !selectableUsers.length"
                :aria-label="$t('admin-system.users.selectAll')"
                @change="toggleAll"
              />
            </th>
            <th scope="col">{{ $t('admin-system.users.colUser') }}</th>
            <th scope="col">{{ $t('admin-system.users.colSessions') }}</th>
            <th scope="col">{{ $t('admin-system.users.colCreatedAt') }}</th>
            <th class="user-table__actions-head" scope="col">
              {{ $t('admin-system.users.colActions') }}
            </th>
          </tr>
        </thead>
        <tbody>
          <template v-if="loading">
            <tr v-for="row in 5" :key="`skeleton-${row}`" class="user-table__skeleton-row">
              <td colspan="5"><span class="user-table__skeleton-line" /></td>
            </tr>
          </template>
          <template v-else>
            <AdminUserTableRow
              v-for="user in users"
              :key="user.id"
              :user="user"
              :selected="isSelected(user.id)"
              :disabled="disabled || loading"
              :busy-id="busyId"
              @toggle="toggleUser"
              @edit="emit('edit', $event)"
              @remove="emit('remove', $event)"
            />
          </template>
        </tbody>
      </table>
    </div>
    <div v-if="!loading && !users.length" class="user-table__empty">
      <AdminEmptyState :title="emptyTitle" :description="emptyDescription">
        <template v-if="showCreate" #actions>
          <button class="admin-btn admin-btn--primary" type="button" @click="emit('create')">
            {{ $t('admin-system.users.create') }}
          </button>
        </template>
      </AdminEmptyState>
    </div>

    <footer class="user-table__footer">
      <p>
        {{
          loading
            ? $t('admin-system.users.loading')
            : $t('admin-system.users.range', {
                start: rangeStart,
                end: rangeEnd,
                total,
              })
        }}
      </p>
      <div class="user-table__footer-controls">
        <label class="user-table__page-size">
          <span>{{ $t('admin-system.users.rowsPerPage') }}</span>
          <select :value="pageSize" :disabled="pending || loading" @change="changePageSize">
            <option v-for="size in PAGE_SIZES" :key="size" :value="size">
              {{ size }}
            </option>
          </select>
        </label>
        <nav class="user-table__pager" :aria-label="$t('admin-system.users.pagination')">
          <button
            type="button"
            :disabled="navDisabled || page <= 1"
            :aria-label="$t('admin-system.users.firstPage')"
            @click="go(1)"
          >
            <Icon name="lucide:chevrons-left" size="15" aria-hidden="true" />
          </button>
          <button
            type="button"
            :disabled="navDisabled || page <= 1"
            :aria-label="$t('admin-system.users.previous')"
            @click="go(page - 1)"
          >
            <Icon name="lucide:chevron-left" size="15" aria-hidden="true" />
          </button>
          <button
            v-for="item in visiblePages"
            :key="item"
            type="button"
            :class="{ 'is-current': item === page }"
            :aria-current="item === page ? 'page' : undefined"
            :disabled="navDisabled"
            @click="go(item)"
          >
            {{ item }}
          </button>
          <button
            type="button"
            :disabled="navDisabled || page >= totalPages"
            :aria-label="$t('admin-system.users.next')"
            @click="go(page + 1)"
          >
            <Icon name="lucide:chevron-right" size="15" aria-hidden="true" />
          </button>
          <button
            type="button"
            :disabled="navDisabled || page >= totalPages"
            :aria-label="$t('admin-system.users.lastPage')"
            @click="go(totalPages)"
          >
            <Icon name="lucide:chevrons-right" size="15" aria-hidden="true" />
          </button>
        </nav>
      </div>
    </footer>
  </section>
</template>

<script setup lang="ts">
import { toRef } from 'vue'
import type { AdminUserSummary } from '~/features/user/types'
import { USER_TABLE_PAGE_SIZES as PAGE_SIZES, useAdminUserTable } from '~/composables/useAdminUserTable'

const props = withDefaults(
  defineProps<{
    users: AdminUserSummary[]
    page: number
    total: number
    pageSize: number
    search: string
    loading?: boolean
    pending?: boolean
    disabled?: boolean
    busyId?: string | null
    emptyTitle: string
    emptyDescription: string
    showCreate?: boolean
  }>(),
  {
    loading: false,
    pending: false,
    disabled: false,
    busyId: null,
    showCreate: false,
  },
)
const emit = defineEmits<{
  search: [value: string | undefined]
  refresh: []
  page: [page: number]
  'page-size': [size: number]
  edit: [user: AdminUserSummary]
  remove: [user: AdminUserSummary]
  'remove-many': [users: AdminUserSummary[]]
  create: []
}>()
const {
  term,
  selectedUsers,
  selectAllEl,
  allSelected,
  selectableUsers,
  totalPages,
  rangeStart,
  rangeEnd,
  visiblePages,
  scheduleSearch,
  applySearch,
  clearSearch,
  isSelected,
  toggleUser,
  toggleAll,
  clearSelection,
  go,
  changePageSize,
} = useAdminUserTable({
  users: toRef(props, 'users'),
  search: toRef(props, 'search'),
  page: toRef(props, 'page'),
  total: toRef(props, 'total'),
  pageSize: toRef(props, 'pageSize'),
  onSearch: (value) => emit('search', value),
  onPage: (page) => emit('page', page),
  onPageSize: (size) => emit('page-size', size),
})
const navDisabled = computed(() => props.disabled || props.pending || props.loading)
</script>
