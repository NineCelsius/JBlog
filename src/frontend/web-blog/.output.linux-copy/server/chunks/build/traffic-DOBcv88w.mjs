import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, s as ssrRenderList$1, x as components_default, a4 as renderList$1, C as ClientOnly, i as useAdminApi } from '../virtual/entry.mjs';
import { P as PageHeader_default } from './PageHeader-DWpjTgST.mjs';
import { u as useAdminReadResource } from './useAdminReadResource-d7oOiSeW.mjs';
import { defineComponent, ref, mergeProps, unref, withCtx, createVNode, openBlock, createBlock, Fragment, toDisplayString, createTextVNode, watch, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrRenderClass, ssrInterpolate, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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

function useAdminTraffic() {
  const { t } = useI18n();
  useAdminApi();
  const range = ref(30);
  const resource = useAdminReadResource();
  watch(range, () => void resource.refresh());
  return {
    range,
    ...resource
  };
}
var TRAFFIC_RANGES = [
  7,
  30,
  90
];
var traffic_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "traffic",
  __ssrInlineRender: true,
  setup(__props) {
    const { t, locale } = useI18n();
    useSeoMeta({
      title: () => t("admin-system.traffic.title"),
      robots: "noindex, nofollow"
    });
    const { range, pending, refresh } = useAdminTraffic();
    const visits = ref(null);
    async function refreshAll() {
      await Promise.all([refresh(), visits.value?.refresh()]);
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminPageHeader = PageHeader_default;
      const _component_Icon = components_default;
      const _component_ClientOnly = ClientOnly;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "admin-traffic" }, _attrs))} data-v-aadc98ed>`);
      _push(ssrRenderComponent(_component_AdminPageHeader, {
        title: unref(t)("admin-system.traffic.title"),
        intro: unref(t)("admin-system.traffic.intro")
      }, {
        actions: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="admin-traffic__controls" role="group"${ssrRenderAttr("aria-label", unref(t)("admin-system.traffic.rangeLabel"))} data-v-aadc98ed${_scopeId}><!--[-->`);
            ssrRenderList$1(unref(TRAFFIC_RANGES), (option) => {
              _push2(`<button type="button"${ssrRenderAttr("aria-pressed", unref(range) === option)} class="${ssrRenderClass({ "is-active": unref(range) === option })}" data-v-aadc98ed${_scopeId}>${ssrInterpolate(unref(t)(`admin-system.traffic.ranges.${option}`))}</button>`);
            });
            _push2(`<!--]--><button type="button"${ssrIncludeBooleanAttr(unref(pending)) ? " disabled" : ""}${ssrRenderAttr("aria-busy", unref(pending))} data-v-aadc98ed${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:refresh-cw",
              size: "14"
            }, null, _parent2, _scopeId));
            _push2(`${ssrInterpolate(unref(t)("admin-system.traffic.refresh"))}</button></div>`);
          } else return [createVNode("div", {
            class: "admin-traffic__controls",
            role: "group",
            "aria-label": unref(t)("admin-system.traffic.rangeLabel")
          }, [(openBlock(true), createBlock(Fragment, null, renderList$1(unref(TRAFFIC_RANGES), (option) => {
            return openBlock(), createBlock("button", {
              key: option,
              type: "button",
              "aria-pressed": unref(range) === option,
              class: { "is-active": unref(range) === option },
              onClick: ($event) => range.value = option
            }, toDisplayString(unref(t)(`admin-system.traffic.ranges.${option}`)), 11, ["aria-pressed", "onClick"]);
          }), 128)), createVNode("button", {
            type: "button",
            disabled: unref(pending),
            "aria-busy": unref(pending),
            onClick: refreshAll
          }, [createVNode(_component_Icon, {
            name: "lucide:refresh-cw",
            size: "14"
          }), createTextVNode(toDisplayString(unref(t)("admin-system.traffic.refresh")), 1)], 8, ["disabled", "aria-busy"])], 8, ["aria-label"])];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup = traffic_vue_vue_type_script_setup_true_lang_default.setup;
traffic_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/traffic.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var traffic_default = /* @__PURE__ */ _plugin_vue_export_helper_default(traffic_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-aadc98ed"]]);

export { traffic_default as default };
//# sourceMappingURL=traffic-DOBcv88w.mjs.map
