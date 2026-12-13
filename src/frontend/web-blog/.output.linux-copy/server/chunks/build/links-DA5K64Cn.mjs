import { _ as _plugin_vue_export_helper_default, u as useI18n, k as useRoute, c as useRouter, G as useLayoutTheme, w as usePageSeo, S as StateBlock_default, x as components_default, J as useStaticSite, aM as SearchBox_default, a0 as useSiteSettings, d as useNuxtApp, h as useRuntimeConfig, e as currentTranslate, f as useState, M as usePublicReadData, s as ssrRenderList$1 } from '../virtual/entry.mjs';
import { I as ImageFrame_default } from './ImageFrame-CjeLd5cK.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { u as useLinkRepository } from './useLinkRepository-CDa85Vfc.mjs';
import { b as linkApplicationLimits, u as useLinkApplicationRepository, e as emptyLinkApplication, c as linkApplicationValid, t as trimLinkApplication } from './application-D_U53m-2.mjs';
import { l as linkQuery } from './query-RT5iZveu.mjs';
import { P as PageFrame_default } from './PageFrame-DQ7VBdN0.mjs';
import { P as PageHeader_default } from './PageHeader-BBJkjLrt.mjs';
import { T as ThemeSidebarPortal_default, R as RightSidebar_default } from './RightSidebar-B-N1roQF.mjs';
import { u as usePageRequestScope } from './usePageRequestScope-CR0pXGSn.mjs';
import { S as SubmissionTrap_default, u as useVisitorSubmissionForm } from './useVisitorSubmissionForm-0APDH4Rq.mjs';
import { defineComponent, computed, withAsyncContext, ref, mergeProps, withCtx, unref, createVNode, openBlock, createBlock, createCommentVNode, createTextVNode, toDisplayString, isRef, onScopeDispose, watch, useId, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderClass, ssrInterpolate, ssrRenderAttrs, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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
import './apiError-ow5lDKtu.mjs';

var LinkToolbar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "LinkToolbar",
  __ssrInlineRender: true,
  props: {
    featured: {},
    page: {},
    total: {},
    stale: { type: Boolean },
    ready: { type: Boolean },
    filtered: { type: Boolean }
  },
  emits: ["change"],
  setup(__props) {
    const options = [
      {
        value: "",
        label: "interaction.links.filterAll"
      },
      {
        value: "true",
        label: "interaction.links.filterFeatured"
      },
      {
        value: "false",
        label: "interaction.links.filterOthers"
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "link-toolbar" }, _attrs))} data-v-676fa4c6><div class="link-toolbar__filter" role="group"${ssrRenderAttr("aria-label", _ctx.$t("interaction.links.featuredFilterLabel"))} data-v-676fa4c6><!--[-->`);
      ssrRenderList$1(options, (option) => {
        _push(`<button type="button" class="${ssrRenderClass([{ "link-toolbar__option--active": (__props.featured ?? "") === option.value }, "link-toolbar__option"])}"${ssrRenderAttr("aria-pressed", (__props.featured ?? "") === option.value)}${ssrIncludeBooleanAttr(!__props.ready) ? " disabled" : ""} data-v-676fa4c6>${ssrInterpolate(_ctx.$t(option.label))}</button>`);
      });
      _push(`<!--]--></div>`);
      if (__props.stale) _push(`<p role="status" class="link-toolbar__result" data-v-676fa4c6>${ssrInterpolate(_ctx.$t("interaction.links.stale"))}</p>`);
      else if (__props.total !== null) _push(`<p role="status" class="link-toolbar__result" data-v-676fa4c6>${ssrInterpolate(_ctx.$t("interaction.links.summary", {
        total: __props.total,
        page: __props.page
      }, __props.total))}</p>`);
      else _push(`<!---->`);
      if (__props.filtered) {
        _push(`<button type="button" class="link-toolbar__clear"${ssrIncludeBooleanAttr(!__props.ready) ? " disabled" : ""} data-v-676fa4c6>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:x",
          size: "14",
          "aria-hidden": "true"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("interaction.links.clearFilters"))}</button>`);
      } else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$10 = LinkToolbar_vue_vue_type_script_setup_true_lang_default.setup;
LinkToolbar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/link/LinkToolbar.vue");
  return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
var LinkToolbar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(LinkToolbar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-676fa4c6"]]), { __name: "LinkToolbar" });
var LinkCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "LinkCard",
  __ssrInlineRender: true,
  props: { link: {} },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonImageFrame = ImageFrame_default;
      const _component_Icon = components_default;
      _push(`<article${ssrRenderAttrs(mergeProps({
        class: ["link-card", { "link-card--featured": __props.link.isFeatured }],
        "data-link-id": __props.link.id
      }, _attrs))} data-v-3f265688><div class="link-card__logo" data-v-3f265688>`);
      if (__props.link.avatar) _push(ssrRenderComponent(_component_CommonImageFrame, {
        src: __props.link.avatar,
        alt: __props.link.name,
        width: __props.link.width ?? 64,
        height: __props.link.height ?? 64,
        fit: "contain",
        compact: ""
      }, null, _parent));
      else {
        _push(`<div class="link-card__placeholder" role="img"${ssrRenderAttr("aria-label", _ctx.$t("interaction.linkCard.noImage"))} data-v-3f265688>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:globe",
          size: "22"
        }, null, _parent));
        _push(`</div>`);
      }
      _push(`</div><div class="link-card__body" data-v-3f265688><h2 class="link-card__heading" data-v-3f265688><a class="link-card__name"${ssrRenderAttr("href", __props.link.url)} target="_blank" rel="noopener noreferrer" data-v-3f265688>${ssrInterpolate(__props.link.name)}</a>`);
      if (__props.link.isFeatured) _push(`<span class="link-card__featured" data-v-3f265688>${ssrInterpolate(_ctx.$t("interaction.linkCard.featured"))}</span>`);
      else _push(`<!---->`);
      _push(`</h2><p class="link-card__desc" data-v-3f265688>${ssrInterpolate(__props.link.description || _ctx.$t("interaction.linkCard.noDescription"))}</p><p class="link-card__domain" data-v-3f265688>${ssrInterpolate(__props.link.domain)}</p></div>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:arrow-up-right",
        size: "16",
        class: "link-card__external",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`</article>`);
    };
  }
});
var _sfc_setup$9 = LinkCard_vue_vue_type_script_setup_true_lang_default.setup;
LinkCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/link/LinkCard.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var LinkCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(LinkCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-3f265688"]]), { __name: "LinkCard" });
var LinkGrid_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "LinkGrid",
  __ssrInlineRender: true,
  props: { links: {} },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_LinkCard = LinkCard_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "link-grid" }, _attrs))} data-v-bf8deddd><!--[-->`);
      ssrRenderList$1(__props.links, (link) => {
        _push(ssrRenderComponent(_component_LinkCard, {
          key: link.id,
          link
        }, null, _parent));
      });
      _push(`<!--]--></div>`);
    };
  }
});
var _sfc_setup$8 = LinkGrid_vue_vue_type_script_setup_true_lang_default.setup;
LinkGrid_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/link/LinkGrid.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var LinkGrid_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(LinkGrid_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-bf8deddd"]]), { __name: "LinkGrid" });
var PAGE_SIZE = 12;
var LinkPagination_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "LinkPagination",
  __ssrInlineRender: true,
  props: {
    page: {},
    total: {},
    disabled: { type: Boolean }
  },
  emits: ["change"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<nav${ssrRenderAttrs(mergeProps({
        class: "links-pagination",
        "aria-label": _ctx.$t("interaction.links.pagination")
      }, _attrs))} data-v-424ee3e4><button type="button"${ssrIncludeBooleanAttr(__props.disabled || __props.page <= 1) ? " disabled" : ""} data-v-424ee3e4>${ssrInterpolate(_ctx.$t("interaction.links.prev"))}</button><span data-v-424ee3e4>${ssrInterpolate(__props.page)} / ${ssrInterpolate(Math.max(1, Math.ceil(__props.total / PAGE_SIZE)))}</span><button type="button"${ssrIncludeBooleanAttr(__props.disabled || __props.page * PAGE_SIZE >= __props.total) ? " disabled" : ""} data-v-424ee3e4>${ssrInterpolate(_ctx.$t("interaction.links.next"))}</button></nav>`);
    };
  }
});
var _sfc_setup$7 = LinkPagination_vue_vue_type_script_setup_true_lang_default.setup;
LinkPagination_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/link/LinkPagination.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var LinkPagination_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(LinkPagination_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-424ee3e4"]]), { __name: "LinkPagination" });
var LinkStats_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "LinkStats",
  __ssrInlineRender: true,
  props: { stats: {} },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "card link-stats" }, _attrs))} data-v-210c8999><h2 data-v-210c8999>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:chart-no-axes-column",
        size: "16"
      }, null, _parent));
      _push(`${ssrInterpolate(_ctx.$t("interaction.linkStats.title"))}</h2><dl data-v-210c8999><div data-v-210c8999><dt data-v-210c8999>${ssrInterpolate(_ctx.$t("interaction.linkStats.links"))}</dt><dd data-v-210c8999>${ssrInterpolate(__props.stats.links)}</dd></div><div data-v-210c8999><dt data-v-210c8999>${ssrInterpolate(_ctx.$t("interaction.linkStats.featured"))}</dt><dd data-v-210c8999>${ssrInterpolate(__props.stats.featured)}</dd></div><div data-v-210c8999><dt data-v-210c8999>${ssrInterpolate(_ctx.$t("interaction.linkStats.domains"))}</dt><dd data-v-210c8999>${ssrInterpolate(__props.stats.domains)}</dd></div></dl><p data-v-210c8999>${ssrInterpolate(_ctx.$t("interaction.linkStats.note"))}</p></section>`);
    };
  }
});
var _sfc_setup$6 = LinkStats_vue_vue_type_script_setup_true_lang_default.setup;
LinkStats_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/link/LinkStats.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var LinkStats_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(LinkStats_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-210c8999"]]), { __name: "LinkStats" });
var LinkRules_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "LinkRules",
  __ssrInlineRender: true,
  props: { rules: {} },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "card link-rules" }, _attrs))} data-v-a07816d2><h2 class="link-rules__title" data-v-a07816d2>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:link",
        size: "16"
      }, null, _parent));
      _push(`${ssrInterpolate(_ctx.$t("interaction.linkRules.title"))}</h2><div class="link-rules__list" data-v-a07816d2><!--[-->`);
      ssrRenderList$1(__props.rules, (rule, index) => {
        _push(`<div class="link-rules__item" data-v-a07816d2><span class="link-rules__badge" data-v-a07816d2>${ssrInterpolate(index + 1)}</span><p data-v-a07816d2>${ssrInterpolate(rule)}</p></div>`);
      });
      _push(`<!--]--></div>`);
      if (!__props.rules.length) _push(`<p class="link-rules__empty" data-v-a07816d2>${ssrInterpolate(_ctx.$t("interaction.linkRules.empty"))}</p>`);
      else _push(`<!---->`);
      _push(`</section>`);
    };
  }
});
var _sfc_setup$5 = LinkRules_vue_vue_type_script_setup_true_lang_default.setup;
LinkRules_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/link/LinkRules.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var LinkRules_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(LinkRules_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-a07816d2"]]), { __name: "LinkRules" });
var SiteInfoCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "SiteInfoCard",
  __ssrInlineRender: true,
  props: {
    info: {},
    ready: { type: Boolean },
    pending: { type: Boolean },
    error: {},
    copying: { type: Boolean },
    copyError: {},
    notice: {},
    retainedText: {}
  },
  emits: ["retry", "copy"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "card site-info",
        "aria-label": _ctx.$t("interaction.siteInfo.title")
      }, _attrs))} data-v-3a1ae38f><h2 data-v-3a1ae38f>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:clipboard",
        size: "16"
      }, null, _parent));
      _push(`${ssrInterpolate(_ctx.$t("interaction.siteInfo.title"))}</h2>`);
      if (__props.pending || __props.error) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        pending: __props.pending,
        title: __props.error || _ctx.$t("interaction.siteInfo.loading"),
        compact: "",
        onRetry: ($event) => _ctx.$emit("retry")
      }, null, _parent));
      else _push(`<!---->`);
      if (__props.info) {
        _push(`<dl class="site-info__list" data-v-3a1ae38f><!--[-->`);
        ssrRenderList$1(__props.info, (item) => {
          _push(`<div data-v-3a1ae38f><dt data-v-3a1ae38f>${ssrInterpolate(item.label)}</dt><dd data-v-3a1ae38f>${ssrInterpolate(item.value)}</dd></div>`);
        });
        _push(`<!--]--></dl>`);
      } else _push(`<!---->`);
      _push(`<div class="site-info__actions" data-v-3a1ae38f><button type="button" class="site-info__btn site-info__btn--primary"${ssrIncludeBooleanAttr(!__props.ready || !__props.info || __props.pending || __props.copying || !!__props.error) ? " disabled" : ""} data-v-3a1ae38f>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:copy",
        size: "14",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`${ssrInterpolate(__props.copying ? _ctx.$t("interaction.siteInfo.copying") : _ctx.$t("interaction.siteInfo.copy"))}</button><button type="button" class="site-info__btn"${ssrIncludeBooleanAttr(!__props.ready || __props.pending) ? " disabled" : ""} data-v-3a1ae38f>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:refresh-cw",
        size: "14",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`${ssrInterpolate(_ctx.$t("interaction.siteInfo.refresh"))}</button></div>`);
      if (__props.notice) _push(`<p role="status" data-v-3a1ae38f>${ssrInterpolate(__props.notice)}</p>`);
      else _push(`<!---->`);
      if (__props.copyError) _push(`<p role="alert" data-v-3a1ae38f>${ssrInterpolate(__props.copyError)}</p>`);
      else _push(`<!---->`);
      if (__props.copyError && __props.retainedText) _push(`<label data-v-3a1ae38f>${ssrInterpolate(_ctx.$t("interaction.siteInfo.retained"))}<textarea readonly rows="6"${ssrRenderAttr("aria-label", _ctx.$t("interaction.siteInfo.retainedLabel"))} data-v-3a1ae38f>${ssrInterpolate(__props.retainedText)}</textarea></label>`);
      else _push(`<!---->`);
      _push(`</section>`);
    };
  }
});
var _sfc_setup$4 = SiteInfoCard_vue_vue_type_script_setup_true_lang_default.setup;
SiteInfoCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/link/SiteInfoCard.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var SiteInfoCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(SiteInfoCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-3a1ae38f"]]), { __name: "LinkSiteInfoCard" });
var LinkSidebarContent_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "LinkSidebarContent",
  __ssrInlineRender: true,
  props: {
    metadata: {},
    pending: { type: Boolean },
    error: {},
    site: {}
  },
  emits: ["retryMetadata"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { t } = useI18n();
    const metadataFeedbackTitle = computed(() => props.error ? t("interaction.links.metadataUnavailable") : t("interaction.links.metadataLoading"));
    const metadataFeedbackDescription = computed(() => {
      if (!props.error) return void 0;
      const message = props.error.message;
      return props.metadata ? t("interaction.links.metadataStale", { message }) : message;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_LinkStats = LinkStats_default;
      const _component_LinkRules = LinkRules_default;
      const _component_LinkSiteInfoCard = SiteInfoCard_default;
      _push(`<!--[-->`);
      if (__props.pending || __props.error) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        pending: __props.pending,
        compact: !!__props.metadata,
        title: unref(metadataFeedbackTitle),
        description: unref(metadataFeedbackDescription),
        onRetry: ($event) => emit("retryMetadata")
      }, null, _parent));
      else _push(`<!---->`);
      if (__props.metadata) _push(ssrRenderComponent(_component_LinkStats, { stats: __props.metadata.stats }, null, _parent));
      else _push(`<!---->`);
      if (__props.metadata) _push(ssrRenderComponent(_component_LinkRules, { rules: __props.metadata.rules }, null, _parent));
      else _push(`<!---->`);
      _push(ssrRenderComponent(_component_LinkSiteInfoCard, {
        info: __props.site.info.value,
        ready: __props.site.ready.value,
        pending: __props.site.pending.value,
        error: __props.site.error.value,
        copying: __props.site.copying.value,
        "copy-error": __props.site.copyError.value,
        notice: __props.site.notice.value,
        "retained-text": __props.site.retainedText.value,
        onRetry: __props.site.refresh,
        onCopy: __props.site.copy
      }, null, _parent));
      _push(`<!--]-->`);
    };
  }
});
var _sfc_setup$3 = LinkSidebarContent_vue_vue_type_script_setup_true_lang_default.setup;
LinkSidebarContent_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/link/LinkSidebarContent.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var LinkSidebarContent_default = Object.assign(LinkSidebarContent_vue_vue_type_script_setup_true_lang_default, { __name: "LinkSidebarContent" });
function useLinkApplicationForm() {
  const repo = useLinkApplicationRepository(), t = currentTranslate();
  const draft = ref(emptyLinkApplication()), submitting = ref(false), error = ref(""), requestId = ref("");
  const visitor = useVisitorSubmissionForm({
    submitting: () => submitting.value,
    error: () => error.value || void 0
  });
  const valid = computed(() => linkApplicationValid(draft.value));
  function change(patch) {
    draft.value = {
      ...draft.value,
      ...patch
    };
  }
  async function submit() {
    if (submitting.value || !valid.value) return;
    submitting.value = true;
    error.value = "";
    try {
      const result = await repo.apply({
        ...trimLinkApplication(draft.value),
        ...visitor.fields()
      });
      requestId.value = result.requestId;
      draft.value = emptyLinkApplication();
    } catch (cause) {
      error.value = cause instanceof Error ? cause.message : t("interaction.linkApplication.failed");
    } finally {
      submitting.value = false;
    }
  }
  function again() {
    requestId.value = "";
    error.value = "";
  }
  return {
    draft,
    website: visitor.website,
    submitting,
    error,
    requestId,
    valid,
    change,
    submit,
    again
  };
}
var LinkApplicationForm_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "LinkApplicationForm",
  __ssrInlineRender: true,
  setup(__props) {
    const headingId = useId();
    const { draft, website, submitting, error, requestId, valid} = useLinkApplicationForm();
    const hydrated = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonSubmissionTrap = SubmissionTrap_default;
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "link-application",
        "aria-labelledby": unref(headingId)
      }, _attrs))} data-v-1991d395><h2${ssrRenderAttr("id", unref(headingId))} data-v-1991d395>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:send",
        size: "18"
      }, null, _parent));
      _push(`${ssrInterpolate(_ctx.$t("interaction.linkApplication.title"))}</h2><p data-v-1991d395>${ssrInterpolate(_ctx.$t("interaction.linkApplication.intro"))}</p>`);
      if (unref(requestId)) {
        _push(`<div class="link-application__done" role="status" data-v-1991d395><p data-v-1991d395>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:circle-check",
          size: "16",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`${ssrInterpolate(_ctx.$t("interaction.linkApplication.submitted"))}</p><p data-v-1991d395>${ssrInterpolate(_ctx.$t("interaction.linkApplication.requestId"))}<code data-v-1991d395>${ssrInterpolate(unref(requestId))}</code></p><button type="button" data-v-1991d395>${ssrInterpolate(_ctx.$t("interaction.linkApplication.again"))}</button></div>`);
      } else {
        _push(`<form data-v-1991d395>`);
        _push(ssrRenderComponent(_component_CommonSubmissionTrap, {
          modelValue: unref(website),
          "onUpdate:modelValue": ($event) => isRef(website) ? website.value = $event : null
        }, null, _parent));
        _push(`<fieldset${ssrIncludeBooleanAttr(!unref(hydrated) || unref(submitting)) ? " disabled" : ""} data-v-1991d395><label data-v-1991d395>${ssrInterpolate(_ctx.$t("interaction.linkApplication.name"))}<input${ssrRenderAttr("value", unref(draft).name)}${ssrRenderAttr("maxlength", unref(linkApplicationLimits).name)} required data-v-1991d395></label><label data-v-1991d395>${ssrInterpolate(_ctx.$t("interaction.linkApplication.url"))}<input${ssrRenderAttr("value", unref(draft).url)} type="url" pattern="https?://.+"${ssrRenderAttr("maxlength", unref(linkApplicationLimits).url)} required placeholder="https://example.com" data-v-1991d395></label><label data-v-1991d395>${ssrInterpolate(_ctx.$t("interaction.linkApplication.description"))}<input${ssrRenderAttr("value", unref(draft).description)}${ssrRenderAttr("maxlength", unref(linkApplicationLimits).description)} data-v-1991d395></label><label data-v-1991d395>${ssrInterpolate(_ctx.$t("interaction.linkApplication.contact"))}<input${ssrRenderAttr("value", unref(draft).contact)}${ssrRenderAttr("maxlength", unref(linkApplicationLimits).contact)} autocomplete="email"${ssrRenderAttr("placeholder", _ctx.$t("interaction.linkApplication.contactPlaceholder"))} data-v-1991d395></label><label class="link-application__wide" data-v-1991d395>${ssrInterpolate(_ctx.$t("interaction.linkApplication.message"))}<textarea rows="3"${ssrRenderAttr("maxlength", unref(linkApplicationLimits).message)} data-v-1991d395>${ssrInterpolate(unref(draft).message)}</textarea></label></fieldset><button type="submit"${ssrIncludeBooleanAttr(!unref(valid) || unref(submitting)) ? " disabled" : ""}${ssrRenderAttr("aria-busy", unref(submitting))} data-v-1991d395>${ssrInterpolate(unref(submitting) ? _ctx.$t("interaction.linkApplication.submitting") : _ctx.$t("interaction.linkApplication.submit"))}</button>`);
        if (unref(error)) _push(`<p role="alert" data-v-1991d395>${ssrInterpolate(unref(error))}</p>`);
        else _push(`<!---->`);
        _push(`<p class="link-application__privacy" data-v-1991d395>${ssrInterpolate(_ctx.$t("interaction.linkApplication.privacy"))}</p></form>`);
      }
      _push(`</section>`);
    };
  }
});
var _sfc_setup$2 = LinkApplicationForm_vue_vue_type_script_setup_true_lang_default.setup;
LinkApplicationForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/link/LinkApplicationForm.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var LinkApplicationForm_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(LinkApplicationForm_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1991d395"]]), { __name: "LinkApplicationForm" });
var LinkForm_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "LinkForm",
  __ssrInlineRender: true,
  props: {
    value: {},
    ready: { type: Boolean },
    valid: { type: Boolean },
    copying: { type: Boolean },
    error: {},
    notice: {},
    storageError: {}
  },
  emits: [
    "change",
    "copy",
    "persist"
  ],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "link-form" }, _attrs))} data-v-8230a2d3><h2 data-v-8230a2d3>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:clipboard-pen",
        size: "18"
      }, null, _parent));
      _push(`${ssrInterpolate(_ctx.$t("interaction.linkForm.title"))}</h2><p data-v-8230a2d3>${ssrInterpolate(_ctx.$t("interaction.linkForm.intro"))}</p><form data-v-8230a2d3><fieldset${ssrIncludeBooleanAttr(!__props.ready) ? " disabled" : ""} data-v-8230a2d3><label data-v-8230a2d3>${ssrInterpolate(_ctx.$t("interaction.linkForm.name"))}<input${ssrRenderAttr("value", __props.value.name)}${ssrRenderAttr("aria-label", _ctx.$t("interaction.linkForm.nameLabel"))} maxlength="80" required data-v-8230a2d3></label><label data-v-8230a2d3>${ssrInterpolate(_ctx.$t("interaction.linkForm.url"))}<input${ssrRenderAttr("value", __props.value.url)}${ssrRenderAttr("aria-label", _ctx.$t("interaction.linkForm.urlLabel"))} type="url" pattern="https?://.+" maxlength="2048" required placeholder="https://example.com" data-v-8230a2d3></label><label data-v-8230a2d3>${ssrInterpolate(_ctx.$t("interaction.linkForm.avatar"))}<input${ssrRenderAttr("value", __props.value.avatar)}${ssrRenderAttr("aria-label", _ctx.$t("interaction.linkForm.avatarLabel"))} type="url" pattern="https?://.+" maxlength="2048" placeholder="https://example.com/avatar.png" data-v-8230a2d3></label><label data-v-8230a2d3>${ssrInterpolate(_ctx.$t("interaction.linkForm.description"))}<input${ssrRenderAttr("value", __props.value.description)}${ssrRenderAttr("aria-label", _ctx.$t("interaction.linkForm.descriptionLabel"))} maxlength="300" data-v-8230a2d3></label></fieldset><button type="submit"${ssrIncludeBooleanAttr(!__props.ready || !__props.valid || __props.copying) ? " disabled" : ""} data-v-8230a2d3>${ssrInterpolate(__props.copying ? _ctx.$t("interaction.linkForm.copying") : _ctx.$t("interaction.linkForm.copy"))}</button>`);
      if (__props.error) _push(`<p role="alert" data-v-8230a2d3>${ssrInterpolate(__props.error)}</p>`);
      else _push(`<!---->`);
      if (__props.storageError) _push(`<p role="alert" data-v-8230a2d3>${ssrInterpolate(__props.storageError)} <button type="button" data-v-8230a2d3>${ssrInterpolate(_ctx.$t("interaction.linkForm.retryPersist"))}</button></p>`);
      else _push(`<!---->`);
      if (__props.notice) _push(`<p role="status" data-v-8230a2d3>${ssrInterpolate(__props.notice)}</p>`);
      else _push(`<!---->`);
      _push(`</form></section>`);
    };
  }
});
var _sfc_setup$1 = LinkForm_vue_vue_type_script_setup_true_lang_default.setup;
LinkForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/link/LinkForm.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var LinkForm_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(LinkForm_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-8230a2d3"]]), { __name: "LinkForm" });
function linkSiteInfo(settings, available, siteUrl, t = currentTranslate()) {
  if (!available) return null;
  try {
    const site = new URL(siteUrl);
    if (!["http:", "https:"].includes(site.protocol) || site.username || site.password) return null;
    const info = [
      {
        label: t("interaction.siteInfo.fieldName"),
        value: settings.name
      },
      {
        label: t("interaction.siteInfo.fieldUrl"),
        value: site.href
      },
      {
        label: t("interaction.siteInfo.fieldDescription"),
        value: settings.description
      }
    ];
    if (settings.avatar) {
      const avatar = new URL(settings.avatar, site);
      if (!["http:", "https:"].includes(avatar.protocol) || avatar.username || avatar.password) return null;
      info.push({
        label: t("interaction.siteInfo.fieldAvatar"),
        value: avatar.href
      });
    }
    return info;
  } catch {
    return null;
  }
}
function siteInfoText(info, t = currentTranslate()) {
  return info.map(({ label, value }) => t("interaction.siteInfo.line", {
    label,
    value
  })).join("\n");
}
function useLinkSiteInfo() {
  const site = useSiteSettings();
  useNuxtApp();
  const siteUrl = String(useRuntimeConfig().public.siteUrl), t = currentTranslate();
  const liveInfo = computed(() => linkSiteInfo(site.settings.value, site.available.value, siteUrl, t));
  const liveError = computed(() => !site.available.value ? site.error.value || t("interaction.siteInfo.unavailable") : liveInfo.value ? "" : t("interaction.siteInfo.configInvalid"));
  const snapshot = useState("links-site-info-ssr", () => ({
    info: liveInfo.value,
    error: liveError.value
  }));
  snapshot.value = {
    info: liveInfo.value,
    error: liveError.value
  };
  const hydrating = ref(false), ready = ref(false), pending = ref(false), copying = ref(false), copyError = ref(""), notice = ref(""), retainedText = ref("");
  const info = computed(() => hydrating.value ? snapshot.value.info : liveInfo.value), error = computed(() => hydrating.value ? snapshot.value.error : liveError.value);
  let alive = true;
  async function refresh() {
    if (pending.value) return;
    pending.value = true;
    try {
      await site.refresh();
    } finally {
      if (alive) pending.value = false;
    }
  }
  async function copy() {
    if (!ready.value || !info.value || !site.available.value || copying.value || pending.value) return;
    copying.value = true;
    copyError.value = "";
    notice.value = "";
    retainedText.value = siteInfoText(info.value, t);
    try {
      await (void 0).clipboard.writeText(retainedText.value);
      if (alive) notice.value = t("interaction.siteInfo.copied");
    } catch {
      if (alive) copyError.value = t("interaction.siteInfo.copyFailed");
    } finally {
      if (alive) copying.value = false;
    }
  }
  onScopeDispose(() => {
    alive = false;
  });
  return {
    info,
    error,
    ready,
    pending,
    copying,
    copyError,
    notice,
    retainedText,
    refresh,
    copy
  };
}
function useLocalLinkDraft() {
  const draft = useState("local-link-draft", () => ({
    name: "",
    url: "",
    avatar: "",
    description: ""
  }));
  useState("local-link-draft-initialized", () => false);
  const t = currentTranslate();
  const ready = ref(false), copying = ref(false), error = ref(""), notice = ref(""), storageError = ref("");
  let alive = true;
  function persist() {
    if (!ready.value) return;
    try {
      sessionStorage.setItem("blog-local-link-draft", JSON.stringify(draft.value));
      storageError.value = "";
    } catch {
      storageError.value = t("interaction.linkForm.storageSaveFailed");
    }
  }
  function change(value) {
    if (!ready.value) return;
    Object.assign(draft.value, value);
    error.value = "";
    notice.value = "";
  }
  function validUrl(value) {
    try {
      return ["http:", "https:"].includes(new URL(value).protocol);
    } catch {
      return false;
    }
  }
  const valid = computed(() => !!draft.value.name.trim() && validUrl(draft.value.url.trim()) && (!draft.value.avatar.trim() || validUrl(draft.value.avatar.trim())));
  async function copy() {
    if (!ready.value || !valid.value || copying.value) return;
    copying.value = true;
    error.value = "";
    notice.value = "";
    persist();
    const value = draft.value, text = t("interaction.linkForm.copyText", {
      name: value.name.trim(),
      url: value.url.trim(),
      avatar: value.avatar.trim(),
      description: value.description.trim()
    });
    try {
      await (void 0).clipboard.writeText(text);
      if (alive) notice.value = t("interaction.linkForm.copied");
    } catch {
      if (alive) error.value = t("interaction.linkForm.copyFailed");
    } finally {
      if (alive) copying.value = false;
    }
  }
  watch(draft, persist, { deep: true });
  onScopeDispose(() => {
    persist();
    alive = false;
  });
  return {
    draft,
    ready,
    copying,
    error,
    notice,
    storageError,
    valid,
    change,
    copy,
    persist
  };
}
async function useLinks() {
  const repo = useLinkRepository(), route = useRoute(), router = useRouter(), scope = usePageRequestScope();
  const app = useNuxtApp();
  const ready = ref(false), hydrating = ref(false);
  let initialQuery = linkQuery(route.query);
  const serverKey = app.payload.data["links-feed"]?.key;
  if (hydrating.value && serverKey) try {
    initialQuery = linkQuery(JSON.parse(serverKey));
  } catch {
  }
  const query = computed(() => hydrating.value ? initialQuery : linkQuery(route.query)), key = computed(() => JSON.stringify(query.value));
  const accepted = ref(null);
  const feed = usePublicReadData("links-feed", async (_app, { signal }) => {
    return {
      key: key.value,
      page: await repo.list(query.value, AbortSignal.any([scope.signal, signal]))
    };
  }, {
    domain: "links",
    query: () => query.value
  });
  watch(key, () => {
    feed.reload();
  });
  const metadata = usePublicReadData("links-metadata", (_app, { signal }) => repo.metadata(AbortSignal.any([scope.signal, signal])), {
    domain: "links",
    query: () => ({ resource: "metadata" }),
    kind: "metadata",
    lazy: true
  });
  watch(feed.data, (value) => {
    if (value?.key === key.value && !scope.signal.aborted) accepted.value = value;
  }, { immediate: true });
  watch(feed.generation, () => {
    accepted.value = null;
  }, { flush: "sync" });
  function changeQuery(patch) {
    return router.push({
      path: "/links",
      query: {
        ...route.query,
        page: void 0,
        ...patch
      }
    });
  }
  await feed;
  scope.assertActive();
  if (feed.data.value && feed.data.value.key !== key.value) await feed.reload();
  scope.assertActive();
  if (feed.data.value?.key === key.value) accepted.value = feed.data.value;
  return {
    query,
    ready,
    links: computed(() => accepted.value?.page.items ?? []),
    total: computed(() => accepted.value?.page.total ?? null),
    stale: computed(() => !!accepted.value && (accepted.value.key !== key.value || feed.stale.value || feed.pending.value || !!feed.error.value)),
    pending: feed.pending,
    error: feed.error,
    refresh: feed.refresh,
    metadata: metadata.data,
    metadataPending: metadata.pending,
    metadataError: metadata.error,
    refreshMetadata: metadata.refresh,
    changeQuery
  };
}
var links_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "links",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const route = useRoute(), router = useRouter(), { currentThemeId, activeTheme } = useLayoutTheme();
    const sidebarPlacement = computed(() => activeTheme.value.capabilities.rightSidebar ? currentThemeId.value : "standalone");
    const site = useLinkSiteInfo(), local = useLocalLinkDraft();
    const { query, ready, links, total, stale, pending, error, refresh, metadata, metadataPending, metadataError, refreshMetadata, changeQuery } = ([__temp, __restore] = withAsyncContext(() => useLinks()), __temp = await __temp, __restore(), __temp);
    usePageSeo({
      title: () => t("interaction.links.title"),
      description: () => t("interaction.links.seoDescription"),
      type: "website"
    });
    const applyRef = ref(null);
    function scrollToApply() {
      const target = applyRef.value;
      if (!target) return;
      const reduce = (void 0).matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start"
      });
      target.focus({ preventScroll: true });
    }
    const keyword = computed({
      get: () => !ready.value ? query.value.q ?? "" : typeof route.query.q === "string" ? route.query.q : "",
      set: (q) => {
        router.replace({
          path: "/links",
          query: {
            ...route.query,
            q: q || void 0,
            page: void 0
          }
        });
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonPageFrame = PageFrame_default;
      const _component_CommonPageHeader = PageHeader_default;
      const _component_CommonSearchBox = SearchBox_default;
      const _component_Icon = components_default;
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_LinkToolbar = LinkToolbar_default;
      const _component_CommonStateBlock = StateBlock_default;
      const _component_LinkGrid = LinkGrid_default;
      const _component_LinkPagination = LinkPagination_default;
      const _component_LinkSidebarContent = LinkSidebarContent_default;
      const _component_LinkApplicationForm = LinkApplicationForm_default;
      const _component_LinkForm = LinkForm_default;
      const _component_CommonThemeSidebarPortal = ThemeSidebarPortal_default;
      const _component_SidebarRightSidebar = RightSidebar_default;
      _push(ssrRenderComponent(_component_CommonPageFrame, mergeProps({
        class: "main-inner",
        "header-key": "links"
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonPageHeader, {
            title: unref(t)("interaction.links.title"),
            subtitle: unref(t)("interaction.links.subtitle"),
            icon: "lucide:link"
          }, {
            action: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<div class="links-actions" data-v-618dd7f9${_scopeId2}>`);
                _push3(ssrRenderComponent(_component_CommonSearchBox, {
                  modelValue: unref(keyword),
                  "onUpdate:modelValue": ($event) => isRef(keyword) ? keyword.value = $event : null,
                  label: unref(t)("interaction.links.searchLabel"),
                  placeholder: unref(t)("interaction.links.searchPlaceholder")
                }, null, _parent3, _scopeId2));
                _push3(`<button type="button" class="links-apply-entry btn-primary" data-v-618dd7f9${_scopeId2}>`);
                _push3(ssrRenderComponent(_component_Icon, {
                  name: "lucide:send",
                  size: "15",
                  "aria-hidden": "true"
                }, null, _parent3, _scopeId2));
                _push3(` ${ssrInterpolate(unref(t)("interaction.links.applyEntry"))}</button></div>`);
              } else return [createVNode("div", { class: "links-actions" }, [createVNode(_component_CommonSearchBox, {
                modelValue: unref(keyword),
                "onUpdate:modelValue": ($event) => isRef(keyword) ? keyword.value = $event : null,
                label: unref(t)("interaction.links.searchLabel"),
                placeholder: unref(t)("interaction.links.searchPlaceholder")
              }, null, 8, [
                "modelValue",
                "onUpdate:modelValue",
                "label",
                "placeholder"
              ]), createVNode("button", {
                type: "button",
                class: "links-apply-entry btn-primary",
                onClick: scrollToApply
              }, [createVNode(_component_Icon, {
                name: "lucide:send",
                size: "15",
                "aria-hidden": "true"
              }), createTextVNode(" " + toDisplayString(unref(t)("interaction.links.applyEntry")), 1)])])];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonPageHeader, {
            title: unref(t)("interaction.links.title"),
            subtitle: unref(t)("interaction.links.subtitle"),
            icon: "lucide:link"
          }, {
            action: withCtx(() => [createVNode("div", { class: "links-actions" }, [createVNode(_component_CommonSearchBox, {
              modelValue: unref(keyword),
              "onUpdate:modelValue": ($event) => isRef(keyword) ? keyword.value = $event : null,
              label: unref(t)("interaction.links.searchLabel"),
              placeholder: unref(t)("interaction.links.searchPlaceholder")
            }, null, 8, [
              "modelValue",
              "onUpdate:modelValue",
              "label",
              "placeholder"
            ]), createVNode("button", {
              type: "button",
              class: "links-apply-entry btn-primary",
              onClick: scrollToApply
            }, [createVNode(_component_Icon, {
              name: "lucide:send",
              size: "15",
              "aria-hidden": "true"
            }), createTextVNode(" " + toDisplayString(unref(t)("interaction.links.applyEntry")), 1)])])]),
            _: 1
          }, 8, ["title", "subtitle"])];
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonCustomScrollbar, {
            class: "links-body",
            "viewport-class": "links-viewport",
            "show-back-to-top": false,
            primary: ""
          }, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                if (unref(pending) || unref(error)) _push3(ssrRenderComponent(_component_CommonRequestFeedback, {
                  pending: unref(pending),
                  compact: unref(links).length > 0,
                  title: unref(error)?.message || unref(t)("interaction.links.loading"),
                  onRetry: ($event) => unref(refresh)()
                }, null, _parent3, _scopeId2));
                else _push3(`<!---->`);
                _push3(ssrRenderComponent(_component_LinkToolbar, {
                  featured: unref(query).featured,
                  page: unref(query).page,
                  total: unref(total),
                  stale: unref(stale),
                  ready: unref(ready),
                  filtered: !!(unref(query).q || unref(query).featured),
                  onChange: unref(changeQuery)
                }, null, _parent3, _scopeId2));
                if (!unref(pending) && !unref(error) && !unref(links).length) _push3(ssrRenderComponent(_component_CommonStateBlock, {
                  icon: "lucide:link",
                  title: unref(query).q || unref(query).featured ? unref(t)("interaction.links.notFoundTitle") : unref(t)("interaction.links.emptyTitle"),
                  description: unref(query).q || unref(query).featured ? unref(t)("interaction.links.notFoundDesc") : unref(t)("interaction.links.emptyDesc"),
                  "action-label": unref(query).q || unref(query).featured ? unref(t)("interaction.links.clearFilters") : void 0,
                  onAction: ($event) => unref(changeQuery)({
                    q: void 0,
                    featured: void 0
                  })
                }, null, _parent3, _scopeId2));
                else _push3(ssrRenderComponent(_component_LinkGrid, { links: unref(links) }, null, _parent3, _scopeId2));
                if (unref(total) !== null && (unref(total) > 12 || unref(query).page > 1)) _push3(ssrRenderComponent(_component_LinkPagination, {
                  page: unref(query).page,
                  total: unref(total),
                  disabled: !unref(ready) || unref(pending),
                  onChange: (page) => unref(changeQuery)({ page })
                }, null, _parent3, _scopeId2));
                else _push3(`<!---->`);
                _push3(`<details class="${ssrRenderClass([`links-compact-info--${unref(sidebarPlacement)}`, "links-compact-info"])}" data-v-618dd7f9${_scopeId2}><summary data-v-618dd7f9${_scopeId2}>`);
                _push3(ssrRenderComponent(_component_Icon, {
                  name: "lucide:chevron-right",
                  size: "16",
                  class: "links-compact-info__chevron",
                  "aria-hidden": "true"
                }, null, _parent3, _scopeId2));
                _push3(` ${ssrInterpolate(unref(t)("interaction.links.compactInfo"))}</summary>`);
                _push3(ssrRenderComponent(_component_LinkSidebarContent, {
                  metadata: unref(metadata),
                  pending: unref(metadataPending),
                  error: unref(metadataError),
                  site: unref(site),
                  onRetryMetadata: ($event) => unref(refreshMetadata)()
                }, null, _parent3, _scopeId2));
                _push3(`</details><div id="link-apply" class="links-apply" tabindex="-1" data-v-618dd7f9${_scopeId2}>`);
                if (unref(metadata)?.applicationsEnabled && !("useStaticSite" in _ctx ? _ctx.useStaticSite : unref(useStaticSite))()) _push3(ssrRenderComponent(_component_LinkApplicationForm, null, null, _parent3, _scopeId2));
                else _push3(ssrRenderComponent(_component_LinkForm, {
                  value: unref(local).draft.value,
                  ready: unref(local).ready.value,
                  valid: unref(local).valid.value,
                  copying: unref(local).copying.value,
                  error: unref(local).error.value,
                  notice: unref(local).notice.value,
                  "storage-error": unref(local).storageError.value,
                  onChange: unref(local).change,
                  onCopy: unref(local).copy,
                  onPersist: unref(local).persist
                }, null, _parent3, _scopeId2));
                _push3(`</div>`);
              } else return [
                unref(pending) || unref(error) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                  key: 0,
                  pending: unref(pending),
                  compact: unref(links).length > 0,
                  title: unref(error)?.message || unref(t)("interaction.links.loading"),
                  onRetry: ($event) => unref(refresh)()
                }, null, 8, [
                  "pending",
                  "compact",
                  "title",
                  "onRetry"
                ])) : createCommentVNode("", true),
                createVNode(_component_LinkToolbar, {
                  featured: unref(query).featured,
                  page: unref(query).page,
                  total: unref(total),
                  stale: unref(stale),
                  ready: unref(ready),
                  filtered: !!(unref(query).q || unref(query).featured),
                  onChange: unref(changeQuery)
                }, null, 8, [
                  "featured",
                  "page",
                  "total",
                  "stale",
                  "ready",
                  "filtered",
                  "onChange"
                ]),
                !unref(pending) && !unref(error) && !unref(links).length ? (openBlock(), createBlock(_component_CommonStateBlock, {
                  key: 1,
                  icon: "lucide:link",
                  title: unref(query).q || unref(query).featured ? unref(t)("interaction.links.notFoundTitle") : unref(t)("interaction.links.emptyTitle"),
                  description: unref(query).q || unref(query).featured ? unref(t)("interaction.links.notFoundDesc") : unref(t)("interaction.links.emptyDesc"),
                  "action-label": unref(query).q || unref(query).featured ? unref(t)("interaction.links.clearFilters") : void 0,
                  onAction: ($event) => unref(changeQuery)({
                    q: void 0,
                    featured: void 0
                  })
                }, null, 8, [
                  "title",
                  "description",
                  "action-label",
                  "onAction"
                ])) : (openBlock(), createBlock(_component_LinkGrid, {
                  key: 2,
                  links: unref(links)
                }, null, 8, ["links"])),
                unref(total) !== null && (unref(total) > 12 || unref(query).page > 1) ? (openBlock(), createBlock(_component_LinkPagination, {
                  key: 3,
                  page: unref(query).page,
                  total: unref(total),
                  disabled: !unref(ready) || unref(pending),
                  onChange: (page) => unref(changeQuery)({ page })
                }, null, 8, [
                  "page",
                  "total",
                  "disabled",
                  "onChange"
                ])) : createCommentVNode("", true),
                createVNode("details", { class: ["links-compact-info", `links-compact-info--${unref(sidebarPlacement)}`] }, [createVNode("summary", null, [createVNode(_component_Icon, {
                  name: "lucide:chevron-right",
                  size: "16",
                  class: "links-compact-info__chevron",
                  "aria-hidden": "true"
                }), createTextVNode(" " + toDisplayString(unref(t)("interaction.links.compactInfo")), 1)]), createVNode(_component_LinkSidebarContent, {
                  metadata: unref(metadata),
                  pending: unref(metadataPending),
                  error: unref(metadataError),
                  site: unref(site),
                  onRetryMetadata: ($event) => unref(refreshMetadata)()
                }, null, 8, [
                  "metadata",
                  "pending",
                  "error",
                  "site",
                  "onRetryMetadata"
                ])], 2),
                createVNode("div", {
                  id: "link-apply",
                  ref_key: "applyRef",
                  ref: applyRef,
                  class: "links-apply",
                  tabindex: "-1"
                }, [unref(metadata)?.applicationsEnabled && !("useStaticSite" in _ctx ? _ctx.useStaticSite : unref(useStaticSite))() ? (openBlock(), createBlock(_component_LinkApplicationForm, { key: 0 })) : (openBlock(), createBlock(_component_LinkForm, {
                  key: 1,
                  value: unref(local).draft.value,
                  ready: unref(local).ready.value,
                  valid: unref(local).valid.value,
                  copying: unref(local).copying.value,
                  error: unref(local).error.value,
                  notice: unref(local).notice.value,
                  "storage-error": unref(local).storageError.value,
                  onChange: unref(local).change,
                  onCopy: unref(local).copy,
                  onPersist: unref(local).persist
                }, null, 8, [
                  "value",
                  "ready",
                  "valid",
                  "copying",
                  "error",
                  "notice",
                  "storage-error",
                  "onChange",
                  "onCopy",
                  "onPersist"
                ]))], 512)
              ];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonCustomScrollbar, {
            class: "links-body",
            "viewport-class": "links-viewport",
            "show-back-to-top": false,
            primary: ""
          }, {
            default: withCtx(() => [
              unref(pending) || unref(error) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                key: 0,
                pending: unref(pending),
                compact: unref(links).length > 0,
                title: unref(error)?.message || unref(t)("interaction.links.loading"),
                onRetry: ($event) => unref(refresh)()
              }, null, 8, [
                "pending",
                "compact",
                "title",
                "onRetry"
              ])) : createCommentVNode("", true),
              createVNode(_component_LinkToolbar, {
                featured: unref(query).featured,
                page: unref(query).page,
                total: unref(total),
                stale: unref(stale),
                ready: unref(ready),
                filtered: !!(unref(query).q || unref(query).featured),
                onChange: unref(changeQuery)
              }, null, 8, [
                "featured",
                "page",
                "total",
                "stale",
                "ready",
                "filtered",
                "onChange"
              ]),
              !unref(pending) && !unref(error) && !unref(links).length ? (openBlock(), createBlock(_component_CommonStateBlock, {
                key: 1,
                icon: "lucide:link",
                title: unref(query).q || unref(query).featured ? unref(t)("interaction.links.notFoundTitle") : unref(t)("interaction.links.emptyTitle"),
                description: unref(query).q || unref(query).featured ? unref(t)("interaction.links.notFoundDesc") : unref(t)("interaction.links.emptyDesc"),
                "action-label": unref(query).q || unref(query).featured ? unref(t)("interaction.links.clearFilters") : void 0,
                onAction: ($event) => unref(changeQuery)({
                  q: void 0,
                  featured: void 0
                })
              }, null, 8, [
                "title",
                "description",
                "action-label",
                "onAction"
              ])) : (openBlock(), createBlock(_component_LinkGrid, {
                key: 2,
                links: unref(links)
              }, null, 8, ["links"])),
              unref(total) !== null && (unref(total) > 12 || unref(query).page > 1) ? (openBlock(), createBlock(_component_LinkPagination, {
                key: 3,
                page: unref(query).page,
                total: unref(total),
                disabled: !unref(ready) || unref(pending),
                onChange: (page) => unref(changeQuery)({ page })
              }, null, 8, [
                "page",
                "total",
                "disabled",
                "onChange"
              ])) : createCommentVNode("", true),
              createVNode("details", { class: ["links-compact-info", `links-compact-info--${unref(sidebarPlacement)}`] }, [createVNode("summary", null, [createVNode(_component_Icon, {
                name: "lucide:chevron-right",
                size: "16",
                class: "links-compact-info__chevron",
                "aria-hidden": "true"
              }), createTextVNode(" " + toDisplayString(unref(t)("interaction.links.compactInfo")), 1)]), createVNode(_component_LinkSidebarContent, {
                metadata: unref(metadata),
                pending: unref(metadataPending),
                error: unref(metadataError),
                site: unref(site),
                onRetryMetadata: ($event) => unref(refreshMetadata)()
              }, null, 8, [
                "metadata",
                "pending",
                "error",
                "site",
                "onRetryMetadata"
              ])], 2),
              createVNode("div", {
                id: "link-apply",
                ref_key: "applyRef",
                ref: applyRef,
                class: "links-apply",
                tabindex: "-1"
              }, [unref(metadata)?.applicationsEnabled && !("useStaticSite" in _ctx ? _ctx.useStaticSite : unref(useStaticSite))() ? (openBlock(), createBlock(_component_LinkApplicationForm, { key: 0 })) : (openBlock(), createBlock(_component_LinkForm, {
                key: 1,
                value: unref(local).draft.value,
                ready: unref(local).ready.value,
                valid: unref(local).valid.value,
                copying: unref(local).copying.value,
                error: unref(local).error.value,
                notice: unref(local).notice.value,
                "storage-error": unref(local).storageError.value,
                onChange: unref(local).change,
                onCopy: unref(local).copy,
                onPersist: unref(local).persist
              }, null, 8, [
                "value",
                "ready",
                "valid",
                "copying",
                "error",
                "notice",
                "storage-error",
                "onChange",
                "onCopy",
                "onPersist"
              ]))], 512)
            ]),
            _: 1
          })];
        }),
        overlays: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonThemeSidebarPortal, null, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) _push3(ssrRenderComponent(_component_SidebarRightSidebar, null, {
                default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                  if (_push4) _push4(ssrRenderComponent(_component_LinkSidebarContent, {
                    metadata: unref(metadata),
                    pending: unref(metadataPending),
                    error: unref(metadataError),
                    site: unref(site),
                    onRetryMetadata: ($event) => unref(refreshMetadata)()
                  }, null, _parent4, _scopeId3));
                  else return [createVNode(_component_LinkSidebarContent, {
                    metadata: unref(metadata),
                    pending: unref(metadataPending),
                    error: unref(metadataError),
                    site: unref(site),
                    onRetryMetadata: ($event) => unref(refreshMetadata)()
                  }, null, 8, [
                    "metadata",
                    "pending",
                    "error",
                    "site",
                    "onRetryMetadata"
                  ])];
                }),
                _: 1
              }, _parent3, _scopeId2));
              else return [createVNode(_component_SidebarRightSidebar, null, {
                default: withCtx(() => [createVNode(_component_LinkSidebarContent, {
                  metadata: unref(metadata),
                  pending: unref(metadataPending),
                  error: unref(metadataError),
                  site: unref(site),
                  onRetryMetadata: ($event) => unref(refreshMetadata)()
                }, null, 8, [
                  "metadata",
                  "pending",
                  "error",
                  "site",
                  "onRetryMetadata"
                ])]),
                _: 1
              })];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonThemeSidebarPortal, null, {
            default: withCtx(() => [createVNode(_component_SidebarRightSidebar, null, {
              default: withCtx(() => [createVNode(_component_LinkSidebarContent, {
                metadata: unref(metadata),
                pending: unref(metadataPending),
                error: unref(metadataError),
                site: unref(site),
                onRetryMetadata: ($event) => unref(refreshMetadata)()
              }, null, 8, [
                "metadata",
                "pending",
                "error",
                "site",
                "onRetryMetadata"
              ])]),
              _: 1
            })]),
            _: 1
          })];
        }),
        _: 1
      }, _parent));
    };
  }
});
var _sfc_setup = links_vue_vue_type_script_setup_true_lang_default.setup;
links_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/links.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var links_default = /* @__PURE__ */ _plugin_vue_export_helper_default(links_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-618dd7f9"]]);

export { links_default as default };
//# sourceMappingURL=links-DA5K64Cn.mjs.map
