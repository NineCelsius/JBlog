<!-- @file UserForm.vue @description 用户管理新建/编辑表单：编辑时密码留空表示不修改，当前账号的密码只能到账号安全页修改 -->
<template>
  <form class="admin-card user-form" @submit.prevent="submit">
    <header>
      <h2>
        {{ user ? $t('admin-system.users.edit') : $t('admin-system.users.create') }}
      </h2>
      <p>
        {{ user ? $t('admin-system.users.editHint', { name: user.username }) : $t('admin-system.users.createHint') }}
      </p>
    </header>
    <p v-if="error" role="alert">{{ error }}</p>
    <label>
      {{ $t('admin-system.users.username') }}
      <input
        v-model.trim="username"
        :aria-label="$t('admin-system.users.username')"
        required
        maxlength="64"
        autocomplete="off"
        :disabled="saving"
      />
    </label>
    <p class="user-form__hint">{{ $t('admin-system.users.usernameHint') }}</p>
    <label>
      {{ user ? $t('admin-system.users.newPassword') : $t('admin-system.users.password') }}
      <input
        v-model="password"
        type="password"
        :aria-label="user ? $t('admin-system.users.newPassword') : $t('admin-system.users.password')"
        :required="!user"
        minlength="6"
        maxlength="128"
        autocomplete="new-password"
        :disabled="saving || !!user?.isSelf"
      />
    </label>
    <p v-if="user?.isSelf" class="user-form__hint">
      {{ $t('admin-system.users.selfPasswordHint') }}
      <NuxtLink to="/admin/account">{{ $t('admin-system.users.accountSecurity') }}</NuxtLink>
    </p>
    <p v-else class="user-form__hint">
      {{ $t('admin-system.users.passwordHint') }}
    </p>
    <p v-if="localError" role="alert">{{ localError }}</p>
    <div class="admin-toolbar">
      <button class="admin-btn admin-btn--primary" type="submit" :disabled="saving">
        {{ user ? $t('admin-system.users.save') : $t('admin-system.users.createSubmit') }}
      </button>
      <button type="button" :disabled="saving" @click="emit('cancel')">
        {{ $t('admin-system.users.cancel') }}
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import type { AdminUserSummary } from '~/features/user/types'

const props = defineProps<{
  user: AdminUserSummary | null
  saving: boolean
  error: string
}>()
const emit = defineEmits<{
  submit: [value: { username: string; password?: string }]
  cancel: []
}>()
const { t } = useI18n()
const username = ref('')
const password = ref('')
const localError = ref('')
watch(
  () => props.user,
  (user) => {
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
  padding: 1rem;
}
.user-form header h2 {
  font-size: 1rem;
  font-weight: 600;
}
.user-form header p,
.user-form__hint {
  color: var(--text-muted);
  font-size: 0.8125rem;
  margin-top: 0.25rem;
}
.user-form label {
  display: grid;
  gap: 0.3rem;
}
.user-form label input {
  width: 100%;
}
.user-form p[role='alert'] {
  color: var(--danger, #c0392b);
}
</style>
