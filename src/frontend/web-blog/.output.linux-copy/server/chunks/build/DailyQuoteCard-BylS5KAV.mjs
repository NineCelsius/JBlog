import { y as __exportAll, _ as _plugin_vue_export_helper_default, aF as useSiteInfo, x as components_default } from '../virtual/entry.mjs';
import { defineComponent, ref, unref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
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

var DailyQuoteCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "DailyQuoteCard",
  __ssrInlineRender: true,
  setup(__props) {
    const { dailyQuote} = useSiteInfo();
    const rotation = ref(0);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      if (unref(dailyQuote)) {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "card daily-quote-card" }, _attrs))} data-v-d5f08729>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:quote",
          size: "20",
          class: "daily-quote-card__decor-icon"
        }, null, _parent));
        _push(`<p class="daily-quote-card__text" data-v-d5f08729>${ssrInterpolate(unref(dailyQuote))}</p><button class="daily-quote-card__refresh"${ssrRenderAttr("aria-label", _ctx.$t("theme.nexus.quote.refresh"))} data-v-d5f08729>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:refresh-cw",
          size: "12",
          class: "daily-quote-card__refresh-icon",
          style: { transform: `rotate(${unref(rotation)}deg)` }
        }, null, _parent));
        _push(`</button></section>`);
      } else _push(`<!---->`);
    };
  }
});
var DailyQuoteCard_exports = /* @__PURE__ */ __exportAll({ default: () => DailyQuoteCard_default });
var _sfc_setup = DailyQuoteCard_vue_vue_type_script_setup_true_lang_default.setup;
DailyQuoteCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../themes/nexus/app/components/DailyQuoteCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var DailyQuoteCard_default = /* @__PURE__ */ _plugin_vue_export_helper_default(DailyQuoteCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-d5f08729"]]);

export { DailyQuoteCard_exports as n, DailyQuoteCard_default as t };
//# sourceMappingURL=DailyQuoteCard-BylS5KAV.mjs.map
