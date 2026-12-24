<!-- @file AboutSettingsFields.vue @description 关于页资料表单，栏目以裁剪区标签切换，复用站点编辑保护，条目排序及显隐由用户维护 -->
<template>
  <AdminAccordionItem :title="t('admin-system.siteAbout.legend')" storage-key="site-about">
    <fieldset class="about-fields" :disabled="disabled">
      <p role="status" aria-live="polite">{{ movement }}</p>
      <fieldset class="about-fields__sections">
        <legend>{{ t('admin-system.siteAbout.sectionsLegend') }}</legend>
        <p>{{ t('admin-system.siteAbout.sectionsHint') }}</p>
        <AdminClipPathTabs
          :items="tabItems"
          :model-value="activeTab"
          :aria-label="t('admin-system.siteAbout.sectionsLabel')"
          @update:model-value="activeTab = $event"
        >
          <template #action>
            <button
              type="button"
              class="about-fields__add"
              :disabled="disabled || customSections.length >= 6"
              :title="customSections.length >= 6 ? t('admin-system.siteAbout.custom.limit') : undefined"
              @click="openCreate"
            >
              <Icon name="lucide:plus" size="15" aria-hidden="true" />{{ t('admin-system.siteAbout.custom.add') }}
            </button>
          </template>
          <div v-if="activeSection?.kind === 'now'" class="about-fields__profile">
            <p>{{ t('admin-system.siteAbout.hint') }}</p>
            <label class="about-fields__toggle"
              ><input v-model="value.visible" type="checkbox" />{{ t('admin-system.siteAbout.visible') }}</label
            >
            <label
              >{{ t('admin-system.siteAbout.introduction')
              }}<textarea v-model="value.introduction" maxlength="5000" rows="6" />
            </label>
            <p>{{ t('admin-system.siteAbout.introductionHint') }}</p>
            <details :open="!!value.en">
              <summary>{{ t('admin-system.siteAbout.englishLegend') }}</summary>
              <p>{{ t('admin-system.siteAbout.englishHint') }}</p>
              <label
                >{{ t('admin-system.siteAbout.introductionEn')
                }}<textarea v-model="introductionEn" maxlength="5000" rows="4" lang="en" />
              </label>
            </details>
            <label class="about-fields__toggle"
              ><input v-model="showSiteInfo" type="checkbox" />{{ t('admin-system.siteAbout.showSiteInfo') }}</label
            >
          </div>
          <fieldset v-if="activeSection" class="about-fields__section">
            <legend>{{ sectionName(activeSection.kind) }}</legend>
            <label v-if="!isAlwaysPublicSection(activeSection.kind)" class="about-fields__toggle"
              ><input v-model="activeSection.visible" type="checkbox" />{{
                t('admin-system.siteAbout.sectionVisible')
              }}</label
            >
            <div v-if="activeSection.kind === 'now'" class="about-fields__actions">
              <label class="about-fields__inline"
                >{{ t('admin-system.siteAbout.updatedAt') }}<CommonDatePicker v-model="activeSection.updatedAt"
              /></label>
              <button type="button" @click="activeSection.updatedAt = today()">
                {{ t('admin-system.siteAbout.updatedToday') }}
              </button>
            </div>
            <div class="about-fields__actions">
              <button
                type="button"
                :disabled="activeIndex === 0"
                :aria-label="
                  t('admin-system.siteAbout.moveSectionUpLabel', {
                    section: sectionName(activeSection.kind),
                  })
                "
                @click="move(value.sections, activeIndex, -1, $event)"
              >
                {{ t('admin-system.siteAbout.moveSectionUp') }}
              </button>
              <button
                type="button"
                :disabled="activeIndex === value.sections.length - 1"
                :aria-label="
                  t('admin-system.siteAbout.moveSectionDownLabel', {
                    section: sectionName(activeSection.kind),
                  })
                "
                @click="move(value.sections, activeIndex, 1, $event)"
              >
                {{ t('admin-system.siteAbout.moveSectionDown') }}
              </button>
            </div>
            <fieldset v-for="(item, index) in activeSection.items" :key="itemKey(item)">
              <legend>
                {{
                  t('admin-system.siteAbout.itemLegend', {
                    section: sectionName(activeSection.kind),
                    index: index + 1,
                  })
                }}
              </legend>
              <AdminAboutItemFields v-model="activeSection.items[index]!" :kind="activeSection.kind" />
              <label class="about-fields__toggle"
                ><input v-model="item.visible" type="checkbox" />{{ t('admin-system.siteAbout.itemVisible') }}</label
              >
              <div class="about-fields__actions">
                <button
                  type="button"
                  :disabled="index === 0"
                  :aria-label="
                    t('admin-system.siteAbout.moveUpLabel', {
                      name: itemName(item.title, index),
                    })
                  "
                  @click="move(activeSection.items, index, -1, $event)"
                >
                  {{ t('admin-system.siteAbout.moveUp') }}
                </button>
                <button
                  type="button"
                  :disabled="index === activeSection.items.length - 1"
                  :aria-label="
                    t('admin-system.siteAbout.moveDownLabel', {
                      name: itemName(item.title, index),
                    })
                  "
                  @click="move(activeSection.items, index, 1, $event)"
                >
                  {{ t('admin-system.siteAbout.moveDown') }}
                </button>
                <button
                  type="button"
                  :aria-label="
                    t('admin-system.siteAbout.removeLabel', {
                      name: itemName(item.title, index),
                    })
                  "
                  @click="remove(activeSection.items, index, $event)"
                >
                  {{ t('admin-system.siteAbout.removeItem') }}
                </button>
              </div>
            </fieldset>
            <button type="button" :disabled="activeSection.items.length >= 30" @click="addItem">
              {{
                t('admin-system.siteAbout.addItem', {
                  section: sectionName(activeSection.kind),
                })
              }}
            </button>
          </fieldset>
          <AboutCustomSectionFields
            v-if="activeCustom"
            :section="activeCustom"
            :index="activeCustomIndex"
            :count="customSections.length"
            @edit="openEdit(activeCustom)"
            @move="moveCustom(activeCustom, $event)"
            @remove="removeCustom(activeCustom)"
          />
          <p v-if="!activeSection && !activeCustom">{{ t('admin-system.siteAbout.noSections') }}</p>
        </AdminClipPathTabs>
        <p v-if="customSections.length >= 6" class="about-fields__limit" role="status">
          {{ t('admin-system.siteAbout.custom.limit') }}
        </p>
        <details v-if="hiddenEmptyItems.length" class="about-fields__hidden">
          <summary>{{ t('admin-system.siteAbout.hiddenEmpty', { count: hiddenEmptyItems.length }) }}</summary>
          <p>{{ t('admin-system.siteAbout.hiddenEmptyHint') }}</p>
          <div class="about-fields__actions">
            <button
              v-for="item in hiddenEmptyItems"
              :key="item.value"
              type="button"
              @click="revealHiddenTab(item.value)"
            >
              <Icon v-if="item.icon" :name="item.icon" size="15" aria-hidden="true" />{{ item.label }}
            </button>
          </div>
        </details>
      </fieldset>
      <div class="about-fields__actions">
        <button v-for="kind in remaining" :key="kind" type="button" @click="addSection(kind)">
          {{
            t('admin-system.siteAbout.addSection', {
              section: sectionName(kind),
            })
          }}
        </button>
      </div>
      <AdminAboutSupportFields v-if="value.support" v-model="value.support" />
      <button v-else type="button" @click="value.support = { ...emptySupport(), visible: true }">
        {{ t('admin-system.siteAbout.support.setup') }}
      </button>
      <section :aria-label="t('admin-system.siteAbout.previewLabel')">
        <h3>{{ t('admin-system.siteAbout.previewTitle') }}</h3>
        <p v-if="!value.visible">{{ t('admin-system.siteAbout.notPublic') }}</p>
        <AboutProfileContent :value="value" />
      </section>
    </fieldset>
    <AboutCustomSectionDialog
      :open="dialogOpen"
      :section="editing"
      :disabled="disabled"
      @close="dialogOpen = false"
      @save="saveCustom"
    />
  </AdminAccordionItem>
