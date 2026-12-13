import { _ as _plugin_vue_export_helper_default, k as useRoute, c as useRouter, b as useCurrentUser, S as StateBlock_default, C as ClientOnly, x as components_default, d as useNuxtApp, M as usePublicReadData, f as useState, a7 as useAsyncData, h as useRuntimeConfig, an as absoluteUrl, a as useSeoMeta, a5 as useHead, i as useAdminApi, aM as SearchBox_default, s as ssrRenderList$1, u as useI18n, $ as $fetch, e as currentTranslate, T as Tooltip_default, o as onBeforeRouteLeave, V as onBeforeRouteUpdate, X as formatNumber, g as randomUuid } from '../virtual/entry.mjs';
import { I as ImageFrame_default } from './ImageFrame-CjeLd5cK.mjs';
import { u as useModalFocus } from './useModalFocus-C_X7mrXZ.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { u as useLoginDrawer } from './useLoginDrawer-D_vXOOgP.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { b as apiConflictKind, a as apiErrorMessage } from './apiError-ow5lDKtu.mjs';
import { c as createDirtyTracker, r as requestStatusCode, a as readLatestQuietly } from './editorState-BhRwmybS.mjs';
import { P as PageFrame_default } from './PageFrame-DQ7VBdN0.mjs';
import { P as PageHeader_default } from './PageHeader-BBJkjLrt.mjs';
import { u as usePageRequestScope } from './usePageRequestScope-CR0pXGSn.mjs';
import { M as MediaWorkspace_default } from './MediaWorkspace-ODq7lMYB.mjs';
import { defineComponent, computed, withAsyncContext, ref, watch, mergeProps, withCtx, unref, isRef, createVNode, openBlock, createBlock, createCommentVNode, toDisplayString, onScopeDispose, nextTick, provide, inject, reactive, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrIncludeBooleanAttr, ssrInterpolate, ssrRenderAttrs, ssrRenderAttr, ssrRenderTeleport, ssrRenderClass, ssrRenderStyle, ssrGetDynamicModelProps } from 'vue/server-renderer';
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
import '@vueuse/core';
import './scrollRoot-CUX1I2dM.mjs';
import './useScrollProgress-DUwQDofy.mjs';

var PromptIntro_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PromptIntro",
  __ssrInlineRender: true,
  props: { metadata: {} },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "prompts-intro",
        "aria-label": _ctx.$t("misc.prompt.page.introLabel")
      }, _attrs))} data-v-6e24df54><div data-v-6e24df54><p class="prompts-kicker" data-v-6e24df54>IMAGE PROMPT COLLECTION</p><p class="prompts-intro__title" data-v-6e24df54>${ssrInterpolate(_ctx.$t("misc.prompt.page.introTitle"))}<span data-v-6e24df54>${ssrInterpolate(_ctx.$t("misc.prompt.page.introTitleAccent"))}</span></p><p class="prompts-intro__description" data-v-6e24df54>${ssrInterpolate(_ctx.$t("misc.prompt.page.introDescription"))}</p></div>`);
      if (__props.metadata) {
        _push(`<div class="prompts-intro__index"${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.page.countLabel"))} data-v-6e24df54><strong data-v-6e24df54>${ssrInterpolate(String(__props.metadata.stats.prompts).padStart(2, "0"))}</strong><span class="prompts-intro__label" data-v-6e24df54>${ssrInterpolate(_ctx.$t("misc.prompt.page.countUnit"))}</span>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:move-up-right",
          size: "22"
        }, null, _parent));
        _push(`</div>`);
      } else _push(`<!---->`);
      _push(`</section>`);
    };
  }
});
var _sfc_setup$15 = PromptIntro_vue_vue_type_script_setup_true_lang_default.setup;
PromptIntro_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/prompt/PromptIntro.vue");
  return _sfc_setup$15 ? _sfc_setup$15(props, ctx) : void 0;
};
var PromptIntro_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PromptIntro_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-6e24df54"]]), { __name: "PromptIntro" });
var PromptAuthBanner_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PromptAuthBanner",
  __ssrInlineRender: true,
  props: {
    authError: {},
    restoringPending: { type: Boolean }
  },
  emits: ["restore", "login"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "prompts-auth",
        role: "status"
      }, _attrs))} data-v-1ae0c454>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:lock-keyhole",
        size: "18"
      }, null, _parent));
      _push(`<div data-v-1ae0c454><strong data-v-1ae0c454>${ssrInterpolate(__props.restoringPending ? _ctx.$t("misc.prompt.page.authChecking") : __props.authError || _ctx.$t("misc.prompt.page.authHint"))}</strong><p data-v-1ae0c454>${ssrInterpolate(_ctx.$t("misc.prompt.page.authPublic"))}</p></div>`);
      if (__props.authError) _push(`<button type="button"${ssrIncludeBooleanAttr(__props.restoringPending) ? " disabled" : ""} data-v-1ae0c454>${ssrInterpolate(_ctx.$t("misc.prompt.page.authRetry"))}</button>`);
      else _push(`<!---->`);
      _push(`<button type="button"${ssrIncludeBooleanAttr(__props.restoringPending) ? " disabled" : ""} data-v-1ae0c454>${ssrInterpolate(_ctx.$t("misc.prompt.page.login"))}</button></div>`);
    };
  }
});
var _sfc_setup$14 = PromptAuthBanner_vue_vue_type_script_setup_true_lang_default.setup;
PromptAuthBanner_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/prompt/PromptAuthBanner.vue");
  return _sfc_setup$14 ? _sfc_setup$14(props, ctx) : void 0;
};
var PromptAuthBanner_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PromptAuthBanner_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1ae0c454"]]), { __name: "PromptAuthBanner" });
var PromptToolbar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PromptToolbar",
  __ssrInlineRender: true,
  props: {
    ready: { type: Boolean },
    draftView: { type: Boolean },
    isOwner: { type: Boolean },
    metadata: {},
    query: {},
    filtered: { type: Boolean },
    currentError: {},
    currentPending: { type: Boolean },
    currentStale: { type: Boolean },
    total: {},
    keyword: {}
  },
  emits: [
    "changeQuery",
    "setView",
    "update:keyword",
    "submitSearch",
    "startComposition",
    "endComposition"
  ],
  setup(__props, { expose: __expose }) {
    const props = __props;
    const allTags = ref(false);
    const publicViewButton = ref(null);
    const visibleTags = computed(() => {
      const tags = allTags.value ? [...props.metadata?.tags ?? []] : (props.metadata?.tags ?? []).slice(0, 7);
      if (props.query.tag && !tags.some((tag) => tag.label === props.query.tag)) tags.push({
        label: props.query.tag,
        count: 0
      });
      return tags;
    });
    __expose({ focusPublicView: () => publicViewButton.value?.focus() });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonSearchBox = SearchBox_default;
      _push(`<!--[--><div class="prompts-toolbar" data-v-0cd6a99e><div class="prompts-views"${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.page.viewsLabel"))} data-v-0cd6a99e><button type="button"${ssrRenderAttr("aria-pressed", !__props.draftView)}${ssrIncludeBooleanAttr(!__props.ready) ? " disabled" : ""} data-v-0cd6a99e>${ssrInterpolate(_ctx.$t("misc.prompt.page.viewAll"))}`);
      if (__props.metadata) _push(`<span class="prompts-views__count" data-v-0cd6a99e>${ssrInterpolate(__props.metadata.stats.prompts)}</span>`);
      else _push(`<!---->`);
      _push(`</button>`);
      if (__props.isOwner) {
        _push(`<button type="button"${ssrRenderAttr("aria-pressed", __props.draftView)}${ssrIncludeBooleanAttr(!__props.ready) ? " disabled" : ""} data-v-0cd6a99e>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:file-pen-line",
          size: "14"
        }, null, _parent));
        _push(`${ssrInterpolate(_ctx.$t("misc.prompt.page.viewDrafts"))}</button>`);
      } else _push(`<!---->`);
      _push(`</div>`);
      _push(ssrRenderComponent(_component_CommonSearchBox, {
        "model-value": __props.keyword,
        disabled: !__props.ready,
        placeholder: _ctx.$t("misc.prompt.page.searchPlaceholder"),
        label: _ctx.$t("misc.prompt.page.searchLabel"),
        "onUpdate:modelValue": ($event) => _ctx.$emit("update:keyword", $event),
        onCompositionstart: ($event) => _ctx.$emit("startComposition"),
        onCompositionend: ($event) => _ctx.$emit("endComposition", $event),
        onKeydown: ($event) => _ctx.$emit("submitSearch")
      }, null, _parent));
      _push(`</div><div class="prompts-filters" data-v-0cd6a99e><label data-v-0cd6a99e>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:sliders-horizontal",
        size: "14"
      }, null, _parent));
      _push(`<select${ssrRenderAttr("value", __props.query.model || "")}${ssrIncludeBooleanAttr(!__props.ready) ? " disabled" : ""}${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.page.modelFilterLabel"))} data-v-0cd6a99e><option value="" data-v-0cd6a99e>${ssrInterpolate(_ctx.$t("misc.prompt.page.allModels"))}</option>`);
      if (__props.query.model && !__props.metadata?.models.some((item) => item.label === __props.query.model)) _push(`<option${ssrRenderAttr("value", __props.query.model)} data-v-0cd6a99e>${ssrInterpolate(__props.query.model)}</option>`);
      else _push(`<!---->`);
      _push(`<!--[-->`);
      ssrRenderList$1(__props.metadata?.models || [], (model) => {
        _push(`<option${ssrRenderAttr("value", model.label)} data-v-0cd6a99e>${ssrInterpolate(model.label)} \xB7 ${ssrInterpolate(model.count)}</option>`);
      });
      _push(`<!--]--></select></label><div class="prompts-tags"${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.page.tagFilterLabel"))} data-v-0cd6a99e><button type="button"${ssrRenderAttr("aria-pressed", !__props.query.tag)}${ssrIncludeBooleanAttr(!__props.ready) ? " disabled" : ""} data-v-0cd6a99e>${ssrInterpolate(_ctx.$t("misc.prompt.page.allTags"))}</button><!--[-->`);
      ssrRenderList$1(unref(visibleTags), (tag) => {
        _push(`<button type="button"${ssrRenderAttr("aria-pressed", __props.query.tag === tag.label)}${ssrIncludeBooleanAttr(!__props.ready) ? " disabled" : ""} data-v-0cd6a99e>${ssrInterpolate(tag.label)}</button>`);
      });
      _push(`<!--]-->`);
      if ((__props.metadata?.tags.length || 0) > 7) {
        _push(`<button type="button"${ssrRenderAttr("aria-expanded", unref(allTags))} data-v-0cd6a99e>${ssrInterpolate(unref(allTags) ? _ctx.$t("misc.prompt.page.collapseTags") : _ctx.$t("misc.prompt.page.moreTags"))}`);
        _push(ssrRenderComponent(_component_Icon, {
          name: unref(allTags) ? "lucide:chevron-up" : "lucide:chevron-down",
          size: "12"
        }, null, _parent));
        _push(`</button>`);
      } else _push(`<!---->`);
      _push(`</div>`);
      if (__props.filtered) _push(`<button type="button" class="prompts-clear" data-v-0cd6a99e>${ssrInterpolate(_ctx.$t("misc.prompt.page.clearFilters"))}</button>`);
      else _push(`<!---->`);
      _push(`</div>`);
      if (__props.filtered) {
        _push(`<div class="prompts-selection" role="group"${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.page.selectionLabel"))} data-v-0cd6a99e><span data-v-0cd6a99e>${ssrInterpolate(__props.currentError ? _ctx.$t("misc.prompt.page.filterIncomplete") : __props.currentPending || __props.currentStale ? _ctx.$t("misc.prompt.page.filtering") : _ctx.$t(__props.draftView ? "misc.prompt.page.foundDrafts" : "misc.prompt.page.foundPrompts", { count: __props.total ?? 0 }, __props.total ?? 0))}</span>`);
        if (__props.query.q) {
          _push(`<button type="button"${ssrIncludeBooleanAttr(!__props.ready) ? " disabled" : ""}${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.page.removeKeyword", { value: __props.query.q }))} data-v-0cd6a99e>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:search",
            size: "12"
          }, null, _parent));
          _push(`<span data-v-0cd6a99e>${ssrInterpolate(__props.query.q)}</span>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            size: "12"
          }, null, _parent));
          _push(`</button>`);
        } else _push(`<!---->`);
        if (__props.query.model) {
          _push(`<button type="button"${ssrIncludeBooleanAttr(!__props.ready) ? " disabled" : ""}${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.page.removeModel", { value: __props.query.model }))} data-v-0cd6a99e><span data-v-0cd6a99e>${ssrInterpolate(__props.query.model)}</span>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            size: "12"
          }, null, _parent));
          _push(`</button>`);
        } else _push(`<!---->`);
        if (__props.query.tag) {
          _push(`<button type="button"${ssrIncludeBooleanAttr(!__props.ready) ? " disabled" : ""}${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.page.removeTag", { value: __props.query.tag }))} data-v-0cd6a99e><span data-v-0cd6a99e>${ssrInterpolate(__props.query.tag)}</span>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            size: "12"
          }, null, _parent));
          _push(`</button>`);
        } else _push(`<!---->`);
        _push(`</div>`);
      } else _push(`<!---->`);
      _push(`<!--]-->`);
    };
  }
});
var _sfc_setup$13 = PromptToolbar_vue_vue_type_script_setup_true_lang_default.setup;
PromptToolbar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/prompt/PromptToolbar.vue");
  return _sfc_setup$13 ? _sfc_setup$13(props, ctx) : void 0;
};
var PromptToolbar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PromptToolbar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-0cd6a99e"]]), { __name: "PromptToolbar" });
var PromptFeedState_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PromptFeedState",
  __ssrInlineRender: true,
  props: {
    draftView: { type: Boolean },
    currentPending: { type: Boolean },
    pageOutOfRange: { type: Boolean },
    currentError: {},
    hasItems: { type: Boolean },
    metadataError: {},
    metadataRetrying: { type: Boolean },
    metadataPending: { type: Boolean },
    draftStale: { type: Boolean },
    stale: { type: Boolean }
  },
  emits: ["retry", "retryMetadata"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      _push(`<!--[-->`);
      if (__props.draftView) {
        _push(`<p class="prompts-result" role="status" data-v-3dd150e3>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:lock-keyhole",
          size: "13"
        }, null, _parent));
        _push(`${ssrInterpolate(_ctx.$t("misc.prompt.page.draftHint"))}</p>`);
      } else _push(`<!---->`);
      if (__props.currentPending || __props.pageOutOfRange || __props.currentError) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        pending: __props.currentPending || __props.pageOutOfRange,
        compact: __props.hasItems,
        title: __props.currentError || _ctx.$t("misc.prompt.page.loading"),
        onRetry: ($event) => _ctx.$emit("retry")
      }, null, _parent));
      else _push(`<!---->`);
      if (__props.metadataError || __props.metadataRetrying) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        compact: "",
        pending: __props.metadataPending,
        title: _ctx.$t("misc.prompt.page.metadataFailed"),
        description: _ctx.$t("misc.prompt.page.metadataFailedHint"),
        onRetry: ($event) => _ctx.$emit("retryMetadata")
      }, null, _parent));
      else _push(`<!---->`);
      if (__props.draftView ? __props.draftStale : __props.stale) _push(`<p class="prompts-result" role="status" data-v-3dd150e3>${ssrInterpolate(_ctx.$t(__props.draftView ? "misc.prompt.page.staleDrafts" : "misc.prompt.page.stalePrompts", { status: _ctx.$t(__props.currentError ? "misc.prompt.page.staleFailed" : "misc.prompt.page.staleUpdating") }))}</p>`);
      else _push(`<!---->`);
      _push(`<!--]-->`);
    };
  }
});
var _sfc_setup$12 = PromptFeedState_vue_vue_type_script_setup_true_lang_default.setup;
PromptFeedState_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/prompt/PromptFeedState.vue");
  return _sfc_setup$12 ? _sfc_setup$12(props, ctx) : void 0;
};
var PromptFeedState_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PromptFeedState_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-3dd150e3"]]), { __name: "PromptFeedState" });
var Card_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Card",
  __ssrInlineRender: true,
  props: {
    item: {},
    ready: { type: Boolean },
    editable: { type: Boolean },
    status: {},
    priority: { type: Boolean }
  },
  emits: ["open", "edit"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonImageFrame = ImageFrame_default;
      const _component_Icon = components_default;
      const _component_CommonTooltip = Tooltip_default;
      _push(`<article${ssrRenderAttrs(mergeProps({
        class: "prompt-card",
        "data-prompt-id": __props.item.id
      }, _attrs))} data-v-bec391ba><div class="prompt-card__visual" data-v-bec391ba>`);
      _push(ssrRenderComponent(_component_CommonImageFrame, {
        src: __props.item.imageUrl,
        alt: __props.item.imageAlt || __props.item.title,
        width: __props.item.width || void 0,
        height: __props.item.height || void 0,
        priority: __props.priority,
        sizes: "(min-width: 640px) 330px, 50vw"
      }, null, _parent));
      _push(`<button type="button" class="prompt-card__open"${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.card.open", { title: __props.item.title }))}${ssrRenderAttr("data-focus-key", `prompt-open-${__props.item.id}`)}${ssrIncludeBooleanAttr(!__props.ready) ? " disabled" : ""} data-v-bec391ba><span class="prompt-card__open-label" data-v-bec391ba>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:scan-text",
        size: "16"
      }, null, _parent));
      _push(`${ssrInterpolate(_ctx.$t("misc.prompt.card.openLabel"))}`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:arrow-up-right",
        size: "15"
      }, null, _parent));
      _push(`</span></button>`);
      if (__props.status === "draft") _push(`<span class="prompt-card__draft" data-v-bec391ba>${ssrInterpolate(_ctx.$t("misc.prompt.shared.draft"))}</span>`);
      else _push(`<!---->`);
      _push(`</div><div class="prompt-card__caption" data-v-bec391ba><div class="prompt-card__meta" data-v-bec391ba><span data-v-bec391ba>${ssrInterpolate(__props.item.model || _ctx.$t("misc.prompt.shared.modelUnset"))}</span>`);
      if (__props.item.tags[0]) _push(`<span data-v-bec391ba>${ssrInterpolate(__props.item.tags[0])}</span>`);
      else _push(`<!---->`);
      _push(`</div><div class="prompt-card__title-row" data-v-bec391ba><h2 data-v-bec391ba>`);
      _push(ssrRenderComponent(_component_CommonTooltip, {
        content: __props.item.title,
        placement: "top"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`<button type="button"${ssrIncludeBooleanAttr(!__props.ready) ? " disabled" : ""}${ssrRenderAttr("data-focus-key", `prompt-title-${__props.item.id}`)} data-v-bec391ba${_scopeId}>${ssrInterpolate(__props.item.title)}</button>`);
          else return [createVNode("button", {
            type: "button",
            disabled: !__props.ready,
            "data-focus-key": `prompt-title-${__props.item.id}`,
            onClick: ($event) => _ctx.$emit("open", __props.item.id)
          }, toDisplayString(__props.item.title), 9, [
            "disabled",
            "data-focus-key",
            "onClick"
          ])];
        }),
        _: 1
      }, _parent));
      _push(`</h2>`);
      if (__props.editable) {
        _push(`<button class="prompt-card__edit" type="button"${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.card.edit", { title: __props.item.title }))}${ssrRenderAttr("data-focus-key", `prompt-edit-${__props.item.id}`)}${ssrIncludeBooleanAttr(!__props.ready) ? " disabled" : ""} data-v-bec391ba>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:pencil",
          size: "15"
        }, null, _parent));
        _push(`</button>`);
      } else _push(`<!---->`);
      _push(`</div>`);
      if (__props.item.description) _push(`<p data-v-bec391ba>${ssrInterpolate(__props.item.description)}</p>`);
      else _push(`<!---->`);
      _push(`</div></article>`);
    };
  }
});
var _sfc_setup$11 = Card_vue_vue_type_script_setup_true_lang_default.setup;
Card_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/prompt/Card.vue");
  return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
var Card_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Card_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-bec391ba"]]), { __name: "PromptCard" });
var Grid_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Grid",
  __ssrInlineRender: true,
  props: {
    items: {},
    ready: { type: Boolean },
    editable: { type: Boolean },
    draft: { type: Boolean }
  },
  emits: ["open", "edit"],
  setup(__props) {
    const props = __props;
    ref(null);
    function observeCards() {
    }
    watch(() => [
      props.items,
      props.ready,
      props.editable,
      props.draft
    ], observeCards, {
      deep: true,
      flush: "post"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_PromptCard = Card_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "prompts-grid" }, _attrs))} data-v-5f117334><div class="prompt-grid__layout" data-v-5f117334><!--[-->`);
      ssrRenderList$1(__props.items, (item, index) => {
        _push(`<div class="prompt-grid__item" data-v-5f117334>`);
        _push(ssrRenderComponent(_component_PromptCard, {
          item,
          ready: __props.ready,
          priority: index < 2,
          editable: __props.editable,
          status: __props.draft ? "draft" : "published",
          onOpen: ($event) => _ctx.$emit("open", $event),
          onEdit: ($event) => _ctx.$emit("edit", $event)
        }, null, _parent));
        _push(`</div>`);
      });
      _push(`<!--]--></div></div>`);
    };
  }
});
var _sfc_setup$10 = Grid_vue_vue_type_script_setup_true_lang_default.setup;
Grid_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/prompt/Grid.vue");
  return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
