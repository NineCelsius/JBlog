import { _ as _plugin_vue_export_helper_default, u as useI18n, a0 as useSiteSettings, A as useSiteTimeZone, w as usePageSeo, G as useLayoutTheme, k as useRoute, c as useRouter, e as currentTranslate, M as usePublicReadData, C as ClientOnly, J as useStaticSite, x as components_default, s as ssrRenderList$1, b as useCurrentUser, aF as useSiteInfo, T as Tooltip_default, aM as SearchBox_default, N as NuxtLink, j as useToast, X as formatNumber, L as useMotionPreference } from '../virtual/entry.mjs';
import { s as scrollToRoot, r as resolveScrollRoot } from './scrollRoot-CUX1I2dM.mjs';
import { C as ContextDrawer_default } from './ContextDrawer-CaFXIBxE.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { u as useGuestbookInteractions, g as guestbookGroups, c as useGuestbookStats, d as guestbookComposerProps, a as useGuestbookRepository, b as useGuestbookCache } from './display-CC_ys9Nb.mjs';
import { d as displayAvatar } from './visitorAvatar-D8UW6Iy5.mjs';
import { P as PageFrame_default } from './PageFrame-DQ7VBdN0.mjs';
import { u as usePageRequestScope } from './usePageRequestScope-CR0pXGSn.mjs';
import { u as useVisitorSubmissionForm, S as SubmissionTrap_default } from './useVisitorSubmissionForm-0APDH4Rq.mjs';
import { G as GuestIdentityModal_default } from './GuestIdentityModal-CW5hBZuq.mjs';
import { u as useThemeSidebarVisibility } from './useThemeSidebarVisibility-Dn8dBIuj.mjs';
import { u as useEntranceMotion } from './useEntranceMotion-DKvIW9Cm.mjs';
import { R as REACTION_OPTIONS, r as reactionMeta } from './reactions-CV4E8Prj.mjs';
import { s as splitHighlight } from './splitHighlight-C44qmKKN.mjs';
import { defineComponent, withAsyncContext, computed, watch, nextTick, mergeProps, withCtx, unref, createVNode, openBlock, createBlock, createCommentVNode, toDisplayString, isRef, ref, shallowRef, onScopeDispose, createTextVNode, useId, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderAttr, ssrRenderClass, ssrInterpolate, ssrRenderAttrs, ssrRenderStyle, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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
import './useModalFocus-C_X7mrXZ.mjs';
import './useScrollProgress-DUwQDofy.mjs';
import './useLoginDrawer-D_vXOOgP.mjs';
import '@vueuse/core';
import './apiError-ow5lDKtu.mjs';
import './useGuestIdentity-6neTds_8.mjs';

var ChatStats_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ChatStats",
  __ssrInlineRender: true,
  props: { stats: {} },
  setup(__props) {
    const props = __props;
    const containerRef = ref(null);
    const animatedValues = ref(props.stats.map((stat) => stat.value));
    ref(false);
    const { reducedMotion } = useMotionPreference();
    let frame = 0;
    function finishCountUp() {
      cancelAnimationFrame(frame);
      frame = 0;
      animatedValues.value = props.stats.map((stat) => stat.value);
    }
    watch(reducedMotion, (reduced) => {
      if (reduced) finishCountUp();
    }, { flush: "sync" });
    watch(() => props.stats, finishCountUp);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({
        ref_key: "containerRef",
        ref: containerRef,
        class: "card chat-stats"
      }, _attrs))} data-v-2582ed88><h2 class="chat-stats__title" data-v-2582ed88>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:bar-chart-2",
        size: "14"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("interaction.guestbookOverview.statsTitle"))}</h2><div class="chat-stats__grid" data-v-2582ed88><!--[-->`);
      ssrRenderList$1(__props.stats, (item, index) => {
        _push(`<div class="chat-stats__cell" data-v-2582ed88><p class="chat-stats__value" data-v-2582ed88>${ssrInterpolate(unref(animatedValues)[index] ?? item.value)}</p><p class="chat-stats__label" data-v-2582ed88>${ssrInterpolate(item.label)}</p></div>`);
      });
      _push(`<!--]--></div></section>`);
    };
  }
});
var _sfc_setup$23 = ChatStats_vue_vue_type_script_setup_true_lang_default.setup;
ChatStats_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/ChatStats.vue");
  return _sfc_setup$23 ? _sfc_setup$23(props, ctx) : void 0;
};
var ChatStats_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ChatStats_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-2582ed88"]]), { __name: "GuestbookChatStats" });
var ChatRules_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ChatRules",
  __ssrInlineRender: true,
  props: { rules: {} },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "card chat-rules" }, _attrs))} data-v-08833015><h2 class="chat-rules__title" data-v-08833015>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:shield",
        size: "14"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("interaction.guestbookOverview.rulesTitle"))}</h2><div class="chat-rules__list" data-v-08833015><!--[-->`);
      ssrRenderList$1(__props.rules, (rule) => {
        _push(`<div class="chat-rules__item" data-v-08833015><span class="chat-rules__badge" data-v-08833015>${ssrInterpolate(rule.id)}</span><p data-v-08833015>${ssrInterpolate(rule.text)}</p></div>`);
      });
      _push(`<!--]--></div></section>`);
    };
  }
});
var _sfc_setup$22 = ChatRules_vue_vue_type_script_setup_true_lang_default.setup;
ChatRules_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/ChatRules.vue");
  return _sfc_setup$22 ? _sfc_setup$22(props, ctx) : void 0;
};
var ChatRules_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ChatRules_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-08833015"]]), { __name: "GuestbookChatRules" });
var ActiveMembers_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ActiveMembers",
  __ssrInlineRender: true,
  props: { members: {} },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "card active-members" }, _attrs))} data-v-d23a9672><h2 class="active-members__title" data-v-d23a9672>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:users",
        size: "14"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("interaction.guestbookOverview.membersTitle"))}</h2><ul class="active-members__list" data-v-d23a9672><!--[-->`);
      ssrRenderList$1(__props.members, (m, index) => {
        _push(`<li class="active-members__row" data-v-d23a9672>`);
        if (index < 3) {
          _push(`<div class="${ssrRenderClass([`active-members__rank--${index + 1}`, "active-members__rank"])}" data-v-d23a9672>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:crown",
            size: "10"
          }, null, _parent));
          _push(`</div>`);
        } else _push(`<div class="active-members__rank active-members__rank--num" data-v-d23a9672>${ssrInterpolate(index + 1)}</div>`);
        _push(`<div class="active-members__avatar-wrap" data-v-d23a9672><img class="active-members__avatar"${ssrRenderAttr("src", unref(displayAvatar)(m.avatar, m.name, m.isOwner))}${ssrRenderAttr("alt", _ctx.$t("interaction.guestbook.avatarAlt", { name: m.name }))} width="36" height="36" data-v-d23a9672></div><div class="active-members__info" data-v-d23a9672><span class="active-members__name" data-v-d23a9672>${ssrInterpolate(m.name)}</span><span class="active-members__count" data-v-d23a9672>${ssrInterpolate(_ctx.$t("interaction.guestbookOverview.memberMessages", { count: m.messageCount }, m.messageCount))}</span></div></li>`);
      });
      _push(`<!--]--></ul></section>`);
    };
  }
});
var _sfc_setup$21 = ActiveMembers_vue_vue_type_script_setup_true_lang_default.setup;
ActiveMembers_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/ActiveMembers.vue");
  return _sfc_setup$21 ? _sfc_setup$21(props, ctx) : void 0;
};
var ActiveMembers_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ActiveMembers_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-d23a9672"]]), { __name: "GuestbookActiveMembers" });
var Overview_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Overview",
  __ssrInlineRender: true,
  props: {
    data: {},
    pending: { type: Boolean },
    error: {}
  },
  emits: ["retry"],
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const count = (value) => value === void 0 ? "\u2014" : formatNumber(value);
    const stats = computed(() => [
      {
        label: t("interaction.guestbookOverview.statMessages"),
        value: count(props.data?.stats.messages)
      },
      {
        label: t("interaction.guestbookOverview.statMembers"),
        value: count(props.data?.stats.members)
      },
      {
        label: t("interaction.guestbookOverview.statRecent"),
        value: count(props.data?.stats.recent)
      },
      {
        label: t("interaction.guestbookOverview.statToday"),
        value: count(props.data?.stats.today)
      }
    ]);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_GuestbookChatStats = ChatStats_default;
      const _component_GuestbookChatRules = ChatRules_default;
      const _component_GuestbookActiveMembers = ActiveMembers_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "guestbook-overview" }, _attrs))} data-v-170e4406>`);
      if (__props.pending || __props.error) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        compact: "",
        pending: __props.pending,
        title: __props.error ? _ctx.$t("interaction.guestbookOverview.unavailable") : _ctx.$t("interaction.guestbookOverview.loading"),
        description: __props.error ? __props.data ? _ctx.$t("interaction.guestbookOverview.staleDescription", { error: __props.error }) : __props.error : void 0,
        onRetry: ($event) => _ctx.$emit("retry")
      }, null, _parent));
      else _push(`<!---->`);
      _push(ssrRenderComponent(_component_GuestbookChatStats, { stats: unref(stats) }, null, _parent));
      if (__props.data) _push(ssrRenderComponent(_component_GuestbookChatRules, { rules: __props.data.rules }, null, _parent));
      else _push(`<!---->`);
      if (__props.data) _push(ssrRenderComponent(_component_GuestbookActiveMembers, { members: __props.data.members }, null, _parent));
      else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$20 = Overview_vue_vue_type_script_setup_true_lang_default.setup;
Overview_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/Overview.vue");
  return _sfc_setup$20 ? _sfc_setup$20(props, ctx) : void 0;
};
var Overview_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Overview_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-170e4406"]]), { __name: "GuestbookOverview" });
var GuestbookHeader_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "GuestbookHeader",
  __ssrInlineRender: true,
  props: {
    search: {},
    selectedDate: {},
    messageCountText: {},
    metadata: {},
    metadataPending: { type: Boolean },
    metadataError: {},
    rightVisible: { type: Boolean },
    infoOpen: { type: Boolean }
  },
  emits: [
    "update:search",
    "update:infoOpen",
    "clearFilters",
    "retryMetadata"
  ],
  setup(__props) {
    const { t } = useI18n();
    const { isLoggedIn } = useCurrentUser();
    const { ownerPresence } = useSiteInfo();
    const presenceKeys = {
      online: "interaction.guestbook.ownerOnline",
      idle: "interaction.guestbook.ownerIdle",
      busy: "interaction.guestbook.ownerBusy",
      offline: "interaction.guestbook.ownerOffline"
    };
    const ownerPresenceText = computed(() => t(presenceKeys[ownerPresence.value.status]));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonTooltip = Tooltip_default;
      const _component_CommonSearchBox = SearchBox_default;
      const _component_CommonContextDrawer = ContextDrawer_default;
      const _component_GuestbookOverview = Overview_default;
      const _component_NuxtLink = NuxtLink;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "main-content__header" }, _attrs))} data-v-779d60d3><div class="page-title" data-v-779d60d3><div class="page-title__icon-wrap" aria-hidden="true" data-v-779d60d3>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:message-circle",
        size: "18"
      }, null, _parent));
      _push(`</div><div class="page-title__text" data-v-779d60d3><h1 class="page-title__heading" data-v-779d60d3>${ssrInterpolate(unref(t)("interaction.guestbook.title"))}</h1><p class="page-title__sub guestbook-subline" data-v-779d60d3><span data-v-779d60d3>${ssrInterpolate(__props.messageCountText)}</span>`);
      _push(ssrRenderComponent(_component_CommonTooltip, { content: unref(ownerPresence).signature || unref(ownerPresence).label }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`<span class="${ssrRenderClass([`guestbook-presence--${unref(ownerPresence).status}`, "guestbook-presence"])}" tabindex="0" data-v-779d60d3${_scopeId}><span class="guestbook-presence__dot" aria-hidden="true" data-v-779d60d3${_scopeId}></span>${ssrInterpolate(unref(ownerPresenceText))}</span>`);
          else return [createVNode("span", {
            class: ["guestbook-presence", `guestbook-presence--${unref(ownerPresence).status}`],
            tabindex: "0"
          }, [createVNode("span", {
            class: "guestbook-presence__dot",
            "aria-hidden": "true"
          }), createTextVNode(toDisplayString(unref(ownerPresenceText)), 1)], 2)];
        }),
        _: 1
      }, _parent));
      _push(`</p></div></div><div class="page-actions guestbook-actions" data-v-779d60d3>`);
      _push(ssrRenderComponent(_component_CommonSearchBox, {
        "model-value": __props.search,
        label: unref(t)("interaction.guestbook.searchLabel"),
        placeholder: unref(t)("interaction.guestbook.searchPlaceholder"),
        "onUpdate:modelValue": ($event) => _ctx.$emit("update:search", $event)
      }, null, _parent));
      if (__props.search || __props.selectedDate) _push(`<button type="button" class="guestbook-clear" data-v-779d60d3>${ssrInterpolate(unref(t)("interaction.guestbook.clearFilters"))}</button>`);
      else _push(`<!---->`);
      if (!__props.rightVisible) _push(ssrRenderComponent(_component_CommonContextDrawer, {
        open: __props.infoOpen,
        label: unref(t)("interaction.guestbook.infoDrawer"),
        icon: "lucide:info",
        "onUpdate:open": ($event) => _ctx.$emit("update:infoOpen", $event)
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_GuestbookOverview, {
            data: __props.metadata,
            pending: __props.metadataPending,
            error: __props.metadataError?.message,
            onRetry: ($event) => _ctx.$emit("retryMetadata")
          }, null, _parent2, _scopeId));
          else return [createVNode(_component_GuestbookOverview, {
            data: __props.metadata,
            pending: __props.metadataPending,
            error: __props.metadataError?.message,
            onRetry: ($event) => _ctx.$emit("retryMetadata")
          }, null, 8, [
            "data",
            "pending",
            "error",
            "onRetry"
          ])];
        }),
        _: 1
      }, _parent));
      else _push(`<!---->`);
      if (unref(isLoggedIn)) _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/guestbook",
        class: "guestbook-clear"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(unref(t)("interaction.guestbook.manage"))}`);
          else return [createTextVNode(toDisplayString(unref(t)("interaction.guestbook.manage")), 1)];
        }),
        _: 1
      }, _parent));
      else _push(`<!---->`);
      _push(`</div></div>`);
    };
  }
});
var _sfc_setup$19 = GuestbookHeader_vue_vue_type_script_setup_true_lang_default.setup;
GuestbookHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/GuestbookHeader.vue");
  return _sfc_setup$19 ? _sfc_setup$19(props, ctx) : void 0;
};
var GuestbookHeader_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(GuestbookHeader_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-779d60d3"]]), { __name: "GuestbookHeader" });
var MessageInputReplyBar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MessageInputReplyBar",
  __ssrInlineRender: true,
  props: {
    replyTo: {},
    placement: {}
  },
  emits: ["cancelReply"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      if (__props.replyTo) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: ["message-input__reply-bar", { "message-input__reply-bar--below": __props.placement === "below" }] }, _attrs))} data-v-73a92cd9>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:reply",
          size: "13",
          class: "message-input__reply-icon"
        }, null, _parent));
        _push(`<span class="message-input__reply-label" data-v-73a92cd9>${ssrInterpolate(_ctx.$t("interaction.guestbookInput.replyLabel"))}</span><span class="message-input__reply-author" data-v-73a92cd9>${ssrInterpolate(__props.replyTo.author)}</span><span class="message-input__reply-text" data-v-73a92cd9>${ssrInterpolate(__props.replyTo.content)}</span><button type="button" class="message-input__reply-close"${ssrRenderAttr("aria-label", _ctx.$t("interaction.guestbookInput.cancelReply"))} data-v-73a92cd9>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:x",
          size: "14"
        }, null, _parent));
        _push(`</button></div>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$18 = MessageInputReplyBar_vue_vue_type_script_setup_true_lang_default.setup;
MessageInputReplyBar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/MessageInputReplyBar.vue");
  return _sfc_setup$18 ? _sfc_setup$18(props, ctx) : void 0;
};
var MessageInputReplyBar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MessageInputReplyBar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-73a92cd9"]]), { __name: "GuestbookMessageInputReplyBar" });
var MessageInputFooter_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MessageInputFooter",
  __ssrInlineRender: true,
  props: {
    identityLabel: {},
    draftLength: {},
    submitting: { type: Boolean },
    disabled: { type: Boolean }
  },
  emits: ["submit"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "message-input__footer" }, _attrs))} data-v-42d3ef03><span class="message-input__hint" data-v-42d3ef03>${ssrInterpolate(__props.identityLabel)} <span aria-hidden="true" data-v-42d3ef03>\xB7</span> ${ssrInterpolate(_ctx.$t("interaction.guestbookInput.sendHint"))}</span><small class="${ssrRenderClass([{ "message-input__count--full": __props.draftLength >= 500 }, "message-input__count"])}" data-v-42d3ef03>${ssrInterpolate(__props.draftLength)} / 500</small><button type="button" class="message-input__send"${ssrRenderAttr("aria-busy", __props.submitting)}${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""} data-v-42d3ef03>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:send",
        size: "14"
      }, null, _parent));
      _push(`<span data-v-42d3ef03>${ssrInterpolate(__props.submitting ? _ctx.$t("interaction.guestbookInput.sending") : _ctx.$t("interaction.guestbookInput.send"))}</span></button></div>`);
    };
  }
});
var _sfc_setup$17 = MessageInputFooter_vue_vue_type_script_setup_true_lang_default.setup;
MessageInputFooter_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/MessageInputFooter.vue");
  return _sfc_setup$17 ? _sfc_setup$17(props, ctx) : void 0;
};
var MessageInputFooter_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MessageInputFooter_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-42d3ef03"]]), { __name: "GuestbookMessageInputFooter" });
var MIN_HEIGHT = 72;
var EXPANDED_HEIGHT = 240;
var AUTO_MAX = 200;
function useMessageInputResize(options) {
  const { t } = useI18n();
  const baseHeight = ref(MIN_HEIGHT);
  const manualHeight = ref(null);
  const contentHeight = ref(0);
  const resizing = ref(false);
  const editorHeight = computed(() => manualHeight.value ?? Math.max(baseHeight.value, Math.min(contentHeight.value, AUTO_MAX)));
  const isExpanded = computed(() => editorHeight.value > 100);
  const expandLabel = computed(() => t(isExpanded.value ? "interaction.guestbookInput.collapse" : "interaction.guestbookInput.expand"));
  function toggleExpand() {
    if (isExpanded.value) {
      baseHeight.value = MIN_HEIGHT;
      manualHeight.value = MIN_HEIGHT;
    } else {
      baseHeight.value = EXPANDED_HEIGHT;
      manualHeight.value = null;
    }
  }
  function measureContent() {
    const mirror = options.mirrorRef.value;
    if (!mirror) return;
    mirror.value = options.draft();
    contentHeight.value = Math.ceil(mirror.scrollHeight);
  }
  watch(options.draft, (draft) => {
    if (!draft) manualHeight.value = null;
    nextTick(measureContent);
  });
  let resizeStartY = 0;
  let resizeStartHeight = 0;
  function onResizePointerMove(event) {
    manualHeight.value = Math.max(44, Math.min(320, resizeStartHeight + resizeStartY - event.clientY));
  }
  function onResizePointerUp() {
    (void 0).removeEventListener("pointermove", onResizePointerMove);
    resizing.value = false;
  }
  function onResizePointerDown(event) {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    resizeStartY = event.clientY;
    resizeStartHeight = editorHeight.value;
    resizing.value = true;
    (void 0).addEventListener("pointermove", onResizePointerMove);
    (void 0).addEventListener("pointerup", onResizePointerUp, { once: true });
  }
  return {
    editorHeight,
    resizing,
    isExpanded,
    expandLabel,
    toggleExpand,
    onResizePointerDown
  };
}
var MessageInput_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MessageInput",
  __ssrInlineRender: true,
  props: {
    draft: {},
    replyTo: {},
    ready: { type: Boolean },
    expired: { type: Boolean },
    submitting: { type: Boolean },
    error: {},
    notice: {},
    storageError: {},
    identityLabel: {},
    hasRecovery: { type: Boolean },
    replyPlacement: {}
  },
  emits: [
    "update:draft",
    "send",
    "cancelReply",
    "restore",
    "discard",
    "login"
  ],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const visitorForm = useVisitorSubmissionForm({
      submitting: () => props.submitting,
      error: () => props.error
    });
    const { website } = visitorForm;
    const errorId = useId();
    const textareaRef = ref(null);
    const mirrorRef = ref(null);
    const hydrated = ref(false);
    const { editorHeight, resizing, isExpanded, expandLabel, toggleExpand} = useMessageInputResize({
      draft: () => props.draft,
      textareaRef,
      mirrorRef
    });
    function submit() {
      if (props.ready && !props.submitting && props.draft.trim()) emit("send", visitorForm.fields());
    }
    watch(() => props.replyTo, (value) => {
      if (value) nextTick(() => textareaRef.value?.focus());
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_GuestbookMessageInputReplyBar = MessageInputReplyBar_default;
      const _component_CommonSubmissionTrap = SubmissionTrap_default;
      const _component_CommonTooltip = Tooltip_default;
      const _component_Icon = components_default;
      const _component_GuestbookMessageInputFooter = MessageInputFooter_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: ["message-input", { "message-input--reply-below": __props.replyPlacement === "below" }] }, _attrs))} data-v-40d06e92>`);
      _push(ssrRenderComponent(_component_GuestbookMessageInputReplyBar, {
        "reply-to": __props.replyTo,
        placement: __props.replyPlacement,
        onCancelReply: ($event) => _ctx.$emit("cancelReply")
      }, null, _parent));
      _push(`<div class="card message-input__panel" data-v-40d06e92>`);
      _push(ssrRenderComponent(_component_CommonSubmissionTrap, {
        modelValue: unref(website),
        "onUpdate:modelValue": ($event) => isRef(website) ? website.value = $event : null
      }, null, _parent));
      if (__props.error) _push(`<p${ssrRenderAttr("id", unref(errorId))} role="alert" class="message-input__notice" data-v-40d06e92>${ssrInterpolate(__props.error)}</p>`);
      else _push(`<!---->`);
      _push(`<div aria-live="polite" data-v-40d06e92>`);
      if (__props.notice) _push(`<p role="status" class="message-input__notice" data-v-40d06e92>${ssrInterpolate(__props.notice)}</p>`);
      else _push(`<!---->`);
      _push(`</div>`);
      if (__props.storageError) _push(`<p role="alert" class="message-input__notice" data-v-40d06e92>${ssrInterpolate(__props.storageError)}</p>`);
      else _push(`<!---->`);
      if (__props.hasRecovery) _push(`<div class="message-input__notice"${ssrRenderAttr("aria-label", _ctx.$t("interaction.guestbookInput.recoveryLabel"))} data-v-40d06e92>${ssrInterpolate(_ctx.$t("interaction.guestbookInput.recoveryFound"))} <button type="button"${ssrIncludeBooleanAttr(__props.submitting) ? " disabled" : ""} data-v-40d06e92>${ssrInterpolate(_ctx.$t("interaction.guestbookInput.restore"))}</button><button type="button"${ssrIncludeBooleanAttr(__props.submitting) ? " disabled" : ""} data-v-40d06e92>${ssrInterpolate(_ctx.$t("interaction.guestbookInput.keepCurrent"))}</button></div>`);
      else _push(`<!---->`);
      if (!__props.ready) {
        _push(`<p class="message-input__notice" data-v-40d06e92>${ssrInterpolate(__props.expired ? _ctx.$t("interaction.guestbookInput.expired") : _ctx.$t("interaction.guestbookInput.confirmingLogin"))}`);
        if (__props.expired) _push(`<button type="button" data-v-40d06e92>${ssrInterpolate(_ctx.$t("interaction.guestbookInput.relogin"))}</button>`);
        else _push(`<!---->`);
        _push(`</p>`);
      } else _push(`<!---->`);
      _push(`<div class="message-input__resize-handle" data-v-40d06e92></div><div class="message-input__editor-wrap" data-v-40d06e92><textarea${ssrIncludeBooleanAttr(!unref(hydrated)) ? " disabled" : ""} class="${ssrRenderClass([{ "message-input__editor--resizing": unref(resizing) }, "message-input__editor"])}" style="${ssrRenderStyle({ height: unref(editorHeight) + "px" })}"${ssrRenderAttr("placeholder", _ctx.$t("interaction.guestbookInput.placeholder"))}${ssrRenderAttr("aria-label", _ctx.$t("interaction.guestbookInput.contentLabel"))}${ssrRenderAttr("aria-invalid", !!__props.error || void 0)}${ssrRenderAttr("aria-describedby", __props.error ? unref(errorId) : void 0)}${ssrRenderAttr("maxlength", 500)} data-v-40d06e92>${ssrInterpolate(__props.draft)}</textarea><textarea class="message-input__editor message-input__editor--mirror" aria-hidden="true" tabindex="-1" readonly data-v-40d06e92>${ssrInterpolate(__props.draft)}</textarea>`);
      _push(ssrRenderComponent(_component_CommonTooltip, { content: unref(expandLabel) }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="message-input__expand-toggle"${ssrRenderAttr("aria-label", unref(expandLabel))} data-v-40d06e92${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: unref(isExpanded) ? "lucide:minimize-2" : "lucide:maximize-2",
              size: "12"
            }, null, _parent2, _scopeId));
            _push2(`</button>`);
          } else return [createVNode("button", {
            type: "button",
            class: "message-input__expand-toggle",
            "aria-label": unref(expandLabel),
            onClick: unref(toggleExpand)
          }, [createVNode(_component_Icon, {
            name: unref(isExpanded) ? "lucide:minimize-2" : "lucide:maximize-2",
            size: "12"
          }, null, 8, ["name"])], 8, ["aria-label", "onClick"])];
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_GuestbookMessageInputFooter, {
        "identity-label": __props.identityLabel,
        "draft-length": __props.draft.length,
        submitting: __props.submitting,
        disabled: !__props.draft.trim() || __props.submitting || !__props.ready,
        onSubmit: submit
      }, null, _parent));
      _push(`</div></div>`);
    };
  }
});
var _sfc_setup$16 = MessageInput_vue_vue_type_script_setup_true_lang_default.setup;
MessageInput_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/MessageInput.vue");
  return _sfc_setup$16 ? _sfc_setup$16(props, ctx) : void 0;
};
var MessageInput_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MessageInput_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-40d06e92"]]), { __name: "GuestbookMessageInput" });
var GuestbookComposer_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "GuestbookComposer",
  __ssrInlineRender: true,
  props: {
    composerProps: {},
    interactions: {}
  },
  setup(__props) {
    const staticSite = useStaticSite();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_GuestbookMessageInput = MessageInput_default;
      if (!unref(staticSite)) _push(ssrRenderComponent(_component_GuestbookMessageInput, mergeProps(__props.composerProps, {
        "onUpdate:draft": __props.interactions.setDraft,
        onSend: __props.interactions.submit,
        onCancelReply: ($event) => __props.interactions.setReply(null),
        onRestore: __props.interactions.restore,
        onDiscard: __props.interactions.discardRecovery,
        onLogin: __props.interactions.openLogin
      }, _attrs), null, _parent));
      else _push(`<!---->`);
    };
  }
});
var _sfc_setup$15 = GuestbookComposer_vue_vue_type_script_setup_true_lang_default.setup;
GuestbookComposer_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/GuestbookComposer.vue");
  return _sfc_setup$15 ? _sfc_setup$15(props, ctx) : void 0;
};
var GuestbookComposer_default = Object.assign(GuestbookComposer_vue_vue_type_script_setup_true_lang_default, { __name: "GuestbookComposer" });
var GuestbookFeedFeedback_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "GuestbookFeedFeedback",
  __ssrInlineRender: true,
  props: {
    pending: { type: Boolean },
    error: {},
    hasItems: { type: Boolean }
  },
  emits: ["retry"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonRequestFeedback = RequestFeedback_default;
      if (__props.pending || __props.error) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "guestbook-feedback" }, _attrs))} data-v-ee350823>`);
        _push(ssrRenderComponent(_component_CommonRequestFeedback, {
          compact: __props.hasItems,
          pending: __props.pending,
          title: __props.error || _ctx.$t("interaction.guestbook.loading"),
          description: __props.hasItems ? _ctx.$t("interaction.guestbook.staleDescription") : void 0,
          onRetry: ($event) => _ctx.$emit("retry")
        }, null, _parent));
        _push(`</div>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$14 = GuestbookFeedFeedback_vue_vue_type_script_setup_true_lang_default.setup;
GuestbookFeedFeedback_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/GuestbookFeedFeedback.vue");
  return _sfc_setup$14 ? _sfc_setup$14(props, ctx) : void 0;
};
var GuestbookFeedFeedback_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(GuestbookFeedFeedback_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ee350823"]]), { __name: "GuestbookFeedFeedback" });
var PinnedMessage_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PinnedMessage",
  __ssrInlineRender: true,
  props: { message: {} },
  setup(__props) {
    const dismissed = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      if (!unref(dismissed)) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "pinned-message" }, _attrs))} data-v-a5b4c097>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:pin",
          size: "14",
          class: "pinned-message__icon"
        }, null, _parent));
        _push(`<div class="pinned-message__body" data-v-a5b4c097><span class="pinned-message__label" data-v-a5b4c097>${ssrInterpolate(_ctx.$t("interaction.guestbookOverview.pinned"))}</span><p class="pinned-message__content" data-v-a5b4c097>${ssrInterpolate(__props.message.content)}</p></div><button type="button" class="pinned-message__close"${ssrRenderAttr("aria-label", _ctx.$t("interaction.guestbookOverview.closePinned"))} data-v-a5b4c097>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:x",
          size: "14"
        }, null, _parent));
        _push(`</button></div>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$13 = PinnedMessage_vue_vue_type_script_setup_true_lang_default.setup;
PinnedMessage_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/PinnedMessage.vue");
  return _sfc_setup$13 ? _sfc_setup$13(props, ctx) : void 0;
};
var PinnedMessage_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PinnedMessage_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-a5b4c097"]]), { __name: "GuestbookPinnedMessage" });
var GuestbookHistoryLoader_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "GuestbookHistoryLoader",
  __ssrInlineRender: true,
  props: {
    isChatMode: { type: Boolean },
    error: {},
    retrying: { type: Boolean },
    pending: { type: Boolean },
    morePending: { type: Boolean },
    personalized: { type: Boolean }
  },
  emits: ["retry", "loadMore"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonRequestFeedback = RequestFeedback_default;
      if (__props.error || __props.retrying) _push(ssrRenderComponent(_component_CommonRequestFeedback, mergeProps({
        compact: "",
        pending: __props.pending || __props.morePending || __props.retrying || !__props.personalized,
        title: _ctx.$t("interaction.guestbook.historyFailed"),
        description: __props.error || void 0,
        onRetry: ($event) => _ctx.$emit("retry")
      }, _attrs), null, _parent));
      else _push(`<button${ssrRenderAttrs(mergeProps({
        "aria-busy": __props.morePending,
        type: "button",
        disabled: __props.pending || __props.morePending || !__props.personalized
      }, _attrs))} data-v-ca42aa67>${ssrInterpolate(__props.morePending ? __props.isChatMode ? _ctx.$t("interaction.guestbook.loadingHistory") : _ctx.$t("interaction.guestbook.loadingMore") : __props.isChatMode ? _ctx.$t("interaction.guestbook.loadHistory") : _ctx.$t("interaction.guestbook.loadMore"))}</button>`);
    };
  }
});
var _sfc_setup$12 = GuestbookHistoryLoader_vue_vue_type_script_setup_true_lang_default.setup;
GuestbookHistoryLoader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/GuestbookHistoryLoader.vue");
  return _sfc_setup$12 ? _sfc_setup$12(props, ctx) : void 0;
};
var GuestbookHistoryLoader_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(GuestbookHistoryLoader_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ca42aa67"]]), { __name: "GuestbookHistoryLoader" });
var MessageSkeleton_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MessageSkeleton",
  __ssrInlineRender: true,
  props: { count: { default: 6 } },
  setup(__props) {
    const props = __props;
    const bubbleWidths = Array.from({ length: props.count }, (_, i) => {
      const widths = [
        "45%",
        "60%",
        "75%",
        "55%",
        "80%",
        "50%",
        "65%",
        "70%"
      ];
      return widths[i % widths.length];
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "msg-skeleton" }, _attrs))} data-v-c29c1b41><!--[-->`);
      ssrRenderList$1(__props.count, (i) => {
        _push(`<div class="${ssrRenderClass([{ "msg-skeleton__item--right": i % 3 === 0 }, "msg-skeleton__item"])}" data-v-c29c1b41><div class="msg-skeleton__avatar skeleton-pulse" data-v-c29c1b41></div><div class="msg-skeleton__body" data-v-c29c1b41><div class="msg-skeleton__meta" data-v-c29c1b41><div class="msg-skeleton__name skeleton-pulse" data-v-c29c1b41></div><div class="msg-skeleton__time skeleton-pulse" data-v-c29c1b41></div></div><div class="msg-skeleton__bubble skeleton-pulse" style="${ssrRenderStyle({ width: unref(bubbleWidths)[i - 1] })}" data-v-c29c1b41></div></div></div>`);
      });
      _push(`<!--]--></div>`);
    };
  }
});
var _sfc_setup$11 = MessageSkeleton_vue_vue_type_script_setup_true_lang_default.setup;
MessageSkeleton_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/MessageSkeleton.vue");
  return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
