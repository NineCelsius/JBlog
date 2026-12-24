<!--
  @file site.vue
  @description 站点公开资料、导航与页脚编辑、预览、失败保留和历史恢复；支持 Ctrl/⌘+S 保存。
-->
<template>
  <section class="admin-site">
    <header class="admin-page-header">
      <div>
        <h1>{{ t('admin-system.site.page.title') }}</h1>
        <p>{{ t('admin-system.site.page.intro') }}</p>
        <p>{{ t('admin-system.site.page.siteUrl', { url: siteUrl }) }}</p>
      </div>
    </header>
    <p v-if="pending" role="status">{{ t('admin-system.site.page.processing') }}</p>
    <p v-if="error" role="alert">
      {{ error }}
      <button v-if="!draft" type="button" :disabled="pending" @click="load">
        {{ t('admin-system.site.page.retryLoad') }}
      </button>
    </p>
    <ClientOnly>
      <template v-if="draft">
        <p v-if="submission" role="status">
          {{ t('admin-system.site.page.submissionPending') }}
          <button type="button" :disabled="pending || !ready" @click="checkSubmission">
            {{ t('admin-system.site.page.checkSubmission') }}
          </button>
        </p>
        <p>
          {{
            t('admin-system.site.page.revisionInfo', {
              revision: draft.revision,
              time: formatDateTime(draft.updatedAt, { hour12: false }),
            })
          }}{{ dirty ? t('admin-system.site.page.dirtySuffix') : '' }}
        </p>
        <form ref="editorForm" novalidate @submit.prevent="submit" @input="clearNativeError">
          <AdminSiteProfileFields v-model="draft" :disabled="pending || !ready" @pick="openPicker" />
          <AdminSiteSocialFields v-model="draft.socials" :disabled="pending || !ready" />
          <AdminSiteSeoFields v-model="draft" :disabled="pending || !ready" />
          <AdminSiteNavigationFields v-model="draft" :disabled="pending || !ready" />
          <AdminAboutSettingsFields v-if="draft.about" v-model="draft.about" :disabled="pending || !ready" />
          <AdminSiteSettingsPreview
            :value="draft"
            :label="t('admin-system.site.page.previewLabel')"
            storage-key="site-preview"
          />
          <div ref="saveDock" class="site-save-dock" tabindex="-1">
            <AdminMorphButton
              :state="morphState"
              :label="t('admin-system.site.page.save')"
              :loading-label="t('admin-system.site.page.saving')"
              :success-label="t('admin-system.site.page.savedNow')"
              :error-label="t('admin-system.site.page.saveFailed')"
              :title="t('admin-system.site.page.saveTooltip', { shortcut: saveShortcut })"
              keyshortcuts="Control+S Meta+S"
              :disabled="pending || !ready || !dirty || !!submission || !!conflict"
            />
            <div v-if="error || submission || conflict" class="site-save-dock__notice">
              <p v-if="error" role="alert">{{ error }}</p>
              <p v-if="submission" role="status">
                {{ t('admin-system.site.page.submissionPending') }}
                <button type="button" :disabled="pending || !ready" @click="checkSubmission">
                  {{ t('admin-system.site.page.checkSubmission') }}
                </button>
              </p>
              <p v-if="conflict" role="alert">
                {{ t('admin-system.site.page.conflictLabel') }}
                <button type="button" :disabled="pending || !ready || !!submission" @click="mergeConflict">
                  {{ t('admin-system.site.page.mergeConflict') }}
                </button>
              </p>
            </div>
          </div>
        </form>
        <AdminPresenceSettings />
        <section v-if="conflict" :aria-label="t('admin-system.site.page.conflictLabel')">
          <AdminSiteSettingsPreview
            :value="conflict"
            :label="t('admin-system.site.page.latestPreview')"
            storage-key="site-conflict-preview"
          /><button type="button" :disabled="pending || !ready || !!submission" @click="mergeConflict">
            {{ t('admin-system.site.page.mergeConflict') }}
          </button>
        </section>
        <p v-if="preserved">
          {{ t('admin-system.site.page.preserved')
          }}<button type="button" :disabled="pending || !ready || !!submission" @click="recoverPreserved">
            {{ t('admin-system.site.page.recoverPreserved') }}
          </button>
        </p>
        <AdminSiteHistory
          :history="history"
          :history-page="historyPage"
          :history-total="historyTotal"
          :history-pending="historyPending"
          :history-error="historyError"
          :historical="historical"
          :pending="pending"
          :ready="ready"
          :submission="submission"
          @load="loadHistory"
          @inspect="inspect"
          @load-historical="loadHistorical"
          @restore-historical="restoreHistorical"
        />
        <AdminMediaPicker v-model:open="pickerOpen" @selected="selectMedia" />
      </template>
    </ClientOnly>
  </section>