var Grid_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Grid_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-5f117334"]]), { __name: "PromptGrid" });
var PromptPagination_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PromptPagination",
  __ssrInlineRender: true,
  props: {
    total: {},
    pageOutOfRange: { type: Boolean },
    hasItems: { type: Boolean },
    page: {},
    pageCount: {},
    draftView: { type: Boolean },
    ready: { type: Boolean },
    currentPending: { type: Boolean }
  },
  emits: ["changePage"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      if (__props.total !== null && !__props.pageOutOfRange && (__props.hasItems || __props.page > 1)) {
        _push(`<footer${ssrRenderAttrs(mergeProps({ class: "prompts-bottom" }, _attrs))} data-v-72d895cd><p data-v-72d895cd>${ssrInterpolate(_ctx.$t(__props.draftView ? "misc.prompt.page.totalDrafts" : "misc.prompt.page.totalPrompts", { count: __props.total }, __props.total))}<span data-v-72d895cd> / </span>${ssrInterpolate(_ctx.$t("misc.prompt.page.newestFirst"))}</p>`);
        if (__props.total > 12 || __props.page > 1) {
          _push(`<nav${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.page.paginationLabel"))} data-v-72d895cd><button type="button"${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.page.previousPage"))}${ssrIncludeBooleanAttr(!__props.ready || __props.currentPending || __props.page <= 1) ? " disabled" : ""} data-v-72d895cd>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:arrow-left",
            size: "16"
          }, null, _parent));
          _push(`</button><span data-v-72d895cd>${ssrInterpolate(__props.page)} / ${ssrInterpolate(__props.pageCount)}</span><button type="button"${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.page.nextPage"))}${ssrIncludeBooleanAttr(!__props.ready || __props.currentPending || __props.page * 12 >= __props.total) ? " disabled" : ""} data-v-72d895cd>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:arrow-right",
            size: "16"
          }, null, _parent));
          _push(`</button></nav>`);
        } else _push(`<!---->`);
        _push(`</footer>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$9 = PromptPagination_vue_vue_type_script_setup_true_lang_default.setup;
PromptPagination_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/prompt/PromptPagination.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var PromptPagination_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PromptPagination_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-72d895cd"]]), { __name: "PromptPagination" });
var DetailToolbar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "DetailToolbar",
  __ssrInlineRender: true,
  props: {
    draft: { type: Boolean },
    navigationCount: {},
    position: {},
    canPrevious: { type: Boolean },
    canNext: { type: Boolean },
    pending: { type: Boolean }
  },
  emits: [
    "previous",
    "next",
    "close"
  ],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonTooltip = Tooltip_default;
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "prompt-detail__toolbar" }, _attrs))} data-v-8ea278d0><span data-v-8ea278d0>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: __props.draft ? "lucide:lock-keyhole" : "lucide:aperture",
        size: "15"
      }, null, _parent));
      _push(`${ssrInterpolate(__props.draft ? _ctx.$t("misc.prompt.detail.draftBadge") : _ctx.$t("misc.prompt.detail.badge"))}</span>`);
      if (__props.navigationCount > 1 && __props.position > 0) {
        _push(`<nav class="prompt-detail__navigation"${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.detail.navigationLabel"))} data-v-8ea278d0>`);
        _push(ssrRenderComponent(_component_CommonTooltip, {
          content: _ctx.$t("misc.prompt.detail.navigationHint"),
          placement: "bottom"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`<span class="prompt-detail__navigation-count" data-v-8ea278d0${_scopeId}>${ssrInterpolate(_ctx.$t("misc.prompt.detail.position", {
              position: __props.position,
              total: __props.navigationCount
            }))}</span>`);
            else return [createVNode("span", { class: "prompt-detail__navigation-count" }, toDisplayString(_ctx.$t("misc.prompt.detail.position", {
              position: __props.position,
              total: __props.navigationCount
            })), 1)];
          }),
          _: 1
        }, _parent));
        _push(`<button type="button"${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.detail.previous"))}${ssrRenderAttr("aria-disabled", !__props.canPrevious || __props.pending)} data-v-8ea278d0>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:chevron-left",
          size: "18"
        }, null, _parent));
        _push(`</button><button type="button"${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.detail.next"))}${ssrRenderAttr("aria-disabled", !__props.canNext || __props.pending)} data-v-8ea278d0>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:chevron-right",
          size: "18"
        }, null, _parent));
        _push(`</button></nav>`);
      } else _push(`<!---->`);
      _push(`<button class="prompt-detail__close" type="button"${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.detail.close"))} data-v-8ea278d0>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:x",
        size: "20"
      }, null, _parent));
      _push(`</button></header>`);
    };
  }
});
var _sfc_setup$8 = DetailToolbar_vue_vue_type_script_setup_true_lang_default.setup;
DetailToolbar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/prompt/DetailToolbar.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var DetailToolbar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(DetailToolbar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-8ea278d0"]]), { __name: "PromptDetailToolbar" });
var DetailBody_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "DetailBody",
  __ssrInlineRender: true,
  props: {
    item: {},
    editable: { type: Boolean },
    draft: { type: Boolean },
    copied: {},
    copying: { type: Boolean }
  },
  emits: [
    "copy",
    "share",
    "edit"
  ],
  setup(__props) {
    const { t } = useI18n();
    const characterCount = (text) => t("misc.prompt.detail.characters", { count: formatNumber(text.length) }, text.length);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "prompt-detail__body" }, _attrs))} data-v-e7a6d856><p class="prompt-detail__eyebrow" data-v-e7a6d856><span data-v-e7a6d856>${ssrInterpolate(__props.item.model || _ctx.$t("misc.prompt.shared.modelUnset"))}</span>`);
      if (__props.item.width && __props.item.height) _push(`<span data-v-e7a6d856>${ssrInterpolate(__props.item.width)} \xD7 ${ssrInterpolate(__props.item.height)}</span>`);
      else _push(`<!---->`);
      _push(`</p><h2 data-v-e7a6d856>${ssrInterpolate(__props.item.title)}</h2>`);
      if (__props.item.description) _push(`<p class="prompt-detail__description" data-v-e7a6d856>${ssrInterpolate(__props.item.description)}</p>`);
      else _push(`<!---->`);
      if (__props.item.tags.length) {
        _push(`<div class="prompt-detail__tags" data-v-e7a6d856><!--[-->`);
        ssrRenderList$1(__props.item.tags, (tag) => {
          _push(`<span data-v-e7a6d856>${ssrInterpolate(tag)}</span>`);
        });
        _push(`<!--]--></div>`);
      } else _push(`<!---->`);
      _push(`<section class="prompt-detail__text" data-v-e7a6d856><header data-v-e7a6d856><div data-v-e7a6d856><h3 data-v-e7a6d856>${ssrInterpolate(_ctx.$t("misc.prompt.detail.promptHeading"))}</h3><span class="prompt-detail__length" data-v-e7a6d856>${ssrInterpolate(characterCount(__props.item.prompt))}</span></div><button type="button"${ssrRenderAttr("aria-disabled", __props.copying)} data-v-e7a6d856>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: __props.copied === "prompt" ? "lucide:check" : "lucide:copy",
        size: "15"
      }, null, _parent));
      _push(`${ssrInterpolate(__props.copied === "prompt" ? _ctx.$t("misc.prompt.detail.copied") : _ctx.$t("misc.prompt.detail.copyPrompt"))}</button></header><p dir="auto" data-v-e7a6d856>${ssrInterpolate(__props.item.prompt)}</p></section>`);
      if (__props.item.negativePrompt) {
        _push(`<section class="prompt-detail__text prompt-detail__text--negative" data-v-e7a6d856><header data-v-e7a6d856><div data-v-e7a6d856><h3 data-v-e7a6d856>${ssrInterpolate(_ctx.$t("misc.prompt.detail.negativeHeading"))}</h3><span class="prompt-detail__length" data-v-e7a6d856>${ssrInterpolate(characterCount(__props.item.negativePrompt))}</span></div><button type="button"${ssrRenderAttr("aria-disabled", __props.copying)} data-v-e7a6d856>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: __props.copied === "negative" ? "lucide:check" : "lucide:copy",
          size: "14"
        }, null, _parent));
        _push(`${ssrInterpolate(__props.copied === "negative" ? _ctx.$t("misc.prompt.detail.copied") : _ctx.$t("misc.prompt.detail.copy"))}</button></header><p dir="auto" data-v-e7a6d856>${ssrInterpolate(__props.item.negativePrompt)}</p></section>`);
      } else _push(`<!---->`);
      _push(`<p class="prompt-detail__hint" data-v-e7a6d856>${ssrInterpolate(_ctx.$t("misc.prompt.detail.hint"))}</p><footer data-v-e7a6d856>`);
      if (__props.item.sourceUrl) {
        _push(`<a${ssrRenderAttr("href", __props.item.sourceUrl)} target="_blank" rel="noopener noreferrer" data-v-e7a6d856>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:external-link",
          size: "15"
        }, null, _parent));
        _push(`${ssrInterpolate(_ctx.$t("misc.prompt.detail.viewSource"))}</a>`);
      } else _push(`<!---->`);
      if (!__props.draft) {
        _push(`<button type="button"${ssrRenderAttr("aria-disabled", __props.copying)} data-v-e7a6d856>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:link",
          size: "15"
        }, null, _parent));
        _push(`${ssrInterpolate(__props.copied === "link" ? _ctx.$t("misc.prompt.detail.linkCopied") : _ctx.$t("misc.prompt.detail.share"))}</button>`);
      } else _push(`<!---->`);
      if (__props.editable) {
        _push(`<button type="button" data-v-e7a6d856>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:pencil",
          size: "15"
        }, null, _parent));
        _push(`${ssrInterpolate(_ctx.$t("misc.prompt.detail.edit"))}</button>`);
      } else _push(`<!---->`);
      _push(`</footer></div>`);
    };
  }
});
var _sfc_setup$7 = DetailBody_vue_vue_type_script_setup_true_lang_default.setup;
DetailBody_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/prompt/DetailBody.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var DetailBody_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(DetailBody_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e7a6d856"]]), { __name: "PromptDetailBody" });
var Detail_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Detail",
  __ssrInlineRender: true,
  props: {
    visible: { type: Boolean },
    item: {},
    pending: { type: Boolean },
    error: {},
    editable: { type: Boolean },
    draft: { type: Boolean },
    position: { default: 0 },
    navigationCount: { default: 0 },
    canPrevious: {
      type: Boolean,
      default: false
    },
    canNext: {
      type: Boolean,
      default: false
    }
  },
  emits: [
    "close",
    "retry",
    "edit",
    "previous",
    "next"
  ],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const { t } = useI18n();
    const dialog = ref(null), copied = ref(""), copyMessage = ref(""), copying = ref(false), manualLink = ref("");
    let copyGeneration = 0;
    let timer;
    useModalFocus(() => props.visible, dialog);
    async function copy(text, kind) {
      if (copying.value) return;
      const generation = ++copyGeneration;
      clearTimeout(timer);
      copying.value = true;
      copied.value = "";
      manualLink.value = "";
      copyMessage.value = "";
      try {
        await (void 0).clipboard.writeText(text);
        if (generation !== copyGeneration || !props.visible) return;
        copied.value = kind;
        copyMessage.value = t(kind === "link" ? "misc.prompt.detail.copiedLink" : "misc.prompt.detail.copiedPrompt");
        clearTimeout(timer);
        timer = setTimeout(() => {
          copied.value = "";
          copyMessage.value = "";
        }, 2500);
      } catch {
        if (generation !== copyGeneration || !props.visible) return;
        copied.value = "";
        if (kind === "link") {
          manualLink.value = text;
          copyMessage.value = t("misc.prompt.detail.clipboardDenied");
        } else copyMessage.value = t("misc.prompt.detail.copyFailed");
      } finally {
        if (generation === copyGeneration) copying.value = false;
      }
    }
    function share() {
      if (props.item) copy(`${(void 0).location.origin}/prompts?prompt=${props.item.id}`, "link");
    }
    watch([() => props.visible, () => props.item], () => {
      copyGeneration++;
      copying.value = false;
      copied.value = "";
      copyMessage.value = "";
      manualLink.value = "";
      clearTimeout(timer);
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_PromptDetailToolbar = DetailToolbar_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_CommonImageFrame = ImageFrame_default;
      const _component_Icon = components_default;
      const _component_PromptDetailBody = DetailBody_default;
      ssrRenderTeleport(_push, (_push2) => {
        if (__props.visible) {
          _push2(`<div class="prompt-detail" role="dialog" aria-modal="true"${ssrRenderAttr("aria-label", __props.item?.title || _ctx.$t("misc.prompt.detail.fallbackLabel"))} tabindex="-1" data-v-46217428><div class="prompt-detail__panel" data-v-46217428>`);
          _push2(ssrRenderComponent(_component_PromptDetailToolbar, {
            draft: __props.draft,
            "navigation-count": __props.navigationCount,
            position: __props.position,
            "can-previous": __props.canPrevious,
            "can-next": __props.canNext,
            pending: __props.pending,
            onPrevious: ($event) => _ctx.$emit("previous"),
            onNext: ($event) => _ctx.$emit("next"),
            onClose: ($event) => _ctx.$emit("close")
          }, null, _parent));
          if (unref(copyMessage)) {
            _push2(`<div class="prompt-detail__notice" data-v-46217428><p role="status" class="prompt-detail__copy-status" data-v-46217428>${ssrInterpolate(unref(copyMessage))}</p>`);
            if (unref(manualLink)) _push2(`<label class="prompt-detail__manual-link" data-v-46217428>${ssrInterpolate(_ctx.$t("misc.prompt.detail.shareLink"))}<input${ssrRenderAttr("value", unref(manualLink))} readonly data-v-46217428></label>`);
            else _push2(`<!---->`);
            _push2(`</div>`);
          } else _push2(`<!---->`);
          _push2(`<div class="prompt-detail__content" data-v-46217428>`);
          if (__props.pending || __props.error) {
            _push2(`<div class="prompt-detail__feedback" data-v-46217428>`);
            _push2(ssrRenderComponent(_component_CommonRequestFeedback, {
              pending: __props.pending,
              title: __props.error || _ctx.$t("misc.prompt.detail.loading"),
              onRetry: ($event) => _ctx.$emit("retry")
            }, null, _parent));
            _push2(`</div>`);
          } else if (__props.item) {
            _push2(`<!--[--><div class="prompt-detail__image" data-v-46217428>`);
            _push2(ssrRenderComponent(_component_CommonImageFrame, {
              src: __props.item.imageUrl,
              alt: __props.item.imageAlt || __props.item.title,
              width: __props.item.width || void 0,
              height: __props.item.height || void 0,
              fit: "contain",
              loading: "eager"
            }, null, _parent));
            _push2(`<a class="prompt-detail__original"${ssrRenderAttr("href", __props.item.imageUrl)} target="_blank" rel="noopener noreferrer" data-v-46217428>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:expand",
              size: "14"
            }, null, _parent));
            _push2(`${ssrInterpolate(_ctx.$t("misc.prompt.detail.viewOriginal"))}<span class="sr-only" data-v-46217428>${ssrInterpolate(_ctx.$t("misc.prompt.detail.newTab"))}</span></a></div>`);
            _push2(ssrRenderComponent(_component_PromptDetailBody, {
              item: __props.item,
              editable: __props.editable,
              draft: __props.draft,
              copied: unref(copied),
              copying: unref(copying),
              onCopy: copy,
              onShare: share,
              onEdit: ($event) => _ctx.$emit("edit", $event)
            }, null, _parent));
            _push2(`<!--]-->`);
          } else _push2(`<!---->`);
          _push2(`</div></div></div>`);
        } else _push2(`<!---->`);
      }, "body", false, _parent);
    };
  }
});
var _sfc_setup$6 = Detail_vue_vue_type_script_setup_true_lang_default.setup;
Detail_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/prompt/Detail.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var Detail_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Detail_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-46217428"]]), { __name: "PromptDetail" });
var EditorComparison_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "EditorComparison",
  __ssrInlineRender: true,
  props: {
    loading: { type: Boolean },
    error: {},
    ready: { type: Boolean },
    requiresReload: { type: Boolean },
    notice: {},
    localError: {},
    recovery: {},
    serverVersion: {},
    saving: { type: Boolean }
  },
  emits: [
    "load",
    "persist",
    "restoreRecovery",
    "discardRecovery",
    "merge"
  ],
  setup(__props, { expose: __expose }) {
    const root = ref(null);
    __expose({ focus: () => root.value?.focus() });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonImageFrame = ImageFrame_default;
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "root",
        ref: root,
        class: "prompt-editor__feedback",
        tabindex: "-1"
      }, _attrs))} data-v-2e048c5e>`);
      if (__props.loading) _push(`<p data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.loading"))}</p>`);
      else _push(`<!---->`);
      if (__props.error) {
        _push(`<p role="alert" data-v-2e048c5e>${ssrInterpolate(__props.error)}`);
        if (!__props.ready && !__props.requiresReload) _push(`<button type="button"${ssrIncludeBooleanAttr(__props.loading) ? " disabled" : ""} data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.reload"))}</button>`);
        else _push(`<!---->`);
        _push(`</p>`);
      } else _push(`<!---->`);
      if (__props.requiresReload) _push(`<p data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.requiresReload"))}</p>`);
      else _push(`<!---->`);
      if (__props.notice) _push(`<p data-v-2e048c5e>${ssrInterpolate(__props.notice)}</p>`);
      else _push(`<!---->`);
      if (__props.localError) _push(`<p role="alert" data-v-2e048c5e>${ssrInterpolate(__props.localError)}<button type="button" data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.retryPersist"))}</button></p>`);
      else _push(`<!---->`);
      if (__props.recovery) _push(`<section class="prompt-editor__recovery" data-v-2e048c5e><h3 data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.recoveryTitle"))}</h3><p data-v-2e048c5e>${ssrInterpolate(__props.recovery.form.title || _ctx.$t("misc.prompt.editor.untitled"))} \xB7 ${ssrInterpolate(__props.recovery.savedAt)}</p><details data-v-2e048c5e><summary data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.recoveryView"))}</summary><dl class="prompt-editor__comparison" data-v-2e048c5e><div data-v-2e048c5e><dt data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.fieldPrompt"))}</dt><dd class="prompt-editor__long-text" tabindex="0" dir="auto" data-v-2e048c5e>${ssrInterpolate(__props.recovery.form.prompt || _ctx.$t("misc.prompt.editor.empty"))}</dd></div><div data-v-2e048c5e><dt data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.fieldDescription"))}</dt><dd class="prompt-editor__long-text" tabindex="0" data-v-2e048c5e>${ssrInterpolate(__props.recovery.form.description || _ctx.$t("misc.prompt.editor.empty"))}</dd></div><div data-v-2e048c5e><dt data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.fieldNegative"))}</dt><dd class="prompt-editor__long-text" tabindex="0" dir="auto" data-v-2e048c5e>${ssrInterpolate(__props.recovery.form.negativePrompt || _ctx.$t("misc.prompt.editor.empty"))}</dd></div><div data-v-2e048c5e><dt data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.fieldModelTags"))}</dt><dd data-v-2e048c5e>${ssrInterpolate(__props.recovery.form.model || _ctx.$t("misc.prompt.shared.modelUnset"))} \xB7 ${ssrInterpolate(__props.recovery.form.tags.join(" / ") || _ctx.$t("misc.prompt.editor.noTags"))}</dd></div><div data-v-2e048c5e><dt data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.fieldImageSource"))}</dt><dd data-v-2e048c5e>${ssrInterpolate(__props.recovery.form.imageSource === "external" ? __props.recovery.form.externalImageUrl || _ctx.$t("misc.prompt.editor.externalUnset") : __props.recovery.form.mediaId ? _ctx.$t("misc.prompt.editor.mediaSelected") : _ctx.$t("misc.prompt.editor.noImage"))}</dd></div><div data-v-2e048c5e><dt data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.fieldImageAlt"))}</dt><dd data-v-2e048c5e>${ssrInterpolate(__props.recovery.form.imageAlt || _ctx.$t("misc.prompt.editor.empty"))}</dd></div><div data-v-2e048c5e><dt data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.fieldSource"))}</dt><dd data-v-2e048c5e>${ssrInterpolate(__props.recovery.form.sourceUrl || _ctx.$t("misc.prompt.editor.empty"))}</dd></div></dl></details><button type="button"${ssrIncludeBooleanAttr(!__props.ready || __props.saving) ? " disabled" : ""} data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.restore"))}</button><button type="button"${ssrIncludeBooleanAttr(__props.saving) ? " disabled" : ""} data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.discard"))}</button></section>`);
      else _push(`<!---->`);
      if (__props.serverVersion) {
        _push(`<section class="prompt-editor__recovery" data-v-2e048c5e><h3 data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.serverTitle", { revision: __props.serverVersion.revision }))}</h3><details open data-v-2e048c5e><summary data-v-2e048c5e>${ssrInterpolate(__props.serverVersion.title)} \xB7 ${ssrInterpolate(__props.serverVersion.status === "published" ? _ctx.$t("misc.prompt.editor.statusPublished") : _ctx.$t("misc.prompt.shared.draft"))}</summary><p data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.serverHint"))}</p><dl class="prompt-editor__comparison" data-v-2e048c5e><div data-v-2e048c5e><dt data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.fieldPrompt"))}</dt><dd class="prompt-editor__long-text" tabindex="0" dir="auto" data-v-2e048c5e>${ssrInterpolate(__props.serverVersion.prompt)}</dd></div><div data-v-2e048c5e><dt data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.fieldDescription"))}</dt><dd class="prompt-editor__long-text" tabindex="0" data-v-2e048c5e>${ssrInterpolate(__props.serverVersion.description || _ctx.$t("misc.prompt.editor.empty"))}</dd></div><div data-v-2e048c5e><dt data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.fieldNegative"))}</dt><dd class="prompt-editor__long-text" tabindex="0" dir="auto" data-v-2e048c5e>${ssrInterpolate(__props.serverVersion.negativePrompt || _ctx.$t("misc.prompt.editor.empty"))}</dd></div><div data-v-2e048c5e><dt data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.fieldModelTags"))}</dt><dd data-v-2e048c5e>${ssrInterpolate(__props.serverVersion.model || _ctx.$t("misc.prompt.shared.modelUnset"))} \xB7 ${ssrInterpolate(__props.serverVersion.tags.join(" / ") || _ctx.$t("misc.prompt.editor.noTags"))}</dd></div><div data-v-2e048c5e><dt data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.fieldImage"))}</dt><dd data-v-2e048c5e>`);
        _push(ssrRenderComponent(_component_CommonImageFrame, {
          class: "prompt-editor__comparison-image",
          src: __props.serverVersion.imageUrl,
          alt: __props.serverVersion.imageAlt || __props.serverVersion.title,
          width: __props.serverVersion.width || void 0,
          height: __props.serverVersion.height || void 0,
          fit: "contain"
        }, null, _parent));
        _push(`<span data-v-2e048c5e>${ssrInterpolate(__props.serverVersion.mediaId ? _ctx.$t("misc.prompt.editor.mediaImage") : _ctx.$t("misc.prompt.editor.externalImage"))}</span><a${ssrRenderAttr("href", __props.serverVersion.imageUrl)} target="_blank" rel="noopener noreferrer" data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.openServerImage"))}`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:external-link",
          size: "13"
        }, null, _parent));
        _push(`</a></dd></div><div data-v-2e048c5e><dt data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.fieldImageAlt"))}</dt><dd data-v-2e048c5e>${ssrInterpolate(__props.serverVersion.imageAlt || _ctx.$t("misc.prompt.editor.empty"))}</dd></div><div data-v-2e048c5e><dt data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.fieldSource"))}</dt><dd data-v-2e048c5e>`);
        if (__props.serverVersion.sourceUrl) {
          _push(`<a${ssrRenderAttr("href", __props.serverVersion.sourceUrl)} target="_blank" rel="noopener noreferrer" data-v-2e048c5e>${ssrInterpolate(__props.serverVersion.sourceUrl)}`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:external-link",
            size: "13"
          }, null, _parent));
          _push(`</a>`);
        } else _push(`<span data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.empty"))}</span>`);
        _push(`</dd></div></dl></details><button type="button"${ssrIncludeBooleanAttr(__props.saving) ? " disabled" : ""} data-v-2e048c5e>${ssrInterpolate(_ctx.$t("misc.prompt.editor.merge"))}</button></section>`);
      } else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$5 = EditorComparison_vue_vue_type_script_setup_true_lang_default.setup;