var MessageSkeleton_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MessageSkeleton_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-c29c1b41"]]), { __name: "GuestbookMessageSkeleton" });
var EmptyState_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "EmptyState",
  __ssrInlineRender: true,
  props: { filter: {} },
  emits: ["compose", "clear"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "guestbook-empty" }, _attrs))} data-v-976c9efc><div class="guestbook-empty__illustration" data-v-976c9efc><div class="guestbook-empty__circle guestbook-empty__circle--outer" data-v-976c9efc></div><div class="guestbook-empty__circle guestbook-empty__circle--inner" data-v-976c9efc></div>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: __props.filter ? "lucide:search-x" : "lucide:message-circle",
        size: "40",
        class: "guestbook-empty__icon"
      }, null, _parent));
      _push(`</div>`);
      if (__props.filter) {
        _push(`<!--[--><h2 class="guestbook-empty__title" data-v-976c9efc>${ssrInterpolate(_ctx.$t("interaction.guestbookEmpty.notFoundTitle"))}</h2><p class="guestbook-empty__desc" data-v-976c9efc>${ssrInterpolate(_ctx.$t("interaction.guestbookEmpty.notFoundDesc", { filter: __props.filter }))}<br data-v-976c9efc> ${ssrInterpolate(_ctx.$t("interaction.guestbookEmpty.notFoundHint"))}</p><button type="button" class="guestbook-empty__cta" data-v-976c9efc>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:x",
          size: "14"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("interaction.guestbookEmpty.clear"))}</button><!--]-->`);
      } else {
        _push(`<!--[--><h2 class="guestbook-empty__title" data-v-976c9efc>${ssrInterpolate(_ctx.$t("interaction.guestbookEmpty.emptyTitle"))}</h2><p class="guestbook-empty__desc" data-v-976c9efc>${ssrInterpolate(_ctx.$t("interaction.guestbookEmpty.emptyDesc"))}</p><button type="button" class="guestbook-empty__cta" data-v-976c9efc>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:pen-line",
          size: "14"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("interaction.guestbookEmpty.compose"))}</button><!--]-->`);
      }
      _push(`</div>`);
    };
  }
});
var _sfc_setup$10 = EmptyState_vue_vue_type_script_setup_true_lang_default.setup;
EmptyState_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/EmptyState.vue");
  return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
