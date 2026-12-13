import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, N as NuxtLink, C as ClientOnly } from '../virtual/entry.mjs';
import { P as PageHeader_default } from './PageHeader-DWpjTgST.mjs';
import { u as useAdminAlbumEditor } from './useAdminAlbumEditor-D5Nrk3y_.mjs';
import { defineComponent, mergeProps, withCtx, createTextVNode, toDisplayString, createVNode, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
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

var new_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "new",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-media.albumEditor.createTitle"),
      robots: "noindex, nofollow"
    });
    const { error, notice} = useAdminAlbumEditor(null);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminPageHeader = PageHeader_default;
      const _component_NuxtLink = NuxtLink;
      const _component_ClientOnly = ClientOnly;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "admin-album-editor" }, _attrs))} data-v-9ef94b17>`);
      _push(ssrRenderComponent(_component_AdminPageHeader, {
        title: _ctx.$t("admin-media.albumEditor.createTitle"),
        intro: _ctx.$t("admin-media.albumEditor.intro")
      }, {
        actions: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_NuxtLink, {
            class: "admin-btn admin-btn--ghost",
            to: "/admin/albums"
          }, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) _push3(`${ssrInterpolate(_ctx.$t("admin-media.albumEditor.back"))}`);
              else return [createTextVNode(toDisplayString(_ctx.$t("admin-media.albumEditor.back")), 1)];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_NuxtLink, {
            class: "admin-btn admin-btn--ghost",
            to: "/admin/albums"
          }, {
            default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("admin-media.albumEditor.back")), 1)]),
            _: 1
          })];
        }),
        _: 1
      }, _parent));
      if (unref(notice)) _push(`<p class="admin-album-editor__notice" role="status" data-v-9ef94b17>${ssrInterpolate(unref(notice))}</p>`);
      else _push(`<!---->`);
      if (unref(error)) _push(`<p class="admin-album-editor__error" role="alert" data-v-9ef94b17>${ssrInterpolate(unref(error))}</p>`);
      else _push(`<!---->`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup = new_vue_vue_type_script_setup_true_lang_default.setup;
new_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/albums/new.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var new_default = /* @__PURE__ */ _plugin_vue_export_helper_default(new_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-9ef94b17"]]);

export { new_default as default };
//# sourceMappingURL=new-Pgxc8ysC.mjs.map
