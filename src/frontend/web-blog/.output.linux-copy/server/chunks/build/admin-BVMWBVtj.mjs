import { _ as _plugin_vue_export_helper_default, u as useI18n, b as useCurrentUser, k as useRoute, aP as useTheme, aQ as useColorMode, N as NuxtLink, x as components_default, C as ClientOnly, c as useRouter, d as useNuxtApp, f as useState, aF as useSiteInfo, s as ssrRenderList$1, i as useAdminApi, j as useToast } from '../virtual/entry.mjs';
import { u as useAdminNotificationUnread } from './useAdminNotificationUnread-DXKcV0fV.mjs';
import { p as page_default } from './page-DRAA03UD.mjs';
import { C as ContextDrawer_default } from './ContextDrawer-CaFXIBxE.mjs';
import { defineComponent, ref, provide, watch, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, isRef, nextTick, openBlock, createBlock, createVNode, useModel, useId, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';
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
import './useModalFocus-C_X7mrXZ.mjs';

function useAdminPendingCounts() {
  const counts = useState("admin-pending-counts", () => null);
  const loadedAt = useState("admin-pending-counts-at", () => 0);
  useCurrentUser();
  useAdminApi();
  async function refresh(force = true) {
  }
  function clear() {
    counts.value = null;
    loadedAt.value = 0;
  }
  return {
    counts,
    refresh,
    clear
  };
}
var adminNavigationGroups = [
  "workspace",
  "content",
  "interaction",
  "site",
  "system"
];
var adminNavigation = [
  {
    path: "/admin",
    labelKey: "admin-system.nav.overview",
    icon: "lucide:layout-dashboard",
    group: "workspace",
    tabKey: "admin-system.nav.tabs.overview"
  },
  {
    path: "/admin/notifications",
    labelKey: "admin-system.nav.notifications",
    icon: "lucide:bell",
    group: "workspace",
    tabKey: "admin-system.nav.tabs.notifications"
  },
  {
    path: "/admin/operations",
    labelKey: "admin-system.nav.operations",
    icon: "lucide:activity",
    group: "workspace"
  },
  {
    path: "/admin/traffic",
    labelKey: "admin-system.nav.traffic",
    icon: "lucide:chart-column",
    group: "workspace"
  },
  {
    path: "/admin/posts",
    labelKey: "admin-system.nav.posts",
    icon: "lucide:files",
    group: "content",
    tabKey: "admin-system.nav.tabs.posts"
  },
  {
    path: "/admin/flashes",
    labelKey: "admin-system.nav.flashes",
    icon: "lucide:lightbulb",
    group: "content"
  },
  {
    path: "/admin/moments",
    labelKey: "admin-system.nav.moments",
    icon: "lucide:messages-square",
    group: "content"
  },
  {
    path: "/admin/gallery",
    labelKey: "admin-system.nav.gallery",
    icon: "lucide:camera",
    group: "content"
  },
  {
    path: "/admin/albums",
    labelKey: "admin-system.nav.albums",
    icon: "lucide:images",
    group: "content"
  },
  {
    path: "/prompts",
    labelKey: "admin-system.nav.prompts",
    icon: "lucide:aperture",
    group: "content"
  },
  {
    path: "/admin/projects",
    labelKey: "admin-system.nav.projects",
    icon: "lucide:layers",
    group: "content"
  },
  {
    path: "/admin/links",
    labelKey: "admin-system.nav.links",
    icon: "lucide:link",
    group: "content"
  },
  {
    path: "/admin/subscriptions",
    labelKey: "admin-system.nav.subscriptions",
    icon: "lucide:credit-card",
    group: "content"
  },
  {
    path: "/admin/comments",
    labelKey: "admin-system.nav.comments",
    icon: "lucide:message-square-text",
    group: "interaction",
    tabKey: "admin-system.nav.tabs.comments"
  },
  {
    path: "/admin/flash-comments",
    labelKey: "admin-system.nav.flashComments",
    icon: "lucide:message-square-dot",
    group: "interaction"
  },
  {
    path: "/admin/moment-comments",
    labelKey: "admin-system.nav.momentComments",
    icon: "lucide:message-square",
    group: "interaction"
  },
  {
    path: "/admin/guestbook",
    labelKey: "admin-system.nav.guestbook",
    icon: "lucide:message-circle",
    group: "interaction"
  },
  {
    path: "/admin/media",
    labelKey: "admin-system.nav.media",
    icon: "lucide:images",
    group: "site"
  },
  {
    path: "/admin/taxonomy",
    labelKey: "admin-system.nav.taxonomy",
    icon: "lucide:tags",
    group: "site"
  },
  {
    path: "/admin/site",
    labelKey: "admin-system.nav.site",
    icon: "lucide:settings",
    group: "site"
  },
  {
    path: "/admin/account",
    labelKey: "admin-system.nav.account",
    icon: "lucide:shield-check",
    group: "system"
  },
  {
    path: "/admin/audit",
    labelKey: "admin-system.nav.audit",
    icon: "lucide:clipboard-list",
    group: "system"
  },
  {
    path: "/admin/maintenance",
    labelKey: "admin-system.nav.maintenance",
    icon: "lucide:database-backup",
    group: "system"
  }
];
var adminTabNavigation = adminNavigation.filter((item) => item.tabKey);
function adminModule(path) {
  return adminNavigation.slice().reverse().find((item) => path === item.path || path.startsWith(`${item.path}/`));
}
var ADMIN_PENDING_BY_PATH = {
  "/admin/comments": "pendingComments",
  "/admin/flash-comments": "pendingFlashComments",
  "/admin/moment-comments": "pendingMomentComments",
  "/admin/guestbook": "pendingGuestbook",
  "/admin/links": "pendingLinkApplications"
};
function badgeText(count) {
  return count > 99 ? "99+" : String(count);
}
var Navigation_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Navigation",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const uid = useId();
    const groups = adminNavigationGroups.map((id) => ({
      id,
      items: adminNavigation.filter((item) => item.group === id)
    }));
    const route = useRoute();
    const nav = ref(null);
    const activePath = computed(() => adminModule(route.path)?.path);
    const { unread, refresh: refreshUnread } = useAdminNotificationUnread();
    const pending = useAdminPendingCounts();
    const badges = computed(() => {
      const result = {};
      if (unread.value) result["/admin/notifications"] = {
        count: unread.value,
        label: t("admin-system.nav.unread", { count: unread.value })
      };
      for (const [path, key] of Object.entries(ADMIN_PENDING_BY_PATH)) {
        const count = pending.counts.value?.[key];
        if (count) result[path] = {
          count,
          label: t("admin-system.nav.pending", { count })
        };
      }
      return result;
    });
    const auth = useCurrentUser();
    async function reveal() {
      await nextTick();
      let parent = nav.value;
      const active = parent?.querySelector('[aria-current="page"]');
      if (!parent || !active) return;
      while (parent && !(parent.scrollHeight > parent.clientHeight && /auto|scroll/.test(getComputedStyle(parent).overflowY))) parent = parent.parentElement;
      if (!parent) return;
      const box = parent.getBoundingClientRect(), item = active.getBoundingClientRect();
      if (item.top < box.top) parent.scrollTop += item.top - box.top;
      else if (item.bottom > box.bottom) parent.scrollTop += item.bottom - box.bottom;
    }
    watch(activePath, reveal);
    watch(() => route.path, (path, previous) => {
      refreshUnread(false);
      pending.refresh(Object.keys(ADMIN_PENDING_BY_PATH).some((item) => previous?.startsWith(item)));
    });
    watch(auth.isLoggedIn, (value) => {
      if (value) {
        refreshUnread();
        pending.refresh();
      } else {
        unread.value = null;
        pending.clear();
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      _push(`<nav${ssrRenderAttrs(mergeProps({
        ref_key: "nav",
        ref: nav,
        class: "admin-navigation",
        "aria-label": unref(t)("admin-system.nav.label")
      }, _attrs))} data-v-55685a72><!--[-->`);
      ssrRenderList$1(unref(groups), (group) => {
        _push(`<div class="admin-navigation__group" role="group"${ssrRenderAttr("aria-labelledby", `${unref(uid)}-${group.id}`)} data-v-55685a72><p${ssrRenderAttr("id", `${unref(uid)}-${group.id}`)} class="admin-navigation__heading" data-v-55685a72>${ssrInterpolate(unref(t)(`admin-system.nav.groups.${group.id}`))}</p><!--[-->`);
        ssrRenderList$1(group.items, (item) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: item.path,
            to: item.path,
            tabindex: "0",
            "aria-current": unref(activePath) === item.path ? "page" : void 0
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_Icon, { name: item.icon }, null, _parent2, _scopeId));
                _push2(`${ssrInterpolate(unref(t)(item.labelKey))}`);
                if (unref(badges)[item.path]) _push2(`<span class="admin-navigation__badge" data-v-55685a72${_scopeId}><span aria-hidden="true" data-v-55685a72${_scopeId}>${ssrInterpolate(unref(badgeText)(unref(badges)[item.path].count))}</span><span class="sr-only" data-v-55685a72${_scopeId}>${ssrInterpolate(unref(badges)[item.path].label)}</span></span>`);
                else _push2(`<!---->`);
              } else return [
                createVNode(_component_Icon, { name: item.icon }, null, 8, ["name"]),
                createTextVNode(toDisplayString(unref(t)(item.labelKey)), 1),
                unref(badges)[item.path] ? (openBlock(), createBlock("span", {
                  key: 0,
                  class: "admin-navigation__badge"
                }, [createVNode("span", { "aria-hidden": "true" }, toDisplayString(unref(badgeText)(unref(badges)[item.path].count)), 1), createVNode("span", { class: "sr-only" }, toDisplayString(unref(badges)[item.path].label), 1)])) : createCommentVNode("", true)
              ];
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div>`);
      });
      _push(`<!--]--></nav>`);
    };
  }
});
var _sfc_setup$3 = Navigation_vue_vue_type_script_setup_true_lang_default.setup;
Navigation_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/Navigation.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var Navigation_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Navigation_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-55685a72"]]), { __name: "AdminNavigation" });
var ShellSidebar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ShellSidebar",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const { siteName, ownerCard } = useSiteInfo();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      const _component_AdminNavigation = Navigation_default;
      _push(`<aside${ssrRenderAttrs(mergeProps({ class: "admin-sidebar" }, _attrs))} data-v-3021165c>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        class: "admin-brand",
        to: "/admin"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (unref(ownerCard).avatar) _push2(`<img class="admin-brand__avatar"${ssrRenderAttr("src", unref(ownerCard).avatar)} alt="" data-v-3021165c${_scopeId}>`);
            else {
              _push2(`<span class="admin-brand__avatar admin-brand__avatar--icon" data-v-3021165c${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, { name: "lucide:notebook-pen" }, null, _parent2, _scopeId));
              _push2(`</span>`);
            }
            _push2(`<span class="admin-brand__text" data-v-3021165c${_scopeId}><strong data-v-3021165c${_scopeId}>${ssrInterpolate(unref(siteName))}</strong><small data-v-3021165c${_scopeId}>${ssrInterpolate(unref(t)("admin-system.layout.brandSuffix"))}</small></span>`);
          } else return [unref(ownerCard).avatar ? (openBlock(), createBlock("img", {
            key: 0,
            class: "admin-brand__avatar",
            src: unref(ownerCard).avatar,
            alt: ""
          }, null, 8, ["src"])) : (openBlock(), createBlock("span", {
            key: 1,
            class: "admin-brand__avatar admin-brand__avatar--icon"
          }, [createVNode(_component_Icon, { name: "lucide:notebook-pen" })])), createVNode("span", { class: "admin-brand__text" }, [createVNode("strong", null, toDisplayString(unref(siteName)), 1), createVNode("small", null, toDisplayString(unref(t)("admin-system.layout.brandSuffix")), 1)])];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_AdminNavigation, null, null, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        class: "admin-back",
        to: "/"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, { name: "lucide:arrow-up-right" }, null, _parent2, _scopeId));
            _push2(`${ssrInterpolate(unref(t)("admin-system.layout.backToBlog"))}`);
          } else return [createVNode(_component_Icon, { name: "lucide:arrow-up-right" }), createTextVNode(toDisplayString(unref(t)("admin-system.layout.backToBlog")), 1)];
        }),
        _: 1
      }, _parent));
      _push(`</aside>`);
    };
  }
});
var _sfc_setup$2 = ShellSidebar_vue_vue_type_script_setup_true_lang_default.setup;
ShellSidebar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/ShellSidebar.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var ShellSidebar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ShellSidebar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-3021165c"]]), { __name: "AdminShellSidebar" });
var ShellTabBar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ShellTabBar",
  __ssrInlineRender: true,
  props: {
    "open": {
      type: Boolean,
      default: false
    },
    "openModifiers": {}
  },
  emits: ["update:open"],
  setup(__props) {
    const open = useModel(__props, "open");
    const { t } = useI18n();
    const route = useRoute();
    const activePath = computed(() => adminModule(route.path)?.path);
    const activeIsTab = computed(() => adminTabNavigation.some((item) => item.path === activePath.value));
    const { unread } = useAdminNotificationUnread();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      const _component_CommonContextDrawer = ContextDrawer_default;
      const _component_AdminNavigation = Navigation_default;
      _push(`<nav${ssrRenderAttrs(mergeProps({
        class: "admin-tabbar",
        "aria-label": unref(t)("admin-system.nav.tabsLabel")
      }, _attrs))} data-v-e4197291><!--[-->`);
      ssrRenderList$1(unref(adminTabNavigation), (item) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: item.path,
          class: "admin-tabbar__item",
          to: item.path,
          "aria-current": unref(activePath) === item.path ? "page" : void 0
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span class="admin-tabbar__icon" data-v-e4197291${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, { name: item.icon }, null, _parent2, _scopeId));
              if (item.path === "/admin/notifications" && unref(unread)) _push2(`<span class="admin-tabbar__badge" aria-hidden="true" data-v-e4197291${_scopeId}>${ssrInterpolate(unref(unread) > 99 ? "99+" : unref(unread))}</span>`);
              else _push2(`<!---->`);
              _push2(`</span><span data-v-e4197291${_scopeId}>${ssrInterpolate(unref(t)(item.tabKey))}</span>`);
              if (item.path === "/admin/notifications" && unref(unread)) _push2(`<span class="sr-only" data-v-e4197291${_scopeId}>${ssrInterpolate(unref(t)("admin-system.nav.unread", { count: unref(unread) }))}</span>`);
              else _push2(`<!---->`);
            } else return [
              createVNode("span", { class: "admin-tabbar__icon" }, [createVNode(_component_Icon, { name: item.icon }, null, 8, ["name"]), item.path === "/admin/notifications" && unref(unread) ? (openBlock(), createBlock("span", {
                key: 0,
                class: "admin-tabbar__badge",
                "aria-hidden": "true"
              }, toDisplayString(unref(unread) > 99 ? "99+" : unref(unread)), 1)) : createCommentVNode("", true)]),
              createVNode("span", null, toDisplayString(unref(t)(item.tabKey)), 1),
              item.path === "/admin/notifications" && unref(unread) ? (openBlock(), createBlock("span", {
                key: 0,
                class: "sr-only"
              }, toDisplayString(unref(t)("admin-system.nav.unread", { count: unref(unread) })), 1)) : createCommentVNode("", true)
            ];
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]-->`);
      _push(ssrRenderComponent(_component_CommonContextDrawer, {
        open: open.value,
        "onUpdate:open": ($event) => open.value = $event,
        class: ["admin-tabbar__more", { "is-active": !unref(activeIsTab) }],
        icon: "lucide:layout-grid",
        label: unref(t)("admin-system.nav.label"),
        "trigger-label": unref(t)("admin-system.nav.more")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_AdminNavigation, null, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_NuxtLink, {
              class: "admin-tabbar__back",
              to: "/"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(t)("admin-system.layout.backToBlog"))}`);
                  _push3(ssrRenderComponent(_component_Icon, { name: "lucide:arrow-up-right" }, null, _parent3, _scopeId2));
                } else return [createTextVNode(toDisplayString(unref(t)("admin-system.layout.backToBlog")), 1), createVNode(_component_Icon, { name: "lucide:arrow-up-right" })];
              }),
              _: 1
            }, _parent2, _scopeId));
          } else return [createVNode(_component_AdminNavigation), createVNode(_component_NuxtLink, {
            class: "admin-tabbar__back",
            to: "/"
          }, {
            default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("admin-system.layout.backToBlog")), 1), createVNode(_component_Icon, { name: "lucide:arrow-up-right" })]),
            _: 1
          })];
        }),
        _: 1
      }, _parent));
      _push(`</nav>`);
    };
  }
});
var _sfc_setup$1 = ShellTabBar_vue_vue_type_script_setup_true_lang_default.setup;
ShellTabBar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/ShellTabBar.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ShellTabBar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ShellTabBar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e4197291"]]), { __name: "AdminShellTabBar" });
function useAdminWorkspace(main) {
  const route = useRoute();
  useRouter();
  useNuxtApp();
  const lists = useState("admin-list-return-paths", () => ({}));
  const positions = useState("admin-scroll-positions", () => ({}));
  let desired = null;
  function restore() {
    if (!main.value || desired === null) return;
    main.value.scrollTop = desired;
    if (Math.abs(main.value.scrollTop - desired) < 2) desired = null;
  }
  watch(() => route.fullPath, async () => {
    if (adminNavigation.some((item) => item.path === route.path)) lists.value[route.path] = route.fullPath;
    desired = positions.value[route.fullPath] ?? 0;
    await nextTick();
    main.value?.focus({ preventScroll: true });
    restore();
  }, { immediate: true });
}
var admin_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "admin",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useAdminWorkspace(ref(null));
    const actionTarget = ref(null);
    provide("admin-action-target", actionTarget);
    const drawerOpen = ref(false);
    const { isLoggedIn, logout, authError, restoringPending } = useCurrentUser();
    ref(false);
    const { error } = useToast();
    const route = useRoute();
    watch(() => route.fullPath, () => {
      drawerOpen.value = false;
    });
    useTheme();
    useColorMode();
    ref(false);
    const isLogin = computed(() => route.path === "/admin/login" || route.path === "/setup");
    const isSetup = computed(() => route.path === "/setup");
    const workspace = computed(() => isLoggedIn.value && !isLogin.value && !isSetup.value);
    const paletteOpen = ref(false);
    watch(workspace, (value) => value || (paletteOpen.value = false));
    const activePath = computed(() => adminModule(route.path)?.path);
    const activeItem = computed(() => adminNavigation.find((item) => item.path === activePath.value));
    const pageTitle = computed(() => route.path === "/setup" ? t("admin-system.layout.titleSetup") : isLogin.value ? t("admin-system.layout.titleLogin") : route.path === "/admin/posts/new" ? t("admin-system.layout.titleNewPost") : /^\/admin\/posts\/\d+$/.test(route.path) ? t("admin-system.layout.titleEditPost") : t(activeItem.value?.labelKey ?? "admin-system.layout.titleFallback"));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminShellSidebar = ShellSidebar_default;
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      const _component_ClientOnly = ClientOnly;
      const _component_NuxtPage = page_default;
      const _component_AdminShellTabBar = ShellTabBar_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: ["admin-shell", {
        "admin-shell--login": unref(isLogin),
        "admin-shell--setup": unref(isSetup)
      }] }, _attrs))} data-v-9159b6a5>`);
      if (!unref(isLogin)) _push(ssrRenderComponent(_component_AdminShellSidebar, null, null, _parent));
      else _push(`<!---->`);
      _push(`<header class="${ssrRenderClass([{ "admin-header--bare": unref(isSetup) }, "admin-header"])}" data-v-9159b6a5>`);
      if (!unref(isSetup)) {
        _push(`<nav${ssrRenderAttr("aria-label", unref(t)("admin-system.layout.breadcrumb"))} data-v-9159b6a5>`);
        _push(ssrRenderComponent(_component_NuxtLink, { to: unref(isLogin) ? "/" : "/admin" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`${ssrInterpolate(unref(isLogin) ? unref(t)("admin-system.layout.backToBlog") : unref(t)("admin-system.layout.breadcrumbRoot"))}`);
            else return [createTextVNode(toDisplayString(unref(isLogin) ? unref(t)("admin-system.layout.backToBlog") : unref(t)("admin-system.layout.breadcrumbRoot")), 1)];
          }),
          _: 1
        }, _parent));
        _push(`<span aria-hidden="true" data-v-9159b6a5>/</span><span data-v-9159b6a5>${ssrInterpolate(unref(pageTitle))}</span></nav>`);
      } else _push(`<!---->`);
      if (unref(actionTarget)) {
        _push(`<button type="button" class="admin-jump-actions" data-v-9159b6a5>${ssrInterpolate(unref(t)("admin-system.layout.jumpToActions"))}`);
        _push(ssrRenderComponent(_component_Icon, { name: "lucide:arrow-down-to-line" }, null, _parent));
        _push(`</button>`);
      } else _push(`<!---->`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</header><main class="admin-main"${ssrRenderAttr("aria-label", unref(t)("admin-system.layout.main"))} tabindex="-1" data-v-9159b6a5><div class="${ssrRenderClass([{ "admin-ui": !unref(isSetup) }, "admin-content"])}" data-v-9159b6a5>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(ssrRenderComponent(_component_NuxtPage, null, null, _parent));
      _push(`</div></main>`);
      if (!unref(isLogin)) _push(ssrRenderComponent(_component_AdminShellTabBar, {
        open: unref(drawerOpen),
        "onUpdate:open": ($event) => isRef(drawerOpen) ? drawerOpen.value = $event : null
      }, null, _parent));
      else _push(`<!---->`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</div>`);
    };
  }
});
var _sfc_setup = admin_vue_vue_type_script_setup_true_lang_default.setup;
admin_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/admin.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var admin_default = /* @__PURE__ */ _plugin_vue_export_helper_default(admin_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-9159b6a5"]]);

export { admin_default as default };
//# sourceMappingURL=admin-BVMWBVtj.mjs.map
