import { _ as _plugin_vue_export_helper_default, u as useI18n, w as usePageSeo, b as useCurrentUser, a7 as useAsyncData, A as useSiteTimeZone, B as siteDayKey, x as components_default, s as ssrRenderList$1, j as useToast, N as NuxtLink, D as formatDate, F as siteYearMonth, E as dayStreak } from '../virtual/entry.mjs';
import { r as resolveScrollRoot, s as scrollToRoot } from './scrollRoot-CUX1I2dM.mjs';
import { u as useModalFocus } from './useModalFocus-C_X7mrXZ.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { u as useLoginDrawer } from './useLoginDrawer-D_vXOOgP.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { u as useGuestIdentity } from './useGuestIdentity-6neTds_8.mjs';
import { P as PageFrame_default } from './PageFrame-DQ7VBdN0.mjs';
import { T as ThemeSidebarPortal_default, R as RightSidebar_default } from './RightSidebar-B-N1roQF.mjs';
import { G as GuestIdentityModal_default } from './GuestIdentityModal-CW5hBZuq.mjs';
import { u as useFlashNotes, c as commentSubmittedMessage, F as FlashNoteCard_default } from './useFlashNotes-GkmfYu3t.mjs';
import { M as MediaWorkspace_default } from './MediaWorkspace-ODq7lMYB.mjs';
import { m as markdownPlainText } from './markdownPlainText-DkJ2qSCo.mjs';
import { defineComponent, ref, computed, withAsyncContext, watch, mergeProps, withCtx, unref, createVNode, isRef, openBlock, createBlock, createCommentVNode, createTextVNode, toDisplayString, nextTick, useModel, mergeModels, toRef, onScopeDispose, useId, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttrs, ssrRenderAttr, ssrRenderClass, ssrRenderStyle, ssrRenderTeleport, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { useIntersectionObserver } from '@vueuse/core';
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
import './useScrollProgress-DUwQDofy.mjs';
import './ImageFrame-CjeLd5cK.mjs';
import './flashMarkdown-BX5DFl7u.mjs';
import './markdownLinks-CCfCTadL.mjs';
import './markdownTaskLabels-DNz5b6Nx.mjs';
import 'markdown-it-task-lists';
import './MarkdownImages-Kj2hnV4c.mjs';
import './useVisitorSubmissionForm-0APDH4Rq.mjs';
import './useLazyLightBox-BAbju815.mjs';
import './mock-DIVmYxG-.mjs';
import './useFlashRepository-BuOn7jTu.mjs';
import './apiError-ow5lDKtu.mjs';

var FlashPageHeader_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "FlashPageHeader",
  __ssrInlineRender: true,
  props: {
    isLoggedIn: { type: Boolean },
    showArchive: { type: Boolean },
    searchExpanded: { type: Boolean },
    searchQuery: {},
    debouncedQuery: {},
    resultCount: {}
  },
  emits: [
    "toggle-archive",
    "update:searchExpanded",
    "update:searchQuery",
    "close-search"
  ],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const searchInputRef = ref(null);
    ref(null);
    watch(() => props.searchExpanded, (expanded) => {
      if (expanded) nextTick(() => searchInputRef.value?.focus());
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "main-content__header" }, _attrs))} data-v-f551b330><div class="page-title" data-v-f551b330><div class="page-title__icon-wrap" aria-hidden="true" data-v-f551b330>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:zap",
        size: "18"
      }, null, _parent));
      _push(`</div><div class="page-title__text" data-v-f551b330><h1 class="page-title__heading" data-v-f551b330>${ssrInterpolate(_ctx.$t("flash-moment.flash.title"))}</h1><p class="page-title__sub" data-v-f551b330>${ssrInterpolate(__props.isLoggedIn ? _ctx.$t("flash-moment.flash.subOwner") : _ctx.$t("flash-moment.flash.subGuest"))}</p></div></div><div class="page-actions" data-v-f551b330>`);
      if (__props.isLoggedIn) {
        _push(`<button type="button" class="${ssrRenderClass([{ "is-active": __props.showArchive }, "flash-page__search-toggle"])}"${ssrRenderAttr("aria-label", __props.showArchive ? _ctx.$t("flash-moment.flash.backToMain") : _ctx.$t("flash-moment.flash.openArchive"))} data-v-f551b330>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: __props.showArchive ? "lucide:archive-restore" : "lucide:archive",
          size: "16"
        }, null, _parent));
        _push(`<span data-v-f551b330>${ssrInterpolate(__props.showArchive ? _ctx.$t("flash-moment.flash.backToMain") : _ctx.$t("flash-moment.flash.archive"))}</span></button>`);
      } else _push(`<!---->`);
      _push(`<button type="button" class="${ssrRenderClass([{ "is-active": __props.searchExpanded }, "flash-page__search-toggle"])}"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.flash.searchToggle"))}${ssrRenderAttr("aria-expanded", __props.searchExpanded)} aria-controls="flash-search" data-v-f551b330>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:search",
        size: "16"
      }, null, _parent));
      _push(`<span data-v-f551b330>${ssrInterpolate(_ctx.$t("flash-moment.flash.search"))}</span></button></div>`);
      if (__props.searchExpanded) {
        _push(`<div class="flash-page__search-bar" data-v-f551b330>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:search",
          size: "13",
          class: "flash-page__search-icon"
        }, null, _parent));
        _push(`<input id="flash-search"${ssrRenderAttr("value", __props.searchQuery)}${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.flash.searchInput"))} type="text" class="flash-page__search-input"${ssrRenderAttr("placeholder", _ctx.$t("flash-moment.flash.searchPlaceholder"))} data-v-f551b330>`);
        if (__props.debouncedQuery) _push(`<span class="flash-page__search-count" data-v-f551b330>${ssrInterpolate(_ctx.$t("flash-moment.flash.resultCount", { count: __props.resultCount }, __props.resultCount))}</span>`);
        else _push(`<!---->`);
        _push(`<button type="button" class="flash-page__filter-clear"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.flash.closeSearch"))} data-v-f551b330>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:x",
          size: "16"
        }, null, _parent));
        _push(`</button></div>`);
      } else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$12 = FlashPageHeader_vue_vue_type_script_setup_true_lang_default.setup;
FlashPageHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/flash/FlashPageHeader.vue");
  return _sfc_setup$12 ? _sfc_setup$12(props, ctx) : void 0;
};
var FlashPageHeader_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(FlashPageHeader_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-f551b330"]]), { __name: "FlashPageHeader" });
var FlashPageFilters_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "FlashPageFilters",
  __ssrInlineRender: true,
  props: {
    isLoggedIn: { type: Boolean },
    typeFilter: {},
    typeTabs: {},
    activeTag: {},
    selectedDate: {},
    debouncedQuery: {},
    filterSummary: {},
    resultCount: {}
  },
  emits: [
    "update:typeFilter",
    "login",
    "clear-filters"
  ],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(_attrs)} data-v-03965592><div class="flash-page__type-tabs" role="group"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.flash.typeGroup"))} data-v-03965592><button type="button" class="${ssrRenderClass([{ "is-active": __props.typeFilter === null }, "flash-page__type-tab"])}"${ssrRenderAttr("aria-pressed", __props.typeFilter === null)} data-v-03965592>${ssrInterpolate(_ctx.$t("flash-moment.flash.all"))}</button><!--[-->`);
      ssrRenderList$1(__props.typeTabs, (tab) => {
        _push(`<button type="button" class="${ssrRenderClass([{ "is-active": __props.typeFilter === tab.id }, "flash-page__type-tab"])}"${ssrRenderAttr("data-type", tab.id)}${ssrRenderAttr("aria-pressed", __props.typeFilter === tab.id)} data-v-03965592>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: tab.icon,
          size: "12"
        }, null, _parent));
        _push(` ${ssrInterpolate(tab.label)}</button>`);
      });
      _push(`<!--]--></div>`);
      if (!__props.isLoggedIn) {
        _push(`<button type="button" class="flash-page__guest-banner" data-v-03965592>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:eye",
          size: "14",
          class: "flash-page__guest-banner-icon"
        }, null, _parent));
        _push(`<span class="flash-page__guest-banner-text" data-v-03965592>${ssrInterpolate(_ctx.$t("flash-moment.flash.guestBanner"))}</span><span class="flash-page__guest-banner-cta" data-v-03965592>${ssrInterpolate(_ctx.$t("flash-moment.flash.loginNow"))} `);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:arrow-right",
          size: "12"
        }, null, _parent));
        _push(`</span></button>`);
      } else _push(`<!---->`);
      if (__props.activeTag || __props.selectedDate || __props.debouncedQuery || __props.typeFilter) {
        _push(`<div class="flash-page__filter-bar" data-v-03965592><span class="flash-page__filter-label" role="status" data-v-03965592>${ssrInterpolate(_ctx.$t("flash-moment.flash.filterCurrent", { summary: __props.filterSummary }))} \xB7 ${ssrInterpolate(_ctx.$t("flash-moment.flash.resultCount", { count: __props.resultCount }, __props.resultCount))}</span><button type="button" class="flash-page__filter-clear" data-v-03965592>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:x",
          size: "12"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("flash-moment.flash.clearFilters"))}</button></div>`);
      } else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$11 = FlashPageFilters_vue_vue_type_script_setup_true_lang_default.setup;
FlashPageFilters_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/flash/FlashPageFilters.vue");
  return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
