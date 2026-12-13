<!--
  @file SiteSocialFields.vue
  @description 站点设置的社交链接（最多 8 个）：名称、地址与 Lucide 图标，按“导航与页脚”的列表样式排版，
  每条一行独立分隔，用上移、下移与移除按钮调整顺序，排序结果即时播报
-->
<template>
  <AdminAccordionItem
    :title="t('admin-system.site.page.socialsLegend', { max: MAX_SOCIALS })"
    storage-key="site-socials"
  >
    <fieldset :disabled="disabled">
      <fieldset>
        <p>{{ t('admin-system.site.page.socialsOrderHint') }}</p>
        <p class="site-nav-fields__live" role="status" aria-live="polite">{{ movement }}</p>
        <p v-if="!socials.length">{{ t('admin-system.site.page.socialsEmpty') }}</p>
        <ol class="site-nav-fields__list">
          <li
            v-for="(link, index) in socials"
            :key="itemKey(link)"
            class="site-nav-fields__row"
            :data-row="`social-${index}`"
          >
            <label
              >{{ t('admin-system.site.page.socialLabel') }}<input v-model="link.label" maxlength="40" required
            /></label>
            <label
              >{{ t('admin-system.site.page.socialHref')
              }}<input
                v-model="link.href"
                maxlength="1000"
                :placeholder="t('admin-system.site.page.socialHrefPlaceholder')"
                required
            /></label>
            <label
              >{{ t('admin-system.site.page.socialIcon')
              }}<select v-model="link.icon">
                <option v-for="icon in siteSocialIcons" :key="icon" :value="icon">
                  {{ icon.replace('lucide:', '') }}
                </option>
              </select></label
            >
            <AdminSiteNavRowActions
              :index="index"
              :count="socials.length"
              :name="socialName(link.label, index)"
              @move="move(socials, index, $event, socialName(link.label, index))"
              @remove="remove(socials, index, socialName(link.label, index))"
            />
          </li>
        </ol>
        <button
          type="button"
          :disabled="socials.length >= MAX_SOCIALS"
          @click="socials.push({ label: '', href: '', icon: 'lucide:globe' })"
        >
          {{ t('admin-system.site.page.addSocial') }}
        </button>
      </fieldset>
    </fieldset>
  </AdminAccordionItem>
</template>

<script setup lang="ts">
import { siteSocialIcons } from '~/features/site/settings'
import { useSiteNavRows } from '~/features/site/useSiteNavRows'

const MAX_SOCIALS = 8
defineProps<{ disabled: boolean }>()
const socials = defineModel<{ icon: string; label: string; href: string }[]>({
  required: true,
})
const { t } = useI18n()
const movement = ref('')
const { itemKey, move, remove } = useSiteNavRows('social', (message) => {
  movement.value = message
})
const socialName = (label: string, index: number) =>
  t('admin-system.site.page.socialRowName', { label: label || index + 1 })
</script>

<style scoped lang="scss">
@use '~/assets/styles/site-nav-fields' as nav;

@include nav.fields;

// 每条链接按名称、地址、图标逐行排布，输入框占满行宽，与导航列表的行分隔保持一致
.site-nav-fields__row {
  display: grid;
  gap: 0.5rem;
  padding: 0.75rem 0.75rem 0.875rem;

  label {
    display: grid;
    gap: 0.375rem;
    color: var(--text-muted);
    font-size: 0.875rem;
    font-weight: 500;
  }

  select {
    width: 100%;
  }
}
</style>
