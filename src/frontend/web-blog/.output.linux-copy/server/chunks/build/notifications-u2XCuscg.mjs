import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, k as useRoute, i as useAdminApi, b as useCurrentUser, f as useState, x as components_default, s as ssrRenderList$1, N as NuxtLink, Z as formatDateTime, j as useToast } from '../virtual/entry.mjs';
import { u as useAdminNotificationUnread } from './useAdminNotificationUnread-DXKcV0fV.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { L as ListSkeleton_default } from './ListSkeleton-BLTXGsNN.mjs';
import { E as EmptyState_default } from './EmptyState-BJJPQIP8.mjs';
import { u as useAdminReadResource } from './useAdminReadResource-d7oOiSeW.mjs';
import { defineComponent, computed, ref, watch, nextTick, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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

var NotificationToolbar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "NotificationToolbar",
  __ssrInlineRender: true,
  props: { filter: {} },
  setup(__props) {
    const { t } = useI18n();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "notifications__toolbar" }, _attrs))} data-v-3e9c2b99><nav class="notifications__filters"${ssrRenderAttr("aria-label", unref(t)("admin-system.notifications.filters"))} data-v-3e9c2b99>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: { query: { filter: "all" } },
        "aria-current": __props.filter === "all" ? "page" : void 0
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(unref(t)("admin-system.notifications.filterAll"))}`);
          else return [createTextVNode(toDisplayString(unref(t)("admin-system.notifications.filterAll")), 1)];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: { query: { filter: "unread" } },
        "aria-current": __props.filter === "unread" ? "page" : void 0
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(unref(t)("admin-system.notifications.filterUnread"))}`);
          else return [createTextVNode(toDisplayString(unref(t)("admin-system.notifications.filterUnread")), 1)];
        }),
        _: 1
      }, _parent));
      _push(`</nav>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/operations",
        class: "notifications__operations-link"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:arrow-up-right",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(t)("admin-system.notifications.operationsLink"))}`);
          } else return [createVNode(_component_Icon, {
            name: "lucide:arrow-up-right",
            "aria-hidden": "true"
          }), createTextVNode(" " + toDisplayString(unref(t)("admin-system.notifications.operationsLink")), 1)];
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
var _sfc_setup$3 = NotificationToolbar_vue_vue_type_script_setup_true_lang_default.setup;
NotificationToolbar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/NotificationToolbar.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var NotificationToolbar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(NotificationToolbar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-3e9c2b99"]]), { __name: "AdminNotificationToolbar" });
var NotificationDetail_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "NotificationDetail",
  __ssrInlineRender: true,
  props: {
    notification: {},
    disabled: { type: Boolean }
  },
  emits: ["read"],
  setup(__props, { expose: __expose }) {
    const { t } = useI18n();
    const panel = ref(null);
    function focus() {
      panel.value?.focus();
      panel.value?.scrollIntoView({ block: "nearest" });
    }
    __expose({
      focus,
      panel
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      _push(`<section${ssrRenderAttrs(mergeProps({
        ref_key: "panel",
        ref: panel,
        class: "notifications__focused",
        "aria-label": unref(t)("admin-system.notifications.focused"),
        "data-focused-notification-id": __props.notification.id,
        tabindex: "-1"
      }, _attrs))} data-v-b16fabfd><h2 data-v-b16fabfd>${ssrInterpolate(unref(t)("admin-system.notifications.focused"))} \xB7 ${ssrInterpolate(unref(t)(`admin-system.notifications.kinds.${__props.notification.kind}`))}`);
      if (!__props.notification.readAt) _push(`<span data-v-b16fabfd> \xB7 ${ssrInterpolate(unref(t)("admin-system.notifications.unread"))}</span>`);
      else _push(`<!---->`);
      _push(`</h2><p data-v-b16fabfd>${ssrInterpolate(unref(t)(`admin-system.notifications.states.${__props.notification.state}`))} \xB7 ${ssrInterpolate(("formatDateTime" in _ctx ? _ctx.formatDateTime : unref(formatDateTime))(__props.notification.createdAt))}</p><div class="notifications__actions" data-v-b16fabfd>`);
      if (__props.notification.url) _push(ssrRenderComponent(_component_NuxtLink, { to: __props.notification.url }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(unref(t)("admin-system.notifications.viewContent"))}`);
          else return [createTextVNode(toDisplayString(unref(t)("admin-system.notifications.viewContent")), 1)];
        }),
        _: 1
      }, _parent));
      else _push(`<span data-v-b16fabfd>${ssrInterpolate(unref(t)("admin-system.notifications.contentGone"))}</span>`);
      if (!__props.notification.readAt) _push(`<button type="button"${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""} data-v-b16fabfd>${ssrInterpolate(unref(t)("admin-system.notifications.markRead"))}</button>`);
      else _push(`<!---->`);
      _push(`</div></section>`);
    };
  }
});
var _sfc_setup$2 = NotificationDetail_vue_vue_type_script_setup_true_lang_default.setup;
NotificationDetail_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/NotificationDetail.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var NotificationDetail_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(NotificationDetail_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b16fabfd"]]), { __name: "AdminNotificationDetail" });
var NotificationItem_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "NotificationItem",
  __ssrInlineRender: true,
  props: {
    item: {},
    disabled: { type: Boolean }
  },
  emits: ["read"],
  setup(__props) {
    const { t } = useI18n();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      _push(`<li${ssrRenderAttrs(mergeProps({
        "data-notification-id": __props.item.id,
        tabindex: "-1"
      }, _attrs))} data-v-f5dfec6f><h2 data-v-f5dfec6f>${ssrInterpolate(unref(t)(`admin-system.notifications.kinds.${__props.item.kind}`))}`);
      if (!__props.item.readAt) _push(`<span data-v-f5dfec6f> \xB7 ${ssrInterpolate(unref(t)("admin-system.notifications.unread"))}</span>`);
      else _push(`<!---->`);
      _push(`</h2><p data-v-f5dfec6f>${ssrInterpolate(unref(t)(`admin-system.notifications.states.${__props.item.state}`))} \xB7 ${ssrInterpolate(("formatDateTime" in _ctx ? _ctx.formatDateTime : unref(formatDateTime))(__props.item.createdAt))}</p><div class="notifications__actions" data-v-f5dfec6f>`);
      if (__props.item.url) _push(ssrRenderComponent(_component_NuxtLink, { to: __props.item.url }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(unref(t)("admin-system.notifications.viewContent"))}`);
          else return [createTextVNode(toDisplayString(unref(t)("admin-system.notifications.viewContent")), 1)];
        }),
        _: 1
      }, _parent));
      else _push(`<span data-v-f5dfec6f>${ssrInterpolate(unref(t)("admin-system.notifications.contentGone"))}</span>`);
      if (!__props.item.readAt) _push(`<button type="button"${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""} data-v-f5dfec6f>${ssrInterpolate(unref(t)("admin-system.notifications.markRead"))}</button>`);
      else _push(`<!---->`);
      _push(`</div></li>`);
    };
  }
});
var _sfc_setup$1 = NotificationItem_vue_vue_type_script_setup_true_lang_default.setup;
NotificationItem_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/NotificationItem.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var NotificationItem_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(NotificationItem_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-f5dfec6f"]]), { __name: "AdminNotificationItem" });
var notifications_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "notifications",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-system.notifications.title"),
      robots: "noindex, nofollow"
    });
    const route = useRoute(), api = useAdminApi(), auth = useCurrentUser(), { success } = useToast();
    const contentContext = useState("page-content-context", () => "");
    const page = computed(() => Math.max(1, Number.isSafeInteger(Number(route.query.page)) ? Number(route.query.page) : 1));
    const filter = computed(() => route.query.filter === "unread" ? "unread" : "all");
    const notificationId = computed(() => typeof route.query.notification === "string" ? route.query.notification : "");
    const validNotificationId = computed(() => /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(notificationId.value));
    const { data, pending, error, refresh, captureOwnership } = useAdminReadResource();
    const { data: focused, pending: focusedPending, error: focusedError, refresh: refreshFocused } = useAdminReadResource();
    const working = ref(""), actionError = ref(""), statusMessage = ref("");
    const unreadBadge = useAdminNotificationUnread();
    const list = ref(null), heading = ref(null), focusedPanel = ref(null);
    watch(() => data.value?.unread, (v) => {
      if (typeof v === "number") unreadBadge.set(v);
    });
    watch(() => route.fullPath, () => {
      refresh();
      refreshFocused();
    });
    watch([
      () => route.fullPath,
      () => auth.currentUser.value?.id,
      contentContext
    ], () => {
      working.value = "";
      actionError.value = "";
      statusMessage.value = "";
      focused.value = null;
    }, { flush: "sync" });
    watch(focused, async (value) => {
      const owns = captureOwnership();
      await nextTick();
      if (value && focused.value === value && owns()) focusedPanel.value?.focus();
    });
    async function refreshAll() {
      await Promise.all([refresh(), refreshFocused()]);
    }
    async function markRead(id) {
      if (working.value) return;
      const owns = captureOwnership();
      const previousIndex = data.value?.items.findIndex((item) => item.id === id) ?? -1;
      working.value = id;
      actionError.value = "";
      try {
        await api(`/admin/notifications/${id}/read`, {
          method: "POST",
          body: {}
        });
        if (owns()) {
          await refreshAll();
          await nextTick();
          if (owns()) ((focused.value?.id === id && focusedPanel.value ? focusedPanel.value.panel : null) ?? list.value?.querySelector(`[data-notification-id="${id}"]`) ?? list.value?.children[Math.max(0, previousIndex)] ?? heading.value)?.focus();
        }
      } catch {
        if (owns()) actionError.value = t("admin-system.notifications.markFailed");
      } finally {
        if (owns()) working.value = "";
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminNotificationToolbar = NotificationToolbar_default;
      const _component_AdminListSkeleton = ListSkeleton_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_AdminNotificationDetail = NotificationDetail_default;
      const _component_Icon = components_default;
      const _component_AdminEmptyState = EmptyState_default;
      const _component_AdminNotificationItem = NotificationItem_default;
      const _component_NuxtLink = NuxtLink;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "notifications" }, _attrs))} data-v-811d4287><header class="admin-page-header" data-v-811d4287><div data-v-811d4287><h1 tabindex="-1" data-v-811d4287>${ssrInterpolate(unref(t)("admin-system.notifications.title"))}</h1><p data-v-811d4287>${ssrInterpolate(unref(t)("admin-system.notifications.intro"))}</p></div></header>`);
      _push(ssrRenderComponent(_component_AdminNotificationToolbar, { filter: unref(filter) }, null, _parent));
      if (unref(pending) && !unref(error)) _push(ssrRenderComponent(_component_AdminListSkeleton, {
        label: unref(t)("admin-system.notifications.loading"),
        rows: !!unref(data) ? 0 : 4
      }, null, _parent));
      else _push(`<!---->`);
      if (unref(error)) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        compact: !!unref(data),
        pending: unref(pending),
        title: unref(error),
        onRetry: unref(refresh)
      }, null, _parent));
      else _push(`<!---->`);
      if (unref(error) && unref(data)) _push(`<p data-v-811d4287>${ssrInterpolate(unref(t)("admin-system.notifications.stale"))}</p>`);
      else _push(`<!---->`);
      if (unref(actionError)) _push(`<p role="alert" data-v-811d4287>${ssrInterpolate(unref(actionError))} <button type="button" data-v-811d4287>${ssrInterpolate(unref(t)("admin-system.notifications.recheck"))}</button></p>`);
      else _push(`<!---->`);
      if (unref(notificationId)) {
        _push(`<!--[-->`);
        if (!unref(validNotificationId)) _push(`<p role="alert" data-v-811d4287>${ssrInterpolate(unref(t)("admin-system.notifications.invalidId"))}</p>`);
        else if (unref(focusedPending) || unref(focusedError)) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
          pending: unref(focusedPending),
          title: unref(focusedError) || unref(t)("admin-system.notifications.focusedLoading"),
          compact: !!unref(focused),
          onRetry: unref(refreshFocused)
        }, null, _parent));
        else _push(`<!---->`);
        if (unref(focusedError) && unref(focused)) _push(`<p data-v-811d4287>${ssrInterpolate(unref(t)("admin-system.notifications.focusedStale"))}</p>`);
        else _push(`<!---->`);
        if (unref(focused)) _push(ssrRenderComponent(_component_AdminNotificationDetail, {
          ref_key: "focusedPanel",
          ref: focusedPanel,
          notification: unref(focused),
          disabled: !!unref(working),
          onRead: markRead
        }, null, _parent));
        else _push(`<!---->`);
        _push(`<!--]-->`);
      } else _push(`<!---->`);
      if (unref(data)) {
        _push(`<!--[--><div class="notifications__summary" data-v-811d4287><p data-v-811d4287>${ssrInterpolate(unref(t)("admin-system.notifications.summary", {
          unread: unref(data).unread,
          total: unref(data).total
        }))}</p>`);
        if (unref(data).unread) {
          _push(`<button type="button"${ssrRenderAttr("aria-busy", unref(working) === "all")}${ssrIncludeBooleanAttr(!!unref(working)) ? " disabled" : ""} data-v-811d4287>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:check-check",
            "aria-hidden": "true"
          }, null, _parent));
          _push(`${ssrInterpolate(unref(working) === "all" ? unref(t)("admin-system.notifications.markingAll") : unref(t)("admin-system.notifications.markAllRead"))}</button>`);
        } else _push(`<!---->`);
        _push(`</div><p class="notifications__status" role="status" data-v-811d4287>${ssrInterpolate(unref(statusMessage))}</p>`);
        if (!unref(data).items.length) _push(ssrRenderComponent(_component_AdminEmptyState, { title: unref(t)("admin-system.notifications.empty") }, null, _parent));
        else _push(`<!---->`);
        _push(`<ol class="notifications__list" data-v-811d4287><!--[-->`);
        ssrRenderList$1(unref(data).items, (item) => {
          _push(ssrRenderComponent(_component_AdminNotificationItem, {
            key: item.id,
            item,
            disabled: !!unref(working),
            onRead: markRead
          }, null, _parent));
        });
        _push(`<!--]--></ol><nav class="notifications__pagination"${ssrRenderAttr("aria-label", unref(t)("admin-system.notifications.pagination"))} data-v-811d4287>`);
        if (unref(page) > 1) _push(ssrRenderComponent(_component_NuxtLink, { to: { query: {
          filter: unref(filter),
          page: unref(page) - 1
        } } }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`${ssrInterpolate(unref(t)("admin-system.operations.prev"))}`);
            else return [createTextVNode(toDisplayString(unref(t)("admin-system.operations.prev")), 1)];
          }),
          _: 1
        }, _parent));
        else _push(`<!---->`);
        _push(`<span data-v-811d4287>${ssrInterpolate(unref(page))} / ${ssrInterpolate(Math.max(1, Math.ceil(unref(data).total / 20)))}</span>`);
        if (unref(page) * 20 < unref(data).total) _push(ssrRenderComponent(_component_NuxtLink, { to: { query: {
          filter: unref(filter),
          page: unref(page) + 1
        } } }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`${ssrInterpolate(unref(t)("admin-system.operations.next"))}`);
            else return [createTextVNode(toDisplayString(unref(t)("admin-system.operations.next")), 1)];
          }),
          _: 1
        }, _parent));
        else _push(`<!---->`);
        _push(`</nav><!--]-->`);
      } else _push(`<!---->`);
      _push(`</section>`);
    };
  }
});
var _sfc_setup = notifications_vue_vue_type_script_setup_true_lang_default.setup;
notifications_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/notifications.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var notifications_default = /* @__PURE__ */ _plugin_vue_export_helper_default(notifications_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-811d4287"]]);

export { notifications_default as default };
//# sourceMappingURL=notifications-u2XCuscg.mjs.map
