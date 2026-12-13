import { y as __exportAll, _ as _plugin_vue_export_helper_default, aF as useSiteInfo, b as useCurrentUser, u as useI18n, N as NuxtLink } from '../virtual/entry.mjs';
import { defineComponent, ref, computed, watch, mergeProps, unref, withCtx, openBlock, createBlock, toDisplayString, createVNode, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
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

var StatusFooterAvatar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "StatusFooterAvatar",
  __ssrInlineRender: true,
  emits: ["avatar-enter"],
  setup(__props, { expose: __expose }) {
    const { ownerPresence, ownerCard } = useSiteInfo();
    const { currentUser } = useCurrentUser();
    const { t } = useI18n();
    const avatarWrapRef = ref(null);
    const avatarError = ref(false);
    const GLOW_COLOR_MAP = {
      online: "var(--accent-alpha-20, rgba(99, 102, 241, 0.2))",
      idle: "rgba(234, 179, 8, 0.15)",
      busy: "rgba(239, 68, 68, 0.15)",
      offline: "transparent"
    };
    const displayAvatarUrl = computed(() => ownerCard.value.avatar || currentUser.value?.avatar || "/avatar.svg");
    const displayName = computed(() => ownerCard.value.name || currentUser.value?.nickname || "");
    const avatarFallback = computed(() => {
      return (displayName.value || "TX").slice(0, 2).toUpperCase();
    });
    const effectivePresence = computed(() => ownerPresence.value);
    const avatarGlowColor = computed(() => GLOW_COLOR_MAP[effectivePresence.value.status]);
    const presenceBadgeText = computed(() => {
      const { label, status } = effectivePresence.value;
      return label.length <= 2 ? label : t(`theme.nexus.statusBar.presence.${status}`);
    });
    const avatarLinkLabel = computed(() => {
      const { label } = effectivePresence.value;
      if (!label) return t("theme.nexus.statusBar.avatarLinkPlain", { name: displayName.value });
      const status = label === presenceBadgeText.value ? label : t("theme.nexus.statusBar.presenceDetail", {
        short: presenceBadgeText.value,
        label
      });
      return t("theme.nexus.statusBar.avatarLink", {
        name: displayName.value,
        status
      });
    });
    function onAvatarError() {
      avatarError.value = true;
    }
    watch(displayAvatarUrl, () => {
      avatarError.value = false;
    });
    __expose({ avatarWrapRef });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(NuxtLink, mergeProps({
        ref_key: "avatarWrapRef",
        ref: avatarWrapRef,
        to: "/",
        class: "nexus-bar__avatar-wrap",
        style: { "--avatar-glow-color": unref(avatarGlowColor) },
        "aria-label": unref(avatarLinkLabel),
        onMouseenter: ($event) => _ctx.$emit("avatar-enter")
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (!unref(avatarError)) _push2(`<img${ssrRenderAttr("src", unref(displayAvatarUrl))}${ssrRenderAttr("alt", unref(displayName))}${ssrRenderAttr("width", 80)}${ssrRenderAttr("height", 80)} class="nexus-bar__avatar-img" loading="eager" fetchpriority="high" data-v-1732e5ac${_scopeId}>`);
            else _push2(`<span class="nexus-bar__avatar-fallback" data-v-1732e5ac${_scopeId}>${ssrInterpolate(unref(avatarFallback))}</span>`);
            if (unref(effectivePresence).label) _push2(`<span class="${ssrRenderClass([`nexus-bar__presence-badge--${unref(effectivePresence).status}`, "nexus-bar__presence-badge"])}" data-v-1732e5ac${_scopeId}><span class="nexus-bar__presence-badge-dot" data-v-1732e5ac${_scopeId}></span><span class="nexus-bar__presence-badge-text" data-v-1732e5ac${_scopeId}>${ssrInterpolate(unref(presenceBadgeText))}</span></span>`);
            else _push2(`<!---->`);
          } else return [!unref(avatarError) ? (openBlock(), createBlock("img", {
            key: unref(displayAvatarUrl),
            src: unref(displayAvatarUrl),
            alt: unref(displayName),
            width: 80,
            height: 80,
            class: "nexus-bar__avatar-img",
            loading: "eager",
            fetchpriority: "high",
            onError: onAvatarError
          }, null, 40, ["src", "alt"])) : (openBlock(), createBlock("span", {
            key: 1,
            class: "nexus-bar__avatar-fallback"
          }, toDisplayString(unref(avatarFallback)), 1)), unref(effectivePresence).label ? (openBlock(), createBlock("span", {
            key: 2,
            class: ["nexus-bar__presence-badge", `nexus-bar__presence-badge--${unref(effectivePresence).status}`]
          }, [createVNode("span", { class: "nexus-bar__presence-badge-dot" }), createVNode("span", { class: "nexus-bar__presence-badge-text" }, toDisplayString(unref(presenceBadgeText)), 1)], 2)) : createCommentVNode("", true)];
        }),
        _: 1
      }, _parent));
    };
  }
});
var StatusFooterAvatar_exports = /* @__PURE__ */ __exportAll({ default: () => StatusFooterAvatar_default });
var _sfc_setup = StatusFooterAvatar_vue_vue_type_script_setup_true_lang_default.setup;
StatusFooterAvatar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../themes/nexus/app/components/StatusFooterAvatar.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var StatusFooterAvatar_default = /* @__PURE__ */ _plugin_vue_export_helper_default(StatusFooterAvatar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1732e5ac"]]);

export { StatusFooterAvatar_exports as n, StatusFooterAvatar_default as t };
//# sourceMappingURL=StatusFooterAvatar-BOL98pVW.mjs.map
