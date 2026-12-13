import { y as __exportAll, _ as _plugin_vue_export_helper_default, c as useRouter, b as useCurrentUser, u as useI18n, x as components_default, j as useToast } from '../virtual/entry.mjs';
import { defineComponent, ref, unref, mergeProps, useSSRContext } from 'vue';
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

var StatusFooterUserMenu_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "StatusFooterUserMenu",
  __ssrInlineRender: true,
  props: { isOpen: { type: Boolean } },
  emits: ["close"],
  setup(__props, { expose: __expose, emit: __emit }) {
    useRouter();
    const { isLoggedIn, currentUser, logout } = useCurrentUser();
    const { info } = useToast();
    const { t } = useI18n();
    const userMenuRef = ref(null);
    __expose({ menuEl: userMenuRef });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      if (__props.isOpen && unref(isLoggedIn)) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          ref_key: "userMenuRef",
          ref: userMenuRef,
          class: "nexus-bar__user-menu",
          role: "menu"
        }, _attrs))} data-v-7d272717><div class="nexus-bar__user-menu-header" data-v-7d272717><div class="nexus-bar__user-menu-name" data-v-7d272717>${ssrInterpolate(unref(currentUser)?.nickname)}</div><div class="nexus-bar__user-menu-email" data-v-7d272717>${ssrInterpolate(unref(currentUser)?.email)}</div></div><div class="nexus-bar__user-menu-divider" data-v-7d272717></div><button type="button" class="nexus-bar__user-menu-item" role="menuitem" data-v-7d272717>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:user",
          size: "14"
        }, null, _parent));
        _push(`<span data-v-7d272717>${ssrInterpolate(_ctx.$t("theme.nexus.statusBar.profile"))}</span></button><button type="button" class="nexus-bar__user-menu-item" role="menuitem" data-v-7d272717>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:settings",
          size: "14"
        }, null, _parent));
        _push(`<span data-v-7d272717>${ssrInterpolate(_ctx.$t("theme.nexus.statusBar.managePosts"))}</span></button><div class="nexus-bar__user-menu-divider" data-v-7d272717></div><button type="button" class="nexus-bar__user-menu-item nexus-bar__user-menu-item--danger" role="menuitem" data-v-7d272717>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:log-out",
          size: "14"
        }, null, _parent));
        _push(`<span data-v-7d272717>${ssrInterpolate(_ctx.$t("theme.nexus.statusBar.logout"))}</span></button></div>`);
      } else _push(`<!---->`);
    };
  }
});
var StatusFooterUserMenu_exports = /* @__PURE__ */ __exportAll({ default: () => StatusFooterUserMenu_default });
var _sfc_setup = StatusFooterUserMenu_vue_vue_type_script_setup_true_lang_default.setup;
StatusFooterUserMenu_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../themes/nexus/app/components/StatusFooterUserMenu.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var StatusFooterUserMenu_default = /* @__PURE__ */ _plugin_vue_export_helper_default(StatusFooterUserMenu_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-7d272717"]]);

export { StatusFooterUserMenu_exports as n, StatusFooterUserMenu_default as t };
//# sourceMappingURL=StatusFooterUserMenu-C1-W6Kur.mjs.map
