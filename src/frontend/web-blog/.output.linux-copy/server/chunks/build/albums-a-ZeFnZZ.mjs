import { _ as _plugin_vue_export_helper_default, u as useI18n, k as useRoute, c as useRouter, w as usePageSeo, S as StateBlock_default, aM as SearchBox_default, a7 as useAsyncData, s as ssrRenderList$1, N as NuxtLink, x as components_default, D as formatDate } from '../virtual/entry.mjs';
import { I as ImageFrame_default } from './ImageFrame-CjeLd5cK.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { u as useAlbumRepository } from './useAlbumRepository-CpwmgcUK.mjs';
import { a as albumQuery } from './query-CzrsXdUu.mjs';
import { P as PageFrame_default } from './PageFrame-DQ7VBdN0.mjs';
import { P as PageHeader_default } from './PageHeader-BBJkjLrt.mjs';
import { defineComponent, withAsyncContext, computed, mergeProps, withCtx, unref, openBlock, createBlock, createCommentVNode, toDisplayString, createVNode, isRef, ref, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderAttrs } from 'vue/server-renderer';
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

var AlbumCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "AlbumCard",
  __ssrInlineRender: true,
  props: { album: {} },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      const _component_CommonImageFrame = ImageFrame_default;
      const _component_Icon = components_default;
      _push(`<li${ssrRenderAttrs(mergeProps({ class: "album-card" }, _attrs))} data-v-1a059dd6>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: `/albums/${__props.album.id}`,
        class: "album-card__link"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="album-card__cover" data-v-1a059dd6${_scopeId}>`);
            if (__props.album.cover) _push2(ssrRenderComponent(_component_CommonImageFrame, {
              src: __props.album.cover,
              alt: __props.album.title,
              fit: "cover",
              sizes: "(max-width: 640px) 100vw, 320px"
            }, null, _parent2, _scopeId));
            else {
              _push2(`<span class="album-card__placeholder" aria-hidden="true" data-v-1a059dd6${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:images",
                size: "28"
              }, null, _parent2, _scopeId));
              _push2(`</span>`);
            }
            _push2(`<span class="album-card__count" data-v-1a059dd6${_scopeId}>${ssrInterpolate(_ctx.$t("misc.album.card.count", { count: __props.album.photoCount }, __props.album.photoCount))}</span></div><div class="album-card__body" data-v-1a059dd6${_scopeId}><h3 class="album-card__title" data-v-1a059dd6${_scopeId}>${ssrInterpolate(__props.album.title)}</h3>`);
            if (__props.album.description) _push2(`<p class="album-card__description" data-v-1a059dd6${_scopeId}>${ssrInterpolate(__props.album.description)}</p>`);
            else _push2(`<!---->`);
            if (__props.album.publishedAt) _push2(`<p class="album-card__meta" data-v-1a059dd6${_scopeId}><time${ssrRenderAttr("datetime", __props.album.publishedAt)} data-v-1a059dd6${_scopeId}>${ssrInterpolate(("formatDate" in _ctx ? _ctx.formatDate : unref(formatDate))(__props.album.publishedAt))}</time></p>`);
            else _push2(`<!---->`);
            _push2(`</div>`);
          } else return [createVNode("div", { class: "album-card__cover" }, [__props.album.cover ? (openBlock(), createBlock(_component_CommonImageFrame, {
            key: 0,
            src: __props.album.cover,
            alt: __props.album.title,
            fit: "cover",
            sizes: "(max-width: 640px) 100vw, 320px"
          }, null, 8, ["src", "alt"])) : (openBlock(), createBlock("span", {
            key: 1,
            class: "album-card__placeholder",
            "aria-hidden": "true"
          }, [createVNode(_component_Icon, {
            name: "lucide:images",
            size: "28"
          })])), createVNode("span", { class: "album-card__count" }, toDisplayString(_ctx.$t("misc.album.card.count", { count: __props.album.photoCount }, __props.album.photoCount)), 1)]), createVNode("div", { class: "album-card__body" }, [
            createVNode("h3", { class: "album-card__title" }, toDisplayString(__props.album.title), 1),
            __props.album.description ? (openBlock(), createBlock("p", {
              key: 0,
              class: "album-card__description"
            }, toDisplayString(__props.album.description), 1)) : createCommentVNode("", true),
            __props.album.publishedAt ? (openBlock(), createBlock("p", {
              key: 1,
              class: "album-card__meta"
            }, [createVNode("time", { datetime: __props.album.publishedAt }, toDisplayString(("formatDate" in _ctx ? _ctx.formatDate : unref(formatDate))(__props.album.publishedAt)), 9, ["datetime"])])) : createCommentVNode("", true)
          ])];
        }),
        _: 1
      }, _parent));
      _push(`</li>`);
    };
  }
});
var _sfc_setup$2 = AlbumCard_vue_vue_type_script_setup_true_lang_default.setup;
AlbumCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/album/AlbumCard.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var AlbumCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(AlbumCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1a059dd6"]]), { __name: "AlbumCard" });
var AlbumGrid_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "AlbumGrid",
  __ssrInlineRender: true,
  props: { albums: {} },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AlbumCard = AlbumCard_default;
      _push(`<ul${ssrRenderAttrs(mergeProps({ class: "album-grid" }, _attrs))} data-v-067f06d9><!--[-->`);
      ssrRenderList$1(__props.albums, (album) => {
        _push(ssrRenderComponent(_component_AlbumCard, {
          key: album.id,
          album
        }, null, _parent));
      });
      _push(`<!--]--></ul>`);
    };
  }
});
var _sfc_setup$1 = AlbumGrid_vue_vue_type_script_setup_true_lang_default.setup;
AlbumGrid_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/album/AlbumGrid.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var AlbumGrid_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(AlbumGrid_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-067f06d9"]]), { __name: "AlbumGrid" });
async function useAlbums() {
  const route = useRoute();
  const router = useRouter();
  const repo = useAlbumRepository();
  const query = computed(() => albumQuery(route.query));
  const ready = ref(false);
  const feed = await useAsyncData("album-feed", () => repo.list(query.value), { watch: [query] });
  const albums = computed(() => feed.data.value?.items ?? []);
  const total = computed(() => feed.data.value?.total ?? null);
  const pageSize = computed(() => feed.data.value?.pageSize ?? query.value.pageSize);
  function changeQuery(patch) {
    return router.push({
      path: "/albums",
      query: {
        ...route.query,
        ...patch
      }
    });
  }
  return {
    query,
    ready,
    albums,
    total,
    pageSize,
    pending: feed.pending,
    error: feed.error,
    refresh: feed.refresh,
    changeQuery
  };
}
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const route = useRoute();
    const router = useRouter();
    const { query, albums, total, pageSize, pending, error, refresh, changeQuery } = ([__temp, __restore] = withAsyncContext(() => useAlbums()), __temp = await __temp, __restore(), __temp);
    usePageSeo({
      title: () => t("misc.album.page.title"),
      description: () => t("misc.album.page.seoDescription"),
      type: "website",
      image: () => albums.value[0]?.cover ?? void 0,
      imageAlt: () => albums.value[0]?.title
    });
    const keyword = computed({
      get: () => typeof route.query.q === "string" ? route.query.q : "",
      set: (q) => {
        router.replace({
          path: "/albums",
          query: {
            ...route.query,
            q: q || void 0,
            page: void 0
          }
        });
      }
    });
    const filtered = computed(() => !!query.value.q);
    function clearFilters() {
      changeQuery({ q: void 0 });
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonPageFrame = PageFrame_default;
      const _component_CommonPageHeader = PageHeader_default;
      const _component_CommonSearchBox = SearchBox_default;
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_CommonStateBlock = StateBlock_default;
      const _component_AlbumGrid = AlbumGrid_default;
      _push(ssrRenderComponent(_component_CommonPageFrame, mergeProps({
        class: "main-inner",
        "header-key": "albums"
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonPageHeader, {
            title: _ctx.$t("misc.album.page.title"),
            subtitle: _ctx.$t("misc.album.page.subtitle"),
            icon: "lucide:images"
          }, {
            action: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) _push3(ssrRenderComponent(_component_CommonSearchBox, {
                modelValue: unref(keyword),
                "onUpdate:modelValue": ($event) => isRef(keyword) ? keyword.value = $event : null,
                label: _ctx.$t("misc.album.page.searchLabel"),
                placeholder: _ctx.$t("misc.album.page.searchPlaceholder")
              }, null, _parent3, _scopeId2));
              else return [createVNode(_component_CommonSearchBox, {
                modelValue: unref(keyword),
                "onUpdate:modelValue": ($event) => isRef(keyword) ? keyword.value = $event : null,
                label: _ctx.$t("misc.album.page.searchLabel"),
                placeholder: _ctx.$t("misc.album.page.searchPlaceholder")
              }, null, 8, [
                "modelValue",
                "onUpdate:modelValue",
                "label",
                "placeholder"
              ])];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonPageHeader, {
            title: _ctx.$t("misc.album.page.title"),
            subtitle: _ctx.$t("misc.album.page.subtitle"),
            icon: "lucide:images"
          }, {
            action: withCtx(() => [createVNode(_component_CommonSearchBox, {
              modelValue: unref(keyword),
              "onUpdate:modelValue": ($event) => isRef(keyword) ? keyword.value = $event : null,
              label: _ctx.$t("misc.album.page.searchLabel"),
              placeholder: _ctx.$t("misc.album.page.searchPlaceholder")
            }, null, 8, [
              "modelValue",
              "onUpdate:modelValue",
              "label",
              "placeholder"
            ])]),
            _: 1
          }, 8, ["title", "subtitle"])];
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonCustomScrollbar, {
            class: "albums-body",
            "viewport-class": "albums-viewport",
            "show-back-to-top": false,
            primary: ""
          }, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                if (unref(pending) || unref(error)) _push3(ssrRenderComponent(_component_CommonRequestFeedback, {
                  pending: unref(pending),
                  compact: unref(albums).length > 0,
                  title: unref(error)?.message || _ctx.$t("misc.album.page.loading"),
                  onRetry: ($event) => unref(refresh)()
                }, null, _parent3, _scopeId2));
                else _push3(`<!---->`);
                if (unref(total)) _push3(`<p role="status" class="albums-result" data-v-83e7ce85${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.album.page.summary", {
                  count: unref(total),
                  page: unref(query).page
                }, unref(total)))}</p>`);
                else _push3(`<!---->`);
                if (!unref(pending) && !unref(error) && !unref(albums).length) _push3(ssrRenderComponent(_component_CommonStateBlock, {
                  icon: "lucide:images",
                  title: unref(filtered) ? _ctx.$t("misc.album.empty.filteredTitle") : _ctx.$t("misc.album.empty.title"),
                  description: unref(filtered) ? _ctx.$t("misc.album.empty.filteredDescription") : _ctx.$t("misc.album.empty.description"),
                  "action-label": unref(filtered) ? _ctx.$t("misc.album.page.clearFilters") : void 0,
                  onAction: clearFilters
                }, null, _parent3, _scopeId2));
                else _push3(ssrRenderComponent(_component_AlbumGrid, { albums: unref(albums) }, null, _parent3, _scopeId2));
                if (unref(total) !== null && (unref(total) > unref(pageSize) || unref(query).page > 1)) _push3(`<nav class="albums-pagination"${ssrRenderAttr("aria-label", _ctx.$t("misc.album.page.pagination"))} data-v-83e7ce85${_scopeId2}><button type="button"${ssrIncludeBooleanAttr(unref(pending) || unref(query).page <= 1) ? " disabled" : ""} data-v-83e7ce85${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.shared.prevPage"))}</button><span data-v-83e7ce85${_scopeId2}>${ssrInterpolate(unref(query).page)} / ${ssrInterpolate(Math.max(1, Math.ceil(unref(total) / unref(pageSize))))}</span><button type="button"${ssrIncludeBooleanAttr(unref(pending) || unref(query).page * unref(pageSize) >= unref(total)) ? " disabled" : ""} data-v-83e7ce85${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.shared.nextPage"))}</button></nav>`);
                else _push3(`<!---->`);
              } else return [
                unref(pending) || unref(error) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                  key: 0,
                  pending: unref(pending),
                  compact: unref(albums).length > 0,
                  title: unref(error)?.message || _ctx.$t("misc.album.page.loading"),
                  onRetry: ($event) => unref(refresh)()
                }, null, 8, [
                  "pending",
                  "compact",
                  "title",
                  "onRetry"
                ])) : createCommentVNode("", true),
                unref(total) ? (openBlock(), createBlock("p", {
                  key: 1,
                  role: "status",
                  class: "albums-result"
                }, toDisplayString(_ctx.$t("misc.album.page.summary", {
                  count: unref(total),
                  page: unref(query).page
                }, unref(total))), 1)) : createCommentVNode("", true),
                !unref(pending) && !unref(error) && !unref(albums).length ? (openBlock(), createBlock(_component_CommonStateBlock, {
                  key: 2,
                  icon: "lucide:images",
                  title: unref(filtered) ? _ctx.$t("misc.album.empty.filteredTitle") : _ctx.$t("misc.album.empty.title"),
                  description: unref(filtered) ? _ctx.$t("misc.album.empty.filteredDescription") : _ctx.$t("misc.album.empty.description"),
                  "action-label": unref(filtered) ? _ctx.$t("misc.album.page.clearFilters") : void 0,
                  onAction: clearFilters
                }, null, 8, [
                  "title",
                  "description",
                  "action-label"
                ])) : (openBlock(), createBlock(_component_AlbumGrid, {
                  key: 3,
                  albums: unref(albums)
                }, null, 8, ["albums"])),
                unref(total) !== null && (unref(total) > unref(pageSize) || unref(query).page > 1) ? (openBlock(), createBlock("nav", {
                  key: 4,
                  class: "albums-pagination",
                  "aria-label": _ctx.$t("misc.album.page.pagination")
                }, [
                  createVNode("button", {
                    type: "button",
                    disabled: unref(pending) || unref(query).page <= 1,
                    onClick: ($event) => unref(changeQuery)({ page: unref(query).page - 1 })
                  }, toDisplayString(_ctx.$t("misc.shared.prevPage")), 9, ["disabled", "onClick"]),
                  createVNode("span", null, toDisplayString(unref(query).page) + " / " + toDisplayString(Math.max(1, Math.ceil(unref(total) / unref(pageSize)))), 1),
                  createVNode("button", {
                    type: "button",
                    disabled: unref(pending) || unref(query).page * unref(pageSize) >= unref(total),
                    onClick: ($event) => unref(changeQuery)({ page: unref(query).page + 1 })
                  }, toDisplayString(_ctx.$t("misc.shared.nextPage")), 9, ["disabled", "onClick"])
                ], 8, ["aria-label"])) : createCommentVNode("", true)
              ];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonCustomScrollbar, {
            class: "albums-body",
            "viewport-class": "albums-viewport",
            "show-back-to-top": false,
            primary: ""
          }, {
            default: withCtx(() => [
              unref(pending) || unref(error) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                key: 0,
                pending: unref(pending),
                compact: unref(albums).length > 0,
                title: unref(error)?.message || _ctx.$t("misc.album.page.loading"),
                onRetry: ($event) => unref(refresh)()
              }, null, 8, [
                "pending",
                "compact",
                "title",
                "onRetry"
              ])) : createCommentVNode("", true),
              unref(total) ? (openBlock(), createBlock("p", {
                key: 1,
                role: "status",
                class: "albums-result"
              }, toDisplayString(_ctx.$t("misc.album.page.summary", {
                count: unref(total),
                page: unref(query).page
              }, unref(total))), 1)) : createCommentVNode("", true),
              !unref(pending) && !unref(error) && !unref(albums).length ? (openBlock(), createBlock(_component_CommonStateBlock, {
                key: 2,
                icon: "lucide:images",
                title: unref(filtered) ? _ctx.$t("misc.album.empty.filteredTitle") : _ctx.$t("misc.album.empty.title"),
                description: unref(filtered) ? _ctx.$t("misc.album.empty.filteredDescription") : _ctx.$t("misc.album.empty.description"),
                "action-label": unref(filtered) ? _ctx.$t("misc.album.page.clearFilters") : void 0,
                onAction: clearFilters
              }, null, 8, [
                "title",
                "description",
                "action-label"
              ])) : (openBlock(), createBlock(_component_AlbumGrid, {
                key: 3,
                albums: unref(albums)
              }, null, 8, ["albums"])),
              unref(total) !== null && (unref(total) > unref(pageSize) || unref(query).page > 1) ? (openBlock(), createBlock("nav", {
                key: 4,
                class: "albums-pagination",
                "aria-label": _ctx.$t("misc.album.page.pagination")
              }, [
                createVNode("button", {
                  type: "button",
                  disabled: unref(pending) || unref(query).page <= 1,
                  onClick: ($event) => unref(changeQuery)({ page: unref(query).page - 1 })
                }, toDisplayString(_ctx.$t("misc.shared.prevPage")), 9, ["disabled", "onClick"]),
                createVNode("span", null, toDisplayString(unref(query).page) + " / " + toDisplayString(Math.max(1, Math.ceil(unref(total) / unref(pageSize)))), 1),
                createVNode("button", {
                  type: "button",
                  disabled: unref(pending) || unref(query).page * unref(pageSize) >= unref(total),
                  onClick: ($event) => unref(changeQuery)({ page: unref(query).page + 1 })
                }, toDisplayString(_ctx.$t("misc.shared.nextPage")), 9, ["disabled", "onClick"])
              ], 8, ["aria-label"])) : createCommentVNode("", true)
            ]),
            _: 1
          })];
        }),
        _: 1
      }, _parent));
    };
  }
});
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/albums/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var albums_default = /* @__PURE__ */ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-83e7ce85"]]);

export { albums_default as default };
//# sourceMappingURL=albums-a-ZeFnZZ.mjs.map