EditorComparison_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/prompt/EditorComparison.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var EditorComparison_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(EditorComparison_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-2e048c5e"]]), { __name: "PromptEditorComparison" });
var EditorVisual_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "EditorVisual",
  __ssrInlineRender: true,
  props: {
    attempted: { type: Boolean },
    fieldErrors: {}
  },
  emits: ["openMedia"],
  setup(__props, { expose: __expose }) {
    const props = __props;
    const form = inject("promptForm");
    const { t } = useI18n();
    const mediaButton = ref(null);
    const previewUrl = computed(() => form.imageSource === "external" ? form.externalImageUrl : form.mediaId ? `/api/v1/media/${form.mediaId}.webp` : "");
    const fieldLabelKeys = {
      externalImageUrl: "externalUrl",
      imageAlt: "fieldImageAlt"
    };
    function fieldAttributes(field) {
      const descriptions = [props.attempted && props.fieldErrors[field] ? `prompt-editor-${field}-error` : ""].filter(Boolean).join(" ");
      return {
        "data-prompt-field": field,
        "aria-label": fieldLabelKeys[field] ? t(`misc.prompt.editor.${fieldLabelKeys[field]}`) : void 0,
        "aria-invalid": props.attempted && !!props.fieldErrors[field] || void 0,
        "aria-describedby": descriptions || void 0
      };
    }
    __expose({ focusMediaButton: () => mediaButton.value?.focus({ preventScroll: true }) });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonImageFrame = ImageFrame_default;
      const _component_Icon = components_default;
      let _temp0, _temp1;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "prompt-editor__visual" }, _attrs))} data-v-b51f5c67><h3 data-v-b51f5c67>${ssrInterpolate(_ctx.$t("misc.prompt.editor.visualTitle"))}</h3><p data-v-b51f5c67>${ssrInterpolate(_ctx.$t("misc.prompt.editor.visualHint"))}</p><div class="prompt-editor__preview" data-v-b51f5c67>`);
      if (unref(previewUrl)) _push(ssrRenderComponent(_component_CommonImageFrame, {
        src: unref(previewUrl),
        alt: unref(form).imageAlt || unref(form).title || _ctx.$t("misc.prompt.editor.previewAlt"),
        fit: "contain",
        loading: "eager"
      }, null, _parent));
      else {
        _push(`<div class="prompt-editor__placeholder" data-v-b51f5c67>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:image-plus",
          size: "30"
        }, null, _parent));
        _push(`<span data-v-b51f5c67>${ssrInterpolate(_ctx.$t("misc.prompt.editor.placeholder"))}</span></div>`);
      }
      _push(`</div><div class="prompt-editor__source" role="group"${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.editor.sourceLabel"))} data-v-b51f5c67><button type="button"${ssrRenderAttr("aria-pressed", unref(form).imageSource === "media")} data-v-b51f5c67>${ssrInterpolate(_ctx.$t("misc.prompt.editor.sourceMedia"))}</button><button type="button"${ssrRenderAttr("aria-pressed", unref(form).imageSource === "external")} data-v-b51f5c67>${ssrInterpolate(_ctx.$t("misc.prompt.editor.sourceExternal"))}</button></div>`);
      if (unref(form).imageSource === "media") {
        _push(`<button${ssrRenderAttrs(mergeProps({
          ref_key: "mediaButton",
          ref: mediaButton
        }, fieldAttributes("mediaId"), {
          type: "button",
          class: "prompt-editor__secondary"
        }))} data-v-b51f5c67>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:upload",
          size: "16"
        }, null, _parent));
        _push(`${ssrInterpolate(unref(form).mediaId ? _ctx.$t("misc.prompt.editor.changeImage") : _ctx.$t("misc.prompt.editor.chooseImage"))}</button>`);
      } else _push(`<!---->`);
      if (__props.attempted && __props.fieldErrors.mediaId) _push(`<small id="prompt-editor-mediaId-error" class="prompt-editor__field-error" data-v-b51f5c67>${ssrInterpolate(__props.fieldErrors.mediaId)}</small>`);
      else _push(`<!---->`);
      if (unref(form).imageSource === "external") {
        _push(`<label data-v-b51f5c67>${ssrInterpolate(_ctx.$t("misc.prompt.editor.externalUrl"))}<input${ssrRenderAttrs((_temp0 = mergeProps({ value: unref(form).externalImageUrl }, fieldAttributes("externalImageUrl"), {
          type: "url",
          maxlength: "2048",
          placeholder: "https://\u2026"
        }), mergeProps(_temp0, ssrGetDynamicModelProps(_temp0, unref(form).externalImageUrl))))} data-v-b51f5c67><small data-v-b51f5c67>${ssrInterpolate(_ctx.$t("misc.prompt.editor.externalHint"))}</small>`);
        if (__props.attempted && __props.fieldErrors.externalImageUrl) _push(`<small id="prompt-editor-externalImageUrl-error" class="prompt-editor__field-error" data-v-b51f5c67>${ssrInterpolate(__props.fieldErrors.externalImageUrl)}</small>`);
        else _push(`<!---->`);
        _push(`</label>`);
      } else _push(`<!---->`);
      _push(`<label data-v-b51f5c67>${ssrInterpolate(_ctx.$t("misc.prompt.editor.fieldImageAlt"))}<input${ssrRenderAttrs((_temp1 = mergeProps(fieldAttributes("imageAlt"), {
        maxlength: "240",
        placeholder: _ctx.$t("misc.prompt.editor.imageAltPlaceholder")
      }), mergeProps(_temp1, ssrGetDynamicModelProps(_temp1, unref(form).imageAlt))))} data-v-b51f5c67>`);
      if (__props.attempted && __props.fieldErrors.imageAlt) _push(`<small id="prompt-editor-imageAlt-error" class="prompt-editor__field-error" data-v-b51f5c67>${ssrInterpolate(__props.fieldErrors.imageAlt)}</small>`);
      else _push(`<!---->`);
      _push(`</label></section>`);
    };
  }
});
var _sfc_setup$4 = EditorVisual_vue_vue_type_script_setup_true_lang_default.setup;
EditorVisual_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/prompt/EditorVisual.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var EditorVisual_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(EditorVisual_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b51f5c67"]]), { __name: "PromptEditorVisual" });
function promptForm(value = {}) {
  return {
    title: value.title ?? "",
    description: value.description ?? "",
    prompt: value.prompt ?? "",
    negativePrompt: value.negativePrompt ?? "",
    model: value.model ?? "",
    tags: [...value.tags ?? []],
    imageSource: value.imageSource ?? (value.externalImageUrl ? "external" : "media"),
    mediaId: value.mediaId ?? null,
    externalImageUrl: value.externalImageUrl ?? "",
    imageAlt: value.imageAlt ?? "",
    sourceUrl: value.sourceUrl ?? "",
    status: value.status ?? "draft"
  };
}
function promptPayload(value) {
  const { imageSource, ...body } = promptForm(value);
  return {
    ...body,
    mediaId: imageSource === "media" ? body.mediaId : null,
    externalImageUrl: imageSource === "external" ? body.externalImageUrl.trim() : null
  };
}
function promptUrlError(value, t = currentTranslate()) {
  try {
    const input = value.trim();
    if (!/^https?:\/\/[^/]/i.test(input) || /[\\\s]/u.test(input)) throw new Error("invalid");
    const url = new URL(input);
    if (["http:", "https:"].includes(url.protocol) && !url.username && !url.password) return "";
  } catch {
  }
  return t("misc.prompt.form.urlInvalid");
}
var promptFieldLimits = {
  title: 160,
  description: 2e3,
  prompt: 3e4,
  negativePrompt: 1e4,
  model: 80,
  imageAlt: 240,
  externalImageUrl: 2048,
  sourceUrl: 2048
};
function promptFormErrors(form, t = currentTranslate()) {
  const errors = {};
  if (!form.title.trim()) errors.title = t("misc.prompt.form.titleRequired");
  if (!form.prompt.trim()) errors.prompt = t("misc.prompt.form.promptRequired");
  if (form.imageSource === "media" && !form.mediaId) errors.mediaId = t("misc.prompt.form.mediaRequired");
  if (form.imageSource === "external" && promptUrlError(form.externalImageUrl, t)) errors.externalImageUrl = promptUrlError(form.externalImageUrl, t);
  if (form.sourceUrl.trim() && promptUrlError(form.sourceUrl, t)) errors.sourceUrl = t("misc.prompt.form.sourceInvalid", { message: promptUrlError(form.sourceUrl, t) });
  if (form.tags.length > 12 || form.tags.some((tag) => !tag.trim() || tag.trim().length > 32)) errors.tags = t("misc.prompt.form.tagsInvalid");
  for (const field of Object.keys(promptFieldLimits)) {
    if (field === "externalImageUrl" && form.imageSource !== "external") continue;
    if (form[field].trim().length > promptFieldLimits[field]) errors[field] = t("misc.prompt.form.tooLong", {
      label: t(`misc.prompt.form.labels.${field}`),
      limit: promptFieldLimits[field]
    });
  }
  return errors;
}
function promptFormError(form, t = currentTranslate()) {
  return Object.values(promptFormErrors(form, t))[0] ?? "";
}
function parsePromptRecovery(raw) {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw);
    const validForm = (form) => form && ["draft", "published"].includes(form.status) && ["media", "external"].includes(form.imageSource) && [
      "title",
      "description",
      "prompt",
      "negativePrompt",
      "model",
      "externalImageUrl",
      "imageAlt",
      "sourceUrl"
    ].every((key) => typeof form[key] === "string") && (form.mediaId === null || typeof form.mediaId === "string") && Array.isArray(form.tags) && form.tags.every((tag) => typeof tag === "string");
    if (value.version !== 1 || typeof value.context !== "string" || typeof value.requestId !== "string" || !value.requestId || typeof value.savedAt !== "string" || value.id !== null && (!Number.isSafeInteger(value.id) || value.id <= 0) || value.revision !== null && (!Number.isSafeInteger(value.revision) || value.revision < 0) || !validForm(value.form) || value.pendingCreate !== null && !validForm(value.pendingCreate)) return null;
    return {
      ...value,
      form: promptForm(value.form),
      pendingCreate: value.pendingCreate ? promptForm(value.pendingCreate) : null
    };
  } catch {
    return null;
  }
}
var EditorFields_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "EditorFields",
  __ssrInlineRender: true,
  props: {
    models: {},
    attempted: { type: Boolean },
    fieldErrors: {}
  },
  setup(__props, { expose: __expose }) {
    const props = __props;
    const form = inject("promptForm");
    const { t } = useI18n();
    const optionalDetails = ref(null);
    const parseTags = (value) => [...new Set(value.split(/[,，]/).map((tag) => tag.trim()).filter(Boolean))];
    const tagsInput = ref(form.tags.join(t("misc.prompt.editor.tagJoiner")));
    watch(tagsInput, (value) => {
      form.tags = parseTags(value);
    });
    watch(() => form.tags, (value) => {
      if (JSON.stringify(value) !== JSON.stringify(parseTags(tagsInput.value))) tagsInput.value = value.join(t("misc.prompt.editor.tagJoiner"));
    });
    const fieldLabelKeys = {
      title: "titleLabel",
      prompt: "fieldPrompt",
      description: "descriptionLabel",
      negativePrompt: "fieldNegative",
      model: "modelLabel",
      tags: "tagsLabel",
      sourceUrl: "fieldSource"
    };
    function fieldAttributes(field) {
      const descriptions = [[
        "title",
        "prompt",
        "negativePrompt",
        "tags"
      ].includes(field) ? `prompt-editor-${field}-count` : "", props.attempted && props.fieldErrors[field] ? `prompt-editor-${field}-error` : ""].filter(Boolean).join(" ");
      return {
        "data-prompt-field": field,
        "aria-label": fieldLabelKeys[field] ? t(`misc.prompt.editor.${fieldLabelKeys[field]}`) : void 0,
        "aria-invalid": props.attempted && !!props.fieldErrors[field] || void 0,
        "aria-describedby": descriptions || void 0
      };
    }
    __expose({ openOptional: () => {
      if (optionalDetails.value) optionalDetails.value.open = true;
    } });
    return (_ctx, _push, _parent, _attrs) => {
      let _temp0, _temp1, _temp2, _temp3;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "prompt-editor__writing" }, _attrs))} data-v-8033f31f><label data-v-8033f31f>${ssrInterpolate(_ctx.$t("misc.prompt.editor.titleLabel"))}<span class="prompt-editor__required" data-v-8033f31f>${ssrInterpolate(_ctx.$t("misc.prompt.editor.required"))}</span><input${ssrRenderAttrs((_temp0 = mergeProps(fieldAttributes("title"), {
        required: "",
        maxlength: "160",
        placeholder: _ctx.$t("misc.prompt.editor.titlePlaceholder")
      }), mergeProps(_temp0, ssrGetDynamicModelProps(_temp0, unref(form).title))))} data-v-8033f31f><small id="prompt-editor-title-count" class="prompt-editor__count" data-v-8033f31f>${ssrInterpolate(unref(form).title.length)} / ${ssrInterpolate(unref(promptFieldLimits).title)}</small>`);
      if (__props.attempted && __props.fieldErrors.title) _push(`<small id="prompt-editor-title-error" class="prompt-editor__field-error" data-v-8033f31f>${ssrInterpolate(__props.fieldErrors.title)}</small>`);
      else _push(`<!---->`);
      _push(`</label><label data-v-8033f31f>${ssrInterpolate(_ctx.$t("misc.prompt.editor.descriptionLabel"))}<textarea${ssrRenderAttrs(mergeProps(fieldAttributes("description"), {
        rows: "2",
        maxlength: "2000",
        placeholder: _ctx.$t("misc.prompt.editor.descriptionPlaceholder")
      }), "textarea")} data-v-8033f31f>${ssrInterpolate(unref(form).description)}</textarea>`);
      if (__props.attempted && __props.fieldErrors.description) _push(`<small id="prompt-editor-description-error" class="prompt-editor__field-error" data-v-8033f31f>${ssrInterpolate(__props.fieldErrors.description)}</small>`);
      else _push(`<!---->`);
      _push(`</label><label data-v-8033f31f>${ssrInterpolate(_ctx.$t("misc.prompt.editor.fieldPrompt"))}<span class="prompt-editor__required" data-v-8033f31f>${ssrInterpolate(_ctx.$t("misc.prompt.editor.required"))}</span><textarea${ssrRenderAttrs(mergeProps(fieldAttributes("prompt"), {
        class: "prompt-editor__prompt",
        required: "",
        rows: "8",
        maxlength: "30000",
        placeholder: _ctx.$t("misc.prompt.editor.promptPlaceholder"),
        dir: "auto"
      }), "textarea")} data-v-8033f31f>${ssrInterpolate(unref(form).prompt)}</textarea><small id="prompt-editor-prompt-count" class="prompt-editor__count" data-v-8033f31f>${ssrInterpolate(unref(form).prompt.length)} / ${ssrInterpolate(unref(promptFieldLimits).prompt)}</small>`);
      if (__props.attempted && __props.fieldErrors.prompt) _push(`<small id="prompt-editor-prompt-error" class="prompt-editor__field-error" data-v-8033f31f>${ssrInterpolate(__props.fieldErrors.prompt)}</small>`);
      else _push(`<!---->`);
      _push(`</label><div class="prompt-editor__row" data-v-8033f31f><label data-v-8033f31f>${ssrInterpolate(_ctx.$t("misc.prompt.editor.modelLabel"))}<input${ssrRenderAttrs((_temp1 = mergeProps(fieldAttributes("model"), {
        list: "prompt-editor-models",
        maxlength: "80",
        placeholder: _ctx.$t("misc.prompt.editor.modelPlaceholder")
      }), mergeProps(_temp1, ssrGetDynamicModelProps(_temp1, unref(form).model))))} data-v-8033f31f><datalist id="prompt-editor-models" data-v-8033f31f><!--[-->`);
      ssrRenderList$1(__props.models, (model) => {
        _push(`<option${ssrRenderAttr("value", model)} data-v-8033f31f></option>`);
      });
      _push(`<!--]--></datalist>`);
      if (__props.attempted && __props.fieldErrors.model) _push(`<small id="prompt-editor-model-error" class="prompt-editor__field-error" data-v-8033f31f>${ssrInterpolate(__props.fieldErrors.model)}</small>`);
      else _push(`<!---->`);
      _push(`</label><label data-v-8033f31f>${ssrInterpolate(_ctx.$t("misc.prompt.editor.tagsLabel"))}<input${ssrRenderAttrs((_temp2 = mergeProps(fieldAttributes("tags"), {
        placeholder: _ctx.$t("misc.prompt.editor.tagsPlaceholder"),
        maxlength: "395"
      }), mergeProps(_temp2, ssrGetDynamicModelProps(_temp2, unref(tagsInput)))))} data-v-8033f31f><small id="prompt-editor-tags-count" data-v-8033f31f>${ssrInterpolate(_ctx.$t("misc.prompt.editor.tagsCount", { count: unref(form).tags.length }))}</small>`);
      if (__props.attempted && __props.fieldErrors.tags) _push(`<small id="prompt-editor-tags-error" class="prompt-editor__field-error" data-v-8033f31f>${ssrInterpolate(__props.fieldErrors.tags)}</small>`);
      else _push(`<!---->`);
      _push(`</label></div><details class="prompt-editor__optional" data-v-8033f31f><summary data-v-8033f31f>${ssrInterpolate(_ctx.$t("misc.prompt.editor.optionalSummary"))}</summary><label data-v-8033f31f>${ssrInterpolate(_ctx.$t("misc.prompt.editor.fieldNegative"))}<textarea${ssrRenderAttrs(mergeProps(fieldAttributes("negativePrompt"), {
        rows: "3",
        maxlength: "10000",
        placeholder: _ctx.$t("misc.prompt.editor.negativePlaceholder"),
        dir: "auto"
      }), "textarea")} data-v-8033f31f>${ssrInterpolate(unref(form).negativePrompt)}</textarea><small id="prompt-editor-negativePrompt-count" class="prompt-editor__count" data-v-8033f31f>${ssrInterpolate(unref(form).negativePrompt.length)} / ${ssrInterpolate(unref(promptFieldLimits).negativePrompt)}</small>`);
      if (__props.attempted && __props.fieldErrors.negativePrompt) _push(`<small id="prompt-editor-negativePrompt-error" class="prompt-editor__field-error" data-v-8033f31f>${ssrInterpolate(__props.fieldErrors.negativePrompt)}</small>`);
      else _push(`<!---->`);
      _push(`</label><label data-v-8033f31f>${ssrInterpolate(_ctx.$t("misc.prompt.editor.fieldSource"))}<input${ssrRenderAttrs((_temp3 = mergeProps({ value: unref(form).sourceUrl }, fieldAttributes("sourceUrl"), {
        type: "url",
        maxlength: "2048",
        placeholder: _ctx.$t("misc.prompt.editor.sourcePlaceholder")
      }), mergeProps(_temp3, ssrGetDynamicModelProps(_temp3, unref(form).sourceUrl))))} data-v-8033f31f>`);
      if (__props.attempted && __props.fieldErrors.sourceUrl) _push(`<small id="prompt-editor-sourceUrl-error" class="prompt-editor__field-error" data-v-8033f31f>${ssrInterpolate(__props.fieldErrors.sourceUrl)}</small>`);
      else _push(`<!---->`);
      _push(`</label></details></section>`);
    };
  }
});
var _sfc_setup$3 = EditorFields_vue_vue_type_script_setup_true_lang_default.setup;
EditorFields_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/prompt/EditorFields.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var EditorFields_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(EditorFields_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-8033f31f"]]), { __name: "PromptEditorFields" });
var EditorFooter_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "EditorFooter",
  __ssrInlineRender: true,
  props: {
    hasError: { type: Boolean },
    footerStatus: {},
    status: {},
    ready: { type: Boolean },
    loading: { type: Boolean },
    saving: { type: Boolean }
  },
  emits: ["submit"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "prompt-editor__footer" }, _attrs))} data-v-6f582c35><div class="prompt-editor__save-state" data-v-6f582c35><p role="status" class="${ssrRenderClass({ "prompt-editor__save-error": __props.hasError })}" data-v-6f582c35>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: __props.hasError ? "lucide:circle-alert" : "lucide:circle-dot",
        size: "13"
      }, null, _parent));
      _push(`${ssrInterpolate(__props.footerStatus)}</p>`);
      if (__props.status === "published") _push(`<small data-v-6f582c35>${ssrInterpolate(_ctx.$t("misc.prompt.editor.unpublishHint"))}</small>`);
      else _push(`<small class="prompt-editor__shortcut-hint" data-v-6f582c35>${ssrInterpolate(_ctx.$t("misc.prompt.editor.shortcutHint"))}</small>`);
      _push(`</div><div class="prompt-editor__actions" data-v-6f582c35><button type="button" class="prompt-editor__secondary"${ssrRenderAttr("aria-keyshortcuts", __props.status === "draft" ? "Control+s Meta+s" : void 0)}${ssrIncludeBooleanAttr(!__props.ready || __props.loading || __props.saving) ? " disabled" : ""} data-v-6f582c35>${ssrInterpolate(__props.saving ? _ctx.$t("misc.prompt.editor.saving") : __props.status === "published" ? _ctx.$t("misc.prompt.editor.toDraft") : _ctx.$t("misc.prompt.editor.saveDraft"))}</button><button type="button" class="prompt-editor__primary"${ssrRenderAttr("aria-keyshortcuts", __props.status === "published" ? "Control+s Meta+s" : void 0)}${ssrIncludeBooleanAttr(!__props.ready || __props.loading || __props.saving) ? " disabled" : ""} data-v-6f582c35>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:arrow-up-right",
        size: "16"
      }, null, _parent));
      _push(`${ssrInterpolate(__props.saving ? _ctx.$t("misc.prompt.editor.saving") : __props.status === "published" ? _ctx.$t("misc.prompt.editor.saveUpdate") : _ctx.$t("misc.prompt.editor.publish"))}</button></div></footer>`);
    };
  }
});
var _sfc_setup$2 = EditorFooter_vue_vue_type_script_setup_true_lang_default.setup;
EditorFooter_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/prompt/EditorFooter.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var EditorFooter_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(EditorFooter_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-6f582c35"]]), { __name: "PromptEditorFooter" });
function promptQuery(query) {
  const page = Number(query.page);
  return {
    q: typeof query.q === "string" ? query.q.slice(0, 200).trim() || void 0 : void 0,
    model: typeof query.model === "string" ? query.model.slice(0, 80).trim() || void 0 : void 0,
    tag: typeof query.tag === "string" ? query.tag.slice(0, 32).trim() || void 0 : void 0,
    page: Number.isInteger(page) && page >= 1 && page <= 1e4 ? page : 1,
    pageSize: 12
  };
}
function promptId(value) {
  return typeof value === "string" && /^[1-9]\d*$/.test(value) && Number.isSafeInteger(Number(value)) ? Number(value) : null;
}
function createPromptActions(s) {
  const { t, persistence } = s;
  function merge() {
    const latest = s.serverVersion.value;
    if (!latest || s.saving.value || !s.ready.value) return;
    s.revision.value = latest.revision;
    s.markClean(promptForm(latest));
    s.serverVersion.value = null;
    s.error.value = "";
    s.notice.value = t("misc.prompt.editorState.merged");
    persistence.persist();
  }
  function canClose() {
    if (s.saving.value) return false;
    if (!s.dirty.value && !s.pendingCreate.value) return true;
    const preserved = persistence.persist();
    return (void 0).confirm(preserved ? t("misc.prompt.editorState.closeConfirm") : t("misc.prompt.editorState.closeConfirmUnsaved"));
  }
  return {
    merge,
    canClose
  };
}
var editToken = (value) => value === "new" ? "new" : promptId(value)?.toString() ?? null;
function usePromptEditorLifecycle(s, load, canClose) {
  const { auth, meta, persistence, t } = s;
  onBeforeRouteLeave(canClose);
  onBeforeRouteUpdate((to, from) => {
    const previous = editToken(from.query.edit), next = editToken(to.query.edit);
    if (previous === next) return true;
    if (previous === "new" && s.id.value !== null && next === String(s.id.value)) return true;
    return canClose();
  });
  watch(s.form, persistence.persist, { deep: true });
  watch([
    () => auth.currentUser.value?.id,
    () => auth.isLoggedIn.value,
    s.context
  ], () => {
    const lost = !auth.isLoggedIn.value || auth.currentUser.value?.id !== meta.actor || s.context.value !== meta.ownedContext;
    if (!meta.actor || !lost) return;
    persistence.persist();
    meta.generation++;
    s.ready.value = false;
    s.saving.value = false;
    s.loading.value = false;
    s.error.value = t("misc.prompt.editorState.ownershipLost");
  });
  onScopeDispose(() => {
    persistence.persist();
    meta.alive = false;
    meta.generation++;
  });
}
async function findPendingPrompt(s, version) {
  let item = null;
  try {
    item = (await s.repo.submission(s.meta.requestId)).item;
  } catch (cause) {
    if (requestStatusCode(cause) !== 404) throw cause;
  }
  return s.owns(version) ? item : "stale";
}
function applySavedPrompt(s, saved) {
  const { item, body, capture } = saved;
  const originalMatches = JSON.stringify({
    ...promptForm(s.form),
    status: body.status
  }) === JSON.stringify(body);
  const previousKey = s.persistence.storageKey();
  s.id.value = item.id;
  s.storageId.value = item.id;
  s.revision.value = item.revision;
  s.markClean(promptForm(item));
  if (capture === JSON.stringify(s.form) && originalMatches) Object.assign(s.form, promptForm(item));
  s.pendingCreate.value = null;
  s.serverVersion.value = null;
  s.recovery.value = null;
  s.persistence.moveRecoveryToSavedItem(previousKey);
  s.notice.value = s.dirty.value ? s.t("misc.prompt.editorState.savedWithPending") : item.status === "published" ? s.t("misc.prompt.editorState.published") : s.t("misc.prompt.editorState.draftSaved");
}
async function handlePromptConflict(s, conflictKind, version) {
  s.serverVersion.value = null;
  if (conflictKind === "context") {
    s.ready.value = false;
    s.requiresReload.value = true;
  }
  const conflictId = s.id.value;
  if (conflictKind !== "revision" || !conflictId) return;
  await readLatestQuietly(() => s.repo.adminDetail(conflictId), (latest) => {
    if (s.owns(version)) s.serverVersion.value = latest;
  });
}
async function handlePromptSaveFailure(s, cause, version) {
  s.error.value = cause instanceof Error ? cause.message : s.t("misc.prompt.editorState.saveFailed");
  const { statusCode, conflictKind } = cause;
  if (statusCode === 400) s.pendingCreate.value = null;
  if (statusCode === 409) await handlePromptConflict(s, conflictKind, version);
  if (!s.id.value && s.pendingCreate.value) s.error.value += " " + s.t("misc.prompt.editorState.retryWillVerify");
  s.persistence.persist();
}
function createPromptSave(s, onSaved) {
  const { form, meta, t } = s;
  function prepare() {
    if (!s.ready.value || s.saving.value || s.loading.value) return null;
    const validation = promptFormError(form, t);
    if (validation) {
      s.error.value = validation;
      return null;
    }
    if (s.owns(meta.generation)) return meta.generation;
    s.error.value = t("misc.prompt.editorState.contextChanged");
    return null;
  }
  function submit(body) {
    if (!s.id.value) {
      s.pendingCreate.value = body;
      s.persistence.persist();
    }
    return s.repo.save(body, meta.requestId, s.id.value ?? void 0, s.revision.value ?? void 0);
  }
  async function save(status) {
    const version = prepare();
    if (version === null) return;
    const capture = JSON.stringify(form);
    s.saving.value = true;
    s.error.value = "";
    s.notice.value = "";
    try {
      const known = !s.id.value && s.pendingCreate.value ? await findPendingPrompt(s, version) : null;
      if (known === "stale") return;
      const body = !s.id.value && s.pendingCreate.value ? s.pendingCreate.value : {
        ...promptForm(form),
        status
      };
      const item = known ?? await submit(body);
      if (!s.owns(version)) return;
      applySavedPrompt(s, {
        item,
        body,
        capture
      });
      onSaved(item);
    } catch (cause) {
      if (s.owns(version)) await handlePromptSaveFailure(s, cause, version);
    } finally {
      if (meta.alive && meta.generation === version) s.saving.value = false;
    }
  }
  return { save };
}
function usePromptRepository() {
  const base = String(useRuntimeConfig().public.apiBaseUrl).replace(/\/$/, ""), admin = useAdminApi();
  const { t } = useNuxtApp().$i18n;
  function failure(value) {
    const cause = value;
    const statusCode = cause?.statusCode ?? cause?.status;
    const sourceMessage = typeof cause?.data?.message === "string" ? cause.data.message.trim() : typeof cause?.message === "string" && !/^\[[A-Z]+\]\s/.test(cause.message) ? cause.message.trim() : "";
    const conflictKind = statusCode === 409 ? apiConflictKind(value) : void 0;
    let conflictMessage = sourceMessage || t("misc.prompt.repository.conflict");
    if (conflictKind === "context" && !/刷新|refresh/i.test(conflictMessage)) conflictMessage += t("misc.prompt.repository.contextSuffix");
    else if (!/保留.*输入|输入.*保留|input is kept|keep your (current )?input/i.test(conflictMessage)) conflictMessage += t("misc.prompt.repository.keptSuffix");
    const message = statusCode === 409 ? conflictMessage : statusCode === 401 ? t("misc.prompt.repository.unauthorized") : statusCode === 404 ? t("misc.prompt.repository.notFound") : !statusCode || statusCode >= 500 ? t("misc.prompt.repository.unavailable") : apiErrorMessage(value, "misc.prompt.repository.incomplete", { t });
    return Object.assign(new Error(message, { cause: value }), {
      statusCode,
      conflictKind
    });
  }
  async function read(path, query, signal) {
    try {
      const result = await $fetch(base + path, {
        query: query ? { ...query } : void 0,
        signal,
        timeout: 1e4,
        retry: 0
      });
      if (result.code !== 0) throw new Error(t("misc.prompt.repository.requestIncomplete"));
      return result.data;
    } catch (cause) {
      throw failure(cause);
    }
  }
  async function manage(path, options) {
    try {
      return await admin(path, options);
    } catch (cause) {
      throw failure(cause);
    }
  }
  return {
    list: (query, signal) => read("/prompts", query, signal),
    metadata: (signal) => read("/prompts/metadata", void 0, signal),
    detail: (id, signal) => read(`/prompts/${id}`, void 0, signal),
    adminList: (query) => manage("/admin/prompts", { query: { ...query } }),
    adminDetail: (id) => manage(`/admin/prompts/${id}`),
    submission: (requestId) => manage(`/admin/prompts/submissions/${requestId}`),
    save: (form, requestId, id, revision) => id ? manage(`/admin/prompts/${id}`, {
      method: "PATCH",
      body: {
        ...promptPayload(form),
        revision
      }
    }) : manage("/admin/prompts", {
      method: "POST",
      body: {
        ...promptPayload(form),
        requestId
      }
    })
  };
}
function usePromptPersistence(options) {
  const { initialId, form, id, storageId, revision, pendingCreate, recovery, serverVersion, localError, notice, error, ready, saving, dirty, getMeta, setRequestId, t } = options;
  const storageKey = () => {
    const { actor, ownedContext } = getMeta();
    return `blog-prompt-editor:${actor}:${ownedContext}:${storageId.value ?? "new"}`;
  };
  function persist() {
    const { actor, ownedContext, requestId } = getMeta();
    return !dirty.value && !pendingCreate.value;
  }
  function moveRecoveryToSavedItem(previousKey) {
    if (!persist() || previousKey === storageKey()) return;
    try {
      sessionStorage.removeItem(previousKey);
    } catch {
      localError.value = t("misc.prompt.editorState.cleanupFailed");
    }
  }
  function readRecovery() {
    try {
      recovery.value = parsePromptRecovery(sessionStorage.getItem(storageKey()));
    } catch {
      localError.value = t("misc.prompt.editorState.recoveryReadFailed");
    }
  }
  function restoreRecovery() {
    const value = recovery.value;
    const { ownedContext } = getMeta();
    if (!value || !ready.value || saving.value || value.context !== ownedContext || initialId !== null && value.id !== initialId) return;
    if (dirty.value && JSON.stringify(form) !== JSON.stringify(value.form) && !(void 0).confirm(t("misc.prompt.editorState.restoreConfirm"))) return;
    const previousKey = storageKey();
    Object.assign(form, promptForm(value.form));
    id.value = value.id;
    storageId.value = value.id;
    revision.value = value.revision;
    setRequestId(value.requestId);
    pendingCreate.value = value.pendingCreate;
    recovery.value = null;
    serverVersion.value = null;
    error.value = "";
    notice.value = value.pendingCreate ? t("misc.prompt.editorState.restoredPending") : t("misc.prompt.editorState.restored");
    moveRecoveryToSavedItem(previousKey);
  }
  function discardRecovery() {
    if (saving.value || !recovery.value) return;
    const previous = recovery.value;
    recovery.value = null;
    if (!persist()) {
      recovery.value = previous;
      localError.value = t("misc.prompt.editorState.discardFailed");
      return;
    }
    notice.value = dirty.value || pendingCreate.value ? t("misc.prompt.editorState.discardedKept") : t("misc.prompt.editorState.discarded");
  }
  return {
    storageKey,
    persist,
    moveRecoveryToSavedItem,
    readRecovery,
    restoreRecovery,
    discardRecovery
  };
}
function createPromptEditorState(initialId) {
  const form = reactive(promptForm()), id = ref(initialId), revision = ref(null);
  const ready = ref(false), loading = ref(false), saving = ref(false), error = ref(""), notice = ref("");
  const localError = ref(""), recovery = ref(null), serverVersion = ref(null), requiresReload = ref(false);
  const { dirty, markClean } = createDirtyTracker(form);
  return {
    form,
    id,
    revision,
    ready,
    loading,
    saving,
    error,
    notice,
    localError,
    recovery,
    serverVersion,
    requiresReload,
    dirty,
    markClean,
    pendingCreate: ref(null),
    storageId: ref(initialId)
  };
}
function createPromptEditorSession(initialId) {
  const repo = usePromptRepository(), auth = useCurrentUser();
  const { t } = useNuxtApp().$i18n;
  const context = useState("page-content-context", () => "");
  const state = createPromptEditorState(initialId);
  const meta = {
    actor: "",
    ownedContext: "",
    requestId: "",
    alive: true,
    generation: 0
  };
  const persistence = usePromptPersistence({
    initialId,
    ...state,
    getMeta: () => ({
      actor: meta.actor,
      ownedContext: meta.ownedContext,
      requestId: meta.requestId
    }),
    setRequestId: (val) => {
      meta.requestId = val;
    },
    t
  });
  const ownershipLost = computed(() => {
    const currentActor = auth.currentUser.value?.id, currentContext = context.value, authenticated = auth.isLoggedIn.value;
    return !!meta.actor && (!authenticated || currentActor !== meta.actor || currentContext !== meta.ownedContext);
  });
  const owns = (version) => meta.alive && version === meta.generation && auth.isLoggedIn.value && auth.currentUser.value?.id === meta.actor && context.value === meta.ownedContext;
  return {
    ...state,
    initialId,
    repo,
    auth,
    t,
    context,
    meta,
    persistence,
    ownershipLost,
    owns
  };
}
function createPromptLoader(s) {
  const { auth, meta, t } = s;
  function accept(item) {
    s.id.value = item.id;
    s.revision.value = item.revision;
    Object.assign(s.form, promptForm(item));
    s.markClean();
  }
  async function claim(isCurrent) {
    if (!await auth.restore()) throw new Error(t("misc.prompt.editorState.loginRequired"));
    if (!isCurrent()) return false;
    const currentActor = auth.currentUser.value.id;
    if (meta.actor && (meta.actor !== currentActor || meta.ownedContext !== s.context.value)) throw new Error(t("misc.prompt.editorState.contextChangedReopen"));
    meta.actor = currentActor;
    meta.ownedContext = s.context.value;
    meta.requestId ||= randomUuid();
    return true;
  }
  async function load() {
    if (s.requiresReload.value) return;
    const version = ++meta.generation;
    s.loading.value = true;
    s.error.value = "";
    const isCurrent = () => meta.alive && version === meta.generation;
    try {
      if (!await claim(isCurrent)) return;
      s.persistence.readRecovery();
      const item = s.initialId ? await s.repo.adminDetail(s.initialId) : null;
      if (!s.owns(version)) return;
      if (item && !s.dirty.value) accept(item);
      s.ready.value = true;
    } catch (cause) {
      if (isCurrent()) s.error.value = cause instanceof Error ? cause.message : t("misc.prompt.editorState.loadFailed");
    } finally {
      if (isCurrent()) s.loading.value = false;
    }
  }
  return { load };
}
function usePromptEditor(initialId, onSaved) {
  const session = createPromptEditorSession(initialId);
  const { load } = createPromptLoader(session);
  const { save } = createPromptSave(session, onSaved);
  const { merge, canClose } = createPromptActions(session);
  usePromptEditorLifecycle(session, load, canClose);
  const { form, id, ready, loading, saving, error, notice, localError, recovery, serverVersion } = session;
  const { requiresReload, ownershipLost, dirty, pendingCreate, persistence } = session;
  return {
    form,
    id,
    ready,
    loading,
    saving,
    error,
    notice,
    localError,
    recovery,
    serverVersion,
    requiresReload,
    ownershipLost,
    dirty,
    pendingCreate,
    load,
    save,
    restoreRecovery: persistence.restoreRecovery,
    discardRecovery: persistence.discardRecovery,
    merge,
    persist: persistence.persist,
    canClose
  };
}
var Editor_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Editor",
  __ssrInlineRender: true,
  props: {
    id: {},
    models: {}
  },
  emits: ["close", "saved"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { open: openLogin, isOpen: loginOpen, preferModal: preferLoginModal } = useLoginDrawer();
    const { t } = useI18n();
    const editor = usePromptEditor(props.id, (item) => emit("saved", item)), form = editor.form;
    provide("promptForm", form);
    const dialog = ref(null), mediaOpen = ref(false), mediaBusy = ref(false);
    const formElement = ref(null), comparisonRef = ref(null), visualRef = ref(null), fieldsRef = ref(null), lockedPanel = ref(null);
    const attempted = ref(false), fieldErrors = computed(() => promptFormErrors(form, t));
    const footerStatus = computed(() => {
      if (editor.loading.value) return t("misc.prompt.editor.loading");
      if (editor.saving.value) return t(editor.pendingCreate.value ? "misc.prompt.editor.checkingSave" : "misc.prompt.editor.saving");
      if (editor.serverVersion.value) return t("misc.prompt.editor.conflict");
      if (editor.error.value) return editor.error.value;
      if (editor.localError.value) return editor.localError.value;
      if (editor.pendingCreate.value) return t("misc.prompt.editor.pendingCreate");
      if (editor.dirty.value) return t("misc.prompt.editor.dirty");
      return editor.notice.value || t(editor.id.value ? "misc.prompt.editor.saved" : "misc.prompt.editor.fresh");
    });
    async function submit(status) {
      if (!editor.ready.value || editor.loading.value || editor.saving.value) return;
      attempted.value = true;
      await editor.save(status);
      const first = Object.keys(fieldErrors.value)[0];
      if (!first) {
        if (editor.error.value) {
          await nextTick();
          comparisonRef.value?.focus();
        }
        return;
      }
      if (["negativePrompt", "sourceUrl"].includes(first)) fieldsRef.value?.openOptional();
      await nextTick();
      formElement.value?.querySelector(`[data-prompt-field="${first}"]`)?.focus();
    }
    async function returnFromMedia() {
      mediaOpen.value = false;
      await nextTick();
      visualRef.value?.focusMediaButton();
    }
    function selectMedia(asset) {
      form.mediaId = asset.id;
      form.imageAlt ||= asset.alt;
      returnFromMedia();
    }
    const { isTopModal } = useModalFocus(true, dialog);
    watch(editor.ownershipLost, async (lost) => {
      if (!lost) return;
      await nextTick();
      if (isTopModal()) lockedPanel.value?.focus({ preventScroll: true });
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_AdminMediaWorkspace = MediaWorkspace_default;
      const _component_PromptEditorComparison = EditorComparison_default;
      const _component_PromptEditorVisual = EditorVisual_default;
      const _component_PromptEditorFields = EditorFields_default;
      const _component_PromptEditorFooter = EditorFooter_default;
      ssrRenderTeleport(_push, (_push2) => {
        _push2(`<div class="${ssrRenderClass([{ "prompt-editor--login-open": unref(loginOpen) && unref(preferLoginModal) }, "prompt-editor"])}" role="dialog" aria-modal="true" aria-labelledby="prompt-editor-title" tabindex="-1" data-v-625117f7><section class="prompt-editor__panel" data-v-625117f7><header class="prompt-editor__header" data-v-625117f7><div data-v-625117f7><p data-v-625117f7>${ssrInterpolate(unref(editor).id.value ? _ctx.$t("misc.prompt.editor.breadcrumbEdit") : _ctx.$t("misc.prompt.editor.breadcrumbNew"))}</p><h2 id="prompt-editor-title" data-v-625117f7>${ssrInterpolate(unref(editor).id.value ? _ctx.$t("misc.prompt.editor.titleEdit") : _ctx.$t("misc.prompt.editor.titleNew"))}</h2></div><button type="button" class="prompt-editor__close"${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.editor.close"))}${ssrIncludeBooleanAttr(unref(editor).saving.value) ? " disabled" : ""} data-v-625117f7>`);
        _push2(ssrRenderComponent(_component_Icon, {
          name: "lucide:x",
          size: "20"
        }, null, _parent));
        _push2(`</button></header>`);
        if (unref(editor).ownershipLost.value) {
          _push2(`<section class="prompt-editor__locked" tabindex="-1"${ssrRenderAttr("aria-label", _ctx.$t("misc.prompt.editor.lockedLabel"))} data-v-625117f7>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:lock-keyhole",
            size: "24"
          }, null, _parent));
          _push2(`<h3 data-v-625117f7>${ssrInterpolate(_ctx.$t("misc.prompt.editor.lockedTitle"))}</h3><p data-v-625117f7>${ssrInterpolate(_ctx.$t("misc.prompt.editor.lockedHint"))}</p>`);
          if (unref(editor).localError.value) _push2(`<p role="alert" data-v-625117f7>${ssrInterpolate(_ctx.$t("misc.prompt.editor.lockedKeep", { message: unref(editor).localError.value }))}</p>`);
          else _push2(`<!---->`);
          _push2(`<button type="button" class="prompt-editor__primary" data-v-625117f7>${ssrInterpolate(_ctx.$t("misc.prompt.editor.relogin"))}</button></section>`);
        } else _push2(`<!---->`);
        if (unref(mediaOpen)) {
          _push2(`<div class="prompt-editor__library" style="${ssrRenderStyle(!unref(editor).ownershipLost.value ? null : { display: "none" })}" data-v-625117f7><button type="button" class="prompt-editor__secondary" data-v-625117f7>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:arrow-left",
            size: "16"
          }, null, _parent));
          _push2(`${ssrInterpolate(_ctx.$t("misc.prompt.editor.backToEditor"))}</button>`);
          if (!unref(editor).ownershipLost.value) _push2(ssrRenderComponent(_component_AdminMediaWorkspace, {
            selectable: "",
            onSelected: selectMedia,
            onBusy: ($event) => mediaBusy.value = $event
          }, null, _parent));
          else _push2(`<!---->`);
          _push2(`</div>`);
        } else _push2(`<!---->`);
        if (!unref(editor).ownershipLost.value && !unref(mediaOpen)) {
          _push2(`<!--[-->`);
          _push2(ssrRenderComponent(_component_PromptEditorComparison, {
            ref_key: "comparisonRef",
            ref: comparisonRef,
            loading: unref(editor).loading.value,
            error: unref(editor).error.value,
            ready: unref(editor).ready.value,
            "requires-reload": unref(editor).requiresReload.value,
            notice: unref(editor).notice.value,
            "local-error": unref(editor).localError.value,
            recovery: unref(editor).recovery.value,
            "server-version": unref(editor).serverVersion.value,
            saving: unref(editor).saving.value,
            onLoad: unref(editor).load,
            onPersist: unref(editor).persist,
            onRestoreRecovery: unref(editor).restoreRecovery,
            onDiscardRecovery: unref(editor).discardRecovery,
            onMerge: unref(editor).merge
          }, null, _parent));
          _push2(`<form class="prompt-editor__form"${ssrRenderAttr("aria-busy", unref(editor).saving.value)} novalidate data-v-625117f7><fieldset${ssrIncludeBooleanAttr(!unref(editor).ready.value || unref(editor).loading.value || unref(editor).saving.value) ? " disabled" : ""} data-v-625117f7><div class="prompt-editor__columns" data-v-625117f7>`);
          _push2(ssrRenderComponent(_component_PromptEditorVisual, {
            ref_key: "visualRef",
            ref: visualRef,
            attempted: unref(attempted),
            "field-errors": unref(fieldErrors),
            onOpenMedia: ($event) => mediaOpen.value = true
          }, null, _parent));
          _push2(ssrRenderComponent(_component_PromptEditorFields, {
            ref_key: "fieldsRef",
            ref: fieldsRef,
            models: __props.models,
            attempted: unref(attempted),
            "field-errors": unref(fieldErrors)
          }, null, _parent));
          _push2(`</div></fieldset>`);
          _push2(ssrRenderComponent(_component_PromptEditorFooter, {
            "has-error": !!(unref(editor).error.value || unref(editor).localError.value),
            "footer-status": unref(footerStatus),
            status: unref(form).status,
            ready: unref(editor).ready.value,
            loading: unref(editor).loading.value,
            saving: unref(editor).saving.value,
            onSubmit: submit
          }, null, _parent));
          _push2(`</form><!--]-->`);
        } else _push2(`<!---->`);
        _push2(`</section></div>`);
      }, "body", false, _parent);
    };
  }
});
var _sfc_setup$1 = Editor_vue_vue_type_script_setup_true_lang_default.setup;
Editor_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/prompt/Editor.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Editor_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Editor_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-625117f7"]]), { __name: "PromptEditor" });
function usePromptDrafts(query, enabled) {
  const repo = usePromptRepository(), auth = useCurrentUser(), context = useState("page-content-context", () => "");
  const { t } = useNuxtApp().$i18n;
  const drafts = ref(null), pending = ref(false), error = ref("");
  const queryKey = computed(() => JSON.stringify(query.value));
  const acceptedKey = ref("");
  let generation = 0, alive = true, owner = auth.currentUser.value?.id, ownedContext = context.value;
  function clear() {
    drafts.value = null;
    acceptedKey.value = "";
    error.value = "";
    pending.value = false;
  }
  async function refresh() {
    const version = ++generation;
    const actor = auth.currentUser.value?.id, library = context.value;
    if (owner !== actor || ownedContext !== library || !enabled.value || !actor) clear();
    owner = actor;
    ownedContext = library;
    if (!alive || !enabled.value || !actor) return;
    const key = queryKey.value, request = {
      ...query.value,
      status: "draft"
    };
    const owns = () => alive && version === generation && enabled.value && auth.currentUser.value?.id === actor && context.value === library && queryKey.value === key;
    pending.value = true;
    error.value = "";
    try {
      const result = await repo.adminList(request);
      if (!owns()) return;
      acceptedKey.value = key;
      drafts.value = result;
    } catch (cause) {
      if (owns()) error.value = cause instanceof Error ? cause.message : t("misc.prompt.repository.draftsLoadFailed");
    } finally {
      if (owns()) pending.value = false;
    }
  }
  watch([
    queryKey,
    enabled,
    () => auth.currentUser.value?.id,
    context
  ], () => void refresh(), {
    immediate: true,
    flush: "sync"
  });
  onScopeDispose(() => {
    alive = false;
    generation++;
    clear();
  });
  return {
    drafts,
    pending,
    error,
    stale: computed(() => !!drafts.value && (acceptedKey.value !== queryKey.value || pending.value || !!error.value)),
    refresh
  };
}
async function usePrompts() {
  const repo = usePromptRepository(), route = useRoute(), router = useRouter(), scope = usePageRequestScope();
  const app = useNuxtApp();
  const ready = ref(false), hydrating = ref(false);
  let initialQuery = promptQuery(route.query);
  const serverKey = app.payload.data["prompts-feed"]?.key;
  if (hydrating.value && serverKey) try {
    initialQuery = promptQuery(JSON.parse(serverKey));
  } catch {
  }
  const query = computed(() => hydrating.value ? initialQuery : promptQuery(route.query)), key = computed(() => JSON.stringify(query.value));
  const accepted = ref(null);
  const feed = usePublicReadData("prompts-feed", async (_app, { signal }) => {
    return {
      key: key.value,
      page: await repo.list(query.value, AbortSignal.any([scope.signal, signal]))
    };
  }, {
    domain: "prompts",
    query: () => query.value
  });
  watch(key, () => {
    feed.reload();
  });
  const metadata = usePublicReadData("prompts-metadata", (_app, { signal }) => repo.metadata(AbortSignal.any([scope.signal, signal])), {
    domain: "prompts",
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
      path: "/prompts",
      query: {
        ...route.query,
        page: void 0,
        prompt: void 0,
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
    prompts: computed(() => accepted.value?.page.items ?? []),
    total: computed(() => accepted.value?.page.total ?? null),
    stale: computed(() => !!accepted.value && (accepted.value.key !== key.value || feed.pending.value || !!feed.error.value)),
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
function usePromptSearch(delay = 250) {
  const route = useRoute(), router = useRouter();
  const routeKeyword = () => typeof route.query.q === "string" ? route.query.q : "";
  const keyword = ref(routeKeyword());
  let composing = false, syncing = false, inputVersion = 0, timer;
  let navigation;
  function cancel() {
    clearTimeout(timer);
    timer = void 0;
  }
  async function replace(to, preserve = false) {
    const ownNavigation = {
      fullPath: router.resolve(to).fullPath,
      inputVersion,
      preserve
    };
    navigation = ownNavigation;
    try {
      const failure = await router.replace(to);
      if (failure && navigation === ownNavigation) navigation = void 0;
      return failure;
    } catch (cause) {
      if (navigation === ownNavigation) navigation = void 0;
      throw cause;
    }
  }
  const replacePreservingInput = (to) => replace(to, true);
  function submit() {
    cancel();
    if (composing) return;
    const q = keyword.value.slice(0, 200).trim();
    if (q === routeKeyword()) return;
    replace({
      path: "/prompts",
      query: {
        ...route.query,
        q: q || void 0,
        page: void 0,
        prompt: void 0
      }
    });
  }
  function schedule() {
    cancel();
    if (!composing && !syncing) timer = setTimeout(submit, delay);
  }
  function startComposition() {
    composing = true;
    cancel();
  }
  function endComposition(event) {
    composing = false;
    if (event.target instanceof HTMLInputElement) keyword.value = event.target.value;
    schedule();
  }
  watch(keyword, () => {
    if (!syncing) inputVersion++;
    schedule();
  }, { flush: "sync" });
  watch(() => route.fullPath, () => {
    const ownNavigation = navigation?.fullPath === route.fullPath ? navigation : void 0;
    navigation = void 0;
    if (ownNavigation && (ownNavigation.preserve || ownNavigation.inputVersion !== inputVersion || composing)) {
      schedule();
      return;
    }
    cancel();
    composing = false;
    syncing = true;
    keyword.value = routeKeyword();
    syncing = false;
  }, { flush: "sync" });
  onScopeDispose(() => {
    cancel();
    navigation = void 0;
  });
  return {
    keyword,
    submit,
    startComposition,
    endComposition,
    replacePreservingInput
  };
}
var PROMPT_DETAIL_DATA_KEY = "prompt-public-detail";
async function usePromptDetail(ready, draftView) {
  const route = useRoute(), repo = usePromptRepository(), auth = useCurrentUser(), scope = usePageRequestScope();
  const { t } = useNuxtApp().$i18n;
  const context = useState("page-content-context", () => "");
  const mounted = ref(false);
  const selectedId = computed(() => promptId(route.query.prompt));
  const privateRoute = computed(() => route.query.view === "drafts" || route.query.edit !== void 0);
  const publicTarget = computed(() => privateRoute.value ? null : selectedId.value);
  const ownerKey = computed(() => JSON.stringify({
    id: selectedId.value,
    private: privateRoute.value,
    actor: auth.currentUser.value?.id ?? null,
    context: context.value
  }));
  let alive = true, publicController;
  const privateResult = ref(null);
  const privatePending = ref(false);
  const publicData = useAsyncData(PROMPT_DETAIL_DATA_KEY, async (_app, { signal }) => {
    const key = ownerKey.value, id = publicTarget.value;
    if (!id) return {
      key,
      item: null,
      error: ""
    };
    const controller = new AbortController();
    publicController = controller;
    try {
      return {
        key,
        item: await repo.detail(id, AbortSignal.any([
          scope.signal,
          signal,
          controller.signal
        ])),
        error: ""
      };
    } catch (cause) {
      return {
        key,
        item: null,
        error: cause instanceof Error ? cause.message : t("misc.prompt.repository.detailLoadFailed")
      };
    }
  }, "$_MoYfEn_L8");
  const adminMode = computed(() => privateRoute.value && draftView.value && !!auth.currentUser.value);
  const selectedItem = computed(() => {
    if (adminMode.value) return privateResult.value?.key === ownerKey.value ? privateResult.value.item : null;
    if (!publicTarget.value) return null;
    return publicData.data.value?.key === ownerKey.value ? publicData.data.value.item : null;
  });
  const selectedDraft = computed(() => adminMode.value && selectedItem.value?.status === "draft");
  const detailError = computed(() => {
    if (adminMode.value) return privateResult.value?.key === ownerKey.value ? privateResult.value.error : "";
    if (!publicTarget.value) return "";
    return publicData.data.value?.key === ownerKey.value ? publicData.data.value.error : "";
  });
  const detailPending = computed(() => adminMode.value ? privatePending.value : !!publicTarget.value && publicData.pending.value);
  async function readDetail() {
    ownerKey.value;
    const id = selectedId.value;
    publicController?.abort();
    privateResult.value = null;
    privatePending.value = false;
    if (!alive || !id || false) return;
    if (publicTarget.value) {
      await publicData.refresh({
        dedupe: "cancel",
        cachedData: void 0
      });
      return;
    }
  }
  watch([
    ownerKey,
    ready,
    mounted,
    draftView
  ], ([key], previous) => {
    publicController?.abort();
    privateResult.value = null;
    privatePending.value = false;
    if (!mounted.value || !ready.value) return;
    if (publicTarget.value && publicData.data.value?.key === key && previous?.[0] === key) return;
    readDetail();
  }, { flush: "sync" });
  onScopeDispose(() => {
    alive = false;
    publicController?.abort();
  });
  await publicData;
  scope.assertActive();
  return {
    selectedId,
    selectedItem,
    selectedDraft,
    detailPending,
    detailError,
    readDetail
  };
}
function excerpt(value) {
  const characters = [...value.replace(/\s+/g, " ").trim()];
  return characters.length > 160 ? characters.slice(0, 160).join("") + "\u2026" : characters.join("");
}
function usePromptSeo(options) {
  const route = useRoute();
  const site = String(useRuntimeConfig().public.siteUrl).replace(/\/$/, "");
  const { t } = useNuxtApp().$i18n;
  const seo = computed(() => {
    const privateView = route.query.view === "drafts" || route.query.edit !== void 0 || options.editorOpen.value || options.selectedDraft.value;
    const detailRequested = route.query.prompt !== void 0;
    const item = !privateView && options.selectedItem.value?.id === options.selectedId.value ? options.selectedItem.value : null;
    return {
      title: privateView ? t("misc.prompt.seo.manageTitle") : item ? t("misc.prompt.seo.itemTitle", { title: item.title }) : detailRequested ? t("misc.prompt.seo.detailTitle") : t("misc.prompt.seo.title"),
      description: privateView ? t("misc.prompt.seo.manageDescription") : item ? excerpt(item.description || item.prompt) : detailRequested ? t("misc.prompt.seo.missingDescription") : t("misc.prompt.seo.description"),
      canonical: absoluteUrl(`/prompts${!privateView && options.selectedId.value !== null ? `?prompt=${options.selectedId.value}` : ""}`, site),
      image: privateView ? void 0 : absoluteUrl(item?.imageUrl || (!detailRequested ? options.prompts.value[0]?.imageUrl : void 0), site),
      imageAlt: item?.imageAlt || (!detailRequested && !privateView ? options.prompts.value[0]?.imageAlt : void 0),
      robots: privateView ? "noindex, nofollow" : detailRequested && !item ? "noindex, follow" : "index, follow",
      type: item ? "article" : "website"
    };
  });
  useSeoMeta({
    title: () => seo.value.title,
    description: () => seo.value.description,
    ogTitle: () => seo.value.title,
    ogDescription: () => seo.value.description,
    ogType: () => seo.value.type,
    ogUrl: () => seo.value.canonical,
    ogImage: () => seo.value.image ?? null,
    ogImageAlt: () => (seo.value.image ? seo.value.imageAlt : null) ?? null,
    robots: () => seo.value.robots === "index, follow" ? void 0 : seo.value.robots,
    twitterCard: () => seo.value.image ? "summary_large_image" : "summary",
    twitterTitle: () => seo.value.title,
    twitterDescription: () => seo.value.description,
    twitterImage: () => seo.value.image ?? null
  });
  useHead(() => ({ link: seo.value.canonical ? [{
    key: "canonical",
    rel: "canonical",
    href: seo.value.canonical
  }] : [] }));
  return seo;
}
function focusMovedElsewhere() {
  const active = (void 0).activeElement;
  return active instanceof HTMLElement && active !== (void 0).body && active !== (void 0).documentElement && active.isConnected && !active.closest(".prompt-editor, [inert]");
}
function createEditorFocus(editorOpen, selectedId) {
  let editorTrigger = null;
  function rememberTrigger() {
    editorTrigger = (void 0).activeElement instanceof HTMLElement ? (void 0).activeElement : null;
  }
  async function restoreEditorFocus() {
    await nextTick();
    if (editorOpen.value || selectedId.value !== null || focusMovedElsewhere()) return;
    if (editorTrigger?.isConnected && !editorTrigger.closest("[inert]")) editorTrigger.focus({ preventScroll: true });
    else (void 0).querySelector(".prompts-views button")?.focus();
  }
  return {
    rememberTrigger,
    restoreEditorFocus
  };
}
function createSavedHandler(options, editorId) {
  const route = useRoute(), router = useRouter();
  return async function saved(item) {
    const nextView = item.status === "draft" ? "drafts" : void 0;
    const switchView = options.draftView.value !== (item.status === "draft");
    editorId.value = item.id;
    if (switchView || route.query.edit !== String(item.id)) await router.replace({
      path: "/prompts",
      query: {
        ...route.query,
        edit: String(item.id),
        view: nextView,
        page: switchView ? void 0 : route.query.page
      }
    });
    await Promise.all([
      options.refresh(),
      options.refreshMetadata(),
      !switchView && options.draftView.value ? options.loadDrafts() : Promise.resolve()
    ]);
    if (!switchView && options.selectedId.value === item.id) await options.readDetail();
  };
}
function usePromptEditorSession(options) {
  const { isOwner, ready, editToken: editToken2, selectedId } = options;
  const route = useRoute(), router = useRouter();
  const editorOpen = ref(false), editorId = ref(null), editorSession = ref(0);
  let activeEditToken = null;
  const focus = createEditorFocus(editorOpen, selectedId);
  const { restoreEditorFocus } = focus;
  function openEditor(id) {
    if (!isOwner.value) return;
    focus.rememberTrigger();
    router.push({
      path: "/prompts",
      query: {
        ...route.query,
        edit: id === null ? "new" : String(id)
      }
    });
  }
  async function closeEditor() {
    await router.replace({
      path: "/prompts",
      query: {
        ...route.query,
        edit: void 0
      }
    });
  }
  const saved = createSavedHandler(options, editorId);
  watch([
    isOwner,
    editToken2,
    ready
  ], () => {
    const token = editToken2.value;
    const sameSession = token && (activeEditToken === token || activeEditToken === "new" && token === String(editorId.value));
    if (editorOpen.value && sameSession) {
      activeEditToken = token;
      return;
    }
    if (!isOwner.value || !ready.value || !token) {
      const wasOpen = editorOpen.value;
      editorOpen.value = false;
      activeEditToken = null;
      if (wasOpen) restoreEditorFocus();
      return;
    }
    activeEditToken = token;
    editorId.value = token === "new" ? null : Number(token);
    editorSession.value++;
    editorOpen.value = true;
  }, { immediate: true });
  return {
    editorOpen,
    editorId,
    editorSession,
    openEditor,
    closeEditor,
    saved,
    restoreEditorFocus
  };
}
function usePromptDetailInteraction(options) {
  const { selectedId, detailPending, items, currentPending, currentStale, currentError, editorOpen } = options;
  const route = useRoute(), router = useRouter();
  const navigationIndex = computed(() => !currentPending.value && !currentStale.value && !currentError.value ? items.value.findIndex((item) => item.id === selectedId.value) : -1);
  function openDetail(id) {
    router.push({
      path: "/prompts",
      query: {
        ...route.query,
        prompt: String(id)
      }
    });
  }
  function moveDetail(direction) {
    if (detailPending.value || navigationIndex.value < 0) return;
    const next = items.value[navigationIndex.value + direction];
    if (next) router.replace({
      path: "/prompts",
      query: {
        ...route.query,
        prompt: String(next.id)
      }
    });
  }
  async function closeDetail() {
    const previousId = selectedId.value;
    await router.replace({
      path: "/prompts",
      query: {
        ...route.query,
        prompt: void 0
      }
    });
    await nextTick();
    if (selectedId.value !== null || editorOpen.value) return;
    const card = (void 0).querySelector(`[data-focus-key="prompt-open-${previousId}"]`);
    if (card) card.focus({ preventScroll: true });
    else (void 0).querySelector(".prompts-views button")?.focus();
  }
  return {
    navigationIndex,
    openDetail,
    moveDetail,
    closeDetail
  };
}
var prompts_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "prompts",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute(), router = useRouter(), auth = useCurrentUser();
    const { isLoggedIn: isOwner, authError, restoringPending } = auth;
    const login = useLoginDrawer();
    const managementIntent = computed(() => route.query.edit !== void 0 || route.query.view === "drafts");
    const editToken2 = computed(() => route.query.edit === "new" ? "new" : promptId(route.query.edit)?.toString() ?? null);
    const { query, ready, prompts, total: publicTotal, stale, pending, error, refresh, metadata, metadataPending, metadataError, refreshMetadata, changeQuery } = ([__temp, __restore] = withAsyncContext(() => usePrompts()), __temp = await __temp, __restore(), __temp);
    const metadataRetrying = ref(false);
    async function retryMetadata() {
      if (metadataPending.value) return;
      metadataRetrying.value = true;
      try {
        await refreshMetadata();
      } finally {
        metadataRetrying.value = false;
      }
    }
    const draftView = computed(() => isOwner.value && route.query.view === "drafts");
    const { drafts, pending: draftPending, error: draftError, stale: draftStale, refresh: loadDrafts } = usePromptDrafts(query, draftView);
    const items = computed(() => draftView.value ? drafts.value?.items ?? [] : prompts.value);
    const total = computed(() => draftView.value ? drafts.value?.total ?? null : publicTotal.value);
    const currentPending = computed(() => draftView.value ? draftPending.value : pending.value);
    const currentError = computed(() => draftView.value ? draftError.value : error.value?.message || "");
    const currentStale = computed(() => draftView.value ? draftStale.value : stale.value);
    const pageCount = computed(() => Math.max(1, Math.ceil((total.value ?? 0) / query.value.pageSize)));
    const pageOutOfRange = computed(() => total.value !== null && !currentPending.value && !currentError.value && !currentStale.value && query.value.page > pageCount.value);
    const { selectedId, selectedItem, selectedDraft, detailPending, detailError, readDetail } = ([__temp, __restore] = withAsyncContext(() => usePromptDetail(ready, draftView)), __temp = await __temp, __restore(), __temp);
    const { editorOpen, editorId, editorSession, openEditor, closeEditor, saved } = usePromptEditorSession({
      isOwner,
      ready,
      editToken: editToken2,
      draftView,
      selectedId,
      refresh,
      refreshMetadata,
      loadDrafts,
      readDetail
    });
    const { navigationIndex, openDetail, moveDetail, closeDetail } = usePromptDetailInteraction({
      selectedId,
      detailPending,
      items,
      currentPending,
      currentStale,
      currentError,
      editorOpen
    });
    const { keyword, submit: submitSearch, startComposition, endComposition, replacePreservingInput } = usePromptSearch();
    const filtered = computed(() => !!query.value.q || !!query.value.model || !!query.value.tag);
    usePromptSeo({
      selectedId,
      selectedItem,
      selectedDraft,
      editorOpen,
      prompts
    });
    function setView(draft) {
      router.push({
        path: "/prompts",
        query: {
          ...route.query,
          view: draft ? "drafts" : void 0,
          page: void 0,
          prompt: void 0
        }
      });
    }
    function retry() {
      if (draftView.value) loadDrafts();
      else refresh();
    }
    watch([
      pageOutOfRange,
      ready,
      pageCount
    ], () => {
      if (!ready.value || !pageOutOfRange.value) return;
      replacePreservingInput({
        path: "/prompts",
        query: {
          ...route.query,
          page: pageCount.value === 1 ? void 0 : String(pageCount.value)
        }
      });
    }, { immediate: true });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonPageFrame = PageFrame_default;
      const _component_CommonPageHeader = PageHeader_default;
      const _component_Icon = components_default;
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_PromptIntro = PromptIntro_default;
      const _component_PromptAuthBanner = PromptAuthBanner_default;
      const _component_PromptToolbar = PromptToolbar_default;
      const _component_PromptFeedState = PromptFeedState_default;
      const _component_CommonStateBlock = StateBlock_default;
      const _component_PromptGrid = Grid_default;
      const _component_PromptPagination = PromptPagination_default;
      const _component_ClientOnly = ClientOnly;
      const _component_PromptDetail = Detail_default;
      const _component_PromptEditor = Editor_default;
      _push(ssrRenderComponent(_component_CommonPageFrame, mergeProps({
        class: "main-inner prompts-page",
        "header-key": "prompts"
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonPageHeader, {
            title: _ctx.$t("misc.prompt.page.title"),
            subtitle: _ctx.$t("misc.prompt.page.subtitle"),
            icon: "lucide:aperture"
          }, {
            action: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                if (unref(isOwner)) {
                  _push3(`<button type="button" class="prompts-add"${ssrIncludeBooleanAttr(!unref(ready)) ? " disabled" : ""} data-v-0d4d49e6${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:plus",
                    size: "16"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span data-v-0d4d49e6${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.prompt.page.share"))}</span></button>`);
                } else _push3(`<!---->`);
              } else return [unref(isOwner) ? (openBlock(), createBlock("button", {
                key: 0,
                type: "button",
                class: "prompts-add",
                disabled: !unref(ready),
                onClick: ($event) => unref(openEditor)(null)
              }, [createVNode(_component_Icon, {
                name: "lucide:plus",
                size: "16"
              }), createVNode("span", null, toDisplayString(_ctx.$t("misc.prompt.page.share")), 1)], 8, ["disabled", "onClick"])) : createCommentVNode("", true)];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonPageHeader, {
            title: _ctx.$t("misc.prompt.page.title"),
            subtitle: _ctx.$t("misc.prompt.page.subtitle"),
            icon: "lucide:aperture"
          }, {
            action: withCtx(() => [unref(isOwner) ? (openBlock(), createBlock("button", {
              key: 0,
              type: "button",
              class: "prompts-add",
              disabled: !unref(ready),
              onClick: ($event) => unref(openEditor)(null)
            }, [createVNode(_component_Icon, {
              name: "lucide:plus",
              size: "16"
            }), createVNode("span", null, toDisplayString(_ctx.$t("misc.prompt.page.share")), 1)], 8, ["disabled", "onClick"])) : createCommentVNode("", true)]),
            _: 1
          }, 8, ["title", "subtitle"])];
        }),
        overlays: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_ClientOnly, null, {}, _parent2, _scopeId));
          else return [createVNode(_component_ClientOnly, null, {
            default: withCtx(() => [createVNode(_component_PromptDetail, {
              visible: unref(selectedId) !== null && !unref(editorOpen) && (unref(isOwner) || !unref(managementIntent)),
              item: unref(selectedItem),
              pending: unref(detailPending),
              error: unref(detailError),
              editable: unref(isOwner),
              draft: unref(selectedDraft),
              position: unref(navigationIndex) + 1,
              "navigation-count": unref(navigationIndex) >= 0 ? unref(items).length : 0,
              "can-previous": unref(navigationIndex) > 0 && !unref(detailPending),
              "can-next": unref(navigationIndex) >= 0 && unref(navigationIndex) < unref(items).length - 1 && !unref(detailPending),
              onPrevious: ($event) => unref(moveDetail)(-1),
              onNext: ($event) => unref(moveDetail)(1),
              onClose: unref(closeDetail),
              onRetry: unref(readDetail),
              onEdit: unref(openEditor)
            }, null, 8, [
              "visible",
              "item",
              "pending",
              "error",
              "editable",
              "draft",
              "position",
              "navigation-count",
              "can-previous",
              "can-next",
              "onPrevious",
              "onNext",
              "onClose",
              "onRetry",
              "onEdit"
            ]), unref(editorOpen) ? (openBlock(), createBlock(_component_PromptEditor, {
              id: unref(editorId),
              key: unref(editorSession),
              models: unref(metadata)?.models.map((item) => item.label) || [],
              onClose: unref(closeEditor),
              onSaved: unref(saved)
            }, null, 8, [
              "id",
              "models",
              "onClose",
              "onSaved"
            ])) : createCommentVNode("", true)]),
            _: 1
          })];
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonCustomScrollbar, {
            tabindex: "-1",
            class: "prompts-body",
            "viewport-class": "prompts-viewport",
            "show-back-to-top": false,
            "preserved-query-keys": ["prompt", "edit"],
            primary: ""
          }, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(_component_PromptIntro, { metadata: unref(metadata) }, null, _parent3, _scopeId2));
                if (unref(ready) && !unref(isOwner) && (unref(managementIntent) || unref(authError))) _push3(ssrRenderComponent(_component_PromptAuthBanner, {
                  "auth-error": unref(authError),
                  "restoring-pending": unref(restoringPending),
                  onRestore: ($event) => unref(auth).restore(),
                  onLogin: ($event) => unref(login).open("login", true)
                }, null, _parent3, _scopeId2));
                else _push3(`<!---->`);
                _push3(ssrRenderComponent(_component_PromptToolbar, {
                  keyword: unref(keyword),
                  "onUpdate:keyword": ($event) => isRef(keyword) ? keyword.value = $event : null,
                  ready: unref(ready),
                  "draft-view": unref(draftView),
                  "is-owner": unref(isOwner),
                  metadata: unref(metadata),
                  query: unref(query),
                  filtered: unref(filtered),
                  "current-error": unref(currentError),
                  "current-pending": unref(currentPending),
                  "current-stale": unref(currentStale),
                  total: unref(total),
                  onChangeQuery: unref(changeQuery),
                  onSetView: setView,
                  onSubmitSearch: unref(submitSearch),
                  onStartComposition: unref(startComposition),
                  onEndComposition: unref(endComposition)
                }, null, _parent3, _scopeId2));
                _push3(ssrRenderComponent(_component_PromptFeedState, {
                  "draft-view": unref(draftView),
                  "current-pending": unref(currentPending),
                  "page-out-of-range": unref(pageOutOfRange),
                  "current-error": unref(currentError),
                  "has-items": unref(items).length > 0,
                  "metadata-error": unref(metadataError),
                  "metadata-retrying": unref(metadataRetrying),
                  "metadata-pending": unref(metadataPending),
                  "draft-stale": unref(draftStale),
                  stale: unref(stale),
                  onRetry: retry,
                  onRetryMetadata: retryMetadata
                }, null, _parent3, _scopeId2));
                if (!unref(currentPending) && !unref(pageOutOfRange) && !unref(currentError) && !unref(items).length) _push3(ssrRenderComponent(_component_CommonStateBlock, {
                  icon: "lucide:aperture",
                  title: unref(filtered) ? _ctx.$t("misc.prompt.page.emptyFilteredTitle") : unref(draftView) ? _ctx.$t("misc.prompt.page.emptyDraftTitle") : _ctx.$t("misc.prompt.page.emptyTitle"),
                  description: unref(filtered) ? _ctx.$t("misc.prompt.page.emptyFilteredHint") : unref(draftView) ? _ctx.$t("misc.prompt.page.emptyDraftHint") : _ctx.$t("misc.prompt.page.emptyHint"),
                  "action-label": unref(filtered) ? _ctx.$t("misc.prompt.page.clearFilters") : unref(isOwner) ? _ctx.$t("misc.prompt.page.emptyShareFirst") : void 0,
                  onAction: ($event) => unref(filtered) ? unref(changeQuery)({
                    q: void 0,
                    model: void 0,
                    tag: void 0
                  }) : unref(openEditor)(null)
                }, null, _parent3, _scopeId2));
                else _push3(ssrRenderComponent(_component_PromptGrid, {
                  items: unref(items),
                  ready: unref(ready),
                  editable: unref(isOwner),
                  draft: unref(draftView),
                  onOpen: unref(openDetail),
                  onEdit: unref(openEditor)
                }, null, _parent3, _scopeId2));
                _push3(ssrRenderComponent(_component_PromptPagination, {
                  total: unref(total),
                  "page-out-of-range": unref(pageOutOfRange),
                  "has-items": unref(items).length > 0,
                  page: unref(query).page,
                  "page-count": unref(pageCount),
                  "draft-view": unref(draftView),
                  ready: unref(ready),
                  "current-pending": unref(currentPending),
                  onChangePage: ($event) => unref(changeQuery)({ page: $event })
                }, null, _parent3, _scopeId2));
              } else return [
                createVNode(_component_PromptIntro, { metadata: unref(metadata) }, null, 8, ["metadata"]),
                unref(ready) && !unref(isOwner) && (unref(managementIntent) || unref(authError)) ? (openBlock(), createBlock(_component_PromptAuthBanner, {
                  key: 0,
                  "auth-error": unref(authError),
                  "restoring-pending": unref(restoringPending),
                  onRestore: ($event) => unref(auth).restore(),
                  onLogin: ($event) => unref(login).open("login", true)
                }, null, 8, [
                  "auth-error",
                  "restoring-pending",
                  "onRestore",
                  "onLogin"
                ])) : createCommentVNode("", true),
                createVNode(_component_PromptToolbar, {
                  keyword: unref(keyword),
                  "onUpdate:keyword": ($event) => isRef(keyword) ? keyword.value = $event : null,
                  ready: unref(ready),
                  "draft-view": unref(draftView),
                  "is-owner": unref(isOwner),
                  metadata: unref(metadata),
                  query: unref(query),
                  filtered: unref(filtered),
                  "current-error": unref(currentError),
                  "current-pending": unref(currentPending),
                  "current-stale": unref(currentStale),
                  total: unref(total),
                  onChangeQuery: unref(changeQuery),
                  onSetView: setView,
                  onSubmitSearch: unref(submitSearch),
                  onStartComposition: unref(startComposition),
                  onEndComposition: unref(endComposition)
                }, null, 8, [
                  "keyword",
                  "onUpdate:keyword",
                  "ready",
                  "draft-view",
                  "is-owner",
                  "metadata",
                  "query",
                  "filtered",
                  "current-error",
                  "current-pending",
                  "current-stale",
                  "total",
                  "onChangeQuery",
                  "onSubmitSearch",
                  "onStartComposition",
                  "onEndComposition"
                ]),
                createVNode(_component_PromptFeedState, {
                  "draft-view": unref(draftView),
                  "current-pending": unref(currentPending),
                  "page-out-of-range": unref(pageOutOfRange),
                  "current-error": unref(currentError),
                  "has-items": unref(items).length > 0,
                  "metadata-error": unref(metadataError),
                  "metadata-retrying": unref(metadataRetrying),
                  "metadata-pending": unref(metadataPending),
                  "draft-stale": unref(draftStale),
                  stale: unref(stale),
                  onRetry: retry,
                  onRetryMetadata: retryMetadata
                }, null, 8, [
                  "draft-view",
                  "current-pending",
                  "page-out-of-range",
                  "current-error",
                  "has-items",
                  "metadata-error",
                  "metadata-retrying",
                  "metadata-pending",
                  "draft-stale",
                  "stale"
                ]),
                !unref(currentPending) && !unref(pageOutOfRange) && !unref(currentError) && !unref(items).length ? (openBlock(), createBlock(_component_CommonStateBlock, {
                  key: 1,
                  icon: "lucide:aperture",
                  title: unref(filtered) ? _ctx.$t("misc.prompt.page.emptyFilteredTitle") : unref(draftView) ? _ctx.$t("misc.prompt.page.emptyDraftTitle") : _ctx.$t("misc.prompt.page.emptyTitle"),
                  description: unref(filtered) ? _ctx.$t("misc.prompt.page.emptyFilteredHint") : unref(draftView) ? _ctx.$t("misc.prompt.page.emptyDraftHint") : _ctx.$t("misc.prompt.page.emptyHint"),
                  "action-label": unref(filtered) ? _ctx.$t("misc.prompt.page.clearFilters") : unref(isOwner) ? _ctx.$t("misc.prompt.page.emptyShareFirst") : void 0,
                  onAction: ($event) => unref(filtered) ? unref(changeQuery)({
                    q: void 0,
                    model: void 0,
                    tag: void 0
                  }) : unref(openEditor)(null)
                }, null, 8, [
                  "title",
                  "description",
                  "action-label",
                  "onAction"
                ])) : (openBlock(), createBlock(_component_PromptGrid, {
                  key: 2,
                  items: unref(items),
                  ready: unref(ready),
                  editable: unref(isOwner),
                  draft: unref(draftView),
                  onOpen: unref(openDetail),
                  onEdit: unref(openEditor)
                }, null, 8, [
                  "items",
                  "ready",
                  "editable",
                  "draft",
                  "onOpen",
                  "onEdit"
                ])),
                createVNode(_component_PromptPagination, {
                  total: unref(total),
                  "page-out-of-range": unref(pageOutOfRange),
                  "has-items": unref(items).length > 0,
                  page: unref(query).page,
                  "page-count": unref(pageCount),
                  "draft-view": unref(draftView),
                  ready: unref(ready),
                  "current-pending": unref(currentPending),
                  onChangePage: ($event) => unref(changeQuery)({ page: $event })
                }, null, 8, [
                  "total",
                  "page-out-of-range",
                  "has-items",
                  "page",
                  "page-count",
                  "draft-view",
                  "ready",
                  "current-pending",
                  "onChangePage"
                ])
              ];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonCustomScrollbar, {
            tabindex: "-1",
            class: "prompts-body",
            "viewport-class": "prompts-viewport",
            "show-back-to-top": false,
            "preserved-query-keys": ["prompt", "edit"],
            primary: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_PromptIntro, { metadata: unref(metadata) }, null, 8, ["metadata"]),
              unref(ready) && !unref(isOwner) && (unref(managementIntent) || unref(authError)) ? (openBlock(), createBlock(_component_PromptAuthBanner, {
                key: 0,
                "auth-error": unref(authError),
                "restoring-pending": unref(restoringPending),
                onRestore: ($event) => unref(auth).restore(),
                onLogin: ($event) => unref(login).open("login", true)
              }, null, 8, [
                "auth-error",
                "restoring-pending",
                "onRestore",
                "onLogin"
              ])) : createCommentVNode("", true),
              createVNode(_component_PromptToolbar, {
                keyword: unref(keyword),
                "onUpdate:keyword": ($event) => isRef(keyword) ? keyword.value = $event : null,
                ready: unref(ready),
                "draft-view": unref(draftView),
                "is-owner": unref(isOwner),
                metadata: unref(metadata),
                query: unref(query),
                filtered: unref(filtered),
                "current-error": unref(currentError),
                "current-pending": unref(currentPending),
                "current-stale": unref(currentStale),
                total: unref(total),
                onChangeQuery: unref(changeQuery),
                onSetView: setView,
                onSubmitSearch: unref(submitSearch),
                onStartComposition: unref(startComposition),
                onEndComposition: unref(endComposition)
              }, null, 8, [
                "keyword",
                "onUpdate:keyword",
                "ready",
                "draft-view",
                "is-owner",
                "metadata",
                "query",
                "filtered",
                "current-error",
                "current-pending",
                "current-stale",
                "total",
                "onChangeQuery",
                "onSubmitSearch",
                "onStartComposition",
                "onEndComposition"
              ]),
              createVNode(_component_PromptFeedState, {
                "draft-view": unref(draftView),
                "current-pending": unref(currentPending),
                "page-out-of-range": unref(pageOutOfRange),
                "current-error": unref(currentError),
                "has-items": unref(items).length > 0,
                "metadata-error": unref(metadataError),
                "metadata-retrying": unref(metadataRetrying),
                "metadata-pending": unref(metadataPending),
                "draft-stale": unref(draftStale),
                stale: unref(stale),
                onRetry: retry,
                onRetryMetadata: retryMetadata
              }, null, 8, [
                "draft-view",
                "current-pending",
                "page-out-of-range",
                "current-error",
                "has-items",
                "metadata-error",
                "metadata-retrying",
                "metadata-pending",
                "draft-stale",
                "stale"
              ]),
              !unref(currentPending) && !unref(pageOutOfRange) && !unref(currentError) && !unref(items).length ? (openBlock(), createBlock(_component_CommonStateBlock, {
                key: 1,
                icon: "lucide:aperture",
                title: unref(filtered) ? _ctx.$t("misc.prompt.page.emptyFilteredTitle") : unref(draftView) ? _ctx.$t("misc.prompt.page.emptyDraftTitle") : _ctx.$t("misc.prompt.page.emptyTitle"),
                description: unref(filtered) ? _ctx.$t("misc.prompt.page.emptyFilteredHint") : unref(draftView) ? _ctx.$t("misc.prompt.page.emptyDraftHint") : _ctx.$t("misc.prompt.page.emptyHint"),
                "action-label": unref(filtered) ? _ctx.$t("misc.prompt.page.clearFilters") : unref(isOwner) ? _ctx.$t("misc.prompt.page.emptyShareFirst") : void 0,
                onAction: ($event) => unref(filtered) ? unref(changeQuery)({
                  q: void 0,
                  model: void 0,
                  tag: void 0
                }) : unref(openEditor)(null)
              }, null, 8, [
                "title",
                "description",
                "action-label",
                "onAction"
              ])) : (openBlock(), createBlock(_component_PromptGrid, {
                key: 2,
                items: unref(items),
                ready: unref(ready),
                editable: unref(isOwner),
                draft: unref(draftView),
                onOpen: unref(openDetail),
                onEdit: unref(openEditor)
              }, null, 8, [
                "items",
                "ready",
                "editable",
                "draft",
                "onOpen",
                "onEdit"
              ])),
              createVNode(_component_PromptPagination, {
                total: unref(total),
                "page-out-of-range": unref(pageOutOfRange),
                "has-items": unref(items).length > 0,
                page: unref(query).page,
                "page-count": unref(pageCount),
                "draft-view": unref(draftView),
                ready: unref(ready),
                "current-pending": unref(currentPending),
                onChangePage: ($event) => unref(changeQuery)({ page: $event })
              }, null, 8, [
                "total",
                "page-out-of-range",
                "has-items",
                "page",
                "page-count",
                "draft-view",
                "ready",
                "current-pending",
                "onChangePage"
              ])
            ]),
            _: 1
          })];
        }),
        _: 1
      }, _parent));
    };
  }
});
var _sfc_setup = prompts_vue_vue_type_script_setup_true_lang_default.setup;
prompts_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/prompts.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var prompts_default = /* @__PURE__ */ _plugin_vue_export_helper_default(prompts_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-0d4d49e6"]]);

export { prompts_default as default };
//# sourceMappingURL=prompts-D30QmN2v.mjs.map
