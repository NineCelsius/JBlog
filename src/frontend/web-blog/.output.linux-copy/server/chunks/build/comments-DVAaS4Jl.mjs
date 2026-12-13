import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, b as useCurrentUser, k as useRoute, o as onBeforeRouteLeave, C as ClientOnly, i as useAdminApi, c as useRouter, j as useToast, p as clearNuxtData } from '../virtual/entry.mjs';
import { P as PageHeader_default } from './PageHeader-DWpjTgST.mjs';
import { a as apiErrorMessage } from './apiError-ow5lDKtu.mjs';
import { u as useAdminBatchSelection, d as describeBatchResult } from './useAdminBatchSelection-BOftDvE0.mjs';
import { defineComponent, ref, watch, mergeProps, unref, computed, reactive, toRefs, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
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

var COMMENT_STATUSES = [
  "published",
  "pending",
  "hidden",
  "spam"
];
function defaultCommentFilters() {
  return {
    postId: "",
    search: "",
    unanswered: false,
    status: "",
    from: "",
    to: ""
  };
}
function getCommentStatusLabels(t) {
  return Object.fromEntries(COMMENT_STATUSES.map((val) => [val, t(`admin-content.comments.status.${val}`)]));
}
function getCommentBatchActions(t) {
  return [
    {
      key: "published",
      label: t("admin-content.comments.batch.approve"),
      icon: "lucide:check"
    },
    {
      key: "hidden",
      label: t("admin-content.comments.batch.hide"),
      icon: "lucide:eye-off"
    },
    {
      key: "spam",
      label: t("admin-content.comments.batch.spam"),
      icon: "lucide:shield-alert"
    },
    {
      key: "delete",
      label: t("admin-content.comments.batch.delete"),
      icon: "lucide:trash-2",
      danger: true
    }
  ];
}
function parseCommentQueryParams(query) {
  const text = (key) => typeof query[key] === "string" ? query[key] : "";
  const pageNum = Number(text("page"));
  return {
    filters: {
      search: text("search"),
      postId: /^[1-9]\d*$/.test(text("postId")) ? text("postId") : "",
      unanswered: text("unanswered") === "true",
      status: COMMENT_STATUSES.includes(text("status")) ? text("status") : "",
      from: text("from"),
      to: text("to")
    },
    page: Number.isSafeInteger(pageNum) && pageNum > 0 ? pageNum : 1
  };
}
function buildCommentPageQuery(page, filters) {
  const result = {};
  if (filters.postId) result.postId = filters.postId;
  if (filters.search.trim()) result.search = filters.search.trim();
  if (filters.unanswered) result.unanswered = "true";
  if (filters.status) result.status = filters.status;
  if (filters.from) result.from = filters.from;
  if (filters.to) result.to = filters.to;
  if (page > 1) result.page = String(page);
  return result;
}
function buildCommentListQuery(page, filters) {
  return {
    page,
    pageSize: 20,
    postId: filters.postId || void 0,
    search: filters.search.trim() || void 0,
    unanswered: filters.unanswered ? "true" : void 0,
    status: filters.status || void 0,
    from: filters.from || void 0,
    to: filters.to || void 0
  };
}
function formatCommentBatchMessage(result, action, statusLabels, t) {
  const fallback = action === "delete" ? t("admin-content.comments.batch.deleted") : t("admin-content.comments.batch.setTo", { status: statusLabels[action] });
  return describeBatchResult(result, fallback, (count) => t("admin-content.comments.batch.noun", count), t);
}
function getModerateConfirmText(t, author, statusLabel, preview, target) {
  return t("admin-content.comments.moderate.confirm", {
    author,
    status: statusLabel,
    count: preview.deleteTotal,
    visible: preview.visibleTotal,
    after: target === "published" ? preview.approvedVisibleTotal : 0
  });
}
function useAdminComments() {
  const { t } = useI18n(), api = useAdminApi(), { success } = useToast(), route = useRoute(), router = useRouter();
  const statusLabels = computed(() => getCommentStatusLabels(t));
  const filters = reactive(defaultCommentFilters()), items = ref([]), articles = ref([]), articleError = ref(false), total = ref(0), page = ref(1), pending = ref(false), working = ref(false), replySubmitting = ref(false), error = ref(""), replyTarget = ref(null), replyText = ref(""), context = ref(null), contextPending = ref(false), contextError = ref(""), batchBusy = ref("");
  let listVersion = 0, contextVersion = 0;
  const selection = useAdminBatchSelection(items);
  const batchActions = computed(() => getCommentBatchActions(t));
  const replyDirty = computed(() => !!replyTarget.value && !!replyText.value.trim());
  const allowDiscard = () => !replyDirty.value || (void 0).confirm(t("admin-content.comments.reply.discardConfirm"));
  const clearPostCache = () => clearNuxtData((k) => k.startsWith("article-") || k.startsWith("post-"));
  function cancelReply() {
    if (allowDiscard()) {
      replyTarget.value = null;
      replyText.value = "";
    }
  }
  function startReply(comment) {
    if (working.value || comment.id === replyTarget.value?.id || !allowDiscard()) return false;
    replyTarget.value = comment;
    replyText.value = "";
    return true;
  }
  function syncQuery() {
    const parsed = parseCommentQueryParams(route.query);
    Object.assign(filters, parsed.filters);
    page.value = parsed.page;
  }
  async function changePage(val) {
    const q = buildCommentPageQuery(val, filters);
    if (router.resolve({
      path: "/admin/comments",
      query: q
    }).fullPath === route.fullPath) await load();
    else await router.push({
      path: "/admin/comments",
      query: q
    });
  }
  async function loadArticles() {
    articleError.value = false;
    try {
      articles.value = await api("/admin/comments/articles");
    } catch {
      articleError.value = true;
    }
  }
  async function load() {
    const version = ++listVersion;
    pending.value = true;
    error.value = "";
    try {
      const res = await api("/admin/comments", { query: buildCommentListQuery(page.value, filters) });
      if (version !== listVersion) return;
      items.value = res.items;
      total.value = res.total;
      const lastPage = Math.max(1, Math.ceil(total.value / 20));
      if (page.value > lastPage) await changePage(lastPage);
    } catch {
      if (version === listVersion) {
        items.value = [];
        error.value = t("admin-content.comments.listFailed");
      }
    } finally {
      if (version === listVersion) pending.value = false;
    }
  }
  async function showContext(id, currentPage = 1) {
    const version = ++contextVersion;
    contextPending.value = true;
    contextError.value = "";
    context.value = null;
    try {
      const res = await api(`/admin/comments/${id}/context`, { query: { page: currentPage } });
      if (version === contextVersion) context.value = res;
      return res;
    } catch {
      if (version === contextVersion) contextError.value = t("admin-content.comments.context.loadFailed");
      return null;
    } finally {
      if (version === contextVersion) contextPending.value = false;
    }
  }
  function closeContext() {
    contextVersion += 1;
    context.value = null;
    contextError.value = "";
    contextPending.value = false;
  }
  async function remove(comment) {
    if (working.value || pending.value) return;
    if (replyDirty.value) return void (error.value = t("admin-content.comments.remove.replyDirty"));
    working.value = true;
    error.value = "";
    try {
      const preview = await api(`/admin/comments/${comment.id}/context`);
      const confirmMsg = t("admin-content.comments.remove.confirm", {
        author: comment.author,
        count: preview.deleteTotal
      });
      if (!(void 0).confirm(confirmMsg)) return;
      const res = await api(`/admin/comments/${comment.id}`, {
        method: "DELETE",
        query: {
          expectedTotal: preview.deleteTotal,
          expectedFingerprint: preview.deleteFingerprint
        }
      });
      closeContext();
      replyTarget.value = null;
      clearPostCache();
      success(t("admin-content.comments.remove.done", { count: res.deleted }));
      await Promise.all([loadArticles(), load()]);
    } catch (cause) {
      error.value = apiErrorMessage(cause, "admin-content.comments.remove.failed");
    } finally {
      working.value = false;
    }
  }
  async function runBatch(action) {
    if (working.value || pending.value) return;
    const selected = selection.selectedItems.value;
    if (!selected.length) return;
    if (replyDirty.value) return void (error.value = t("admin-content.comments.batch.replyDirty"));
    const isDelete = action === "delete";
    if (isDelete && !(void 0).confirm(t("admin-content.comments.batch.deleteConfirm", { count: selected.length }))) return;
    working.value = true;
    batchBusy.value = action;
    error.value = "";
    const payload = selected.map((c) => ({
      id: c.id,
      revision: c.revision
    }));
    try {
      const res = await api(isDelete ? "/admin/comments/batch/delete" : "/admin/comments/batch/moderation", {
        method: "POST",
        body: isDelete ? { items: payload } : {
          status: action,
          items: payload
        }
      });
      const message = formatCommentBatchMessage(res, action, statusLabels.value, t);
      selection.clear();
      if (isDelete) closeContext();
      clearPostCache();
      await Promise.all([isDelete ? loadArticles() : Promise.resolve(), load()]);
      if (!isDelete && context.value) await showContext(context.value.target.id, context.value.page);
      if (res.failedCount) error.value = message;
      else {
        const ok = isDelete ? t("admin-content.comments.batch.deletedWithReplies", {
          message,
          count: res.deleted ?? 0
        }) : message;
        success(ok);
      }
    } catch (cause) {
      error.value = apiErrorMessage(cause, "admin-content.comments.batch.failed");
    } finally {
      working.value = false;
      batchBusy.value = "";
    }
  }
  async function sendReply() {
    if (!replyTarget.value || working.value) return;
    working.value = true;
    replySubmitting.value = true;
    error.value = "";
    try {
      await api(`/admin/comments/${replyTarget.value.id}/reply`, {
        method: "POST",
        body: { content: replyText.value }
      });
      replyTarget.value = null;
      replyText.value = "";
      clearPostCache();
      success(t("admin-content.comments.reply.sent"));
      await load();
      if (context.value) await showContext(context.value.target.id, context.value.page);
    } catch (cause) {
      error.value = apiErrorMessage(cause, "admin-content.comments.reply.failed");
    } finally {
      working.value = false;
      replySubmitting.value = false;
    }
  }
  async function moderate(comment, target) {
    if (working.value || pending.value) return;
    if (replyDirty.value) return void (error.value = t("admin-content.comments.moderate.replyDirty"));
    working.value = true;
    error.value = "";
    try {
      const preview = await api(`/admin/comments/${comment.id}/context`);
      const confirmMsg = getModerateConfirmText(t, comment.author, statusLabels.value[target], preview, target);
      if (!(void 0).confirm(confirmMsg)) return;
      await api(`/admin/comments/${comment.id}/moderation`, {
        method: "POST",
        body: {
          status: target,
          revision: preview.target.revision,
          expectedFingerprint: preview.deleteFingerprint
        }
      });
      success(t("admin-content.comments.moderate.done"));
      clearPostCache();
      await load();
      if (context.value) await showContext(context.value.target.id, context.value.page);
    } catch (cause) {
      error.value = apiErrorMessage(cause, "admin-content.comments.moderate.failed");
    } finally {
      working.value = false;
    }
  }
  return {
    statusLabels,
    items,
    articles,
    articleError,
    total,
    page,
    ...toRefs(filters),
    pending,
    working,
    replySubmitting,
    error,
    replyTarget,
    replyText,
    replyDirty,
    context,
    contextPending,
    contextError,
    selection,
    batchBusy,
    batchActions,
    allowDiscard,
    cancelReply,
    startReply,
    syncQuery,
    changePage,
    resetPage: () => void changePage(1),
    previousPage: () => void changePage(Math.max(1, page.value - 1)),
    nextPage: () => void changePage(page.value + 1),
    loadArticles,
    load,
    showContext,
    closeContext,
    remove,
    runBatch,
    sendReply,
    moderate,
    cleanup: () => {
      listVersion += 1;
      contextVersion += 1;
    }
  };
}
function useCommentPolicy() {
  const { t } = useI18n();
  const api = useAdminApi();
  const { success } = useToast();
  const policy = ref(null);
  const requireApproval = ref(false);
  const pending = ref(false);
  const error = ref("");
  const dirty = computed(() => !!policy.value && requireApproval.value !== policy.value.requireApproval);
  async function load() {
    if (pending.value) return;
    pending.value = true;
    error.value = "";
    try {
      const latest = await api("/admin/comments/policy");
      policy.value = latest;
      requireApproval.value = latest.requireApproval;
    } catch {
      error.value = t("admin-content.comments.policy.loadFailed");
    } finally {
      pending.value = false;
    }
  }
  async function save() {
    if (!policy.value || pending.value) return;
    pending.value = true;
    error.value = "";
    try {
      policy.value = await api("/admin/comments/policy", {
        method: "PATCH",
        body: {
          requireApproval: requireApproval.value,
          revision: policy.value.revision
        }
      });
      success(t("admin-content.comments.policy.saved"));
    } catch (cause) {
      error.value = apiErrorMessage(cause, "admin-content.comments.policy.saveFailed");
    } finally {
      pending.value = false;
    }
  }
  return {
    policy,
    requireApproval,
    pending,
    error,
    dirty,
    load,
    save
  };
}
var comments_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "comments",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-content.comments.title"),
      robots: "noindex, nofollow"
    });
    const { pending: policyPending, dirty: policyDirty} = useCommentPolicy();
    const c = useAdminComments();
    const { restore } = useCurrentUser();
    const route = useRoute();
    ref(null);
    ref(null);
    const ready = ref(false);
    onBeforeRouteLeave(() => !c.working.value && !policyPending.value && c.allowDiscard() && (!policyDirty.value || (void 0).confirm(t("admin-content.comments.policy.leaveConfirm"))));
    watch(() => route.query, () => {
      c.syncQuery();
      if (ready.value) c.load();
    }, { immediate: true });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminPageHeader = PageHeader_default;
      const _component_ClientOnly = ClientOnly;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "admin-comments" }, _attrs))} data-v-102457f6>`);
      _push(ssrRenderComponent(_component_AdminPageHeader, { title: unref(t)("admin-content.comments.title") }, null, _parent));
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup = comments_vue_vue_type_script_setup_true_lang_default.setup;
comments_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/comments.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var comments_default = /* @__PURE__ */ _plugin_vue_export_helper_default(comments_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-102457f6"]]);

export { comments_default as default };
//# sourceMappingURL=comments-DVAaS4Jl.mjs.map
