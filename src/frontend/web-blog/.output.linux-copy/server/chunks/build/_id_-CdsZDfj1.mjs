import { _ as _plugin_vue_export_helper_default, k as useRoute, G as useLayoutTheme, h as useRuntimeConfig, J as useStaticSite, a9 as articlePath, q as navigateTo, K as useSiteUrl, a0 as useSiteSettings, z as ContentImage_default, C as ClientOnly, d as useNuxtApp, aa as getCommentSession, ab as mockComments, A as useSiteTimeZone, ac as hasStoredVisitorId, a7 as useAsyncData, ad as fetchComments, ae as rememberCommentSession, af as mockPosts, ag as createError, ah as mockArticleDetail, ai as mockTocItems, aj as fetchArticleDetail, ak as fetchRelatedPosts, al as fetchPostNavigation, u as useI18n, am as useShareCard, w as usePageSeo, a as useSeoMeta, a5 as useHead, an as absoluteUrl, ao as useJsonLd, f as useState, B as siteDayKey, ap as toggleCommentLike, aq as createComment, n as invalidatePublicReads, r as refreshNuxtData, ar as recordPostView, as as fetchPostInteraction, at as togglePostLike, x as components_default, T as Tooltip_default, N as NuxtLink, s as ssrRenderList$1, c as useRouter, j as useToast, X as formatNumber, e as currentTranslate, au as useLivePresenceState } from '../virtual/entry.mjs';
import { r as resolveScrollRoot, a as articleScrollOffset } from './scrollRoot-CUX1I2dM.mjs';
import { S as StickyHeader_default, M as Markdown_default, a as articleTocItems, f as formatReadTime } from './Markdown-DLG0gmKg.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { u as useLoginDrawer } from './useLoginDrawer-D_vXOOgP.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { l as localizeAbout, p as publicAbout } from './settings-BdavWLD5.mjs';
import { a as apiErrorMessage } from './apiError-ow5lDKtu.mjs';
import { u as useGuestIdentity } from './useGuestIdentity-6neTds_8.mjs';
import { d as displayAvatar } from './visitorAvatar-D8UW6Iy5.mjs';
import { T as ThemeSidebarPortal_default, R as RightSidebar_default } from './RightSidebar-B-N1roQF.mjs';
import { u as usePageRequestScope } from './usePageRequestScope-CR0pXGSn.mjs';
import { R as RelatedContent_default } from './RelatedContent-DYYtQZ8_.mjs';
import { u as useVisitorSubmissionForm, S as SubmissionTrap_default } from './useVisitorSubmissionForm-0APDH4Rq.mjs';
import { G as GuestIdentityModal_default } from './GuestIdentityModal-CW5hBZuq.mjs';
import { u as useThemeSidebarVisibility } from './useThemeSidebarVisibility-Dn8dBIuj.mjs';
import { defineComponent, computed, ref, withAsyncContext, mergeProps, unref, withCtx, isRef, createVNode, openBlock, createBlock, createCommentVNode, toDisplayString, defineAsyncComponent, nextTick, useId, createTextVNode, useModel, watch, mergeModels, resolveComponent, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderTeleport, ssrRenderComponent, ssrInterpolate, ssrRenderStyle, ssrRenderAttr, ssrRenderClass, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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
import './markdownLinks-CCfCTadL.mjs';
import './MarkdownImages-Kj2hnV4c.mjs';
import '@vueuse/core';
import './useScrollProgress-DUwQDofy.mjs';
import './types-CCCK7fzJ.mjs';
import './useModalFocus-C_X7mrXZ.mjs';

var ReadingProgress_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ReadingProgress",
  __ssrInlineRender: true,
  props: { progress: {} },
  setup(__props) {
    const props = __props;
    const clamped = computed(() => Math.min(100, Math.max(0, props.progress)));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "reading-progress",
        "aria-hidden": "true"
      }, _attrs))} data-v-f3ade4be><div class="reading-progress__bar" style="${ssrRenderStyle({ transform: `scaleX(${clamped.value / 100})` })}" data-v-f3ade4be></div></div>`);
    };
  }
});
var _sfc_setup$11 = ReadingProgress_vue_vue_type_script_setup_true_lang_default.setup;
ReadingProgress_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/ReadingProgress.vue");
  return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
var ReadingProgress_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ReadingProgress_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-f3ade4be"]]), { __name: "CommonReadingProgress" });
var ReadingResume_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ReadingResume",
  __ssrInlineRender: true,
  props: {
    progress: {},
    readTime: {}
  },
  emits: ["resume"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const statusId = useId();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonTooltip = Tooltip_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "reading-resume" }, _attrs))} data-v-e569b8fc><p${ssrRenderAttr("id", unref(statusId))} class="reading-resume__status" role="status" data-v-e569b8fc><span data-v-e569b8fc>${ssrInterpolate(_ctx.$t("article.readingResume.progress", { percent: Math.round(__props.progress) }))}</span><span class="reading-resume__time" data-v-e569b8fc>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:clock",
        size: "14",
        "aria-hidden": "true"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("article.readingResume.estimate", { time: ("formatReadTime" in _ctx ? _ctx.formatReadTime : unref(formatReadTime))(__props.readTime, _ctx.$t) }))}</span></p>`);
      _push(ssrRenderComponent(_component_CommonTooltip, {
        content: _ctx.$t("article.readingResume.tooltip"),
        placement: "bottom"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="reading-resume__button"${ssrRenderAttr("aria-describedby", unref(statusId))} data-v-e569b8fc${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:book-open",
              size: "16",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(_ctx.$t("article.readingResume.action"))}</button>`);
          } else return [createVNode("button", {
            type: "button",
            class: "reading-resume__button",
            "aria-describedby": unref(statusId),
            onClick: ($event) => emit("resume")
          }, [createVNode(_component_Icon, {
            name: "lucide:book-open",
            size: "16",
            "aria-hidden": "true"
          }), createTextVNode(" " + toDisplayString(_ctx.$t("article.readingResume.action")), 1)], 8, ["aria-describedby", "onClick"])];
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
var _sfc_setup$10 = ReadingResume_vue_vue_type_script_setup_true_lang_default.setup;
ReadingResume_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/article/ReadingResume.vue");
  return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
var ReadingResume_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ReadingResume_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e569b8fc"]]), { __name: "ArticleReadingResume" });
var normalize = (path) => path.split(/[?#]/, 1)[0].replace(/\/+$/, "") || "/";
function readersOnPage(live, currentPath) {
  if (!live || typeof live.readers !== "number" || !live.path) return null;
  if (normalize(live.path) !== normalize(currentPath)) return null;
  return live.readers >= 2 ? live.readers : null;
}
var ArticleReaders_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ArticleReaders",
  __ssrInlineRender: true,
  setup(__props) {
    const live = useLivePresenceState();
    const route = useRoute();
    const readers = computed(() => readersOnPage(live.value, route.path));
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(readers) !== null) _push(`<span${ssrRenderAttrs(mergeProps({
        class: "article-readers",
        title: _ctx.$t("article.detail.readersLabel")
      }, _attrs))} data-v-33406275><span class="article-readers__dot" aria-hidden="true" data-v-33406275></span> ${ssrInterpolate(_ctx.$t("article.detail.readers", { count: unref(formatNumber)(unref(readers)) }))}</span>`);
      else _push(`<!---->`);
    };
  }
});
var _sfc_setup$9 = ArticleReaders_vue_vue_type_script_setup_true_lang_default.setup;
ArticleReaders_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/article/ArticleReaders.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var ArticleReaders_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ArticleReaders_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-33406275"]]), { __name: "ArticleReaders" });
var ArticleStatsBar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ArticleStatsBar",
  __ssrInlineRender: true,
  props: {
    views: {},
    likes: {},
    liked: { type: Boolean },
    interactionPending: { type: Boolean },
    interactionLoaded: { type: Boolean },
    favorited: { type: Boolean },
    totalComments: {},
    articleTitle: {},
    canonicalUrl: {},
    interactive: {
      type: Boolean,
      default: true
    }
  },
  emits: ["toggleLike", "toggleFavorite"],
  setup(__props, { emit: __emit }) {
    function formatCount(n) {
      return formatNumber(n);
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_ArticleReaders = ArticleReaders_default;
      const _component_ClientOnly = ClientOnly;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "article-page__stats" }, _attrs))} data-v-44078e22>`);
      if (__props.interactive) {
        _push(`<span class="article-page__stat" data-v-44078e22>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:eye",
          size: "14"
        }, null, _parent));
        _push(` ${ssrInterpolate(formatCount(__props.views))}</span>`);
      } else _push(`<!---->`);
      if (__props.interactive) _push(ssrRenderComponent(_component_ArticleReaders, { class: "article-page__stat" }, null, _parent));
      else _push(`<!---->`);
      if (__props.interactive) {
        _push(`<button type="button" class="${ssrRenderClass([{ "is-liked": __props.liked }, "article-page__stat article-page__stat--btn"])}"${ssrIncludeBooleanAttr(__props.interactionPending || !__props.interactionLoaded) ? " disabled" : ""}${ssrRenderAttr("aria-pressed", __props.liked)}${ssrRenderAttr("aria-label", _ctx.$t("article.detail.likeLabel", { count: __props.likes }, __props.likes))} data-v-44078e22>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:heart",
          size: "14"
        }, null, _parent));
        _push(` ${ssrInterpolate(__props.likes)}</button>`);
      } else _push(`<!---->`);
      _push(`<button type="button" class="${ssrRenderClass([{ "is-favorited": __props.favorited }, "article-page__stat article-page__stat--btn"])}"${ssrRenderAttr("aria-pressed", __props.favorited)} data-v-44078e22>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: __props.favorited ? "lucide:bookmark-check" : "lucide:bookmark",
        size: "14"
      }, null, _parent));
      _push(` ${ssrInterpolate(__props.favorited ? _ctx.$t("article.detail.favorited") : _ctx.$t("article.detail.favorite"))}</button>`);
      if (__props.interactive) {
        _push(`<span class="article-page__stat" data-v-44078e22>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:message-circle",
          size: "14"
        }, null, _parent));
        _push(` ${ssrInterpolate(__props.totalComments)}</span>`);
      } else _push(`<!---->`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</div>`);
    };
  }
});
var _sfc_setup$8 = ArticleStatsBar_vue_vue_type_script_setup_true_lang_default.setup;
ArticleStatsBar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/article/ArticleStatsBar.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var ArticleStatsBar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ArticleStatsBar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-44078e22"]]), { __name: "ArticleStatsBar" });
var ArticleNav_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ArticleNav",
  __ssrInlineRender: true,
  props: {
    prev: {},
    next: {},
    folder: {},
    error: { type: Boolean },
    pending: { type: Boolean }
  },
  emits: ["retry"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      _push(`<nav${ssrRenderAttrs(mergeProps({
        class: "article-nav",
        "aria-label": __props.folder ? _ctx.$t("article.nav.folderLabel", { folder: __props.folder }) : _ctx.$t("article.nav.label")
      }, _attrs))} data-v-820245d0>`);
      if (__props.folder) _push(`<p class="article-nav__folder" data-v-820245d0>${ssrInterpolate(_ctx.$t("article.nav.sameFolder", { folder: __props.folder }))}</p>`);
      else _push(`<!---->`);
      if (__props.error) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        class: "article-nav__error",
        title: _ctx.$t("article.nav.errorTitle"),
        description: _ctx.$t("article.nav.errorDescription"),
        pending: __props.pending,
        compact: "",
        onRetry: ($event) => _ctx.$emit("retry")
      }, null, _parent));
      else _push(`<!---->`);
      if (__props.prev) _push(ssrRenderComponent(_component_NuxtLink, {
        to: ("articlePath" in _ctx ? _ctx.articlePath : unref(articlePath))(__props.prev),
        class: "article-nav__card article-nav__card--prev"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:chevron-left",
              size: "20",
              class: "article-nav__icon",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<div class="article-nav__text" data-v-820245d0${_scopeId}><p class="article-nav__label" data-v-820245d0${_scopeId}>${ssrInterpolate(_ctx.$t("article.nav.previous"))}</p><p class="article-nav__title" data-v-820245d0${_scopeId}>${ssrInterpolate(__props.prev.title)}</p></div>`);
          } else return [createVNode(_component_Icon, {
            name: "lucide:chevron-left",
            size: "20",
            class: "article-nav__icon",
            "aria-hidden": "true"
          }), createVNode("div", { class: "article-nav__text" }, [createVNode("p", { class: "article-nav__label" }, toDisplayString(_ctx.$t("article.nav.previous")), 1), createVNode("p", { class: "article-nav__title" }, toDisplayString(__props.prev.title), 1)])];
        }),
        _: 1
      }, _parent));
      else _push(`<!---->`);
      if (__props.next) _push(ssrRenderComponent(_component_NuxtLink, {
        to: ("articlePath" in _ctx ? _ctx.articlePath : unref(articlePath))(__props.next),
        class: "article-nav__card article-nav__card--next"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="article-nav__text" data-v-820245d0${_scopeId}><p class="article-nav__label" data-v-820245d0${_scopeId}>${ssrInterpolate(_ctx.$t("article.nav.next"))}</p><p class="article-nav__title" data-v-820245d0${_scopeId}>${ssrInterpolate(__props.next.title)}</p></div>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:chevron-right",
              size: "20",
              class: "article-nav__icon",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
          } else return [createVNode("div", { class: "article-nav__text" }, [createVNode("p", { class: "article-nav__label" }, toDisplayString(_ctx.$t("article.nav.next")), 1), createVNode("p", { class: "article-nav__title" }, toDisplayString(__props.next.title), 1)]), createVNode(_component_Icon, {
            name: "lucide:chevron-right",
            size: "20",
            class: "article-nav__icon",
            "aria-hidden": "true"
          })];
        }),
        _: 1
      }, _parent));
      else _push(`<!---->`);
      _push(`</nav>`);
    };
  }
});
var _sfc_setup$7 = ArticleNav_vue_vue_type_script_setup_true_lang_default.setup;
ArticleNav_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/article/ArticleNav.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var ArticleNav_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ArticleNav_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-820245d0"]]), { __name: "ArticleNav" });
var CommentBubble_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "CommentBubble",
  __ssrInlineRender: true,
  props: {
    comment: {},
    small: { type: Boolean },
    depth: { default: 0 },
    busy: { type: Boolean },
    pendingLikes: { default: () => [] }
  },
  emits: ["reply", "like"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommentBubble = resolveComponent("CommentBubble", true);
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "comment-bubble",
        "data-comment-id": __props.comment.id
      }, _attrs))} data-v-9a76fa92><img${ssrRenderAttr("src", unref(displayAvatar)(__props.comment.avatar, __props.comment.author, __props.comment.isOwner))}${ssrRenderAttr("alt", __props.comment.author)} class="${ssrRenderClass([{ "comment-bubble__avatar--sm": __props.small }, "comment-bubble__avatar"])}" loading="lazy"${ssrRenderAttr("width", __props.small ? 32 : 36)}${ssrRenderAttr("height", __props.small ? 32 : 36)} data-v-9a76fa92><div class="comment-bubble__body" data-v-9a76fa92><div class="comment-bubble__meta" data-v-9a76fa92><span class="comment-bubble__author" data-v-9a76fa92>${ssrInterpolate(__props.comment.author)}</span>`);
      if (__props.comment.isOwner) _push(`<span class="comment-bubble__badge" data-v-9a76fa92>${ssrInterpolate(_ctx.$t("article.comment.ownerBadge"))}</span>`);
      else _push(`<!---->`);
      _push(`<span class="comment-bubble__time" data-v-9a76fa92>${ssrInterpolate(__props.comment.time)}</span></div><p class="comment-bubble__content" data-v-9a76fa92>${ssrInterpolate(__props.comment.content)}</p><div class="comment-bubble__toolbar" data-v-9a76fa92><button type="button" class="comment-bubble__tool"${ssrRenderAttr("aria-pressed", !!__props.comment.liked)}${ssrRenderAttr("aria-label", __props.comment.liked ? _ctx.$t("article.comment.unlikeLabel", { author: __props.comment.author }) : _ctx.$t("article.comment.likeLabel", { author: __props.comment.author }))}${ssrIncludeBooleanAttr(__props.busy) ? " disabled" : ""}${ssrRenderAttr("aria-busy", __props.pendingLikes.includes(__props.comment.id))} data-v-9a76fa92>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:thumbs-up",
        size: "14"
      }, null, _parent));
      _push(` ${ssrInterpolate(__props.pendingLikes.includes(__props.comment.id) ? _ctx.$t("article.comment.processing") : __props.comment.likes)}</button>`);
      if (__props.depth < 2) {
        _push(`<button type="button" class="comment-bubble__tool"${ssrRenderAttr("aria-label", _ctx.$t("article.comment.replyLabel", { author: __props.comment.author }))}${ssrIncludeBooleanAttr(__props.busy) ? " disabled" : ""} data-v-9a76fa92>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:message-square",
          size: "14"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("article.comment.reply"))}</button>`);
      } else _push(`<!---->`);
      _push(`</div>`);
      if (__props.depth >= 2) _push(`<span class="comment-bubble__time" data-v-9a76fa92>${ssrInterpolate(_ctx.$t("article.comment.maxDepth"))}</span>`);
      else _push(`<!---->`);
      if (__props.comment.replies?.length) {
        _push(`<ul class="comment-bubble__replies" data-v-9a76fa92><!--[-->`);
        ssrRenderList$1(__props.comment.replies, (reply) => {
          _push(`<li data-v-9a76fa92>`);
          _push(ssrRenderComponent(_component_CommentBubble, {
            comment: reply,
            small: "",
            depth: __props.depth + 1,
            busy: __props.busy,
            "pending-likes": __props.pendingLikes,
            onReply: ($event) => _ctx.$emit("reply", $event),
            onLike: ($event) => _ctx.$emit("like", $event)
          }, null, _parent));
          _push(`</li>`);
        });
        _push(`<!--]--></ul>`);
      } else _push(`<!---->`);
      _push(`</div></div>`);
    };
  }
});
var _sfc_setup$6 = CommentBubble_vue_vue_type_script_setup_true_lang_default.setup;
CommentBubble_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/article/CommentBubble.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var CommentBubble_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(CommentBubble_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-9a76fa92"]]), { __name: "ArticleCommentBubble" });
var CommentSection_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "CommentSection",
  __ssrInlineRender: true,
  props: /* @__PURE__ */ mergeModels({
    comments: {},
    total: {},
    replyTarget: {},
    submitting: { type: Boolean },
    loading: { type: Boolean },
    busy: { type: Boolean },
    canSubmit: { type: Boolean },
    submitError: {},
    submitNotice: {},
    loadError: {},
    likeError: {},
    pendingLikes: {}
  }, {
    "modelValue": { required: true },
    "modelModifiers": {}
  }),
  emits: /* @__PURE__ */ mergeModels([
    "submit",
    "retry",
    "reply",
    "cancel-reply",
    "like"
  ], ["update:modelValue"]),
  setup(__props) {
    const props = __props;
    const { website } = useVisitorSubmissionForm({
      submitting: () => props.submitting,
      error: () => props.submitError
    });
    const draft = useModel(__props, "modelValue");
    const input = ref(null);
    const refreshButton = ref(null);
    const loadFeedback = ref(null);
    const hydrated = ref(false);
    watch(() => !!props.loadError, async (failed) => {
      if (!hydrated.value) return;
      const previousButton = failed ? refreshButton.value : loadFeedback.value?.$el.querySelector("button");
      if (!previousButton || (void 0).activeElement !== previousButton) return;
      await nextTick();
      if ((void 0).activeElement !== (void 0).body && (void 0).activeElement !== previousButton) return;
      (failed ? loadFeedback.value?.$el.querySelector("button") : refreshButton.value)?.focus({ preventScroll: true });
    });
    watch(() => props.replyTarget, async (target) => {
      if (target) {
        await nextTick();
        input.value?.focus();
        input.value?.scrollIntoView({
          block: "center",
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
        });
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonSubmissionTrap = SubmissionTrap_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_ArticleCommentBubble = CommentBubble_default;
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "comment-section",
        "aria-label": _ctx.$t("article.comment.sectionLabel")
      }, _attrs))} data-v-ebde8556><div class="comment-section__head" data-v-ebde8556><h2 class="comment-section__title" data-v-ebde8556>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:message-circle",
        size: "20"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("article.comment.title"))} <span class="comment-section__count" data-v-ebde8556>(${ssrInterpolate(__props.total)})</span></h2>`);
      if (!__props.loadError) {
        _push(`<button${ssrRenderAttr("aria-busy", __props.loading)} type="button" class="comment-section__refresh"${ssrIncludeBooleanAttr(__props.busy) ? " disabled" : ""} data-v-ebde8556>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:refresh-cw",
          size: "14",
          class: { "is-spinning": __props.loading },
          "aria-hidden": "true"
        }, null, _parent));
        _push(` ${ssrInterpolate(__props.loading ? _ctx.$t("article.comment.loading") : _ctx.$t("article.comment.refresh"))}</button>`);
      } else _push(`<!---->`);
      _push(`</div><div class="comment-section__composer" data-v-ebde8556><div class="comment-section__avatar comment-section__avatar--placeholder" data-v-ebde8556>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:user",
        size: "16"
      }, null, _parent));
      _push(`</div><form class="comment-section__form" data-v-ebde8556>`);
      _push(ssrRenderComponent(_component_CommonSubmissionTrap, {
        modelValue: unref(website),
        "onUpdate:modelValue": ($event) => isRef(website) ? website.value = $event : null
      }, null, _parent));
      if (__props.replyTarget) _push(`<div class="comment-section__reply-target" role="status" data-v-ebde8556>${ssrInterpolate(_ctx.$t("article.comment.replyingTo", { author: __props.replyTarget.author }))} <button type="button"${ssrIncludeBooleanAttr(__props.submitting) ? " disabled" : ""} data-v-ebde8556>${ssrInterpolate(_ctx.$t("article.comment.cancelReply"))}</button></div>`);
      else _push(`<!---->`);
      _push(`<label for="article-comment-draft" class="comment-section__label" data-v-ebde8556>${ssrInterpolate(__props.replyTarget ? _ctx.$t("article.comment.replyContent") : _ctx.$t("article.comment.commentContent"))}</label><textarea id="article-comment-draft" class="comment-section__textarea" rows="3" maxlength="1000"${ssrRenderAttr("placeholder", _ctx.$t("article.comment.placeholder"))}${ssrIncludeBooleanAttr(__props.submitting || !unref(hydrated)) ? " disabled" : ""}${ssrRenderAttr("aria-invalid", !!__props.submitError || void 0)}${ssrRenderAttr("aria-describedby", __props.submitError ? "article-comment-limit article-comment-error" : "article-comment-limit")} data-v-ebde8556>${ssrInterpolate(draft.value)}</textarea><div class="comment-section__actions" data-v-ebde8556><span id="article-comment-limit" class="comment-section__limit" data-v-ebde8556>${ssrInterpolate(draft.value.length)} / 1000</span><button type="submit" class="comment-section__submit"${ssrIncludeBooleanAttr(!__props.canSubmit || !unref(hydrated)) ? " disabled" : ""}${ssrRenderAttr("aria-busy", __props.submitting)} data-v-ebde8556>${ssrInterpolate(__props.submitting ? _ctx.$t("article.comment.submitting") : __props.replyTarget ? _ctx.$t("article.comment.submitReply") : _ctx.$t("article.comment.submit"))}</button></div>`);
      if (__props.submitError) _push(`<p id="article-comment-error" role="alert" class="comment-section__error" data-v-ebde8556>${ssrInterpolate(__props.submitError)}</p>`);
      else _push(`<!---->`);
      _push(`<div aria-live="polite" data-v-ebde8556>`);
      if (__props.submitNotice && !__props.submitError) _push(`<p role="status" class="comment-section__notice" data-v-ebde8556>${ssrInterpolate(__props.submitNotice)}</p>`);
      else _push(`<!---->`);
      _push(`</div></form></div>`);
      if (__props.loadError) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        ref_key: "loadFeedback",
        ref: loadFeedback,
        title: _ctx.$t("article.comment.loadFailedTitle"),
        description: __props.loadError,
        pending: __props.busy,
        compact: "",
        onRetry: ($event) => _ctx.$emit("retry")
      }, null, _parent));
      else _push(`<!---->`);
      if (__props.likeError) _push(`<p role="alert" class="comment-section__error" data-v-ebde8556>${ssrInterpolate(__props.likeError)}</p>`);
      else _push(`<!---->`);
      if (!__props.loading && !__props.loadError && !__props.comments.length) _push(`<p class="comment-section__empty" data-v-ebde8556>${ssrInterpolate(_ctx.$t("article.comment.empty"))}</p>`);
      else _push(`<!---->`);
      _push(`<ul class="comment-section__list"${ssrRenderAttr("aria-busy", __props.loading)} data-v-ebde8556><!--[-->`);
      ssrRenderList$1(__props.comments, (item) => {
        _push(`<li class="comment-section__thread" data-v-ebde8556>`);
        _push(ssrRenderComponent(_component_ArticleCommentBubble, {
          comment: item,
          busy: __props.busy,
          "pending-likes": __props.pendingLikes,
          onReply: ($event) => _ctx.$emit("reply", $event),
          onLike: ($event) => _ctx.$emit("like", $event)
        }, null, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--></ul></section>`);
    };
  }
});
var _sfc_setup$5 = CommentSection_vue_vue_type_script_setup_true_lang_default.setup;
CommentSection_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/article/CommentSection.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var CommentSection_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(CommentSection_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ebde8556"]]), { __name: "ArticleCommentSection" });
var TableOfContents_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TableOfContents",
  __ssrInlineRender: true,
  props: {
    items: {},
    activeId: {},
    progress: {}
  },
  emits: ["navigate"],
  setup(__props, { emit: __emit }) {
    useRouter();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "toc card" }, _attrs))} data-v-60154831><div class="toc__header" data-v-60154831><h2 class="toc__title" data-v-60154831>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:list",
        size: "16"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("article.toc.title"))}</h2>`);
      if (__props.progress !== void 0) _push(`<span class="toc__progress" data-v-60154831>${ssrInterpolate(Math.round(__props.progress))}%</span>`);
      else _push(`<!---->`);
      _push(`</div><nav class="toc__nav"${ssrRenderAttr("aria-label", _ctx.$t("article.toc.title"))} data-v-60154831><!--[-->`);
      ssrRenderList$1(__props.items, (item) => {
        _push(`<a${ssrRenderAttr("href", `#${item.id}`)}${ssrRenderAttr("aria-current", item.id === __props.activeId ? "location" : void 0)} class="${ssrRenderClass([{
          "toc__link--active": item.id === __props.activeId,
          "toc__link--sub": item.level > 2
        }, "toc__link"])}" style="${ssrRenderStyle({ paddingLeft: `${0.75 + (item.level - 2) * 0.75}rem` })}" data-v-60154831><span class="${ssrRenderClass([{ "toc__dot--sub": item.level > 2 }, "toc__dot"])}" data-v-60154831></span> ${ssrInterpolate(item.text)}</a>`);
      });
      _push(`<!--]--></nav></section>`);
    };
  }
});
var _sfc_setup$4 = TableOfContents_vue_vue_type_script_setup_true_lang_default.setup;
TableOfContents_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/article/TableOfContents.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var TableOfContents_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TableOfContents_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-60154831"]]), { __name: "ArticleTableOfContents" });
var RelatedPosts_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "RelatedPosts",
  __ssrInlineRender: true,
  props: { posts: {} },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_NuxtLink = NuxtLink;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "related card" }, _attrs))} data-v-8fbb2c9c><h2 class="related__title" data-v-8fbb2c9c>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:bookmark",
        size: "16"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("article.related.title"))}</h2><ul class="related__list" data-v-8fbb2c9c><!--[-->`);
      ssrRenderList$1(__props.posts, (post) => {
        _push(`<li class="related__item" data-v-8fbb2c9c>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: ("articlePath" in _ctx ? _ctx.articlePath : unref(articlePath))(post),
          class: "related__link"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`<p class="related__post-title" data-v-8fbb2c9c${_scopeId}>${ssrInterpolate(post.title)}</p><div class="related__meta" data-v-8fbb2c9c${_scopeId}><span data-v-8fbb2c9c${_scopeId}>${ssrInterpolate(post.date)}</span><span class="related__sep" aria-hidden="true" data-v-8fbb2c9c${_scopeId}>\xB7</span><span data-v-8fbb2c9c${_scopeId}>${ssrInterpolate(post.category)}</span></div>`);
            else return [createVNode("p", { class: "related__post-title" }, toDisplayString(post.title), 1), createVNode("div", { class: "related__meta" }, [
              createVNode("span", null, toDisplayString(post.date), 1),
              createVNode("span", {
                class: "related__sep",
                "aria-hidden": "true"
              }, "\xB7"),
              createVNode("span", null, toDisplayString(post.category), 1)
            ])];
          }),
          _: 2
        }, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--></ul></section>`);
    };
  }
});
var _sfc_setup$3 = RelatedPosts_vue_vue_type_script_setup_true_lang_default.setup;
RelatedPosts_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/article/RelatedPosts.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var RelatedPosts_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(RelatedPosts_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-8fbb2c9c"]]), { __name: "ArticleRelatedPosts" });
var HISTORY_KEY = "blog-reading-history";
var MAX_ITEMS = 50;
function saveHistory(items) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
  } catch {
  }
}
function useReadingHistory() {
  const history = useState("reading-history", () => []);
  function addToHistory(item) {
    const items = history.value.filter((h) => h.id !== item.id);
    items.unshift({
      ...item,
      visitedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    history.value = items.slice(0, MAX_ITEMS);
    saveHistory(history.value);
  }
  function clearHistory() {
    history.value = [];
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch {
    }
  }
  return {
    history,
    addToHistory,
    clearHistory
  };
}
var ReadingHistoryCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ReadingHistoryCard",
  __ssrInlineRender: true,
  setup(__props) {
    const { history} = useReadingHistory();
    const displayItems = computed(() => history.value.slice(0, 5));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_NuxtLink = NuxtLink;
      if (unref(history).length) {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "card reading-history-card" }, _attrs))} data-v-de5dea47><div class="reading-history-card__header" data-v-de5dea47><h2 class="reading-history-card__title" data-v-de5dea47>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:history",
          size: "16"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("layout.sidebar.history.title"))}</h2><button type="button" class="reading-history-card__clear"${ssrRenderAttr("aria-label", _ctx.$t("layout.sidebar.history.clear"))} data-v-de5dea47>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:trash-2",
          size: "12"
        }, null, _parent));
        _push(`</button></div><ul class="reading-history-card__list" data-v-de5dea47><!--[-->`);
        ssrRenderList$1(unref(displayItems), (item) => {
          _push(`<li class="reading-history-card__item" data-v-de5dea47>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/articles/${item.id}`,
            class: "reading-history-card__link"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(`<span class="reading-history-card__item-title line-clamp-1" data-v-de5dea47${_scopeId}>${ssrInterpolate(item.title)}</span><span class="reading-history-card__item-date" data-v-de5dea47${_scopeId}>${ssrInterpolate(item.date)}</span>`);
              else return [createVNode("span", { class: "reading-history-card__item-title line-clamp-1" }, toDisplayString(item.title), 1), createVNode("span", { class: "reading-history-card__item-date" }, toDisplayString(item.date), 1)];
            }),
            _: 2
          }, _parent));
          _push(`</li>`);
        });
        _push(`<!--]--></ul></section>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$2 = ReadingHistoryCard_vue_vue_type_script_setup_true_lang_default.setup;
ReadingHistoryCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sidebar/ReadingHistoryCard.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var ReadingHistoryCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ReadingHistoryCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-de5dea47"]]), { __name: "SidebarReadingHistoryCard" });
var DonateCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "DonateCard",
  __ssrInlineRender: true,
  setup(__props) {
    const { settings } = useSiteSettings();
    const { locale } = useI18n();
    const support = computed(() => localizeAbout(publicAbout(settings.value.about), locale.value).support);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonContentImage = ContentImage_default;
      if (unref(support)) {
        _push(`<section${ssrRenderAttrs(mergeProps({
          class: "card donate-card",
          "aria-labelledby": "donate-card-title"
        }, _attrs))} data-v-c18a4892><div class="donate-card__decor" data-v-c18a4892></div><div class="donate-card__content" data-v-c18a4892><h2 id="donate-card-title" class="donate-card__title" data-v-c18a4892><span class="donate-card__icon" data-v-c18a4892>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:coffee",
          size: "16"
        }, null, _parent));
        _push(`</span> ${ssrInterpolate(_ctx.$t("misc.about.support.title"))}</h2><p class="donate-card__desc" data-v-c18a4892>${ssrInterpolate(unref(support).message || _ctx.$t("misc.about.support.description"))}</p><ul class="donate-card__methods"${ssrRenderAttr("aria-label", _ctx.$t("misc.about.support.methods"))} data-v-c18a4892><!--[-->`);
        ssrRenderList$1(unref(support).methods, (method, index) => {
          _push(`<li class="donate-card__method" data-v-c18a4892>`);
          if (method.image) _push(ssrRenderComponent(_component_CommonContentImage, {
            src: method.image,
            alt: _ctx.$t("misc.about.support.imageAlt", { label: method.label }),
            class: "donate-card__qr",
            width: "160",
            height: "160"
          }, null, _parent));
          else _push(`<!---->`);
          if (method.url) _push(`<a${ssrRenderAttr("href", method.url)} class="donate-card__link" target="_blank" rel="noopener" data-v-c18a4892>${ssrInterpolate(method.label)}<span class="sr-only" data-v-c18a4892>${ssrInterpolate(_ctx.$t("misc.about.support.opensNewTab"))}</span></a>`);
          else _push(`<span class="donate-card__label" data-v-c18a4892>${ssrInterpolate(method.label)}</span>`);
          _push(`</li>`);
        });
        _push(`<!--]--></ul></div></section>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$1 = DonateCard_vue_vue_type_script_setup_true_lang_default.setup;
DonateCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/about/DonateCard.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var DonateCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(DonateCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-c18a4892"]]), { __name: "AboutDonateCard" });
var loadedArticles = /* @__PURE__ */ new WeakMap();
function isNumericArticleId(id) {
  return /^\d+$/.test(id);
}
async function useArticleDetail(id, options = {}) {
  const requestScope = usePageRequestScope();
  const nuxtApp = useNuxtApp();
  const config = useRuntimeConfig();
  const { t } = useNuxtApp().$i18n;
  const base = config.public.apiBaseUrl;
  const useMock = config.public.postUseMockRepo !== false;
  const cached = loadedArticles.get(nuxtApp);
  let article;
  let tocItems;
  const relatedFromApi = ref([]);
  const navigation = ref({
    prev: null,
    next: null
  });
  const navigationFolder = ref(null);
  const discoveryError = ref(false);
  const discoveryPending = ref(false);
  if (!useMock && options.reuseLoaded && cached?.requestId === id && cached.base === base) {
    article = computed(() => cached.article);
    relatedFromApi.value = cached.relatedPosts;
    navigation.value = cached.navigation;
    navigationFolder.value = cached.navigationFolder;
    discoveryError.value = cached.discoveryError;
    tocItems = ref(cached.tocItems);
  } else if (useMock) {
    if (!mockPosts.some((post) => String(post.id) === id)) throw createError({
      statusCode: 404,
      statusMessage: "Not Found",
      data: { title: t("article.detail.notFound") },
      fatal: true
    });
    article = computed(() => {
      const post = mockPosts.find((p) => p.id.toString() === id);
      if (post) return {
        ...mockArticleDetail,
        id: post.id.toString(),
        title: post.title,
        cover: post.cover || "",
        date: post.date,
        category: post.folder
      };
      return mockArticleDetail;
    });
    tocItems = ref(mockTocItems);
    const sorted = [...mockPosts].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
    const folder = article.value.category;
    const sameFolder = folder.trim() ? sorted.filter((post) => post.folder === folder) : [];
    const candidates = sameFolder.length > 1 ? sameFolder : sorted;
    navigationFolder.value = sameFolder.length > 1 ? folder : null;
    const position = candidates.findIndex((post) => String(post.id) === id);
    const map = (post) => post ? {
      id: String(post.id),
      slug: post.slug,
      title: post.title,
      date: post.date,
      category: post.folder
    } : null;
    navigation.value = {
      prev: map(candidates[position - 1]),
      next: map(candidates[position + 1])
    };
  } else {
    const snapshotKey = `article-snapshot-${JSON.stringify([base, id])}`;
    const detailResult = await useAsyncData(snapshotKey, async (_app, { signal }) => {
      const discoveryAbort = new AbortController();
      const requestSignal = AbortSignal.any([signal, requestScope.signal]);
      const discoverySignal = AbortSignal.any([requestSignal, discoveryAbort.signal]);
      const detailRead = fetchArticleDetail(base, id, requestSignal).catch((error) => {
        discoveryAbort.abort();
        throw error;
      });
      const numeric = isNumericArticleId(id);
      const relatedRead = numeric ? fetchRelatedPosts(base, id, discoverySignal) : detailRead.then((detail2) => fetchRelatedPosts(base, detail2.id, discoverySignal));
      const navigationRead = numeric ? fetchPostNavigation(base, id, discoverySignal, "auto") : detailRead.then((detail2) => fetchPostNavigation(base, detail2.id, discoverySignal, "auto"));
      const discovery = Promise.allSettled([relatedRead, navigationRead]);
      const detail = await detailRead;
      const [related, adjacent] = await discovery;
      const folder = detail.category.trim() ? detail.category : null;
      return {
        detail,
        related: related.status === "fulfilled" ? related.value : [],
        navigation: adjacent.status === "fulfilled" ? {
          prev: adjacent.value.prev,
          next: adjacent.value.next
        } : {
          prev: null,
          next: null
        },
        navigationFolder: adjacent.status === "fulfilled" && !adjacent.value.fallback ? folder : null,
        discoveryError: related.status === "rejected" || adjacent.status === "rejected"
      };
    }, "$_a8qTfwpST");
    requestScope.assertActive();
    if (detailResult.error.value || !detailResult.data.value) {
      const status = detailResult.error.value?.statusCode === 404 ? 404 : 503;
      throw createError({
        statusCode: status,
        statusMessage: status === 404 ? t("article.detail.notFound") : t("article.detail.loadFailed"),
        fatal: true
      });
    }
    const data = detailResult.data;
    relatedFromApi.value = data.value.related;
    navigation.value = data.value.navigation;
    navigationFolder.value = data.value.navigationFolder;
    discoveryError.value = data.value.discoveryError;
    article = computed(() => data.value.detail);
    tocItems = computed(() => articleTocItems(data.value?.detail.toc ?? [], data.value?.detail.title ?? ""));
  }
  const relatedPosts = computed(() => {
    if (!useMock) return relatedFromApi.value ?? [];
    const current = article.value;
    const currentTags = new Set(mockPosts.find((p) => p.id.toString() === id)?.tags.map((t2) => t2.label) ?? []);
    return mockPosts.filter((p) => p.id.toString() !== id).map((p) => ({
      post: p,
      score: (p.category === current.category ? 2 : 0) + p.tags.filter((t2) => currentTags.has(t2.label)).length
    })).sort((a, b) => b.score - a.score).slice(0, 4).map((r) => ({
      id: r.post.id.toString(),
      title: r.post.title,
      date: r.post.date,
      category: r.post.category
    }));
  });
  const articleExcerpt = computed(() => {
    if (article.value.summary) return article.value.summary;
    if (article.value.excerpt) return article.value.excerpt;
    return article.value.content?.find((s) => s.type === "paragraph")?.text?.slice(0, 160) ?? t("article.detail.defaultExcerpt");
  });
  if (!useMock) loadedArticles.set(nuxtApp, {
    requestId: id,
    base,
    article: article.value,
    relatedPosts: relatedPosts.value,
    navigation: navigation.value,
    navigationFolder: navigationFolder.value,
    discoveryError: discoveryError.value,
    tocItems: tocItems.value,
    excerpt: articleExcerpt.value
  });
  async function retryDiscovery() {
    if (useMock || discoveryPending.value || requestScope.signal.aborted) return;
    discoveryPending.value = true;
    try {
      const [related, adjacent] = await Promise.allSettled([fetchRelatedPosts(base, article.value.id, requestScope.signal), fetchPostNavigation(base, article.value.id, requestScope.signal, "auto")]);
      if (requestScope.signal.aborted) return;
      if (related.status === "fulfilled") relatedFromApi.value = related.value;
      if (adjacent.status === "fulfilled") {
        const folder = article.value.category.trim() ? article.value.category : null;
        navigation.value = {
          prev: adjacent.value.prev,
          next: adjacent.value.next
        };
        navigationFolder.value = adjacent.value.fallback ? null : folder;
      }
      discoveryError.value = related.status === "rejected" || adjacent.status === "rejected";
      const snapshot = loadedArticles.get(nuxtApp);
      if (snapshot?.requestId === id && snapshot.base === base) {
        snapshot.relatedPosts = relatedPosts.value;
        snapshot.navigation = navigation.value;
        snapshot.navigationFolder = navigationFolder.value;
        snapshot.discoveryError = discoveryError.value;
      }
    } finally {
      discoveryPending.value = false;
    }
  }
  return {
    article,
    relatedPosts,
    navigation,
    navigationFolder,
    discoveryError,
    discoveryPending,
    retryDiscovery,
    tocItems,
    articleExcerpt
  };
}
function commentError(error, fallbackKey, t) {
  return apiErrorMessage(error, fallbackKey, { t });
}
function findComment(items, id) {
  for (const item of items) {
    if (item.id === id) return item;
    const found = findComment(item.replies ?? [], id);
    if (found) return found;
  }
}
function createCommentController(transport, initial, initialError = "", t) {
  const translate = (key, params) => (currentTranslate())(key, params);
  const comments = ref(initial.items);
  const total = ref(initial.total);
  const draft = ref("");
  const replyTarget = ref(null);
  const loading = ref(false);
  const submitting = ref(false);
  const pendingLikes = ref([]);
  const loadError = ref(initialError);
  const submitError = ref("");
  const submitNotice = ref("");
  const likeError = ref("");
  const busy = computed(() => loading.value || submitting.value || pendingLikes.value.length > 0);
  const canSubmit = computed(() => !!draft.value.trim() && draft.value.trim().length <= 1e3 && !busy.value);
  async function reload() {
    if (busy.value) return;
    loading.value = true;
    try {
      const data = await transport.load();
      comments.value = data.items;
      total.value = data.total;
      loadError.value = "";
      likeError.value = "";
    } catch (error) {
      loadError.value = commentError(error, "article.comment.loadFailed", translate);
    } finally {
      loading.value = false;
    }
  }
  function reply(comment) {
    if (busy.value) return;
    replyTarget.value = {
      id: comment.id,
      author: comment.author
    };
    submitError.value = "";
  }
  function cancelReply() {
    if (!submitting.value) replyTarget.value = null;
  }
  async function submit(identity, fields = {}) {
    if (busy.value) return false;
    const content = draft.value.trim();
    if (!content || content.length > 1e3) {
      submitError.value = translate("article.comment.lengthInvalid");
      return false;
    }
    const target = replyTarget.value;
    submitting.value = true;
    submitError.value = "";
    try {
      const created = await transport.create({
        ...identity,
        ...fields,
        content,
        ...target ? { parentId: target.id } : {}
      });
      const parent = target ? findComment(comments.value, target.id) : void 0;
      if (created.moderationStatus !== "pending" && !findComment(comments.value, created.id)) {
        if (parent) (parent.replies ??= []).push(created);
        else comments.value.push(created);
        total.value += 1;
      }
      submitNotice.value = created.moderationStatus === "pending" ? translate("article.comment.pendingNotice") : translate("article.comment.publishedNotice");
      draft.value = "";
      replyTarget.value = null;
      try {
        const data = await transport.load();
        comments.value = data.items;
        total.value = data.total;
        loadError.value = "";
      } catch {
        loadError.value = created.moderationStatus === "pending" ? translate("article.comment.pendingSyncFailed") : translate("article.comment.publishedSyncFailed");
      }
      return true;
    } catch (error) {
      submitError.value = commentError(error, "article.comment.submitFailed", translate);
      return false;
    } finally {
      submitting.value = false;
    }
  }
  async function like(id) {
    if (busy.value) return;
    pendingLikes.value = [...pendingLikes.value, id];
    likeError.value = "";
    try {
      const result = await transport.like(id);
      const comment = findComment(comments.value, id);
      if (comment) Object.assign(comment, result);
    } catch (error) {
      likeError.value = commentError(error, "article.comment.likeFailed", translate);
    } finally {
      pendingLikes.value = pendingLikes.value.filter((pending) => pending !== id);
    }
  }
  return {
    comments,
    total,
    draft,
    replyTarget,
    loading,
    submitting,
    pendingLikes,
    loadError,
    submitError,
    submitNotice,
    likeError,
    busy,
    canSubmit,
    reload,
    reply,
    cancelReply,
    submit,
    like
  };
}
async function useArticleComments(id) {
  const initialRequest = usePageRequestScope();
  const nuxtApp = useNuxtApp();
  const config = useRuntimeConfig();
  const useMock = config.public.postUseMockRepo !== false;
  const staticSite = useStaticSite();
  const base = config.public.apiBaseUrl;
  const { guestIdentity, resolveAvatar } = useGuestIdentity();
  const toast = useToast();
  const { t } = useNuxtApp().$i18n;
  const identityVisible = ref(false);
  const sessionKey = JSON.stringify([
    String(id),
    useMock,
    base
  ]);
  let controller = getCommentSession(nuxtApp, sessionKey);
  const mockData = {
    items: structuredClone(mockComments),
    total: 0
  };
  const count = (items) => items.reduce((sum, item) => sum + 1 + count(item.replies ?? []), 0);
  mockData.total = count(mockData.items);
  let mockId = Date.now();
  const timeZone = useSiteTimeZone();
  const transport = useMock ? {
    load: async () => structuredClone(mockData),
    create: async (input) => {
      const created = {
        id: ++mockId,
        author: input.author,
        avatar: input.avatar || "/avatar.svg",
        content: input.content,
        time: siteDayKey(Date.now(), timeZone.value),
        likes: 0,
        liked: false,
        isOwner: false,
        replies: []
      };
      const parent = input.parentId ? findComment(mockData.items, input.parentId) : void 0;
      if (parent) (parent.replies ??= []).push(created);
      else mockData.items.push(created);
      mockData.total += 1;
      return structuredClone(created);
    },
    like: async (commentId) => {
      const item = findComment(mockData.items, commentId);
      item.liked = !item.liked;
      item.likes += item.liked ? 1 : -1;
      return {
        liked: item.liked,
        likes: item.likes
      };
    }
  } : {
    load: () => fetchComments(base, id),
    create: (input) => createComment(base, id, input),
    like: (commentId) => toggleCommentLike(base, commentId)
  };
  !useMock && !staticSite && nuxtApp.isHydrating === true && hasStoredVisitorId();
  if (!controller) {
    const result = await useAsyncData(`article-${id}-comments`, (_app, { signal }) => staticSite ? Promise.resolve({
      items: [],
      total: 0
    }) : useMock ? transport.load() : fetchComments(base, id, AbortSignal.any([signal, initialRequest.signal])));
    initialRequest.assertActive();
    controller = rememberCommentSession(nuxtApp, sessionKey, createCommentController(transport, result.data.value ?? {
      items: [],
      total: 0
    }, result.error.value ? t("article.comment.loadFailed") : ""));
  }
  const state = controller;
  let pendingFields = {};
  async function submit(fields) {
    if (fields) pendingFields = fields;
    if (!state.canSubmit.value) return;
    if (!guestIdentity.value) {
      identityVisible.value = true;
      return;
    }
    identityVisible.value = false;
    if (await state.submit({
      author: guestIdentity.value.nickname,
      avatar: resolveAvatar() || void 0
    }, pendingFields)) {
      toast.success(useMock ? t("article.comment.mockAdded") : state.submitNotice.value);
      if (!useMock) {
        invalidatePublicReads(nuxtApp, ["posts", "post-summary"]);
        refreshNuxtData();
      }
    }
  }
  return {
    ...state,
    identityVisible,
    submit
  };
}
var LIKES_KEY = "blog-likes";
var FAVORITES_KEY = "blog-favorites";
function saveSet(key, set) {
  localStorage.setItem(key, JSON.stringify([...set]));
}
function useLikes() {
  const { error: showError } = useToast();
  const { t } = useI18n();
  const likedIds = useState("liked-ids", () => /* @__PURE__ */ new Set());
  const favoritedIds = useState("favorited-ids", () => /* @__PURE__ */ new Set());
  function isLiked(id) {
    return likedIds.value.has(id);
  }
  function toggleLike(id) {
    const set = new Set(likedIds.value);
    if (set.has(id)) set.delete(id);
    else set.add(id);
    try {
      saveSet(LIKES_KEY, set);
      likedIds.value = set;
      return true;
    } catch {
      showError(t("article.interaction.likeSaveFailed"));
      return false;
    }
  }
  function isFavorited(id) {
    return favoritedIds.value.has(id);
  }
  function toggleFavorite(id) {
    const set = new Set(favoritedIds.value);
    if (set.has(id)) set.delete(id);
    else set.add(id);
    try {
      saveSet(FAVORITES_KEY, set);
      favoritedIds.value = set;
      return true;
    } catch {
      showError(t("article.interaction.favoriteSaveFailed"));
      return false;
    }
  }
  return {
    likedIds,
    favoritedIds,
    isLiked,
    toggleLike,
    isFavorited,
    toggleFavorite
  };
}
function useArticleInteraction(id, initial) {
  const app = useNuxtApp();
  const config = useRuntimeConfig();
  const { t } = useNuxtApp().$i18n;
  const useMock = config.public.postUseMockRepo !== false;
  const staticSite = useStaticSite();
  const likes = ref(initial.likes);
  const views = ref(initial.views);
  const liked = ref(false);
  const pending = ref(false);
  const loaded = ref(useMock);
  const error = ref("");
  async function load() {
    if (useMock || staticSite || pending.value) return;
    pending.value = true;
    let viewSyncFailed = false;
    try {
      const result = await recordPostView(config.public.apiBaseUrl, id).catch(async () => {
        viewSyncFailed = true;
        return fetchPostInteraction(config.public.apiBaseUrl, id);
      });
      likes.value = result.likes;
      views.value = result.views;
      liked.value = result.liked;
      loaded.value = true;
      error.value = viewSyncFailed ? t("article.interaction.viewSyncFailed") : "";
      if ("counted" in result && result.counted) ;
    } catch {
      error.value = t("article.interaction.loadFailed");
    } finally {
      pending.value = false;
    }
  }
  async function toggle() {
    if (pending.value || !loaded.value) return;
    pending.value = true;
    error.value = "";
    try {
      if (useMock) {
        liked.value = !liked.value;
        likes.value += liked.value ? 1 : -1;
      } else {
        const result = await togglePostLike(config.public.apiBaseUrl, id);
        liked.value = result.liked;
        likes.value = result.likes;
        invalidatePublicReads(app, ["posts", "post-summary"]);
      }
    } catch {
      error.value = t("article.interaction.likeFailed");
    } finally {
      pending.value = false;
    }
  }
  return {
    likes,
    views,
    liked,
    pending,
    loaded,
    error,
    toggle,
    load
  };
}
function useReadingProgress(scrollRoot, content, articleId) {
  const progress = ref(0);
  const savedPosition = ref(null);
  const resumeProgress = computed(() => savedPosition.value === null ? null : Math.max(1, Math.min(99, Math.round(savedPosition.value * 100))));
  function geometry() {
    const element = content.value;
    if (!element) return null;
    const root = resolveScrollRoot(scrollRoot.value ?? element.parentElement);
    const bounds = element.getBoundingClientRect();
    const rootBounds = root?.getBoundingClientRect();
    const top = (rootBounds?.top ?? 0) + articleScrollOffset(element);
    const bottom = rootBounds?.bottom ?? (void 0).innerHeight;
    if (bounds.height <= 0 || bottom <= top) return null;
    return {
      element,
      root,
      bounds,
      top,
      bottom,
      range: bounds.height - (bottom - top)
    };
  }
  async function resumeReading() {
    if (savedPosition.value === null || !geometry()) return;
    savedPosition.value = null;
    await nextTick();
  }
  return {
    progress,
    resumeProgress,
    resumeReading
  };
}
function useTableOfContents(items) {
  return { activeId: ref("") };
}
function useArticleDetailSeo(options) {
  const { article, articleExcerpt, canonicalUrl, publicSite, siteSettings } = options;
  const { t, locale } = useI18n();
  const { contentCard } = useShareCard();
  const seoDescription = computed(() => article.value.seoDescription || articleExcerpt.value);
  usePageSeo({
    title: () => article.value.seoTitle || article.value.title,
    description: () => seoDescription.value,
    type: "article",
    canonical: () => canonicalUrl.value,
    image: () => article.value.cover,
    fallbackImage: () => contentCard("post", article.value.id, [article.value.title, article.value.date]),
    imageAlt: () => article.value.coverAlt || article.value.title,
    robots: () => article.value.seoNoindex ? "noindex, follow" : void 0
  });
  const articleTags = computed(() => (article.value.tags ?? []).map((tag) => tag.label));
  useSeoMeta({
    articlePublishedTime: () => article.value.date || void 0,
    articleModifiedTime: () => article.value.updatedAt || void 0,
    articleSection: () => article.value.category || void 0,
    articleTag: () => articleTags.value.length ? articleTags.value : void 0
  });
  useHead({ meta: () => articleTags.value.length ? [{
    name: "keywords",
    content: articleTags.value.join(",")
  }] : [] });
  const articleImage = computed(() => absoluteUrl(article.value.cover, publicSite));
  const authorName = computed(() => siteSettings.value.ownerName || siteSettings.value.name);
  useJsonLd("article", () => ({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.value.seoTitle || article.value.title,
    description: seoDescription.value,
    url: canonicalUrl.value,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl.value
    },
    ...articleImage.value ? { image: [articleImage.value] } : {},
    datePublished: article.value.date,
    ...article.value.updatedAt ? { dateModified: article.value.updatedAt } : {},
    ...articleTags.value.length ? { keywords: articleTags.value.join(",") } : {},
    ...article.value.category ? { articleSection: article.value.category } : {},
    inLanguage: locale.value,
    author: {
      "@type": "Person",
      "@id": `${publicSite}/#person`,
      name: authorName.value,
      url: publicSite + "/about"
    },
    publisher: {
      "@type": "Person",
      "@id": `${publicSite}/#person`,
      name: authorName.value,
      url: publicSite + "/"
    }
  }));
  useJsonLd("breadcrumb", () => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: t("article.detail.breadcrumbHome"),
        item: publicSite + "/"
      },
      ...article.value.category ? [{
        "@type": "ListItem",
        position: 2,
        name: article.value.category,
        item: `${publicSite}/?category=${encodeURIComponent(article.value.category)}`
      }] : [],
      {
        "@type": "ListItem",
        position: article.value.category ? 3 : 2,
        name: article.value.title,
        item: canonicalUrl.value
      }
    ]
  }));
  return { seoDescription };
}
var __nuxt_component_8_lazy = defineAsyncComponent(() => import('./ArticleContent-fUYLW2zS.mjs').then((c) => c.default || c));
var _id__vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const { switchingState } = useLayoutTheme();
    const { rightSidebarVisible } = useThemeSidebarVisibility();
    computed(() => !rightSidebarVisible.value);
    const isMockArticle = useRuntimeConfig().public.postUseMockRepo !== false;
    const staticSite = useStaticSite();
    const scrollbarRef = ref(null);
    const readingContent = ref(null);
    const scrollRoot = computed(() => scrollbarRef.value?.viewport ?? null);
    const requestScope = usePageRequestScope();
    const routeArticleId = route.params.id;
    const earlyComments = isNumericArticleId(routeArticleId) ? useArticleComments(routeArticleId) : void 0;
    earlyComments?.catch(() => void 0);
    const { article, relatedPosts, navigation, navigationFolder, discoveryError, discoveryPending, retryDiscovery, tocItems, articleExcerpt } = ([__temp, __restore] = withAsyncContext(() => useArticleDetail(routeArticleId, { reuseLoaded: switchingState.value === "loading" })), __temp = await __temp, __restore(), __temp);
    requestScope.assertActive();
    const canonicalPath = articlePath(article.value);
    if (route.path !== canonicalPath) [__temp, __restore] = withAsyncContext(() => navigateTo({
      path: canonicalPath,
      query: route.query,
      hash: route.hash
    }, {
      redirectCode: 301,
      replace: true
    })), await __temp, __restore();
    requestScope.assertActive();
    const publicSite = useSiteUrl();
    const { settings: siteSettings } = useSiteSettings();
    const canonicalUrl = computed(() => `${publicSite}${articlePath(article.value)}`);
    useArticleDetailSeo({
      article,
      articleExcerpt,
      canonicalUrl,
      publicSite,
      siteSettings
    });
    const { comments, total, draft, replyTarget, submitting, loading, busy, canSubmit, submitError, submitNotice, loadError, likeError, pendingLikes, identityVisible, submit, reply, cancelReply, like, reload } = ([__temp, __restore] = withAsyncContext(() => earlyComments ?? useArticleComments(article.value.id)), __temp = await __temp, __restore(), __temp);
    requestScope.assertActive();
    const { open: openLoginDrawer } = useLoginDrawer();
    function switchToLogin() {
      identityVisible.value = false;
      openLoginDrawer("login", true);
    }
    const { isFavorited, toggleFavorite } = useLikes();
    const { likes: articleLikes, views: articleViews, liked: articleLiked, pending: interactionPending, loaded: interactionLoaded, error: interactionError, toggle: toggleArticleLike, load: reloadInteraction } = useArticleInteraction(article.value.id, article.value);
    useReadingHistory();
    const { progress, resumeProgress, resumeReading } = useReadingProgress(scrollRoot, readingContent);
    const { activeId } = useTableOfContents();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonReadingProgress = ReadingProgress_default;
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_ArticleStickyHeader = StickyHeader_default;
      const _component_ArticleReadingResume = ReadingResume_default;
      const _component_CommonContentImage = ContentImage_default;
      const _component_ArticleStatsBar = ArticleStatsBar_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_ArticleMarkdown = Markdown_default;
      const _component_LazyArticleContent = __nuxt_component_8_lazy;
      const _component_CommonRelatedContent = RelatedContent_default;
      const _component_ArticleNav = ArticleNav_default;
      const _component_ArticleCommentSection = CommentSection_default;
      const _component_CommonGuestIdentityModal = GuestIdentityModal_default;
      const _component_ClientOnly = ClientOnly;
      const _component_ArticleTableOfContents = TableOfContents_default;
      const _component_CommonThemeSidebarPortal = ThemeSidebarPortal_default;
      const _component_SidebarRightSidebar = RightSidebar_default;
      const _component_ArticleRelatedPosts = RelatedPosts_default;
      const _component_SidebarReadingHistoryCard = ReadingHistoryCard_default;
      const _component_AboutDonateCard = DonateCard_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "main-inner article-detail-page" }, _attrs))} data-v-ee62aa6c>`);
      ssrRenderTeleport(_push, (_push2) => {
        _push2(ssrRenderComponent(_component_CommonReadingProgress, { progress: unref(progress) }, null, _parent));
      }, "body", false, _parent);
      _push(ssrRenderComponent(_component_CommonCustomScrollbar, {
        ref_key: "scrollbarRef",
        ref: scrollbarRef,
        class: "article-page",
        "viewport-class": "article-viewport",
        "show-back-to-top": false,
        primary: ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_ArticleStickyHeader, {
              title: unref(article).title,
              category: unref(article).category,
              date: unref(article).date,
              "read-time": unref(article).readTime
            }, null, _parent2, _scopeId));
            _push2(`<div class="article-page__inner" data-v-ee62aa6c${_scopeId}>`);
            if (unref(resumeProgress) !== null) _push2(ssrRenderComponent(_component_ArticleReadingResume, {
              progress: unref(resumeProgress),
              "read-time": unref(article).readTime,
              onResume: unref(resumeReading)
            }, null, _parent2, _scopeId));
            else _push2(`<!---->`);
            if (isMockArticle) _push2(`<p class="article-page__demo-note" data-v-ee62aa6c${_scopeId}>${ssrInterpolate(_ctx.$t("article.detail.demoNote"))}</p>`);
            else _push2(`<!---->`);
            if (unref(article).cover) {
              _push2(`<div class="article-page__cover-wrap" data-v-ee62aa6c${_scopeId}>`);
              _push2(ssrRenderComponent(_component_CommonContentImage, {
                src: unref(article).cover,
                alt: unref(article).coverAlt || unref(article).title,
                class: "article-page__cover",
                fetchpriority: "high",
                format: "webp",
                width: "800",
                height: "320",
                sizes: "(min-width: 640px) 80vw, 100vw"
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            } else _push2(`<!---->`);
            _push2(ssrRenderComponent(_component_ArticleStatsBar, {
              views: unref(articleViews),
              likes: unref(articleLikes),
              liked: unref(articleLiked),
              "interaction-pending": unref(interactionPending),
              "interaction-loaded": unref(interactionLoaded),
              favorited: unref(isFavorited)(unref(article).id),
              "total-comments": unref(total),
              "article-title": unref(article).title,
              "canonical-url": unref(canonicalUrl),
              interactive: !unref(staticSite),
              onToggleLike: unref(toggleArticleLike),
              onToggleFavorite: ($event) => unref(toggleFavorite)(unref(article).id)
            }, null, _parent2, _scopeId));
            if (unref(interactionError)) _push2(ssrRenderComponent(_component_CommonRequestFeedback, {
              title: unref(interactionError),
              pending: unref(interactionPending),
              compact: "",
              onRetry: unref(reloadInteraction)
            }, null, _parent2, _scopeId));
            else _push2(`<!---->`);
            _push2(`<div class="article-reading-content" data-v-ee62aa6c${_scopeId}>`);
            if (unref(article).contentRaw) _push2(ssrRenderComponent(_component_ArticleMarkdown, {
              content: unref(article).contentRaw,
              title: unref(article).title
            }, null, _parent2, _scopeId));
            else _push2(ssrRenderComponent(_component_LazyArticleContent, { sections: unref(article).content ?? [] }, null, _parent2, _scopeId));
            _push2(`</div>`);
            _push2(ssrRenderComponent(_component_CommonRelatedContent, { items: unref(article).relatedContent }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_ArticleNav, {
              prev: unref(navigation).prev,
              next: unref(navigation).next,
              folder: unref(navigationFolder),
              error: unref(discoveryError),
              pending: unref(discoveryPending),
              onRetry: unref(retryDiscovery)
            }, null, _parent2, _scopeId));
            if (!unref(staticSite)) _push2(ssrRenderComponent(_component_ArticleCommentSection, {
              modelValue: unref(draft),
              "onUpdate:modelValue": ($event) => isRef(draft) ? draft.value = $event : null,
              comments: unref(comments),
              total: unref(total),
              "reply-target": unref(replyTarget),
              submitting: unref(submitting),
              loading: unref(loading),
              busy: unref(busy),
              "can-submit": unref(canSubmit),
              "submit-error": unref(submitError),
              "submit-notice": unref(submitNotice),
              "load-error": unref(loadError),
              "like-error": unref(likeError),
              "pending-likes": unref(pendingLikes),
              onSubmit: unref(submit),
              onReply: unref(reply),
              onCancelReply: unref(cancelReply),
              onLike: unref(like),
              onRetry: unref(reload)
            }, null, _parent2, _scopeId));
            else _push2(`<!---->`);
            _push2(ssrRenderComponent(_component_CommonGuestIdentityModal, {
              visible: unref(identityVisible),
              onConfirm: ($event) => unref(submit)(),
              onCancel: ($event) => identityVisible.value = false,
              onLogin: switchToLogin
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else return [createVNode(_component_ArticleStickyHeader, {
            title: unref(article).title,
            category: unref(article).category,
            date: unref(article).date,
            "read-time": unref(article).readTime
          }, null, 8, [
            "title",
            "category",
            "date",
            "read-time"
          ]), createVNode("div", { class: "article-page__inner" }, [
            unref(resumeProgress) !== null ? (openBlock(), createBlock(_component_ArticleReadingResume, {
              key: 0,
              progress: unref(resumeProgress),
              "read-time": unref(article).readTime,
              onResume: unref(resumeReading)
            }, null, 8, [
              "progress",
              "read-time",
              "onResume"
            ])) : createCommentVNode("", true),
            isMockArticle ? (openBlock(), createBlock("p", {
              key: 1,
              class: "article-page__demo-note"
            }, toDisplayString(_ctx.$t("article.detail.demoNote")), 1)) : createCommentVNode("", true),
            unref(article).cover ? (openBlock(), createBlock("div", {
              key: 2,
              class: "article-page__cover-wrap"
            }, [createVNode(_component_CommonContentImage, {
              src: unref(article).cover,
              alt: unref(article).coverAlt || unref(article).title,
              class: "article-page__cover",
              fetchpriority: "high",
              format: "webp",
              width: "800",
              height: "320",
              sizes: "(min-width: 640px) 80vw, 100vw"
            }, null, 8, ["src", "alt"])])) : createCommentVNode("", true),
            createVNode(_component_ArticleStatsBar, {
              views: unref(articleViews),
              likes: unref(articleLikes),
              liked: unref(articleLiked),
              "interaction-pending": unref(interactionPending),
              "interaction-loaded": unref(interactionLoaded),
              favorited: unref(isFavorited)(unref(article).id),
              "total-comments": unref(total),
              "article-title": unref(article).title,
              "canonical-url": unref(canonicalUrl),
              interactive: !unref(staticSite),
              onToggleLike: unref(toggleArticleLike),
              onToggleFavorite: ($event) => unref(toggleFavorite)(unref(article).id)
            }, null, 8, [
              "views",
              "likes",
              "liked",
              "interaction-pending",
              "interaction-loaded",
              "favorited",
              "total-comments",
              "article-title",
              "canonical-url",
              "interactive",
              "onToggleLike",
              "onToggleFavorite"
            ]),
            unref(interactionError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
              key: 3,
              title: unref(interactionError),
              pending: unref(interactionPending),
              compact: "",
              onRetry: unref(reloadInteraction)
            }, null, 8, [
              "title",
              "pending",
              "onRetry"
            ])) : createCommentVNode("", true),
            createVNode("div", {
              ref_key: "readingContent",
              ref: readingContent,
              class: "article-reading-content"
            }, [unref(article).contentRaw ? (openBlock(), createBlock(_component_ArticleMarkdown, {
              key: 0,
              content: unref(article).contentRaw,
              title: unref(article).title
            }, null, 8, ["content", "title"])) : (openBlock(), createBlock(_component_LazyArticleContent, {
              key: 1,
              sections: unref(article).content ?? []
            }, null, 8, ["sections"]))], 512),
            createVNode(_component_CommonRelatedContent, { items: unref(article).relatedContent }, null, 8, ["items"]),
            createVNode(_component_ArticleNav, {
              prev: unref(navigation).prev,
              next: unref(navigation).next,
              folder: unref(navigationFolder),
              error: unref(discoveryError),
              pending: unref(discoveryPending),
              onRetry: unref(retryDiscovery)
            }, null, 8, [
              "prev",
              "next",
              "folder",
              "error",
              "pending",
              "onRetry"
            ]),
            !unref(staticSite) ? (openBlock(), createBlock(_component_ArticleCommentSection, {
              key: 4,
              modelValue: unref(draft),
              "onUpdate:modelValue": ($event) => isRef(draft) ? draft.value = $event : null,
              comments: unref(comments),
              total: unref(total),
              "reply-target": unref(replyTarget),
              submitting: unref(submitting),
              loading: unref(loading),
              busy: unref(busy),
              "can-submit": unref(canSubmit),
              "submit-error": unref(submitError),
              "submit-notice": unref(submitNotice),
              "load-error": unref(loadError),
              "like-error": unref(likeError),
              "pending-likes": unref(pendingLikes),
              onSubmit: unref(submit),
              onReply: unref(reply),
              onCancelReply: unref(cancelReply),
              onLike: unref(like),
              onRetry: unref(reload)
            }, null, 8, [
              "modelValue",
              "onUpdate:modelValue",
              "comments",
              "total",
              "reply-target",
              "submitting",
              "loading",
              "busy",
              "can-submit",
              "submit-error",
              "submit-notice",
              "load-error",
              "like-error",
              "pending-likes",
              "onSubmit",
              "onReply",
              "onCancelReply",
              "onLike",
              "onRetry"
            ])) : createCommentVNode("", true),
            createVNode(_component_CommonGuestIdentityModal, {
              visible: unref(identityVisible),
              onConfirm: ($event) => unref(submit)(),
              onCancel: ($event) => identityVisible.value = false,
              onLogin: switchToLogin
            }, null, 8, [
              "visible",
              "onConfirm",
              "onCancel"
            ])
          ])];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(ssrRenderComponent(_component_CommonThemeSidebarPortal, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_SidebarRightSidebar, null, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(_component_ArticleTableOfContents, {
                  items: unref(tocItems),
                  "active-id": unref(activeId),
                  progress: unref(progress)
                }, null, _parent3, _scopeId2));
                _push3(ssrRenderComponent(_component_ArticleRelatedPosts, { posts: unref(relatedPosts) }, null, _parent3, _scopeId2));
                _push3(ssrRenderComponent(_component_SidebarReadingHistoryCard, null, null, _parent3, _scopeId2));
                _push3(ssrRenderComponent(_component_AboutDonateCard, null, null, _parent3, _scopeId2));
              } else return [
                createVNode(_component_ArticleTableOfContents, {
                  items: unref(tocItems),
                  "active-id": unref(activeId),
                  progress: unref(progress)
                }, null, 8, [
                  "items",
                  "active-id",
                  "progress"
                ]),
                createVNode(_component_ArticleRelatedPosts, { posts: unref(relatedPosts) }, null, 8, ["posts"]),
                createVNode(_component_SidebarReadingHistoryCard),
                createVNode(_component_AboutDonateCard)
              ];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_SidebarRightSidebar, null, {
            default: withCtx(() => [
              createVNode(_component_ArticleTableOfContents, {
                items: unref(tocItems),
                "active-id": unref(activeId),
                progress: unref(progress)
              }, null, 8, [
                "items",
                "active-id",
                "progress"
              ]),
              createVNode(_component_ArticleRelatedPosts, { posts: unref(relatedPosts) }, null, 8, ["posts"]),
              createVNode(_component_SidebarReadingHistoryCard),
              createVNode(_component_AboutDonateCard)
            ]),
            _: 1
          })];
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/articles/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = /* @__PURE__ */ _plugin_vue_export_helper_default(_id__vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ee62aa6c"]]);

export { _id__default as default };
//# sourceMappingURL=_id_-CdsZDfj1.mjs.map
