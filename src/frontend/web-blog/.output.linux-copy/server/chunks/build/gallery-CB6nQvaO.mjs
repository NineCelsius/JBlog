import { _ as _plugin_vue_export_helper_default, u as useI18n, k as useRoute, c as useRouter, G as useLayoutTheme, w as usePageSeo, S as StateBlock_default, aM as SearchBox_default, d as useNuxtApp, M as usePublicReadData, a7 as useAsyncData, x as components_default, s as ssrRenderList$1 } from '../virtual/entry.mjs';
import { I as ImageFrame_default } from './ImageFrame-CjeLd5cK.mjs';
import { u as useModalFocus } from './useModalFocus-C_X7mrXZ.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { u as useGalleryRepository } from './useGalleryRepository-DPwTjWK_.mjs';
import { g as galleryQuery, a as galleryPhotoId } from './query-CVS5Ciln.mjs';
import { P as PageFrame_default } from './PageFrame-DQ7VBdN0.mjs';
import { P as PageHeader_default } from './PageHeader-BBJkjLrt.mjs';
import { T as ThemeSidebarPortal_default, R as RightSidebar_default } from './RightSidebar-B-N1roQF.mjs';
import { u as usePageRequestScope } from './usePageRequestScope-CR0pXGSn.mjs';
import { R as RelatedContent_default } from './RelatedContent-DYYtQZ8_.mjs';
import { defineComponent, computed, withAsyncContext, mergeProps, withCtx, unref, openBlock, createBlock, createCommentVNode, createVNode, toDisplayString, isRef, ref, watch, onScopeDispose, nextTick, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderClass, ssrRenderTeleport, ssrRenderAttrs } from 'vue/server-renderer';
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
import './editor-SnOybEGj.mjs';
import './types-CCCK7fzJ.mjs';

