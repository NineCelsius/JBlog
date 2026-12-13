import { y as __exportAll, _ as _plugin_vue_export_helper_default, aF as useSiteInfo, s as ssrRenderList$1, N as NuxtLink, T as Tooltip_default, x as components_default } from '../virtual/entry.mjs';
import { u as useApiLatency } from './useApiLatency-CU5mn2k7.mjs';
import { defineComponent, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrRenderComponent } from 'vue/server-renderer';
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

var SidebarFooterCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "SidebarFooterCard",
  __ssrInlineRender: true,
  setup(__props) {
    const { copyrightText, icp, footerLinks, poweredBy, siteStatus } = useSiteInfo();
    const { pingMs } = useApiLatency();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      const _component_CommonTooltip = Tooltip_default;
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "card sidebar-footer-card" }, _attrs))} data-v-c0eeb8cc><p class="sidebar-footer-card__copyright" data-v-c0eeb8cc>${ssrInterpolate(unref(copyrightText))} `);
      if (unref(icp)) _push(`<a class="sidebar-footer-card__icp"${ssrRenderAttr("href", unref(icp).href)} target="_blank" rel="noopener noreferrer" data-v-c0eeb8cc>${ssrInterpolate(unref(icp).number)}</a>`);
      else _push(`<!---->`);
      _push(`</p>`);
      if (unref(footerLinks).length) {
        _push(`<nav class="sidebar-footer-card__links"${ssrRenderAttr("aria-label", _ctx.$t("theme.nexus.footerCard.links"))} data-v-c0eeb8cc><!--[-->`);
        ssrRenderList$1(unref(footerLinks), (link) => {
          _push(`<!--[-->`);
          if (link.external) _push(`<a${ssrRenderAttr("href", link.href)} class="sidebar-footer-card__link"${ssrRenderAttr("target", link.newTab ? "_blank" : void 0)}${ssrRenderAttr("rel", link.newTab ? "noopener" : void 0)} data-v-c0eeb8cc>${ssrInterpolate(link.label)}</a>`);
          else _push(ssrRenderComponent(_component_NuxtLink, {
            to: link.href,
            class: "sidebar-footer-card__link"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(`${ssrInterpolate(link.label)}`);
              else return [createTextVNode(toDisplayString(link.label), 1)];
            }),
            _: 2
          }, _parent));
          _push(`<!--]-->`);
        });
        _push(`<!--]--></nav>`);
      } else _push(`<!---->`);
      _push(`<div class="sidebar-footer-card__divider" aria-hidden="true" data-v-c0eeb8cc></div><div class="sidebar-footer-card__powered" data-v-c0eeb8cc><span class="sidebar-footer-card__powered-label" data-v-c0eeb8cc>Powered by</span><!--[-->`);
      ssrRenderList$1(unref(poweredBy), (item, idx) => {
        _push(`<!--[-->`);
        if (idx > 0) _push(`<span class="sidebar-footer-card__powered-amp" aria-hidden="true" data-v-c0eeb8cc>&amp;</span>`);
        else _push(`<!---->`);
        _push(`<a${ssrRenderAttr("href", item.href)} class="sidebar-footer-card__powered-link" target="_blank" rel="noopener" data-v-c0eeb8cc>${ssrInterpolate(item.label)}</a><!--]-->`);
      });
      _push(`<!--]--></div>`);
      _push(ssrRenderComponent(_component_CommonTooltip, {
        content: _ctx.$t("layout.footer.apiLatencyTip"),
        placement: "top"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="sidebar-footer-card__status" role="status" tabindex="0" data-v-c0eeb8cc${_scopeId}>`);
            if (unref(pingMs) !== null) {
              _push2(`<span class="sidebar-footer-card__ping" data-v-c0eeb8cc${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:activity",
                size: "12"
              }, null, _parent2, _scopeId));
              _push2(` API ${ssrInterpolate(unref(pingMs))} ms </span>`);
            } else _push2(`<!---->`);
            _push2(`<span class="sidebar-footer-card__dot" data-v-c0eeb8cc${_scopeId}></span><span class="sidebar-footer-card__operational" data-v-c0eeb8cc${_scopeId}>${ssrInterpolate(unref(siteStatus).statusText)}</span></div>`);
          } else return [createVNode("div", {
            class: "sidebar-footer-card__status",
            role: "status",
            tabindex: "0"
          }, [
            unref(pingMs) !== null ? (openBlock(), createBlock("span", {
              key: 0,
              class: "sidebar-footer-card__ping"
            }, [createVNode(_component_Icon, {
              name: "lucide:activity",
              size: "12"
            }), createTextVNode(" API " + toDisplayString(unref(pingMs)) + " ms ", 1)])) : createCommentVNode("", true),
            createVNode("span", { class: "sidebar-footer-card__dot" }),
            createVNode("span", { class: "sidebar-footer-card__operational" }, toDisplayString(unref(siteStatus).statusText), 1)
          ])];
        }),
        _: 1
      }, _parent));
      _push(`</section>`);
    };
  }
});
var SidebarFooterCard_exports = /* @__PURE__ */ __exportAll({ default: () => SidebarFooterCard_default });
var _sfc_setup = SidebarFooterCard_vue_vue_type_script_setup_true_lang_default.setup;
SidebarFooterCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../themes/nexus/app/components/SidebarFooterCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var SidebarFooterCard_default = /* @__PURE__ */ _plugin_vue_export_helper_default(SidebarFooterCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-c0eeb8cc"]]);

export { SidebarFooterCard_exports as n, SidebarFooterCard_default as t };
//# sourceMappingURL=SidebarFooterCard-M0KkRKO1.mjs.map
