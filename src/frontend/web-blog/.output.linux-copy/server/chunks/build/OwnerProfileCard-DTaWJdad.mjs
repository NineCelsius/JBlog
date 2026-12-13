import { y as __exportAll, _ as _plugin_vue_export_helper_default, aF as useSiteInfo, s as ssrRenderList$1, x as components_default } from '../virtual/entry.mjs';
import { defineComponent, ref, watch, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderClass, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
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

var OwnerProfileCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "OwnerProfileCard",
  __ssrInlineRender: true,
  setup(__props) {
    const { ownerCard, ownerPresence } = useSiteInfo();
    const photoFailed = ref(false);
    watch(() => ownerCard.value.avatar, () => {
      photoFailed.value = false;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "card owner-profile-card" }, _attrs))} data-v-f018a185><div class="owner-profile-card__avatar-wrap" data-v-f018a185><img${ssrRenderAttr("src", unref(photoFailed) ? "/avatar.svg" : unref(ownerCard).avatar || "/avatar.svg")}${ssrRenderAttr("alt", unref(photoFailed) ? _ctx.$t("theme.nexus.owner.avatarUnavailable") : unref(ownerCard).avatarAlt || unref(ownerCard).name)} width="72" height="72" class="owner-profile-card__avatar" loading="eager" fetchpriority="high" data-v-f018a185>`);
      if (unref(ownerPresence).label) _push(`<span class="${ssrRenderClass([`--${unref(ownerPresence).status}`, "owner-profile-card__presence-dot"])}"${ssrRenderAttr("title", unref(ownerPresence).label)} data-v-f018a185></span>`);
      else _push(`<!---->`);
      _push(`</div><h2 class="owner-profile-card__name" data-v-f018a185>${ssrInterpolate(unref(ownerCard).name)}</h2>`);
      if (unref(ownerPresence).label || unref(ownerPresence).signature) {
        _push(`<p class="owner-profile-card__status-line" data-v-f018a185><span class="owner-profile-card__status-label" data-v-f018a185>${ssrInterpolate(unref(ownerPresence).label)}</span>`);
        if (unref(ownerPresence).signature) _push(`<span class="owner-profile-card__status-sep" data-v-f018a185>\xB7</span>`);
        else _push(`<!---->`);
        _push(`<span class="owner-profile-card__status-sig" data-v-f018a185>${ssrInterpolate(unref(ownerPresence).signature)}</span></p>`);
      } else _push(`<!---->`);
      _push(`<p class="owner-profile-card__title" data-v-f018a185>${ssrInterpolate(unref(ownerCard).title)}</p><nav class="owner-profile-card__socials"${ssrRenderAttr("aria-label", _ctx.$t("theme.nexus.owner.socialLinks"))} data-v-f018a185><!--[-->`);
      ssrRenderList$1(unref(ownerCard).socials, (social) => {
        _push(`<a${ssrRenderAttr("href", social.href)} class="owner-profile-card__social-link"${ssrRenderAttr("aria-label", social.label)} target="_blank" rel="noopener" data-v-f018a185>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: social.icon,
          size: "18"
        }, null, _parent));
        _push(`</a>`);
      });
      _push(`<!--]--></nav></section>`);
    };
  }
});
var OwnerProfileCard_exports = /* @__PURE__ */ __exportAll({ default: () => OwnerProfileCard_default });
var _sfc_setup = OwnerProfileCard_vue_vue_type_script_setup_true_lang_default.setup;
OwnerProfileCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../themes/nexus/app/components/OwnerProfileCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var OwnerProfileCard_default = /* @__PURE__ */ _plugin_vue_export_helper_default(OwnerProfileCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-f018a185"]]);

export { OwnerProfileCard_exports as n, OwnerProfileCard_default as t };
//# sourceMappingURL=OwnerProfileCard-DTaWJdad.mjs.map
