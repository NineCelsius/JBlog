/**
 * @file aboutPage.test.ts
 * @description 关于页回归：公开过滤与英文回退、简介摘要、三方合并保留新字段、恢复副本校验，
 *              以及简介 Markdown、条目链接、“现在”栏目、rel="me"、联系卡片与支持方式卡片的渲染
 */
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { effectScope, reactive, ref, toRaw } from 'vue'
import { describe, expect, it } from 'vitest'
import AboutCustomSection from '../../app/components/about/AboutCustomSection.vue'
import AboutHero from '../../app/components/about/AboutHero.vue'
import ContactCards from '../../app/components/about/ContactCards.vue'
import DonateCard from '../../app/components/about/DonateCard.vue'
import ProfileContent from '../../app/components/about/ProfileContent.vue'
import AboutItemFields from '../../app/components/admin/AboutItemFields.vue'
import AboutSupportFields from '../../app/components/admin/AboutSupportFields.vue'
import AdminClipPathTabs from '../../app/components/admin/ClipPathTabs.vue'
import { useAboutSectionTabs } from '../../app/composables/useAboutSectionTabs'
import { isAboutSettings, mergeAbout } from '../../app/features/about/editor'
import { externalLinkAttrs } from '../../app/features/about/links'
import {
  emptyCustomSection,
  introductionSummary,
  localizeAbout,
  publicAbout,
  publicSupport,
} from '../../app/features/about/settings'
import type {
  AboutCustomSection as AboutCustomSectionValue,
  AboutItem,
  AboutSettings,
} from '../../app/features/about/types'
import type { Translate } from '../../app/utils/format'

const about = (): AboutSettings => ({
  visible: true,
  introduction: '你好，我是**林间**。这里记录 [Web 技术](https://example.org/web)。',
  en: { introduction: 'Hi, I am **Lin**.' },
  showSiteInfo: true,
  support: {
    visible: true,
    message: '请我喝杯咖啡',
    methods: [
      { label: 'Ko-fi', url: 'https://ko-fi.com/x', image: '' },
      { label: '空', url: '', image: '' },
    ],
  },
  sections: [
    {
      kind: 'now',
      visible: true,
      updatedAt: '2026-11-01',
      items: [
        {
          title: '整理博客',
          detail: '',
          period: '',
          visible: true,
          en: { title: 'Tidying the blog', detail: '', period: '' },
        },
      ],
    },
    {
      kind: 'uses',
      visible: true,
      items: [
        {
          title: 'MacBook Air',
          detail: '',
          period: '电脑',
          visible: true,
          url: 'https://apple.com/',
        },
      ],
    },
    {
      kind: 'reading',
      visible: false,
      items: [{ title: '未公开', detail: '', period: '', visible: true }],
    },
  ],
})

const custom = (layout: AboutCustomSectionValue['layout'] = 'card'): AboutCustomSectionValue => ({
  id: 'podcast',
  title: '播客',
  titleEn: 'Podcast',
  layout,
  visible: true,
  items: [
    {
      title: '第一期',
      detail: '聊博客',
      period: '',
      visible: true,
      startDate: '2024-01-01',
      ...(layout === 'list' ? { endDate: '2024-02-01' } : {}),
      en: { title: 'Episode one', detail: '', period: '' },
    },
  ],
})

const translate = ((key: string) => key) as unknown as Translate
const mergeTools = () => {
  const conflicts: string[] = []
  const equal = (left: unknown, right: unknown) => JSON.stringify(left) === JSON.stringify(right)
  const choose = <T>(before: T, input: T, latest: T, path: string): T => {
    if (equal(input, before)) return latest
    if (!equal(latest, before) && !equal(latest, input)) conflicts.push(path)
    return input
  }
  return { conflicts, choose, equal }
}

