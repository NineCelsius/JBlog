<!--
  @file CommonPrivacyAccessGate.vue
  @description 受保护内容访问门：未解锁时只显示密码框和提交按钮，使用站点主题变量与圆角卡片。
-->
<template>
  <CommonPageFrame class="main-inner privacy-access" :header-key="props.headerKey">
    <template #header>
      <div class="main-content__header">
        <div class="page-title">
          <div class="page-title__icon-wrap" aria-hidden="true">
            <Icon name="lucide:lock" size="18" />
          </div>
          <div class="page-title__text">
            <h1 class="page-title__heading">{{ t(props.titleKey) }}</h1>
          </div>
        </div>
      </div>
    </template>
    <section class="privacy-access__body">
      <form class="privacy-access__form" method="post" @submit.prevent="submit">
        <label class="privacy-access__field">
          <span class="sr-only">{{ t('flash-moment.access.passwordPlaceholder') }}</span>
          <input
            v-model="password"
            type="password"
            name="password"
            autocomplete="current-password"
            maxlength="128"
            :placeholder="t('flash-moment.access.passwordPlaceholder')"
            :disabled="pending || !mounted"
            required
          />
        </label>
        <button type="submit" :disabled="pending || !mounted">
          {{ pending ? t('flash-moment.access.submitting') : t('flash-moment.access.submit') }}
        </button>
        <p v-if="error" class="privacy-access__error" role="alert">{{ error }}</p>
      </form>
    </section>
  </CommonPageFrame>
</template>
<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    titleKey?: string
    headerKey?: string
    unlock: (password: string) => Promise<void>
  }>(),
  {
    titleKey: 'flash-moment.access.title',
    headerKey: 'dynamic-access',
  },
)
const emit = defineEmits<{ unlocked: [] }>()
const { t } = useI18n()
const password = ref('')
const pending = ref(false)
const mounted = ref(false)
const error = ref('')

onMounted(() => {
  mounted.value = true
})

async function submit(): Promise<void> {
  if (pending.value) return
  error.value = ''
  if (!password.value) {
    error.value = t('flash-moment.access.required')
    return
  }
  pending.value = true
  try {
    await props.unlock(password.value)
    password.value = ''
    emit('unlocked')
  } catch (cause) {
    error.value = apiErrorMessage(cause, 'flash-moment.access.failed')
  } finally {
    pending.value = false
  }
}
</script>
<style scoped lang="scss">
.privacy-access__body {
  display: grid;
  flex: 1;
  place-items: center;
  padding: clamp(2rem, 8vh, 5rem) 1rem;
}
.privacy-access__form {
  display: grid;
  width: min(100%, 26rem);
  gap: 0.85rem;
  padding: clamp(1.25rem, 4vw, 2rem);
  border: 1px solid var(--border);
  border-radius: 1rem;
  background: var(--surface-2);
  box-shadow: 0 18px 48px rgb(0 0 0 / 8%);
}
.privacy-access__field input {
  width: 100%;
  min-height: 2.75rem;
  padding: 0 0.9rem;
  border: 1px solid var(--border);
  border-radius: 0.65rem;
  background: var(--surface-1);
  color: var(--text);
  font: inherit;
}
.privacy-access__field input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.privacy-access__form button {
  min-height: 2.75rem;
  border: 1px solid transparent;
  border-radius: 0.65rem;
  background: var(--accent);
  color: var(--accent-contrast, #fff);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
.privacy-access__form button:disabled {
  cursor: progress;
  opacity: 0.7;
}
.privacy-access__error {
  margin: 0;
  color: var(--danger, #d64545);
  font-size: 0.9rem;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
</style>
