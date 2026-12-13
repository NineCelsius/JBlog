import { y as __exportAll, _ as _plugin_vue_export_helper_default, aF as useSiteInfo, b as useCurrentUser, u as useI18n, x as components_default, s as ssrRenderList$1 } from '../virtual/entry.mjs';
import { defineComponent, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrRenderComponent } from 'vue/server-renderer';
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

var StatusFooterOwnerRow_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "StatusFooterOwnerRow",
  __ssrInlineRender: true,
  props: { isExpanded: { type: Boolean } },
  setup(__props) {
    const { ownerPresence, ownerCard, dailyQuote } = useSiteInfo();
    const { isLoggedIn, currentUser } = useCurrentUser();
    const { t } = useI18n();
    const displayName = computed(() => currentUser.value?.nickname || ownerCard.value.name);
    const displayTitle = computed(() => {
      if (currentUser.value?.role === "visitor") return t("theme.nexus.statusBar.visitor");
      return ownerCard.value.title;
    });
    const effectivePresence = computed(() => ownerPresence.value);
    const showSocials = computed(() => !isLoggedIn.value || currentUser.value?.role === "owner");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "nexus-bar__row-owner",
        inert: !__props.isExpanded
      }, _attrs))} data-v-eb859a3c><div class="nexus-bar__owner-card" data-v-eb859a3c><div class="nexus-bar__owner-left" data-v-eb859a3c><div class="nexus-bar__owner-header" data-v-eb859a3c><span class="nexus-bar__owner-name" data-v-eb859a3c>${ssrInterpolate(unref(displayName))}</span><span class="nexus-bar__owner-title" data-v-eb859a3c>${ssrInterpolate(unref(displayTitle))}</span></div>`);
      if (unref(effectivePresence).label || unref(effectivePresence).signature) {
        _push(`<div class="nexus-bar__owner-status-line" data-v-eb859a3c><span class="${ssrRenderClass([`nexus-bar__owner-status-dot--${unref(effectivePresence).status}`, "nexus-bar__owner-status-dot"])}" data-v-eb859a3c></span><span class="nexus-bar__owner-status-label" data-v-eb859a3c>${ssrInterpolate(unref(effectivePresence).label)}</span>`);
        if (unref(effectivePresence).signature) _push(`<span class="nexus-bar__owner-status-sig" data-v-eb859a3c><span aria-hidden="true" data-v-eb859a3c>\xB7 </span>${ssrInterpolate(unref(effectivePresence).signature)}</span>`);
        else _push(`<!---->`);
        _push(`</div>`);
      } else _push(`<!---->`);
      _push(`</div><div class="nexus-bar__owner-divider" aria-hidden="true" data-v-eb859a3c></div><div class="nexus-bar__owner-right" data-v-eb859a3c>`);
      if (unref(dailyQuote)) {
        _push(`<div class="nexus-bar__owner-quote-row" data-v-eb859a3c><p class="nexus-bar__owner-quote" data-v-eb859a3c><span data-v-eb859a3c>${ssrInterpolate(_ctx.$t("theme.nexus.quote.text", { quote: unref(dailyQuote) }))}</span></p><button class="nexus-bar__quote-refresh" type="button"${ssrRenderAttr("aria-label", _ctx.$t("theme.nexus.quote.refresh"))} data-v-eb859a3c>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:refresh-cw",
          size: "12"
        }, null, _parent));
        _push(`</button></div>`);
      } else _push(`<!---->`);
      if (unref(showSocials)) {
        _push(`<div class="nexus-bar__owner-socials" data-v-eb859a3c><!--[-->`);
        ssrRenderList$1(unref(ownerCard).socials, (social) => {
          _push(`<a${ssrRenderAttr("href", social.href)} target="_blank" rel="noopener noreferrer" class="nexus-bar__social-link" data-v-eb859a3c>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: social.icon,
            size: "14"
          }, null, _parent));
          _push(`<span data-v-eb859a3c>${ssrInterpolate(social.label)}</span></a>`);
        });
        _push(`<!--]--></div>`);
      } else _push(`<!---->`);
      _push(`</div></div></div>`);
    };
  }
});
var StatusFooterOwnerRow_exports = /* @__PURE__ */ __exportAll({ default: () => StatusFooterOwnerRow_default });
var _sfc_setup = StatusFooterOwnerRow_vue_vue_type_script_setup_true_lang_default.setup;
StatusFooterOwnerRow_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../themes/nexus/app/components/StatusFooterOwnerRow.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var StatusFooterOwnerRow_default = /* @__PURE__ */ _plugin_vue_export_helper_default(StatusFooterOwnerRow_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-eb859a3c"]]);

export { StatusFooterOwnerRow_exports as n, StatusFooterOwnerRow_default as t };
//# sourceMappingURL=StatusFooterOwnerRow-OCX5f1vQ.mjs.map
