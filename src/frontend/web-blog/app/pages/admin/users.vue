<!-- @file users.vue @description 用户管理：数据表搜索分页、批量删除、创建、改名与重置密码可登录后台的管理员账号 -->
<template>
  <section class="admin-users">
    <AdminPageHeader :title="$t('admin-system.users.title')" :intro="$t('admin-system.users.intro')">
      <template #actions>
        <button class="admin-btn admin-btn--primary" type="button" @click="startCreate">
          {{ $t('admin-system.users.create') }}
        </button>
        <NuxtLink class="admin-btn admin-btn--ghost" to="/admin/account">
          {{ $t('admin-system.users.accountSecurity') }}
        </NuxtLink>
      </template>
    </AdminPageHeader>
    <ClientOnly>
      <template v-if="isLoggedIn">
        <AdminUserForm
          :open="formOpen"
          :user="editing ?? null"
          :saving="saving"
          :error="error"
          @submit="save"
          @cancel="closeForm"
        />
        <CommonRequestFeedback v-if="error" :compact="!!data" :pending="pending" :title="error" @retry="load" />
        <p v-if="notice" role="status">{{ notice }}</p>
        <AdminUserTable
          :users="users"
          :page="query.page"
          :total="data?.total ?? 0"
          :page-size="query.pageSize"
          :search="query.q ?? ''"
          :loading="pending"
          :pending="pending"
          :disabled="saving"
          :busy-id="busy"
          :empty-title="emptyTitle"
          :empty-description="$t('admin-system.users.emptyHint')"
          :show-create="!query.q"
          @search="filter({ q: $event })"
          @refresh="load"
          @page="filter({ page: $event })"
          @page-size="filter({ pageSize: $event })"
          @edit="startEdit"
          @remove="removeUser"
          @remove-many="removeUsers"
          @create="startCreate"
        />
      </template>
      <p v-else-if="!restoringPending">
        {{ $t('admin-system.users.loginRequired') }}
      </p>
    </ClientOnly>
  </section>
</template>

<script setup lang="ts">
import type { AdminUserSummary } from '~/features/user/types'

definePageMeta({ layout: 'admin' })
const { t } = useI18n()
useSeoMeta({
  title: () => t('admin-system.users.title'),
  robots: 'noindex, nofollow',
})
const {
  data,
  pending,
  error,
  notice,
  saving,
  busy,
  query,
  filter,
  load,
  create,
  update,
  remove,
  removeMany,
  clearError,
  isLoggedIn,
  restoringPending,
} = useAdminUsers()

const users = computed(() => data.value?.items ?? [])
// undefined 表示表单关闭；null 表示新建；对象表示编辑该用户
const editing = ref<AdminUserSummary | null | undefined>(undefined)
const formOpen = computed(() => editing.value !== undefined)
const emptyTitle = computed(() =>
  query.value.q ? t('admin-system.users.emptySearch') : t('admin-system.users.empty'),
)

function startCreate() {
  clearError()
  editing.value = null
}
function startEdit(user: AdminUserSummary) {
  clearError()
  editing.value = user
}
function closeForm() {
  editing.value = undefined
}
async function save(value: { username: string; password?: string }) {
  const target = editing.value
  const ok = target
    ? await update(target.id, value)
    : await create({ username: value.username, password: value.password! })
  if (ok) closeForm()
}
async function removeUser(user: AdminUserSummary) {
  if (!window.confirm(t('admin-system.users.deleteConfirm', { name: user.username }))) return
  await remove(user)
}
async function removeUsers(users: AdminUserSummary[]) {
  if (!window.confirm(t('admin-system.users.deleteSelectedConfirm', { count: users.length }))) return
  await removeMany(users)
}
</script>

<style scoped lang="scss">
.admin-users {
  display: grid;
  min-width: 0;
  gap: 1rem;
  overflow-wrap: anywhere;
}
.admin-users p[role='status'] {
  color: var(--text-muted);
  margin-block: 0.5rem;
}
</style>
