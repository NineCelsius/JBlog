import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, k as useRoute, c as useRouter, i as useAdminApi, b as useCurrentUser, s as ssrRenderList$1, N as NuxtLink, x as components_default, j as useToast, A as useSiteTimeZone, U as siteDateTime } from '../virtual/entry.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { P as PageHeader_default } from './PageHeader-DWpjTgST.mjs';
import { a as apiErrorMessage } from './apiError-ow5lDKtu.mjs';
import { L as ListSkeleton_default } from './ListSkeleton-BLTXGsNN.mjs';
import { u as useAdminBatchSelection, d as describeBatchResult, b as batchNounText } from './useAdminBatchSelection-BOftDvE0.mjs';
import { E as EmptyState_default } from './EmptyState-BJJPQIP8.mjs';
import { M as ModerationPagination_default, a as ModerationItem_default } from './ModerationPagination-D1WwN7ip.mjs';
import { defineComponent, computed, ref, watch, mergeProps, unref, withCtx, createTextVNode, toDisplayString, watchEffect, openBlock, createBlock, createCommentVNode, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderClass } from 'vue/server-renderer';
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

var BatchBar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "BatchBar",
  __ssrInlineRender: true,
  props: {
    noun: { type: [String, Function] },
    count: {},
    pageCount: {},
    allSelected: { type: Boolean },
    partiallySelected: { type: Boolean },
    actions: {},
    disabled: { type: Boolean },
    busy: {}
  },
  emits: [
    "toggle-all",
    "action",
    "clear"
  ],
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const plural = computed(() => batchNounText(props.noun));
    const allInput = ref(null);
    watchEffect(() => {
      if (allInput.value) allInput.value.indeterminate = props.partiallySelected;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "admin-batch-bar",
        role: "group",
        "aria-label": unref(t)("admin-system.shared.batch.label", { noun: unref(plural) })
      }, _attrs))} data-v-fc79dbca><label class="admin-batch-bar__all" data-v-fc79dbca><input type="checkbox"${ssrIncludeBooleanAttr(__props.allSelected) ? " checked" : ""}${ssrIncludeBooleanAttr(__props.disabled || !__props.pageCount) ? " disabled" : ""} data-v-fc79dbca>${ssrInterpolate(unref(t)("admin-system.shared.batch.selectAll", { noun: unref(plural) }))}</label><p class="admin-batch-bar__count" role="status" aria-live="polite" aria-atomic="true" data-v-fc79dbca>${ssrInterpolate(__props.count ? unref(t)("admin-system.shared.batch.selected", {
        count: __props.count,
        noun: unref(batchNounText)(__props.noun, __props.count)
      }) : unref(t)("admin-system.shared.batch.noneSelected", { noun: unref(plural) }))}</p><div class="admin-batch-bar__actions" data-v-fc79dbca><!--[-->`);
      ssrRenderList$1(__props.actions, (action) => {
        _push(`<button type="button" class="${ssrRenderClass({ "admin-batch-bar__danger": action.danger })}"${ssrIncludeBooleanAttr(__props.disabled || !__props.count) ? " disabled" : ""}${ssrRenderAttr("aria-busy", __props.busy === action.key)} data-v-fc79dbca>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: action.icon,
          "aria-hidden": "true"
        }, null, _parent));
        _push(`${ssrInterpolate(action.label)}</button>`);
      });
      _push(`<!--]--><button type="button"${ssrIncludeBooleanAttr(__props.disabled || !__props.count) ? " disabled" : ""} data-v-fc79dbca>${ssrInterpolate(unref(t)("admin-system.shared.batch.clear"))}</button></div></div>`);
    };
  }
});
var _sfc_setup$2 = BatchBar_vue_vue_type_script_setup_true_lang_default.setup;
BatchBar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/BatchBar.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var BatchBar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(BatchBar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-fc79dbca"]]), { __name: "AdminBatchBar" });
var FlashCommentItem_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "FlashCommentItem",
  __ssrInlineRender: true,
  props: {
    item: {},
    selected: { type: Boolean },
    disabled: { type: Boolean },
    labels: {},
    flashLabels: {}
  },
  emits: ["toggle-select", "change"],
  setup(__props) {
    const timeZone = useSiteTimeZone();
    const { t } = useI18n();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminModerationItem = ModerationItem_default;
      const _component_NuxtLink = NuxtLink;
      _push(ssrRenderComponent(_component_AdminModerationItem, mergeProps({
        "data-flash-comment-id": __props.item.id,
        selected: __props.selected,
        selectable: "",
        "select-disabled": __props.disabled,
        "select-aria-label": unref(t)("admin-content.flashComments.select", {
          author: __props.item.authorName,
          excerpt: __props.item.content.slice(0, 40)
        }),
        "select-class": "flash-comments__select",
        "actions-class": "flash-comments__actions",
        onToggleSelect: ($event) => _ctx.$emit("toggle-select", $event)
      }, _attrs), {
        meta: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`<p data-v-b7d9b03d${_scopeId}><strong data-v-b7d9b03d${_scopeId}>${ssrInterpolate(__props.item.authorName)}</strong> \xB7 ${ssrInterpolate(__props.labels[__props.item.moderationStatus])} \xB7 ${ssrInterpolate(unref(siteDateTime)(__props.item.createdAt, unref(timeZone)))}</p>`);
          else return [createVNode("p", null, [createVNode("strong", null, toDisplayString(__props.item.authorName), 1), createTextVNode(" \xB7 " + toDisplayString(__props.labels[__props.item.moderationStatus]) + " \xB7 " + toDisplayString(unref(siteDateTime)(__props.item.createdAt, unref(timeZone))), 1)])];
        }),
        content: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`<p data-v-b7d9b03d${_scopeId}>${ssrInterpolate(__props.item.content)}</p>`);
          else return [createVNode("p", null, toDisplayString(__props.item.content), 1)];
        }),
        extra: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<blockquote data-v-b7d9b03d${_scopeId}>`);
            _push2(ssrRenderComponent(_component_NuxtLink, { to: {
              path: "/admin/flashes",
              query: {
                comments: __props.item.flashId,
                commentId: __props.item.id
              }
            } }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) _push3(`${ssrInterpolate(__props.item.flashContent)}`);
                else return [createTextVNode(toDisplayString(__props.item.flashContent), 1)];
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(` \xB7 ${ssrInterpolate(__props.flashLabels[__props.item.flashStatus])}</blockquote>`);
          } else return [createVNode("blockquote", null, [createVNode(_component_NuxtLink, { to: {
            path: "/admin/flashes",
            query: {
              comments: __props.item.flashId,
              commentId: __props.item.id
            }
          } }, {
            default: withCtx(() => [createTextVNode(toDisplayString(__props.item.flashContent), 1)]),
            _: 1
          }, 8, ["to"]), createTextVNode(" \xB7 " + toDisplayString(__props.flashLabels[__props.item.flashStatus]), 1)])];
        }),
        actions: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (__props.item.moderationStatus !== "published") _push2(`<button type="button"${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""} data-v-b7d9b03d${_scopeId}>${ssrInterpolate(unref(t)("admin-content.flashComments.approve"))}</button>`);
            else _push2(`<!---->`);
            if (__props.item.moderationStatus !== "hidden") _push2(`<button type="button"${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""} data-v-b7d9b03d${_scopeId}>${ssrInterpolate(unref(t)("admin-content.flashComments.hide"))}</button>`);
            else _push2(`<!---->`);
            _push2(`<button type="button"${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""} data-v-b7d9b03d${_scopeId}>${ssrInterpolate(unref(t)("admin-content.flashComments.remove"))}</button>`);
          } else return [
            __props.item.moderationStatus !== "published" ? (openBlock(), createBlock("button", {
              key: 0,
              type: "button",
              disabled: __props.disabled,
              onClick: ($event) => _ctx.$emit("change", __props.item, "published")
            }, toDisplayString(unref(t)("admin-content.flashComments.approve")), 9, ["disabled", "onClick"])) : createCommentVNode("", true),
            __props.item.moderationStatus !== "hidden" ? (openBlock(), createBlock("button", {
              key: 1,
              type: "button",
              disabled: __props.disabled,
              onClick: ($event) => _ctx.$emit("change", __props.item, "hidden")
            }, toDisplayString(unref(t)("admin-content.flashComments.hide")), 9, ["disabled", "onClick"])) : createCommentVNode("", true),
            createVNode("button", {
              type: "button",
              disabled: __props.disabled,
              onClick: ($event) => _ctx.$emit("change", __props.item, "delete")
            }, toDisplayString(unref(t)("admin-content.flashComments.remove")), 9, ["disabled", "onClick"])
          ];
        }),
        _: 1
      }, _parent));
    };
  }
});
var _sfc_setup$1 = FlashCommentItem_vue_vue_type_script_setup_true_lang_default.setup;
FlashCommentItem_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/FlashCommentItem.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var FlashCommentItem_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(FlashCommentItem_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b7d9b03d"]]), { __name: "AdminFlashCommentItem" });
var PAGE_SIZE = 20;
var flash_comments_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "flash-comments",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-content.flashComments.title"),
      robots: "noindex, nofollow"
    });
    const route = useRoute(), router = useRouter(), api = useAdminApi(), auth = useCurrentUser(), toast = useToast();
    const STATUSES = [
      "all",
      "pending",
      "published",
      "hidden"
    ];
    const labels = computed(() => Object.fromEntries(STATUSES.map((value) => [value, t(`admin-content.flashComments.status.${value}`)])));
    const flashLabels = computed(() => ({
      published: t("admin-content.flashComments.flashStatus.published"),
      draft: t("admin-content.flashComments.flashStatus.draft"),
      archived: t("admin-content.flashComments.flashStatus.archived")
    }));
    const batchActions = computed(() => [
      {
        key: "published",
        label: t("admin-content.flashComments.batch.approve"),
        icon: "lucide:check"
      },
      {
        key: "hidden",
        label: t("admin-content.flashComments.batch.hide"),
        icon: "lucide:eye-off"
      },
      {
        key: "delete",
        label: t("admin-content.flashComments.batch.delete"),
        icon: "lucide:trash-2",
        danger: true
      }
    ]);
    const status = computed(() => typeof route.query.status === "string" && STATUSES.includes(route.query.status) ? route.query.status : "all");
    const commentId = computed(() => typeof route.query.commentId === "string" && /^[\w-]{1,64}$/.test(route.query.commentId) ? route.query.commentId : "");
    const page = computed(() => {
      const value = Number(route.query.page);
      return Number.isInteger(value) && value > 0 ? Math.min(value, 1e4) : 1;
    });
    const data = ref(null);
    const items = computed(() => data.value?.items ?? []);
    const selection = useAdminBatchSelection(items);
    const pending = ref(false), busy = ref(false), batchBusy = ref(""), error = ref(""), notice = ref(""), loadedPath = ref("");
    const stale = computed(() => loadedPath.value !== route.fullPath);
    let version = 0;
    async function load() {
      const current = ++version, path = route.fullPath, actor = auth.currentUser.value?.id;
      pending.value = true;
      error.value = "";
      try {
        const result = await api("/admin/flashes/comments", { query: {
          status: status.value,
          page: page.value,
          pageSize: PAGE_SIZE,
          ...commentId.value ? { commentId: commentId.value } : {}
        } });
        if (current !== version || actor !== auth.currentUser.value?.id) return;
        data.value = result;
        loadedPath.value = path;
        const last = Math.max(1, Math.ceil(result.total / PAGE_SIZE));
        if (page.value > last) await setPage(last);
      } catch {
        if (current === version) error.value = t("admin-content.flashComments.loadFailed");
      } finally {
        if (current === version) pending.value = false;
      }
    }
    const setPage = (value) => router.replace({
      path: "/admin/flash-comments",
      query: {
        ...route.query,
        page: value > 1 ? String(value) : void 0
      }
    });
    async function change(item, action) {
      if (busy.value || pending.value || stale.value) return;
      if (action === "delete" && !(void 0).confirm(t("admin-content.flashComments.deleteConfirm"))) return;
      busy.value = true;
      error.value = "";
      notice.value = "";
      const actor = auth.currentUser.value?.id, path = route.fullPath;
      try {
        await api(`/admin/flashes/${encodeURIComponent(item.flashId)}/comments/${encodeURIComponent(item.id)}`, {
          method: action === "delete" ? "DELETE" : "PATCH",
          ...action === "delete" ? {} : { body: {
            status: action,
            expectedStatus: item.moderationStatus
          } }
        });
        if (actor !== auth.currentUser.value?.id) return;
        if (path === route.fullPath) notice.value = t(action === "delete" ? "admin-content.flashComments.deleted" : "admin-content.flashComments.updated");
        await load();
      } catch (cause) {
        if (actor === auth.currentUser.value?.id) {
          await load();
          error.value = apiErrorMessage(cause, "admin-content.flashComments.changeFailed");
        }
      } finally {
        busy.value = false;
      }
    }
    async function batch(action) {
      const selected = selection.selectedItems.value;
      if (!selected.length || busy.value || pending.value || stale.value) return;
      const remove = action === "delete";
      if (remove && !(void 0).confirm(t("admin-content.flashComments.batch.deleteConfirm", { count: selected.length }))) return;
      busy.value = true;
      batchBusy.value = action;
      error.value = "";
      notice.value = "";
      const actor = auth.currentUser.value?.id;
      try {
        const body = { items: selected.map((item) => ({
          id: item.id,
          expectedStatus: item.moderationStatus
        })) };
        const result = await api(remove ? "/admin/flashes/comments/batch/delete" : "/admin/flashes/comments/batch/moderation", {
          method: "POST",
          body: remove ? body : {
            ...body,
            status: action
          }
        });
        if (actor !== auth.currentUser.value?.id) return;
        selection.clear();
        await load();
        const message = describeBatchResult(result, t(remove ? "admin-content.flashComments.batch.deleted" : action === "published" ? "admin-content.flashComments.batch.approved" : "admin-content.flashComments.batch.hidden"), (count) => t("admin-content.flashComments.batch.noun", count), t);
        if (result.failedCount) error.value = message;
        else toast.success(message);
      } catch (cause) {
        if (actor === auth.currentUser.value?.id) {
          await load();
          error.value = apiErrorMessage(cause, "admin-content.flashComments.batch.failed");
        }
      } finally {
        busy.value = false;
        batchBusy.value = "";
      }
    }
    watch(() => route.fullPath, () => route.path === "/admin/flash-comments" && auth.isLoggedIn.value && void load());
    watch(() => auth.currentUser.value?.id, () => {
      data.value = null;
      version++;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminPageHeader = PageHeader_default;
      const _component_NuxtLink = NuxtLink;
      const _component_AdminListSkeleton = ListSkeleton_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_AdminEmptyState = EmptyState_default;
      const _component_AdminBatchBar = BatchBar_default;
      const _component_AdminFlashCommentItem = FlashCommentItem_default;
      const _component_AdminModerationPagination = ModerationPagination_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "flash-comments" }, _attrs))} data-v-820f2e10>`);
      _push(ssrRenderComponent(_component_AdminPageHeader, {
        title: unref(t)("admin-content.flashComments.title"),
        intro: unref(t)("admin-content.flashComments.intro")
      }, null, _parent));
      _push(`<nav class="flash-comments__actions"${ssrRenderAttr("aria-label", unref(t)("admin-content.flashComments.filters"))} data-v-820f2e10><!--[-->`);
      ssrRenderList$1(unref(labels), (label, value) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: value,
          to: {
            path: "/admin/flash-comments",
            query: value === "all" ? {} : { status: value }
          },
          "aria-current": unref(status) === value && !unref(commentId) ? "page" : void 0
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`${ssrInterpolate(label)}`);
            else return [createTextVNode(toDisplayString(label), 1)];
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]-->`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/flashes" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(unref(t)("admin-content.flashComments.manageFlashes"))}`);
          else return [createTextVNode(toDisplayString(unref(t)("admin-content.flashComments.manageFlashes")), 1)];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/comments" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(unref(t)("admin-content.flashComments.policyLink"))}`);
          else return [createTextVNode(toDisplayString(unref(t)("admin-content.flashComments.policyLink")), 1)];
        }),
        _: 1
      }, _parent));
      _push(`</nav>`);
      if (unref(commentId)) {
        _push(`<p role="status" data-v-820f2e10>${ssrInterpolate(unref(t)("admin-content.flashComments.singleNotice"))}`);
        _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/flash-comments" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`${ssrInterpolate(unref(t)("admin-content.flashComments.viewAll"))}`);
            else return [createTextVNode(toDisplayString(unref(t)("admin-content.flashComments.viewAll")), 1)];
          }),
          _: 1
        }, _parent));
        _push(`</p>`);
      } else _push(`<!---->`);
      if (unref(pending) && !unref(error)) _push(ssrRenderComponent(_component_AdminListSkeleton, {
        label: unref(t)("admin-content.flashComments.loading"),
        rows: !!unref(data) ? 0 : 4
      }, null, _parent));
      else _push(`<!---->`);
      if (unref(error)) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        compact: !!unref(data),
        pending: unref(pending),
        title: unref(error),
        onRetry: load
      }, null, _parent));
      else _push(`<!---->`);
      if (unref(stale) && unref(data)) _push(`<p role="status" data-v-820f2e10>${ssrInterpolate(unref(t)("admin-content.flashComments.stale"))}</p>`);
      else _push(`<!---->`);
      if (unref(notice)) _push(`<p role="status" data-v-820f2e10>${ssrInterpolate(unref(notice))}</p>`);
      else _push(`<!---->`);
      if (unref(data)) {
        _push(`<!--[-->`);
        if (!unref(pending) && !unref(error) && !unref(data).items.length) _push(ssrRenderComponent(_component_AdminEmptyState, { title: unref(t)("admin-content.flashComments.empty") }, null, _parent));
        else _push(`<!---->`);
        if (unref(data).items.length) _push(ssrRenderComponent(_component_AdminBatchBar, {
          noun: (count) => unref(t)("admin-content.flashComments.batch.noun", count),
          count: unref(selection).count.value,
          "page-count": unref(data).items.length,
          "all-selected": unref(selection).allSelected.value,
          "partially-selected": unref(selection).partiallySelected.value,
          actions: unref(batchActions),
          disabled: unref(pending) || unref(stale) || unref(busy),
          busy: unref(batchBusy),
          onToggleAll: unref(selection).toggleAll,
          onAction: (key) => batch(key),
          onClear: unref(selection).clear
        }, null, _parent));
        else _push(`<!---->`);
        _push(`<ul data-v-820f2e10><!--[-->`);
        ssrRenderList$1(unref(data).items, (item) => {
          _push(ssrRenderComponent(_component_AdminFlashCommentItem, {
            key: item.id,
            item,
            selected: unref(selection).isSelected(item.id),
            disabled: unref(pending) || unref(stale) || unref(busy),
            labels: unref(labels),
            "flash-labels": unref(flashLabels),
            onToggleSelect: ($event) => unref(selection).toggle(item.id, $event),
            onChange: change
          }, null, _parent));
        });
        _push(`<!--]--></ul>`);
        if (unref(data).total > PAGE_SIZE || unref(page) > 1) _push(ssrRenderComponent(_component_AdminModerationPagination, {
          class: "flash-comments__actions",
          "aria-label": unref(t)("admin-content.flashComments.pagination"),
          page: unref(page),
          total: unref(data).total,
          "page-size": PAGE_SIZE,
          disabled: unref(pending) || unref(busy),
          "prev-label": unref(t)("admin-content.flashComments.previous"),
          "next-label": unref(t)("admin-content.flashComments.next"),
          summary: unref(t)("admin-content.flashComments.pageSummary", {
            page: unref(page),
            pages: Math.max(1, Math.ceil(unref(data).total / PAGE_SIZE)),
            total: unref(data).total
          }),
          onPrev: ($event) => setPage(unref(page) - 1),
          onNext: ($event) => setPage(unref(page) + 1)
        }, null, _parent));
        else _push(`<!---->`);
        _push(`<!--]-->`);
      } else _push(`<!---->`);
      _push(`</section>`);
    };
  }
});
var _sfc_setup = flash_comments_vue_vue_type_script_setup_true_lang_default.setup;
flash_comments_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/flash-comments.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var flash_comments_default = /* @__PURE__ */ _plugin_vue_export_helper_default(flash_comments_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-820f2e10"]]);

export { flash_comments_default as default };
//# sourceMappingURL=flash-comments-CWTTnMKj.mjs.map
