import { y as __exportAll, _ as _plugin_vue_export_helper_default, a0 as useSiteSettings, k as useRoute, N as NuxtLink, x as components_default, s as ssrRenderList$1 } from '../virtual/entry.mjs';
import { u as useNavItems, T as ThemeSwitcher_default, A as AppearanceEntry_default } from './useNavItems-C27MRx3i.mjs';
import { u as useLoginDrawer } from './useLoginDrawer-D_vXOOgP.mjs';
import { defineComponent, mergeProps, withCtx, unref, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderClass } from 'vue/server-renderer';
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
import '@vueuse/core';

var RootLayoutTopbar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "RootLayoutTopbar",
  __ssrInlineRender: true,
  props: {
    isScrolled: { type: Boolean },
    isHeroVisible: { type: Boolean },
    showProgress: { type: Boolean },
    progressClicked: { type: Boolean },
    displayProgress: {}
  },
  emits: ["progress-click"],
  setup(__props) {
    const { settings: siteSettings } = useSiteSettings();
    const route = useRoute();
    const { navItems } = useNavItems();
    const { open: openLogin } = useLoginDrawer();
    function isActive(to) {
      const path = route.path.replace(/\/$/, "") || "/";
      if (path === to) return true;
      if (to === "/" && path === "/moments") return true;
      return false;
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      const _component_BlogThemeSwitcher = ThemeSwitcher_default;
      const _component_BlogAppearanceEntry = AppearanceEntry_default;
      _push(`<header${ssrRenderAttrs(mergeProps({ class: ["aurora-topbar", {
        "aurora-topbar--scrolled": __props.isScrolled,
        "aurora-topbar--transparent": __props.isHeroVisible
      }] }, _attrs))} data-v-4ef19fc1><div class="aurora-topbar__inner" data-v-4ef19fc1>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "aurora-topbar__brand"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:pen-tool",
              size: "20"
            }, null, _parent2, _scopeId));
            _push2(`<span class="aurora-topbar__title" data-v-4ef19fc1${_scopeId}>${ssrInterpolate(unref(siteSettings).name)}</span>`);
          } else return [createVNode(_component_Icon, {
            name: "lucide:pen-tool",
            size: "20"
          }), createVNode("span", { class: "aurora-topbar__title" }, toDisplayString(unref(siteSettings).name), 1)];
        }),
        _: 1
      }, _parent));
      _push(`<nav id="site-navigation" class="aurora-topbar__nav"${ssrRenderAttr("aria-label", _ctx.$t("theme.shell.mainNav"))} data-v-4ef19fc1><!--[-->`);
      ssrRenderList$1(unref(navItems), (item) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: item.to,
          to: item.to,
          target: item.newTab ? "_blank" : void 0,
          class: ["aurora-topbar__link", { active: isActive(item.to) }],
          "aria-current": isActive(item.to) ? "page" : void 0
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: item.icon,
                size: "16"
              }, null, _parent2, _scopeId));
              _push2(`<span data-v-4ef19fc1${_scopeId}>${ssrInterpolate(item.label)}</span>`);
            } else return [createVNode(_component_Icon, {
              name: item.icon,
              size: "16"
            }, null, 8, ["name"]), createVNode("span", null, toDisplayString(item.label), 1)];
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></nav><div class="aurora-topbar__actions" data-v-4ef19fc1>`);
      if (__props.showProgress) {
        _push(`<button class="${ssrRenderClass([{ "is-clicked": __props.progressClicked }, "aurora-scroll-progress"])}" type="button"${ssrRenderAttr("aria-label", _ctx.$t("theme.shell.backToTop"))} data-v-4ef19fc1><span class="aurora-scroll-progress__text" data-v-4ef19fc1>${ssrInterpolate(__props.displayProgress)}%</span>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:arrow-up",
          size: "14",
          class: "aurora-scroll-progress__icon"
        }, null, _parent));
        _push(`</button>`);
      } else _push(`<!---->`);
      _push(ssrRenderComponent(_component_BlogThemeSwitcher, null, null, _parent));
      _push(ssrRenderComponent(_component_BlogAppearanceEntry, null, null, _parent));
      _push(`<button class="aurora-topbar__login" type="button"${ssrRenderAttr("aria-label", _ctx.$t("theme.shell.login"))} data-v-4ef19fc1>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:circle-user",
        size: "18"
      }, null, _parent));
      _push(`</button></div></div></header>`);
    };
  }
});
var RootLayoutTopbar_exports = /* @__PURE__ */ __exportAll({ default: () => RootLayoutTopbar_default });
var _sfc_setup = RootLayoutTopbar_vue_vue_type_script_setup_true_lang_default.setup;
RootLayoutTopbar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../themes/aurora/app/components/RootLayoutTopbar.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var RootLayoutTopbar_default = /* @__PURE__ */ _plugin_vue_export_helper_default(RootLayoutTopbar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-4ef19fc1"]]);

export { RootLayoutTopbar_exports as n, RootLayoutTopbar_default as t };
//# sourceMappingURL=RootLayoutTopbar-IIfnwHRo.mjs.map