var GalleryFilter_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "GalleryFilter",
  __ssrInlineRender: true,
  props: {
    categories: {},
    modelValue: {},
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "gallery-filter",
        role: "group",
        "aria-label": _ctx.$t("misc.gallery.filter.label")
      }, _attrs))} data-v-74582f91><!--[-->`);
      ssrRenderList$1(__props.categories, (cat) => {
        _push(`<button type="button" class="${ssrRenderClass([{ "gallery-filter__btn--active": __props.modelValue === cat.value }, "gallery-filter__btn"])}"${ssrRenderAttr("aria-pressed", __props.modelValue === cat.value)}${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""} data-v-74582f91>${ssrInterpolate(cat.value === "" ? _ctx.$t("misc.gallery.filter.uncategorized") : cat.label)}`);
        if (cat.count !== void 0) _push(`<span data-v-74582f91>${ssrInterpolate(_ctx.$t("misc.gallery.filter.count", { count: cat.count }))}</span>`);
        else _push(`<!---->`);
        _push(`</button>`);
      });
      _push(`<!--]--></div>`);
    };
  }
});
var _sfc_setup$6 = GalleryFilter_vue_vue_type_script_setup_true_lang_default.setup;
GalleryFilter_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/gallery/GalleryFilter.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var GalleryFilter_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(GalleryFilter_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-74582f91"]]), { __name: "GalleryFilter" });
var GalleryItem_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "GalleryItem",
  __ssrInlineRender: true,
  props: {
    photo: {},
    ready: { type: Boolean },
    priority: { type: Boolean }
  },
  emits: ["click"],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonImageFrame = ImageFrame_default;
      _push(`<article${ssrRenderAttrs(mergeProps({
        class: "gallery-item",
        role: "button",
        tabindex: __props.ready ? 0 : -1,
        "aria-disabled": !__props.ready,
        "data-focus-key": `gallery-photo-${__props.photo.id}`,
        "aria-label": _ctx.$t("misc.gallery.item.view", { title: __props.photo.title })
      }, _attrs))} data-v-9dfd18e8>`);
      _push(ssrRenderComponent(_component_CommonImageFrame, {
        src: __props.photo.src,
        alt: __props.photo.title,
        width: __props.photo.width,
        height: __props.photo.height,
        priority: __props.priority,
        sizes: "(min-width: 640px) 380px, 50vw",
        class: "gallery-item__img"
      }, null, _parent));
      _push(`<div class="gallery-item__overlay" data-v-9dfd18e8><p class="gallery-item__title" data-v-9dfd18e8>${ssrInterpolate(__props.photo.title)}</p><p class="gallery-item__meta" data-v-9dfd18e8>${ssrInterpolate([__props.photo.date, __props.photo.location].filter(Boolean).join(" \xB7 ") || _ctx.$t("misc.gallery.item.noMeta"))}</p></div></article>`);
    };
  }
});
var _sfc_setup$5 = GalleryItem_vue_vue_type_script_setup_true_lang_default.setup;
GalleryItem_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/gallery/GalleryItem.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var GalleryItem_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(GalleryItem_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-9dfd18e8"]]), { __name: "GalleryItem" });
var GalleryGrid_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "GalleryGrid",
  __ssrInlineRender: true,
  props: {
    photos: {},
    ready: { type: Boolean }
  },
  emits: ["select"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_GalleryItem = GalleryItem_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "gallery-grid" }, _attrs))} data-v-524f9b1d><!--[-->`);
      ssrRenderList$1(__props.photos, (photo, index) => {
        _push(`<div class="gallery-grid__cell" data-v-524f9b1d>`);
        _push(ssrRenderComponent(_component_GalleryItem, {
          photo,
          ready: __props.ready,
          priority: index < 2,
          onClick: ($event) => __props.ready && _ctx.$emit("select", photo)
        }, null, _parent));
        _push(`</div>`);
      });
      _push(`<!--]--></div>`);
    };
  }
});
var _sfc_setup$4 = GalleryGrid_vue_vue_type_script_setup_true_lang_default.setup;
GalleryGrid_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/gallery/GalleryGrid.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var GalleryGrid_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(GalleryGrid_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-524f9b1d"]]), { __name: "GalleryGrid" });
var GalleryStats_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "GalleryStats",
  __ssrInlineRender: true,
  props: { stats: {} },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "card gallery-stats" }, _attrs))} data-v-7b9225b8><h2 class="gallery-stats__title" data-v-7b9225b8>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:camera",
        size: "16"
      }, null, _parent));
      _push(`<span data-v-7b9225b8>${ssrInterpolate(_ctx.$t("misc.gallery.stats.title"))}</span></h2><ul class="gallery-stats__list" data-v-7b9225b8><!--[-->`);
      ssrRenderList$1(__props.stats, (row) => {
        _push(`<li class="gallery-stats__row" data-v-7b9225b8><span class="gallery-stats__label" data-v-7b9225b8>${ssrInterpolate(row.label)}</span><span class="gallery-stats__value" data-v-7b9225b8>${ssrInterpolate(row.value)}</span></li>`);
      });
      _push(`<!--]--></ul></section>`);
    };
  }
});
var _sfc_setup$3 = GalleryStats_vue_vue_type_script_setup_true_lang_default.setup;
GalleryStats_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/gallery/GalleryStats.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var GalleryStats_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(GalleryStats_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-7b9225b8"]]), { __name: "GalleryStats" });
var GearCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "GearCard",
  __ssrInlineRender: true,
  props: { gear: {} },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "card gear-card" }, _attrs))} data-v-929dd2bb><h2 class="gear-card__title" data-v-929dd2bb>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:aperture",
        size: "16"
      }, null, _parent));
      _push(`<span data-v-929dd2bb>${ssrInterpolate(_ctx.$t("misc.gallery.gear.title"))}</span></h2><ul class="gear-card__list" data-v-929dd2bb><!--[-->`);
      ssrRenderList$1(__props.gear, (item, index) => {
        _push(`<li class="gear-card__item" data-v-929dd2bb><div class="gear-card__icon-wrap" data-v-929dd2bb>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: item.icon,
          size: "16"
        }, null, _parent));
        _push(`</div><div class="gear-card__text" data-v-929dd2bb><p class="gear-card__name" data-v-929dd2bb>${ssrInterpolate(item.name)}</p><p class="gear-card__desc" data-v-929dd2bb>${ssrInterpolate(item.description)}</p></div></li>`);
      });
      _push(`<!--]--></ul>`);
      if (!__props.gear.length) _push(`<p class="gear-card__desc" data-v-929dd2bb>${ssrInterpolate(_ctx.$t("misc.gallery.gear.empty"))}</p>`);
      else _push(`<!---->`);
      _push(`</section>`);
    };
  }
});
var _sfc_setup$2 = GearCard_vue_vue_type_script_setup_true_lang_default.setup;
GearCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/gallery/GearCard.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var GearCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(GearCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-929dd2bb"]]), { __name: "GalleryGearCard" });
var LightBox_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "LightBox",
  __ssrInlineRender: true,
  props: {
    photo: {},
    visible: { type: Boolean },
    pending: { type: Boolean },
    error: {},
    canPrevious: { type: Boolean },
    canNext: { type: Boolean }
  },
  emits: [
    "close",
    "previous",
    "next",
    "retry"
  ],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const ready = ref(false);
    const dialogRef = ref(null);
    useModalFocus(() => props.visible, dialogRef);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_CommonImageFrame = ImageFrame_default;
      const _component_CommonRelatedContent = RelatedContent_default;
      ssrRenderTeleport(_push, (_push2) => {
        if (__props.visible) {
          _push2(`<div class="lightbox" role="dialog" aria-modal="true"${ssrRenderAttr("aria-label", __props.photo?.title || _ctx.$t("misc.gallery.lightbox.label"))} tabindex="-1" data-v-a494d24b><button type="button" class="lightbox__close"${ssrRenderAttr("aria-label", _ctx.$t("misc.shared.close"))}${ssrIncludeBooleanAttr(!unref(ready)) ? " disabled" : ""} data-v-a494d24b>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            size: "24"
          }, null, _parent));
          _push2(`</button><div class="lightbox__inner" data-v-a494d24b>`);
          if (__props.pending || __props.error) _push2(ssrRenderComponent(_component_CommonRequestFeedback, {
            class: "lightbox__feedback",
            compact: "",
            pending: __props.pending || !unref(ready),
            title: _ctx.$t("misc.gallery.lightbox.loadFailed"),
            description: __props.error,
            onRetry: ($event) => _ctx.$emit("retry")
          }, null, _parent));
          else _push2(`<!---->`);
          if (__props.photo) _push2(ssrRenderComponent(_component_CommonImageFrame, {
            src: __props.photo.srcLarge,
            alt: __props.photo.title,
            width: __props.photo.width,
            height: __props.photo.height,
            fit: "contain",
            loading: "eager",
            "max-height": "75vh",
            class: "lightbox__img"
          }, null, _parent));
          else _push2(`<!---->`);
          if (__props.photo) {
            _push2(`<div class="lightbox__caption" aria-live="polite" data-v-a494d24b><h2 class="lightbox__title" data-v-a494d24b>${ssrInterpolate(__props.photo.title)}</h2><p class="lightbox__desc" data-v-a494d24b>${ssrInterpolate(__props.photo.description)}</p><p class="lightbox__desc" data-v-a494d24b>${ssrInterpolate(__props.photo.date ? _ctx.$t("misc.gallery.lightbox.takenOn", { date: __props.photo.date }) : _ctx.$t("misc.gallery.lightbox.noDate"))}`);
            if (__props.photo.location) _push2(`<!--[--> \xB7 ${ssrInterpolate(__props.photo.location)}<!--]-->`);
            else _push2(`<!---->`);
            if (__props.photo.device) _push2(`<!--[--> \xB7 ${ssrInterpolate(__props.photo.device)}<!--]-->`);
            else _push2(`<!---->`);
            _push2(`</p></div>`);
          } else _push2(`<!---->`);
          if (__props.photo) _push2(ssrRenderComponent(_component_CommonRelatedContent, { items: __props.photo.relatedContent }, null, _parent));
          else _push2(`<!---->`);
          _push2(`<nav class="lightbox__navigation"${ssrRenderAttr("aria-label", _ctx.$t("misc.gallery.lightbox.navigation"))} data-v-a494d24b><button type="button"${ssrIncludeBooleanAttr(!unref(ready) || !__props.canPrevious || __props.pending) ? " disabled" : ""} data-v-a494d24b>`);
          _push2(ssrRenderComponent(_component_Icon, { name: "lucide:chevron-left" }, null, _parent));
          _push2(`${ssrInterpolate(_ctx.$t("misc.gallery.lightbox.previous"))}</button><button type="button"${ssrIncludeBooleanAttr(!unref(ready) || !__props.canNext || __props.pending) ? " disabled" : ""} data-v-a494d24b>${ssrInterpolate(_ctx.$t("misc.gallery.lightbox.next"))}`);
          _push2(ssrRenderComponent(_component_Icon, { name: "lucide:chevron-right" }, null, _parent));
          _push2(`</button></nav></div></div>`);
        } else _push2(`<!---->`);
      }, "body", false, _parent);
    };
  }
});
var _sfc_setup$1 = LightBox_vue_vue_type_script_setup_true_lang_default.setup;
LightBox_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/gallery/LightBox.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var LightBox_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(LightBox_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-a494d24b"]]), { __name: "GalleryLightBox" });
async function useGallery() {
  const route = useRoute(), router = useRouter(), repo = useGalleryRepository(), scope = usePageRequestScope();
  const app = useNuxtApp(), hydrating = ref(false);
  let initialQuery = galleryQuery(route.query), initialSelectedId = galleryPhotoId(route.query.photo);
  if (hydrating.value) {
    const serverKey = app.payload.data["gallery-feed"]?.key;
    if (serverKey) try {
      initialQuery = galleryQuery(JSON.parse(serverKey));
    } catch {
    }
    const selected = app.payload.data["gallery-selection"]?.id;
    if (selected === null || typeof selected === "number" && Number.isSafeInteger(selected) && selected > 0) initialSelectedId = selected;
  }
  const query = computed(() => hydrating.value ? initialQuery : galleryQuery(route.query)), key = computed(() => JSON.stringify(query.value));
  const selectedId = computed(() => hydrating.value ? initialSelectedId : galleryPhotoId(route.query.photo));
  const selectionKey = computed(() => JSON.stringify({
    q: query.value.q,
    category: query.value.category,
    pageSize: query.value.pageSize
  }));
  const accepted = ref(null);
  const mounted = ref(false), moving = ref(false);
  let moveVersion = 0;
  const feed = usePublicReadData("gallery-feed", async (_app, { signal }) => {
    return {
      key: key.value,
      page: await repo.list(query.value, AbortSignal.any([signal, scope.signal]))
    };
  }, {
    domain: "gallery",
    query: () => query.value
  });
  watch(key, () => {
    feed.reload();
  });
  const overview = usePublicReadData("gallery-metadata", (_app, { signal }) => repo.metadata(AbortSignal.any([signal, scope.signal])), {
    domain: "gallery",
    query: () => ({ resource: "metadata" }),
    kind: "metadata",
    lazy: true
  });
  const requestedSelection = ref({
    id: selectedId.value,
    key: selectionKey.value
  });
  const selection = useAsyncData("gallery-selection", async (_app, { signal }) => {
    const id = selectedId.value, current = selectionKey.value;
    requestedSelection.value = {
      id,
      key: current
    };
    if (!id) return {
      id: null,
      key: current,
      item: null,
      navigation: null
    };
    const ownedSignal = AbortSignal.any([signal, scope.signal]);
    const [item, navigation] = await Promise.all([repo.detail(id, ownedSignal), repo.navigation(id, query.value, ownedSignal)]);
    return {
      id,
      key: current,
      item,
      navigation
    };
  });
  watch([selectedId, selectionKey], () => {
    selection.refresh({
      dedupe: "cancel",
      cachedData: void 0
    });
  });
  watch(feed.data, (value) => {
    if (value?.key !== key.value || scope.signal.aborted) return;
    accepted.value = value;
  }, { immediate: true });
  const photos = computed(() => accepted.value?.page.items ?? []);
  const currentSelection = computed(() => selection.data.value?.id === selectedId.value && selection.data.value?.key === selectionKey.value ? selection.data.value : null);
  const detailError = computed(() => selectedId.value && requestedSelection.value.id === selectedId.value && requestedSelection.value.key === selectionKey.value ? selection.error.value?.message ?? "" : "");
  const selectedPhoto = computed(() => detailError.value ? null : currentSelection.value?.item ?? photos.value.find((item) => item.id === selectedId.value) ?? null);
  const neighbors = computed(() => currentSelection.value?.navigation ?? null);
  function normalizeLocation() {
    const location = neighbors.value;
    if (!mounted.value || !location?.matched || !location.page || location.page === query.value.page || scope.signal.aborted) return;
    router.replace({ query: {
      ...route.query,
      page: location.page === 1 ? void 0 : location.page
    } });
  }
  watch([selection.data, () => query.value.page], normalizeLocation);
  watch(feed.generation, () => {
    accepted.value = null;
  }, { flush: "sync" });
  function changeQuery(patch) {
    return router.push({
      path: "/gallery",
      query: {
        ...route.query,
        photo: void 0,
        page: void 0,
        ...patch
      }
    });
  }
  async function move(offset) {
    if (moving.value || selection.pending.value || !neighbors.value?.matched) return;
    const id = offset < 0 ? neighbors.value.previousId : neighbors.value.nextId;
    const page = offset < 0 ? neighbors.value.previousPage : neighbors.value.nextPage;
    if (!id || !page) return;
    const version = ++moveVersion;
    moving.value = true;
    try {
      await router.push({ query: {
        ...route.query,
        page: page === 1 ? void 0 : page,
        photo: id
      } });
    } finally {
      if (version === moveVersion) moving.value = false;
    }
  }
  async function close() {
    selectedId.value;
    await router.push({ query: {
      ...route.query,
      photo: void 0
    } });
    await nextTick();
  }
  onScopeDispose(() => {
    moveVersion++;
  });
  await Promise.all([feed, selection]);
  scope.assertActive();
  if (feed.data.value && feed.data.value.key !== key.value) await feed.reload();
  scope.assertActive();
  if (feed.data.value?.key === key.value) accepted.value = feed.data.value;
  if (selection.data.value && (selection.data.value.id !== selectedId.value || selection.data.value.key !== selectionKey.value)) await selection.refresh();
  scope.assertActive();
  return {
    query,
    ready: mounted,
    photos,
    total: computed(() => accepted.value?.page.total ?? null),
    selectedId,
    selectedPhoto,
    pending: feed.pending,
    error: feed.error,
    refresh: feed.refresh,
    stale: computed(() => !!accepted.value && (accepted.value.key !== key.value || feed.stale.value || feed.pending.value || !!feed.error.value)),
    metadata: overview.data,
    metadataPending: overview.pending,
    metadataError: overview.error,
    refreshMetadata: overview.refresh,
    detailPending: selection.pending,
    detailError,
    readSelection: selection.refresh,
    moving,
    move,
    changeQuery,
    canPrevious: computed(() => !!neighbors.value?.previousId),
    canNext: computed(() => !!neighbors.value?.nextId),
    open: (photo) => {
      photo.id;
      return router.push({ query: {
        ...route.query,
        photo: photo.id
      } });
    },
    close
  };
}
var gallery_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "gallery",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const route = useRoute(), router = useRouter();
    const { currentThemeId, activeTheme } = useLayoutTheme();
    const sidebarPlacement = computed(() => activeTheme.value.capabilities.rightSidebar ? currentThemeId.value : "standalone");
    const { query, ready, photos, total, selectedId, selectedPhoto, pending, error, refresh, stale, metadata, metadataPending, metadataError, refreshMetadata, detailPending, detailError, readSelection, moving, move, changeQuery, canPrevious, canNext, open, close } = ([__temp, __restore] = withAsyncContext(() => useGallery()), __temp = await __temp, __restore(), __temp);
    const metadataFeedbackTitle = computed(() => metadataError.value ? t("misc.gallery.metadata.unavailable") : t("misc.gallery.metadata.loading"));
    const metadataFeedbackDescription = computed(() => {
      if (!metadataError.value) return void 0;
      const message = metadataError.value.message;
      return metadata.value ? t("misc.gallery.metadata.staleDescription", { message }) : message;
    });
    usePageSeo({
      title: () => t("misc.gallery.page.title"),
      description: () => t("misc.gallery.page.seoDescription"),
      type: "website",
      image: () => photos.value[0]?.srcLarge,
      imageAlt: () => photos.value[0]?.title
    });
    const keyword = computed({
      get: () => !ready.value ? query.value.q ?? "" : typeof route.query.q === "string" ? route.query.q : "",
      set: (q) => {
        router.replace({
          path: "/gallery",
          query: {
            ...route.query,
            q: q || void 0,
            page: void 0,
            photo: void 0
          }
        });
      }
    });
    const filtered = computed(() => !!query.value.q || query.value.category !== void 0);
    const emptyDescription = computed(() => query.value.q ? t("misc.gallery.empty.keywordDescription") : filtered.value ? t("misc.gallery.empty.categoryDescription") : t("misc.gallery.empty.description"));
    const categories = computed(() => [{
      label: t("misc.gallery.filter.all"),
      value: void 0,
      count: metadata.value?.stats.photos
    }, ...metadata.value?.categories ?? []]);
    const stats = computed(() => metadata.value ? [
      {
        label: t("misc.gallery.stats.photos"),
        value: String(metadata.value.stats.photos)
      },
      {
        label: t("misc.gallery.stats.locations"),
        value: String(metadata.value.stats.locations)
      },
      {
        label: t("misc.gallery.stats.categories"),
        value: String(metadata.value.stats.categories)
      }
    ] : []);
    function filterCategory(value) {
      changeQuery({ category: value });
    }
    function clearFilters() {
      changeQuery({
        q: void 0,
        category: void 0
      });
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonPageFrame = PageFrame_default;
      const _component_CommonPageHeader = PageHeader_default;
      const _component_CommonSearchBox = SearchBox_default;
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_GalleryFilter = GalleryFilter_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_CommonStateBlock = StateBlock_default;
      const _component_GalleryGrid = GalleryGrid_default;
      const _component_GalleryStats = GalleryStats_default;
      const _component_GalleryGearCard = GearCard_default;
      const _component_GalleryLightBox = LightBox_default;
      const _component_CommonThemeSidebarPortal = ThemeSidebarPortal_default;
      const _component_SidebarRightSidebar = RightSidebar_default;
      _push(ssrRenderComponent(_component_CommonPageFrame, mergeProps({
        class: "main-inner",
        "header-key": "gallery"
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonPageHeader, {
            title: _ctx.$t("misc.gallery.page.title"),
            subtitle: _ctx.$t("misc.gallery.page.subtitle"),
            icon: "lucide:image"
          }, {
            action: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) _push3(ssrRenderComponent(_component_CommonSearchBox, {
                modelValue: unref(keyword),
                "onUpdate:modelValue": ($event) => isRef(keyword) ? keyword.value = $event : null,
                placeholder: _ctx.$t("misc.gallery.page.searchPlaceholder"),
                label: _ctx.$t("misc.gallery.page.searchLabel")
              }, null, _parent3, _scopeId2));
              else return [createVNode(_component_CommonSearchBox, {
                modelValue: unref(keyword),
                "onUpdate:modelValue": ($event) => isRef(keyword) ? keyword.value = $event : null,
                placeholder: _ctx.$t("misc.gallery.page.searchPlaceholder"),
                label: _ctx.$t("misc.gallery.page.searchLabel")
              }, null, 8, [
                "modelValue",
                "onUpdate:modelValue",
                "placeholder",
                "label"
              ])];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonPageHeader, {
            title: _ctx.$t("misc.gallery.page.title"),
            subtitle: _ctx.$t("misc.gallery.page.subtitle"),
            icon: "lucide:image"
          }, {
            action: withCtx(() => [createVNode(_component_CommonSearchBox, {
              modelValue: unref(keyword),
              "onUpdate:modelValue": ($event) => isRef(keyword) ? keyword.value = $event : null,
              placeholder: _ctx.$t("misc.gallery.page.searchPlaceholder"),
              label: _ctx.$t("misc.gallery.page.searchLabel")
            }, null, 8, [
              "modelValue",
              "onUpdate:modelValue",
              "placeholder",
              "label"
            ])]),
            _: 1
          }, 8, ["title", "subtitle"])];
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonCustomScrollbar, {
            class: "gallery-body",
            tabindex: "-1",
            "viewport-class": "gallery-viewport",
            "show-back-to-top": false,
            "preserved-query-keys": ["photo"],
            primary: ""
          }, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(_component_GalleryFilter, {
                  "model-value": unref(query).category,
                  categories: unref(categories),
                  disabled: !unref(ready),
                  "onUpdate:modelValue": filterCategory
                }, null, _parent3, _scopeId2));
                if (unref(pending) || unref(error)) _push3(ssrRenderComponent(_component_CommonRequestFeedback, {
                  pending: unref(pending),
                  compact: unref(photos).length > 0,
                  title: unref(error)?.message || _ctx.$t("misc.gallery.page.loading"),
                  onRetry: ($event) => unref(refresh)()
                }, null, _parent3, _scopeId2));
                else _push3(`<!---->`);
                if (unref(stale)) _push3(`<p role="status" class="gallery-result" data-v-78f7411e${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.gallery.page.stale"))}</p>`);
                else if (unref(total)) _push3(`<p class="gallery-result" role="status" data-v-78f7411e${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.gallery.page.summary", {
                  count: unref(total),
                  page: unref(query).page
                }, unref(total)))}</p>`);
                else _push3(`<!---->`);
                if (!unref(pending) && !unref(error) && !unref(photos).length) _push3(ssrRenderComponent(_component_CommonStateBlock, {
                  icon: "lucide:images",
                  title: unref(filtered) ? _ctx.$t("misc.gallery.empty.filteredTitle") : _ctx.$t("misc.gallery.empty.title"),
                  description: unref(emptyDescription),
                  "action-label": unref(filtered) ? _ctx.$t("misc.gallery.page.clearFilters") : void 0,
                  onAction: clearFilters
                }, null, _parent3, _scopeId2));
                else _push3(ssrRenderComponent(_component_GalleryGrid, {
                  photos: unref(photos),
                  ready: unref(ready),
                  onSelect: unref(open)
                }, null, _parent3, _scopeId2));
                if (unref(total) !== null && (unref(total) > 12 || unref(query).page > 1)) _push3(`<nav class="gallery-pagination"${ssrRenderAttr("aria-label", _ctx.$t("misc.gallery.page.pagination"))} data-v-78f7411e${_scopeId2}><button type="button"${ssrIncludeBooleanAttr(!unref(ready) || unref(query).page <= 1 || unref(pending)) ? " disabled" : ""} data-v-78f7411e${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.shared.prevPage"))}</button><span data-v-78f7411e${_scopeId2}>${ssrInterpolate(unref(query).page)} / ${ssrInterpolate(Math.max(1, Math.ceil(unref(total) / 12)))}</span><button type="button"${ssrIncludeBooleanAttr(!unref(ready) || unref(query).page * 12 >= unref(total) || unref(pending)) ? " disabled" : ""} data-v-78f7411e${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.shared.nextPage"))}</button></nav>`);
                else _push3(`<!---->`);
                _push3(`<details class="${ssrRenderClass([`gallery-mobile-info--${unref(sidebarPlacement)}`, "gallery-mobile-info"])}" data-v-78f7411e${_scopeId2}><summary data-v-78f7411e${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.gallery.page.compactInfo"))}</summary>`);
                if (unref(metadataPending) || unref(metadataError)) _push3(ssrRenderComponent(_component_CommonRequestFeedback, {
                  pending: unref(metadataPending),
                  compact: !!unref(metadata),
                  title: unref(metadataFeedbackTitle),
                  description: unref(metadataFeedbackDescription),
                  onRetry: ($event) => unref(refreshMetadata)()
                }, null, _parent3, _scopeId2));
                else _push3(`<!---->`);
                if (unref(metadata)) _push3(ssrRenderComponent(_component_GalleryStats, { stats: unref(stats) }, null, _parent3, _scopeId2));
                else _push3(`<!---->`);
                if (unref(metadata)) _push3(ssrRenderComponent(_component_GalleryGearCard, { gear: unref(metadata).gear }, null, _parent3, _scopeId2));
                else _push3(`<!---->`);
                _push3(`</details>`);
              } else return [
                createVNode(_component_GalleryFilter, {
                  "model-value": unref(query).category,
                  categories: unref(categories),
                  disabled: !unref(ready),
                  "onUpdate:modelValue": filterCategory
                }, null, 8, [
                  "model-value",
                  "categories",
                  "disabled"
                ]),
                unref(pending) || unref(error) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                  key: 0,
                  pending: unref(pending),
                  compact: unref(photos).length > 0,
                  title: unref(error)?.message || _ctx.$t("misc.gallery.page.loading"),
                  onRetry: ($event) => unref(refresh)()
                }, null, 8, [
                  "pending",
                  "compact",
                  "title",
                  "onRetry"
                ])) : createCommentVNode("", true),
                unref(stale) ? (openBlock(), createBlock("p", {
                  key: 1,
                  role: "status",
                  class: "gallery-result"
                }, toDisplayString(_ctx.$t("misc.gallery.page.stale")), 1)) : unref(total) ? (openBlock(), createBlock("p", {
                  key: 2,
                  class: "gallery-result",
                  role: "status"
                }, toDisplayString(_ctx.$t("misc.gallery.page.summary", {
                  count: unref(total),
                  page: unref(query).page
                }, unref(total))), 1)) : createCommentVNode("", true),
                !unref(pending) && !unref(error) && !unref(photos).length ? (openBlock(), createBlock(_component_CommonStateBlock, {
                  key: 3,
                  icon: "lucide:images",
                  title: unref(filtered) ? _ctx.$t("misc.gallery.empty.filteredTitle") : _ctx.$t("misc.gallery.empty.title"),
                  description: unref(emptyDescription),
                  "action-label": unref(filtered) ? _ctx.$t("misc.gallery.page.clearFilters") : void 0,
                  onAction: clearFilters
                }, null, 8, [
                  "title",
                  "description",
                  "action-label"
                ])) : (openBlock(), createBlock(_component_GalleryGrid, {
                  key: 4,
                  photos: unref(photos),
                  ready: unref(ready),
                  onSelect: unref(open)
                }, null, 8, [
                  "photos",
                  "ready",
                  "onSelect"
                ])),
                unref(total) !== null && (unref(total) > 12 || unref(query).page > 1) ? (openBlock(), createBlock("nav", {
                  key: 5,
                  class: "gallery-pagination",
                  "aria-label": _ctx.$t("misc.gallery.page.pagination")
                }, [
                  createVNode("button", {
                    type: "button",
                    disabled: !unref(ready) || unref(query).page <= 1 || unref(pending),
                    onClick: ($event) => unref(changeQuery)({ page: unref(query).page - 1 })
                  }, toDisplayString(_ctx.$t("misc.shared.prevPage")), 9, ["disabled", "onClick"]),
                  createVNode("span", null, toDisplayString(unref(query).page) + " / " + toDisplayString(Math.max(1, Math.ceil(unref(total) / 12))), 1),
                  createVNode("button", {
                    type: "button",
                    disabled: !unref(ready) || unref(query).page * 12 >= unref(total) || unref(pending),
                    onClick: ($event) => unref(changeQuery)({ page: unref(query).page + 1 })
                  }, toDisplayString(_ctx.$t("misc.shared.nextPage")), 9, ["disabled", "onClick"])
                ], 8, ["aria-label"])) : createCommentVNode("", true),
                createVNode("details", { class: ["gallery-mobile-info", `gallery-mobile-info--${unref(sidebarPlacement)}`] }, [
                  createVNode("summary", null, toDisplayString(_ctx.$t("misc.gallery.page.compactInfo")), 1),
                  unref(metadataPending) || unref(metadataError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                    key: 0,
                    pending: unref(metadataPending),
                    compact: !!unref(metadata),
                    title: unref(metadataFeedbackTitle),
                    description: unref(metadataFeedbackDescription),
                    onRetry: ($event) => unref(refreshMetadata)()
                  }, null, 8, [
                    "pending",
                    "compact",
                    "title",
                    "description",
                    "onRetry"
                  ])) : createCommentVNode("", true),
                  unref(metadata) ? (openBlock(), createBlock(_component_GalleryStats, {
                    key: 1,
                    stats: unref(stats)
                  }, null, 8, ["stats"])) : createCommentVNode("", true),
                  unref(metadata) ? (openBlock(), createBlock(_component_GalleryGearCard, {
                    key: 2,
                    gear: unref(metadata).gear
                  }, null, 8, ["gear"])) : createCommentVNode("", true)
                ], 2)
              ];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonCustomScrollbar, {
            class: "gallery-body",
            tabindex: "-1",
            "viewport-class": "gallery-viewport",
            "show-back-to-top": false,
            "preserved-query-keys": ["photo"],
            primary: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_GalleryFilter, {
                "model-value": unref(query).category,
                categories: unref(categories),
                disabled: !unref(ready),
                "onUpdate:modelValue": filterCategory
              }, null, 8, [
                "model-value",
                "categories",
                "disabled"
              ]),
              unref(pending) || unref(error) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                key: 0,
                pending: unref(pending),
                compact: unref(photos).length > 0,
                title: unref(error)?.message || _ctx.$t("misc.gallery.page.loading"),
                onRetry: ($event) => unref(refresh)()
              }, null, 8, [
                "pending",
                "compact",
                "title",
                "onRetry"
              ])) : createCommentVNode("", true),
              unref(stale) ? (openBlock(), createBlock("p", {
                key: 1,
                role: "status",
                class: "gallery-result"
              }, toDisplayString(_ctx.$t("misc.gallery.page.stale")), 1)) : unref(total) ? (openBlock(), createBlock("p", {
                key: 2,
                class: "gallery-result",
                role: "status"
              }, toDisplayString(_ctx.$t("misc.gallery.page.summary", {
                count: unref(total),
                page: unref(query).page
              }, unref(total))), 1)) : createCommentVNode("", true),
              !unref(pending) && !unref(error) && !unref(photos).length ? (openBlock(), createBlock(_component_CommonStateBlock, {
                key: 3,
                icon: "lucide:images",
                title: unref(filtered) ? _ctx.$t("misc.gallery.empty.filteredTitle") : _ctx.$t("misc.gallery.empty.title"),
                description: unref(emptyDescription),
                "action-label": unref(filtered) ? _ctx.$t("misc.gallery.page.clearFilters") : void 0,
                onAction: clearFilters
              }, null, 8, [
                "title",
                "description",
                "action-label"
              ])) : (openBlock(), createBlock(_component_GalleryGrid, {
                key: 4,
                photos: unref(photos),
                ready: unref(ready),
                onSelect: unref(open)
              }, null, 8, [
                "photos",
                "ready",
                "onSelect"
              ])),
              unref(total) !== null && (unref(total) > 12 || unref(query).page > 1) ? (openBlock(), createBlock("nav", {
                key: 5,
                class: "gallery-pagination",
                "aria-label": _ctx.$t("misc.gallery.page.pagination")
              }, [
                createVNode("button", {
                  type: "button",
                  disabled: !unref(ready) || unref(query).page <= 1 || unref(pending),
                  onClick: ($event) => unref(changeQuery)({ page: unref(query).page - 1 })
                }, toDisplayString(_ctx.$t("misc.shared.prevPage")), 9, ["disabled", "onClick"]),
                createVNode("span", null, toDisplayString(unref(query).page) + " / " + toDisplayString(Math.max(1, Math.ceil(unref(total) / 12))), 1),
                createVNode("button", {
                  type: "button",
                  disabled: !unref(ready) || unref(query).page * 12 >= unref(total) || unref(pending),
                  onClick: ($event) => unref(changeQuery)({ page: unref(query).page + 1 })
                }, toDisplayString(_ctx.$t("misc.shared.nextPage")), 9, ["disabled", "onClick"])
              ], 8, ["aria-label"])) : createCommentVNode("", true),
              createVNode("details", { class: ["gallery-mobile-info", `gallery-mobile-info--${unref(sidebarPlacement)}`] }, [
                createVNode("summary", null, toDisplayString(_ctx.$t("misc.gallery.page.compactInfo")), 1),
                unref(metadataPending) || unref(metadataError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                  key: 0,
                  pending: unref(metadataPending),
                  compact: !!unref(metadata),
                  title: unref(metadataFeedbackTitle),
                  description: unref(metadataFeedbackDescription),
                  onRetry: ($event) => unref(refreshMetadata)()
                }, null, 8, [
                  "pending",
                  "compact",
                  "title",
                  "description",
                  "onRetry"
                ])) : createCommentVNode("", true),
                unref(metadata) ? (openBlock(), createBlock(_component_GalleryStats, {
                  key: 1,
                  stats: unref(stats)
                }, null, 8, ["stats"])) : createCommentVNode("", true),
                unref(metadata) ? (openBlock(), createBlock(_component_GalleryGearCard, {
                  key: 2,
                  gear: unref(metadata).gear
                }, null, 8, ["gear"])) : createCommentVNode("", true)
              ], 2)
            ]),
            _: 1
          })];
        }),
        overlays: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_GalleryLightBox, {
              photo: unref(selectedPhoto),
              visible: unref(selectedId) !== null,
              pending: unref(detailPending) || unref(moving),
              error: unref(detailError),
              "can-previous": unref(canPrevious),
              "can-next": unref(canNext),
              onClose: unref(close),
              onPrevious: ($event) => unref(move)(-1),
              onNext: ($event) => unref(move)(1),
              onRetry: unref(readSelection)
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_CommonThemeSidebarPortal, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) _push3(ssrRenderComponent(_component_SidebarRightSidebar, null, {
                  default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      if (unref(metadataPending) || unref(metadataError)) _push4(ssrRenderComponent(_component_CommonRequestFeedback, {
                        pending: unref(metadataPending),
                        compact: !!unref(metadata),
                        title: unref(metadataFeedbackTitle),
                        description: unref(metadataFeedbackDescription),
                        onRetry: ($event) => unref(refreshMetadata)()
                      }, null, _parent4, _scopeId3));
                      else _push4(`<!---->`);
                      if (unref(metadata)) _push4(ssrRenderComponent(_component_GalleryStats, { stats: unref(stats) }, null, _parent4, _scopeId3));
                      else _push4(`<!---->`);
                      if (unref(metadata)) _push4(ssrRenderComponent(_component_GalleryGearCard, { gear: unref(metadata).gear }, null, _parent4, _scopeId3));
                      else _push4(`<!---->`);
                    } else return [
                      unref(metadataPending) || unref(metadataError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                        key: 0,
                        pending: unref(metadataPending),
                        compact: !!unref(metadata),
                        title: unref(metadataFeedbackTitle),
                        description: unref(metadataFeedbackDescription),
                        onRetry: ($event) => unref(refreshMetadata)()
                      }, null, 8, [
                        "pending",
                        "compact",
                        "title",
                        "description",
                        "onRetry"
                      ])) : createCommentVNode("", true),
                      unref(metadata) ? (openBlock(), createBlock(_component_GalleryStats, {
                        key: 1,
                        stats: unref(stats)
                      }, null, 8, ["stats"])) : createCommentVNode("", true),
                      unref(metadata) ? (openBlock(), createBlock(_component_GalleryGearCard, {
                        key: 2,
                        gear: unref(metadata).gear
                      }, null, 8, ["gear"])) : createCommentVNode("", true)
                    ];
                  }),
                  _: 1
                }, _parent3, _scopeId2));
                else return [createVNode(_component_SidebarRightSidebar, null, {
                  default: withCtx(() => [
                    unref(metadataPending) || unref(metadataError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                      key: 0,
                      pending: unref(metadataPending),
                      compact: !!unref(metadata),
                      title: unref(metadataFeedbackTitle),
                      description: unref(metadataFeedbackDescription),
                      onRetry: ($event) => unref(refreshMetadata)()
                    }, null, 8, [
                      "pending",
                      "compact",
                      "title",
                      "description",
                      "onRetry"
                    ])) : createCommentVNode("", true),
                    unref(metadata) ? (openBlock(), createBlock(_component_GalleryStats, {
                      key: 1,
                      stats: unref(stats)
                    }, null, 8, ["stats"])) : createCommentVNode("", true),
                    unref(metadata) ? (openBlock(), createBlock(_component_GalleryGearCard, {
                      key: 2,
                      gear: unref(metadata).gear
                    }, null, 8, ["gear"])) : createCommentVNode("", true)
                  ]),
                  _: 1
                })];
              }),
              _: 1
            }, _parent2, _scopeId));
          } else return [createVNode(_component_GalleryLightBox, {
            photo: unref(selectedPhoto),
            visible: unref(selectedId) !== null,
            pending: unref(detailPending) || unref(moving),
            error: unref(detailError),
            "can-previous": unref(canPrevious),
            "can-next": unref(canNext),
            onClose: unref(close),
            onPrevious: ($event) => unref(move)(-1),
            onNext: ($event) => unref(move)(1),
            onRetry: unref(readSelection)
          }, null, 8, [
            "photo",
            "visible",
            "pending",
            "error",
            "can-previous",
            "can-next",
            "onClose",
            "onPrevious",
            "onNext",
            "onRetry"
          ]), createVNode(_component_CommonThemeSidebarPortal, null, {
            default: withCtx(() => [createVNode(_component_SidebarRightSidebar, null, {
              default: withCtx(() => [
                unref(metadataPending) || unref(metadataError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                  key: 0,
                  pending: unref(metadataPending),
                  compact: !!unref(metadata),
                  title: unref(metadataFeedbackTitle),
                  description: unref(metadataFeedbackDescription),
                  onRetry: ($event) => unref(refreshMetadata)()
                }, null, 8, [
                  "pending",
                  "compact",
                  "title",
                  "description",
                  "onRetry"
                ])) : createCommentVNode("", true),
                unref(metadata) ? (openBlock(), createBlock(_component_GalleryStats, {
                  key: 1,
                  stats: unref(stats)
                }, null, 8, ["stats"])) : createCommentVNode("", true),
                unref(metadata) ? (openBlock(), createBlock(_component_GalleryGearCard, {
                  key: 2,
                  gear: unref(metadata).gear
                }, null, 8, ["gear"])) : createCommentVNode("", true)
              ]),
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
var _sfc_setup = gallery_vue_vue_type_script_setup_true_lang_default.setup;
gallery_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/gallery.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var gallery_default = /* @__PURE__ */ _plugin_vue_export_helper_default(gallery_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-78f7411e"]]);

export { gallery_default as default };
//# sourceMappingURL=gallery-CB6nQvaO.mjs.map
