<!-- @file UserForm.vue @description 用户管理新建/编辑弹窗：编辑时密码留空表示不修改，当前账号的密码只能到账号安全页修改 -->
<template>
  <AdminAnimatedModal
    :open="open"
    :title="title"
    :description="description"
    :close-label="$t('admin-system.users.close')"
    :close-disabled="saving"
    initial-focus="#user-form-username"
    @close="emit('cancel')"
  >
    <form :id="formId" class="user-form" @submit.prevent="submit">
      <p v-if="error" role="alert">{{ error }}</p>
      <label :for="usernameId">
        {{ $t('admin-system.users.username') }}
        <input
          :id="usernameId"
          v-model.trim="username"
          :aria-label="$t('admin-system.users.username')"
          required
          maxlength="64"
          autocomplete="off"
          :disabled="saving"
        />
      </label>
      <p class="user-form__hint">{{ $t('admin-system.users.usernameHint') }}</p>
      <label :for="passwordId">
        {{ displayedUser ? $t('admin-system.users.newPassword') : $t('admin-system.users.password') }}
        <input
          :id="passwordId"
          v-model="password"
          type="password"
          :aria-label="displayedUser ? $t('admin-system.users.newPassword') : $t('admin-system.users.password')"
          :required="!displayedUser"
          minlength="6"
          maxlength="128"
          autocomplete="new-password"
          :disabled="saving || !!displayedUser?.isSelf"
        />
      </label>
      <p v-if="displayedUser?.isSelf" class="user-form__hint">
        {{ $t('admin-system.users.selfPasswordHint') }}
        <NuxtLink to="/admin/account">{{ $t('admin-system.users.accountSecurity') }}</NuxtLink>
      </p>
      <p v-else class="user-form__hint">
        {{ $t('admin-system.users.passwordHint') }}
      </p>
      <p v-if="localError" role="alert">{{ localError }}</p>
    </form>
    <template #footer>
      <button class="admin-btn" type="button" :disabled="saving" @click="emit('cancel')">
        {{ $t('admin-system.users.cancel') }}
      </button>
      <button class="admin-btn admin-btn--primary" type="submit" :form="formId" :disabled="saving">
        {{ displayedUser ? $t('admin-system.users.save') : $t('admin-system.users.createSubmit') }}
      </button>
    </template>
  </AdminAnimatedModal>
</template>

<script setup lang="ts">
import type { AdminUserSummary } from '~/features/user/types'

const props = defineProps<{
  open: boolean
  user: AdminUserSummary | null
  saving: boolean
  error: string
}>()
const emit = defineEmits<{
  submit: [value: { username: string; password?: string }]
  cancel: []
}>()
const { t } = useI18n()
const uid = useId()
const formId = `user-form-${uid}`
const usernameId = 'user-form-username'
const passwordId = `user-form-password-${uid}`
const username = ref('')
const password = ref('')
const localError = ref('')
// 关闭动画播放期间保留当前展示对象，避免编辑弹窗在淡出时突然变成“新建用户”
const displayedUser = shallowRef<AdminUserSummary | null>(null)
const title = computed(() =>
  displayedUser.value ? t('admin-system.users.edit') : t('admin-system.users.create'),
)
const description = computed(() =>
  displayedUser.value
    ? t('admin-system.users.editHint', { name: displayedUser.value.username })
    : t('admin-system.users.createHint'),
)
watch(
  [() => props.open, () => props.user],
  ([open, user]) => {
    if (!open) return
    displayedUser.value = user
    username.value = user?.username ?? ''
    password.value = ''
    localError.value = ''
  },
  { immediate: true },
)
watch(
  () => props.error,
  () => {
    if (props.error) localError.value = ''
  },
)

function submit() {
  localError.value = ''
  if (!username.value) {
    localError.value = t('admin-system.users.validationUsername')
    return
  }
  if (!props.user && password.value.length < 6) {
    localError.value = t('admin-system.users.validationPassword')
    return
  }
  if (props.user?.isSelf && password.value) password.value = ''
  emit('submit', {
    username: username.value,
    ...(password.value ? { password: password.value } : {}),
  })
}
</script>

<style scoped lang="scss">
.user-form {
  display: grid;
  gap: 0.75rem;
}
.user-form__hint {
  color: var(--text-muted);
  font-size: 0.8125rem;
  line-height: 1.6;
  margin-top: -0.25rem;
}
.user-form label {
  display: grid;
  gap: 0.35rem;
  color: var(--text-main);
  font-size: 0.875rem;
  font-weight: 550;
}
.user-form label input {
  width: 100%;
  font-weight: 400;
}
.user-form p[role='alert'] {
  color: var(--danger, #c0392b);
  font-size: 0.8125rem;
  line-height: 1.6;
}
</style>
