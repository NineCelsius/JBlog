import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, b as useCurrentUser, f as useState, i as useAdminApi, k as useRoute, N as NuxtLink, x as components_default, C as ClientOnly, d as useNuxtApp, c as useRouter, p as clearNuxtData, n as invalidatePublicReads, j as useToast } from '../virtual/entry.mjs';
import { P as PageHeader_default } from './PageHeader-DWpjTgST.mjs';
import { a as apiErrorMessage } from './apiError-ow5lDKtu.mjs';
import { u as useAdminBatchSelection } from './useAdminBatchSelection-BOftDvE0.mjs';
import { defineComponent, ref, computed, watch, mergeProps, withCtx, createVNode, createTextVNode, toDisplayString, shallowRef, onScopeDispose, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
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

var POST_DELETE_ACKNOWLEDGEMENT = "\u6C38\u4E45\u5220\u9664";
function postDeleteAcknowledgement(input, t) {
  return input === t("admin-content.postBatch.deletePhrase") ? POST_DELETE_ACKNOWLEDGEMENT : null;
}
function usePostBatch(onChanged) {
  const app = useNuxtApp();
  const api = useAdminApi();
  const { t } = useI18n();
  const { currentUser } = useCurrentUser();
  const context = useState("page-content-context", () => "");
  const preview = ref(null);
  const result = ref(null);
  const pending = ref(false);
  const error = ref("");
  const open = ref(false);
  const attempted = ref(false);
  const queried = ref(false);
  const acknowledgement = ref("");
  const batches = shallowRef([]);
  const queueAction = ref(null);
  const position = ref(0);
  const batchIndex = computed(() => position.value + 1);
  const batchCount = computed(() => Math.max(1, batches.value.length));
  const totalCount = computed(() => batches.value.length ? batches.value.reduce((sum, items) => sum + items.length, 0) : preview.value?.items.length ?? 0);
  const hasNext = computed(() => position.value + 1 < batches.value.length);
  const canNext = computed(() => !pending.value && batches.value.length > 0 && (!preview.value || hasNext.value && (!!result.value?.completed || preview.value.allowedCount === 0)));
  const recent = ref([]);
  const recentError = ref("");
  let generation = 0, recentGeneration = 0, alive = true;
  function owns(version) {
    return alive && version === generation;
  }
  function clearQueue() {
    batches.value = [];
    queueAction.value = null;
    position.value = 0;
  }
  function resetPreview() {
    preview.value = null;
    result.value = null;
    attempted.value = false;
    queried.value = false;
    acknowledgement.value = "";
    error.value = "";
  }
  watch([() => currentUser.value?.id, context], () => {
    generation++;
    recentGeneration++;
    clearQueue();
    resetPreview();
    pending.value = false;
    open.value = false;
    recent.value = [];
    recentError.value = "";
  }, { flush: "sync" });
  onScopeDispose(() => {
    alive = false;
    generation++;
    recentGeneration++;
  });
  async function loadRecent() {
    if (!alive) return;
    const version = generation, request = ++recentGeneration;
    recentError.value = "";
    try {
      const value = await api("/admin/posts/batch");
      if (owns(version) && request === recentGeneration) recent.value = value;
    } catch {
      if (owns(version) && request === recentGeneration) recentError.value = t("admin-content.postBatch.recentFailed");
    }
  }
  function message(cause, fallbackKey) {
    const key = `admin-content.postBatch.${fallbackKey}`;
    return typeof cause.data?.message === "string" ? apiErrorMessage(cause, key, { t }) : t(key);
  }
  function keepUnfinishedTicket() {
    if (!attempted.value || !preview.value || result.value?.completed) return false;
    if (queried.value && result.value && preview.value.expiresIn <= 0) return false;
    open.value = true;
    error.value = t("admin-content.postBatch.unfinished");
    return true;
  }
  async function previewCurrent() {
    const action = queueAction.value, items = batches.value[position.value];
    if (!alive || pending.value || !action || !items) return;
    const version = ++generation;
    pending.value = true;
    resetPreview();
    try {
      const value = await api("/admin/posts/batch/preview", {
        method: "POST",
        body: {
          action,
          items
        }
      });
      if (owns(version)) preview.value = value;
    } catch (cause) {
      if (owns(version)) error.value = message(cause, "previewFailed");
    } finally {
      if (owns(version)) pending.value = false;
    }
  }
  async function review(action, items) {
    if (!alive || pending.value || !items.length || keepUnfinishedTicket()) return;
    open.value = true;
    if (items.length > 500) {
      clearQueue();
      resetPreview();
      error.value = t("admin-content.postBatch.selectionLimit", { limit: 500 });
      return;
    }
    clearQueue();
    queueAction.value = action;
    const frozen = items.map(({ id, revision }) => ({
      id,
      revision
    }));
    for (let offset = 0; offset < frozen.length; offset += 50) batches.value.push(frozen.slice(offset, offset + 50));
    batches.value = [...batches.value];
    await previewCurrent();
  }
  async function nextBatch() {
    if (!alive || !canNext.value) return;
    if (preview.value) position.value++;
    await previewCurrent();
  }
  async function receive(value, version) {
    if (!owns(version)) return;
    result.value = value;
    preview.value = value.preview;
    await loadRecent();
    if (!owns(version) || !value.results.length) return;
    invalidatePublicReads(app, [
      "posts",
      "post-summary",
      "archive",
      "moment-feed"
    ]);
    clearNuxtData((key) => key.startsWith("article-") || key.startsWith("post-"));
    try {
      await onChanged(value);
    } catch {
      if (owns(version)) error.value = t("admin-content.postBatch.refreshFailed");
    }
  }
  async function inspect(ticket) {
    if (!alive || pending.value) return;
    if (preview.value?.ticket === ticket) {
      open.value = true;
      await queryResult();
      return;
    }
    if (keepUnfinishedTicket()) return;
    clearQueue();
    resetPreview();
    const version = ++generation;
    open.value = true;
    pending.value = true;
    attempted.value = true;
    try {
      await receive(await api(`/admin/posts/batch/${ticket}`), version);
      if (owns(version)) queried.value = true;
    } catch (cause) {
      if (owns(version)) error.value = message(cause, "recordFailed");
    } finally {
      if (owns(version)) pending.value = false;
    }
  }
  async function execute() {
    if (!alive || pending.value || !preview.value || result.value?.completed || !preview.value.allowedCount || preview.value.expiresIn <= 0 || preview.value.action === "delete" && !postDeleteAcknowledgement(acknowledgement.value, t)) return;
    const submitted = preview.value.action === "delete" ? postDeleteAcknowledgement(acknowledgement.value, t) : acknowledgement.value;
    const version = ++generation;
    pending.value = true;
    attempted.value = true;
    error.value = "";
    try {
      await receive(await api("/admin/posts/batch/execute", {
        method: "POST",
        body: {
          ticket: preview.value.ticket,
          acknowledgement: submitted
        },
        timeout: 6e4
      }), version);
    } catch (cause) {
      if (owns(version)) error.value = message(cause, "executeFailed");
    } finally {
      if (owns(version)) pending.value = false;
    }
  }
  async function queryResult() {
    if (!alive || pending.value || !preview.value) return;
    const version = ++generation;
    pending.value = true;
    error.value = "";
    try {
      await receive(await api(`/admin/posts/batch/${preview.value.ticket}`), version);
      if (owns(version)) queried.value = true;
    } catch (cause) {
      if (owns(version)) error.value = message(cause, "queryFailed");
    } finally {
      if (owns(version)) pending.value = false;
    }
  }
  return {
    preview,
    result,
    pending,
    error,
    open,
    attempted,
    acknowledgement,
    batchIndex,
    batchCount,
    totalCount,
    hasNext,
    canNext,
    nextBatch,
    review,
    execute,
    queryResult,
    recent,
    recentError,
    loadRecent,
    inspect
  };
}
var STATUSES = [
  "draft",
  "published",
  "archived",
  "trash"
];
var CATEGORIES = ["tech", "life"];
var SORTS = [
  "updatedAt",
  "publishedAt",
  "title"
];
function normalizeAdminPostSort(value) {
  return SORTS.includes(value) ? value : "updatedAt";
}
function normalizeAdminPostOrder(value) {
  return value === "asc" ? "asc" : "desc";
}
function parseAdminPostListQuery(query) {
  const text = (key) => typeof query[key] === "string" ? query[key] : "";
  const form = {
    search: text("search"),
    status: STATUSES.includes(text("status")) ? text("status") : "",
    category: CATEGORIES.includes(text("category")) ? text("category") : "",
    folder: text("folder"),
    tag: text("tag")
  };
  const criteria = {
    search: form.search.trim() || void 0,
    status: form.status || void 0,
    category: form.category || void 0,
    folder: form.folder || void 0,
    tag: form.tag || void 0
  };
  const sort = normalizeAdminPostSort(text("sort"));
  const order = normalizeAdminPostOrder(text("order"));
  const page = Number(text("page"));
  return {
    form,
    sort,
    order,
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
    criteriaKey: JSON.stringify(criteria),
    applied: {
      ...criteria,
      sort,
      order
    }
  };
}
function filterNavigationQuery(form, sort, order, page) {
  const query = {
    sort,
    order
  };
  for (const [key, value] of Object.entries({
    ...form,
    search: form.search.trim()
  })) if (value) query[key] = value;
  if (page > 1) query.page = String(page);
  return query;
}
function appliedPageQuery(applied, page) {
  const query = {};
  for (const [key, value] of Object.entries(applied)) if (value) query[key] = value;
  if (page > 1) query.page = String(page);
  return query;
}
function useAdminPostListData(options) {
  const { api, page } = options;
  const { t } = useI18n();
  const items = ref([]), total = ref(0), pending = ref(false), error = ref("");
  const filters = ref({
    folders: [],
    tags: []
  }), filterError = ref(false);
  let requestVersion = 0;
  async function loadFilters() {
    filterError.value = false;
    try {
      filters.value = await api("/admin/posts/filters");
    } catch {
      filterError.value = true;
    }
  }
  async function load() {
    const version = ++requestVersion;
    pending.value = true;
    error.value = "";
    try {
      const result = await api("/admin/posts", { query: {
        page: page.value,
        pageSize: 20,
        ...options.applied()
      } });
      if (version !== requestVersion) return;
      items.value = result.items;
      total.value = result.total;
      const lastPage = Math.max(1, Math.ceil(result.total / 20));
      if (page.value > lastPage) await options.replacePage(lastPage);
    } catch {
      if (version === requestVersion) {
        items.value = [];
        error.value = t("admin-content.postList.loadFailed");
      }
    } finally {
      if (version === requestVersion) pending.value = false;
    }
  }
  function reset() {
    requestVersion++;
    items.value = [];
    total.value = 0;
    pending.value = false;
  }
  const cancel = () => requestVersion += 1;
  return {
    items,
    total,
    pending,
    error,
    filters,
    filterError,
    loadFilters,
    load,
    reset,
    cancel
  };
}
var LIST_PATH = "/admin/posts";
var EMPTY_FORM = {
  search: "",
  status: "",
  category: "",
  folder: "",
  tag: ""
};
function createListForm() {
  const fields = {
    search: ref(""),
    status: ref(""),
    category: ref(""),
    folder: ref(""),
    tag: ref("")
  };
  const keys = Object.keys(fields);
  return {
    fields,
    values: () => Object.fromEntries(keys.map((key) => [key, fields[key].value])),
    assign: (form) => keys.forEach((key) => fields[key].value = form[key])
  };
}
function createListNavigation(state, reload) {
  const { form, sort, order, page, pageQuery } = state;
  const route = useRoute(), router = useRouter();
  const isCurrent = (query) => router.resolve({
    path: LIST_PATH,
    query
  }).fullPath === route.fullPath;
  async function navigate(pageNumber) {
    const query = filterNavigationQuery(form.values(), sort.value, order.value, pageNumber);
    if (isCurrent(query)) await reload();
    else await router.push({
      path: LIST_PATH,
      query
    });
  }
  function pushPage(value) {
    if (value !== page.value) router.push({
      path: LIST_PATH,
      query: pageQuery(value)
    });
  }
  function applyOrdering(kind, value) {
    if (kind === "sort") sort.value = normalizeAdminPostSort(value);
    else order.value = normalizeAdminPostOrder(value);
    const query = {
      ...pageQuery(1),
      sort: sort.value,
      order: order.value
    };
    if (!isCurrent(query)) router.push({
      path: LIST_PATH,
      query
    });
  }
  function clearFilters() {
    form.assign(EMPTY_FORM);
    sort.value = "updatedAt";
    order.value = "desc";
    navigate(1);
  }
  const replacePage = (value) => router.replace({
    path: LIST_PATH,
    query: pageQuery(value)
  });
  return {
    navigate,
    pushPage,
    applyOrdering,
    clearFilters,
    replacePage
  };
}
function useAdminPostListQuery(hooks) {
  const route = useRoute();
  const form = createListForm();
  const sort = ref("updatedAt"), order = ref("desc"), page = ref(1);
  let applied = {}, filterKey = "";
  const pageQuery = (value) => appliedPageQuery(applied, value);
  function sync() {
    const parsed = parseAdminPostListQuery(route.query);
    if (parsed.criteriaKey !== filterKey) {
      form.assign(parsed.form);
      hooks.onCriteriaChange();
    } else hooks.onSameCriteria();
    sort.value = parsed.sort;
    order.value = parsed.order;
    page.value = parsed.page;
    filterKey = parsed.criteriaKey;
    applied = parsed.applied;
  }
  const navigation = createListNavigation({
    form,
    sort,
    order,
    page,
    pageQuery
  }, hooks.reload);
  const currentApplied = () => applied;
  return {
    ...form.fields,
    sort,
    order,
    page,
    sync,
    currentApplied,
    ...navigation
  };
}
var FilterChangedError = class extends Error {
};
function collectUnique(rows, items, reordered) {
  for (const row of items) {
    if (rows.has(row.id)) throw new FilterChangedError(reordered());
    rows.set(row.id, row);
  }
}
async function readAllFilteredPosts(options) {
  const { expectedTotal, pageSize, isCurrent, messages } = options;
  const rows = /* @__PURE__ */ new Map();
  const maxReads = Math.ceil(expectedTotal / pageSize);
  for (let page = 1; page <= maxReads && rows.size < expectedTotal; page++) {
    const result = await options.read(page);
    if (!isCurrent()) return null;
    if (result.total !== expectedTotal || result.items.length !== Math.min(pageSize, expectedTotal - rows.size)) throw new FilterChangedError(messages.changed());
    collectUnique(rows, result.items, messages.reordered);
  }
  if (!isCurrent()) return null;
  if (rows.size !== expectedTotal) throw new FilterChangedError(messages.changed());
  return [...rows.values()];
}
function useAdminPostSelectAll(options) {
  const { api } = options;
  const { t } = useI18n();
  const selectingAll = ref(false), selectionError = ref("");
  let version = 0;
  const invalidate = () => version += 1;
  function cancel() {
    version++;
    selectingAll.value = false;
  }
  async function selectAll(query, expectedTotal) {
    const current = ++version;
    selectingAll.value = true;
    selectionError.value = "";
    try {
      const rows = await readAllFilteredPosts({
        read: (page) => api("/admin/posts", { query: {
          ...query,
          page,
          pageSize: 100
        } }),
        expectedTotal,
        pageSize: 100,
        isCurrent: () => current === version,
        messages: {
          changed: () => t("admin-content.postList.filterChanged"),
          reordered: () => t("admin-content.postList.filterReordered")
        }
      });
      if (rows) options.replaceSelection(rows);
    } catch (cause) {
      if (current === version) selectionError.value = cause instanceof FilterChangedError ? cause.message : t("admin-content.postList.selectAllFailed");
    } finally {
      if (current === version) selectingAll.value = false;
    }
  }
  return {
    selectingAll,
    selectionError,
    invalidate,
    cancel,
    selectAll
  };
}
function useAdminPostListSelection(options) {
  const { isDisabled } = options;
  const { t } = useI18n();
  const selection = useAdminBatchSelection(options.items, {
    preserveAcrossPages: true,
    limit: 500
  });
  const selectAll = useAdminPostSelectAll({
    api: options.api,
    replaceSelection: selection.replaceSelection
  });
  const { selectionError } = selectAll;
  function clearSelection() {
    selectAll.cancel();
    selectionError.value = "";
    selection.clear();
  }
  function togglePost(id, event) {
    if (isDisabled()) return;
    const input = event.target;
    selectionError.value = selection.toggle(id, input.checked) ? "" : t("admin-content.postList.selectionLimit", { limit: 500 });
    input.checked = selection.isSelected(id);
  }
  function togglePage(event) {
    if (isDisabled()) return;
    const input = event.target;
    selectionError.value = selection.toggleAll(input.checked) ? "" : t("admin-content.postList.pageSelectionLimit", { limit: 500 });
    input.checked = selection.allSelected.value;
    input.indeterminate = selection.partiallySelected.value;
  }
  async function selectAllFiltered(query, total) {
    if (isDisabled() || !total || total > 500) return;
    await selectAll.selectAll(query, total);
  }
  function removeSucceeded(result) {
    const revisions = new Map(result.preview.items.map(({ id, revision }) => [id, revision]));
    const succeeded = new Set(result.results.filter((item) => item.success).map((item) => item.id));
    selection.remove(selection.selectedItems.value.filter((item) => succeeded.has(item.id) && revisions.get(item.id) === item.revision).map((item) => item.id));
  }
  return {
    ...selectAll,
    selection,
    clearSelection,
    togglePost,
    togglePage,
    selectAllFiltered,
    removeSucceeded
  };
}
function useAdminPostStatusChange(options) {
  const { api, error } = options;
  const { t } = useI18n();
  const { success } = useToast();
  const working = ref(false);
  async function changeStatus(post, restoreArchived) {
    if (options.isDisabled()) return;
    const question = restoreArchived ? t("admin-content.postList.restoreConfirm", { title: post.title }) : t("admin-content.postList.archiveConfirm", { title: post.title });
    if (!(void 0).confirm(question)) return;
    working.value = true;
    error.value = "";
    try {
      await api(`/admin/posts/${post.id}${restoreArchived ? "/restore" : ""}`, {
        method: restoreArchived ? "POST" : "DELETE",
        query: { revision: post.revision }
      });
      clearNuxtData((key) => key.startsWith("article-") || key.startsWith("post-"));
      success(restoreArchived ? t("admin-content.postList.restored") : t("admin-content.postList.archived"));
      await options.onChanged(post);
    } catch {
      error.value = restoreArchived ? t("admin-content.postList.restoreFailed") : t("admin-content.postList.archiveFailed");
    } finally {
      working.value = false;
    }
  }
  const archive = (post) => void changeStatus(post, false);
  const restorePost = (post) => void changeStatus(post, true);
  return {
    working,
    archive,
    restorePost
  };
}
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-content.postList.title"),
      robots: "noindex, nofollow"
    });
    const { isLoggedIn, currentUser, restore } = useCurrentUser();
    const contentContext = useState("page-content-context", () => "");
    const api = useAdminApi();
    const route = useRoute();
    const ready = ref(false);
    const query = useAdminPostListQuery({
      onCriteriaChange: () => picker.clearSelection(),
      onSameCriteria: () => picker.cancel(),
      reload: () => list.load()
    });
    const { search, status, category, folder, tag, sort, order, page, applyOrdering, clearFilters } = query;
    const list = useAdminPostListData({
      api,
      page,
      applied: query.currentApplied,
      replacePage: query.replacePage
    });
    const { items, total, pending, error, load} = list;
    computed(() => pending.value && !items.value.length);
    const picker = useAdminPostListSelection({
      items,
      api,
      isDisabled: () => selectionDisabled.value
    });
    const { selection, selectingAll, selectionError, clearSelection, togglePost, togglePage } = picker;
    const { count: selectedCount, allSelected, partiallySelected } = selection;
    const { working} = useAdminPostStatusChange({
      api,
      error,
      isDisabled: () => navigationDisabled.value,
      onChanged: async (post) => {
        selection.remove([post.id]);
        await load();
      }
    });
    ref("archive");
    const batch = usePostBatch(async (result) => {
      picker.removeSucceeded(result);
      await load();
    });
    computed(() => Math.max(1, Math.ceil(total.value / 20)));
    const navigationDisabled = computed(() => pending.value || working.value || batch.pending.value || selectingAll.value);
    const selectionDisabled = computed(() => navigationDisabled.value || !!error.value);
    watch([() => currentUser.value?.id, contentContext], () => {
      clearSelection();
      list.reset();
      if (ready.value && currentUser.value) load();
    }, { flush: "sync" });
    watch(() => route.query, () => {
      query.sync();
      if (ready.value) load();
    }, { immediate: true });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminPageHeader = PageHeader_default;
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      const _component_ClientOnly = ClientOnly;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "admin-posts" }, _attrs))} data-v-caeb26e6>`);
      _push(ssrRenderComponent(_component_AdminPageHeader, { title: _ctx.$t("admin-content.postList.title") }, {
        actions: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_NuxtLink, {
            class: "admin-btn admin-btn--primary",
            to: "/admin/posts/new"
          }, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(ssrRenderComponent(_component_Icon, {
                  name: "lucide:plus",
                  "aria-hidden": "true"
                }, null, _parent3, _scopeId2));
                _push3(`${ssrInterpolate(_ctx.$t("admin-content.postList.newPost"))}`);
              } else return [createVNode(_component_Icon, {
                name: "lucide:plus",
                "aria-hidden": "true"
              }), createTextVNode(toDisplayString(_ctx.$t("admin-content.postList.newPost")), 1)];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_NuxtLink, {
            class: "admin-btn admin-btn--primary",
            to: "/admin/posts/new"
          }, {
            default: withCtx(() => [createVNode(_component_Icon, {
              name: "lucide:plus",
              "aria-hidden": "true"
            }), createTextVNode(toDisplayString(_ctx.$t("admin-content.postList.newPost")), 1)]),
            _: 1
          })];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/posts/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var posts_default = /* @__PURE__ */ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-caeb26e6"]]);

export { posts_default as default };
//# sourceMappingURL=posts-Dq_r0fEB.mjs.map
