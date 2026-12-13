<!--
  @file SiteNavQuoteApi.vue
  @description 每日一言的来源与接口配置：选择只用自己的句子、只用接口或两者混合，填写接口地址与响应字段，
  并可当场测试接口能否取到可用文字。放在“添加一言”按钮下方，只改站点资料，不直接保存。
-->
<template>
  <section class="quote-api">
    <fieldset class="quote-api__sources">
      <legend>{{ t('admin-system.siteNav.quoteSourceLegend') }}</legend>
      <p class="quote-api__hint">{{ t('admin-system.siteNav.quoteSourceHint') }}</p>
      <label v-for="option in QUOTE_SOURCE_OPTIONS" :key="option.value" class="quote-api__source">
        <input v-model="source" type="radio" name="quote-source" :value="option.value" />
        <span>{{ t(`admin-system.siteNav.${option.label}`) }}</span>
      </label>
    </fieldset>
    <div v-if="source !== 'local'" class="quote-api__api">
      <label
        >{{ t('admin-system.siteNav.quoteApiUrlLabel')
        }}<input
          v-model="url"
          type="url"
          inputmode="url"
          autocomplete="off"
          spellcheck="false"
          :placeholder="t('admin-system.siteNav.quoteApiUrlPlaceholder')"
          :aria-invalid="!!errors.quoteApiUrl"
          :aria-describedby="errors.quoteApiUrl ? errorId('quoteApiUrl') : undefined"
      /></label>
      <p v-if="errors.quoteApiUrl" :id="errorId('quoteApiUrl')" class="quote-api__error" role="alert">
        {{ errors.quoteApiUrl }}
      </p>
      <label
        >{{ t('admin-system.siteNav.quoteApiFieldLabel')
        }}<input
          v-model="field"
          autocomplete="off"
          spellcheck="false"
          :placeholder="t('admin-system.siteNav.quoteApiFieldPlaceholder')"
          :aria-invalid="!!errors.quoteApiField"
          :aria-describedby="errors.quoteApiField ? errorId('quoteApiField') : undefined"
      /></label>
      <p v-if="errors.quoteApiField" :id="errorId('quoteApiField')" class="quote-api__error" role="alert">
        {{ errors.quoteApiField }}
      </p>
      <p class="quote-api__hint">{{ t('admin-system.siteNav.quoteApiFieldHint') }}</p>
      <button type="button" :disabled="busy" @click="test">
        {{ busy ? t('admin-system.siteNav.quoteApiTesting') : t('admin-system.siteNav.quoteApiTest') }}
      </button>
      <p v-if="error" class="quote-api__error" role="alert">{{ error }}</p>
      <template v-else-if="samples.length">
        <p class="quote-api__status">
          {{ t('admin-system.siteNav.quoteApiSampleCount', { count: total }) }}
        </p>
        <ul class="quote-api__samples">
          <li v-for="(sample, index) in samples" :key="index">{{ sample }}</li>
        </ul>
      </template>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { QuoteSource } from '~/features/site/settings'

const props = defineProps<{ uid: string; errors: Record<string, string> }>()
const source = defineModel<QuoteSource>('source', { required: true })
const url = defineModel<string>('url', { required: true })
const field = defineModel<string>('field', { required: true })
const api = useAdminApi()
const { t } = useI18n()
const busy = ref(false)
const error = ref('')
const samples = ref<string[]>([])
const total = ref(0)
const QUOTE_SOURCE_OPTIONS = [
  { value: 'local', label: 'quoteSourceLocal' },
  { value: 'api', label: 'quoteSourceApi' },
  { value: 'mixed', label: 'quoteSourceMixed' },
] as const satisfies readonly { value: QuoteSource; label: string }[]
const errorId = (name: string) => `${props.uid}-${name}-error`
// 配置改动后旧的测试结果就不再成立，避免把上一次的样例当成新配置的结果
watch([url, field, source], () => {
  error.value = ''
  samples.value = []
  total.value = 0
})

async function test() {
  if (busy.value) return
  busy.value = true
  error.value = ''
  samples.value = []
  total.value = 0
  try {
    const result = await api<{ samples: string[]; total: number }>('/admin/site/quotes/preview', {
      method: 'POST',
      body: { url: url.value.trim(), field: field.value.trim() },
      timeout: 20000,
    })
    samples.value = result.samples
    total.value = result.total
  } catch (cause) {
    const message = (cause as { data?: { message?: string } }).data?.message
    error.value = message || t('admin-system.siteNav.quoteApiTestFailed')
  } finally {
    busy.value = false
  }
}
</script>

<style scoped lang="scss">
.quote-api {
  margin-top: 0.75rem;
  padding: 0.75rem 0.875rem;
  border: 1px dashed var(--border-soft);
  border-radius: 0.75rem;
}

.quote-api__sources {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1rem;
  padding: 0;
  border: 0;
  margin: 0;
}

.quote-api__sources legend {
  padding: 0;
  font-weight: 600;
}

.quote-api__hint {
  flex: 1 0 100%;
  margin: 0;
  color: var(--text-muted);
  font-size: 0.85em;
}

.quote-api__source {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  margin: 0;
}

.quote-api__api {
  margin-top: 0.75rem;
}

/* 地址与字段各占一行，宽屏下输入框按内容宽度收窄 */
.quote-api__api label {
  display: block;
  margin: 0 0 0.5rem;
}

.quote-api__api input[type='url'],
.quote-api__api input:not([type]) {
  width: 100%;
  max-width: 30rem;
}

.quote-api__status,
.quote-api__error {
  margin: 0.5rem 0 0;
  font-size: 0.85em;
}

.quote-api__error {
  color: var(--danger-text);
}

.quote-api__samples {
  margin: 0.35rem 0 0;
  padding-left: 1.1rem;
  color: var(--text-muted);
  font-size: 0.85em;
}
</style>