</template>
<script setup lang="ts">
import type { AboutSettings, AboutSection } from '~/features/about/types'
import { aboutSectionLabel, aboutSectionLabelKeys, emptySupport, isAlwaysPublicSection } from '~/features/about/settings'
import AboutCustomSectionFields from './AboutCustomSectionFields.vue'
import AboutCustomSectionDialog from './AboutCustomSectionDialog.vue'
const { t } = useI18n()
const value = defineModel<AboutSettings>({ required: true })
const sectionName = (kind: AboutSection['kind']) => aboutSectionLabel(kind, t)
const itemName = (title: string, index: number) =>
  title || t('admin-system.siteAbout.itemFallback', { index: index + 1 })
defineProps<{ disabled?: boolean }>()
/** 英文简介为空时删除 en；开关为关时删除键，保存的数据与未用过新功能的旧资料一致 */
const introductionEn = computed({
  get: () => value.value.en?.introduction ?? '',
  set: (introduction: string) => {
    if (introduction) value.value.en = { introduction }
    else delete value.value.en
  },
})
const showSiteInfo = computed({
  get: () => value.value.showSiteInfo === true,
  set: (on: boolean) => {
    if (on) value.value.showSiteInfo = true
    else delete value.value.showSiteInfo
  },
})
/** 本地日期 YYYY-MM-DD，作为“现在”栏目的更新日期 */
function today() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}
// 固定栏目与自定义栏目共用标签；自定义栏目用 custom:<id>，状态集中在 composable 里维护。
const {
  customSections,
  activeTab,
  activeSection,
  activeIndex,
  activeCustom,
  activeCustomIndex,
  tabItems,
  hiddenEmptyItems,
  dialogOpen,
  editing,
  openCreate,
  openEdit,
  saveCustom,
  moveCustom,
  removeCustom,
  addSection,
  revealHiddenTab,
} = useAboutSectionTabs(value, t)
function addItem() {
  const section = activeSection.value
  if (!section) return
  section.items.push({ title: '', detail: '', period: '', visible: false })
}
const movement = ref('')
const keys = new WeakMap<object, number>()
let nextKey = 0
function itemKey(item: object) {
  const raw = toRaw(item)
  if (!keys.has(raw)) keys.set(raw, ++nextKey)
  return keys.get(raw)!
}
const remaining = computed(() =>
  (Object.keys(aboutSectionLabelKeys) as AboutSection['kind'][]).filter(
    (kind) => !value.value.sections.some((section) => section.kind === kind),
  ),
)
async function move<T>(items: T[], index: number, direction: number, event: Event) {
  const target = index + direction
  if (target < 0 || target >= items.length) return
  const group = (event.currentTarget as HTMLElement).closest('fieldset')
  const item = items.splice(index, 1)[0]!
  items.splice(target, 0, item)
  await nextTick()
  group?.querySelector<HTMLInputElement>('input')?.focus()
  movement.value = t('admin-system.siteAbout.moved', { position: target + 1 })
}
async function remove<T>(items: T[], index: number, event: Event) {
  const group = (event.currentTarget as HTMLElement).closest('fieldset')?.parentElement
  items.splice(index, 1)
  await nextTick()
  const rows = group?.querySelectorAll(':scope > fieldset')
  const next = rows?.[Math.min(index, items.length - 1)]
  if (next) next.querySelector<HTMLInputElement>('input')?.focus()
  else group?.querySelector<HTMLButtonElement>(':scope > button')?.focus()
  movement.value = t('admin-system.siteAbout.removed')
}
</script>
<style scoped lang="scss">
// 折叠面板由 AdminAccordionItem 提供外框，这里只保留字段布局
fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  box-shadow: none;
}
// 栏目面板与条目是嵌套分组，用浅色嵌入块与标题层级区分
fieldset fieldset {
  margin-top: 1.25rem;
  padding: 1rem 1rem 0.5rem;
  border: 1px solid var(--border-soft);
  border-radius: 0.875rem;
  background: var(--surface-2);
}
fieldset fieldset fieldset {
  margin-top: 0.75rem;
  padding: 0.75rem 0.75rem 0.25rem;
  background: var(--surface-3);
}
legend {
  float: none;
  width: auto;
  margin: 0 0 0.625rem;
  padding-inline: 0;
  font-size: 0.9375rem;
  font-weight: 600;
}
p {
  margin-block: 0.75rem;
  color: var(--text-muted);
}
label {
  display: grid;
  gap: 0.5rem;
  margin-block: 0.75rem;
}

.about-fields__toggle {
  display: flex;
  align-items: center;
}
.about-fields__inline {
  display: flex;
  align-items: center;
  margin-block: 0;
}
details {
  margin-block: 0.75rem;
  summary {
    cursor: pointer;
    color: var(--text-muted);
  }
}
.about-fields__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-block: 0.75rem;
}
.about-fields__add {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  white-space: nowrap;
}
.about-fields__hidden {
  margin-block: 0.75rem;
  summary {
    cursor: pointer;
    color: var(--text-muted);
  }
  .about-fields__actions button {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
  }
}
.about-fields__sections {
  margin-block-start: 1.25rem;
}
.about-fields__section {
  margin-block: 0;
}
</style>
