import { u as useI18n, a as useSeoMeta, k as useRoute } from '../virtual/entry.mjs';
import { P as PostWorkspace_default } from './PostWorkspace-fYIJk5zQ.mjs';
import { defineComponent, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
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
import './apiError-ow5lDKtu.mjs';
import './editor-SnOybEGj.mjs';
import './types-CCCK7fzJ.mjs';

var _id__vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-content.postList.editTitle"),
      robots: "noindex, nofollow"
    });
    const route = useRoute();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminPostWorkspace = PostWorkspace_default;
      _push(`<section${ssrRenderAttrs(_attrs)}><h1>${ssrInterpolate(_ctx.$t("admin-content.postList.editTitle"))}</h1>`);
      _push(ssrRenderComponent(_component_AdminPostWorkspace, {
        id: String(unref(route).params.id),
        key: String(unref(route).params.id)
      }, null, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/posts/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = _id__vue_vue_type_script_setup_true_lang_default;

export { _id__default as default };
//# sourceMappingURL=_id_-Bu__Yhqe.mjs.map
