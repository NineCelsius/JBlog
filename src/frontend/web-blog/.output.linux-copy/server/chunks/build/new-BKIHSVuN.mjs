import { u as useI18n, a as useSeoMeta } from '../virtual/entry.mjs';
import { P as PostWorkspace_default } from './PostWorkspace-fYIJk5zQ.mjs';
import { defineComponent, useSSRContext } from 'vue';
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

var new_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "new",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-content.postList.newTitle"),
      robots: "noindex, nofollow"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminPostWorkspace = PostWorkspace_default;
      _push(`<section${ssrRenderAttrs(_attrs)}><h1>${ssrInterpolate(_ctx.$t("admin-content.postList.newTitle"))}</h1>`);
      _push(ssrRenderComponent(_component_AdminPostWorkspace, { id: null }, null, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup = new_vue_vue_type_script_setup_true_lang_default.setup;
new_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/posts/new.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var new_default = new_vue_vue_type_script_setup_true_lang_default;

export { new_default as default };
//# sourceMappingURL=new-BKIHSVuN.mjs.map
