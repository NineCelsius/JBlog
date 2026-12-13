import { _ as _plugin_vue_export_helper_default, b as useCurrentUser, u as useI18n, x as components_default } from '../virtual/entry.mjs';
import { u as useLoginDrawer } from './useLoginDrawer-D_vXOOgP.mjs';
import { u as useFooterExpand } from './useFooterExpand-MpgqetSj.mjs';
import { t as StatusFooterAvatar_default } from './StatusFooterAvatar-BOL98pVW.mjs';
import { t as StatusFooterNavRow_default } from './StatusFooterNavRow-BtfHmQzx.mjs';
import { t as StatusFooterOwnerRow_default } from './StatusFooterOwnerRow-OCX5f1vQ.mjs';
import { t as StatusFooterLoginPanel_default } from './StatusFooterLoginPanel-BtmJLyNo.mjs';
import { t as StatusFooterUserMenu_default } from './StatusFooterUserMenu-C1-W6Kur.mjs';
import { defineComponent, ref, computed, watch, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrRenderAttr } from 'vue/server-renderer';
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
import '@vueuse/core';
import './LiveOnlineBadge-CFnYOPt_.mjs';
import './useNavItems-C27MRx3i.mjs';
import './useScrollProgress-DUwQDofy.mjs';
import './useModalFocus-C_X7mrXZ.mjs';
import './AuthLoginForm-BE_62JJR.mjs';

var StatusFooter_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "StatusFooter",
  __ssrInlineRender: true,
  setup(__props) {
    const { isOpen: isLoginOpen, preferModal, toggle: toggleLogin, close: closeLogin } = useLoginDrawer();
    const { isLoggedIn, currentUser } = useCurrentUser();
    const { t } = useI18n();
    const barRef = ref(null);
    const avatarCompRef = ref(null);
    const loginPanelCompRef = ref(null);
    const userMenuCompRef = ref(null);
    const userMenuButtonRef = ref(null);
    const isUserMenuOpen = ref(false);
    const avatarWrapEl = computed(() => avatarCompRef.value?.avatarWrapRef?.$el ?? null);
    const loginButtonIcon = computed(() => isLoggedIn.value ? "lucide:user-round-cog" : "lucide:circle-user");
    const loginButtonAriaLabel = computed(() => isLoggedIn.value ? t("theme.nexus.statusBar.userMenu", { name: currentUser.value?.nickname ?? "" }) : t("theme.shell.login"));
    const { isFooterExpanded } = useFooterExpand();
    const isExpanded = isFooterExpanded;
    let expandTimer = null;
    function onNavFocusIn() {
      if (expandTimer) {
        clearTimeout(expandTimer);
        expandTimer = null;
      }
      isExpanded.value = false;
    }
    function onAvatarEnter() {
      if (isLoginOpen.value) return;
      if (!expandTimer) expandTimer = setTimeout(() => {
        isExpanded.value = true;
        expandTimer = null;
      }, 120);
    }
    function closeUserMenu(restoreFocus = false) {
      if (!isUserMenuOpen.value) return;
      isUserMenuOpen.value = false;
      if (restoreFocus) userMenuButtonRef.value?.focus({ preventScroll: true });
    }
    function onClickOutside(e) {
      const target = e.target;
      if (isLoginOpen.value && !preferModal.value) {
        if (!loginPanelCompRef.value?.panelEl?.contains(target) && !target.closest(".nexus-bar__login")) closeLogin();
      }
      if (isUserMenuOpen.value) {
        const menu = userMenuCompRef.value?.menuEl;
        const button = userMenuButtonRef.value;
        if (!menu?.contains(target) && !button?.contains(target)) closeUserMenu();
      }
    }
    let outsideHandlerAttached = false;
    let outsideAttachTimer = null;
    function attachOutsideHandler() {
      if (outsideHandlerAttached) return;
      (void 0).addEventListener("click", onClickOutside);
      outsideHandlerAttached = true;
    }
    function detachOutsideHandler() {
      if (!outsideHandlerAttached) return;
      (void 0).removeEventListener("click", onClickOutside);
      outsideHandlerAttached = false;
    }
    function scheduleOutsideHandler() {
      if (outsideAttachTimer) clearTimeout(outsideAttachTimer);
      outsideAttachTimer = setTimeout(() => {
        outsideAttachTimer = null;
        attachOutsideHandler();
      }, 0);
    }
    watch([isLoginOpen, isUserMenuOpen], ([loginOpen, menuOpen]) => {
      if (outsideAttachTimer) {
        clearTimeout(outsideAttachTimer);
        outsideAttachTimer = null;
      }
      if (loginOpen || menuOpen) scheduleOutsideHandler();
      else detachOutsideHandler();
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "barRef",
        ref: barRef,
        class: ["nexus-bar", { "is-expanded": unref(isExpanded) }]
      }, _attrs))} data-v-398105ae>`);
      _push(ssrRenderComponent(StatusFooterAvatar_default, {
        ref_key: "avatarCompRef",
        ref: avatarCompRef,
        onAvatarEnter
      }, null, _parent));
      _push(`<button class="${ssrRenderClass([{ "is-open": unref(isLoggedIn) ? unref(isUserMenuOpen) : unref(isLoginOpen) }, "nexus-bar__login"])}" type="button"${ssrRenderAttr("aria-label", unref(loginButtonAriaLabel))}${ssrRenderAttr("aria-expanded", unref(isLoggedIn) ? unref(isUserMenuOpen) : unref(isLoginOpen))} data-v-398105ae>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: unref(loginButtonIcon),
        size: "18"
      }, null, _parent));
      _push(`</button><div class="nexus-bar__body" data-v-398105ae>`);
      _push(ssrRenderComponent(StatusFooterNavRow_default, { onFocusin: onNavFocusIn }, null, _parent));
      _push(ssrRenderComponent(StatusFooterOwnerRow_default, { "is-expanded": unref(isExpanded) }, null, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(StatusFooterLoginPanel_default, {
        ref_key: "loginPanelCompRef",
        ref: loginPanelCompRef,
        "is-open": unref(isLoginOpen),
        "prefer-modal": unref(preferModal),
        "bar-el": unref(barRef),
        "avatar-el": unref(avatarWrapEl),
        onClose: unref(closeLogin)
      }, null, _parent));
      _push(ssrRenderComponent(StatusFooterUserMenu_default, {
        ref_key: "userMenuCompRef",
        ref: userMenuCompRef,
        "is-open": unref(isUserMenuOpen),
        onClose: ($event) => closeUserMenu(true)
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
var _sfc_setup = StatusFooter_vue_vue_type_script_setup_true_lang_default.setup;
StatusFooter_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../themes/nexus/app/components/StatusFooter.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var StatusFooter_default = /* @__PURE__ */ _plugin_vue_export_helper_default(StatusFooter_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-398105ae"]]);

export { StatusFooter_default as default };
//# sourceMappingURL=StatusFooter-D3QJpbWw.mjs.map
