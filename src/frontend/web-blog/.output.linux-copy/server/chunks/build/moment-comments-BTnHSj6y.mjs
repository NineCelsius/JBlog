import { _ as _plugin_vue_export_helper_default, A as useSiteTimeZone, u as useI18n, a as useSeoMeta, k as useRoute, c as useRouter, i as useAdminApi, b as useCurrentUser, s as ssrRenderList$1, N as NuxtLink, U as siteDateTime } from '../virtual/entry.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { P as PageHeader_default } from './PageHeader-DWpjTgST.mjs';
import { a as apiErrorMessage } from './apiError-ow5lDKtu.mjs';
import { L as ListSkeleton_default } from './ListSkeleton-BLTXGsNN.mjs';
import { E as EmptyState_default } from './EmptyState-BJJPQIP8.mjs';
import { a as ModerationItem_default, M as ModerationPagination_default } from './ModerationPagination-D1WwN7ip.mjs';
import { defineComponent, computed, ref, watch, mergeProps, unref, withCtx, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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

var moment_comments_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "moment-comments",
  __ssrInlineRender: true,
  setup(__props) {
    const timeZone = useSiteTimeZone();
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-content.momentComments.title"),
      robots: "noindex, nofollow"
    });
    const route = useRoute(), router = useRouter(), api = useAdminApi(), auth = useCurrentUser();
    const STATUSES = [
      "all",
      "pending",
      "published",
      "hidden"
    ];
    const labels = computed(() => Object.fromEntries(STATUSES.map((value) => [value, t(`admin-content.momentComments.status.${value}`)])));
    const momentLabels = computed(() => ({
      published: t("admin-content.momentComments.momentStatus.published"),
      draft: t("admin-content.momentComments.momentStatus.draft"),
      archived: t("admin-content.momentComments.momentStatus.archived")
    }));
    const status = computed(() => typeof route.query.status === "string" && STATUSES.includes(route.query.status) ? route.query.status : "all");
    const page = computed(() => {
      const value = Number(route.query.page);
      return Number.isInteger(value) && value > 0 ? Math.min(value, 1e4) : 1;
    });
    const data = ref(null);
    const pending = ref(false), busy = ref(false), error = ref(""), notice = ref(""), loadedPath = ref("");
    const stale = computed(() => loadedPath.value !== route.fullPath);
    let version = 0;
    async function load() {
      const current = ++version, path = route.fullPath, actor = auth.currentUser.value?.id;
      pending.value = true;
      error.value = "";
      try {
        const result = await api("/admin/moments/comments", { query: {
          status: status.value,
          page: page.value,
          pageSize: 20
        } });
        if (current !== version || actor !== auth.currentUser.value?.id) return;
        data.value = result;
        loadedPath.value = path;
        if (page.value > Math.max(1, Math.ceil(result.total / 20))) await setPage(Math.max(1, Math.ceil(result.total / 20)));
      } catch {
        if (current === version) error.value = t("admin-content.momentComments.loadFailed");
      } finally {
        if (current === version) pending.value = false;
      }
    }
    const setPage = (value) => router.replace({
      path: "/admin/moment-comments",
      query: {
        ...route.query,
        page: value > 1 ? String(value) : void 0
      }
    });
    async function change(item, action) {
      if (busy.value || pending.value || stale.value) return;
      if (action === "delete" && !(void 0).confirm(t("admin-content.momentComments.deleteConfirm"))) return;
      busy.value = true;
      error.value = "";
      notice.value = "";
      const actor = auth.currentUser.value?.id, path = route.fullPath;
      try {
        await api(`/admin/moments/${encodeURIComponent(item.momentId)}/comments/${encodeURIComponent(item.id)}`, {
          method: action === "delete" ? "DELETE" : "PATCH",
          ...action === "delete" ? {} : { body: {
            status: action,
            expectedStatus: item.moderationStatus
          } }
        });
        if (actor !== auth.currentUser.value?.id) return;
        if (path === route.fullPath) notice.value = t(action === "delete" ? "admin-content.momentComments.deleted" : "admin-content.momentComments.updated");
        await load();
      } catch (cause) {
        if (actor === auth.currentUser.value?.id) {
          await load();
          error.value = apiErrorMessage(cause, "admin-content.momentComments.changeFailed");
        }
      } finally {
        busy.value = false;
      }
    }
    watch(() => route.fullPath, () => {
      if (route.path === "/admin/moment-comments" && auth.isLoggedIn.value) load();
    });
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
      const _component_AdminModerationItem = ModerationItem_default;
      const _component_AdminModerationPagination = ModerationPagination_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "moment-comments" }, _attrs))} data-v-66602911>`);
      _push(ssrRenderComponent(_component_AdminPageHeader, {
        title: unref(t)("admin-content.momentComments.title"),
        intro: unref(t)("admin-content.momentComments.intro")
      }, null, _parent));
      _push(`<nav class="moment-comments__actions"${ssrRenderAttr("aria-label", unref(t)("admin-content.momentComments.filters"))} data-v-66602911><!--[-->`);
      ssrRenderList$1(unref(labels), (label, value) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: value,
          to: {
            path: "/admin/moment-comments",
            query: value === "all" ? {} : { status: value }
          },
          "aria-current": unref(status) === value ? "page" : void 0
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`${ssrInterpolate(label)}`);
            else return [createTextVNode(toDisplayString(label), 1)];
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]-->`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/moments" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(unref(t)("admin-content.momentComments.manageMoments"))}`);
          else return [createTextVNode(toDisplayString(unref(t)("admin-content.momentComments.manageMoments")), 1)];
        }),
        _: 1
      }, _parent));
      _push(`</nav>`);
      if (unref(pending) && !unref(error)) _push(ssrRenderComponent(_component_AdminListSkeleton, {
        label: unref(t)("admin-content.momentComments.loading"),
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
      if (unref(stale) && unref(data)) _push(`<p role="status" data-v-66602911>${ssrInterpolate(unref(t)("admin-content.momentComments.stale"))}</p>`);
      else _push(`<!---->`);
      if (unref(notice)) _push(`<p role="status" data-v-66602911>${ssrInterpolate(unref(notice))}</p>`);
      else _push(`<!---->`);
      if (unref(data)) {
        _push(`<!--[-->`);
        if (!unref(pending) && !unref(error) && !unref(data).items.length) _push(ssrRenderComponent(_component_AdminEmptyState, { title: unref(t)("admin-content.momentComments.empty") }, null, _parent));
        else _push(`<!---->`);
        _push(`<ul class="moment-comments__list" data-v-66602911><!--[-->`);
        ssrRenderList$1(unref(data).items, (item) => {
          _push(ssrRenderComponent(_component_AdminModerationItem, {
            key: item.id,
            "actions-class": "moment-comments__actions"
          }, {
            meta: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(`<p data-v-66602911${_scopeId}><strong data-v-66602911${_scopeId}>${ssrInterpolate(item.author)}</strong>${ssrInterpolate(item.isOwner ? ` \xB7 ${unref(t)("admin-content.momentComments.owner")}` : "")} \xB7 ${ssrInterpolate(unref(labels)[item.moderationStatus])} \xB7 ${ssrInterpolate(unref(siteDateTime)(item.time, unref(timeZone)))}</p>`);
              else return [createVNode("p", null, [createVNode("strong", null, toDisplayString(item.author), 1), createTextVNode(toDisplayString(item.isOwner ? ` \xB7 ${unref(t)("admin-content.momentComments.owner")}` : "") + " \xB7 " + toDisplayString(unref(labels)[item.moderationStatus]) + " \xB7 " + toDisplayString(unref(siteDateTime)(item.time, unref(timeZone))), 1)])];
            }),
            content: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(`<p data-v-66602911${_scopeId}>${ssrInterpolate(item.content)}</p>`);
              else return [createVNode("p", null, toDisplayString(item.content), 1)];
            }),
            extra: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<blockquote data-v-66602911${_scopeId}>`);
                _push2(ssrRenderComponent(_component_NuxtLink, { to: "/admin/moments/" + encodeURIComponent(item.momentId) }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) _push3(`${ssrInterpolate(item.momentContent)}`);
                    else return [createTextVNode(toDisplayString(item.momentContent), 1)];
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(` \xB7 ${ssrInterpolate(unref(momentLabels)[item.momentStatus])}</blockquote>`);
              } else return [createVNode("blockquote", null, [createVNode(_component_NuxtLink, { to: "/admin/moments/" + encodeURIComponent(item.momentId) }, {
                default: withCtx(() => [createTextVNode(toDisplayString(item.momentContent), 1)]),
                _: 2
              }, 1032, ["to"]), createTextVNode(" \xB7 " + toDisplayString(unref(momentLabels)[item.momentStatus]), 1)])];
            }),
            actions: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                if (item.moderationStatus !== "published") _push2(`<button type="button"${ssrIncludeBooleanAttr(unref(pending) || unref(stale) || unref(busy)) ? " disabled" : ""} data-v-66602911${_scopeId}>${ssrInterpolate(unref(t)("admin-content.momentComments.approve"))}</button>`);
                else _push2(`<!---->`);
                if (item.moderationStatus !== "hidden") _push2(`<button type="button"${ssrIncludeBooleanAttr(unref(pending) || unref(stale) || unref(busy)) ? " disabled" : ""} data-v-66602911${_scopeId}>${ssrInterpolate(unref(t)("admin-content.momentComments.hide"))}</button>`);
                else _push2(`<!---->`);
                _push2(`<button type="button"${ssrIncludeBooleanAttr(unref(pending) || unref(stale) || unref(busy)) ? " disabled" : ""} data-v-66602911${_scopeId}>${ssrInterpolate(unref(t)("admin-content.momentComments.remove"))}</button>`);
              } else return [
                item.moderationStatus !== "published" ? (openBlock(), createBlock("button", {
                  key: 0,
                  type: "button",
                  disabled: unref(pending) || unref(stale) || unref(busy),
                  onClick: ($event) => change(item, "published")
                }, toDisplayString(unref(t)("admin-content.momentComments.approve")), 9, ["disabled", "onClick"])) : createCommentVNode("", true),
                item.moderationStatus !== "hidden" ? (openBlock(), createBlock("button", {
                  key: 1,
                  type: "button",
                  disabled: unref(pending) || unref(stale) || unref(busy),
                  onClick: ($event) => change(item, "hidden")
                }, toDisplayString(unref(t)("admin-content.momentComments.hide")), 9, ["disabled", "onClick"])) : createCommentVNode("", true),
                createVNode("button", {
                  type: "button",
                  disabled: unref(pending) || unref(stale) || unref(busy),
                  onClick: ($event) => change(item, "delete")
                }, toDisplayString(unref(t)("admin-content.momentComments.remove")), 9, ["disabled", "onClick"])
              ];
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></ul>`);
        if (unref(data).total > 20 || unref(page) > 1) _push(ssrRenderComponent(_component_AdminModerationPagination, {
          class: "moment-comments__actions",
          "aria-label": unref(t)("admin-content.momentComments.pagination"),
          page: unref(page),
          total: unref(data).total,
          "page-size": 20,
          disabled: unref(pending) || unref(busy),
          "prev-label": unref(t)("admin-content.momentComments.previous"),
          "next-label": unref(t)("admin-content.momentComments.next"),
          summary: unref(t)("admin-content.momentComments.pageSummary", {
            page: unref(page),
            pages: Math.max(1, Math.ceil(unref(data).total / 20)),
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
var _sfc_setup = moment_comments_vue_vue_type_script_setup_true_lang_default.setup;
moment_comments_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/moment-comments.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var moment_comments_default = /* @__PURE__ */ _plugin_vue_export_helper_default(moment_comments_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-66602911"]]);

export { moment_comments_default as default };
//# sourceMappingURL=moment-comments-BTnHSj6y.mjs.map
