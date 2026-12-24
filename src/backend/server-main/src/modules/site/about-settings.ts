/**
 * @file about-settings.ts
 * @description 关于页可维护资料；排序由数组顺序决定，公开读取剔除隐藏条目。
 *              v17 起可选携带条目链接、英文资料、“现在”与“装备与工具”栏目、本站信息开关与支持方式，
 *              旧数据缺少这些键时按空值读取。
 */
import { Type } from 'class-transformer'
import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsIn,
  IsObject,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
  ValidateNested,
} from 'class-validator'

export const ABOUT_SECTION_KINDS = ['experience', 'work', 'skill', 'interest', 'reading', 'now', 'uses'] as const
export type AboutSectionKind = (typeof ABOUT_SECTION_KINDS)[number]
/** v23 新增的自定义栏目展示方式：卡片、列表、标签 */
export const ABOUT_CUSTOM_LAYOUTS = ['card', 'list', 'tag'] as const
export type AboutCustomLayout = (typeof ABOUT_CUSTOM_LAYOUTS)[number]
/** 卡片与列表里可调整先后顺序的字段；标签式固定为标题胶囊加说明提示 */
export const ABOUT_CUSTOM_FIELDS = ['title', 'period', 'detail'] as const
export type AboutCustomField = (typeof ABOUT_CUSTOM_FIELDS)[number]
/** v17 新增的栏目，旧版内容包出现即拒绝 */
export const ABOUT_V17_SECTION_KINDS: readonly AboutSectionKind[] = ['now', 'uses']
/** v21 新增的“工作履历”栏目，结构与“经历”相同；v1–v20 内容包出现即拒绝 */
export const ABOUT_V21_SECTION_KINDS: readonly AboutSectionKind[] = ['work']
/** 自定义栏目 id 只使用小写字母、数字与连字符，保证前后端与内容包稳定引用 */
const CUSTOM_SECTION_ID = /^[a-z0-9][a-z0-9-]{0,47}$/
const ISO_DAY = /^(?:$|\d{4}-\d{2}-\d{2})$/

/** 条目链接只接受不带账号信息的 http(s) 地址；空串表示没有链接 */
const HTTP_URL = /^(?:$|https?:\/\/[^\s/@]+(?:\/[^\s]*)?$)/
/** 支持方式的图片：站内路径或 https 地址（http 图片会被浏览器按混合内容拦截），空串表示没有图片 */
const IMAGE_URL = /^(?:$|\/(?!\/)[^\\\s]*$|https:\/\/[^\s/@]+(?:\/[^\s]*)?$)/