var FlashPageFilters_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(FlashPageFilters_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-03965592"]]), { __name: "FlashPageFilters" });
var FlashNoteList_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "FlashNoteList",
  __ssrInlineRender: true,
  props: {
    notes: {},
    loading: { type: Boolean },
    errorMessage: {},
    emptyMessage: {},
    pendingIds: {},
    citedIds: {},
    readOnly: { type: Boolean },
    currentUserId: {},
    guestId: {},
    highlightedId: {},
    hasMore: { type: Boolean },
    morePending: { type: Boolean },
    moreError: {}
  },
  emits: [
    "retry",
    "more",
    "remove",
    "edit",
    "toggle-like",
    "set-pinned",
    "set-archived",
    "add-comment",
    "remove-comment",
    "tag-click"
  ],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const sentinelRef = ref(null);
    const endRef = ref(null);
    const hydrated = ref(false);
    const retryingMore = ref(false);
    const showMoreFeedback = computed(() => !!props.moreError || retryingMore.value);
    function requestMore() {
      if (!props.morePending) emit("more");
    }
    function retryMore() {
      if (props.morePending) return;
      retryingMore.value = true;
      requestMore();
    }
    watch(() => props.morePending, (pending, previous) => {
      if (!pending && previous) retryingMore.value = false;
    }, { flush: "sync" });
    watch([() => props.hasMore, showMoreFeedback], async () => {
      if (!sentinelRef.value?.contains((void 0).activeElement)) return;
      await nextTick();
      (sentinelRef.value?.querySelector("button") ?? endRef.value)?.focus({ preventScroll: true });
    }, { flush: "pre" });
    useIntersectionObserver(sentinelRef, (entries) => {
      if (entries.some((entry) => entry.isIntersecting) && hydrated.value && props.hasMore && !props.morePending && !props.moreError && !props.loading) emit("more");
    }, { rootMargin: "200px" });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_Icon = components_default;
      const _component_FlashNoteCard = FlashNoteCard_default;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "flash-note-list",
        "aria-busy": __props.loading || __props.morePending
      }, _attrs))} data-v-b81548a4>`);
      if (__props.loading || __props.errorMessage) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        pending: __props.loading,
        compact: __props.notes.length > 0,
        title: __props.errorMessage || _ctx.$t("flash-moment.noteList.loading"),
        description: __props.notes.length ? _ctx.$t("flash-moment.noteList.staleDesc") : void 0,
        onRetry: ($event) => _ctx.$emit("retry")
      }, null, _parent));
      else _push(`<!---->`);
      if (!__props.loading && !__props.errorMessage && __props.notes.length === 0) {
        _push(`<div class="flash-note-list__empty" data-v-b81548a4>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:zap-off",
          size: "24"
        }, null, _parent));
        _push(`<span data-v-b81548a4>${ssrInterpolate(__props.emptyMessage || (__props.readOnly ? _ctx.$t("flash-moment.noteList.emptyGuest") : _ctx.$t("flash-moment.noteList.emptyOwner")))}</span></div>`);
      } else _push(`<!---->`);
      if (__props.notes.length) {
        _push(`<div class="flash-note-list__masonry" data-v-b81548a4><!--[-->`);
        ssrRenderList$1(__props.notes, (note) => {
          _push(ssrRenderComponent(_component_FlashNoteCard, {
            key: note.id,
            note,
            cited: __props.citedIds?.includes(note.id),
            highlighted: note.id === __props.highlightedId,
            "read-only": __props.readOnly,
            busy: __props.pendingIds?.includes(note.id),
            "current-user-id": __props.currentUserId,
            "guest-id": __props.guestId,
            onRemove: ($event) => _ctx.$emit("remove", $event),
            onEdit: ($event) => _ctx.$emit("edit", note),
            onToggleLike: ($event) => _ctx.$emit("toggle-like", $event),
            onSetPinned: ($event) => _ctx.$emit("set-pinned", $event),
            onSetArchived: ($event) => _ctx.$emit("set-archived", $event),
            onAddComment: ($event) => _ctx.$emit("add-comment", $event),
            onRemoveComment: ($event) => _ctx.$emit("remove-comment", $event),
            onTagClick: ($event) => _ctx.$emit("tag-click", $event)
          }, null, _parent));
        });
        _push(`<!--]--></div>`);
      } else _push(`<!---->`);
      if (__props.notes.length && __props.hasMore) {
        _push(`<div class="flash-note-list__more" data-v-b81548a4>`);
        if (unref(showMoreFeedback)) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
          compact: "",
          pending: __props.morePending,
          title: _ctx.$t("flash-moment.noteList.moreFailed"),
          description: __props.moreError || _ctx.$t("flash-moment.noteList.moreFailedDesc"),
          onRetry: retryMore
        }, null, _parent));
        else {
          _push(`<button type="button" class="flash-note-list__more-button"${ssrRenderAttr("aria-busy", __props.morePending)}${ssrIncludeBooleanAttr(!unref(hydrated)) ? " disabled" : ""}${ssrRenderAttr("aria-disabled", __props.morePending)} data-v-b81548a4>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:chevrons-down",
            size: "14",
            "aria-hidden": "true"
          }, null, _parent));
          _push(` ${ssrInterpolate(__props.morePending ? _ctx.$t("flash-moment.noteList.morePending") : _ctx.$t("flash-moment.noteList.more"))}</button>`);
        }
        _push(`</div>`);
      } else if (__props.notes.length && !__props.loading && !__props.errorMessage) _push(`<div class="flash-note-list__end" tabindex="-1" data-v-b81548a4><span class="flash-note-list__end-line" aria-hidden="true" data-v-b81548a4></span><span class="flash-note-list__end-text" data-v-b81548a4>${ssrInterpolate(_ctx.$t("flash-moment.noteList.end"))}</span><span class="flash-note-list__end-line" aria-hidden="true" data-v-b81548a4></span></div>`);
      else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$10 = FlashNoteList_vue_vue_type_script_setup_true_lang_default.setup;
FlashNoteList_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/flash/FlashNoteList.vue");
  return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
var FlashNoteList_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(FlashNoteList_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b81548a4"]]), { __name: "FlashNoteList" });
var FlashEditorHeader_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "FlashEditorHeader",
  __ssrInlineRender: true,
  props: {
    mood: {},
    moods: {},
    count: {},
    maxLength: {}
  },
  emits: ["update:mood"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "fed__header" }, _attrs))} data-v-2cc1b275><div class="fed__moods" role="group"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.editor.typeGroup"))} data-v-2cc1b275><!--[-->`);
      ssrRenderList$1(__props.moods, (m) => {
        _push(`<button type="button" class="${ssrRenderClass([{ "fed__mood--active": __props.mood === m.id }, "fed__mood"])}"${ssrRenderAttr("aria-pressed", __props.mood === m.id)} data-v-2cc1b275>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: m.icon,
          size: "13"
        }, null, _parent));
        _push(` ${ssrInterpolate(m.label)}</button>`);
      });
      _push(`<!--]--></div><span class="${ssrRenderClass([{ "fed__count--warn": __props.count > __props.maxLength * 0.9 }, "fed__count"])}" data-v-2cc1b275>${ssrInterpolate(__props.count)} / ${ssrInterpolate(__props.maxLength)}</span></header>`);
    };
  }
});
var _sfc_setup$9 = FlashEditorHeader_vue_vue_type_script_setup_true_lang_default.setup;
FlashEditorHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/flash/FlashEditorHeader.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var FlashEditorHeader_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(FlashEditorHeader_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-2cc1b275"]]), { __name: "FlashEditorHeader" });
var FlashEditorImages_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "FlashEditorImages",
  __ssrInlineRender: true,
  props: {
    show: { type: Boolean },
    inputId: {},
    modelValue: {},
    images: {}
  },
  emits: ["update:modelValue", "blur"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      if (__props.show) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "fed__images" }, _attrs))} data-v-e1a7e07f><label class="fed__images-label"${ssrRenderAttr("for", __props.inputId)} data-v-e1a7e07f>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:image",
          size: "12"
        }, null, _parent));
        _push(`<span data-v-e1a7e07f>${ssrInterpolate(_ctx.$t("flash-moment.editor.imageUrlsLabel"))}</span></label><textarea${ssrRenderAttr("id", __props.inputId)} rows="3" class="fed__images-input" placeholder="https://example.com/photo.jpg" data-v-e1a7e07f>${ssrInterpolate(__props.modelValue)}</textarea>`);
        if (__props.images.length > 0) {
          _push(`<div class="fed__images-thumbs" data-v-e1a7e07f><!--[-->`);
          ssrRenderList$1(__props.images, (img, idx) => {
            _push(`<span class="fed__images-thumb" data-v-e1a7e07f><img${ssrRenderAttr("src", img)} alt="" data-v-e1a7e07f></span>`);
          });
          _push(`<!--]--></div>`);
        } else _push(`<!---->`);
        _push(`</div>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$8 = FlashEditorImages_vue_vue_type_script_setup_true_lang_default.setup;
FlashEditorImages_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/flash/FlashEditorImages.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var FlashEditorImages_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(FlashEditorImages_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e1a7e07f"]]), { __name: "FlashEditorImages" });
var FlashEditorToolbar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "FlashEditorToolbar",
  __ssrInlineRender: true,
  props: {
    canSubmit: { type: Boolean },
    submitting: { type: Boolean },
    imagesCount: {},
    showImageInput: { type: Boolean },
    showTagInput: { type: Boolean },
    tagDraft: {}
  },
  emits: [
    "insert-wrap",
    "insert-prefix",
    "tag-click",
    "image-click",
    "submit",
    "update:tagDraft",
    "commit-tag",
    "tag-blur"
  ],
  setup(__props, { expose: __expose, emit: __emit }) {
    const tagInputRef = ref(null);
    __expose({ focusTagInput: () => tagInputRef.value?.focus() });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "fed__footer" }, _attrs))} data-v-391a2c6a><div class="fed__tools" data-v-391a2c6a><button type="button" class="fed__tool"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.editor.bold"))} data-v-391a2c6a>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:bold",
        size: "14"
      }, null, _parent));
      _push(`</button><button type="button" class="fed__tool"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.editor.italic"))} data-v-391a2c6a>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:italic",
        size: "14"
      }, null, _parent));
      _push(`</button><button type="button" class="fed__tool"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.editor.list"))} data-v-391a2c6a>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:list",
        size: "14"
      }, null, _parent));
      _push(`</button><button type="button" class="fed__tool"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.editor.todo"))} data-v-391a2c6a>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:check-square",
        size: "14"
      }, null, _parent));
      _push(`</button><button type="button" class="fed__tool"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.editor.quote"))} data-v-391a2c6a>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:quote",
        size: "14"
      }, null, _parent));
      _push(`</button><button type="button" class="fed__tool"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.editor.code"))} data-v-391a2c6a>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:code",
        size: "14"
      }, null, _parent));
      _push(`</button><span class="fed__tool-divider" aria-hidden="true" data-v-391a2c6a></span><button type="button" class="fed__tool"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.editor.addTag"))} data-v-391a2c6a>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:hash",
        size: "14"
      }, null, _parent));
      _push(`</button><button type="button" class="${ssrRenderClass([{ "fed__tool--active": __props.showImageInput || __props.imagesCount > 0 }, "fed__tool"])}"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.editor.imagesAria", { count: __props.imagesCount }))}${ssrRenderAttr("title", _ctx.$t("flash-moment.editor.imagesTitle", { count: __props.imagesCount }))} data-v-391a2c6a>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:paperclip",
        size: "14"
      }, null, _parent));
      if (__props.imagesCount > 0) _push(`<span class="fed__tool-count" data-v-391a2c6a>${ssrInterpolate(__props.imagesCount)}</span>`);
      else _push(`<!---->`);
      _push(`</button><button type="button" class="fed__tool"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.editor.emojiAria"))}${ssrRenderAttr("title", _ctx.$t("flash-moment.editor.emojiTitle"))} disabled data-v-391a2c6a>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:smile",
        size: "14"
      }, null, _parent));
      _push(`</button></div><div class="fed__publish" data-v-391a2c6a><input${ssrRenderAttr("value", __props.tagDraft)} type="text"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.editor.newTag"))} class="fed__tag-input"${ssrRenderAttr("placeholder", _ctx.$t("flash-moment.editor.newTagPlaceholder"))} maxlength="20" style="${ssrRenderStyle(__props.showTagInput ? null : { display: "none" })}" data-v-391a2c6a><button type="button" class="fed__tool fed__tool--text"${ssrIncludeBooleanAttr(!__props.canSubmit) ? " disabled" : ""} data-v-391a2c6a>${ssrInterpolate(_ctx.$t("flash-moment.editor.saveDraft"))}</button><button type="button" class="fed__submit"${ssrRenderAttr("aria-busy", __props.submitting)}${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.editor.publishAria"))} aria-keyshortcuts="Control+Enter Meta+Enter"${ssrIncludeBooleanAttr(!__props.canSubmit) ? " disabled" : ""} data-v-391a2c6a>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:send-horizontal",
        size: "13"
      }, null, _parent));
      _push(`<span data-v-391a2c6a>${ssrInterpolate(_ctx.$t("flash-moment.editor.publish"))}</span><kbd class="fed__kbd" aria-hidden="true" data-v-391a2c6a>Ctrl/\u2318\u21B5</kbd></button></div></footer>`);
    };
  }
});
var _sfc_setup$7 = FlashEditorToolbar_vue_vue_type_script_setup_true_lang_default.setup;
FlashEditorToolbar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/flash/FlashEditorToolbar.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var FlashEditorToolbar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(FlashEditorToolbar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-391a2c6a"]]), { __name: "FlashEditorToolbar" });
var MediaPicker_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MediaPicker",
  __ssrInlineRender: true,
  props: /* @__PURE__ */ mergeModels({ multiple: {
    type: Boolean,
    default: false
  } }, {
    "open": {
      type: Boolean,
      required: true
    },
    "openModifiers": {}
  }),
  emits: /* @__PURE__ */ mergeModels(["selected", "multiSelected"], ["update:open"]),
  setup(__props, { emit: __emit }) {
    const open = useModel(__props, "open");
    const props = __props;
    const emit = __emit;
    const dialog = ref(null);
    const busy = ref(false);
    const picked = ref([]);
    const { t } = useI18n();
    watch(open, async (value) => {
      await nextTick();
      if (value && !dialog.value?.open) dialog.value?.showModal();
      else if (!value) dialog.value?.close();
      if (value) picked.value = [];
    }, { immediate: true });
    function toggle(asset) {
      const index = picked.value.findIndex((item) => item.id === asset.id);
      if (index >= 0) picked.value.splice(index, 1);
      else picked.value.push(asset);
    }
    function select(asset) {
      if (busy.value) return;
      if (props.multiple) {
        toggle(asset);
        return;
      }
      emit("selected", asset);
      open.value = false;
      dialog.value?.close();
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminMediaWorkspace = MediaWorkspace_default;
      _push(`<dialog${ssrRenderAttrs(mergeProps({
        ref_key: "dialog",
        ref: dialog,
        class: "media-picker",
        "aria-labelledby": "media-picker-title"
      }, _attrs))} data-v-8a93f9fd><header class="media-picker__toolbar" data-v-8a93f9fd><h2 id="media-picker-title" data-v-8a93f9fd>${ssrInterpolate(_ctx.$t("admin-media.mediaPicker.title"))}</h2><button type="button" data-v-8a93f9fd>${ssrInterpolate(_ctx.$t("admin-media.mediaPicker.close"))}</button></header>`);
      if (open.value) _push(ssrRenderComponent(_component_AdminMediaWorkspace, {
        selectable: "",
        onSelected: select,
        onBusy: ($event) => busy.value = $event
      }, null, _parent));
      else _push(`<!---->`);
      if (__props.multiple) {
        _push(`<footer class="media-picker__footer" data-v-8a93f9fd>`);
        if (unref(picked).length) {
          _push(`<ul class="media-picker__picked" data-v-8a93f9fd><!--[-->`);
          ssrRenderList$1(unref(picked), (asset) => {
            _push(`<li data-v-8a93f9fd><span data-v-8a93f9fd>${ssrInterpolate(asset.name)}</span><button type="button"${ssrIncludeBooleanAttr(unref(busy)) ? " disabled" : ""} data-v-8a93f9fd>${ssrInterpolate(_ctx.$t("admin-media.mediaPicker.removePicked"))}</button></li>`);
          });
          _push(`<!--]--></ul>`);
        } else _push(`<p class="media-picker__hint" data-v-8a93f9fd>${ssrInterpolate(_ctx.$t("admin-media.mediaPicker.multipleHint"))}</p>`);
        _push(`<div class="media-picker__actions" data-v-8a93f9fd><button type="button" class="admin-btn admin-btn--primary"${ssrIncludeBooleanAttr(unref(busy) || !unref(picked).length) ? " disabled" : ""} data-v-8a93f9fd>${ssrInterpolate(_ctx.$t("admin-media.mediaPicker.confirmMultiple", { count: unref(picked).length }))}</button><button type="button" class="admin-btn admin-btn--ghost"${ssrIncludeBooleanAttr(unref(busy) || !unref(picked).length) ? " disabled" : ""} data-v-8a93f9fd>${ssrInterpolate(_ctx.$t("admin-media.mediaPicker.clearPicked"))}</button></div></footer>`);
      } else _push(`<!---->`);
      _push(`</dialog>`);
    };
  }
});
var _sfc_setup$6 = MediaPicker_vue_vue_type_script_setup_true_lang_default.setup;
MediaPicker_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/MediaPicker.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var MediaPicker_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MediaPicker_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-8a93f9fd"]]), { __name: "AdminMediaPicker" });
function validateFlashImageUrls(input) {
  const list = input.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  const unique = Array.from(new Set(list));
  if (unique.length > 9 || unique.some((value) => {
    try {
      if (/^\/api\/v1\/media\/[0-9a-f-]{36}\.webp$/.test(value)) return false;
      const url = new URL(value);
      return !["http:", "https:"].includes(url.protocol) || !!url.username || !!url.password;
    } catch {
      return true;
    }
  })) return {
    valid: false,
    images: []
  };
  return {
    valid: true,
    images: unique
  };
}
function validateFlashTag(tag, existingTags) {
  if (!tag) return true;
  if (tag.length > 64 || existingTags.length >= 20 && !existingTags.includes(tag)) return false;
  return true;
}
var placeholderKeyByMood = {
  idea: "flash-moment.editor.placeholderIdea",
  todo: "flash-moment.editor.placeholderTodo",
  memo: "flash-moment.editor.placeholderMemo"
};
function useFlashEditorForm(options) {
  const { initial, maxLength, submitting, textareaRef, emitSubmit, emitDirty } = options;
  const { t } = useI18n();
  const content = ref(initial.value?.content ?? "");
  const validationError = ref("");
  const tags = ref([...initial.value?.tags ?? []]);
  const tagDraft = ref("");
  const focused = ref(false);
  const mood = ref(initial.value?.type ?? "idea");
  const showTagInput = ref(false);
  const showImageInput = ref(false);
  const imageInput = ref("");
  const images = ref([...initial.value?.images ?? []]);
  const mediaOpen = ref(false);
  const imageInputId = useId();
  const expanded = ref(false);
  const placeholder = computed(() => t(placeholderKeyByMood[mood.value]));
  const canSubmit = computed(() => content.value.trim().length > 0 && content.value.length <= maxLength.value && !submitting.value);
  watch([
    focused,
    () => content.value.length > 0,
    () => tags.value.length > 0
  ], ([f, hasContent, hasTags]) => {
    if (f || hasContent || hasTags) expanded.value = true;
  });
  function onEditorKeydown(event) {
    if (!event.isComposing && event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      submit(false);
    }
  }
  function selectMedia(asset) {
    if (images.value.length >= 9 && !images.value.includes(asset.url)) {
      validationError.value = t("flash-moment.editor.tooManyImages");
      return;
    }
    if (!images.value.includes(asset.url)) images.value.push(asset.url);
    imageInput.value = images.value.join("\n");
    showImageInput.value = true;
  }
  function toggleExpand() {
    expanded.value = !expanded.value;
    if (expanded.value) nextTick(() => textareaRef.value?.focus());
  }
  function commitTag() {
    const tag = tagDraft.value.trim().replace(/^#/, "");
    if (!tag) return true;
    if (!validateFlashTag(tag, tags.value)) {
      validationError.value = t("flash-moment.editor.tagLimit");
      return false;
    }
    if (!tags.value.includes(tag)) tags.value.push(tag);
    tagDraft.value = "";
    validationError.value = "";
    return true;
  }
  function removeTag(t2) {
    tags.value = tags.value.filter((x) => x !== t2);
  }
  function onTagButtonClick() {
    showTagInput.value = true;
  }
  function onTagInputBlur() {
    if (tagDraft.value.trim() && !commitTag()) return;
    showTagInput.value = false;
  }
  function onImageButtonClick() {
    if (showImageInput.value && !commitImages()) return;
    showImageInput.value = !showImageInput.value;
    if (showImageInput.value && images.value.length > 0 && !imageInput.value) imageInput.value = images.value.join("\n");
  }
  function commitImages() {
    const result = validateFlashImageUrls(imageInput.value);
    if (!result.valid) {
      validationError.value = t("flash-moment.editor.invalidImages");
      return false;
    }
    images.value = result.images;
    validationError.value = "";
    return true;
  }
  function insertWrap(left, right) {
    const el = textareaRef.value;
    if (!el) return;
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;
    const before = content.value.slice(0, start);
    const sel = content.value.slice(start, end);
    const after = content.value.slice(end);
    const filler = sel || t("flash-moment.editor.wrapFiller");
    content.value = `${before}${left}${filler}${right}${after}`;
    nextTick(() => {
      el.focus();
      const cursor = before.length + left.length + filler.length;
      el.setSelectionRange(cursor, cursor);
    });
  }
  function insertPrefix(prefix) {
    const el = textareaRef.value;
    if (!el) return;
    const start = el.selectionStart ?? 0;
    const before = content.value.slice(0, start);
    const after = content.value.slice(start);
    const lineStart = before.lastIndexOf("\n") + 1;
    content.value = `${before.slice(0, lineStart)}${prefix}${before.slice(lineStart)}${after}`;
    nextTick(() => {
      el.focus();
      const cursor = start + prefix.length;
      el.setSelectionRange(cursor, cursor);
    });
  }
  function submit(asDraft = false) {
    if (!canSubmit.value) return;
    if (tagDraft.value.trim() && !commitTag()) return;
    if (showImageInput.value && !commitImages()) return;
    emitSubmit({
      content: content.value.trim(),
      isDraft: asDraft,
      tags: [...tags.value],
      type: mood.value,
      images: images.value.length > 0 ? [...images.value] : void 0
    });
  }
  const initialState = JSON.stringify([
    content.value,
    tags.value,
    images.value,
    mood.value
  ]);
  watch([
    content,
    tags,
    images,
    mood,
    tagDraft,
    imageInput
  ], () => emitDirty(!!tagDraft.value.trim() || showImageInput.value && imageInput.value.trim() !== images.value.join("\n") || JSON.stringify([
    content.value,
    tags.value,
    images.value,
    mood.value
  ]) !== initialState), { deep: true });
  return {
    content,
    validationError,
    tags,
    tagDraft,
    focused,
    mood,
    showTagInput,
    showImageInput,
    imageInput,
    images,
    mediaOpen,
    imageInputId,
    expanded,
    placeholder,
    canSubmit,
    onEditorKeydown,
    selectMedia,
    toggleExpand,
    commitTag,
    removeTag,
    onTagButtonClick,
    onTagInputBlur,
    onImageButtonClick,
    commitImages,
    insertWrap,
    insertPrefix,
    submit
  };
}
var FlashEditor_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "FlashEditor",
  __ssrInlineRender: true,
  props: {
    submitting: {
      type: Boolean,
      default: false
    },
    initial: { default: null },
    maxLength: { default: 500 }
  },
  emits: ["submit", "dirty"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { t } = useI18n();
    const moods = computed(() => [
      {
        id: "idea",
        icon: "lucide:lightbulb",
        label: t("flash-moment.flashType.idea")
      },
      {
        id: "todo",
        icon: "lucide:check-circle",
        label: t("flash-moment.flashType.todo")
      },
      {
        id: "memo",
        icon: "lucide:file-text",
        label: t("flash-moment.flashType.memo")
      }
    ]);
    const textareaRef = ref(null);
    const { content, validationError, tags, tagDraft, focused, mood, showTagInput, showImageInput, imageInput, images, mediaOpen, imageInputId, expanded, placeholder, canSubmit, selectMedia, commitTag, onTagButtonClick, onTagInputBlur, onImageButtonClick, commitImages, insertWrap, insertPrefix, submit } = useFlashEditorForm({
      initial: toRef(props, "initial"),
      maxLength: toRef(props, "maxLength"),
      submitting: toRef(props, "submitting"),
      textareaRef,
      emitSubmit: (draft) => emit("submit", draft),
      emitDirty: (dirty) => emit("dirty", dirty)
    });
    __expose({ focus: () => textareaRef.value?.focus() });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_FlashEditorHeader = FlashEditorHeader_default;
      const _component_Icon = components_default;
      const _component_FlashEditorImages = FlashEditorImages_default;
      const _component_FlashEditorToolbar = FlashEditorToolbar_default;
      const _component_AdminMediaPicker = MediaPicker_default;
      _push(`<!--[--><div class="${ssrRenderClass([{
        "fed--compact": !unref(expanded),
        "fed--focused": unref(focused)
      }, "fed"])}" data-v-5c82ae6a><fieldset class="fed__fieldset"${ssrIncludeBooleanAttr(__props.submitting) ? " disabled" : ""} data-v-5c82ae6a>`);
      if (unref(validationError)) _push(`<p role="alert" data-v-5c82ae6a>${ssrInterpolate(unref(validationError))}</p>`);
      else _push(`<!---->`);
      _push(ssrRenderComponent(_component_FlashEditorHeader, {
        style: unref(expanded) ? null : { display: "none" },
        mood: unref(mood),
        "onUpdate:mood": ($event) => isRef(mood) ? mood.value = $event : null,
        moods: unref(moods),
        count: unref(content).length,
        "max-length": __props.maxLength
      }, null, _parent));
      _push(`<div class="fed__editor-wrap" data-v-5c82ae6a><textarea class="fed__textarea"${ssrRenderAttr("placeholder", unref(placeholder))}${ssrRenderAttr("rows", unref(expanded) ? 4 : 1)}${ssrRenderAttr("maxlength", __props.maxLength)}${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.editor.content"))} data-v-5c82ae6a>${ssrInterpolate(unref(content))}</textarea><button type="button" class="fed__expand-toggle"${ssrRenderAttr("aria-label", unref(expanded) ? _ctx.$t("flash-moment.editor.collapse") : _ctx.$t("flash-moment.editor.expand"))}${ssrRenderAttr("title", unref(expanded) ? _ctx.$t("flash-moment.editor.collapse") : _ctx.$t("flash-moment.editor.expand"))} data-v-5c82ae6a>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: unref(expanded) ? "lucide:minimize-2" : "lucide:maximize-2",
        size: "12"
      }, null, _parent));
      _push(`</button></div>`);
      if (unref(tags).length > 0 || unref(tagDraft)) {
        _push(`<div class="fed__tags" data-v-5c82ae6a><!--[-->`);
        ssrRenderList$1(unref(tags), (tag) => {
          _push(`<span class="fed__tag" data-v-5c82ae6a> #${ssrInterpolate(tag)} <button type="button" class="fed__tag-remove"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.editor.removeTag"))} data-v-5c82ae6a>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            size: "10"
          }, null, _parent));
          _push(`</button></span>`);
        });
        _push(`<!--]--></div>`);
      } else _push(`<!---->`);
      _push(`<button type="button" class="fed__tool fed__tool--text"${ssrIncludeBooleanAttr(__props.submitting || unref(images).length >= 9) ? " disabled" : ""} data-v-5c82ae6a>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:images",
        size: "14"
      }, null, _parent));
      _push(`${ssrInterpolate(_ctx.$t("flash-moment.editor.pickMedia"))}</button>`);
      _push(ssrRenderComponent(_component_FlashEditorImages, {
        modelValue: unref(imageInput),
        "onUpdate:modelValue": ($event) => isRef(imageInput) ? imageInput.value = $event : null,
        show: unref(showImageInput),
        "input-id": unref(imageInputId),
        images: unref(images),
        onBlur: unref(commitImages)
      }, null, _parent));
      _push(ssrRenderComponent(_component_FlashEditorToolbar, {
        "tag-draft": unref(tagDraft),
        "onUpdate:tagDraft": ($event) => isRef(tagDraft) ? tagDraft.value = $event : null,
        "can-submit": unref(canSubmit),
        submitting: __props.submitting,
        "images-count": unref(images).length,
        "show-image-input": unref(showImageInput),
        "show-tag-input": unref(showTagInput),
        onInsertWrap: unref(insertWrap),
        onInsertPrefix: unref(insertPrefix),
        onTagClick: unref(onTagButtonClick),
        onImageClick: unref(onImageButtonClick),
        onCommitTag: unref(commitTag),
        onTagBlur: unref(onTagInputBlur),
        onSubmit: unref(submit)
      }, null, _parent));
      _push(`</fieldset></div>`);
      _push(ssrRenderComponent(_component_AdminMediaPicker, {
        open: unref(mediaOpen),
        "onUpdate:open": ($event) => isRef(mediaOpen) ? mediaOpen.value = $event : null,
        onSelected: unref(selectMedia)
      }, null, _parent));
      _push(`<!--]-->`);
    };
  }
});
var _sfc_setup$5 = FlashEditor_vue_vue_type_script_setup_true_lang_default.setup;
FlashEditor_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/flash/FlashEditor.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var FlashEditor_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(FlashEditor_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-5c82ae6a"]]), { __name: "FlashEditor" });
function buildNoteDateMap(dates) {
  const map = /* @__PURE__ */ new Map();
  dates.forEach(({ date, count }) => {
    const key = date.slice(0, 10);
    map.set(key, (map.get(key) || 0) + count);
  });
  return map;
}
function buildCalendarDays(viewYear, viewMonth, noteDateMap, todayStr) {
  const firstDay = new Date(Date.UTC(viewYear, viewMonth, 1));
  const daysInMonth = new Date(Date.UTC(viewYear, viewMonth + 1, 0)).getUTCDate();
  const startOffset = (firstDay.getUTCDay() + 6) % 7;
  const result = [];
  for (let i = 0; i < startOffset; i++) result.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const isFuture = dateStr > todayStr;
    const noteCount = noteDateMap.get(dateStr) || 0;
    result.push({
      num: d,
      dateStr,
      isToday: dateStr === todayStr,
      hasNote: noteCount > 0,
      isFuture,
      noteCount
    });
  }
  return result;
}
function calculateMonthNoteCount(dates, viewYear, viewMonth) {
  const prefix = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}`;
  return dates.reduce((sum, { date, count }) => date.startsWith(prefix) ? sum + count : sum, 0);
}
function calculateFlashStreak(noteDateMap, today) {
  return dayStreak(noteDateMap.keys(), today);
}
function useFlashCalendarNav(selectedDate) {
  const zone = useSiteTimeZone();
  const current = () => siteYearMonth(Date.now(), zone.value);
  const viewYear = ref(current().year);
  const viewMonth = ref(current().month);
  const today = computed(() => siteDayKey(Date.now(), zone.value));
  watch(() => selectedDate.value, (value) => {
    if (!value) return;
    const date = /* @__PURE__ */ new Date(`${value}T12:00:00Z`);
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) return;
    viewYear.value = date.getUTCFullYear();
    viewMonth.value = date.getUTCMonth();
  }, { immediate: true });
  const monthLabel = computed(() => formatDate(Date.UTC(viewYear.value, viewMonth.value, 1), {
    timeZone: "UTC",
    year: "numeric",
    month: "short"
  }));
  const isCurrentMonth = computed(() => {
    const now = siteYearMonth(Date.now(), zone.value);
    return viewYear.value === now.year && viewMonth.value === now.month;
  });
  function prevMonth() {
    if (viewMonth.value === 0) {
      viewMonth.value = 11;
      viewYear.value--;
    } else viewMonth.value--;
  }
  function nextMonth() {
    if (isCurrentMonth.value) return;
    if (viewMonth.value === 11) {
      viewMonth.value = 0;
      viewYear.value++;
    } else viewMonth.value++;
  }
  function goToday() {
    const now = current();
    viewYear.value = now.year;
    viewMonth.value = now.month;
  }
  return {
    viewYear,
    viewMonth,
    today,
    monthLabel,
    isCurrentMonth,
    prevMonth,
    nextMonth,
    goToday
  };
}
var FlashCalendarCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "FlashCalendarCard",
  __ssrInlineRender: true,
  props: {
    dates: {},
    selectedDate: {}
  },
  emits: ["select-date"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const { t } = useI18n();
    const weekdays = computed(() => [
      "mon",
      "tue",
      "wed",
      "thu",
      "fri",
      "sat",
      "sun"
    ].map((day) => t(`layout.sidebar.calendar.weekdays.${day}`)));
    function dayLabel(dateStr) {
      const [year = 0, month = 1, day = 1] = dateStr.split("-").map(Number);
      return formatDate(Date.UTC(year, month - 1, day), {
        timeZone: "UTC",
        year: "numeric",
        month: "long",
        day: "numeric"
      });
    }
    const { viewYear, viewMonth, today, monthLabel, isCurrentMonth} = useFlashCalendarNav(toRef(props, "selectedDate"));
    const noteDateMap = computed(() => buildNoteDateMap(props.dates));
    const calendarDays = computed(() => buildCalendarDays(viewYear.value, viewMonth.value, noteDateMap.value, today.value));
    const monthNoteCount = computed(() => calculateMonthNoteCount(props.dates, viewYear.value, viewMonth.value));
    const streak = computed(() => calculateFlashStreak(noteDateMap.value, today.value));
    function monthDay(num) {
      return formatDate(Date.UTC(viewYear.value, viewMonth.value, num), {
        timeZone: "UTC",
        month: "short",
        day: "numeric"
      });
    }
    function dayTooltip(day) {
      return t("layout.sidebar.calendar.flashTooltip", {
        date: monthDay(day.num),
        count: day.noteCount
      });
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "card flash-calendar-card" }, _attrs))} data-v-d31f694e><div class="flash-calendar-card__header" data-v-d31f694e><h2 class="flash-calendar-card__title" data-v-d31f694e>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:calendar-days",
        size: "16"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("layout.sidebar.calendar.flashTitle"))}</h2><div class="flash-calendar-card__nav" data-v-d31f694e><button type="button" class="flash-calendar-card__nav-btn"${ssrRenderAttr("aria-label", _ctx.$t("layout.sidebar.calendar.prevMonth"))} data-v-d31f694e>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:chevron-left",
        size: "14"
      }, null, _parent));
      _push(`</button><span class="flash-calendar-card__month" data-v-d31f694e>${ssrInterpolate(unref(monthLabel))}</span><button type="button" class="flash-calendar-card__nav-btn"${ssrIncludeBooleanAttr(unref(isCurrentMonth)) ? " disabled" : ""}${ssrRenderAttr("aria-label", _ctx.$t("layout.sidebar.calendar.nextMonth"))} data-v-d31f694e>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:chevron-right",
        size: "14"
      }, null, _parent));
      _push(`</button></div></div><div class="flash-calendar-card__weekdays" data-v-d31f694e><!--[-->`);
      ssrRenderList$1(unref(weekdays), (wd, index) => {
        _push(`<span class="flash-calendar-card__wd" data-v-d31f694e>${ssrInterpolate(wd)}</span>`);
      });
      _push(`<!--]--></div><div class="flash-calendar-card__grid" data-v-d31f694e><!--[-->`);
      ssrRenderList$1(unref(calendarDays), (day, idx) => {
        _push(`<button type="button"${ssrIncludeBooleanAttr(!day?.hasNote) ? " disabled" : ""}${ssrRenderAttr("aria-hidden", !day || void 0)}${ssrRenderAttr("aria-label", day ? _ctx.$t("layout.sidebar.calendar.flashDayLabel", {
          date: dayLabel(day.dateStr),
          count: day.noteCount
        }) : void 0)}${ssrRenderAttr("aria-pressed", day?.dateStr === __props.selectedDate)} class="${ssrRenderClass([{
          "is-empty": !day,
          "is-today": day?.isToday,
          "has-note": day?.hasNote,
          "is-future": day?.isFuture,
          "is-selected": day?.dateStr === __props.selectedDate
        }, "flash-calendar-card__day"])}"${ssrRenderAttr("data-tooltip", day?.hasNote ? dayTooltip(day) : void 0)} data-v-d31f694e>`);
        if (day) {
          _push(`<!--[-->${ssrInterpolate(day.num)} `);
          if (day.hasNote) _push(`<span class="flash-calendar-card__dot" data-v-d31f694e></span>`);
          else _push(`<!---->`);
          _push(`<!--]-->`);
        } else _push(`<!---->`);
        _push(`</button>`);
      });
      _push(`<!--]--></div><div class="flash-calendar-card__footer" data-v-d31f694e>`);
      if (!unref(isCurrentMonth)) {
        _push(`<button type="button" class="flash-calendar-card__today-btn" data-v-d31f694e>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:calendar-check",
          size: "12"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("layout.sidebar.calendar.today"))}</button>`);
      } else _push(`<!---->`);
      _push(`<div class="flash-calendar-card__footer-right" data-v-d31f694e>`);
      if (unref(streak) > 0) {
        _push(`<span class="flash-calendar-card__streak" data-v-d31f694e>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:flame",
          size: "12",
          class: "flash-calendar-card__streak-icon"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("layout.sidebar.calendar.streak", { count: unref(streak) }))}</span>`);
      } else _push(`<!---->`);
      _push(`<span class="flash-calendar-card__legend" data-v-d31f694e><span class="flash-calendar-card__legend-dot" data-v-d31f694e></span> ${ssrInterpolate(_ctx.$t("layout.sidebar.calendar.flashMonthCount", { count: unref(monthNoteCount) }))}</span></div></div></section>`);
    };
  }
});
var _sfc_setup$4 = FlashCalendarCard_vue_vue_type_script_setup_true_lang_default.setup;
FlashCalendarCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sidebar/FlashCalendarCard.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var FlashCalendarCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(FlashCalendarCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-d31f694e"]]), { __name: "SidebarFlashCalendarCard" });
var FlashTimeCapsuleCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "FlashTimeCapsuleCard",
  __ssrInlineRender: true,
  props: {
    onThisDay: {},
    recollections: {}
  },
  setup(__props) {
    const props = __props;
    const throwback = computed(() => props.onThisDay);
    const randomSeed = ref(0);
    const randomNote = computed(() => {
      if (props.recollections.length === 0) return null;
      const idx = randomSeed.value % props.recollections.length;
      return props.recollections[idx] ?? null;
    });
    const hasContent = computed(() => !!throwback.value || !!randomNote.value);
    function truncate2(s, n) {
      const t = markdownPlainText(s);
      return t.length > n ? `${t.slice(0, n)}\u2026` : t;
    }
    const timeZone = useSiteTimeZone();
    function formatDate2(iso) {
      return siteDayKey(iso, timeZone.value);
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_NuxtLink = NuxtLink;
      if (unref(hasContent)) {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "card flash-capsule-card" }, _attrs))} data-v-c0c4d575><div class="flash-capsule-card__header" data-v-c0c4d575><h2 class="flash-capsule-card__title" data-v-c0c4d575>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:hourglass",
          size: "16"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("layout.sidebar.capsule.title"))}</h2></div>`);
        if (unref(throwback)) {
          _push(`<div class="flash-capsule-card__block" data-v-c0c4d575><div class="flash-capsule-card__label" data-v-c0c4d575>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:calendar-clock",
            size: "12"
          }, null, _parent));
          _push(`<span data-v-c0c4d575>${ssrInterpolate(_ctx.$t("layout.sidebar.capsule.onThisDay"))}</span></div>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/flash/${unref(throwback).id}`,
            class: "flash-capsule-card__item"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(`<p class="flash-capsule-card__excerpt" data-v-c0c4d575${_scopeId}>${ssrInterpolate(truncate2(unref(throwback).content, 60))}</p><span class="flash-capsule-card__meta" data-v-c0c4d575${_scopeId}>${ssrInterpolate(formatDate2(unref(throwback).createdAt))}</span>`);
              else return [createVNode("p", { class: "flash-capsule-card__excerpt" }, toDisplayString(truncate2(unref(throwback).content, 60)), 1), createVNode("span", { class: "flash-capsule-card__meta" }, toDisplayString(formatDate2(unref(throwback).createdAt)), 1)];
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        } else _push(`<!---->`);
        if (unref(randomNote)) {
          _push(`<div class="flash-capsule-card__block" data-v-c0c4d575><div class="flash-capsule-card__label" data-v-c0c4d575>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:shuffle",
            size: "12"
          }, null, _parent));
          _push(`<span data-v-c0c4d575>${ssrInterpolate(_ctx.$t("layout.sidebar.capsule.random"))}</span><button type="button" class="flash-capsule-card__refresh"${ssrRenderAttr("aria-label", _ctx.$t("layout.sidebar.capsule.reroll"))} data-v-c0c4d575>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:refresh-cw",
            size: "11"
          }, null, _parent));
          _push(`</button></div>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/flash/${unref(randomNote).id}`,
            class: "flash-capsule-card__item"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(`<p class="flash-capsule-card__excerpt" data-v-c0c4d575${_scopeId}>${ssrInterpolate(truncate2(unref(randomNote).content, 60))}</p><span class="flash-capsule-card__meta" data-v-c0c4d575${_scopeId}>${ssrInterpolate(formatDate2(unref(randomNote).createdAt))}</span>`);
              else return [createVNode("p", { class: "flash-capsule-card__excerpt" }, toDisplayString(truncate2(unref(randomNote).content, 60)), 1), createVNode("span", { class: "flash-capsule-card__meta" }, toDisplayString(formatDate2(unref(randomNote).createdAt)), 1)];
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        } else _push(`<!---->`);
        _push(`</section>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$3 = FlashTimeCapsuleCard_vue_vue_type_script_setup_true_lang_default.setup;
FlashTimeCapsuleCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sidebar/FlashTimeCapsuleCard.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var FlashTimeCapsuleCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(FlashTimeCapsuleCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-c0c4d575"]]), { __name: "SidebarFlashTimeCapsuleCard" });
var FlashPageSidebar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "FlashPageSidebar",
  __ssrInlineRender: true,
  props: {
    isLoggedIn: { type: Boolean },
    totalCount: {},
    monthlyCount: {},
    aggregatesReady: { type: Boolean },
    overview: {},
    selectedDate: {},
    tagCloud: {},
    activeTag: {}
  },
  emits: [
    "ai-click",
    "select-date",
    "tag-filter"
  ],
  setup(__props) {
    const props = __props;
    function tagFontSize(count) {
      return `${0.7 + count / Math.max(...props.tagCloud.map((t) => t.count), 1) * 0.5}rem`;
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_SidebarFlashCalendarCard = FlashCalendarCard_default;
      const _component_SidebarFlashTimeCapsuleCard = FlashTimeCapsuleCard_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "sidebar-list-group" }, _attrs))} data-v-4c368467><button type="button" class="flash-ai-card" data-v-4c368467>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:sparkles",
        size: "18",
        class: "flash-ai-card__icon"
      }, null, _parent));
      _push(`<div class="flash-ai-card__body" data-v-4c368467><span class="flash-ai-card__title" data-v-4c368467>${ssrInterpolate(_ctx.$t("flash-moment.flash.aiTitle"))}</span><span class="flash-ai-card__desc" data-v-4c368467>${ssrInterpolate(__props.isLoggedIn ? _ctx.$t("flash-moment.flash.aiDescOwner") : _ctx.$t("flash-moment.flash.aiDescGuest"))}</span></div>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:chevron-right",
        size: "14",
        class: "flash-ai-card__arrow"
      }, null, _parent));
      _push(`</button><div class="flash-stat-card" data-v-4c368467><div class="flash-stat-card__row" data-v-4c368467><span class="flash-stat-card__label" data-v-4c368467>${ssrInterpolate(__props.isLoggedIn ? _ctx.$t("flash-moment.flash.statTotal") : _ctx.$t("flash-moment.flash.statOwnerTotal"))}</span><span class="flash-stat-card__value" data-v-4c368467>${ssrInterpolate(__props.totalCount ?? "\u2014")}</span></div><div class="flash-stat-card__divider" data-v-4c368467></div><div class="flash-stat-card__row" data-v-4c368467><span class="flash-stat-card__label" data-v-4c368467>${ssrInterpolate(_ctx.$t("flash-moment.flash.statMonthly"))}</span><span class="flash-stat-card__value" data-v-4c368467>${ssrInterpolate(__props.aggregatesReady ? __props.monthlyCount : "\u2014")}</span></div></div>`);
      if (__props.aggregatesReady && __props.overview) _push(ssrRenderComponent(_component_SidebarFlashCalendarCard, {
        dates: __props.overview.dates,
        "selected-date": __props.selectedDate,
        onSelectDate: ($event) => _ctx.$emit("select-date", $event)
      }, null, _parent));
      else _push(`<!---->`);
      if (__props.aggregatesReady && __props.overview) _push(ssrRenderComponent(_component_SidebarFlashTimeCapsuleCard, {
        "on-this-day": __props.overview.onThisDay,
        recollections: __props.overview.recollections
      }, null, _parent));
      else _push(`<!---->`);
      if (__props.tagCloud.length > 0) {
        _push(`<div class="flash-tag-cloud" data-v-4c368467><div class="flash-tag-cloud__header" data-v-4c368467>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:tags",
          size: "14"
        }, null, _parent));
        _push(`<span data-v-4c368467>${ssrInterpolate(_ctx.$t("flash-moment.flash.tagCloud"))}</span></div><div class="flash-tag-cloud__list" data-v-4c368467><!--[-->`);
        ssrRenderList$1(__props.tagCloud, (item) => {
          _push(`<button type="button"${ssrRenderAttr("aria-pressed", __props.activeTag === item.name)} class="${ssrRenderClass([{ "flash-tag-cloud__item--active": __props.activeTag === item.name }, "flash-tag-cloud__item"])}" style="${ssrRenderStyle({ fontSize: tagFontSize(item.count) })}" data-v-4c368467> #${ssrInterpolate(item.name)} <span class="flash-tag-cloud__count" data-v-4c368467>${ssrInterpolate(item.count)}</span></button>`);
        });
        _push(`<!--]--></div></div>`);
      } else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$2 = FlashPageSidebar_vue_vue_type_script_setup_true_lang_default.setup;
