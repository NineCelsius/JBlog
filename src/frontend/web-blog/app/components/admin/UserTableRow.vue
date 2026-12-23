<!--
  @file UserTableRow.vue
  @description 用户数据表的一行：选择框、账号身份、会话、创建与最近登录时间，以及编辑/删除操作
-->
<template>
  <tr :class="{ 'is-selected': selected, 'is-self': user.isSelf }">
    <td class="user-table__check" :data-label="$t('admin-system.users.select')">
      <input
        type="checkbox"
        :checked="selected"
        :disabled="disabled || user.isSelf"
        :aria-label="$t('admin-system.users.selectUser', { name: user.username })"
        @change="emit('toggle', user, $event)"
      />
    </td>
    <td :data-label="$t('admin-system.users.colUser')">
      <div class="user-table__identity">
        <span class="user-table__avatar" aria-hidden="true">{{ user.username.charAt(0).toUpperCase() }}</span>
        <span class="user-table__name">
          <strong>{{ user.username }}</strong>
          <small>@{{ user.username }}</small>
          <small class="user-table__last">{{ lastLoginText }}</small>
        </span>
        <span v-if="user.isSelf" class="admin-badge is-info">
          {{ $t('admin-system.users.self') }}
        </span>
      </div>
    </td>
    <td :data-label="$t('admin-system.users.colSessions')">
      <span class="admin-badge" :class="{ 'is-success': user.activeSessions > 0 }">
        {{
          user.activeSessions
            ? $t('admin-system.users.sessions', {
                count: user.activeSessions,
              })
            : $t('admin-system.users.noSessions')
        }}
      </span>
    </td>
    <td :data-label="$t('admin-system.users.colCreatedAt')">
      <time :datetime="user.createdAt">{{ formatDate(user.createdAt) }}</time>
    </td>
    <td :data-label="$t('admin-system.users.colActions')">
      <div class="user-table__actions">
        <button
          class="admin-btn admin-btn--sm admin-btn--ghost"
          type="button"
          :disabled="disabled"
          @click="emit('edit', user)"
        >
          {{ $t('admin-system.users.editShort') }}
        </button>
        <NuxtLink
          v-if="user.isSelf"
          class="admin-btn admin-btn--sm admin-btn--ghost"
          to="/admin/account"
          :title="$t('admin-system.users.accountSecurity')"
        >
          {{ $t('admin-system.users.securityShort') }}
        </NuxtLink>
        <button
          v-else
          class="admin-btn admin-btn--sm admin-btn--danger"
          type="button"
          :disabled="disabled || busyId === user.id"
          @click="emit('remove', user)"
        >
          {{ busyId === user.id ? $t('admin-system.users.deleting') : $t('admin-system.users.delete') }}
        </button>
      </div>
    </td>
  </tr>
</template>

<script setup lang="ts">
import type { AdminUserSummary } from '~/features/user/types'
import { formatCalendarDate } from '~/composables/useRelativeDate'

const props = defineProps<{
  user: AdminUserSummary
  selected: boolean
  disabled: boolean
  busyId: string | null
}>()
const emit = defineEmits<{
  toggle: [user: AdminUserSummary, event: Event]
  edit: [user: AdminUserSummary]
  remove: [user: AdminUserSummary]
}>()
const { t } = useI18n()
const timeZone = useSiteTimeZone()
const formatDate = (value: string) => formatCalendarDate(value, t, timeZone.value)
const lastLoginText = computed(() =>
  props.user.lastLoginAt
    ? t('admin-system.users.lastLoginAt', {
        date: formatDate(props.user.lastLoginAt),
      })
    : t('admin-system.users.never'),
)
</script>
