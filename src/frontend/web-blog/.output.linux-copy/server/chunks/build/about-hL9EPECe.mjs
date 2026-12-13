import { _ as _plugin_vue_export_helper_default, a0 as useSiteSettings, u as useI18n, K as useSiteUrl, J as useStaticSite, aK as useDefaultShareImage, w as usePageSeo, ao as useJsonLd, aF as useSiteInfo, C as ClientOnly, z as ContentImage_default, s as ssrRenderList$1, x as components_default, T as Tooltip_default, ay as usePostMetadata, h as useRuntimeConfig, X as formatNumber, N as NuxtLink, aL as socialProfiles } from '../virtual/entry.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { l as localizeAbout, p as publicAbout, i as introductionSummary, c as isWebProfile, b as aboutSectionLabel } from './settings-BdavWLD5.mjs';
import { r as renderFlashMarkdown } from './flashMarkdown-BX5DFl7u.mjs';
import { u as useRelMeLinks } from './useRelMeLinks-D28OQHUM.mjs';
import { defineComponent, computed, mergeProps, withCtx, unref, createVNode, openBlock, createBlock, createCommentVNode, toDisplayString, withAsyncContext, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderClass } from 'vue/server-renderer';
import 'node:module';
import 'node:buffer';
import 'node:http';
import 'node:https';
import 'node:zlib';
import 'node:stream';
import 'node:util';
import 'node:url';
import 'node:net';
import 'node:fs';
import 'node:path';
import '../nitro/nitro.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:events';
import 'node:crypto';
import 'consola';
import 'vue-router';
import 'markdown-it';
import 'isomorphic-dompurify';
import 'node:async_hooks';
import '@iconify/utils';
import 'sitemapd/parse';
import 'ipx';
import './scrollRoot-CUX1I2dM.mjs';
import './useScrollProgress-DUwQDofy.mjs';
import './markdownLinks-CCfCTadL.mjs';
import './markdownTaskLabels-DNz5b6Nx.mjs';
import 'markdown-it-task-lists';

function externalLinkAttrs(href, identity = true) {
  if (!isWebProfile(href)) return {};
  return {
    target: "_blank",
    rel: identity ? "me noopener" : "noopener"
  };
}
var AboutHero_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "AboutHero",
  __ssrInlineRender: true,
  props: { profile: {} },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonContentImage = ContentImage_default;
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "about-hero" }, _attrs))} data-v-2b793f98>`);
      _push(ssrRenderComponent(_component_CommonContentImage, {
        src: __props.profile.avatar,
        alt: __props.profile.avatarAlt || __props.profile.name,
        class: "about-hero__avatar",
        width: "112",
        height: "112",
        format: "webp"
      }, null, _parent));
      _push(`<h1 class="about-hero__name" data-v-2b793f98>${ssrInterpolate(__props.profile.name)}</h1>`);
      if (__props.profile.bio) _push(`<p class="about-hero__bio" data-v-2b793f98>${ssrInterpolate(__props.profile.bio)}</p>`);
      else _push(`<!---->`);
      if (__props.profile.socials.length) {
        _push(`<nav class="about-hero__socials"${ssrRenderAttr("aria-label", _ctx.$t("misc.about.hero.profiles"))} data-v-2b793f98><!--[-->`);
        ssrRenderList$1(__props.profile.socials, (s, index) => {
          _push(`<a${ssrRenderAttrs(mergeProps({
            key: `${index}-${s.href}`,
            href: s.href,
            class: ["about-hero__social", { "about-hero__social--primary": s.primary }]
          }, { ref_for: true }, unref(externalLinkAttrs)(s.href)))} data-v-2b793f98>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: s.icon,
            size: "16"
          }, null, _parent));
          _push(` ${ssrInterpolate(s.label)}</a>`);
        });
        _push(`<!--]--></nav>`);
      } else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$5 = AboutHero_vue_vue_type_script_setup_true_lang_default.setup;