FlashPageSidebar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/flash/FlashPageSidebar.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var FlashPageSidebar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(FlashPageSidebar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-4c368467"]]), { __name: "FlashPageSidebar" });
function tokenize(text) {
  return text.toLowerCase().split(/[\s,，.。!！?？;；:：、/\\()（）【】"'`]+/).map((t) => t.trim()).filter((t) => t.length >= 1);
}
function scoreNote(note, tokens) {
  if (tokens.length === 0) return 0;
  const content = note.content.toLowerCase();
  const tags = note.tags.map((t) => t.toLowerCase());
  let score = 0;
  for (const token of tokens) {
    if (tags.some((t) => t.includes(token))) score += 3;
    if (content.includes(token)) score += 1;
  }
  return score;
}
function simulatedLatency() {
  return Math.round(800 + Math.random() * 700);
}
function delay(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason);
      return;
    }
    const cancel = () => {
      clearTimeout(timer);
      signal?.removeEventListener("abort", cancel);
      reject(signal?.reason ?? new DOMException("\u68C0\u7D22\u5DF2\u53D6\u6D88", "AbortError"));
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", cancel);
      resolve();
    }, ms);
    signal?.addEventListener("abort", cancel, { once: true });
  });
}
async function mockFlashAISearch(query, notes, signal) {
  const latencyMs = simulatedLatency();
  await delay(latencyMs, signal);
  const tokens = tokenize(query);
  if (tokens.length === 0) return {
    answer: "\u8BF7\u8F93\u5165\u60F3\u8981\u56DE\u987E\u7684\u5173\u952E\u8BCD\uFF0C\u6BD4\u5982\u300C\u8BFB\u4E66\u300D\u300C\u7075\u611F\u300D\u6216\u300C6 \u6708\u300D\u3002",
    citedNoteIds: [],
    latencyMs
  };
  const ranked = notes.map((note) => ({
    note,
    score: scoreNote(note, tokens)
  })).filter((entry) => entry.score > 0).sort((a, b) => b.score - a.score).slice(0, 4);
  if (ranked.length === 0) return {
    answer: `\u8FD8\u6CA1\u6709\u548C\u300C${query}\u300D\u76F8\u5173\u7684\u95EA\u5FF5\uFF0C\u8981\u4E0D\u8981\u73B0\u5728\u5C31\u8BB0\u4E00\u6761\uFF1F`,
    citedNoteIds: [],
    latencyMs
  };
  const summary = ranked.map((entry, idx) => `${idx + 1}. ${truncate(entry.note.content, 60)}`).join("\n");
  const tagPool = /* @__PURE__ */ new Set();
  ranked.forEach((entry) => entry.note.tags.forEach((t) => tagPool.add(t)));
  const tagHint = tagPool.size > 0 ? `\u76F8\u5173\u6807\u7B7E\uFF1A${[...tagPool].slice(0, 5).join(" / ")}` : "";
  return {
    answer: [
      `\u6839\u636E\u4F60\u7684 ${ranked.length} \u6761\u95EA\u5FF5\uFF0C\u5173\u4E8E\u300C${query}\u300D\u6211\u6574\u7406\u4E86\u4EE5\u4E0B\u8981\u70B9\uFF1A`,
      "",
      summary,
      "",
      tagHint
    ].filter(Boolean).join("\n"),
    citedNoteIds: ranked.map((entry) => entry.note.id),
    latencyMs
  };
}
function truncate(text, max) {
  if (text.length <= max) return text;
  return `${text.slice(0, max)}\u2026`;
}
function useFlashAISearch() {
  const status = ref("idle");
  const query = ref("");
  const result = ref(null);
  const errorMsg = ref(null);
  let version = 0;
  let controller;
  async function ask(text, notes) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const request = ++version;
    controller?.abort();
    controller = new AbortController();
    query.value = trimmed;
    status.value = "loading";
    errorMsg.value = null;
    result.value = null;
    try {
      const res = await mockFlashAISearch(trimmed, notes, controller.signal);
      if (request !== version) return;
      result.value = res;
      status.value = "success";
    } catch (e) {
      if (request !== version) return;
      errorMsg.value = e instanceof Error ? e.message : String(e);
      status.value = "error";
    }
  }
  function reset() {
    version++;
    controller?.abort();
    controller = void 0;
    status.value = "idle";
    query.value = "";
    result.value = null;
    errorMsg.value = null;
  }
  onScopeDispose(reset);
  return {
    status,
    query,
    result,
    errorMsg,
    ask,
    reset
  };
}
var FlashAISearchModal_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "FlashAISearchModal",
  __ssrInlineRender: true,
  props: /* @__PURE__ */ mergeModels({ notes: {} }, {
    "visible": {
      type: Boolean,
      default: false
    },
    "visibleModifiers": {}
  }),
  emits: /* @__PURE__ */ mergeModels(["cite-click"], ["update:visible"]),
  setup(__props, { emit: __emit }) {
    const props = __props;
    const visible = useModel(__props, "visible");
    const dialogRef = ref(null);
    useModalFocus(visible, dialogRef);
    const input = ref("");
    const inputRef = ref(null);
    const aiSearch = useFlashAISearch();
    const citedNotes = computed(() => {
      if (!aiSearch.result.value) return [];
      const ids = new Set(aiSearch.result.value.citedNoteIds);
      return props.notes.filter((n) => ids.has(n.id));
    });
    watch(visible, (v) => {
      aiSearch.reset();
      if (v) {
        input.value = "";
        nextTick(() => inputRef.value?.focus());
      }
    });
    function submit(event) {
      aiSearch.ask(input.value, props.notes);
    }
    function truncate2(text, max) {
      if (text.length <= max) return text;
      return `${text.slice(0, max)}\u2026`;
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      ssrRenderTeleport(_push, (_push2) => {
        if (visible.value) {
          _push2(`<div class="flash-ai-modal-overlay" data-v-4636b6cf><div class="flash-ai-modal" role="dialog" aria-modal="true"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.aiSearch.dialog"))} tabindex="-1" data-v-4636b6cf><div class="flash-ai-modal__header" data-v-4636b6cf>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:sparkles",
            size: "16",
            class: "flash-ai-modal__icon"
          }, null, _parent));
          _push2(`<input${ssrRenderAttr("value", unref(input))} type="text"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.aiSearch.input"))} class="flash-ai-modal__input"${ssrRenderAttr("placeholder", _ctx.$t("flash-moment.aiSearch.placeholder"))} data-v-4636b6cf><button type="button" class="flash-ai-modal__close"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.aiSearch.close"))} data-v-4636b6cf>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            size: "18"
          }, null, _parent));
          _push2(`</button></div><div class="flash-ai-modal__body" data-v-4636b6cf>`);
          if (unref(aiSearch).status.value === "idle") {
            _push2(`<div class="flash-ai-modal__hint" data-v-4636b6cf>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:wand-2",
              size: "18"
            }, null, _parent));
            _push2(`<p data-v-4636b6cf>${ssrInterpolate(_ctx.$t("flash-moment.aiSearch.hint"))}</p><p class="flash-ai-modal__hint-sub" data-v-4636b6cf>${ssrInterpolate(_ctx.$t("flash-moment.aiSearch.hintSub"))}</p></div>`);
          } else if (unref(aiSearch).status.value === "loading") {
            _push2(`<div class="flash-ai-modal__loading" data-v-4636b6cf>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:loader-2",
              size: "20",
              class: "flash-ai-modal__spinner"
            }, null, _parent));
            _push2(`<span data-v-4636b6cf>${ssrInterpolate(_ctx.$t("flash-moment.aiSearch.loading"))}</span></div>`);
          } else if (unref(aiSearch).status.value === "error") _push2(ssrRenderComponent(_component_CommonRequestFeedback, {
            compact: "",
            title: _ctx.$t("flash-moment.aiSearch.failed"),
            description: unref(aiSearch).errorMsg.value || void 0,
            onRetry: ($event) => submit()
          }, null, _parent));
          else if (unref(aiSearch).status.value === "success" && unref(aiSearch).result.value) {
            _push2(`<div class="flash-ai-modal__result" data-v-4636b6cf><div class="flash-ai-modal__answer" data-v-4636b6cf>${ssrInterpolate(unref(aiSearch).result.value.answer)}</div>`);
            if (unref(citedNotes).length > 0) {
              _push2(`<div class="flash-ai-modal__citations" data-v-4636b6cf><span class="flash-ai-modal__citations-label" data-v-4636b6cf>${ssrInterpolate(_ctx.$t("flash-moment.aiSearch.citations"))}</span><ul class="flash-ai-modal__citation-list" data-v-4636b6cf><!--[-->`);
              ssrRenderList$1(unref(citedNotes), (n) => {
                _push2(`<li data-v-4636b6cf><button class="flash-ai-modal__citation-item" type="button" data-v-4636b6cf><span class="flash-ai-modal__citation-content" data-v-4636b6cf>${ssrInterpolate(truncate2(n.content, 80))}</span>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:arrow-right",
                  size: "11",
                  class: "flash-ai-modal__citation-arrow"
                }, null, _parent));
                _push2(`</button></li>`);
              });
              _push2(`<!--]--></ul></div>`);
            } else _push2(`<!---->`);
            _push2(`<div class="flash-ai-modal__meta" data-v-4636b6cf>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:timer",
              size: "11"
            }, null, _parent));
            _push2(` ${ssrInterpolate(_ctx.$t("flash-moment.aiSearch.latency", { ms: unref(aiSearch).result.value.latencyMs }))}</div></div>`);
          } else _push2(`<!---->`);
          _push2(`</div></div></div>`);
        } else _push2(`<!---->`);
      }, "body", false, _parent);
    };
  }
});
var _sfc_setup$1 = FlashAISearchModal_vue_vue_type_script_setup_true_lang_default.setup;
FlashAISearchModal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/flash/FlashAISearchModal.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var FlashAISearchModal_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(FlashAISearchModal_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-4636b6cf"]]), { __name: "FlashAISearchModal" });
function useFlashFilterState(options) {
  const { notes, archivedNotes, showArchive, pagedPublic, total, setPublicFilter } = options;
  const { t } = useI18n();
  const timeZone = useSiteTimeZone();
  const activeTag = ref(null);
  const selectedDate = ref(null);
  const typeFilter = ref(null);
  const searchExpanded = ref(false);
  const searchQuery = ref("");
  const debouncedQuery = ref("");
  let searchTimer = null;
  watch(searchQuery, (v) => {
    if (searchTimer) clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      debouncedQuery.value = v.trim();
    }, 300);
  });
  const typeTabs = computed(() => [
    {
      id: "idea",
      icon: "lucide:lightbulb",
      label: t("flash-moment.flashType.idea")
    },
    {
      id: "todo",
      icon: "lucide:check-square",
      label: t("flash-moment.flashType.todo")
    },
    {
      id: "memo",
      icon: "lucide:file-text",
      label: t("flash-moment.flashType.memo")
    }
  ]);
  const filterSummary = computed(() => [
    typeTabs.value.find((tab) => tab.id === typeFilter.value)?.label,
    activeTag.value ? "#" + activeTag.value : "",
    selectedDate.value,
    debouncedQuery.value ? t("flash-moment.flash.filterKeyword", { keyword: debouncedQuery.value }) : ""
  ].filter(Boolean).join(" \xB7 "));
  function filterLocal(source) {
    let result = source;
    if (typeFilter.value) result = result.filter((n) => n.type === typeFilter.value);
    if (activeTag.value) result = result.filter((n) => n.tags.includes(activeTag.value));
    if (selectedDate.value) result = result.filter((n) => siteDayKey(n.createdAt, timeZone.value) === selectedDate.value);
    if (debouncedQuery.value) {
      const q = debouncedQuery.value.toLowerCase();
      result = result.filter((n) => n.content.toLowerCase().includes(q) || n.tags.some((t2) => t2.toLowerCase().includes(q)));
    }
    return result;
  }
  watch([
    pagedPublic,
    typeFilter,
    activeTag,
    selectedDate,
    debouncedQuery
  ], () => {
    if (!pagedPublic.value) return;
    setPublicFilter({
      tag: activeTag.value,
      q: debouncedQuery.value,
      type: typeFilter.value,
      date: selectedDate.value
    });
  });
  const matchedNotes = computed(() => {
    if (showArchive.value) return filterLocal(archivedNotes.value);
    if (!pagedPublic.value) return filterLocal(notes.value);
    return notes.value;
  });
  const resultCount = computed(() => pagedPublic.value && !showArchive.value ? total.value : matchedNotes.value.length);
  const emptyMessage = computed(() => {
    if (activeTag.value || selectedDate.value || debouncedQuery.value || typeFilter.value) return t("flash-moment.flash.emptyNoMatch");
    return showArchive.value ? t("flash-moment.flash.emptyArchive") : void 0;
  });
  function onTagFilter(tag) {
    activeTag.value = activeTag.value === tag ? null : tag;
  }
  function onSelectDate(date) {
    selectedDate.value = date;
  }
  function closeSearch() {
    searchExpanded.value = false;
  }
  function clearFilters() {
    activeTag.value = null;
    selectedDate.value = null;
    typeFilter.value = null;
    searchQuery.value = "";
    debouncedQuery.value = "";
    if (searchTimer) clearTimeout(searchTimer);
  }
  return {
    activeTag,
    selectedDate,
    typeFilter,
    typeTabs,
    searchExpanded,
    searchQuery,
    debouncedQuery,
    filterSummary,
    matchedNotes,
    resultCount,
    emptyMessage,
    onTagFilter,
    onSelectDate,
    closeSearch,
    clearFilters
  };
}
function useFlashArchiveState(options) {
  const { isLoggedIn, storageError, loading, loaded, hasMore, moreLoading, moreError, loadArchived, load, loadMore, loadOverview } = options;
  const { t } = useI18n();
  const showArchive = ref(false);
  const archivedNotes = ref([]);
  const archiveLoading = ref(false);
  const archiveLoaded = ref(false);
  const archiveError = ref(null);
  let archiveVersion = 0;
  const listError = computed(() => showArchive.value ? archiveError.value : storageError.value);
  const listPending = computed(() => {
    if (showArchive.value) return archiveLoading.value || !archiveLoaded.value && !archiveError.value;
    return loading.value || !loaded.value && !storageError.value;
  });
  const listHasMore = computed(() => !showArchive.value && hasMore.value);
  const listMorePending = computed(() => moreLoading.value);
  const listMoreError = computed(() => moreError.value);
  function onMore() {
    loadMore();
  }
  async function refreshArchived() {
    if (archiveLoading.value) return;
    const version = ++archiveVersion;
    archiveLoading.value = true;
    archiveError.value = null;
    try {
      const result = await loadArchived();
      if (version !== archiveVersion || !isLoggedIn.value) return;
      archivedNotes.value = result;
      archiveLoaded.value = true;
    } catch (cause) {
      if (version === archiveVersion) archiveError.value = cause instanceof Error ? cause.message : t("flash-moment.flash.archiveLoadFailed");
    } finally {
      if (version === archiveVersion) archiveLoading.value = false;
    }
  }
  async function retryList() {
    if (listPending.value) return;
    if (showArchive.value) await refreshArchived();
    else {
      loadOverview();
      await load(true);
    }
  }
  async function toggleArchiveView() {
    showArchive.value = !showArchive.value;
    if (showArchive.value) await refreshArchived();
  }
  function resetArchive() {
    archiveVersion += 1;
    showArchive.value = false;
    archivedNotes.value = [];
    archiveLoaded.value = false;
    archiveLoading.value = false;
    archiveError.value = null;
  }
  return {
    showArchive,
    archivedNotes,
    archiveLoading,
    archiveLoaded,
    archiveError,
    listError,
    listPending,
    listHasMore,
    listMorePending,
    listMoreError,
    onMore,
    refreshArchived,
    retryList,
    toggleArchiveView,
    resetArchive
  };
}
function useFlashCitation(clearFilters) {
  const highlightedNoteId = ref(null);
  let highlightTimer;
  let cancelCitationScroll;
  function onCiteClick(noteId) {
    clearFilters();
    if (highlightTimer) clearTimeout(highlightTimer);
    cancelCitationScroll?.();
    highlightedNoteId.value = noteId;
    nextTick(() => {
      const node = (void 0).getElementById(`flash-note-${noteId}`);
      if (!node) return;
      const root = resolveScrollRoot(node.parentElement);
      const rect = node.getBoundingClientRect();
      const top = (root?.scrollTop ?? (void 0).scrollY) + rect.top - (root?.getBoundingClientRect().top ?? 0) - (root?.clientHeight ?? (void 0).innerHeight) / 2 + rect.height / 2;
      cancelCitationScroll = scrollToRoot(root, top);
      node.setAttribute("tabindex", "-1");
      node.focus({ preventScroll: true });
      node.addEventListener("blur", () => node.removeAttribute("tabindex"), { once: true });
      highlightTimer = setTimeout(() => {
        highlightedNoteId.value = null;
      }, 2e3);
    });
  }
  return {
    highlightedNoteId,
    onCiteClick
  };
}
function useFlashComposer(options) {
  const { add, update } = options;
  const { t } = useI18n();
  const { success, error: showError } = useToast();
  const editingNote = ref(null);
  const editorDirty = ref(false);
  const editorRef = ref(null);
  const editorVersion = ref(0);
  const publishing = ref(false);
  async function onEdit(note) {
    if (editorDirty.value && !(void 0).confirm(t("flash-moment.flash.confirmDiscardForEdit"))) return;
    editingNote.value = note;
    editorDirty.value = false;
    editorVersion.value += 1;
    await nextTick();
    editorRef.value?.focus();
  }
  function cancelEdit() {
    if (editorDirty.value && !(void 0).confirm(t("flash-moment.flash.confirmDiscardChanges"))) return;
    editingNote.value = null;
    editorDirty.value = false;
    editorVersion.value += 1;
  }
  async function onSubmit(draft) {
    if (publishing.value) return;
    publishing.value = true;
    try {
      if (editingNote.value ? await update(editingNote.value.id, draft) : await add(draft)) {
        editingNote.value = null;
        editorDirty.value = false;
        editorVersion.value += 1;
        success(draft.isDraft ? t("flash-moment.flash.toastDraftSaved") : t("flash-moment.flash.toastPublished"));
      }
    } catch (cause) {
      showError(cause instanceof Error ? cause.message : t("flash-moment.flash.toastSaveFailed"));
    } finally {
      publishing.value = false;
    }
  }
  return {
    editingNote,
    editorDirty,
    editorRef,
    editorVersion,
    publishing,
    onEdit,
    cancelEdit,
    onSubmit
  };
}
function useFlashCardInteractions(options) {
  const { notes, archivedNotes, refreshArchived, load, remove, setPinned, setArchived, toggleLike, addComment, removeComment } = options;
  const { t } = useI18n();
  const { isLoggedIn } = useCurrentUser();
  const { open: openLoginDrawer } = useLoginDrawer();
  const { success, error: showError } = useToast();
  const { guestIdentity, hasIdentity, resolveAvatar } = useGuestIdentity();
  const pendingIds = ref([]);
  const identityModalVisible = ref(false);
  let pendingComment = null;
  async function runNoteAction(id, action) {
    if (pendingIds.value.includes(id)) return;
    pendingIds.value.push(id);
    try {
      await action();
    } catch (cause) {
      showError(cause instanceof Error ? cause.message : t("flash-moment.flash.toastActionFailed"));
    } finally {
      pendingIds.value = pendingIds.value.filter((value) => value !== id);
    }
  }
  async function onRemove(id) {
    await runNoteAction(id, async () => {
      await remove(id);
      archivedNotes.value = archivedNotes.value.filter((note) => note.id !== id);
      success(t("flash-moment.flash.toastDeleted"));
    });
  }
  async function onSetPinned(payload) {
    await runNoteAction(payload.id, async () => {
      const changed = await setPinned(payload.id, payload.pinned);
      if (changed) {
        archivedNotes.value = archivedNotes.value.map((note) => note.id === changed.id ? changed : note);
        success(payload.pinned ? t("flash-moment.flash.toastPinned") : t("flash-moment.flash.toastUnpinned"));
      }
    });
  }
  async function onSetArchived(payload) {
    await runNoteAction(payload.id, async () => {
      if (!await setArchived(payload.id, payload.archived)) return;
      await refreshArchived();
      if (!payload.archived) await load(true);
      success(payload.archived ? t("flash-moment.flash.toastArchived") : t("flash-moment.flash.toastRestored"));
    });
  }
  async function onToggleLike(id) {
    if (pendingIds.value.includes(id)) return;
    pendingIds.value.push(id);
    try {
      await toggleLike(id);
      const changed = notes.value.find((note) => note.id === id);
      success(changed?.liked ? t("flash-moment.flash.toastLiked") : t("flash-moment.flash.toastUnliked"));
    } catch (cause) {
      showError(cause instanceof Error ? cause.message : t("flash-moment.flash.toastLikeFailed"));
    } finally {
      pendingIds.value = pendingIds.value.filter((value) => value !== id);
    }
  }
  async function onAddComment(payload) {
    if (pendingIds.value.includes(payload.noteId)) {
      payload.complete?.(false);
      return;
    }
    if (!isLoggedIn.value && !hasIdentity.value) {
      pendingComment = payload;
      identityModalVisible.value = true;
      return;
    }
    pendingIds.value.push(payload.noteId);
    try {
      const guest = guestIdentity.value;
      const created = await addComment(payload.noteId, payload.content, !isLoggedIn.value && guest ? {
        id: guest.id,
        name: guest.nickname,
        avatar: resolveAvatar()
      } : void 0, {
        website: payload.website,
        formElapsedMs: payload.formElapsedMs
      });
      payload.complete?.(!!created);
      if (created) success(commentSubmittedMessage(created, t));
    } catch (cause) {
      payload.complete?.(false);
      showError(cause instanceof Error ? cause.message : t("flash-moment.flash.toastCommentFailed"));
    } finally {
      pendingIds.value = pendingIds.value.filter((value) => value !== payload.noteId);
    }
  }
  async function onRemoveComment(payload) {
    try {
      await removeComment(payload.noteId, payload.commentId);
      success(t("flash-moment.flash.toastCommentDeleted"));
    } catch (cause) {
      showError(cause instanceof Error ? cause.message : t("flash-moment.flash.toastDeleteFailed"));
    }
  }
  function loginForComment() {
    cancelIdentity();
    openLoginDrawer("login");
  }
  function cancelIdentity() {
    identityModalVisible.value = false;
    pendingComment?.complete?.(false);
    pendingComment = null;
  }
  function onIdentityConfirm() {
    identityModalVisible.value = false;
    if (pendingComment) {
      const pending = pendingComment;
      pendingComment = null;
      onAddComment(pending);
    }
  }
  return {
    pendingIds,
    identityModalVisible,
    onRemove,
    onSetPinned,
    onSetArchived,
    onToggleLike,
    onAddComment,
    onRemoveComment,
    loginForComment,
    cancelIdentity,
    onIdentityConfirm
  };
}
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    usePageSeo({
      title: () => t("flash-moment.flash.seoTitle"),
      description: () => t("flash-moment.flash.seoDescription"),
      type: "website"
    });
    const { isLoggedIn, currentUser } = useCurrentUser();
    const { open: openLoginDrawer } = useLoginDrawer();
    const { guestIdentity } = useGuestIdentity();
    const flash = useFlashNotes();
    const overviewRetrying = ref(false);
    async function retryOverview() {
      if (flash.overviewLoading.value) return;
      overviewRetrying.value = true;
      try {
        await flash.loadOverview(true);
      } finally {
        overviewRetrying.value = false;
      }
    }
    const currentUserId = computed(() => currentUser.value?.id ?? null);
    const guestId = computed(() => guestIdentity.value?.id ?? null);
    const aiModalVisible = ref(false);
    const editorRef = ref(null);
    const archive = useFlashArchiveState({
      isLoggedIn,
      storageError: flash.error,
      loading: flash.loading,
      loaded: flash.loaded,
      hasMore: flash.hasMore,
      moreLoading: flash.moreLoading,
      moreError: flash.moreError,
      loadArchived: flash.loadArchived,
      load: flash.load,
      loadMore: flash.loadMore,
      loadOverview: flash.loadOverview
    });
    const filter = useFlashFilterState({
      notes: flash.notes,
      archivedNotes: archive.archivedNotes,
      showArchive: archive.showArchive,
      pagedPublic: flash.pagedPublic,
      total: flash.total,
      setPublicFilter: flash.setPublicFilter
    });
    const { highlightedNoteId, onCiteClick } = useFlashCitation(filter.clearFilters);
    const composer = useFlashComposer({
      add: flash.add,
      update: flash.update
    });
    const interactions = useFlashCardInteractions({
      notes: flash.notes,
      archivedNotes: archive.archivedNotes,
      refreshArchived: archive.refreshArchived,
      load: flash.load,
      remove: flash.remove,
      setPinned: flash.setPinned,
      setArchived: flash.setArchived,
      toggleLike: flash.toggleLike,
      addComment: flash.addComment,
      removeComment: flash.removeComment
    });
    function onLogin() {
      openLoginDrawer("login", true);
    }
    function onAiClick() {
      if (!isLoggedIn.value) {
        openLoginDrawer("login");
        return;
      }
      aiModalVisible.value = true;
    }
    [__temp, __restore] = withAsyncContext(async () => useAsyncData("flash-public-first-page", async (app) => {
      if (flash.pagedPublic.value) await flash.load(false, { rethrow: true });
      return true;
    })), await __temp, __restore();
    watch(flash.ownerKey, () => {
      archive.resetArchive();
      flash.load(true);
      flash.loadOverview();
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonPageFrame = PageFrame_default;
      const _component_FlashPageHeader = FlashPageHeader_default;
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_FlashPageFilters = FlashPageFilters_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_FlashNoteList = FlashNoteList_default;
      const _component_FlashEditor = FlashEditor_default;
      const _component_CommonThemeSidebarPortal = ThemeSidebarPortal_default;
      const _component_SidebarRightSidebar = RightSidebar_default;
      const _component_FlashPageSidebar = FlashPageSidebar_default;
      const _component_FlashAISearchModal = FlashAISearchModal_default;
      const _component_CommonGuestIdentityModal = GuestIdentityModal_default;
      _push(ssrRenderComponent(_component_CommonPageFrame, mergeProps({
        class: "main-inner flash-page",
        "header-key": "flash"
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_FlashPageHeader, {
            "search-expanded": unref(filter).searchExpanded.value,
            "onUpdate:searchExpanded": ($event) => unref(filter).searchExpanded.value = $event,
            "search-query": unref(filter).searchQuery.value,
            "onUpdate:searchQuery": ($event) => unref(filter).searchQuery.value = $event,
            "is-logged-in": unref(isLoggedIn),
            "show-archive": unref(archive).showArchive.value,
            "debounced-query": unref(filter).debouncedQuery.value,
            "result-count": unref(filter).resultCount.value,
            onToggleArchive: unref(archive).toggleArchiveView,
            onCloseSearch: unref(filter).closeSearch
          }, null, _parent2, _scopeId));
          else return [createVNode(_component_FlashPageHeader, {
            "search-expanded": unref(filter).searchExpanded.value,
            "onUpdate:searchExpanded": ($event) => unref(filter).searchExpanded.value = $event,
            "search-query": unref(filter).searchQuery.value,
            "onUpdate:searchQuery": ($event) => unref(filter).searchQuery.value = $event,
            "is-logged-in": unref(isLoggedIn),
            "show-archive": unref(archive).showArchive.value,
            "debounced-query": unref(filter).debouncedQuery.value,
            "result-count": unref(filter).resultCount.value,
            onToggleArchive: unref(archive).toggleArchiveView,
            onCloseSearch: unref(filter).closeSearch
          }, null, 8, [
            "search-expanded",
            "onUpdate:searchExpanded",
            "search-query",
            "onUpdate:searchQuery",
            "is-logged-in",
            "show-archive",
            "debounced-query",
            "result-count",
            "onToggleArchive",
            "onCloseSearch"
          ])];
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_CommonCustomScrollbar, {
              class: "flash-page__body",
              "viewport-class": "flash-page__viewport",
              primary: ""
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flash-page__content" data-v-aee268b5${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_FlashPageFilters, {
                    "type-filter": unref(filter).typeFilter.value,
                    "onUpdate:typeFilter": ($event) => unref(filter).typeFilter.value = $event,
                    "is-logged-in": unref(isLoggedIn),
                    "type-tabs": unref(filter).typeTabs.value,
                    "active-tag": unref(filter).activeTag.value,
                    "selected-date": unref(filter).selectedDate.value,
                    "debounced-query": unref(filter).debouncedQuery.value,
                    "filter-summary": unref(filter).filterSummary.value,
                    "result-count": unref(filter).resultCount.value,
                    onLogin,
                    onClearFilters: unref(filter).clearFilters
                  }, null, _parent3, _scopeId2));
                  if (unref(flash).overviewError.value || unref(overviewRetrying)) _push3(ssrRenderComponent(_component_CommonRequestFeedback, {
                    compact: "",
                    pending: unref(flash).overviewLoading.value,
                    title: _ctx.$t("flash-moment.flash.overviewFailed"),
                    description: _ctx.$t("flash-moment.flash.overviewFailedDesc"),
                    onRetry: retryOverview
                  }, null, _parent3, _scopeId2));
                  else _push3(`<!---->`);
                  _push3(ssrRenderComponent(_component_FlashNoteList, {
                    notes: unref(filter).matchedNotes.value,
                    "pending-ids": unref(interactions).pendingIds.value,
                    loading: unref(archive).listPending.value,
                    "error-message": unref(archive).listError.value,
                    "empty-message": unref(filter).emptyMessage.value,
                    "read-only": unref(flash).isReadOnly.value,
                    "current-user-id": unref(currentUserId),
                    "guest-id": unref(guestId),
                    "highlighted-id": unref(highlightedNoteId),
                    "has-more": unref(archive).listHasMore.value,
                    "more-pending": unref(archive).listMorePending.value,
                    "more-error": unref(archive).listMoreError.value,
                    onRetry: unref(archive).retryList,
                    onMore: unref(archive).onMore,
                    onRemove: unref(interactions).onRemove,
                    onEdit: unref(composer).onEdit,
                    onToggleLike: unref(interactions).onToggleLike,
                    onSetPinned: unref(interactions).onSetPinned,
                    onSetArchived: unref(interactions).onSetArchived,
                    onAddComment: unref(interactions).onAddComment,
                    onRemoveComment: unref(interactions).onRemoveComment,
                    onTagClick: unref(filter).onTagFilter
                  }, null, _parent3, _scopeId2));
                  _push3(`</div>`);
                } else return [createVNode("div", { class: "flash-page__content" }, [
                  createVNode(_component_FlashPageFilters, {
                    "type-filter": unref(filter).typeFilter.value,
                    "onUpdate:typeFilter": ($event) => unref(filter).typeFilter.value = $event,
                    "is-logged-in": unref(isLoggedIn),
                    "type-tabs": unref(filter).typeTabs.value,
                    "active-tag": unref(filter).activeTag.value,
                    "selected-date": unref(filter).selectedDate.value,
                    "debounced-query": unref(filter).debouncedQuery.value,
                    "filter-summary": unref(filter).filterSummary.value,
                    "result-count": unref(filter).resultCount.value,
                    onLogin,
                    onClearFilters: unref(filter).clearFilters
                  }, null, 8, [
                    "type-filter",
                    "onUpdate:typeFilter",
                    "is-logged-in",
                    "type-tabs",
                    "active-tag",
                    "selected-date",
                    "debounced-query",
                    "filter-summary",
                    "result-count",
                    "onClearFilters"
                  ]),
                  unref(flash).overviewError.value || unref(overviewRetrying) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                    key: 0,
                    compact: "",
                    pending: unref(flash).overviewLoading.value,
                    title: _ctx.$t("flash-moment.flash.overviewFailed"),
                    description: _ctx.$t("flash-moment.flash.overviewFailedDesc"),
                    onRetry: retryOverview
                  }, null, 8, [
                    "pending",
                    "title",
                    "description"
                  ])) : createCommentVNode("", true),
                  createVNode(_component_FlashNoteList, {
                    notes: unref(filter).matchedNotes.value,
                    "pending-ids": unref(interactions).pendingIds.value,
                    loading: unref(archive).listPending.value,
                    "error-message": unref(archive).listError.value,
                    "empty-message": unref(filter).emptyMessage.value,
                    "read-only": unref(flash).isReadOnly.value,
                    "current-user-id": unref(currentUserId),
                    "guest-id": unref(guestId),
                    "highlighted-id": unref(highlightedNoteId),
                    "has-more": unref(archive).listHasMore.value,
                    "more-pending": unref(archive).listMorePending.value,
                    "more-error": unref(archive).listMoreError.value,
                    onRetry: unref(archive).retryList,
                    onMore: unref(archive).onMore,
                    onRemove: unref(interactions).onRemove,
                    onEdit: unref(composer).onEdit,
                    onToggleLike: unref(interactions).onToggleLike,
                    onSetPinned: unref(interactions).onSetPinned,
                    onSetArchived: unref(interactions).onSetArchived,
                    onAddComment: unref(interactions).onAddComment,
                    onRemoveComment: unref(interactions).onRemoveComment,
                    onTagClick: unref(filter).onTagFilter
                  }, null, 8, [
                    "notes",
                    "pending-ids",
                    "loading",
                    "error-message",
                    "empty-message",
                    "read-only",
                    "current-user-id",
                    "guest-id",
                    "highlighted-id",
                    "has-more",
                    "more-pending",
                    "more-error",
                    "onRetry",
                    "onMore",
                    "onRemove",
                    "onEdit",
                    "onToggleLike",
                    "onSetPinned",
                    "onSetArchived",
                    "onAddComment",
                    "onRemoveComment",
                    "onTagClick"
                  ])
                ])];
              }),
              _: 1
            }, _parent2, _scopeId));
            if (unref(isLoggedIn)) {
              _push2(`<div class="flash-page__composer-wrap" data-v-aee268b5${_scopeId}><div class="flash-page__composer" data-v-aee268b5${_scopeId}>`);
              if (unref(composer).editingNote.value) _push2(`<p data-v-aee268b5${_scopeId}>${ssrInterpolate(_ctx.$t("flash-moment.flash.editing"))} <button type="button" data-v-aee268b5${_scopeId}>${ssrInterpolate(_ctx.$t("flash-moment.flash.cancelEdit"))}</button></p>`);
              else _push2(`<!---->`);
              _push2(ssrRenderComponent(_component_FlashEditor, {
                key: unref(composer).editorVersion.value,
                ref_key: "editorRef",
                ref: editorRef,
                initial: unref(composer).editingNote.value,
                submitting: unref(composer).publishing.value || unref(flash).loading.value,
                onSubmit: unref(composer).onSubmit,
                onDirty: ($event) => unref(composer).editorDirty.value = $event
              }, null, _parent2, _scopeId));
              _push2(`</div></div>`);
            } else _push2(`<!---->`);
          } else return [createVNode(_component_CommonCustomScrollbar, {
            class: "flash-page__body",
            "viewport-class": "flash-page__viewport",
            primary: ""
          }, {
            default: withCtx(() => [createVNode("div", { class: "flash-page__content" }, [
              createVNode(_component_FlashPageFilters, {
                "type-filter": unref(filter).typeFilter.value,
                "onUpdate:typeFilter": ($event) => unref(filter).typeFilter.value = $event,
                "is-logged-in": unref(isLoggedIn),
                "type-tabs": unref(filter).typeTabs.value,
                "active-tag": unref(filter).activeTag.value,
                "selected-date": unref(filter).selectedDate.value,
                "debounced-query": unref(filter).debouncedQuery.value,
                "filter-summary": unref(filter).filterSummary.value,
                "result-count": unref(filter).resultCount.value,
                onLogin,
                onClearFilters: unref(filter).clearFilters
              }, null, 8, [
                "type-filter",
                "onUpdate:typeFilter",
                "is-logged-in",
                "type-tabs",
                "active-tag",
                "selected-date",
                "debounced-query",
                "filter-summary",
                "result-count",
                "onClearFilters"
              ]),
              unref(flash).overviewError.value || unref(overviewRetrying) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                key: 0,
                compact: "",
                pending: unref(flash).overviewLoading.value,
                title: _ctx.$t("flash-moment.flash.overviewFailed"),
                description: _ctx.$t("flash-moment.flash.overviewFailedDesc"),
                onRetry: retryOverview
              }, null, 8, [
                "pending",
                "title",
                "description"
              ])) : createCommentVNode("", true),
              createVNode(_component_FlashNoteList, {
                notes: unref(filter).matchedNotes.value,
                "pending-ids": unref(interactions).pendingIds.value,
                loading: unref(archive).listPending.value,
                "error-message": unref(archive).listError.value,
                "empty-message": unref(filter).emptyMessage.value,
                "read-only": unref(flash).isReadOnly.value,
                "current-user-id": unref(currentUserId),
                "guest-id": unref(guestId),
                "highlighted-id": unref(highlightedNoteId),
                "has-more": unref(archive).listHasMore.value,
                "more-pending": unref(archive).listMorePending.value,
                "more-error": unref(archive).listMoreError.value,
                onRetry: unref(archive).retryList,
                onMore: unref(archive).onMore,
                onRemove: unref(interactions).onRemove,
                onEdit: unref(composer).onEdit,
                onToggleLike: unref(interactions).onToggleLike,
                onSetPinned: unref(interactions).onSetPinned,
                onSetArchived: unref(interactions).onSetArchived,
                onAddComment: unref(interactions).onAddComment,
                onRemoveComment: unref(interactions).onRemoveComment,
                onTagClick: unref(filter).onTagFilter
              }, null, 8, [
                "notes",
                "pending-ids",
                "loading",
                "error-message",
                "empty-message",
                "read-only",
                "current-user-id",
                "guest-id",
                "highlighted-id",
                "has-more",
                "more-pending",
                "more-error",
                "onRetry",
                "onMore",
                "onRemove",
                "onEdit",
                "onToggleLike",
                "onSetPinned",
                "onSetArchived",
                "onAddComment",
                "onRemoveComment",
                "onTagClick"
              ])
            ])]),
            _: 1
          }), unref(isLoggedIn) ? (openBlock(), createBlock("div", {
            key: 0,
            class: "flash-page__composer-wrap"
          }, [createVNode("div", { class: "flash-page__composer" }, [unref(composer).editingNote.value ? (openBlock(), createBlock("p", { key: 0 }, [createTextVNode(toDisplayString(_ctx.$t("flash-moment.flash.editing")) + " ", 1), createVNode("button", {
            type: "button",
            onClick: unref(composer).cancelEdit
          }, toDisplayString(_ctx.$t("flash-moment.flash.cancelEdit")), 9, ["onClick"])])) : createCommentVNode("", true), (openBlock(), createBlock(_component_FlashEditor, {
            key: unref(composer).editorVersion.value,
            ref_key: "editorRef",
            ref: editorRef,
            initial: unref(composer).editingNote.value,
            submitting: unref(composer).publishing.value || unref(flash).loading.value,
            onSubmit: unref(composer).onSubmit,
            onDirty: ($event) => unref(composer).editorDirty.value = $event
          }, null, 8, [
            "initial",
            "submitting",
            "onSubmit",
            "onDirty"
          ]))])])) : createCommentVNode("", true)];
        }),
        overlays: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_CommonThemeSidebarPortal, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) _push3(ssrRenderComponent(_component_SidebarRightSidebar, null, {
                  default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                    if (_push4) _push4(ssrRenderComponent(_component_FlashPageSidebar, {
                      "is-logged-in": unref(isLoggedIn),
                      "total-count": unref(flash).totalCount.value,
                      "monthly-count": unref(flash).monthlyCount.value,
                      "aggregates-ready": unref(flash).aggregatesReady.value,
                      overview: unref(flash).overview.value,
                      "selected-date": unref(filter).selectedDate.value,
                      "tag-cloud": unref(flash).tagCloud.value,
                      "active-tag": unref(filter).activeTag.value,
                      onAiClick,
                      onSelectDate: unref(filter).onSelectDate,
                      onTagFilter: unref(filter).onTagFilter
                    }, null, _parent4, _scopeId3));
                    else return [createVNode(_component_FlashPageSidebar, {
                      "is-logged-in": unref(isLoggedIn),
                      "total-count": unref(flash).totalCount.value,
                      "monthly-count": unref(flash).monthlyCount.value,
                      "aggregates-ready": unref(flash).aggregatesReady.value,
                      overview: unref(flash).overview.value,
                      "selected-date": unref(filter).selectedDate.value,
                      "tag-cloud": unref(flash).tagCloud.value,
                      "active-tag": unref(filter).activeTag.value,
                      onAiClick,
                      onSelectDate: unref(filter).onSelectDate,
                      onTagFilter: unref(filter).onTagFilter
                    }, null, 8, [
                      "is-logged-in",
                      "total-count",
                      "monthly-count",
                      "aggregates-ready",
                      "overview",
                      "selected-date",
                      "tag-cloud",
                      "active-tag",
                      "onSelectDate",
                      "onTagFilter"
                    ])];
                  }),
                  _: 1
                }, _parent3, _scopeId2));
                else return [createVNode(_component_SidebarRightSidebar, null, {
                  default: withCtx(() => [createVNode(_component_FlashPageSidebar, {
                    "is-logged-in": unref(isLoggedIn),
                    "total-count": unref(flash).totalCount.value,
                    "monthly-count": unref(flash).monthlyCount.value,
                    "aggregates-ready": unref(flash).aggregatesReady.value,
                    overview: unref(flash).overview.value,
                    "selected-date": unref(filter).selectedDate.value,
                    "tag-cloud": unref(flash).tagCloud.value,
                    "active-tag": unref(filter).activeTag.value,
                    onAiClick,
                    onSelectDate: unref(filter).onSelectDate,
                    onTagFilter: unref(filter).onTagFilter
                  }, null, 8, [
                    "is-logged-in",
                    "total-count",
                    "monthly-count",
                    "aggregates-ready",
                    "overview",
                    "selected-date",
                    "tag-cloud",
                    "active-tag",
                    "onSelectDate",
                    "onTagFilter"
                  ])]),
                  _: 1
                })];
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_FlashAISearchModal, {
              visible: unref(aiModalVisible),
              "onUpdate:visible": ($event) => isRef(aiModalVisible) ? aiModalVisible.value = $event : null,
              notes: unref(flash).notes.value,
              onCiteClick: unref(onCiteClick)
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_CommonGuestIdentityModal, {
              visible: unref(interactions).identityModalVisible.value,
              onConfirm: unref(interactions).onIdentityConfirm,
              onCancel: unref(interactions).cancelIdentity,
              onLogin: unref(interactions).loginForComment
            }, null, _parent2, _scopeId));
          } else return [
            createVNode(_component_CommonThemeSidebarPortal, null, {
              default: withCtx(() => [createVNode(_component_SidebarRightSidebar, null, {
                default: withCtx(() => [createVNode(_component_FlashPageSidebar, {
                  "is-logged-in": unref(isLoggedIn),
                  "total-count": unref(flash).totalCount.value,
                  "monthly-count": unref(flash).monthlyCount.value,
                  "aggregates-ready": unref(flash).aggregatesReady.value,
                  overview: unref(flash).overview.value,
                  "selected-date": unref(filter).selectedDate.value,
                  "tag-cloud": unref(flash).tagCloud.value,
                  "active-tag": unref(filter).activeTag.value,
                  onAiClick,
                  onSelectDate: unref(filter).onSelectDate,
                  onTagFilter: unref(filter).onTagFilter
                }, null, 8, [
                  "is-logged-in",
                  "total-count",
                  "monthly-count",
                  "aggregates-ready",
                  "overview",
                  "selected-date",
                  "tag-cloud",
                  "active-tag",
                  "onSelectDate",
                  "onTagFilter"
                ])]),
                _: 1
              })]),
              _: 1
            }),
            createVNode(_component_FlashAISearchModal, {
              visible: unref(aiModalVisible),
              "onUpdate:visible": ($event) => isRef(aiModalVisible) ? aiModalVisible.value = $event : null,
              notes: unref(flash).notes.value,
              onCiteClick: unref(onCiteClick)
            }, null, 8, [
              "visible",
              "onUpdate:visible",
              "notes",
              "onCiteClick"
            ]),
            createVNode(_component_CommonGuestIdentityModal, {
              visible: unref(interactions).identityModalVisible.value,
              onConfirm: unref(interactions).onIdentityConfirm,
              onCancel: unref(interactions).cancelIdentity,
              onLogin: unref(interactions).loginForComment
            }, null, 8, [
              "visible",
              "onConfirm",
              "onCancel",
              "onLogin"
            ])
          ];
        }),
        _: 1
      }, _parent));
    };
  }
});
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/flash/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var flash_default = /* @__PURE__ */ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-aee268b5"]]);

export { flash_default as default };
//# sourceMappingURL=flash-MA3FQK1p.mjs.map
