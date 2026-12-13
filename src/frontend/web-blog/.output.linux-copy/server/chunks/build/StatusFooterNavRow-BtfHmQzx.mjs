import { y as __exportAll, _ as _plugin_vue_export_helper_default, k as useRoute, s as ssrRenderList$1, N as NuxtLink, x as components_default } from '../virtual/entry.mjs';
import { L as LiveOnlineBadge_default } from './LiveOnlineBadge-CFnYOPt_.mjs';
import { u as useNavItems, T as ThemeSwitcher_default, A as AppearanceEntry_default } from './useNavItems-C27MRx3i.mjs';
import { u as useScrollProgress } from './useScrollProgress-DUwQDofy.mjs';
import { defineComponent, computed, mergeProps, withCtx, createVNode, toDisplayString, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderStyle } from 'vue/server-renderer';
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

var StatusFooterNavRow_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "StatusFooterNavRow",
  __ssrInlineRender: true,
  emits: ["focusin"],
  setup(__props) {
    const route = useRoute();
    const { navItems } = useNavItems();
    const { scrollProgress, scrollDirection } = useScrollProgress();
    const showProgress = computed(() => scrollProgress.value > 1);
    const displayProgress = computed(() => Math.round(scrollProgress.value));
    const RING_CIRCUMFERENCE = 2 * Math.PI * 16;
    const progressRingOffset = computed(() => RING_CIRCUMFERENCE * (1 - scrollProgress.value / 100));
    function isActive(to) {
      const path = route.path.replace(/\/$/, "") || "/";
      const target = to.replace(/\/$/, "") || "/";
      return path === target || target !== "/" && path.startsWith(target + "/");
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_BlogThemeSwitcher = ThemeSwitcher_default;
      const _component_BlogAppearanceEntry = AppearanceEntry_default;
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      const _component_CommonLiveOnlineBadge = LiveOnlineBadge_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "nexus-bar__row-nav" }, _attrs))} data-v-1f5920bd><div class="nexus-bar__actions" data-v-1f5920bd>`);
      _push(ssrRenderComponent(_component_BlogThemeSwitcher, null, null, _parent));
      _push(ssrRenderComponent(_component_BlogAppearanceEntry, null, null, _parent));
      _push(`</div><div class="nexus-bar__separator" aria-hidden="true" data-v-1f5920bd></div><nav id="site-navigation" class="nexus-bar__nav"${ssrRenderAttr("aria-label", _ctx.$t("theme.shell.siteNav"))} data-v-1f5920bd><!--[-->`);
      ssrRenderList$1(unref(navItems), (item) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: item.to,
          to: item.to,
          target: item.newTab ? "_blank" : void 0,
          class: ["nexus-bar__link", { "is-active": isActive(item.to) }],
          "aria-current": isActive(item.to) ? "page" : void 0
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: item.icon,
                size: "16"
              }, null, _parent2, _scopeId));
              _push2(`<span data-v-1f5920bd${_scopeId}>${ssrInterpolate(item.label)}</span>`);
            } else return [createVNode(_component_Icon, {
              name: item.icon,
              size: "16"
            }, null, 8, ["name"]), createVNode("span", null, toDisplayString(item.label), 1)];
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></nav>`);
      _push(ssrRenderComponent(_component_CommonLiveOnlineBadge, { class: "nexus-bar__online" }, null, _parent));
      if (unref(showProgress)) {
        _push(`<button class="nexus-bar__progress" type="button"${ssrRenderAttr("aria-label", _ctx.$t(unref(scrollDirection) === "down" ? "theme.nexus.statusBar.progressDown" : "theme.nexus.statusBar.progressUp", { progress: unref(displayProgress) }))} data-v-1f5920bd><svg class="nexus-bar__progress-ring" viewBox="0 0 36 36" data-v-1f5920bd><circle class="nexus-bar__progress-ring-bg" cx="18" cy="18" r="16" data-v-1f5920bd></circle><circle class="nexus-bar__progress-ring-fill" cx="18" cy="18" r="16" style="${ssrRenderStyle({ strokeDashoffset: unref(progressRingOffset) })}" data-v-1f5920bd></circle></svg><span class="nexus-bar__progress-center" data-v-1f5920bd><span class="nexus-bar__progress-text" data-v-1f5920bd>${ssrInterpolate(unref(displayProgress))}</span>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: unref(scrollDirection) === "down" ? "lucide:arrow-down" : "lucide:arrow-up",
          size: "12",
          class: "nexus-bar__progress-icon"
        }, null, _parent));
        _push(`</span></button>`);
      } else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var StatusFooterNavRow_exports = /* @__PURE__ */ __exportAll({ default: () => StatusFooterNavRow_default });
var _sfc_setup = StatusFooterNavRow_vue_vue_type_script_setup_true_lang_default.setup;
StatusFooterNavRow_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../themes/nexus/app/components/StatusFooterNavRow.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var StatusFooterNavRow_default = /* @__PURE__ */ _plugin_vue_export_helper_default(StatusFooterNavRow_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1f5920bd"]]);

export { StatusFooterNavRow_exports as n, StatusFooterNavRow_default as t };
//# sourceMappingURL=StatusFooterNavRow-BtfHmQzx.mjs.map
