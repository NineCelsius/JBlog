import { y as __exportAll, _ as _plugin_vue_export_helper_default, z as ContentImage_default, x as components_default, s as ssrRenderList$1 } from '../virtual/entry.mjs';
import { defineComponent, mergeProps, useSSRContext } from 'vue';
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

var MomentAuthorCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MomentAuthorCard",
  __ssrInlineRender: true,
  props: {
    stats: {},
    profile: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonContentImage = ContentImage_default;
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "card moment-author-card" }, _attrs))} data-v-c8b4463c><div class="moment-author-card__profile" data-v-c8b4463c><div class="moment-author-card__avatar-ring" data-v-c8b4463c>`);
      _push(ssrRenderComponent(_component_CommonContentImage, {
        src: __props.profile.avatar || "/avatar.svg",
        alt: __props.profile.avatarAlt || __props.profile.name,
        width: "64",
        height: "64",
        class: "moment-author-card__avatar",
        format: "webp"
      }, null, _parent));
      _push(`</div><h2 class="moment-author-card__name" data-v-c8b4463c>${ssrInterpolate(__props.profile.name)}</h2><p class="moment-author-card__bio" data-v-c8b4463c>${ssrInterpolate(__props.profile.title)}</p></div><div class="moment-author-card__stats" data-v-c8b4463c><div class="moment-author-card__stat" data-v-c8b4463c><span class="moment-author-card__stat-value" data-v-c8b4463c>${ssrInterpolate(__props.stats.totalMoments ?? "\u2014")}</span><span class="moment-author-card__stat-label" data-v-c8b4463c>${ssrInterpolate(_ctx.$t("layout.sidebar.author.moments"))}</span></div><div class="moment-author-card__stat-divider" data-v-c8b4463c></div><div class="moment-author-card__stat" data-v-c8b4463c><span class="moment-author-card__stat-value" data-v-c8b4463c>${ssrInterpolate(__props.stats.totalLikes ?? "\u2014")}</span><span class="moment-author-card__stat-label" data-v-c8b4463c>${ssrInterpolate(_ctx.$t("layout.sidebar.author.likes"))}</span></div><div class="moment-author-card__stat-divider" data-v-c8b4463c></div><div class="moment-author-card__stat" data-v-c8b4463c><span class="moment-author-card__stat-value" data-v-c8b4463c>${ssrInterpolate(__props.stats.totalComments ?? "\u2014")}</span><span class="moment-author-card__stat-label" data-v-c8b4463c>${ssrInterpolate(_ctx.$t("layout.sidebar.author.comments"))}</span></div></div><div class="moment-author-card__mood" data-v-c8b4463c>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: __props.stats.moodIcon ?? "lucide:chart-no-axes-column",
        size: "14",
        class: "moment-author-card__mood-icon"
      }, null, _parent));
      _push(`<span class="moment-author-card__mood-text" data-v-c8b4463c>${ssrInterpolate(__props.stats.currentMood)}</span>`);
      if (__props.stats.moodUpdatedAt) _push(`<span class="moment-author-card__mood-time" data-v-c8b4463c>${ssrInterpolate(__props.stats.moodUpdatedAt)}</span>`);
      else _push(`<!---->`);
      _push(`</div>`);
      if (__props.stats.socialLinks?.length) {
        _push(`<div class="moment-author-card__social" data-v-c8b4463c><!--[-->`);
        ssrRenderList$1(__props.stats.socialLinks, (link) => {
          _push(`<a${ssrRenderAttr("href", link.url)}${ssrRenderAttr("aria-label", link.label)} class="moment-author-card__social-btn" target="_blank" rel="noopener noreferrer" data-v-c8b4463c>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: link.icon,
            size: "15"
          }, null, _parent));
          _push(`</a>`);
        });
        _push(`<!--]--></div>`);
      } else _push(`<!---->`);
      _push(`</section>`);
    };
  }
});
var MomentAuthorCard_exports = /* @__PURE__ */ __exportAll({ default: () => MomentAuthorCard_default });
var _sfc_setup = MomentAuthorCard_vue_vue_type_script_setup_true_lang_default.setup;
MomentAuthorCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sidebar/MomentAuthorCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var MomentAuthorCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MomentAuthorCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-c8b4463c"]]), { __name: "SidebarMomentAuthorCard" });

export { MomentAuthorCard_exports as n, MomentAuthorCard_default as t };
//# sourceMappingURL=MomentAuthorCard-wlthbKyG.mjs.map
