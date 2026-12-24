/** @file settings.ts @description 关于页空白缺省、栏目名称、公开过滤与按界面语言取资料，不预填未经确认的个人事实 */
import type {
  AboutCustomField,
  AboutCustomItem,
  AboutCustomLayout,
  AboutCustomSection,
  AboutItem,
  AboutSection,
  AboutSettings,
  AboutSupport,
} from './types'
import { ABOUT_CUSTOM_FIELDS } from './types'
import type { Translate } from '~/utils/format'

/** 栏目名称；键的顺序即后台“添加栏目”按钮的顺序 */
export const aboutSectionLabelKeys: Record<AboutSection['kind'], string> = {
  now: 'misc.about.section.now',
  experience: 'misc.about.section.experience',
  work: 'misc.about.section.work',
  skill: 'misc.about.section.skill',
  uses: 'misc.about.section.uses',
  interest: 'misc.about.section.interest',
  reading: 'misc.about.section.reading',
}
export const ABOUT_SECTION_KINDS = Object.keys(aboutSectionLabelKeys) as AboutSection['kind'][]
/** 自定义栏目展示方式；后台弹窗按此顺序提供选项 */
export const ABOUT_CUSTOM_LAYOUTS: AboutCustomLayout[] = ['card', 'list', 'tag']
export const aboutLayoutLabelKeys: Record<AboutCustomLayout, string> = {
  card: 'admin-system.siteAbout.custom.layout.card',
  list: 'admin-system.siteAbout.custom.layout.list',
  tag: 'admin-system.siteAbout.custom.layout.tag',
}
export function aboutLayoutLabel(layout: AboutCustomLayout, t: Translate): string {
  return t(aboutLayoutLabelKeys[layout])
}
/** 字段默认顺序与当前栏目实际要渲染的顺序；缺失或重复的字段按默认顺序补齐 */
export function defaultCustomFieldOrder(layout: AboutCustomLayout): AboutCustomField[] {
  return layout === 'list' ? ['period', 'title', 'detail'] : ['title', 'period', 'detail']
}
export function customFieldOrder(
  section: Pick<AboutCustomSection, 'layout' | 'fieldOrder'>,
): AboutCustomField[] {
  const chosen = (section.fieldOrder ?? []).filter(
    (field, index, list) => ABOUT_CUSTOM_FIELDS.includes(field) && list.indexOf(field) === index,
  )
  const fallback = defaultCustomFieldOrder(section.layout)
  return [...chosen, ...fallback.filter((field) => !chosen.includes(field))]
}
/** 关于页栏目的界面名称，随当前语言 */
export function aboutSectionLabel(kind: AboutSection['kind'], t: Translate): string {
  return t(aboutSectionLabelKeys[kind])
}
export function emptyAbout(): AboutSettings {
  return { visible: false, introduction: '', sections: [] }
}
export function emptySupport(): AboutSupport {
  return { visible: false, message: '', methods: [] }
}
/**
 * 新建自定义栏目的空白结构；id 由调用方生成，标题留空等待输入。
 * 默认公开：空栏目本就不会出现在前台，仍应留在后台标签栏，避免新建后像没有保存。
 */
export function emptyCustomSection(layout: AboutCustomLayout, id: string): AboutCustomSection {
  return { id, title: '', layout, visible: true, items: [] }
}
export function emptyCustomItem(): AboutCustomItem {
  return { title: '', detail: '', period: '', visible: true }
}
/** 支持方式独立于关于页是否公开：它也出现在文章页侧栏；至少要有标签，以及链接或图片之一 */
export function publicSupport(support: AboutSupport | undefined): AboutSupport | undefined {
  if (!support?.visible) return undefined
  const methods = support.methods.filter((method) => method.label.trim() && (method.url || method.image))
  return methods.length ? { ...support, methods } : undefined
}
/** 基础（now）栏目承载简介与站点信息，始终公开，不受栏目显隐开关影响 */
export function isAlwaysPublicSection(kind: AboutSection['kind']): boolean {
  return kind === 'now'
}
export function publicAbout(value: AboutSettings | undefined): AboutSettings {
  const support = publicSupport(value?.support)
  if (!value?.visible) return { ...emptyAbout(), ...(support ? { support } : {}) }
  const customSections = (value.customSections ?? [])
    .filter((section) => section.visible && section.title.trim())
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => item.visible && item.title.trim()),
    }))
    .filter((section) => section.items.length)
  return {
    ...value,
    sections: value.sections
      .filter((section) => section.visible || isAlwaysPublicSection(section.kind))
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => item.visible && item.title.trim()),
      }))
      .filter((section) => section.items.length),
    ...(customSections.length ? { customSections } : { customSections: undefined }),
    ...(support ? { support } : { support: undefined }),
  }
}
const pick = (english: string | undefined, fallback: string) => english?.trim() || fallback
function localizeItem(item: AboutItem): AboutItem {
  if (!item.en) return item
  return {
    ...item,
    title: pick(item.en.title, item.title),
    detail: pick(item.en.detail, item.detail),
    period: pick(item.en.period, item.period),
  }
}
/** 自定义栏目先翻译栏目名，再逐条翻译条目；日期不随语言变化 */
function localizeCustomSection(section: AboutCustomSection): AboutCustomSection {
  return {
    ...section,
    title: pick(section.titleEn, section.title),
    items: section.items.map((item) => localizeItem(item) as AboutCustomItem),
  }
}
/** 英文界面优先取英文资料，逐字段回退到中文；其他语言原样返回 */
export function localizeAbout(value: AboutSettings, locale: string): AboutSettings {
  if (!locale.startsWith('en')) return value
  return {
    ...value,
    introduction: pick(value.en?.introduction, value.introduction),
    sections: value.sections.map((section) => ({
      ...section,
      items: section.items.map(localizeItem),
    })),
    ...(value.customSections ? { customSections: value.customSections.map(localizeCustomSection) } : {}),
    ...(value.support
      ? {
          support: {
            ...value.support,
            message: pick(value.support.messageEn, value.support.message),
          },
        }
      : {}),
  }
}
/** 简介的第一句（或前 160 字），用作结构化数据与分享描述；中文句号直接断句，英文句点后须有空白，避免截断网址与小数 */
export function introductionSummary(introduction: string): string {
  const plain = introduction
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`#>~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  const sentence = plain.match(/^.+?(?:[。！？]|[.!?](?=\s|$))/)?.[0] ?? plain
  return sentence.length > 160 ? `${sentence.slice(0, 159)}…` : sentence
}
/** 只有 http(s) 链接可作为 rel="me" 身份声明；mailto 等不适用 */
export function isWebProfile(href: string): boolean {
  return /^https?:\/\//i.test(href)
}
