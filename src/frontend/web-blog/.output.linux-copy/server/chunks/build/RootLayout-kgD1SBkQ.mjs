import { _ as _plugin_vue_export_helper_default, k as useRoute, a0 as useSiteSettings, L as useMotionPreference, s as ssrRenderList$1, x as components_default, N as NuxtLink } from '../virtual/entry.mjs';
import { T as ThemeComponent_default } from './ThemeComponent-B2167uAZ.mjs';
import { u as useNavItems, T as ThemeSwitcher_default, A as AppearanceEntry_default } from './useNavItems-C27MRx3i.mjs';
import { S as SiteAnnouncement_default } from './SiteAnnouncement-s3xCe6YK.mjs';
import { defineComponent, ref, mergeProps, unref, withCtx, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';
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
import './LiveOnlineBadge-CFnYOPt_.mjs';
import './useApiLatency-CU5mn2k7.mjs';

var RootLayout_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "RootLayout",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const { navItems } = useNavItems();
    const { settings: siteSettings } = useSiteSettings();
    const windowScroll = ref(0);
    function isActive(to) {
      const path = route.path.replace(/\/$/, "") || "/";
      if (path === to) return true;
      if (to === "/" && path === "/moments") return true;
      return false;
    }
    const hoveredIndex = ref(-1);
    const { reducedMotion } = useMotionPreference();
    function onDockItemEnter(index) {
      hoveredIndex.value = index;
    }
    function getDockItemStyle(index) {
      if (reducedMotion.value || hoveredIndex.value < 0) return {};
      const distance = Math.abs(index - hoveredIndex.value);
      if (distance === 0) return { "--dock-scale": "var(--dock-icon-scale-hover, 1.3)" };
      if (distance === 1) return { "--dock-scale": "var(--dock-icon-scale-neighbor, 1.15)" };
      if (distance === 2) return { "--dock-scale": "1.05" };
      return {};
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonSiteAnnouncement = SiteAnnouncement_default;
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      const _component_BlogThemeSwitcher = ThemeSwitcher_default;
      const _component_BlogAppearanceEntry = AppearanceEntry_default;
      const _component_ThemeComponent = ThemeComponent_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "page-root theme-dock" }, _attrs))} data-v-9ae812b3><main id="main-content" class="dock-body" tabindex="-1" data-v-9ae812b3><div class="main-content" data-v-9ae812b3>`);
      _push(ssrRenderComponent(_component_CommonSiteAnnouncement, {
        content: unref(siteSettings).announcement,
        date: unref(siteSettings).announcementUpdatedAt
      }, null, _parent));
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div></main><nav id="site-navigation" class="dock-bar"${ssrRenderAttr("aria-label", _ctx.$t("theme.shell.mainNav"))} data-v-9ae812b3><div class="dock-bar__inner" data-v-9ae812b3><!--[-->`);
      ssrRenderList$1(unref(navItems), (item, index) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: item.to,
          to: item.to,
          target: item.newTab ? "_blank" : void 0,
          "aria-label": item.label,
          class: ["dock-item", { active: isActive(item.to) }],
          "aria-current": isActive(item.to) ? "page" : void 0,
          style: getDockItemStyle(index),
          onMouseenter: ($event) => onDockItemEnter(index)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: item.icon,
                class: "dock-item__icon"
              }, null, _parent2, _scopeId));
              _push2(`<span class="dock-item__label" data-v-9ae812b3${_scopeId}>${ssrInterpolate(item.label)}</span>`);
            } else return [createVNode(_component_Icon, {
              name: item.icon,
              class: "dock-item__icon"
            }, null, 8, ["name"]), createVNode("span", { class: "dock-item__label" }, toDisplayString(item.label), 1)];
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--><div class="dock-bar__divider" data-v-9ae812b3></div><div class="dock-item dock-item--action" data-v-9ae812b3>`);
      _push(ssrRenderComponent(_component_BlogThemeSwitcher, null, null, _parent));
      _push(`</div><div class="dock-item dock-item--action" data-v-9ae812b3>`);
      _push(ssrRenderComponent(_component_BlogAppearanceEntry, null, null, _parent));
      _push(`</div>`);
      if (unref(windowScroll) > 300) {
        _push(`<button class="dock-item dock-item--action" type="button"${ssrRenderAttr("aria-label", _ctx.$t("theme.shell.backToTop"))} data-v-9ae812b3>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:arrow-up",
          size: "18"
        }, null, _parent));
        _push(`</button>`);
      } else _push(`<!---->`);
      _push(`</div></nav><footer class="dock-footer" data-v-9ae812b3>`);
      _push(ssrRenderComponent(_component_ThemeComponent, { name: "StatusFooter" }, null, _parent));
      _push(`</footer></div>`);
    };
  }
});
var _sfc_setup = RootLayout_vue_vue_type_script_setup_true_lang_default.setup;
RootLayout_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../themes/dock/app/components/RootLayout.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var RootLayout_default = /* @__PURE__ */ _plugin_vue_export_helper_default(RootLayout_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-9ae812b3"]]);

export { RootLayout_default as default };
//# sourceMappingURL=RootLayout-kgD1SBkQ.mjs.map
