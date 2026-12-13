import { y as __exportAll, _ as _plugin_vue_export_helper_default, aF as useSiteInfo, x as components_default, s as ssrRenderList$1 } from '../virtual/entry.mjs';
import { defineComponent, unref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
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

var SiteAnnouncementCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "SiteAnnouncementCard",
  __ssrInlineRender: true,
  setup(__props) {
    const { announcements } = useSiteInfo();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      if (unref(announcements).length) {
        _push(`<aside${ssrRenderAttrs(mergeProps({
          class: "card announcement-card",
          "aria-label": _ctx.$t("theme.nexus.announcement.ariaLabel")
        }, _attrs))} data-v-c28eb0c7><div class="announcement-card__header" data-v-c28eb0c7>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:megaphone",
          size: "14"
        }, null, _parent));
        _push(`<span data-v-c28eb0c7>${ssrInterpolate(_ctx.$t("theme.nexus.announcement.title"))}</span></div><ul class="announcement-card__list" data-v-c28eb0c7><!--[-->`);
        ssrRenderList$1(unref(announcements), (item) => {
          _push(`<li class="announcement-card__item" data-v-c28eb0c7><span class="${ssrRenderClass([{ "--pinned": item.pinned }, "announcement-card__dot"])}" data-v-c28eb0c7></span><div class="announcement-card__body" data-v-c28eb0c7><p class="announcement-card__text" data-v-c28eb0c7>${ssrInterpolate(item.content)}</p><time class="announcement-card__date" data-v-c28eb0c7>${ssrInterpolate(item.date)}</time></div></li>`);
        });
        _push(`<!--]--></ul></aside>`);
      } else _push(`<!---->`);
    };
  }
});
var SiteAnnouncementCard_exports = /* @__PURE__ */ __exportAll({ default: () => SiteAnnouncementCard_default });
var _sfc_setup = SiteAnnouncementCard_vue_vue_type_script_setup_true_lang_default.setup;
SiteAnnouncementCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../themes/nexus/app/components/SiteAnnouncementCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var SiteAnnouncementCard_default = /* @__PURE__ */ _plugin_vue_export_helper_default(SiteAnnouncementCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-c28eb0c7"]]);

export { SiteAnnouncementCard_exports as n, SiteAnnouncementCard_default as t };
//# sourceMappingURL=SiteAnnouncementCard-D6vCu4q_.mjs.map
