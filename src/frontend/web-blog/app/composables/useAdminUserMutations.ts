/** @file useAdminUserMutations.ts @description 用户管理写操作：创建、改名/重置密码、单个删除与批量删除，共享错误、提示和刷新入口 */
import type { Ref } from 'vue'
import type { AdminUserSummary, CreateAdminUserInput, UpdateAdminUserInput } from '~/features/user/types'

export interface AdminUserMutationState {
  error: Ref<string>
  notice: Ref<string>
  load: () => Promise<void>
}

interface MutationContext {
  api: ReturnType<typeof useAdminApi>
  t: ReturnType<typeof currentTranslate>
  state: AdminUserMutationState
  saving: Ref<boolean>
  busy: Ref<string | null>
}

function useUserWrites(ctx: MutationContext) {
  const { api, t, state, saving } = ctx
  async function mutate(request: () => Promise<unknown>, noticeKey: 'created' | 'updated') {
    saving.value = true
    state.error.value = ''
    state.notice.value = ''
    try {
      await request()
      state.notice.value = t(`admin-system.users.${noticeKey}`)
      await state.load()
      return true
    } catch (cause) {
      state.error.value = cause instanceof Error ? cause.message : t('admin-system.users.saveFailed')
      return false
    } finally {
      saving.value = false
    }
  }
  function create(input: CreateAdminUserInput) {
    return mutate(() => api<AdminUserSummary>('/admin/users', { method: 'POST', body: input }), 'created')
  }
  function update(id: string, input: UpdateAdminUserInput) {
    return mutate(
      () =>
        api<AdminUserSummary>(`/admin/users/${encodeURIComponent(id)}`, {
          method: 'PATCH',
          body: input,
        }),
      'updated',
    )
  }
  return { create, update }
}

function createUserRemover(ctx: MutationContext) {
  const { api, t, state, saving, busy } = ctx
  return async function remove(user: AdminUserSummary) {
    if (busy.value || saving.value) return false
    busy.value = user.id
    state.error.value = ''
    state.notice.value = ''
    try {
      await api<{ id: string; deleted: number }>(`/admin/users/${encodeURIComponent(user.id)}`, { method: 'DELETE' })
      state.notice.value = t('admin-system.users.deleted')
      await state.load()
      return true
    } catch (cause) {
      state.error.value = cause instanceof Error ? cause.message : t('admin-system.users.deleteFailed')
      return false
    } finally {
      busy.value = null
    }
  }
}

function createUserBulkRemover(ctx: MutationContext) {
  const { api, t, state, saving, busy } = ctx
  return async function removeMany(users: AdminUserSummary[]) {
    if (busy.value || saving.value) return false
    const targets = users.filter((user) => !user.isSelf)
    if (!targets.length) return false
    busy.value = 'bulk'
    state.error.value = ''
    state.notice.value = ''
    let deleted = 0
    let failure = ''
    try {
      for (const user of targets) {
        await api<{ id: string; deleted: number }>(`/admin/users/${encodeURIComponent(user.id)}`, { method: 'DELETE' })
        deleted += 1
      }
    } catch (cause) {
      failure = cause instanceof Error ? cause.message : t('admin-system.users.deleteFailed')
    }
    if (deleted) {
      await state.load()
      state.notice.value = t('admin-system.users.deletedMany', {
        count: deleted,
      })
    }
    if (failure) state.error.value = failure
    busy.value = null
    return !failure
  }
}

export function useAdminUserMutations(state: AdminUserMutationState) {
  const saving = ref(false)
  const busy = ref<string | null>(null)
  const ctx: MutationContext = {
    api: useAdminApi(),
    t: currentTranslate(),
    state,
    saving,
    busy,
  }
  return {
    saving,
    busy,
    ...useUserWrites(ctx),
    remove: createUserRemover(ctx),
    removeMany: createUserBulkRemover(ctx),
  }
}