describe('关于页纯逻辑', () => {
  it('公开过滤剔除隐藏栏目与不可用的支持方式；未公开资料时支持方式仍保留', () => {
    const value = publicAbout(about())
    expect(value.sections.map((section) => section.kind)).toEqual(['now', 'uses'])
    expect(value.support?.methods.map((method) => method.label)).toEqual(['Ko-fi'])
    const hidden = publicAbout({ ...about(), visible: false })
    expect(hidden.sections).toEqual([])
    // 基础（now）栏目始终公开：栏目显隐开关关闭时仍在公开数据里
    const sections = about().sections.map((section) =>
      section.kind === 'now' ? { ...section, visible: false } : section,
    )
    expect(publicAbout({ ...about(), sections }).sections.map((section) => section.kind)).toEqual(['now', 'uses'])
    expect(hidden.support?.methods).toHaveLength(1)
    expect(
      publicSupport({
        visible: false,
        message: '',
        methods: about().support!.methods,
      }),
    ).toBeUndefined()
  })

  it('英文界面逐字段回退到中文，其他语言原样', () => {
    const value = localizeAbout(publicAbout(about()), 'en')
    expect(value.introduction).toBe('Hi, I am **Lin**.')
    expect(value.sections[0]!.items[0]!.title).toBe('Tidying the blog')
    expect(value.sections[1]!.items[0]!.title).toBe('MacBook Air')
    expect(value.support?.message).toBe('请我喝杯咖啡')
    expect(localizeAbout(about(), 'zh-CN')).toEqual(about())
  })

  it('简介摘要去掉 Markdown 记号并截到第一句', () => {
    expect(introductionSummary(about().introduction)).toBe('你好，我是林间。')
    expect(introductionSummary('x'.repeat(200))).toHaveLength(160)
    expect(introductionSummary('')).toBe('')
  })

  it('只有网页主页带 rel="me" 与新标签打开', () => {
    expect(externalLinkAttrs('https://github.com/x')).toEqual({
      target: '_blank',
      rel: 'me noopener',
    })
    expect(externalLinkAttrs('mailto:a@example.org')).toEqual({})
  })

  it('三方合并保留英文资料、本站信息开关与支持方式，并报告冲突', () => {
    const base = about()
    const local = {
      ...about(),
      showSiteInfo: false,
      en: { introduction: 'Local' },
    }
    const server = {
      ...about(),
      en: { introduction: 'Server' },
      support: { ...base.support!, message: '服务器' },
    }
    const { conflicts, choose, equal } = mergeTools()
    const merged = mergeAbout({ base, local, server }, { choose, equal, conflicts })
    expect(merged.showSiteInfo).toBe(false)
    expect(merged.support?.message).toBe('服务器')
    expect(merged.en).toEqual({ introduction: 'Local' })
    expect(conflicts).toEqual(['about.en'])
  })

  it('恢复副本接受新字段并拒绝超长或错误类型', () => {
    expect(isAboutSettings(about())).toBe(true)
    expect(isAboutSettings({ ...about(), showSiteInfo: 'yes' as never })).toBe(false)
    expect(isAboutSettings({ ...about(), en: { introduction: 'x'.repeat(5001) } })).toBe(false)
    expect(
      isAboutSettings({
        ...about(),
        support: {
          ...about().support!,
          methods: Array(7).fill(about().support!.methods[0]),
        },
      }),
    ).toBe(false)
  })

  it('自定义栏目按显隐和条目过滤，英文界面回退栏目名与条目字段', () => {
    const value = {
      ...about(),
      customSections: [custom('list'), { ...custom('tag'), id: 'hidden', visible: false }],
    }
    const publicValue = publicAbout(value)
    expect(publicValue.customSections?.map((section) => section.id)).toEqual(['podcast'])
    expect(publicValue.customSections?.[0]?.items).toHaveLength(1)
    const localized = localizeAbout(publicValue, 'en')
    expect(localized.customSections?.[0]?.title).toBe('Podcast')
    expect(localized.customSections?.[0]?.items[0]?.title).toBe('Episode one')
    expect(localized.customSections?.[0]?.items[0]?.detail).toBe('聊博客')
    const noItems = publicAbout({
      ...value,
      customSections: [{ ...custom('tag'), items: [] }],
    })
    expect(noItems.customSections).toBeUndefined()
  })

  it('自定义栏目按稳定 id 三方合并，新增栏目保留并排在后面', () => {
    const base = { ...about(), customSections: [custom('card')] }
    const local = {
      ...about(),
      customSections: [
        {
          ...custom('card'),
          title: '播客与视频',
          items: [{ ...custom('card').items[0]!, detail: '本地修改' }],
        },
        { ...custom('tag'), id: 'travel', title: '旅行' },
      ],
    }
    const server = { ...about(), customSections: [custom('card')] }
    const { conflicts, choose, equal } = mergeTools()
    const merged = mergeAbout({ base, local, server }, { choose, equal, conflicts })
    expect(merged.customSections?.map((section) => section.id)).toEqual(['podcast', 'travel'])
    expect(merged.customSections?.[0]?.title).toBe('播客与视频')
    expect(merged.customSections?.[0]?.items[0]?.detail).toBe('本地修改')
    expect(conflicts).toEqual([])
  })

  it('恢复副本校验自定义栏目数量、id 唯一、布局与日期范围', () => {
    const section = custom('list')
    expect(isAboutSettings({ ...about(), customSections: [section] })).toBe(true)
    expect(
      isAboutSettings({
        ...about(),
        customSections: [section, { ...section, title: '重复 id' }],
      }),
    ).toBe(false)
    expect(
      isAboutSettings({
        ...about(),
        customSections: Array(7)
          .fill(section)
          .map((item, index) => ({
            ...item,
            id: `custom-${index}`,
            title: `栏目 ${index}`,
          })),
      }),
    ).toBe(false)
    expect(
      isAboutSettings({
        ...about(),
        customSections: [{ ...section, layout: 'masonry' as never }],
      }),
    ).toBe(false)
    expect(
      isAboutSettings({
        ...about(),
        customSections: [
          {
            ...section,
            items: [
              {
                ...section.items[0]!,
                startDate: '2024-02-01',
                endDate: '2024-01-01',
              },
            ],
          },
        ],
      }),
    ).toBe(false)
  })

  it('未公开且无条目的栏目不进标签栏，可从收起的空栏目临时展开', () => {
    const value = ref<AboutSettings>({
      visible: true,
      introduction: '',
      sections: [
        { kind: 'now', visible: true, items: [] },
        { kind: 'experience', visible: false, items: [] },
        { kind: 'skill', visible: true, items: [] },
        { kind: 'reading', visible: false, items: [custom().items[0]!] },
      ],
      customSections: [
        {
          ...custom('card'),
          id: 'empty-custom',
          title: '空栏目',
          visible: false,
          items: [],
        },
        {
          ...custom('tag'),
          id: 'kept',
          title: '保留栏目',
          visible: true,
          items: [],
        },
        {
          ...custom('list'),
          id: 'hidden-with-item',
          title: '未公开但有条目',
          visible: false,
        },
      ],
    })
    const scope = effectScope()
    const state = scope.run(() => useAboutSectionTabs(value, translate))!
    expect(state.tabItems.value.map((item) => item.value)).toEqual([
      'now',
      'skill',
      'reading',
      'custom:kept',
      'custom:hidden-with-item',
    ])
    expect(state.activeTab.value).toBe('now')
    expect(state.hiddenEmptyItems.value.map((item) => item.value)).toEqual(['experience', 'custom:empty-custom'])
    state.revealHiddenTab('experience')
    expect(state.activeTab.value).toBe('experience')
    expect(state.tabItems.value.map((item) => item.value)).toContain('experience')
    expect(state.hiddenEmptyItems.value.map((item) => item.value)).toEqual(['custom:empty-custom'])
    scope.stop()
  })

  it('新建栏目默认公开，保存后立即进入标签栏并保持选中', () => {
    const value = ref<AboutSettings>({
      visible: true,
      introduction: '',
      sections: [{ kind: 'now', visible: true, items: [] }],
    })
    const scope = effectScope()
    const state = scope.run(() => useAboutSectionTabs(value, translate))!
    const section = emptyCustomSection('card', 'fresh')
    expect(section.visible).toBe(true)
    section.title = '新栏目'
    state.saveCustom(section)
    expect(state.activeTab.value).toBe('custom:fresh')
    expect(state.tabItems.value.map((item) => item.value)).toContain('custom:fresh')
    expect(state.hiddenEmptyItems.value.map((item) => item.value)).not.toContain('custom:fresh')
    // 即使随后关掉公开开关，本次会话仍保留标签，避免选中项指向不存在的标签
    section.visible = false
    state.saveCustom(section)
    expect(state.activeTab.value).toBe('custom:fresh')
    expect(state.tabItems.value.map((item) => item.value)).toContain('custom:fresh')
    scope.stop()
  })

  it('弹窗里的响应式栏目保存后能冻结成请求正文', () => {
    const value = ref<AboutSettings>({
      visible: true,
      introduction: '',
      sections: [{ kind: 'now', visible: true, items: [] }],
    })
    const scope = effectScope()
    const state = scope.run(() => useAboutSectionTabs(value, translate))!
    const section = reactive({
      id: 'proxy-test',
      title: '标签栏目测试',
      layout: 'tag' as const,
      visible: true,
      items: [{ title: '标签测试1', detail: '123', period: '', visible: true }],
    })
    state.saveCustom(section)
    expect(() => structuredClone(toRaw(value.value))).not.toThrow()
    expect(state.activeCustom.value?.items[0]?.detail).toBe('123')
    scope.stop()
  })
})

