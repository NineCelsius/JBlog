import { u as useI18n, a as useSeoMeta, C as ClientOnly } from '../virtual/entry.mjs';
import { u as useAdminProjectEditor } from './useAdminProjectEditor-De0nS2ht.mjs';
import { defineComponent, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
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
import './editor-SnOybEGj.mjs';
import './types-CCCK7fzJ.mjs';
import './useAdminRecordEditor-Dww_Pc9L.mjs';
import './editorRecoveryStorage-CWeSsviX.mjs';
import './editorState-BhRwmybS.mjs';
import './useProjectRepository-DtEeXT-v.mjs';
import './types-DXMmUvU4.mjs';

var new_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "new",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-media.projectList.createTitle"),
      robots: "noindex, nofollow"
    });
    useAdminProjectEditor(null);
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(ClientOnly, _attrs, {}, _parent));
    };
  }
});
var _sfc_setup = new_vue_vue_type_script_setup_true_lang_default.setup;
new_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/projects/new.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var new_default = new_vue_vue_type_script_setup_true_lang_default;

export { new_default as default };
//# sourceMappingURL=new-CXYNbWnD.mjs.map
