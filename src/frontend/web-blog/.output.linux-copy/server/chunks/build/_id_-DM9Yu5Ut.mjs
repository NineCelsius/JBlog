import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, k as useRoute, N as NuxtLink, C as ClientOnly } from '../virtual/entry.mjs';
import { P as PageHeader_default } from './PageHeader-DWpjTgST.mjs';
import { L as ListSkeleton_default } from './ListSkeleton-BLTXGsNN.mjs';
import { u as useAdminAlbumEditor } from './useAdminAlbumEditor-D5Nrk3y_.mjs';
import { defineComponent, computed, mergeProps, withCtx, createTextVNode, toDisplayString, unref, createVNode, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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
import './useAlbumRepository-CpwmgcUK.mjs';

var _id__vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-media.albumEditor.editTitle"),
      robots: "noindex, nofollow"
    });
    const route = useRoute();
    const editor = useAdminAlbumEditor(Number(route.params.id));
    const { album, photos, pending, saving, dirty, error, notice, reload, removeAlbum} = editor;
    computed({
      get: () => photos.value,
      set: () => void 0
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminPageHeader = PageHeader_default;
      const _component_NuxtLink = NuxtLink;
      const _component_AdminListSkeleton = ListSkeleton_default;
      const _component_ClientOnly = ClientOnly;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "admin-album-editor" }, _attrs))} data-v-a0f1fbec>`);
      _push(ssrRenderComponent(_component_AdminPageHeader, {
        title: _ctx.$t("admin-media.albumEditor.editTitle"),
        intro: _ctx.$t("admin-media.albumEditor.introEdit")
      }, {
        actions: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_NuxtLink, {
              class: "admin-btn admin-btn--ghost",
              to: "/admin/albums"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) _push3(`${ssrInterpolate(_ctx.$t("admin-media.albumEditor.back"))}`);
                else return [createTextVNode(toDisplayString(_ctx.$t("admin-media.albumEditor.back")), 1)];
              }),
              _: 1
            }, _parent2, _scopeId));
            if (unref(album)) _push2(ssrRenderComponent(_component_NuxtLink, {
              class: "admin-btn admin-btn--ghost",
              to: `/albums/${unref(album).id}`
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) _push3(`${ssrInterpolate(_ctx.$t("admin-media.albumList.viewPublished"))}`);
                else return [createTextVNode(toDisplayString(_ctx.$t("admin-media.albumList.viewPublished")), 1)];
              }),
              _: 1
            }, _parent2, _scopeId));
            else _push2(`<!---->`);
            _push2(`<button type="button" class="admin-btn admin-btn--ghost"${ssrIncludeBooleanAttr(unref(saving)) ? " disabled" : ""} data-v-a0f1fbec${_scopeId}>${ssrInterpolate(_ctx.$t("admin-media.albumEditor.reload"))}</button><button type="button" class="admin-btn admin-btn--ghost"${ssrIncludeBooleanAttr(unref(saving) || !unref(album)) ? " disabled" : ""} data-v-a0f1fbec${_scopeId}>${ssrInterpolate(_ctx.$t("admin-media.albumEditor.deleteAlbum"))}</button>`);
          } else return [
            createVNode(_component_NuxtLink, {
              class: "admin-btn admin-btn--ghost",
              to: "/admin/albums"
            }, {
              default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("admin-media.albumEditor.back")), 1)]),
              _: 1
            }),
            unref(album) ? (openBlock(), createBlock(_component_NuxtLink, {
              key: 0,
              class: "admin-btn admin-btn--ghost",
              to: `/albums/${unref(album).id}`
            }, {
              default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("admin-media.albumList.viewPublished")), 1)]),
              _: 1
            }, 8, ["to"])) : createCommentVNode("", true),
            createVNode("button", {
              type: "button",
              class: "admin-btn admin-btn--ghost",
              disabled: unref(saving),
              onClick: unref(reload)
            }, toDisplayString(_ctx.$t("admin-media.albumEditor.reload")), 9, ["disabled", "onClick"]),
            createVNode("button", {
              type: "button",
              class: "admin-btn admin-btn--ghost",
              disabled: unref(saving) || !unref(album),
              onClick: unref(removeAlbum)
            }, toDisplayString(_ctx.$t("admin-media.albumEditor.deleteAlbum")), 9, ["disabled", "onClick"])
          ];
        }),
        _: 1
      }, _parent));
      if (unref(notice)) _push(`<p class="admin-album-editor__notice" role="status" data-v-a0f1fbec>${ssrInterpolate(unref(notice))}</p>`);
      else _push(`<!---->`);
      if (unref(error)) _push(`<p class="admin-album-editor__error" role="alert" data-v-a0f1fbec>${ssrInterpolate(unref(error))}</p>`);
      else _push(`<!---->`);
      if (unref(dirty)) _push(`<p class="admin-album-editor__notice" data-v-a0f1fbec>${ssrInterpolate(_ctx.$t("admin-media.albumEditor.dirtyHint"))}</p>`);
      else _push(`<!---->`);
      if (unref(pending) && !unref(album)) _push(ssrRenderComponent(_component_AdminListSkeleton, { rows: 3 }, null, _parent));
      else _push(`<!---->`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/albums/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = /* @__PURE__ */ _plugin_vue_export_helper_default(_id__vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-a0f1fbec"]]);

export { _id__default as default };
//# sourceMappingURL=_id_-DM9Yu5Ut.mjs.map
