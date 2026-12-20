<!-- @file users.vue @description 用户管理：搜索分页、创建、改名、重置密码与删除可登录后台的管理员账号 -->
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
          v-if="formOpen"
          :user="editing ?? null"
          :saving="saving"
          :error="error"
          @submit="save"
          @cancel="closeForm"
        />
        <div class="admin-card admin-toolbar admin-users__filters">
          <label>
            {{ $t('admin-system.users.search') }}
            <input
              :value="query.q ?? ''"
              :aria-label="$t('admin-system.users.searchLabel')"
              maxlength="64"
              @change="
                filter({
                  q: ($event.target as HTMLInputElement).value.trim() || undefined,
                })
              "
            />
          </label>
          <button type="button" :disabled="!query.q" @click="filter({ q: undefined })">
            {{ $t('admin-system.users.clearFilters') }}
          </button>
        </div>
        <AdminListSkeleton
          v-if="pending && !error"
          :label="$t('admin-system.users.loading')"
          :rows="data ? 0 : 3"
          variant="cards"
        />
        <CommonRequestFeedback v-if="error" :compact="!!data" :pending="pending" :title="error" @retry="load" />
        <p v-if="notice" role="status">{{ notice }}</p>
        <AdminEmptyState
          v-if="!pending && !error && data?.total === 0"
          :title="query.q ? $t('admin-system.users.emptySearch') : $t('admin-system.users.empty')"
          :description="$t('admin-system.users.emptyHint')"
        >
          <template v-if="!query.q" #actions>
            <button class="admin-btn admin-btn--primary" type="button" @click="startCreate">
              {{ $t('admin-system.users.create') }}
            </button>
          </template>
        </AdminEmptyState>
        <ul class="admin-collection-list">
          <AdminCollectionItem
            v-for="user in data?.items ?? []"
            :key="user.id"
            :title="user.username"
            :meta="meta(user)"
            :description="$t('admin-system.users.role')"
          >
            <p class="admin-users__flags">
              <span v-if="user.isSelf" class="admin-users__badge admin-users__badge--self">
                {{ $t('admin-system.users.self') }}
              </span>
              <span
                class="admin-users__badge"
                :class="{
                  'admin-users__badge--active': user.activeSessions > 0,
                }"
              >
                {{
                  user.activeSessions
                    ? $t('admin-system.users.sessions', {
                        count: user.activeSessions,
                      })
                    : $t('admin-system.users.noSessions')
                }}
              </span>
            </p>
            <template #actions>
              <div class="admin-collection-actions">
                <button type="button" :disabled="saving || busy === user.id" @click="startEdit(user)">
                  {{ $t('admin-system.users.edit') }}
                </button>
                <NuxtLink v-if="user.isSelf" to="/admin/account">
                  {{ $t('admin-system.users.accountSecurity') }}
                </NuxtLink>
                <button
                  class="admin-btn admin-btn--danger"
                  type="button"
                  :disabled="saving || busy === user.id || user.isSelf"
                  :title="user.isSelf ? $t('admin-system.users.deleteSelfHint') : undefined"
                  @click="removeUser(user)"
                >
                  {{ $t('admin-system.users.delete') }}
                </button>
              </div>
            </template>
          </AdminCollectionItem>
        </ul>
        <AdminCollectionPagination
          v-if="data"
          :page="query.page"
          :total="data.total"
          :disabled="pending"
          :label="$t('admin-system.users.pagination')"
          :prev-label="$t('admin-system.users.previous')"
          :next-label="$t('admin-system.users.next')"
          :summary="
            $t('admin-system.users.pageSummary', {
              page: query.page,
              pages: Math.max(1, Math.ceil(data.total / data.pageSize)),
              total: data.total,
            })
          "
          @go="filter({ page: $event })"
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
import { formatCalendarDate } from '~/composables/useRelativeDate'

definePageMeta({ layout: 'admin' })
const { t } = useI18n()
useSeoMeta({
  title: () => t('admin-system.users.title'),
  robots: 'noindex, nofollow',
})
const timeZone = useSiteTimeZone()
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
  clearError,
  isLoggedIn,
  restoringPending,
} = useAdminUsers()

// undefined 表示表单关闭；null 表示新建；对象表示编辑该用户
const editing = ref<AdminUserSummary | null | undefined>(undefined)
const formOpen = computed(() => editing.value !== undefined)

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
function meta(user: AdminUserSummary) {
  return t('admin-system.users.meta', {
    created: formatCalendarDate(user.createdAt, t, timeZone.value),
    lastLogin: user.lastLoginAt
      ? formatCalendarDate(user.lastLoginAt, t, timeZone.value)
      : t('admin-system.users.never'),
  })
}
</script>

<style scoped lang="scss">
.admin-users {
  display: grid;
  min-width: 0;
  gap: 1rem;
  overflow-wrap: anywhere;
}
.admin-users__filters {
  align-items: flex-end;
  padding: 0.75rem;
}
.admin-users__filters label {
  display: grid;
  gap: 0.3rem;
  min-width: 0;
}
.admin-users__flags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-block: 0.5rem;
}
.admin-users__badge {
  padding: 0.1rem 0.45rem;
  border: 1px solid var(--admin-card-border);
  border-radius: 999px;
  color: var(--text-muted);
  font-size: 0.75rem;
}
.admin-users__badge--self {
  color: var(--accent);
  border-color: currentcolor;
}
.admin-users__badge--active {
  color: var(--accent);
}
.admin-users p[role='status'] {
  color: var(--text-muted);
  margin-block: 0.5rem;
}
@media (max-width: 600px) {
  .admin-users__filters > label,
  .admin-users__filters > button {
    flex: 1 1 100%;
  }
  .admin-users__filters input,
  .admin-users__filters button {
    width: 100%;
  }
}
</style>