AboutHero_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/about/AboutHero.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var AboutHero_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(AboutHero_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-2b793f98"]]), { __name: "AboutHero" });
var AboutItemTitle_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "AboutItemTitle",
  __ssrInlineRender: true,
  props: { item: {} },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      if (__props.item.url) {
        _push(`<a${ssrRenderAttrs(mergeProps({
          href: __props.item.url,
          class: "about-item-title",
          target: "_blank",
          rel: "noopener"
        }, _attrs))} data-v-e371c830>${ssrInterpolate(__props.item.title)}`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:external-link",
          size: "12",
          class: "about-item-title__icon",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`<span class="sr-only" data-v-e371c830>${ssrInterpolate(_ctx.$t("article.markdown.newWindow"))}</span></a>`);
      } else _push(`<span${ssrRenderAttrs(_attrs)} data-v-e371c830>${ssrInterpolate(__props.item.title)}</span>`);
    };
  }
});
var _sfc_setup$4 = AboutItemTitle_vue_vue_type_script_setup_true_lang_default.setup;
AboutItemTitle_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/about/AboutItemTitle.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var AboutItemTitle_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(AboutItemTitle_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e371c830"]]), { __name: "AboutItemTitle" });
var ProfileContent_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ProfileContent",
  __ssrInlineRender: true,
  props: { value: {} },
  setup(__props) {
    const { t, locale } = useI18n();
    const siteUrl = useSiteUrl();
    const props = __props;
    const visible = computed(() => localizeAbout(publicAbout(props.value), locale.value));
    const introHtml = computed(() => renderFlashMarkdown(visible.value.introduction, {
      siteUrl,
      t
    }));
    const linkAttrs = {
      target: "_blank",
      rel: "noopener"
    };
    const formatDay = (day) => new Intl.DateTimeFormat(locale.value, {
      dateStyle: "medium",
      timeZone: "UTC"
    }).format(/* @__PURE__ */ new Date(`${day}T00:00:00Z`));
    const sectionIcons = {
      now: "lucide:compass",
      experience: "lucide:clock",
      work: "lucide:briefcase",
      skill: "lucide:zap",
      uses: "lucide:laptop",
      interest: "lucide:heart",
      reading: "lucide:book-open"
    };
    const timelineKinds = [
      "experience",
      "work",
      "now"
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_AboutItemTitle = AboutItemTitle_default;
      const _component_CommonTooltip = Tooltip_default;
      if (unref(visible).visible) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "profile-content" }, _attrs))} data-v-7219d059>`);
        if (unref(introHtml)) _push(`<div class="profile-content__intro" data-v-7219d059>${unref(introHtml) ?? ""}</div>`);
        else _push(`<!---->`);
        _push(`<!--[-->`);
        ssrRenderList$1(unref(visible).sections, (section) => {
          _push(`<section class="profile-content__section" data-v-7219d059><h2 class="profile-content__heading" data-v-7219d059>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: sectionIcons[section.kind],
            size: "18"
          }, null, _parent));
          _push(` ${ssrInterpolate(unref(aboutSectionLabel)(section.kind, unref(t)))}</h2>`);
          if (section.kind === "now" && section.updatedAt) {
            _push(`<p class="profile-content__updated" data-v-7219d059>`);
            _push(ssrRenderComponent(_component_Icon, {
              name: "lucide:calendar-clock",
              size: "14"
            }, null, _parent));
            _push(`<time${ssrRenderAttr("datetime", section.updatedAt)} data-v-7219d059>${ssrInterpolate(unref(t)("misc.about.now.updated", { date: formatDay(section.updatedAt) }))}</time></p>`);
          } else _push(`<!---->`);
          if (timelineKinds.includes(section.kind)) {
            _push(`<ol class="profile-timeline" data-v-7219d059><!--[-->`);
            ssrRenderList$1(section.items, (item, index) => {
              _push(`<li class="profile-timeline__item" data-v-7219d059><span class="profile-timeline__dot" aria-hidden="true" data-v-7219d059></span>`);
              if (item.period) _push(`<p class="profile-timeline__period" data-v-7219d059>${ssrInterpolate(item.period)}</p>`);
              else _push(`<!---->`);
              _push(`<h3 class="profile-timeline__title" data-v-7219d059>`);
              _push(ssrRenderComponent(_component_AboutItemTitle, { item }, null, _parent));
              _push(`</h3>`);
              if (item.detail) _push(`<p class="profile-content__detail" data-v-7219d059>${ssrInterpolate(item.detail)}</p>`);
              else _push(`<!---->`);
              _push(`</li>`);
            });
            _push(`<!--]--></ol>`);
          } else if (section.kind === "interest") {
            _push(`<ul class="profile-chips" data-v-7219d059><!--[-->`);
            ssrRenderList$1(section.items, (item, index) => {
              _push(`<li data-v-7219d059>`);
              _push(ssrRenderComponent(_component_CommonTooltip, {
                content: item.detail || void 0,
                disabled: !item.detail
              }, {
                default: withCtx((_, _push2, _parent2, _scopeId) => {
                  if (_push2) {
                    if (item.url) _push2(`<a${ssrRenderAttrs(mergeProps({
                      href: item.url,
                      class: "profile-chips__item profile-chips__item--link"
                    }, { ref_for: true }, linkAttrs))} data-v-7219d059${_scopeId}>${ssrInterpolate(item.title)}</a>`);
                    else _push2(`<span class="${ssrRenderClass([{ "profile-chips__item--detail": item.detail }, "profile-chips__item"])}"${ssrRenderAttr("tabindex", item.detail ? 0 : void 0)} data-v-7219d059${_scopeId}>${ssrInterpolate(item.title)}</span>`);
                  } else return [item.url ? (openBlock(), createBlock("a", mergeProps({
                    key: 0,
                    href: item.url,
                    class: "profile-chips__item profile-chips__item--link"
                  }, { ref_for: true }, linkAttrs), toDisplayString(item.title), 17, ["href"])) : (openBlock(), createBlock("span", {
                    key: 1,
                    class: ["profile-chips__item", { "profile-chips__item--detail": item.detail }],
                    tabindex: item.detail ? 0 : void 0
                  }, toDisplayString(item.title), 11, ["tabindex"]))];
                }),
                _: 2
              }, _parent));
              _push(`</li>`);
            });
            _push(`<!--]--></ul>`);
          } else {
            _push(`<ul class="profile-grid" data-v-7219d059><!--[-->`);
            ssrRenderList$1(section.items, (item, index) => {
              _push(`<li class="profile-grid__item" data-v-7219d059><div class="profile-grid__head" data-v-7219d059><h3 class="profile-grid__title" data-v-7219d059>`);
              if (section.kind === "reading") _push(ssrRenderComponent(_component_Icon, {
                class: "profile-grid__icon",
                name: "lucide:book-open",
                size: "14"
              }, null, _parent));
              else _push(`<!---->`);
              _push(ssrRenderComponent(_component_AboutItemTitle, { item }, null, _parent));
              _push(`</h3>`);
              if (item.period) _push(`<span class="profile-grid__meta" data-v-7219d059>${ssrInterpolate(item.period)}</span>`);
              else _push(`<!---->`);
              _push(`</div>`);
              if (item.detail) _push(`<p class="profile-content__detail" data-v-7219d059>${ssrInterpolate(item.detail)}</p>`);
              else _push(`<!---->`);
              _push(`</li>`);
            });
            _push(`<!--]--></ul>`);
          }
          _push(`</section>`);
        });
        _push(`<!--]--></div>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$3 = ProfileContent_vue_vue_type_script_setup_true_lang_default.setup;
ProfileContent_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/about/ProfileContent.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var ProfileContent_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ProfileContent_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-7219d059"]]), { __name: "AboutProfileContent" });
var SiteInfo_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "SiteInfo",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t, locale } = useI18n();
    const { settings } = useSiteSettings();
    const { siteStats } = ([__temp, __restore] = withAsyncContext(() => usePostMetadata()), __temp = await __temp, __restore(), __temp);
    const stats = computed(() => siteStats.value);
    const version = useRuntimeConfig().public.appVersion;
    const launchedLabel = computed(() => {
      const day = settings.value.launchedAt;
      if (!day || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return "";
      const date = new Intl.DateTimeFormat(locale.value, {
        dateStyle: "long",
        timeZone: "UTC"
      }).format(/* @__PURE__ */ new Date(`${day}T00:00:00Z`));
      return t("misc.about.siteInfo.launched", { date });
    });
    const items = computed(() => [...stats.value ? [
      {
        label: t("misc.about.siteInfo.articles"),
        value: formatNumber(stats.value.articles)
      },
      {
        label: t("misc.about.siteInfo.comments"),
        value: formatNumber(stats.value.comments)
      },
      {
        label: t("misc.about.siteInfo.tags"),
        value: formatNumber(stats.value.tags)
      },
      {
        label: t("misc.about.siteInfo.views"),
        value: stats.value.views
      }
    ] : [], ...version ? [{
      label: t("misc.about.siteInfo.version"),
      value: `v${version}`
    }] : []]);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "site-info",
        "aria-labelledby": "about-site-info-title"
      }, _attrs))} data-v-c334605b><h2 id="about-site-info-title" class="site-info__title" data-v-c334605b>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:info",
        size: "18"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("misc.about.siteInfo.title"))}</h2>`);
      if (unref(stats) || unref(launchedLabel)) {
        _push(`<p class="site-info__lead" data-v-c334605b>`);
        if (unref(stats)) _push(`<span data-v-c334605b>${ssrInterpolate(_ctx.$t("misc.about.siteInfo.days", { days: unref(formatNumber)(unref(stats).siteAgeDays) }, unref(stats).siteAgeDays))}</span>`);
        else _push(`<!---->`);
        if (unref(stats) && unref(launchedLabel)) _push(`<span aria-hidden="true" data-v-c334605b> \xB7 </span>`);
        else _push(`<!---->`);
        if (unref(launchedLabel)) _push(`<span data-v-c334605b>${ssrInterpolate(unref(launchedLabel))}</span>`);
        else _push(`<!---->`);
        _push(`</p>`);
      } else _push(`<!---->`);
      _push(`<dl class="site-info__grid" data-v-c334605b><!--[-->`);
      ssrRenderList$1(unref(items), (item) => {
        _push(`<div class="site-info__item" data-v-c334605b><dt class="site-info__label" data-v-c334605b>${ssrInterpolate(item.label)}</dt><dd class="site-info__value" data-v-c334605b>${ssrInterpolate(item.value)}</dd></div>`);
      });
      _push(`<!--]--></dl></section>`);
    };
  }
});
var _sfc_setup$2 = SiteInfo_vue_vue_type_script_setup_true_lang_default.setup;
SiteInfo_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/about/SiteInfo.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var SiteInfo_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(SiteInfo_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-c334605b"]]), { __name: "AboutSiteInfo" });
var ContactCards_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ContactCards",
  __ssrInlineRender: true,
  props: {
    contacts: {},
    guestbook: { type: Boolean }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_NuxtLink = NuxtLink;
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "contact-cards",
        "aria-labelledby": "about-contact-title"
      }, _attrs))} data-v-2d57da32><h2 id="about-contact-title" class="contact-cards__title" data-v-2d57da32>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:send",
        size: "18"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("misc.about.contact.title"))}</h2><div class="contact-cards__grid" data-v-2d57da32><!--[-->`);
      ssrRenderList$1(__props.contacts, (c, index) => {
        _push(`<a${ssrRenderAttrs(mergeProps({
          key: `${index}-${c.href}`,
          href: c.href,
          class: "contact-cards__item"
        }, { ref_for: true }, unref(externalLinkAttrs)(c.href)))} data-v-2d57da32><div class="contact-cards__icon" data-v-2d57da32>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: c.icon,
          size: "20"
        }, null, _parent));
        _push(`</div><div class="contact-cards__text" data-v-2d57da32><p class="contact-cards__type" data-v-2d57da32>${ssrInterpolate(c.type)}</p><p class="contact-cards__value" data-v-2d57da32>${ssrInterpolate(c.value)}</p></div></a>`);
      });
      _push(`<!--]-->`);
      if (__props.guestbook) _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/guestbook",
        class: "contact-cards__item"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="contact-cards__icon" data-v-2d57da32${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:message-square",
              size: "20"
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="contact-cards__text" data-v-2d57da32${_scopeId}><p class="contact-cards__type" data-v-2d57da32${_scopeId}>${ssrInterpolate(_ctx.$t("misc.about.contact.guestbook"))}</p><p class="contact-cards__value" data-v-2d57da32${_scopeId}>${ssrInterpolate(_ctx.$t("misc.about.contact.guestbookValue"))}</p></div>`);
          } else return [createVNode("div", { class: "contact-cards__icon" }, [createVNode(_component_Icon, {
            name: "lucide:message-square",
            size: "20"
          })]), createVNode("div", { class: "contact-cards__text" }, [createVNode("p", { class: "contact-cards__type" }, toDisplayString(_ctx.$t("misc.about.contact.guestbook")), 1), createVNode("p", { class: "contact-cards__value" }, toDisplayString(_ctx.$t("misc.about.contact.guestbookValue")), 1)])];
        }),
        _: 1
      }, _parent));
      else _push(`<!---->`);
      _push(`</div></section>`);
    };
  }
});
var _sfc_setup$1 = ContactCards_vue_vue_type_script_setup_true_lang_default.setup;
ContactCards_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/about/ContactCards.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ContactCards_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ContactCards_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-2d57da32"]]), { __name: "AboutContactCards" });
var about_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "about",
  __ssrInlineRender: true,
  setup(__props) {
    const { settings } = useSiteSettings();
    const { t, locale } = useI18n();
    const siteUrl = useSiteUrl();
    const staticSite = useStaticSite();
    const profileImage = useDefaultShareImage();
    const about = computed(() => localizeAbout(publicAbout(settings.value.about), locale.value));
    const aboutDescription = computed(() => introductionSummary(about.value.introduction) || settings.value.ownerTitle || settings.value.description);
    usePageSeo({
      title: () => t("misc.about.page.title"),
      shareTitle: () => t("misc.about.page.shareTitle", { name: settings.value.name }),
      description: () => aboutDescription.value,
      type: "profile",
      image: () => profileImage.value?.url,
      imageAlt: () => profileImage.value?.alt,
      imageCard: "summary"
    });
    useRelMeLinks();
    useJsonLd("profile", () => {
      const sameAs = socialProfiles(settings.value.socials);
      const name = settings.value.ownerName || settings.value.name;
      return {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url: `${siteUrl}/about`,
        name: t("misc.about.page.shareTitle", { name: settings.value.name }),
        inLanguage: locale.value,
        ...settings.value.updatedAt ? { dateModified: settings.value.updatedAt } : {},
        mainEntity: {
          "@type": "Person",
          "@id": `${siteUrl}/#person`,
          name,
          url: `${siteUrl}/about`,
          ...settings.value.name && settings.value.name !== name ? { alternateName: settings.value.name } : {},
          ...aboutDescription.value ? { description: aboutDescription.value } : {},
          ...settings.value.ownerTitle ? { jobTitle: settings.value.ownerTitle } : {},
          ...profileImage.value ? { image: profileImage.value.url } : {},
          ...sameAs.length ? { sameAs } : {}
        }
      };
    });
    const { ownerCard } = useSiteInfo();
    const profile = computed(() => ({
      name: ownerCard.value.name,
      avatar: ownerCard.value.avatar || "/avatar.svg",
      avatarAlt: ownerCard.value.avatarAlt ?? "",
      bio: ownerCard.value.title,
      socials: ownerCard.value.socials.filter((link) => isWebProfile(link.href))
    }));
    const contacts = computed(() => ownerCard.value.socials.filter((link) => !isWebProfile(link.href)).map((link) => ({
      icon: link.icon,
      type: link.label,
      value: link.href.replace(/^mailto:/, ""),
      href: link.href
    })));
    const guestbook = computed(() => !staticSite && (settings.value.navigation ?? []).some((item) => item.type === "route" && item.key === "guestbook" && item.visible));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_AboutHero = AboutHero_default;
      const _component_AboutProfileContent = ProfileContent_default;
      const _component_AboutSiteInfo = SiteInfo_default;
      const _component_AboutContactCards = ContactCards_default;
      const _component_ClientOnly = ClientOnly;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "main-inner" }, _attrs))} data-v-2e2b77ce>`);
      _push(ssrRenderComponent(_component_CommonCustomScrollbar, {
        class: "about-body",
        "viewport-class": "about-viewport",
        "show-back-to-top": false,
        primary: ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AboutHero, { profile: unref(profile) }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_AboutProfileContent, { value: unref(settings).about }, null, _parent2, _scopeId));
            if (unref(about).showSiteInfo) _push2(ssrRenderComponent(_component_AboutSiteInfo, null, null, _parent2, _scopeId));
            else _push2(`<!---->`);
            if (unref(contacts).length || unref(guestbook)) _push2(ssrRenderComponent(_component_AboutContactCards, {
              contacts: unref(contacts),
              guestbook: unref(guestbook)
            }, null, _parent2, _scopeId));
            else _push2(`<!---->`);
          } else return [
            createVNode(_component_AboutHero, { profile: unref(profile) }, null, 8, ["profile"]),
            createVNode(_component_AboutProfileContent, { value: unref(settings).about }, null, 8, ["value"]),
            unref(about).showSiteInfo ? (openBlock(), createBlock(_component_AboutSiteInfo, { key: 0 })) : createCommentVNode("", true),
            unref(contacts).length || unref(guestbook) ? (openBlock(), createBlock(_component_AboutContactCards, {
              key: 1,
              contacts: unref(contacts),
              guestbook: unref(guestbook)
            }, null, 8, ["contacts", "guestbook"])) : createCommentVNode("", true)
          ];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</div>`);
    };
  }
});
var _sfc_setup = about_vue_vue_type_script_setup_true_lang_default.setup;
about_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/about.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var about_default = /* @__PURE__ */ _plugin_vue_export_helper_default(about_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-2e2b77ce"]]);

export { about_default as default };
//# sourceMappingURL=about-hL9EPECe.mjs.map
