import { _ as _plugin_vue_export_helper_default, u as useI18n, k as useRoute, w as usePageSeo, C as ClientOnly, D as formatDate, S as StateBlock_default, N as NuxtLink, c as useRouter, a7 as useAsyncData, x as components_default, s as ssrRenderList$1 } from '../virtual/entry.mjs';
import { I as ImageFrame_default } from './ImageFrame-CjeLd5cK.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { u as useAlbumRepository } from './useAlbumRepository-CpwmgcUK.mjs';
import { b as albumId } from './query-CzrsXdUu.mjs';
import { P as PageFrame_default } from './PageFrame-DQ7VBdN0.mjs';
import { P as PageHeader_default } from './PageHeader-BBJkjLrt.mjs';
import { defineComponent, withAsyncContext, mergeProps, unref, withCtx, createVNode, openBlock, createBlock, createCommentVNode, Fragment, toDisplayString, createTextVNode, ref, computed, watch, nextTick, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderAttrs, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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

var AlbumPhotoGrid_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "AlbumPhotoGrid",
  __ssrInlineRender: true,
  props: { photos: {} },
  emits: ["open"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonImageFrame = ImageFrame_default;
      _push(`<ul${ssrRenderAttrs(mergeProps({ class: "album-photo-grid" }, _attrs))} data-v-f5ea76fd><!--[-->`);
      ssrRenderList$1(__props.photos, (photo) => {
        _push(`<li data-v-f5ea76fd><button type="button" class="album-photo-grid__item"${ssrRenderAttr("aria-label", photo.caption || _ctx.$t("misc.album.detail.openPhoto"))}${ssrRenderAttr("data-focus-key", `album-photo-${photo.id}`)} data-v-f5ea76fd>`);
        _push(ssrRenderComponent(_component_CommonImageFrame, {
          src: photo.src,
          alt: photo.caption,
          width: photo.width,
          height: photo.height,
          fit: "cover",
          sizes: "(max-width: 640px) 50vw, 240px"
        }, null, _parent));
        if (photo.caption) _push(`<span class="album-photo-grid__caption" data-v-f5ea76fd>${ssrInterpolate(photo.caption)}</span>`);
        else _push(`<!---->`);
        _push(`</button></li>`);
      });
      _push(`<!--]--></ul>`);
    };
  }
});
var _sfc_setup$2 = AlbumPhotoGrid_vue_vue_type_script_setup_true_lang_default.setup;
AlbumPhotoGrid_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/album/AlbumPhotoGrid.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var AlbumPhotoGrid_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(AlbumPhotoGrid_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-f5ea76fd"]]), { __name: "AlbumPhotoGrid" });
var AlbumLightBox_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "AlbumLightBox",
  __ssrInlineRender: true,
  props: {
    photo: {},
    canPrevious: { type: Boolean },
    canNext: { type: Boolean }
  },
  emits: ["close", "move"],
  setup(__props) {
    const props = __props;
    const root = ref(null);
    watch(() => props.photo?.id, () => void nextTick(() => root.value?.focus({ preventScroll: true })));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonImageFrame = ImageFrame_default;
      const _component_Icon = components_default;
      if (__props.photo) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          ref_key: "root",
          ref: root,
          class: "album-lightbox",
          role: "dialog",
          "aria-modal": "true",
          "aria-label": __props.photo.caption || _ctx.$t("misc.album.detail.viewer")
        }, _attrs))} data-v-8c2d54b3><button type="button" class="album-lightbox__backdrop" tabindex="-1" data-v-8c2d54b3></button><figure class="album-lightbox__panel" data-v-8c2d54b3>`);
        _push(ssrRenderComponent(_component_CommonImageFrame, {
          src: __props.photo.srcLarge,
          alt: __props.photo.caption,
          width: __props.photo.width,
          height: __props.photo.height,
          fit: "contain",
          loading: "eager",
          sizes: "(max-width: 1100px) 100vw, 1100px"
        }, null, _parent));
        if (__props.photo.caption || __props.photo.takenOn || __props.photo.location) {
          _push(`<figcaption class="album-lightbox__caption" data-v-8c2d54b3>`);
          if (__props.photo.caption) _push(`<span data-v-8c2d54b3>${ssrInterpolate(__props.photo.caption)}</span>`);
          else _push(`<!---->`);
          if (__props.photo.takenOn || __props.photo.location) {
            _push(`<span class="album-lightbox__meta" data-v-8c2d54b3>`);
            if (__props.photo.takenOn) _push(`<!--[-->${ssrInterpolate(("formatDate" in _ctx ? _ctx.formatDate : unref(formatDate))(__props.photo.takenOn))}<!--]-->`);
            else _push(`<!---->`);
            if (__props.photo.location) _push(`<!--[--> \xB7 ${ssrInterpolate(__props.photo.location)}<!--]-->`);
            else _push(`<!---->`);
            _push(`</span>`);
          } else _push(`<!---->`);
          _push(`</figcaption>`);
        } else _push(`<!---->`);
        _push(`</figure><div class="album-lightbox__toolbar" data-v-8c2d54b3><button type="button"${ssrIncludeBooleanAttr(!__props.canPrevious) ? " disabled" : ""}${ssrRenderAttr("aria-label", _ctx.$t("misc.album.detail.previous"))} data-v-8c2d54b3>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:chevron-left",
          size: "20"
        }, null, _parent));
        _push(`</button><button type="button"${ssrRenderAttr("aria-label", _ctx.$t("misc.album.detail.close"))} data-v-8c2d54b3>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:x",
          size: "20"
        }, null, _parent));
        _push(`</button><button type="button"${ssrIncludeBooleanAttr(!__props.canNext) ? " disabled" : ""}${ssrRenderAttr("aria-label", _ctx.$t("misc.album.detail.next"))} data-v-8c2d54b3>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:chevron-right",
          size: "20"
        }, null, _parent));
        _push(`</button></div></div>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$1 = AlbumLightBox_vue_vue_type_script_setup_true_lang_default.setup;
AlbumLightBox_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/album/AlbumLightBox.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var AlbumLightBox_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(AlbumLightBox_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-8c2d54b3"]]), { __name: "AlbumLightBox" });
async function useAlbumDetail(id) {
  const route = useRoute();
  const router = useRouter();
  const repo = useAlbumRepository();
  const ready = ref(false);
  const feed = await useAsyncData(`album-${id}`, () => repo.detail(id));
  const photos = computed(() => feed.data.value?.photos ?? []);
  const selectedId = computed(() => ready.value ? albumId(route.query.photo) : null);
  const selectedIndex = computed(() => photos.value.findIndex((photo) => photo.id === selectedId.value));
  const selectedPhoto = computed(() => selectedIndex.value >= 0 ? photos.value[selectedIndex.value] : null);
  function open(photo) {
    return router.push({ query: {
      ...route.query,
      photo: photo.id
    } });
  }
  function close() {
    return router.push({ query: {
      ...route.query,
      photo: void 0
    } });
  }
  function move(offset) {
    const target = photos.value[selectedIndex.value + offset];
    if (target) return open(target);
    return Promise.resolve();
  }
  return {
    ready,
    album: computed(() => feed.data.value ?? null),
    photos,
    pending: feed.pending,
    error: feed.error,
    refresh: feed.refresh,
    selectedId,
    selectedPhoto,
    canPrevious: computed(() => selectedIndex.value > 0),
    canNext: computed(() => selectedIndex.value >= 0 && selectedIndex.value < photos.value.length - 1),
    open,
    close,
    move
  };
}
var _id__vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const route = useRoute();
    const id = Number(route.params.id);
    const { album, photos, pending, error, refresh, selectedPhoto, canPrevious, canNext, open, close, move } = ([__temp, __restore] = withAsyncContext(() => useAlbumDetail(id)), __temp = await __temp, __restore(), __temp);
    usePageSeo({
      title: () => album.value?.title || t("misc.album.detail.title"),
      description: () => album.value?.description || t("misc.album.detail.seoDescription"),
      type: "website",
      image: () => album.value?.cover ?? photos.value[0]?.src,
      imageAlt: () => album.value?.title
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonPageFrame = PageFrame_default;
      const _component_CommonPageHeader = PageHeader_default;
      const _component_NuxtLink = NuxtLink;
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_CommonStateBlock = StateBlock_default;
      const _component_AlbumPhotoGrid = AlbumPhotoGrid_default;
      const _component_ClientOnly = ClientOnly;
      const _component_AlbumLightBox = AlbumLightBox_default;
      _push(ssrRenderComponent(_component_CommonPageFrame, mergeProps({
        class: "main-inner",
        "header-key": `album-${unref(id)}`
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonPageHeader, {
            title: unref(album)?.title || _ctx.$t("misc.album.detail.title"),
            subtitle: unref(album)?.description || "",
            icon: "lucide:images"
          }, {
            action: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) _push3(ssrRenderComponent(_component_NuxtLink, {
                class: "album-detail__back",
                to: "/albums"
              }, {
                default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                  if (_push4) _push4(`${ssrInterpolate(_ctx.$t("misc.album.detail.back"))}`);
                  else return [createTextVNode(toDisplayString(_ctx.$t("misc.album.detail.back")), 1)];
                }),
                _: 1
              }, _parent3, _scopeId2));
              else return [createVNode(_component_NuxtLink, {
                class: "album-detail__back",
                to: "/albums"
              }, {
                default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("misc.album.detail.back")), 1)]),
                _: 1
              })];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonPageHeader, {
            title: unref(album)?.title || _ctx.$t("misc.album.detail.title"),
            subtitle: unref(album)?.description || "",
            icon: "lucide:images"
          }, {
            action: withCtx(() => [createVNode(_component_NuxtLink, {
              class: "album-detail__back",
              to: "/albums"
            }, {
              default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("misc.album.detail.back")), 1)]),
              _: 1
            })]),
            _: 1
          }, 8, ["title", "subtitle"])];
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonCustomScrollbar, {
            class: "album-detail-body",
            "viewport-class": "album-detail-viewport",
            "show-back-to-top": false,
            primary: ""
          }, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                if (unref(pending) || unref(error)) _push3(ssrRenderComponent(_component_CommonRequestFeedback, {
                  pending: unref(pending),
                  compact: unref(photos).length > 0,
                  title: unref(error)?.message || _ctx.$t("misc.album.detail.loading"),
                  onRetry: ($event) => unref(refresh)()
                }, null, _parent3, _scopeId2));
                else _push3(`<!---->`);
                if (unref(album)) {
                  _push3(`<!--[--><p class="album-detail__meta" data-v-377bdd33${_scopeId2}><span data-v-377bdd33${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.album.card.count", { count: unref(album).photoCount }, unref(album).photoCount))}</span>`);
                  if (unref(album).publishedAt) _push3(`<time${ssrRenderAttr("datetime", unref(album).publishedAt)} data-v-377bdd33${_scopeId2}>${ssrInterpolate(("formatDate" in _ctx ? _ctx.formatDate : unref(formatDate))(unref(album).publishedAt))}</time>`);
                  else _push3(`<!---->`);
                  _push3(`</p>`);
                  if (!unref(photos).length) _push3(ssrRenderComponent(_component_CommonStateBlock, {
                    icon: "lucide:image-off",
                    title: _ctx.$t("misc.album.detail.emptyTitle"),
                    description: _ctx.$t("misc.album.detail.emptyDescription")
                  }, null, _parent3, _scopeId2));
                  else _push3(ssrRenderComponent(_component_AlbumPhotoGrid, {
                    photos: unref(photos),
                    onOpen: unref(open)
                  }, null, _parent3, _scopeId2));
                  _push3(`<!--]-->`);
                } else if (!unref(pending) && !unref(error)) _push3(ssrRenderComponent(_component_CommonStateBlock, {
                  icon: "lucide:image-off",
                  title: _ctx.$t("misc.album.detail.notFoundTitle"),
                  description: _ctx.$t("misc.album.detail.notFoundDescription"),
                  "action-label": _ctx.$t("misc.album.detail.back"),
                  "action-href": "/albums"
                }, null, _parent3, _scopeId2));
                else _push3(`<!---->`);
              } else return [unref(pending) || unref(error) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                key: 0,
                pending: unref(pending),
                compact: unref(photos).length > 0,
                title: unref(error)?.message || _ctx.$t("misc.album.detail.loading"),
                onRetry: ($event) => unref(refresh)()
              }, null, 8, [
                "pending",
                "compact",
                "title",
                "onRetry"
              ])) : createCommentVNode("", true), unref(album) ? (openBlock(), createBlock(Fragment, { key: 1 }, [createVNode("p", { class: "album-detail__meta" }, [createVNode("span", null, toDisplayString(_ctx.$t("misc.album.card.count", { count: unref(album).photoCount }, unref(album).photoCount)), 1), unref(album).publishedAt ? (openBlock(), createBlock("time", {
                key: 0,
                datetime: unref(album).publishedAt
              }, toDisplayString(("formatDate" in _ctx ? _ctx.formatDate : unref(formatDate))(unref(album).publishedAt)), 9, ["datetime"])) : createCommentVNode("", true)]), !unref(photos).length ? (openBlock(), createBlock(_component_CommonStateBlock, {
                key: 0,
                icon: "lucide:image-off",
                title: _ctx.$t("misc.album.detail.emptyTitle"),
                description: _ctx.$t("misc.album.detail.emptyDescription")
              }, null, 8, ["title", "description"])) : (openBlock(), createBlock(_component_AlbumPhotoGrid, {
                key: 1,
                photos: unref(photos),
                onOpen: unref(open)
              }, null, 8, ["photos", "onOpen"]))], 64)) : !unref(pending) && !unref(error) ? (openBlock(), createBlock(_component_CommonStateBlock, {
                key: 2,
                icon: "lucide:image-off",
                title: _ctx.$t("misc.album.detail.notFoundTitle"),
                description: _ctx.$t("misc.album.detail.notFoundDescription"),
                "action-label": _ctx.$t("misc.album.detail.back"),
                "action-href": "/albums"
              }, null, 8, [
                "title",
                "description",
                "action-label"
              ])) : createCommentVNode("", true)];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonCustomScrollbar, {
            class: "album-detail-body",
            "viewport-class": "album-detail-viewport",
            "show-back-to-top": false,
            primary: ""
          }, {
            default: withCtx(() => [unref(pending) || unref(error) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
              key: 0,
              pending: unref(pending),
              compact: unref(photos).length > 0,
              title: unref(error)?.message || _ctx.$t("misc.album.detail.loading"),
              onRetry: ($event) => unref(refresh)()
            }, null, 8, [
              "pending",
              "compact",
              "title",
              "onRetry"
            ])) : createCommentVNode("", true), unref(album) ? (openBlock(), createBlock(Fragment, { key: 1 }, [createVNode("p", { class: "album-detail__meta" }, [createVNode("span", null, toDisplayString(_ctx.$t("misc.album.card.count", { count: unref(album).photoCount }, unref(album).photoCount)), 1), unref(album).publishedAt ? (openBlock(), createBlock("time", {
              key: 0,
              datetime: unref(album).publishedAt
            }, toDisplayString(("formatDate" in _ctx ? _ctx.formatDate : unref(formatDate))(unref(album).publishedAt)), 9, ["datetime"])) : createCommentVNode("", true)]), !unref(photos).length ? (openBlock(), createBlock(_component_CommonStateBlock, {
              key: 0,
              icon: "lucide:image-off",
              title: _ctx.$t("misc.album.detail.emptyTitle"),
              description: _ctx.$t("misc.album.detail.emptyDescription")
            }, null, 8, ["title", "description"])) : (openBlock(), createBlock(_component_AlbumPhotoGrid, {
              key: 1,
              photos: unref(photos),
              onOpen: unref(open)
            }, null, 8, ["photos", "onOpen"]))], 64)) : !unref(pending) && !unref(error) ? (openBlock(), createBlock(_component_CommonStateBlock, {
              key: 2,
              icon: "lucide:image-off",
              title: _ctx.$t("misc.album.detail.notFoundTitle"),
              description: _ctx.$t("misc.album.detail.notFoundDescription"),
              "action-label": _ctx.$t("misc.album.detail.back"),
              "action-href": "/albums"
            }, null, 8, [
              "title",
              "description",
              "action-label"
            ])) : createCommentVNode("", true)]),
            _: 1
          })];
        }),
        overlays: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_ClientOnly, null, {}, _parent2, _scopeId));
          else return [createVNode(_component_ClientOnly, null, {
            default: withCtx(() => [createVNode(_component_AlbumLightBox, {
              photo: unref(selectedPhoto),
              "can-previous": unref(canPrevious),
              "can-next": unref(canNext),
              onClose: unref(close),
              onMove: unref(move)
            }, null, 8, [
              "photo",
              "can-previous",
              "can-next",
              "onClose",
              "onMove"
            ])]),
            _: 1
          })];
        }),
        _: 1
      }, _parent));
    };
  }
});
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/albums/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = /* @__PURE__ */ _plugin_vue_export_helper_default(_id__vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-377bdd33"]]);

export { _id__default as default };
//# sourceMappingURL=_id_-hp_2wlIW.mjs.map
