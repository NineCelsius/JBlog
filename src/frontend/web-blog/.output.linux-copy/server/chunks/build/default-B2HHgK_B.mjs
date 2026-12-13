import { _ as _plugin_vue_export_helper_default, a0 as useSiteSettings, k as useRoute, d as useNuxtApp, c as useRouter, av as useAppearanceSettings, L as useMotionPreference, f as useState, J as useStaticSite, u as useI18n, G as useLayoutTheme, C as ClientOnly, b as useCurrentUser, aU as MOBILE_PRIMARY_PATHS, s as ssrRenderList$1, N as NuxtLink, a4 as renderList$1, x as components_default } from '../virtual/entry.mjs';
import { u as useModalFocus } from './useModalFocus-C_X7mrXZ.mjs';
import { p as page_default } from './page-DRAA03UD.mjs';
import { C as ContextDrawer_default } from './ContextDrawer-CaFXIBxE.mjs';
import { T as ThemeComponent_default } from './ThemeComponent-B2167uAZ.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { u as useNavItems, T as ThemeSwitcher_default, A as AppearanceEntry_default } from './useNavItems-C27MRx3i.mjs';
import { u as useLoginDrawer } from './useLoginDrawer-D_vXOOgP.mjs';
import { u as useFullbleedPage } from './useFullbleedPage-DtG6jKGZ.mjs';
import { defineComponent, ref, watch, withCtx, unref, createVNode, openBlock, createBlock, createCommentVNode, mergeProps, computed, isRef, createTextVNode, toDisplayString, Fragment, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderAttrs, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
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
import '@vueuse/core';

var SkipLinks_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "SkipLinks",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "skip-links" }, _attrs))} data-v-29c350f2><a class="skip-links__link" href="#main-content" data-v-29c350f2>${ssrInterpolate(_ctx.$t("layout.skipLinks.main"))}</a><a class="skip-links__link" href="#site-navigation" data-v-29c350f2>${ssrInterpolate(_ctx.$t("layout.skipLinks.navigation"))}</a></div>`);
    };
  }
});
var _sfc_setup$3 = SkipLinks_vue_vue_type_script_setup_true_lang_default.setup;
SkipLinks_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/layout/SkipLinks.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var SkipLinks_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(SkipLinks_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-29c350f2"]]), { __name: "LayoutSkipLinks" });
var AppearanceDrawer_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "AppearanceDrawer",
  __ssrInlineRender: true,
  setup(__props) {
    useStaticSite();
    const { t } = useI18n();
    const { isDrawerOpen} = useAppearanceSettings();
    const { activeTheme, resetSwitchState } = useLayoutTheme();
    const dialogRef = ref(null);
    ref(null);
    useModalFocus(isDrawerOpen, dialogRef);
    computed(() => activeTheme.value.name);
    watch(isDrawerOpen, (open) => {
      if (open) resetSwitchState();
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(ClientOnly, _attrs, {}, _parent));
    };
  }
});
var _sfc_setup$2 = AppearanceDrawer_vue_vue_type_script_setup_true_lang_default.setup;
AppearanceDrawer_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/AppearanceDrawer.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var AppearanceDrawer_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(AppearanceDrawer_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-9362bebf"]]), { __name: "CommonAppearanceDrawer" });
var MobileNav_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MobileNav",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const { navItems } = useNavItems();
    const { activeTheme, currentThemeId } = useLayoutTheme();
    const showMobileNav = computed(() => activeTheme.value.capabilities.mobileNav !== false);
    const moreOpen = ref(false);
    watch(currentThemeId, () => {
      moreOpen.value = false;
    });
    const { isLoggedIn } = useCurrentUser();
    const { open: openLogin } = useLoginDrawer();
    function loginFromMenu(close) {
      close();
      openLogin("login", true);
    }
    const primaryItems = computed(() => navItems.value.filter((item) => MOBILE_PRIMARY_PATHS.includes(item.to)));
    function isActive(to) {
      const path = route.path.replace(/\/$/, "") || "/";
      if (path === to) return true;
      if (to === "/" && path === "/moments") return true;
      return false;
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      const _component_CommonContextDrawer = ContextDrawer_default;
      const _component_BlogThemeSwitcher = ThemeSwitcher_default;
      const _component_BlogAppearanceEntry = AppearanceEntry_default;
      if (unref(showMobileNav)) {
        _push(`<nav${ssrRenderAttrs(mergeProps({
          class: "mobile-nav",
          "aria-label": _ctx.$t("layout.mobileNav.label")
        }, _attrs))} data-v-1d852e3e><ul class="mobile-nav__list" data-v-1d852e3e><!--[-->`);
        ssrRenderList$1(unref(primaryItems), (item) => {
          _push(`<li data-v-1d852e3e>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: item.to,
            target: item.newTab ? "_blank" : void 0,
            class: ["mobile-nav__item", { active: isActive(item.to) }],
            "aria-current": isActive(item.to) ? "page" : void 0
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_Icon, {
                  name: item.icon,
                  size: "20"
                }, null, _parent2, _scopeId));
                _push2(`<span data-v-1d852e3e${_scopeId}>${ssrInterpolate(item.label)}</span>`);
              } else return [createVNode(_component_Icon, {
                name: item.icon,
                size: "20"
              }, null, 8, ["name"]), createVNode("span", null, toDisplayString(item.label), 1)];
            }),
            _: 2
          }, _parent));
          _push(`</li>`);
        });
        _push(`<!--]--><li data-v-1d852e3e>`);
        _push(ssrRenderComponent(_component_CommonContextDrawer, {
          open: unref(moreOpen),
          "onUpdate:open": ($event) => isRef(moreOpen) ? moreOpen.value = $event : null,
          class: "mobile-nav__more",
          label: _ctx.$t("layout.mobileNav.more"),
          icon: "lucide:menu"
        }, {
          default: withCtx(({ close }, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<nav class="mobile-menu"${ssrRenderAttr("aria-label", _ctx.$t("layout.mobileNav.allPages"))} data-v-1d852e3e${_scopeId}><!--[-->`);
              ssrRenderList$1(unref(navItems), (item) => {
                _push2(ssrRenderComponent(_component_NuxtLink, {
                  key: item.to,
                  to: item.to,
                  target: item.newTab ? "_blank" : void 0,
                  "aria-current": isActive(item.to) ? "page" : void 0,
                  onClick: close
                }, {
                  default: withCtx((_, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(ssrRenderComponent(_component_Icon, {
                        name: item.icon,
                        size: "18"
                      }, null, _parent3, _scopeId2));
                      _push3(`${ssrInterpolate(item.label)}`);
                    } else return [createVNode(_component_Icon, {
                      name: item.icon,
                      size: "18"
                    }, null, 8, ["name"]), createTextVNode(toDisplayString(item.label), 1)];
                  }),
                  _: 2
                }, _parent2, _scopeId));
              });
              _push2(`<!--]--></nav><div class="mobile-menu__settings" data-v-1d852e3e${_scopeId}>`);
              _push2(ssrRenderComponent(_component_BlogThemeSwitcher, null, null, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_BlogAppearanceEntry, null, null, _parent2, _scopeId));
              if (unref(isLoggedIn)) _push2(ssrRenderComponent(_component_NuxtLink, {
                to: "/admin",
                onClick: close
              }, {
                default: withCtx((_, _push3, _parent3, _scopeId2) => {
                  if (_push3) _push3(`${ssrInterpolate(_ctx.$t("layout.mobileNav.admin"))}`);
                  else return [createTextVNode(toDisplayString(_ctx.$t("layout.mobileNav.admin")), 1)];
                }),
                _: 2
              }, _parent2, _scopeId));
              else _push2(`<button type="button" data-v-1d852e3e${_scopeId}>${ssrInterpolate(_ctx.$t("layout.mobileNav.login"))}</button>`);
              _push2(`</div>`);
            } else return [createVNode("nav", {
              class: "mobile-menu",
              "aria-label": _ctx.$t("layout.mobileNav.allPages")
            }, [(openBlock(true), createBlock(Fragment, null, renderList$1(unref(navItems), (item) => {
              return openBlock(), createBlock(_component_NuxtLink, {
                key: item.to,
                to: item.to,
                target: item.newTab ? "_blank" : void 0,
                "aria-current": isActive(item.to) ? "page" : void 0,
                onClick: close
              }, {
                default: withCtx(() => [createVNode(_component_Icon, {
                  name: item.icon,
                  size: "18"
                }, null, 8, ["name"]), createTextVNode(toDisplayString(item.label), 1)]),
                _: 2
              }, 1032, [
                "to",
                "target",
                "aria-current",
                "onClick"
              ]);
            }), 128))], 8, ["aria-label"]), createVNode("div", { class: "mobile-menu__settings" }, [
              createVNode(_component_BlogThemeSwitcher),
              createVNode(_component_BlogAppearanceEntry),
              unref(isLoggedIn) ? (openBlock(), createBlock(_component_NuxtLink, {
                key: 0,
                to: "/admin",
                onClick: close
              }, {
                default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("layout.mobileNav.admin")), 1)]),
                _: 1
              }, 8, ["onClick"])) : (openBlock(), createBlock("button", {
                key: 1,
                type: "button",
                onClick: ($event) => loginFromMenu(close)
              }, toDisplayString(_ctx.$t("layout.mobileNav.login")), 9, ["onClick"]))
            ])];
          }),
          _: 1
        }, _parent));
        _push(`</li></ul></nav>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$1 = MobileNav_vue_vue_type_script_setup_true_lang_default.setup;
MobileNav_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/layout/MobileNav.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var MobileNav_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MobileNav_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1d852e3e"]]), { __name: "LayoutMobileNav" });
function usePageMotion(host) {
  useNuxtApp();
  useRouter();
  const { contentTransitionDuration } = useAppearanceSettings();
  const { reducedMotion } = useMotionPreference();
  const pending = ref(false);
  const active = useState("page-transition-current", () => false);
  const completed = useState("page-motion-completed", () => 0);
  let version = 0;
  let settledVersion = 0;
  let animations = [];
  let timer;
  function clean() {
    if (timer) clearTimeout(timer);
    timer = void 0;
    animations.forEach((animation) => animation.cancel());
    animations = [];
  }
  function finish() {
    clean();
    pending.value = false;
    active.value = false;
    if (settledVersion !== version) {
      settledVersion = version;
      completed.value++;
    }
  }
  watch([reducedMotion, contentTransitionDuration], ([reduced, duration]) => {
    if (reduced || duration === 0) {
      active.value = false;
      if (animations.length) finish();
      else clean();
    }
  }, { flush: "sync" });
  watch(host, (next, previous) => {
    if (previous && next !== previous) {
      finish();
      settledVersion = ++version;
    }
  });
  return { pending };
}
var default_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "default",
  __ssrInlineRender: true,
  setup(__props) {
    const { error: siteError, pending: sitePending, refresh: refreshSite } = useSiteSettings();
    const pageHost = ref(null);
    usePageMotion(pageHost);
    const route = useRoute();
    const { enable: enableFullbleed, disable: disableFullbleed } = useFullbleedPage();
    watch(() => route.meta.fullbleed, () => {
      if (route.meta.fullbleed) enableFullbleed();
      else disableFullbleed();
    }, {
      immediate: true,
      flush: "sync"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_LayoutSkipLinks = SkipLinks_default;
      const _component_ThemeComponent = ThemeComponent_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_NuxtPage = page_default;
      const _component_CommonAppearanceDrawer = AppearanceDrawer_default;
      const _component_LayoutMobileNav = MobileNav_default;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_component_LayoutSkipLinks, null, null, _parent));
      _push(ssrRenderComponent(_component_ThemeComponent, { name: "RootLayout" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="page-motion-host" data-v-7a6264ac${_scopeId}>`);
            if (unref(siteError)) _push2(ssrRenderComponent(_component_CommonRequestFeedback, {
              "data-page-motion-status": "",
              compact: "",
              pending: unref(sitePending),
              title: unref(siteError),
              description: _ctx.$t("layout.site.staleNotice"),
              onRetry: ($event) => unref(refreshSite)()
            }, null, _parent2, _scopeId));
            else _push2(`<!---->`);
            _push2(ssrRenderComponent(_component_NuxtPage, { transition: false }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else return [createVNode("div", {
            ref_key: "pageHost",
            ref: pageHost,
            class: "page-motion-host"
          }, [unref(siteError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
            key: 0,
            "data-page-motion-status": "",
            compact: "",
            pending: unref(sitePending),
            title: unref(siteError),
            description: _ctx.$t("layout.site.staleNotice"),
            onRetry: ($event) => unref(refreshSite)()
          }, null, 8, [
            "pending",
            "title",
            "description",
            "onRetry"
          ])) : createCommentVNode("", true), createVNode(_component_NuxtPage, { transition: false })], 512)];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_ThemeComponent, { name: "ThemeAccessory" }, null, _parent));
      _push(ssrRenderComponent(_component_CommonAppearanceDrawer, null, null, _parent));
      _push(ssrRenderComponent(_component_LayoutMobileNav, null, null, _parent));
      _push(`<!--]-->`);
    };
  }
});
var _sfc_setup = default_vue_vue_type_script_setup_true_lang_default.setup;
default_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var default_default = /* @__PURE__ */ _plugin_vue_export_helper_default(default_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-7a6264ac"]]);

export { default_default as default };
//# sourceMappingURL=default-B2HHgK_B.mjs.map