export class AboutItemTranslationDto {
  @IsString() @MaxLength(120) title!: string
  @IsString() @MaxLength(1000) detail!: string
  @IsString() @MaxLength(80) period!: string
}
export class AboutItemDto {
  @IsString() @MaxLength(120) title!: string
  @IsString() @MaxLength(1000) detail!: string
  @IsString() @MaxLength(80) period!: string
  @IsBoolean() visible!: boolean
  @IsOptional() @IsString() @MaxLength(500) @Matches(HTTP_URL) url?: string
  @IsOptional() @IsObject() @ValidateNested() @Type(() => AboutItemTranslationDto) en?: AboutItemTranslationDto
}
export class AboutSectionDto {
  @IsIn(ABOUT_SECTION_KINDS) kind!: AboutSectionKind
  @IsBoolean() visible!: boolean
  /** 栏目最近更新日期 YYYY-MM-DD，用于“现在”栏目；空串表示不显示 */
  @IsOptional() @IsString() @Matches(/^(?:$|\d{4}-\d{2}-\d{2})$/) updatedAt?: string
  @IsArray()
  @ArrayMaxSize(30)
  @IsObject({ each: true })
  @ValidateNested({ each: true })
  @Type(() => AboutItemDto)
  items!: AboutItemDto[]
}
/** 自定义栏目条目在通用条目上增加可选的起止日期，列表式用它生成时间段 */
export class AboutCustomItemDto extends AboutItemDto {
  @IsOptional() @IsString() @Matches(ISO_DAY) startDate?: string
  @IsOptional() @IsString() @Matches(ISO_DAY) endDate?: string
}
export class AboutCustomSectionDto {
  @IsString() @Matches(CUSTOM_SECTION_ID) id!: string
  @IsString() @MinLength(1) @MaxLength(40) title!: string
  @IsOptional() @IsString() @MaxLength(40) titleEn?: string
  @IsIn(ABOUT_CUSTOM_LAYOUTS) layout!: AboutCustomLayout
  @IsBoolean() visible!: boolean
  /** 卡片与列表里的字段顺序；旧数据缺省时按版式默认顺序渲染 */
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(3)
  @ArrayUnique()
  @IsIn(ABOUT_CUSTOM_FIELDS, { each: true })
  fieldOrder?: AboutCustomField[]
  @IsArray()
  @ArrayMaxSize(30)
  @IsObject({ each: true })
  @ValidateNested({ each: true })
  @Type(() => AboutCustomItemDto)
  items!: AboutCustomItemDto[]
}
export class AboutTranslationDto {
  @IsString() @MaxLength(5000) introduction!: string
}
export class AboutSupportMethodDto {
  @IsString() @MaxLength(40) label!: string
  @IsString() @MaxLength(500) @Matches(HTTP_URL) url!: string
  @IsString() @MaxLength(1000) @Matches(IMAGE_URL) image!: string
}
export class AboutSupportDto {
  @IsBoolean() visible!: boolean
  @IsString() @MaxLength(300) message!: string
  @IsOptional() @IsString() @MaxLength(300) messageEn?: string
  @IsArray()
  @ArrayMaxSize(6)
  @IsObject({ each: true })
  @ValidateNested({ each: true })
  @Type(() => AboutSupportMethodDto)
  methods!: AboutSupportMethodDto[]
}
export class AboutSettingsDto {
  @IsBoolean() visible!: boolean
  @IsString() @MaxLength(5000) introduction!: string
  @IsArray()
  @ArrayMaxSize(ABOUT_SECTION_KINDS.length)
  @IsObject({ each: true })
  @ValidateNested({ each: true })
  @Type(() => AboutSectionDto)
  sections!: AboutSectionDto[]
  /** v23 自定义栏目：固定栏目之外由博主命名的栏目，展示方式独立保存 */
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(6)
  @IsObject({ each: true })
  @ValidateNested({ each: true })
  @Type(() => AboutCustomSectionDto)
  customSections?: AboutCustomSectionDto[]
  @IsOptional() @IsObject() @ValidateNested() @Type(() => AboutTranslationDto) en?: AboutTranslationDto
  /** 是否在关于页展示本站信息（运行天数与内容统计），统计从实际记录计算 */
  @IsOptional() @IsBoolean() showSiteInfo?: boolean
  @IsOptional() @IsObject() @ValidateNested() @Type(() => AboutSupportDto) support?: AboutSupportDto
}
export function emptyAbout(): AboutSettingsDto {
  return { visible: false, introduction: '', sections: [] }
}
/** 一组支持方式至少要有标签，并且有链接或图片之一才算可用 */
function usableMethods(support: AboutSupportDto) {
  return support.methods.filter((method) => method.label.trim() && (method.url || method.image))
}
/** 支持方式独立于关于页是否公开：它也出现在文章页侧栏 */
function publicSupport(support: AboutSupportDto | undefined): AboutSupportDto | undefined {
  if (!support?.visible) return undefined
  const methods = usableMethods(support)
  return methods.length ? { ...support, methods } : undefined
}
export function publicAbout(value: AboutSettingsDto | undefined): AboutSettingsDto {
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
    visible: true,
    introduction: value.introduction,
    sections: value.sections
      .filter((section) => section.visible)
      .map((section) => ({ ...section, items: section.items.filter((item) => item.visible && item.title.trim()) }))
      .filter((section) => section.items.length),
    ...(customSections.length ? { customSections } : {}),
    ...(value.en ? { en: value.en } : {}),
    ...(value.showSiteInfo ? { showSiteInfo: true } : {}),
    ...(support ? { support } : {}),
  }
}
/** 站点资料里引用的全部图片：头像、标签页图标与支持方式的收款图，供受管媒体引用登记与迁入核对 */
export function siteImageValues(values: { avatar: string; tabIcon?: string; about?: AboutSettingsDto }): string[] {
  return [
    values.avatar,
    ...(values.tabIcon ? [values.tabIcon] : []),
    ...(values.about?.support?.methods.map((method) => method.image) ?? []),
  ]
}
/** v23 才有的自定义栏目；v1–v22 内容包出现即视为未知字段 */
export function aboutUsesV23Fields(raw: unknown): boolean {
  return !!raw && typeof raw === 'object' && Object.hasOwn(raw as Record<string, unknown>, 'customSections')
}
/** v21 才有的栏目（工作履历）；v1–v20 内容包出现即视为未知字段 */
export function aboutUsesV21Fields(raw: unknown): boolean {
  if (!raw || typeof raw !== 'object') return false
  const sections = Array.isArray((raw as { sections?: unknown }).sections)
    ? ((raw as { sections: unknown[] }).sections as unknown[])
    : []
  return sections.some(
    (section) =>
      !!section &&
      typeof section === 'object' &&
      ABOUT_V21_SECTION_KINDS.includes((section as Record<string, unknown>).kind as AboutSectionKind),
  )
}
/** v1–v16 内容包的关于页不得出现 v17 字段，出现即视为未知字段 */
export function aboutUsesV17Fields(raw: unknown): boolean {
  if (!raw || typeof raw !== 'object') return false
  const about = raw as Record<string, unknown>
  if (['en', 'showSiteInfo', 'support'].some((key) => key in about)) return true
  const sections = Array.isArray(about.sections) ? (about.sections as unknown[]) : []
  return sections.some((section) => {
    if (!section || typeof section !== 'object') return false
    const value = section as Record<string, unknown>
    if ('updatedAt' in value || ABOUT_V17_SECTION_KINDS.includes(value.kind as AboutSectionKind)) return true
    const items = Array.isArray(value.items) ? (value.items as unknown[]) : []
    return items.some((item) => !!item && typeof item === 'object' && ('url' in item || 'en' in item))
  })
}
