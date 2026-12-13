import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, k as useRoute, x as components_default, N as NuxtLink, q as navigateTo } from '../virtual/entry.mjs';
import { A as AuthLoginForm_default } from './AuthLoginForm-BE_62JJR.mjs';
import { u as useSetupStatus, a as useDevPreview } from './useDevPreview-B-o3DsCk.mjs';
import { defineComponent, ref, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { z as publicAssetsURL } from '../nitro/nitro.mjs';
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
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
import 'node:crypto';
import './useLoginDrawer-D_vXOOgP.mjs';
import '@vueuse/core';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:events';
import 'consola';
import 'vue-router';
import 'markdown-it';
import 'isomorphic-dompurify';
import 'node:async_hooks';
import '@iconify/utils';
import 'sitemapd/parse';
import 'ipx';

var _virtual_public__2Ficon_default = publicAssetsURL("/icon.svg");
var login_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "login",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-system.layout.titleLogin"),
      robots: "noindex, nofollow"
    });
    const route = useRoute();
    const showHelp = ref(false);
    const needsSetup = ref(false);
    useSetupStatus();
    useDevPreview();
    async function entered() {
      const next = typeof route.query.next === "string" && (route.query.next === "/admin" || route.query.next.startsWith("/admin/")) ? route.query.next : "/admin";
      await navigateTo(next);
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_NuxtLink = NuxtLink;
      const _component_AuthLoginForm = AuthLoginForm_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "login-page" }, _attrs))} data-v-e7901d9b><section class="login" aria-labelledby="login-title" data-v-e7901d9b><header class="login__head" data-v-e7901d9b><div class="login__brand" data-v-e7901d9b><img class="login__mark"${ssrRenderAttr("src", _virtual_public__2Ficon_default)} alt="" width="44" height="44" data-v-e7901d9b></div><div data-v-e7901d9b><h1 id="login-title" class="login__title" data-v-e7901d9b>${ssrInterpolate(unref(t)("admin-system.layout.titleLogin"))}</h1></div></header>`);
      if (unref(route).query.changed === "1") {
        _push(`<p class="login__notice login__notice--info" role="status" data-v-e7901d9b>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:check-circle",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`<span data-v-e7901d9b>${ssrInterpolate(unref(t)("admin-system.login.changed"))}</span></p>`);
      } else _push(`<!---->`);
      if (unref(route).query.setup === "done") {
        _push(`<p class="login__notice login__notice--info" role="status" data-v-e7901d9b>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:check-circle",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`<span data-v-e7901d9b>${ssrInterpolate(unref(t)("admin-system.login.setupDone"))}</span></p>`);
      } else if (unref(needsSetup)) {
        _push(`<div class="login__setup" role="status" data-v-e7901d9b><p data-v-e7901d9b>${ssrInterpolate(unref(t)("admin-system.login.setupNeeded"))}</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, { to: "/setup" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:wand-sparkles",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(`${ssrInterpolate(unref(t)("admin-system.login.setupLink"))}`);
            } else return [createVNode(_component_Icon, {
              name: "lucide:wand-sparkles",
              "aria-hidden": "true"
            }), createTextVNode(toDisplayString(unref(t)("admin-system.login.setupLink")), 1)];
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else _push(`<!---->`);
      _push(ssrRenderComponent(_component_AuthLoginForm, {
        "hide-hint": "",
        onAuthenticated: entered,
        onSwitchView: ($event) => showHelp.value = !unref(showHelp)
      }, null, _parent));
      if (unref(showHelp)) _push(`<p class="login__help" data-v-e7901d9b>${ssrInterpolate(unref(t)("admin-system.login.help"))}</p>`);
      else _push(`<!---->`);
      _push(`</section></div>`);
    };
  }
});
var _sfc_setup = login_vue_vue_type_script_setup_true_lang_default.setup;
login_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/login.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var login_default = /* @__PURE__ */ _plugin_vue_export_helper_default(login_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e7901d9b"]]);

export { login_default as default };
//# sourceMappingURL=login-Cbut1gsH.mjs.map