describe('关于页组件', () => {
  it('简介按 Markdown 渲染并净化，条目链接新窗口打开，“现在”显示更新日期', async () => {
    const value = about()
    value.introduction += '<script>alert(1)</script>'
    const wrapper = await mountSuspended(ProfileContent, { props: { value } })
    const intro = wrapper.find('.profile-content__intro')
    expect(intro.find('strong').text()).toBe('林间')
    expect(intro.html()).not.toContain('<script>')
    expect(wrapper.find('.profile-content__updated time').attributes('datetime')).toBe('2026-11-01')
    const link = wrapper.find('a.about-item-title')
    expect(link.attributes('href')).toBe('https://apple.com/')
    expect(link.attributes('target')).toBe('_blank')
    expect(wrapper.text()).toContain('装备与工具')
    expect(wrapper.text()).not.toContain('未公开')
    wrapper.unmount()
  })

  it('自定义栏目按卡片、列表与标签渲染，列表缺结束日期显示至今', async () => {
    const list = {
      ...custom('list'),
      title: '旅行',
      items: [{ ...custom('list').items[0]!, endDate: undefined }],
    }
    const listWrapper = await mountSuspended(AboutCustomSection, {
      props: { section: list },
    })
    expect(listWrapper.find('.profile-timeline').exists()).toBe(true)
    expect(listWrapper.text()).toContain('至今')
    listWrapper.unmount()

    const cardWrapper = await mountSuspended(AboutCustomSection, {
      props: { section: custom('card') },
    })
    expect(cardWrapper.find('.profile-grid').exists()).toBe(true)
    expect(cardWrapper.text()).toContain('聊博客')
    cardWrapper.unmount()

    const tagWrapper = await mountSuspended(AboutCustomSection, {
      props: {
        section: {
          ...custom('tag'),
          items: [{ ...custom('tag').items[0]!, url: 'https://example.org' }],
        },
      },
    })
    expect(tagWrapper.find('.profile-chips').exists()).toBe(true)
    expect(tagWrapper.find('a.profile-chips__item').attributes('href')).toBe('https://example.org')
    tagWrapper.unmount()
  })

  it('自定义栏目按保存的字段顺序渲染，卡片与列表各自保持默认版式', async () => {
    const listWrapper = await mountSuspended(AboutCustomSection, {
      props: {
        section: {
          ...custom('list'),
          fieldOrder: ['title', 'period', 'detail'],
        },
      },
    })
    const listFields = listWrapper
      .find('.profile-timeline__item')
      .element.children
    expect(listFields[1]?.classList.contains('profile-timeline__title')).toBe(true)
    expect(listFields[2]?.classList.contains('profile-timeline__period')).toBe(true)
    listWrapper.unmount()

    const cardWrapper = await mountSuspended(AboutCustomSection, {
      props: {
        section: {
          ...custom('card'),
          fieldOrder: ['detail', 'title', 'period'],
        },
      },
    })
    const stack = cardWrapper.find('.profile-grid__stack')
    expect(stack.exists()).toBe(true)
    expect(stack.element.children[0]?.classList.contains('custom-section__detail')).toBe(true)
    expect(stack.element.children[1]?.classList.contains('profile-grid__title')).toBe(true)
    cardWrapper.unmount()
  })

  it('Hero 不渲染空头衔，网页主页声明 rel="me" 并可换行', async () => {
    const wrapper = await mountSuspended(AboutHero, {
      props: {
        profile: {
          name: '林间',
          avatar: '/avatar.svg',
          avatarAlt: '林间的头像',
          bio: '',
          socials: [
            {
              icon: 'lucide:github',
              label: 'GitHub',
              href: 'https://github.com/x',
            },
          ],
        },
      },
    })
    expect(wrapper.find('.about-hero__bio').exists()).toBe(false)
    expect(wrapper.find('nav a').attributes('rel')).toBe('me noopener')
    expect(wrapper.html()).toContain('林间的头像')
    wrapper.unmount()
  })

  it('联系卡片标题为 h2，邮箱不在新标签打开，可显示留言板入口', async () => {
    const wrapper = await mountSuspended(ContactCards, {
      props: {
        contacts: [
          {
            icon: 'lucide:mail',
            type: '邮箱',
            value: 'a@example.org',
            href: 'mailto:a@example.org',
          },
        ],
        guestbook: true,
      },
    })
    expect(wrapper.find('h2').exists()).toBe(true)
    expect(wrapper.find('a[href^="mailto:"]').attributes('target')).toBeUndefined()
    expect(wrapper.find('a[href="/guestbook"]').exists()).toBe(true)
    wrapper.unmount()
  })

  it('支持方式未开启时卡片不渲染，开启后列出可用方式', async () => {
    const { settings } = useSiteSettings()
    const previous = settings.value.about
    try {
      settings.value.about = { visible: true, introduction: '', sections: [] }
      const hidden = await mountSuspended(DonateCard)
      expect(hidden.find('.donate-card').exists()).toBe(false)
      hidden.unmount()
      settings.value.about = about()
      const shown = await mountSuspended(DonateCard)
      expect(shown.find('.donate-card__desc').text()).toBe('请我喝杯咖啡')
      expect(shown.findAll('.donate-card__method')).toHaveLength(1)
      expect(shown.find('.donate-card__link').attributes('href')).toBe('https://ko-fi.com/x')
      shown.unmount()
    } finally {
      settings.value.about = previous
    }
  })

  it('后台条目表单：清空英文与链接时删除字段，书单的补充字段标为作者', async () => {
    const item: AboutItem = {
      title: '设计心理学',
      detail: '',
      period: '',
      visible: true,
    }
    const wrapper = await mountSuspended(AboutItemFields, {
      props: {
        modelValue: item,
        kind: 'reading',
        'onUpdate:modelValue': () => {},
      },
    })
    expect(wrapper.text()).toContain('作者')
    const inputs = wrapper.findAll('input')
    await inputs[2]!.setValue('https://example.org/book')
    expect(item.url).toBe('https://example.org/book')
    await inputs[2]!.setValue('')
    expect('url' in item).toBe(false)
    await inputs[3]!.setValue('The Design of Everyday Things')
    expect(item.en).toEqual({
      title: 'The Design of Everyday Things',
      detail: '',
      period: '',
    })
    await inputs[3]!.setValue('')
    expect('en' in item).toBe(false)
    wrapper.unmount()
  })

  it('后台支持方式：从媒体库选择收款码回填对应方式，可移除图片', async () => {
    const support = reactive({
      visible: true,
      message: '',
      methods: [
        { label: '微信', url: '', image: '' },
        { label: 'Ko-fi', url: 'https://ko-fi.com/x', image: '' },
      ],
    })
    const wrapper = await mountSuspended(AboutSupportFields, {
      props: { modelValue: support, 'onUpdate:modelValue': () => {} },
    })
    await wrapper.find('button[aria-label="为Ko-fi从媒体库选择收款码"]').trigger('click')
    const picker = wrapper.findComponent({ name: 'AdminMediaPicker' })
    expect(picker.props('open')).toBe(true)
    picker.vm.$emit('selected', {
      id: 'a1111111-1111-4111-8111-111111111111',
      url: '/api/v1/media/a1111111-1111-4111-8111-111111111111.webp',
    })
    await wrapper.vm.$nextTick()
    expect(support.methods[0]!.image).toBe('')
    expect(support.methods[1]!.image).toBe('/api/v1/media/a1111111-1111-4111-8111-111111111111.webp')
    expect(wrapper.find('img.about-support__thumb').attributes('src')).toBe(support.methods[1]!.image)
    await wrapper.find('button[aria-label="移除Ko-fi的收款码图片"]').trigger('click')
    expect(support.methods[1]!.image).toBe('')
    wrapper.unmount()
  })

  it('栏目标签选中时文案只渲染一次，图标与文字共用同一胶囊', async () => {
    const wrapper = await mountSuspended(AdminClipPathTabs, {
      props: {
        items: [
          { value: 'now', label: '基础', icon: 'lucide:clock' },
          { value: 'custom:cert', label: '证书', icon: 'lucide:tags' },
        ],
        modelValue: 'now',
        ariaLabel: '关于页栏目',
      },
      global: { stubs: { Icon: true } },
    })
    const triggers = wrapper.findAll('.clip-tabs__trigger')
    expect(triggers[0]!.text()).toBe('基础')
    expect(triggers[0]!.classes()).toContain('clip-tabs__trigger--current')
    expect(wrapper.find('.clip-tabs__selected').exists()).toBe(false)
    wrapper.unmount()
  })
})