var EmptyState_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(EmptyState_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-976c9efc"]]), { __name: "GuestbookEmptyState" });
var MessageBubbleAvatar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MessageBubbleAvatar",
  __ssrInlineRender: true,
  props: { message: {} },
  setup(__props) {
    const showUserCard = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "message-bubble__avatar-wrap" }, _attrs))} data-v-e60eba0f><img class="message-bubble__avatar"${ssrRenderAttr("src", __props.message.avatar || "/avatar.svg")}${ssrRenderAttr("alt", _ctx.$t("interaction.guestbook.avatarAlt", { name: __props.message.author }))} width="32" height="32" data-v-e60eba0f>`);
      if (unref(showUserCard)) {
        _push(`<div class="${ssrRenderClass([{ "message-bubble__user-card--right": __props.message.isOwner }, "message-bubble__user-card"])}" data-v-e60eba0f><img class="message-bubble__user-card-avatar"${ssrRenderAttr("src", __props.message.avatar || "/avatar.svg")}${ssrRenderAttr("alt", __props.message.author)} width="40" height="40" data-v-e60eba0f><div class="message-bubble__user-card-info" data-v-e60eba0f><span class="message-bubble__user-card-name" data-v-e60eba0f>${ssrInterpolate(__props.message.author)} `);
        if (__props.message.isOwner) _push(`<span class="message-bubble__owner-badge message-bubble__owner-badge--sm" data-v-e60eba0f>${ssrInterpolate(_ctx.$t("interaction.guestbook.owner"))}</span>`);
        else _push(`<!---->`);
        _push(`</span>`);
        if (__props.message.region) {
          _push(`<span class="message-bubble__user-card-region" data-v-e60eba0f>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:map-pin",
            size: "11"
          }, null, _parent));
          _push(` ${ssrInterpolate(__props.message.region)}</span>`);
        } else _push(`<!---->`);
        if (__props.message.browser) {
          _push(`<span class="message-bubble__user-card-region" data-v-e60eba0f>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:globe",
            size: "11"
          }, null, _parent));
          _push(` ${ssrInterpolate(__props.message.browser)}</span>`);
        } else _push(`<!---->`);
        _push(`</div></div>`);
      } else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$9 = MessageBubbleAvatar_vue_vue_type_script_setup_true_lang_default.setup;
MessageBubbleAvatar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/MessageBubbleAvatar.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var MessageBubbleAvatar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MessageBubbleAvatar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e60eba0f"]]), { __name: "GuestbookMessageBubbleAvatar" });
var MessageBubbleMeta_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MessageBubbleMeta",
  __ssrInlineRender: true,
  props: {
    message: {},
    authorParts: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: ["message-bubble__meta", { "message-bubble__meta--reverse": __props.message.isOwner }] }, _attrs))} data-v-4ea80784>`);
      if (__props.message.isOwner) {
        _push(`<!--[--><span class="message-bubble__time" data-v-4ea80784>${ssrInterpolate(__props.message.time)}</span><span class="message-bubble__name" data-v-4ea80784><!--[-->`);
        ssrRenderList$1(__props.authorParts, (part, index) => {
          _push(`<!--[-->`);
          if (part.match) _push(`<mark class="message-bubble__mark" data-v-4ea80784>${ssrInterpolate(part.text)}</mark>`);
          else _push(`<!--[-->${ssrInterpolate(part.text)}<!--]-->`);
          _push(`<!--]-->`);
        });
        _push(`<!--]--></span><span class="message-bubble__owner-badge" data-v-4ea80784>${ssrInterpolate(_ctx.$t("interaction.guestbook.owner"))}</span><!--]-->`);
      } else {
        _push(`<!--[--><span class="message-bubble__name" data-v-4ea80784><!--[-->`);
        ssrRenderList$1(__props.authorParts, (part, index) => {
          _push(`<!--[-->`);
          if (part.match) _push(`<mark class="message-bubble__mark" data-v-4ea80784>${ssrInterpolate(part.text)}</mark>`);
          else _push(`<!--[-->${ssrInterpolate(part.text)}<!--]-->`);
          _push(`<!--]-->`);
        });
        _push(`<!--]--></span><span class="message-bubble__time" data-v-4ea80784>${ssrInterpolate(__props.message.time)}</span><!--]-->`);
      }
      _push(`</div>`);
    };
  }
});
var _sfc_setup$8 = MessageBubbleMeta_vue_vue_type_script_setup_true_lang_default.setup;
MessageBubbleMeta_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/MessageBubbleMeta.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var MessageBubbleMeta_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MessageBubbleMeta_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-4ea80784"]]), { __name: "GuestbookMessageBubbleMeta" });
var MessageBubbleReply_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MessageBubbleReply",
  __ssrInlineRender: true,
  props: { message: {} },
  emits: ["jump"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<!--[-->`);
      if (__props.message.replyTo) {
        _push(`<button type="button" class="${ssrRenderClass([{ "message-bubble__reply--end": __props.message.isOwner }, "message-bubble__reply message-bubble__reply--link"])}"${ssrRenderAttr("aria-label", _ctx.$t("interaction.guestbookBubble.jumpToReply", {
          author: __props.message.replyTo.author,
          content: __props.message.replyTo.content
        }))} data-v-93715d42>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:corner-up-right",
          size: "12",
          class: "message-bubble__reply-icon"
        }, null, _parent));
        _push(`<span class="message-bubble__reply-author" data-v-93715d42>${ssrInterpolate(__props.message.replyTo.author)}</span><span class="message-bubble__reply-content" data-v-93715d42>${ssrInterpolate(__props.message.replyTo.content)}</span></button>`);
      } else _push(`<!---->`);
      if (__props.message.replyUnavailable) _push(`<p class="message-bubble__reply" data-v-93715d42>${ssrInterpolate(_ctx.$t("interaction.guestbookBubble.replyUnavailable"))}</p>`);
      else _push(`<!---->`);
      _push(`<!--]-->`);
    };
  }
});
var _sfc_setup$7 = MessageBubbleReply_vue_vue_type_script_setup_true_lang_default.setup;
MessageBubbleReply_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/MessageBubbleReply.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var MessageBubbleReply_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MessageBubbleReply_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-93715d42"]]), { __name: "GuestbookMessageBubbleReply" });
var PICKER_SPACE = 64;
var MessageBubbleActions_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MessageBubbleActions",
  __ssrInlineRender: true,
  props: {
    message: {},
    interactive: { type: Boolean },
    reacting: { type: Boolean },
    pickerOpen: { type: Boolean }
  },
  emits: [
    "update:pickerOpen",
    "reply",
    "react"
  ],
  setup(__props, { emit: __emit }) {
    const staticSite = useStaticSite();
    const props = __props;
    const emit = __emit;
    const { t } = useI18n();
    const { error: showError } = useToast();
    const reactionOptions = REACTION_OPTIONS;
    const reactionButton = ref(null);
    const reactionPicker = ref(null);
    const pickerAbove = ref(false);
    const copied = ref(false);
    let copyTimer = null;
    async function copyContent() {
      try {
        await (void 0).clipboard.writeText(props.message.content);
        copied.value = true;
      } catch {
        showError(t("interaction.guestbookBubble.copyFailed"));
        return;
      }
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copied.value = false;
      }, 1500);
    }
    function scrollParent(el) {
      for (let node = el?.parentElement; node; node = node.parentElement) if (/(auto|scroll)/.test(getComputedStyle(node).overflowY)) return node;
      return null;
    }
    function toggleReactionPicker() {
      if (props.pickerOpen) {
        emit("update:pickerOpen", false);
        return;
      }
      const button = reactionButton.value;
      const bottomLimit = scrollParent(button)?.getBoundingClientRect().bottom ?? (void 0).innerHeight;
      pickerAbove.value = !!button && button.getBoundingClientRect().bottom + PICKER_SPACE > bottomLimit;
      emit("update:pickerOpen", true);
    }
    function closeReactions() {
      emit("update:pickerOpen", false);
      nextTick(() => reactionButton.value?.focus());
    }
    function onOutsidePointer(event) {
      const target = event.target;
      if (reactionPicker.value?.contains(target) || reactionButton.value?.contains(target)) return;
      emit("update:pickerOpen", false);
    }
    function onPickerEscape(event) {
      if (event.key === "Escape") closeReactions();
    }
    function unbindPickerDismiss() {
      (void 0).removeEventListener("pointerdown", onOutsidePointer, true);
      (void 0).removeEventListener("keydown", onPickerEscape);
    }
    watch(() => props.pickerOpen, (open) => {
      if (!open) return unbindPickerDismiss();
      (void 0).addEventListener("pointerdown", onOutsidePointer, true);
      (void 0).addEventListener("keydown", onPickerEscape);
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonTooltip = Tooltip_default;
      const _component_Icon = components_default;
      _push(`<!--[--><div class="${ssrRenderClass([{ "message-bubble__actions--left": __props.message.isOwner }, "message-bubble__actions"])}" data-v-f75af409>`);
      if (!unref(staticSite)) _push(ssrRenderComponent(_component_CommonTooltip, { content: _ctx.$t("interaction.guestbookBubble.reply") }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="message-bubble__action"${ssrRenderAttr("aria-label", _ctx.$t("interaction.guestbookBubble.replyTo", { author: __props.message.author }))}${ssrIncludeBooleanAttr(__props.message.moderationStatus !== "published") ? " disabled" : ""} data-v-f75af409${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:reply",
              size: "13"
            }, null, _parent2, _scopeId));
            _push2(`</button>`);
          } else return [createVNode("button", {
            type: "button",
            class: "message-bubble__action",
            "aria-label": _ctx.$t("interaction.guestbookBubble.replyTo", { author: __props.message.author }),
            disabled: __props.message.moderationStatus !== "published",
            onClick: ($event) => _ctx.$emit("reply", __props.message)
          }, [createVNode(_component_Icon, {
            name: "lucide:reply",
            size: "13"
          })], 8, [
            "aria-label",
            "disabled",
            "onClick"
          ])];
        }),
        _: 1
      }, _parent));
      else _push(`<!---->`);
      _push(ssrRenderComponent(_component_CommonTooltip, { content: _ctx.$t("interaction.guestbookBubble.copy") }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="message-bubble__action"${ssrRenderAttr("aria-label", _ctx.$t("interaction.guestbookBubble.copyMessage"))} data-v-f75af409${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: unref(copied) ? "lucide:check" : "lucide:copy",
              size: "13"
            }, null, _parent2, _scopeId));
            _push2(`</button>`);
          } else return [createVNode("button", {
            type: "button",
            class: "message-bubble__action",
            "aria-label": _ctx.$t("interaction.guestbookBubble.copyMessage"),
            onClick: copyContent
          }, [createVNode(_component_Icon, {
            name: unref(copied) ? "lucide:check" : "lucide:copy",
            size: "13"
          }, null, 8, ["name"])], 8, ["aria-label"])];
        }),
        _: 1
      }, _parent));
      if (!unref(staticSite)) _push(ssrRenderComponent(_component_CommonTooltip, {
        content: _ctx.$t("interaction.guestbookBubble.emoji"),
        disabled: __props.pickerOpen
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="message-bubble__action"${ssrRenderAttr("aria-label", _ctx.$t("interaction.guestbookBubble.addReaction"))}${ssrIncludeBooleanAttr(!__props.interactive || __props.reacting || __props.message.moderationStatus !== "published") ? " disabled" : ""}${ssrRenderAttr("aria-expanded", __props.pickerOpen)} data-v-f75af409${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:smile-plus",
              size: "13"
            }, null, _parent2, _scopeId));
            _push2(`</button>`);
          } else return [createVNode("button", {
            ref_key: "reactionButton",
            ref: reactionButton,
            type: "button",
            class: "message-bubble__action",
            "aria-label": _ctx.$t("interaction.guestbookBubble.addReaction"),
            disabled: !__props.interactive || __props.reacting || __props.message.moderationStatus !== "published",
            "aria-expanded": __props.pickerOpen,
            onClick: toggleReactionPicker
          }, [createVNode(_component_Icon, {
            name: "lucide:smile-plus",
            size: "13"
          })], 8, [
            "aria-label",
            "disabled",
            "aria-expanded"
          ])];
        }),
        _: 1
      }, _parent));
      else _push(`<!---->`);
      _push(`</div>`);
      if (__props.pickerOpen) {
        _push(`<div role="group"${ssrRenderAttr("aria-label", _ctx.$t("interaction.guestbookBubble.pickReaction"))} class="${ssrRenderClass([{
          "message-bubble__reaction-picker--end": __props.message.isOwner,
          "message-bubble__reaction-picker--above": unref(pickerAbove)
        }, "message-bubble__reaction-picker"])}" data-v-f75af409><!--[-->`);
        ssrRenderList$1(unref(reactionOptions), (option) => {
          _push(`<button type="button"${ssrRenderAttr("aria-label", _ctx.$t(option.labelKey))}${ssrIncludeBooleanAttr(__props.reacting) ? " disabled" : ""} class="message-bubble__reaction-pick" data-v-f75af409>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: option.icon,
            size: "16"
          }, null, _parent));
          _push(`</button>`);
        });
        _push(`<!--]--></div>`);
      } else _push(`<!---->`);
      _push(`<!--]-->`);
    };
  }
});
var _sfc_setup$6 = MessageBubbleActions_vue_vue_type_script_setup_true_lang_default.setup;
MessageBubbleActions_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/MessageBubbleActions.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var MessageBubbleActions_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MessageBubbleActions_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-f75af409"]]), { __name: "GuestbookMessageBubbleActions" });
var MessageBubbleExtras_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MessageBubbleExtras",
  __ssrInlineRender: true,
  props: {
    message: {},
    reactions: {},
    interactive: { type: Boolean },
    reacting: { type: Boolean }
  },
  emits: ["toggleReaction"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      if (__props.reactions.length > 0 || __props.message.browser || __props.message.region) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: ["message-bubble__extras", {
          "message-bubble__extras--end": __props.message.isOwner,
          "message-bubble__extras--metadata-only": __props.reactions.length === 0
        }] }, _attrs))} data-v-575c8746>`);
        if (__props.reactions.length > 0) {
          _push(`<div class="message-bubble__reactions" data-v-575c8746><!--[-->`);
          ssrRenderList$1(__props.reactions, (r) => {
            _push(`<button type="button" class="${ssrRenderClass([{ "message-bubble__reaction--active": r.reacted }, "message-bubble__reaction"])}"${ssrRenderAttr("aria-label", _ctx.$t("interaction.guestbookBubble.reactionCount", {
              label: _ctx.$t(unref(reactionMeta)(r.emoji).labelKey),
              count: r.count
            }, r.count))}${ssrRenderAttr("aria-pressed", r.reacted)}${ssrIncludeBooleanAttr(!__props.interactive || __props.reacting || __props.message.moderationStatus !== "published") ? " disabled" : ""} data-v-575c8746>`);
            _push(ssrRenderComponent(_component_Icon, {
              name: unref(reactionMeta)(r.emoji).icon,
              size: "15"
            }, null, _parent));
            _push(`<span class="message-bubble__reaction-count" data-v-575c8746>${ssrInterpolate(r.count)}</span></button>`);
          });
          _push(`<!--]--></div>`);
        } else _push(`<!---->`);
        if (__props.message.browser || __props.message.region) {
          _push(`<p class="message-bubble__foot message-bubble__foot--inline" data-v-575c8746>`);
          if (__props.message.browser) {
            _push(`<span class="message-bubble__browser" data-v-575c8746>`);
            _push(ssrRenderComponent(_component_Icon, {
              name: "lucide:monitor",
              size: "11",
              class: "message-bubble__browser-icon"
            }, null, _parent));
            _push(` ${ssrInterpolate(__props.message.browser)}</span>`);
          } else _push(`<!---->`);
          if (__props.message.browser && __props.message.region) _push(`<span class="message-bubble__dot" aria-hidden="true" data-v-575c8746>\xB7</span>`);
          else _push(`<!---->`);
          if (__props.message.region) {
            _push(`<span class="message-bubble__region" data-v-575c8746>`);
            _push(ssrRenderComponent(_component_Icon, {
              name: "lucide:map-pin",
              size: "11",
              class: "message-bubble__region-icon"
            }, null, _parent));
            _push(` ${ssrInterpolate(__props.message.region)}</span>`);
          } else _push(`<!---->`);
          _push(`</p>`);
        } else _push(`<!---->`);
        _push(`</div>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$5 = MessageBubbleExtras_vue_vue_type_script_setup_true_lang_default.setup;
MessageBubbleExtras_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/MessageBubbleExtras.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var MessageBubbleExtras_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MessageBubbleExtras_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-575c8746"]]), { __name: "GuestbookMessageBubbleExtras" });
var MessageBubble_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MessageBubble",
  __ssrInlineRender: true,
  props: {
    message: {},
    groupStart: {
      type: Boolean,
      default: true
    },
    groupEnd: {
      type: Boolean,
      default: true
    },
    interactive: { type: Boolean },
    reacting: { type: Boolean },
    reactionError: { default: void 0 },
    highlight: { default: void 0 }
  },
  emits: [
    "react",
    "reply",
    "jump"
  ],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const contentParts = computed(() => splitHighlight(props.message.content, props.highlight));
    const authorParts = computed(() => splitHighlight(props.message.author, props.highlight));
    const showReactionPicker = ref(false);
    const actionsOpen = ref(false);
    const rootRef = ref(null);
    function onOutsideTap(event) {
      if (!rootRef.value?.contains(event.target)) actionsOpen.value = false;
    }
    watch(actionsOpen, (open) => {
      if (open) (void 0).addEventListener("pointerdown", onOutsideTap, true);
      else (void 0).removeEventListener("pointerdown", onOutsideTap, true);
    });
    const reactions = computed(() => props.message.reactions ?? []);
    function sendReaction(emoji, reacted, complete) {
      if (!props.interactive || props.reacting || props.message.moderationStatus !== "published") return;
      emit("react", {
        id: props.message.id,
        emoji,
        reacted,
        complete: (() => {
          const reactionBtn = rootRef.value?.querySelector('[aria-label="\u6DFB\u52A0\u56DE\u5E94"]');
          if ((void 0).activeElement === (void 0).body) reactionBtn?.focus({ preventScroll: true });
        })
      });
    }
    function toggleReaction(emoji) {
      sendReaction(emoji, !reactions.value.find((item) => item.emoji === emoji)?.reacted);
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_GuestbookMessageBubbleAvatar = MessageBubbleAvatar_default;
      const _component_GuestbookMessageBubbleMeta = MessageBubbleMeta_default;
      const _component_GuestbookMessageBubbleReply = MessageBubbleReply_default;
      const _component_GuestbookMessageBubbleActions = MessageBubbleActions_default;
      const _component_GuestbookMessageBubbleExtras = MessageBubbleExtras_default;
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "rootRef",
        ref: rootRef,
        class: ["message-bubble", [__props.message.isOwner ? "message-bubble--owner" : "message-bubble--guest", {
          "message-bubble--picker-open": unref(showReactionPicker),
          "message-bubble--actions-open": unref(actionsOpen),
          "message-bubble--continuation": !__props.groupStart,
          "message-bubble--group-end": __props.groupEnd
        }]],
        "data-guestbook-id": __props.message.id
      }, _attrs))} data-v-3b69dc72>`);
      _push(ssrRenderComponent(_component_GuestbookMessageBubbleAvatar, { message: __props.message }, null, _parent));
      _push(`<div class="${ssrRenderClass([{ "message-bubble__col--end": __props.message.isOwner }, "message-bubble__col"])}" data-v-3b69dc72>`);
      _push(ssrRenderComponent(_component_GuestbookMessageBubbleMeta, {
        message: __props.message,
        "author-parts": unref(authorParts)
      }, null, _parent));
      _push(ssrRenderComponent(_component_GuestbookMessageBubbleReply, {
        message: __props.message,
        onJump: ($event) => _ctx.$emit("jump", $event)
      }, null, _parent));
      if (__props.message.moderationStatus === "pending") _push(`<p class="message-bubble__foot" data-v-3b69dc72>${ssrInterpolate(_ctx.$t("interaction.guestbookBubble.pendingReview"))}</p>`);
      else _push(`<!---->`);
      if (__props.reactionError) _push(`<p role="alert" class="message-bubble__foot" data-v-3b69dc72>${ssrInterpolate(__props.reactionError)}</p>`);
      else _push(`<!---->`);
      _push(`<div class="message-bubble__body" data-v-3b69dc72><div class="${ssrRenderClass([__props.message.isOwner ? "message-bubble__content--owner" : "message-bubble__content--guest", "message-bubble__content"])}" tabindex="0" role="group"${ssrRenderAttr("aria-label", _ctx.$t(__props.message.isOwner ? "interaction.guestbookBubble.contentLabelOwner" : "interaction.guestbookBubble.contentLabel", {
        author: __props.message.author,
        time: __props.message.time
      }))} data-v-3b69dc72><span class="${ssrRenderClass([__props.message.isOwner ? "message-bubble__tail--owner" : "message-bubble__tail--guest", "message-bubble__tail"])}" data-v-3b69dc72></span><span class="message-bubble__text" data-v-3b69dc72><!--[-->`);
      ssrRenderList$1(unref(contentParts), (part, index) => {
        _push(`<!--[-->`);
        if (part.match) _push(`<mark class="message-bubble__mark" data-v-3b69dc72>${ssrInterpolate(part.text)}</mark>`);
        else _push(`<!--[-->${ssrInterpolate(part.text)}<!--]-->`);
        _push(`<!--]-->`);
      });
      _push(`<!--]--></span></div>`);
      _push(ssrRenderComponent(_component_GuestbookMessageBubbleActions, {
        "picker-open": unref(showReactionPicker),
        "onUpdate:pickerOpen": ($event) => isRef(showReactionPicker) ? showReactionPicker.value = $event : null,
        message: __props.message,
        interactive: __props.interactive,
        reacting: __props.reacting,
        onReply: ($event) => _ctx.$emit("reply", __props.message),
        onReact: ($event) => sendReaction($event, true)
      }, null, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_GuestbookMessageBubbleExtras, {
        message: __props.message,
        reactions: unref(reactions),
        interactive: __props.interactive,
        reacting: __props.reacting,
        onToggleReaction: toggleReaction
      }, null, _parent));
      _push(`</div></div>`);
    };
  }
});
var _sfc_setup$4 = MessageBubble_vue_vue_type_script_setup_true_lang_default.setup;
MessageBubble_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/MessageBubble.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var MessageBubble_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MessageBubble_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-3b69dc72"]]), { __name: "GuestbookMessageBubble" });
var MessageList_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MessageList",
  __ssrInlineRender: true,
  props: {
    groups: {},
    interactive: { type: Boolean },
    reacting: {},
    reactionErrors: {},
    highlight: {}
  },
  emits: [
    "reply",
    "jump",
    "react"
  ],
  setup(__props) {
    const props = __props;
    function canGroup(previous, current) {
      if (!previous?.createdAt || !current?.createdAt || !current.author) return false;
      if (previous.author !== current.author || previous.avatar !== current.avatar || previous.isOwner !== current.isOwner) return false;
      const interval = Math.abs(Date.parse(current.createdAt) - Date.parse(previous.createdAt));
      return Number.isFinite(interval) && interval <= 3e5;
    }
    const messages = computed(() => {
      const items = props.groups.flatMap((group) => group.messages);
      return items.map((message, index) => ({
        message,
        groupStart: !canGroup(items[index - 1], message),
        groupEnd: !canGroup(message, items[index + 1])
      }));
    });
    useEntranceMotion();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_GuestbookMessageBubble = MessageBubble_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "message-list" }, _attrs))} data-v-4a1cd9cb><!--[-->`);
      ssrRenderList$1(unref(messages), (item) => {
        _push(ssrRenderComponent(_component_GuestbookMessageBubble, {
          key: item.message.id,
          message: item.message,
          "group-start": item.groupStart,
          "group-end": item.groupEnd,
          class: { "message-list__continuation": !item.groupStart },
          interactive: __props.interactive,
          reacting: __props.reacting?.includes(item.message.id),
          "reaction-error": __props.reactionErrors?.[item.message.id],
          highlight: __props.highlight,
          onReact: ($event) => _ctx.$emit("react", $event),
          onReply: (m) => _ctx.$emit("reply", m),
          onJump: ($event) => _ctx.$emit("jump", $event)
        }, null, _parent));
      });
      _push(`<!--]--></div>`);
    };
  }
});
var _sfc_setup$3 = MessageList_vue_vue_type_script_setup_true_lang_default.setup;
MessageList_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/MessageList.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var MessageList_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MessageList_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-4a1cd9cb"]]), { __name: "GuestbookMessageList" });
var GuestbookNavPills_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "GuestbookNavPills",
  __ssrInlineRender: true,
  props: {
    locating: { type: Boolean },
    jumpOrigin: {},
    isChatMode: { type: Boolean },
    atBottom: { type: Boolean }
  },
  emits: ["backToOrigin", "scrollLatest"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<!--[-->`);
      if (__props.locating) {
        _push(`<p class="guestbook-jump-pill" role="status" data-v-0ea836fb>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:loader-2",
          size: "14",
          class: "guestbook-jump-pill__spin"
        }, null, _parent));
        _push(`${ssrInterpolate(_ctx.$t("interaction.guestbook.locating"))}</p>`);
      } else if (__props.jumpOrigin !== null) {
        _push(`<button type="button" class="guestbook-jump-pill" data-v-0ea836fb>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:corner-down-left",
          size: "14"
        }, null, _parent));
        _push(`${ssrInterpolate(_ctx.$t("interaction.guestbook.backToOrigin"))}</button>`);
      } else _push(`<!---->`);
      if (__props.isChatMode && !__props.atBottom) {
        _push(`<button type="button" class="guestbook-scroll-bottom"${ssrRenderAttr("aria-label", _ctx.$t("interaction.guestbook.scrollLatest"))} data-v-0ea836fb>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:arrow-down",
          size: "18"
        }, null, _parent));
        _push(`</button>`);
      } else _push(`<!---->`);
      _push(`<!--]-->`);
    };
  }
});
var _sfc_setup$2 = GuestbookNavPills_vue_vue_type_script_setup_true_lang_default.setup;
GuestbookNavPills_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/GuestbookNavPills.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var GuestbookNavPills_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(GuestbookNavPills_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-0ea836fb"]]), { __name: "GuestbookNavPills" });
var GuestbookOverlays_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "GuestbookOverlays",
  __ssrInlineRender: true,
  props: {
    identityVisible: { type: Boolean },
    metadata: {},
    metadataPending: { type: Boolean },
    metadataError: {}
  },
  emits: [
    "confirmIdentity",
    "cancelIdentity",
    "login",
    "retryMetadata"
  ],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonGuestIdentityModal = GuestIdentityModal_default;
      const _component_ClientOnly = ClientOnly;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_component_CommonGuestIdentityModal, {
        visible: __props.identityVisible,
        onConfirm: ($event) => _ctx.$emit("confirmIdentity", $event),
        onCancel: ($event) => _ctx.$emit("cancelIdentity"),
        onLogin: ($event) => _ctx.$emit("login")
      }, null, _parent));
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`<!--]-->`);
    };
  }
});
var _sfc_setup$1 = GuestbookOverlays_vue_vue_type_script_setup_true_lang_default.setup;
GuestbookOverlays_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/guestbook/GuestbookOverlays.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var GuestbookOverlays_default = Object.assign(GuestbookOverlays_vue_vue_type_script_setup_true_lang_default, { __name: "GuestbookOverlays" });
async function useGuestbookFeed(options) {
  const repo = useGuestbookRepository(), t = currentTranslate(), cache = useGuestbookCache(), scope = usePageRequestScope();
  const ids = ref([]), total = ref(0), cursor = ref(null);
  const pages = ref(1), morePending = ref(false), moreError = ref(""), scheduled = ref(false);
  const accepted = shallowRef(null);
  let moreVersion = 0, moreController = null, timer;
  const key = computed(() => JSON.stringify({
    q: options.q.value,
    date: options.date.value
  }));
  const requestedKey = ref(key.value);
  const query = () => ({
    q: options.q.value || void 0,
    date: options.date.value || void 0,
    pageSize: 20
  });
  async function readSnapshot(signal, requestedPages) {
    const current = key.value, started = cache.clock.value, generation = cache.generation.value, currentQuery = query(), readAt = Date.now(), ownedSignal = AbortSignal.any([signal, scope.signal]);
    requestedKey.value = current;
    let before, count = 0, nextCursor = null, loadedPages = 0;
    const items = [];
    for (let page = 0; page < requestedPages; page++) {
      if (ownedSignal.aborted) throw new DOMException("\u7559\u8A00\u8BFB\u53D6\u5DF2\u53D6\u6D88", "AbortError");
      const value = await repo.list({
        ...currentQuery,
        before
      }, ownedSignal);
      items.push(...value.items);
      count = value.total;
      nextCursor = value.nextCursor;
      loadedPages++;
      if (!nextCursor) break;
      before = nextCursor;
    }
    if (ownedSignal.aborted || generation !== cache.generation.value) throw new DOMException("\u7559\u8A00\u8BFB\u53D6\u5DF2\u5931\u6548", "AbortError");
    cache.accept(items, started, generation);
    return {
      ids: [...new Set(items.map((item) => item.id))],
      total: count,
      nextCursor,
      key: current,
      generation,
      readAt,
      pages: loadedPages,
      personalized: false
    };
  }
  const result = usePublicReadData("guestbook-feed", (_app, { signal }) => readSnapshot(signal, pages.value), {
    domain: "guestbook-feed",
    query: () => query(),
    readAt: (value) => value.readAt,
    cache: {
      project: cache.project,
      restore: cache.restore,
      additionalBytes: (value) => new TextEncoder().encode(JSON.stringify(value)).byteLength
    }
  });
  async function accept(value) {
    if (!value || value.key !== key.value || value.generation !== cache.generation.value || scope.signal.aborted) return;
    accepted.value = value;
    ids.value = [...value.ids];
    total.value = value.total;
    cursor.value = value.nextCursor;
    pages.value = value.pages;
    moreError.value = "";
    await nextTick();
  }
  let lastAcceptance = Promise.resolve();
  watch(result.data, (value) => {
    lastAcceptance = accept(value);
  }, { immediate: true });
  function cancelMore() {
    moreVersion++;
    moreController?.abort();
    morePending.value = false;
  }
  let lastRefresh = null;
  function refresh(reset = false) {
    cancelMore();
    if (timer) clearTimeout(timer);
    scheduled.value = false;
    if (reset) pages.value = 1;
    lastRefresh = result.refresh();
    return lastRefresh;
  }
  watch(result.generation, () => {
    cancelMore();
    accepted.value = null;
    ids.value = [];
    total.value = 0;
    cursor.value = null;
  }, { flush: "sync" });
  watch(result.generation, () => {
    refresh();
  }, { flush: "post" });
  watch(key, () => {
    cancelMore();
    pages.value = 1;
    if (timer) clearTimeout(timer);
    scheduled.value = true;
    timer = setTimeout(() => {
      scheduled.value = false;
      lastRefresh = result.reload();
    }, 250);
  });
  onScopeDispose(() => {
    cancelMore();
    if (timer) clearTimeout(timer);
  });
  async function loadMore() {
    if (!cursor.value || morePending.value || result.pending.value || scheduled.value || result.error.value || moreError.value) return;
    const before = cursor.value, currentKey = key.value, version = ++moreVersion, started = cache.clock.value, generation = cache.generation.value, readGeneration = result.generation.value;
    moreController = new AbortController();
    const signal = AbortSignal.any([scope.signal, moreController.signal]);
    morePending.value = true;
    moreError.value = "";
    try {
      let snapshot;
      if (!accepted.value || Date.now() - accepted.value.readAt >= 3e4) snapshot = await readSnapshot(signal, pages.value + 1);
      else {
        const value = await repo.list({
          ...query(),
          before
        }, signal);
        if (signal.aborted || version !== moreVersion || key.value !== currentKey || cursor.value !== before || generation !== cache.generation.value) return;
        cache.accept(value.items, started, generation);
        snapshot = {
          ids: [.../* @__PURE__ */ new Set([...ids.value, ...value.items.map((item) => item.id)])],
          total: value.total,
          nextCursor: value.nextCursor,
          key: currentKey,
          generation,
          readAt: accepted.value.readAt,
          pages: pages.value + 1,
          personalized: false
        };
      }
      if (signal.aborted || version !== moreVersion || key.value !== currentKey || generation !== cache.generation.value) return;
      if (!result.publish(snapshot, readGeneration)) return;
      await nextTick();
      await lastAcceptance;
    } catch (cause) {
      if (version === moreVersion && !scope.signal.aborted) moreError.value = cause instanceof Error ? cause.message : t("interaction.guestbookSession.historyFailed");
    } finally {
      if (version === moreVersion) morePending.value = false;
    }
  }
  await result;
  scope.assertActive();
  if (result.data.value && (result.data.value.key !== key.value || result.data.value.generation !== cache.generation.value)) await refresh();
  await accept(result.data.value);
  return {
    items: computed(() => ids.value.map((id) => cache.entries.value[id]).filter((item) => !!item)),
    total,
    hasMore: computed(() => !!cursor.value),
    morePending,
    moreError,
    personalized: computed(() => !!accepted.value?.personalized),
    pending: computed(() => scheduled.value || result.pending.value),
    error: computed(() => requestedKey.value === key.value ? result.error.value : void 0),
    refresh,
    settled: async () => {
      await nextTick();
      await lastRefresh;
    },
    loadMore,
    retryMore: () => {
      moreError.value = "";
      return loadMore();
    }
  };
}
async function useGuestbookMetadata() {
  const repo = useGuestbookRepository();
  const entities = useGuestbookCache();
  const result = usePublicReadData("guestbook-metadata", async (_app, { signal }) => {
    const started = entities.clock.value, generation = entities.generation.value;
    const value = await repo.metadata(signal);
    if (signal.aborted || generation !== entities.generation.value) throw new DOMException("\u7559\u8A00\u7EDF\u8BA1\u5DF2\u5931\u6548", "AbortError");
    if (value.pinned) entities.accept([value.pinned], started, generation);
    return {
      stats: value.stats,
      members: value.members,
      rules: value.rules,
      pinnedId: value.pinned?.id ?? null,
      generation
    };
  }, {
    domain: "guestbook-metadata",
    kind: "metadata",
    lazy: true,
    cache: {
      project: (value) => value,
      restore: (value) => {
        const snapshot = value;
        if (snapshot.generation !== entities.generation.value) return void 0;
        const pinned = snapshot.pinnedId === null ? null : entities.entries.value[snapshot.pinnedId];
        if (snapshot.pinnedId !== null && (!pinned || pinned.moderationStatus !== "published")) return void 0;
        return snapshot;
      }
    }
  });
  await result;
  return {
    data: computed(() => {
      const value = result.data.value;
      return value ? {
        stats: value.stats,
        members: value.members,
        rules: value.rules,
        pinned: value.pinnedId === null ? null : entities.entries.value[value.pinnedId] ?? null
      } : null;
    }),
    pending: result.pending,
    error: result.error,
    refresh: result.refresh
  };
}
function useGuestbookScroll(options) {
  const feedRef = shallowRef(options.feed ?? null);
  const scrollbar = ref(null);
  const messagesWrap = ref(null);
  const topSentinel = ref(null);
  const bottomSentinel = ref(null);
  const atBottom = ref(true);
  const retryingMore = ref(false);
  function attachFeed(feed) {
    feedRef.value = feed;
    setupObserver();
  }
  let observer = null;
  let bottomResize = null;
  let followingLatest = false;
  let restoreLatest = false;
  let lastScrollTop = 0;
  let boundScroll = null;
  let initialized = false;
  let anchor = null;
  function root() {
    return resolveScrollRoot(scrollbar.value?.viewport ?? null);
  }
  function captureAnchor() {
    if (!options.mounted.value || !initialized || !messagesWrap.value) return;
    restoreLatest = options.isChatMode.value && followingLatest;
    if (restoreLatest) {
      anchor = null;
      return;
    }
    const current = root();
    const bounds = current?.getBoundingClientRect() ?? {
      top: 0,
      bottom: innerHeight
    };
    const item = [...messagesWrap.value.querySelectorAll("[data-guestbook-id]")].find((node) => {
      const box = node.getBoundingClientRect();
      return box.bottom > Math.max(bounds.top, 0) && box.top < bounds.bottom;
    });
    anchor = item ? {
      id: item.dataset.guestbookId,
      top: item.getBoundingClientRect().top,
      scroll: current?.scrollTop ?? scrollY,
      root: current
    } : null;
  }
  function restoreAnchor() {
    if (!options.mounted.value || options.pageScope.signal.aborted) return;
    if (restoreLatest && options.isChatMode.value) scrollLatest();
    else if (anchor) {
      const item = messagesWrap.value?.querySelector(`[data-guestbook-id="${anchor.id}"]`);
      const current = root();
      if (item) {
        const position = current?.scrollTop ?? scrollY;
        const userDelta = current === anchor.root ? position - anchor.scroll : 0;
        scrollToRoot(current, position + item.getBoundingClientRect().top - anchor.top + userDelta, false);
      }
      anchor = null;
    }
    restoreLatest = false;
    bindScroll();
    setupObserver();
  }
  function scrollLatest(smooth = false) {
    const current = root();
    followingLatest = true;
    scrollToRoot(current, current?.scrollHeight ?? (void 0).documentElement.scrollHeight, smooth);
  }
  function checkBottom() {
    const current = root();
    const position = current?.scrollTop ?? scrollY;
    atBottom.value = current ? current.scrollHeight - current.scrollTop - current.clientHeight < 80 : (void 0).documentElement.scrollHeight - scrollY - innerHeight < 80;
    if (atBottom.value) followingLatest = true;
    else if (position < lastScrollTop - 1) followingLatest = false;
    lastScrollTop = position;
  }
  function bindScroll() {
    boundScroll?.removeEventListener("scroll", checkBottom);
    bottomResize?.disconnect();
    boundScroll = root() ?? void 0;
    boundScroll.addEventListener("scroll", checkBottom, { passive: true });
    checkBottom();
    bottomResize = new ResizeObserver(() => {
      if (followingLatest && options.isChatMode.value && initialized && !options.pageScope.signal.aborted) scrollLatest();
    });
    const viewport = root();
    const list = messagesWrap.value?.querySelector(".message-list");
    if (viewport) bottomResize.observe(viewport);
    if (list) bottomResize.observe(list);
  }
  function setupObserver() {
    if (!options.mounted.value || !initialized || options.pageScope.signal.aborted) return;
    observer?.disconnect();
    const feed = feedRef.value;
    if (!feed) return;
    const sentinel = options.isChatMode.value ? topSentinel.value : bottomSentinel.value;
    if (!sentinel) return;
    observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting) && feed.hasMore.value && feed.personalized.value && !feed.pending.value && !feed.morePending.value && !feed.moreError.value) feed.loadMore();
    }, {
      root: root(),
      rootMargin: options.isChatMode.value ? "120px 0px 0px" : "0px 0px 120px"
    });
    observer.observe(sentinel);
  }
  function initialize() {
    if (!options.mounted.value || initialized) return;
    initialized = true;
    if (options.isChatMode.value) scrollLatest();
    bindScroll();
    setupObserver();
  }
  watch(() => feedRef.value?.moreError.value, async (error, previous) => {
  });
  async function retryHistory() {
    const feed = feedRef.value;
    if (!feed || retryingMore.value || feed.pending.value || feed.morePending.value || !feed.personalized.value) return;
    const trigger = (void 0).activeElement instanceof HTMLElement && (void 0).activeElement.closest(".guestbook-more") ? (void 0).activeElement : null;
    retryingMore.value = true;
    try {
      await feed.retryMore();
    } finally {
      const restoreFocus = trigger && (void 0).activeElement === trigger;
      captureAnchor();
      retryingMore.value = false;
      await nextTick();
      restoreAnchor();
      if (restoreFocus && !trigger.isConnected && !options.pageScope.signal.aborted) ((options.isChatMode.value ? topSentinel.value : bottomSentinel.value)?.querySelector("button:not(:disabled)") ?? messagesWrap.value)?.focus({ preventScroll: true });
    }
  }
  function resetFollowingLatest() {
    followingLatest = false;
  }
  return {
    scrollbar,
    messagesWrap,
    topSentinel,
    bottomSentinel,
    atBottom,
    retryingMore,
    root,
    captureAnchor,
    restoreAnchor,
    scrollLatest,
    retryHistory,
    initialize,
    setupObserver,
    resetFollowingLatest,
    attachFeed
  };
}
function useGuestbookJump(options) {
  const { t } = useI18n();
  const { info: toastInfo } = useToast();
  const jumpOrigin = ref(null);
  const locating = ref(false);
  let locatedTimer = null;
  function findMessage(id) {
    return options.messagesWrap.value?.querySelector(`[data-guestbook-id="${id}"]`) ?? null;
  }
  function revealMessage(node, instant = false) {
    options.onReveal?.();
    const reduced = instant || matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollIntoView({
      block: "center",
      behavior: reduced ? "auto" : "smooth"
    });
    node.classList.remove("message-bubble--located");
    node.offsetWidth;
    node.classList.add("message-bubble--located");
    if (locatedTimer) clearTimeout(locatedTimer);
    locatedTimer = setTimeout(() => node.classList.remove("message-bubble--located"), 1700);
  }
  function morePendingSettled() {
    if (!options.feed.morePending.value) return Promise.resolve();
    return new Promise((resolve) => {
      const stop = watch(options.feed.morePending, (busy) => {
        if (busy) return;
        stop();
        resolve();
      });
    });
  }
  async function jumpToMessage({ target, from }) {
    if (locating.value) return;
    let node = findMessage(target);
    const loadedHistory = !node;
    if (!node) {
      locating.value = true;
      try {
        for (let page = 0; !node && page < 20; page++) {
          await morePendingSettled();
          if (!options.feed.hasMore.value || !options.feed.personalized.value || options.feed.moreError.value) break;
          await options.feed.loadMore();
          await nextTick();
          if (options.pageScope.signal.aborted) return;
          node = findMessage(target);
        }
      } finally {
        locating.value = false;
      }
    }
    if (!node) {
      toastInfo(t(options.search.value || options.selectedDate.value ? "interaction.guestbook.jumpFiltered" : "interaction.guestbook.jumpHidden"));
      return;
    }
    jumpOrigin.value = from;
    if (loadedHistory) {
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      if (options.pageScope.signal.aborted) return;
    }
    revealMessage(node, loadedHistory);
  }
  function backToOrigin() {
    const node = jumpOrigin.value === null ? null : findMessage(jumpOrigin.value);
    jumpOrigin.value = null;
    if (node) revealMessage(node);
  }
  return {
    jumpOrigin,
    locating,
    jumpToMessage,
    backToOrigin,
    revealMessage,
    findMessage
  };
}
function useGuestbookRouteFilters() {
  const route = useRoute();
  const router = useRouter();
  const { t } = useI18n();
  const search = computed({
    get: () => String(route.query.q ?? ""),
    set: (value) => {
      router.replace({
        path: "/guestbook",
        query: {
          ...route.query,
          q: value || void 0
        }
      });
    }
  });
  const selectedDate = computed(() => typeof route.query.date === "string" ? route.query.date : null);
  const clearFilters = () => router.replace({ path: "/guestbook" });
  return {
    search,
    selectedDate,
    clearFilters,
    filterLabel: computed(() => [search.value && t("interaction.guestbook.filterKeyword", { keyword: search.value }), selectedDate.value && t("interaction.guestbook.filterDate", { date: selectedDate.value })].filter(Boolean).join(t("interaction.guestbook.filterSeparator")))
  };
}
function useGuestbookResponsive() {
  const { activeTheme, currentThemeId } = useLayoutTheme();
  const { chatLayoutEnabled, rightSidebarVisible } = useThemeSidebarVisibility();
  const mounted = ref(false);
  return {
    activeTheme,
    currentThemeId,
    mounted,
    infoOpen: ref(false),
    isChatMode: computed(() => mounted.value && chatLayoutEnabled.value),
    rightVisible: computed(() => mounted.value && rightSidebarVisible.value)
  };
}
var guestbook_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "guestbook",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const pageScope = usePageRequestScope();
    const { t } = useI18n();
    const { currentThemeId, mounted, infoOpen, isChatMode, rightVisible } = useGuestbookResponsive();
    const { search, selectedDate, clearFilters, filterLabel } = useGuestbookRouteFilters();
    let onSent = async () => {
    };
    const interactions = useGuestbookInteractions((record) => onSent(record));
    const scrollHelper = useGuestbookScroll({
      isChatMode,
      mounted,
      pageScope
    });
    const { scrollbar, messagesWrap, topSentinel, bottomSentinel, atBottom, retryingMore, scrollLatest, retryHistory, initialize, setupObserver, attachFeed } = scrollHelper;
    const [feed, overview] = ([__temp, __restore] = withAsyncContext(() => Promise.all([useGuestbookFeed({
      q: search,
      date: selectedDate}), useGuestbookMetadata()])), __temp = await __temp, __restore(), __temp);
    pageScope.assertActive();
    attachFeed(feed);
    const { jumpOrigin, locating, jumpToMessage, backToOrigin } = useGuestbookJump({
      messagesWrap,
      feed,
      search,
      selectedDate,
      pageScope,
      onReveal: scrollHelper.resetFollowingLatest
    });
    const focusInput = () => nextTick(() => (void 0).querySelector(".message-input__editor")?.focus());
    const reply = (message) => {
      interactions.setReply(message);
      focusInput();
    };
    const { settings: siteSettings } = useSiteSettings();
    const timeZone = useSiteTimeZone();
    const groups = computed(() => guestbookGroups(feed.items.value, isChatMode.value, siteSettings.value.avatar, timeZone.value));
    const { messageCountText, historyComplete, pinned } = useGuestbookStats(overview.data, feed.hasMore, computed(() => feed.items.value.length), feed.pending, feed.error);
    const composerProps = guestbookComposerProps(interactions, isChatMode);
    onSent = async (record) => {
      await Promise.all([feed.settled(), overview.refresh()]);
      await nextTick();
      if (pageScope.signal.aborted) return;
      if (feed.items.value.some((item) => item.id === record.id)) {
        if (isChatMode.value) scrollLatest();
        else messagesWrap.value?.querySelector(`[data-guestbook-id="${record.id}"]`)?.scrollIntoView({ block: "nearest" });
      }
    };
    watch([
      isChatMode,
      currentThemeId,
      rightVisible
    ], async () => {
      scrollHelper.captureAnchor();
      infoOpen.value = false;
      await nextTick();
      scrollHelper.restoreAnchor();
    });
    watch([
      () => feed.items.value.length,
      feed.hasMore,
      feed.personalized
    ], async () => {
      await nextTick();
      initialize();
      setupObserver();
    });
    usePageSeo({
      title: () => t("interaction.guestbook.title"),
      description: () => t("interaction.guestbook.seoDescription"),
      type: "website"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonPageFrame = PageFrame_default;
      const _component_GuestbookHeader = GuestbookHeader_default;
      const _component_GuestbookComposer = GuestbookComposer_default;
      const _component_GuestbookFeedFeedback = GuestbookFeedFeedback_default;
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_GuestbookPinnedMessage = PinnedMessage_default;
      const _component_GuestbookHistoryLoader = GuestbookHistoryLoader_default;
      const _component_GuestbookMessageSkeleton = MessageSkeleton_default;
      const _component_GuestbookEmptyState = EmptyState_default;
      const _component_GuestbookMessageList = MessageList_default;
      const _component_GuestbookNavPills = GuestbookNavPills_default;
      const _component_GuestbookOverlays = GuestbookOverlays_default;
      _push(ssrRenderComponent(_component_CommonPageFrame, mergeProps({
        class: "main-inner guestbook-page",
        "header-key": "guestbook"
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_GuestbookHeader, {
            search: unref(search),
            "onUpdate:search": ($event) => isRef(search) ? search.value = $event : null,
            "info-open": unref(infoOpen),
            "onUpdate:infoOpen": ($event) => isRef(infoOpen) ? infoOpen.value = $event : null,
            "selected-date": unref(selectedDate),
            "message-count-text": unref(messageCountText),
            metadata: unref(overview).data.value,
            "metadata-pending": unref(overview).pending.value,
            "metadata-error": unref(overview).error.value,
            "right-visible": unref(rightVisible),
            onClearFilters: unref(clearFilters),
            onRetryMetadata: ($event) => unref(overview).refresh()
          }, null, _parent2, _scopeId));
          else return [createVNode(_component_GuestbookHeader, {
            search: unref(search),
            "onUpdate:search": ($event) => isRef(search) ? search.value = $event : null,
            "info-open": unref(infoOpen),
            "onUpdate:infoOpen": ($event) => isRef(infoOpen) ? infoOpen.value = $event : null,
            "selected-date": unref(selectedDate),
            "message-count-text": unref(messageCountText),
            metadata: unref(overview).data.value,
            "metadata-pending": unref(overview).pending.value,
            "metadata-error": unref(overview).error.value,
            "right-visible": unref(rightVisible),
            onClearFilters: unref(clearFilters),
            onRetryMetadata: ($event) => unref(overview).refresh()
          }, null, 8, [
            "search",
            "onUpdate:search",
            "info-open",
            "onUpdate:infoOpen",
            "selected-date",
            "message-count-text",
            "metadata",
            "metadata-pending",
            "metadata-error",
            "right-visible",
            "onClearFilters",
            "onRetryMetadata"
          ])];
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="guestbook-center"${ssrRenderAttr("data-display-mode", unref(isChatMode) ? "chat" : "forum")} data-v-f17a962d${_scopeId}>`);
            if (!unref(isChatMode)) _push2(ssrRenderComponent(_component_GuestbookComposer, {
              "composer-props": unref(composerProps),
              interactions: unref(interactions)
            }, null, _parent2, _scopeId));
            else _push2(`<!---->`);
            _push2(`<div class="${ssrRenderClass([{ "guestbook-center__messages-wrap--reply-pad": !unref(isChatMode) && unref(interactions).state.reply }, "guestbook-center__messages-wrap"])}" tabindex="-1" data-v-f17a962d${_scopeId}>`);
            _push2(ssrRenderComponent(_component_GuestbookFeedFeedback, {
              pending: unref(feed).pending.value,
              error: unref(feed).error.value?.message,
              "has-items": unref(feed).items.value.length > 0,
              onRetry: ($event) => unref(feed).refresh()
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_CommonCustomScrollbar, {
              ref_key: "scrollbar",
              ref: scrollbar,
              class: "guestbook-center__messages",
              "viewport-class": "guestbook-viewport",
              "show-back-to-top": false,
              primary: "",
              "primary-direction": unref(isChatMode) ? "down" : "up"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  if (unref(pinned)) {
                    _push3(`<div class="${ssrRenderClass([{ "guestbook-pinned--sticky": unref(isChatMode) }, "guestbook-pinned"])}" data-v-f17a962d${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_GuestbookPinnedMessage, {
                      key: unref(pinned).id,
                      message: unref(pinned)
                    }, null, _parent3, _scopeId2));
                    _push3(`</div>`);
                  } else _push3(`<!---->`);
                  if (unref(isChatMode) && unref(historyComplete)) _push3(`<p class="guestbook-end guestbook-end--top" data-v-f17a962d${_scopeId2}>${ssrInterpolate(unref(filterLabel) ? unref(t)("interaction.guestbook.endMatchedTop") : unref(t)("interaction.guestbook.endEarliest"))}</p>`);
                  else _push3(`<!---->`);
                  if (unref(isChatMode) && (unref(feed).hasMore.value || unref(retryingMore))) {
                    _push3(`<div class="guestbook-more" data-v-f17a962d${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_GuestbookHistoryLoader, {
                      "is-chat-mode": true,
                      error: unref(feed).moreError.value,
                      retrying: unref(retryingMore),
                      pending: unref(feed).pending.value,
                      "more-pending": unref(feed).morePending.value,
                      personalized: unref(feed).personalized.value,
                      onRetry: ($event) => unref(retryHistory)(),
                      onLoadMore: ($event) => unref(feed).loadMore()
                    }, null, _parent3, _scopeId2));
                    _push3(`</div>`);
                  } else _push3(`<!---->`);
                  if (unref(feed).pending.value && !unref(feed).items.value.length) _push3(ssrRenderComponent(_component_GuestbookMessageSkeleton, null, null, _parent3, _scopeId2));
                  else if (!unref(feed).pending.value && !unref(feed).error.value && !unref(feed).items.value.length) _push3(ssrRenderComponent(_component_GuestbookEmptyState, {
                    filter: unref(filterLabel),
                    onCompose: focusInput,
                    onClear: unref(clearFilters)
                  }, null, _parent3, _scopeId2));
                  else _push3(`<!---->`);
                  _push3(ssrRenderComponent(_component_GuestbookMessageList, {
                    groups: unref(groups),
                    interactive: unref(feed).personalized.value && !unref(feed).pending.value,
                    reacting: unref(interactions).reacting.value,
                    "reaction-errors": unref(interactions).reactionErrors.value,
                    highlight: unref(search),
                    onReply: reply,
                    onReact: unref(interactions).react,
                    onJump: unref(jumpToMessage)
                  }, null, _parent3, _scopeId2));
                  if (!unref(isChatMode) && (unref(feed).hasMore.value || unref(retryingMore))) {
                    _push3(`<div class="guestbook-more" data-v-f17a962d${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_GuestbookHistoryLoader, {
                      "is-chat-mode": false,
                      error: unref(feed).moreError.value,
                      retrying: unref(retryingMore),
                      pending: unref(feed).pending.value,
                      "more-pending": unref(feed).morePending.value,
                      personalized: unref(feed).personalized.value,
                      onRetry: ($event) => unref(retryHistory)(),
                      onLoadMore: ($event) => unref(feed).loadMore()
                    }, null, _parent3, _scopeId2));
                    _push3(`</div>`);
                  } else _push3(`<!---->`);
                  if (!unref(isChatMode) && unref(historyComplete)) _push3(`<p class="guestbook-end" data-v-f17a962d${_scopeId2}>${ssrInterpolate(unref(t)("interaction.guestbook.endAll"))}</p>`);
                  else _push3(`<!---->`);
                } else return [
                  unref(pinned) ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: ["guestbook-pinned", { "guestbook-pinned--sticky": unref(isChatMode) }]
                  }, [(openBlock(), createBlock(_component_GuestbookPinnedMessage, {
                    key: unref(pinned).id,
                    message: unref(pinned)
                  }, null, 8, ["message"]))], 2)) : createCommentVNode("", true),
                  unref(isChatMode) && unref(historyComplete) ? (openBlock(), createBlock("p", {
                    key: 1,
                    class: "guestbook-end guestbook-end--top"
                  }, toDisplayString(unref(filterLabel) ? unref(t)("interaction.guestbook.endMatchedTop") : unref(t)("interaction.guestbook.endEarliest")), 1)) : createCommentVNode("", true),
                  unref(isChatMode) && (unref(feed).hasMore.value || unref(retryingMore)) ? (openBlock(), createBlock("div", {
                    key: 2,
                    ref_key: "topSentinel",
                    ref: topSentinel,
                    class: "guestbook-more"
                  }, [createVNode(_component_GuestbookHistoryLoader, {
                    "is-chat-mode": true,
                    error: unref(feed).moreError.value,
                    retrying: unref(retryingMore),
                    pending: unref(feed).pending.value,
                    "more-pending": unref(feed).morePending.value,
                    personalized: unref(feed).personalized.value,
                    onRetry: ($event) => unref(retryHistory)(),
                    onLoadMore: ($event) => unref(feed).loadMore()
                  }, null, 8, [
                    "error",
                    "retrying",
                    "pending",
                    "more-pending",
                    "personalized",
                    "onRetry",
                    "onLoadMore"
                  ])], 512)) : createCommentVNode("", true),
                  unref(feed).pending.value && !unref(feed).items.value.length ? (openBlock(), createBlock(_component_GuestbookMessageSkeleton, { key: 3 })) : !unref(feed).pending.value && !unref(feed).error.value && !unref(feed).items.value.length ? (openBlock(), createBlock(_component_GuestbookEmptyState, {
                    key: 4,
                    filter: unref(filterLabel),
                    onCompose: focusInput,
                    onClear: unref(clearFilters)
                  }, null, 8, ["filter", "onClear"])) : createCommentVNode("", true),
                  createVNode(_component_GuestbookMessageList, {
                    groups: unref(groups),
                    interactive: unref(feed).personalized.value && !unref(feed).pending.value,
                    reacting: unref(interactions).reacting.value,
                    "reaction-errors": unref(interactions).reactionErrors.value,
                    highlight: unref(search),
                    onReply: reply,
                    onReact: unref(interactions).react,
                    onJump: unref(jumpToMessage)
                  }, null, 8, [
                    "groups",
                    "interactive",
                    "reacting",
                    "reaction-errors",
                    "highlight",
                    "onReact",
                    "onJump"
                  ]),
                  !unref(isChatMode) && (unref(feed).hasMore.value || unref(retryingMore)) ? (openBlock(), createBlock("div", {
                    key: 5,
                    ref_key: "bottomSentinel",
                    ref: bottomSentinel,
                    class: "guestbook-more"
                  }, [createVNode(_component_GuestbookHistoryLoader, {
                    "is-chat-mode": false,
                    error: unref(feed).moreError.value,
                    retrying: unref(retryingMore),
                    pending: unref(feed).pending.value,
                    "more-pending": unref(feed).morePending.value,
                    personalized: unref(feed).personalized.value,
                    onRetry: ($event) => unref(retryHistory)(),
                    onLoadMore: ($event) => unref(feed).loadMore()
                  }, null, 8, [
                    "error",
                    "retrying",
                    "pending",
                    "more-pending",
                    "personalized",
                    "onRetry",
                    "onLoadMore"
                  ])], 512)) : createCommentVNode("", true),
                  !unref(isChatMode) && unref(historyComplete) ? (openBlock(), createBlock("p", {
                    key: 6,
                    class: "guestbook-end"
                  }, toDisplayString(unref(t)("interaction.guestbook.endAll")), 1)) : createCommentVNode("", true)
                ];
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_GuestbookNavPills, {
              locating: unref(locating),
              "jump-origin": unref(jumpOrigin),
              "is-chat-mode": unref(isChatMode),
              "at-bottom": unref(atBottom),
              onBackToOrigin: unref(backToOrigin),
              onScrollLatest: ($event) => unref(scrollLatest)(true)
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
            if (unref(isChatMode)) _push2(ssrRenderComponent(_component_GuestbookComposer, {
              "composer-props": unref(composerProps),
              interactions: unref(interactions)
            }, null, _parent2, _scopeId));
            else _push2(`<!---->`);
            _push2(`</div>`);
          } else return [createVNode("div", {
            class: "guestbook-center",
            "data-display-mode": unref(isChatMode) ? "chat" : "forum"
          }, [
            !unref(isChatMode) ? (openBlock(), createBlock(_component_GuestbookComposer, {
              key: 0,
              "composer-props": unref(composerProps),
              interactions: unref(interactions)
            }, null, 8, ["composer-props", "interactions"])) : createCommentVNode("", true),
            createVNode("div", {
              ref_key: "messagesWrap",
              ref: messagesWrap,
              class: ["guestbook-center__messages-wrap", { "guestbook-center__messages-wrap--reply-pad": !unref(isChatMode) && unref(interactions).state.reply }],
              tabindex: "-1"
            }, [
              createVNode(_component_GuestbookFeedFeedback, {
                pending: unref(feed).pending.value,
                error: unref(feed).error.value?.message,
                "has-items": unref(feed).items.value.length > 0,
                onRetry: ($event) => unref(feed).refresh()
              }, null, 8, [
                "pending",
                "error",
                "has-items",
                "onRetry"
              ]),
              createVNode(_component_CommonCustomScrollbar, {
                ref_key: "scrollbar",
                ref: scrollbar,
                class: "guestbook-center__messages",
                "viewport-class": "guestbook-viewport",
                "show-back-to-top": false,
                primary: "",
                "primary-direction": unref(isChatMode) ? "down" : "up"
              }, {
                default: withCtx(() => [
                  unref(pinned) ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: ["guestbook-pinned", { "guestbook-pinned--sticky": unref(isChatMode) }]
                  }, [(openBlock(), createBlock(_component_GuestbookPinnedMessage, {
                    key: unref(pinned).id,
                    message: unref(pinned)
                  }, null, 8, ["message"]))], 2)) : createCommentVNode("", true),
                  unref(isChatMode) && unref(historyComplete) ? (openBlock(), createBlock("p", {
                    key: 1,
                    class: "guestbook-end guestbook-end--top"
                  }, toDisplayString(unref(filterLabel) ? unref(t)("interaction.guestbook.endMatchedTop") : unref(t)("interaction.guestbook.endEarliest")), 1)) : createCommentVNode("", true),
                  unref(isChatMode) && (unref(feed).hasMore.value || unref(retryingMore)) ? (openBlock(), createBlock("div", {
                    key: 2,
                    ref_key: "topSentinel",
                    ref: topSentinel,
                    class: "guestbook-more"
                  }, [createVNode(_component_GuestbookHistoryLoader, {
                    "is-chat-mode": true,
                    error: unref(feed).moreError.value,
                    retrying: unref(retryingMore),
                    pending: unref(feed).pending.value,
                    "more-pending": unref(feed).morePending.value,
                    personalized: unref(feed).personalized.value,
                    onRetry: ($event) => unref(retryHistory)(),
                    onLoadMore: ($event) => unref(feed).loadMore()
                  }, null, 8, [
                    "error",
                    "retrying",
                    "pending",
                    "more-pending",
                    "personalized",
                    "onRetry",
                    "onLoadMore"
                  ])], 512)) : createCommentVNode("", true),
                  unref(feed).pending.value && !unref(feed).items.value.length ? (openBlock(), createBlock(_component_GuestbookMessageSkeleton, { key: 3 })) : !unref(feed).pending.value && !unref(feed).error.value && !unref(feed).items.value.length ? (openBlock(), createBlock(_component_GuestbookEmptyState, {
                    key: 4,
                    filter: unref(filterLabel),
                    onCompose: focusInput,
                    onClear: unref(clearFilters)
                  }, null, 8, ["filter", "onClear"])) : createCommentVNode("", true),
                  createVNode(_component_GuestbookMessageList, {
                    groups: unref(groups),
                    interactive: unref(feed).personalized.value && !unref(feed).pending.value,
                    reacting: unref(interactions).reacting.value,
                    "reaction-errors": unref(interactions).reactionErrors.value,
                    highlight: unref(search),
                    onReply: reply,
                    onReact: unref(interactions).react,
                    onJump: unref(jumpToMessage)
                  }, null, 8, [
                    "groups",
                    "interactive",
                    "reacting",
                    "reaction-errors",
                    "highlight",
                    "onReact",
                    "onJump"
                  ]),
                  !unref(isChatMode) && (unref(feed).hasMore.value || unref(retryingMore)) ? (openBlock(), createBlock("div", {
                    key: 5,
                    ref_key: "bottomSentinel",
                    ref: bottomSentinel,
                    class: "guestbook-more"
                  }, [createVNode(_component_GuestbookHistoryLoader, {
                    "is-chat-mode": false,
                    error: unref(feed).moreError.value,
                    retrying: unref(retryingMore),
                    pending: unref(feed).pending.value,
                    "more-pending": unref(feed).morePending.value,
                    personalized: unref(feed).personalized.value,
                    onRetry: ($event) => unref(retryHistory)(),
                    onLoadMore: ($event) => unref(feed).loadMore()
                  }, null, 8, [
                    "error",
                    "retrying",
                    "pending",
                    "more-pending",
                    "personalized",
                    "onRetry",
                    "onLoadMore"
                  ])], 512)) : createCommentVNode("", true),
                  !unref(isChatMode) && unref(historyComplete) ? (openBlock(), createBlock("p", {
                    key: 6,
                    class: "guestbook-end"
                  }, toDisplayString(unref(t)("interaction.guestbook.endAll")), 1)) : createCommentVNode("", true)
                ]),
                _: 1
              }, 8, ["primary-direction"]),
              createVNode(_component_GuestbookNavPills, {
                locating: unref(locating),
                "jump-origin": unref(jumpOrigin),
                "is-chat-mode": unref(isChatMode),
                "at-bottom": unref(atBottom),
                onBackToOrigin: unref(backToOrigin),
                onScrollLatest: ($event) => unref(scrollLatest)(true)
              }, null, 8, [
                "locating",
                "jump-origin",
                "is-chat-mode",
                "at-bottom",
                "onBackToOrigin",
                "onScrollLatest"
              ])
            ], 2),
            unref(isChatMode) ? (openBlock(), createBlock(_component_GuestbookComposer, {
              key: 1,
              "composer-props": unref(composerProps),
              interactions: unref(interactions)
            }, null, 8, ["composer-props", "interactions"])) : createCommentVNode("", true)
          ], 8, ["data-display-mode"])];
        }),
        overlays: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_GuestbookOverlays, {
            "identity-visible": unref(interactions).identityVisible.value,
            metadata: unref(overview).data.value,
            "metadata-pending": unref(overview).pending.value,
            "metadata-error": unref(overview).error.value?.message,
            onConfirmIdentity: unref(interactions).confirmIdentity,
            onCancelIdentity: ($event) => unref(interactions).identityVisible.value = false,
            onLogin: unref(interactions).openLogin,
            onRetryMetadata: ($event) => unref(overview).refresh()
          }, null, _parent2, _scopeId));
          else return [createVNode(_component_GuestbookOverlays, {
            "identity-visible": unref(interactions).identityVisible.value,
            metadata: unref(overview).data.value,
            "metadata-pending": unref(overview).pending.value,
            "metadata-error": unref(overview).error.value?.message,
            onConfirmIdentity: unref(interactions).confirmIdentity,
            onCancelIdentity: ($event) => unref(interactions).identityVisible.value = false,
            onLogin: unref(interactions).openLogin,
            onRetryMetadata: ($event) => unref(overview).refresh()
          }, null, 8, [
            "identity-visible",
            "metadata",
            "metadata-pending",
            "metadata-error",
            "onConfirmIdentity",
            "onCancelIdentity",
            "onLogin",
            "onRetryMetadata"
          ])];
        }),
        _: 1
      }, _parent));
    };
  }
});
var _sfc_setup = guestbook_vue_vue_type_script_setup_true_lang_default.setup;
guestbook_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/guestbook.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var guestbook_default = /* @__PURE__ */ _plugin_vue_export_helper_default(guestbook_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-f17a962d"]]);

export { guestbook_default as default };
//# sourceMappingURL=guestbook-hYhRMIwD.mjs.map