</template>
<script setup lang="ts">
import type { Ref } from 'vue'
import { siteExtrasErrors } from '~/features/site/extras'
import type { MediaAsset } from '~/features/media/types'
import { formatDateTime } from '~/utils/format'
definePageMeta({ layout: 'admin' })
const { t } = useI18n()
useSeoMeta({ title: () => t('admin-system.site.page.title'), robots: 'noindex, nofollow' })
const siteUrl = useRuntimeConfig().public.siteUrl
const {
  draft,
  ready,
  conflict,
  historical,
  preserved,
  submission,
  checkSubmission,
  pending,
  error,
  dirty,
  history,
  historyPage,
  historyTotal,
  historyPending,
  historyError,
  load,
  save,
  loadHistory,
  inspect,
  loadHistorical,
  restoreHistorical,
  mergeConflict,
  recoverPreserved,
} = useSiteSettingsEditor()
/** 媒体选择器同时服务头像与标签页图标，按打开时的目标回填 */
const pickerOpen = ref(false)
const pickTarget = ref<'avatar' | 'tabIcon'>('avatar')
function openPicker(target: 'avatar' | 'tabIcon') {
  pickTarget.value = target
  pickerOpen.value = true
}
const editorForm = ref<HTMLFormElement | null>(null)
const { label: saveShortcut } = useAdminSaveShortcut({ form: editorForm, dirty: () => dirty.value })
/** 顶栏「表单操作」跳转落到浮动的保存按钮上；按钮禁用时容器仍可聚焦，沿用原操作区行为 */
const saveDock = ref<HTMLElement | null>(null)
const actionTarget = inject<Ref<HTMLElement | null> | null>('admin-action-target', null)
// 浮动操作区在资料读回后才渲染，挂载后再注册，读回期间顶栏不显示跳转入口
watchEffect(() => {
  if (actionTarget && saveDock.value) actionTarget.value = saveDock.value
})
onBeforeUnmount(() => {
  if (actionTarget?.value === saveDock.value) actionTarget.value = null
})
/** 保行动作按钮的四态：提交中显示弧线，结束后短暂打勾或打叉再回到空闲 */
const morphState = ref<'idle' | 'loading' | 'success' | 'error'>('idle')
let morphTimer: ReturnType<typeof setTimeout> | undefined
function settleMorph(next: 'success' | 'error') {
  clearTimeout(morphTimer)
  morphState.value = next
  morphTimer = setTimeout(() => (morphState.value = 'idle'), 1800)
}
onBeforeUnmount(() => clearTimeout(morphTimer))
/** 保存后按是否出现新的错误、冲突或未确认提交切换按钮反馈 */
async function persist() {
  const before = error.value
  morphState.value = 'loading'
  try {
    await save()
  } catch (cause) {
    error.value = apiErrorMessage(cause, 'admin-system.site.page.saveFailed', { t })
    settleMorph('error')
    return
  }
  if (pending.value) return
  const failed = Boolean(conflict.value || submission.value) || (error.value !== '' && error.value !== before)
  settleMorph(failed ? 'error' : 'success')
}
/** 折叠面板默认收起，出错字段所在分组先展开，避免提示被折叠藏起来 */
function revealSection(el?: HTMLElement | null) {
  el?.closest('.admin-accordion')
    ?.querySelector<HTMLElement>('.admin-accordion__trigger[aria-expanded="false"]')
    ?.click()
}
/** 导航与页脚有即时校验错误、或原生约束校验未通过时不提交，并定位到第一个错误输入框 */
function submit() {
  if (draft.value && Object.keys(siteExtrasErrors(draft.value, t)).length) {
    const invalid = editorForm.value?.querySelector<HTMLElement>('[aria-invalid="true"]')
    revealSection(invalid)
    invalid?.focus()
    error.value = t('admin-system.site.page.extrasInvalid')
    return
  }
  const form = editorForm.value
  const nativeInvalid = form?.querySelector<HTMLElement>(':invalid')
  // 收起分组里的必填项也要能被看到：先展开，等 DOM 更新后再让浏览器提示并聚焦
  if (form && nativeInvalid) {
    revealSection(nativeInvalid)
    error.value = t('admin-system.site.page.nativeInvalid')
    nextTick(() => form.reportValidity())
    return
  }
  void persist()
}
/** 修正必填或格式问题后收起提示，避免保存成功仍显示旧错误 */
function clearNativeError() {
  if (error.value !== t('admin-system.site.page.nativeInvalid')) return
  nextTick(() => {
    if (!editorForm.value?.querySelector(':invalid')) error.value = ''
  })
}
/** 图标只取地址：标签页图标没有替代文本，头像同时回填替代文本 */
function selectMedia(asset: MediaAsset) {
  if (!draft.value) return
  if (pickTarget.value === 'tabIcon') {
    draft.value.tabIcon = asset.url
    return
  }
  draft.value.avatar = asset.url
  draft.value.avatarAlt = asset.alt
}
</script>
<style scoped lang="scss">
@use '~/assets/styles/admin-site' as site;

@include site.page;
// 浮动保存按钮固定在视口右下角，不占页面流；底部留出空间，最后一项不会被它压住
.admin-site {
  padding-bottom: 3.5rem;
}
.site-save-dock {
  position: fixed;
  right: 1.5rem;
  bottom: 1.5rem;
  z-index: 6;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;

  @media (max-width: 760px) {
    right: 1rem;
    // 让开移动端底部标签栏与安全区
    bottom: calc(4.5rem + env(safe-area-inset-bottom));
  }
}
.site-save-dock__notice {
  display: grid;
  gap: 0.5rem;
  width: min(22rem, calc(100vw - 2rem));
  padding: 0.75rem 0.875rem;
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  background: var(--surface-1);
  box-shadow: var(--shadow-card-hover);
  font-size: 0.8125rem;
  line-height: 1.6;
  p {
    margin: 0;
  }
  button {
    margin-left: 0.375rem;
  }
}
</style>
