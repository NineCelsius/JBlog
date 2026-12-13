import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, x as components_default, C as ClientOnly, i as useAdminApi, b as useCurrentUser, k as useRoute, c as useRouter, f as useState, o as onBeforeRouteLeave, V as onBeforeRouteUpdate, j as useToast } from '../virtual/entry.mjs';
import { P as PageHeader_default } from './PageHeader-DWpjTgST.mjs';
import { a as apiErrorMessage } from './apiError-ow5lDKtu.mjs';
import { defineComponent, ref, watch, nextTick, mergeProps, withCtx, unref, createVNode, createTextVNode, toDisplayString, computed, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrIncludeBooleanAttr, ssrInterpolate } from 'vue/server-renderer';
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

function useAdminFlashes() {
  const api = useAdminApi();
  const auth = useCurrentUser();
  const { success } = useToast();
  const { t } = useI18n();
  const route = useRoute();
  const router = useRouter();
  const read = (key) => typeof route.query[key] === "string" ? route.query[key] : "";
  const initialStatus = route.query.status;
  const status = ref(typeof initialStatus === "string" && [
    "draft",
    "published",
    "archived"
  ].includes(initialStatus) ? initialStatus : "all");
  const search = ref(read("search"));
  const readPage = () => /^\d+$/.test(read("page")) ? Math.max(1, Math.min(Number(read("page")), 1e4)) : 1;
  const page = ref(readPage());
  const items = ref([]);
  const total = ref(0);
  const pending = ref(false);
  const working = ref(false);
  const mounted = ref(false);
  const editorReady = computed(() => mounted.value && auth.isLoggedIn.value && !auth.restoringPending.value);
  const error = ref("");
  const editorOpen = ref(false);
  const editing = ref(null);
  const dirty = ref(false);
  const editorKey = ref(0);
  const editorError = ref("");
  const commentNote = ref(null);
  const commentTargetId = ref("");
  const commentTargetMessage = computed(() => commentTargetId.value && commentNote.value && !commentNote.value.comments.some((item) => item.id === commentTargetId.value) ? t("admin-content.flashes.commentMissing") : "");
  const contentContext = useState("page-content-context", () => "");
  let commentsVersion = 0;
  let version = 0;
  function canDiscard() {
    return !dirty.value || (void 0).confirm(t("admin-content.flashes.discardConfirm"));
  }
  async function load() {
    const current = ++version;
    pending.value = true;
    error.value = "";
    try {
      const result = await api("/admin/flashes", { query: {
        page: page.value,
        pageSize: 20,
        status: status.value,
        search: search.value.trim() || void 0
      } });
      if (current !== version) return;
      items.value = result.items;
      total.value = result.total;
      const last = Math.max(1, Math.ceil(total.value / 20));
      if (page.value > last) {
        page.value = last;
        await router.replace({
          path: "/admin/flashes",
          query: {
            ...route.query,
            page: last > 1 ? String(last) : void 0
          }
        });
      }
    } catch (cause) {
      if (current === version) {
        items.value = [];
        error.value = apiErrorMessage(cause, "admin-content.flashes.loadFailed");
      }
    } finally {
      if (current === version) pending.value = false;
    }
  }
  async function syncQuery() {
    const query = {
      ...status.value !== "all" ? { status: status.value } : {},
      ...search.value.trim() ? { search: search.value.trim() } : {},
      ...page.value > 1 ? { page: String(page.value) } : {}
    };
    if (JSON.stringify(query) === JSON.stringify(route.query)) await load();
    else await router.replace({
      path: "/admin/flashes",
      query
    });
  }
  function resetPage() {
    page.value = 1;
    syncQuery();
  }
  function changePage(value) {
    page.value = value;
    syncQuery();
  }
  async function openEditor(note) {
    if (!editorReady.value || working.value || !canDiscard()) return;
    working.value = true;
    error.value = "";
    try {
      const fresh = note ? await api(`/admin/flashes/${encodeURIComponent(note.id)}`) : null;
      editing.value = fresh;
      editorError.value = "";
      editorKey.value += 1;
      dirty.value = false;
      editorOpen.value = true;
    } catch (cause) {
      error.value = apiErrorMessage(cause, "admin-content.flashes.readFailed");
    } finally {
      working.value = false;
    }
  }
  function closeEditor() {
    if (working.value || !canDiscard()) return;
    editorOpen.value = false;
    editing.value = null;
    dirty.value = false;
  }
  async function save(input) {
    if (working.value) return;
    working.value = true;
    editorError.value = "";
    try {
      const id = editing.value?.id;
      await api(`/admin/flashes${id ? `/${id}` : ""}`, {
        method: id ? "PATCH" : "POST",
        body: {
          content: input.content,
          tags: input.tags,
          images: input.images ?? [],
          type: input.type ?? "memo",
          isDraft: !!input.isDraft,
          isArchived: false,
          isPinned: editing.value?.isPinned ?? false
        }
      });
      dirty.value = false;
      editorOpen.value = false;
      editing.value = null;
      success(input.isDraft ? t("admin-content.flashes.draftSaved") : t("admin-content.flashes.published"));
      await load();
    } catch (cause) {
      editorError.value = apiErrorMessage(cause, "admin-content.flashes.saveFailed");
    } finally {
      working.value = false;
    }
  }
  async function update(note, action) {
    if (working.value || pending.value) return;
    if (dirty.value) {
      error.value = t("admin-content.flashes.finishEditingFirst");
      return;
    }
    const done = action === "pin" ? note.isPinned ? "unpin" : "pin" : action;
    if (action !== "pin" && !(void 0).confirm(t(`admin-content.flashes.confirm.${action}`))) return;
    working.value = true;
    error.value = "";
    const body = action === "pin" ? { isPinned: !note.isPinned } : action === "archive" ? { isArchived: true } : action === "restore" ? {
      isArchived: false,
      isDraft: true
    } : { isDraft: action === "withdraw" };
    try {
      await api(`/admin/flashes/${note.id}`, {
        method: "PATCH",
        body
      });
      if (editing.value?.id === note.id) {
        editorOpen.value = false;
        editing.value = null;
      }
      success(t(`admin-content.flashes.done.${done}`));
      await load();
    } catch (cause) {
      error.value = apiErrorMessage(cause, "admin-content.flashes.operationFailed");
    } finally {
      working.value = false;
    }
  }
  async function showComments(note, targetId = "") {
    if (working.value) return;
    const current = ++commentsVersion, actor = auth.currentUser.value?.id, context = contentContext.value, path = route.fullPath;
    const owns = () => mounted.value && current === commentsVersion && actor === auth.currentUser.value?.id && context === contentContext.value && path === route.fullPath;
    working.value = true;
    error.value = "";
    commentNote.value = null;
    commentTargetId.value = targetId;
    try {
      const result = await api(`/admin/flashes/${encodeURIComponent(note.id)}`);
      if (owns()) commentNote.value = result;
    } catch (cause) {
      if (owns()) error.value = apiErrorMessage(cause, "admin-content.flashes.commentsLoadFailed");
    } finally {
      working.value = false;
    }
  }
  async function removeComment(id) {
    const note = commentNote.value;
    if (!note || working.value || !(void 0).confirm(t("admin-content.flashes.removeCommentConfirm"))) return;
    working.value = true;
    error.value = "";
    try {
      await api(`/admin/flashes/${note.id}/comments/${id}`, { method: "DELETE" });
      commentNote.value = await api(`/admin/flashes/${note.id}`);
      success(t("admin-content.flashes.commentRemoved"));
      await load();
    } catch (cause) {
      error.value = apiErrorMessage(cause, "admin-content.flashes.commentRemoveFailed");
    } finally {
      working.value = false;
    }
  }
  onBeforeRouteLeave(() => !working.value && canDiscard());
  onBeforeRouteUpdate((to, from) => !working.value && (to.query.edit === from.query.edit && to.query.create === from.query.create || canDiscard()));
  async function openLinkedEditor() {
    if (read("comments")) await showComments({ id: read("comments") }, read("commentId"));
    else if (read("edit")) await openEditor({ id: read("edit") });
    else if (read("create") === "true") await openEditor();
  }
  watch(() => route.fullPath, async (next, previous) => {
    if (!mounted.value || route.path !== "/admin/flashes" || next === previous) return;
    status.value = [
      "draft",
      "published",
      "archived"
    ].includes(read("status")) ? read("status") : "all";
    search.value = read("search");
    page.value = readPage();
    await load();
    await openLinkedEditor();
  });
  return {
    status,
    search,
    page,
    items,
    total,
    pending,
    working,
    editorReady,
    error,
    editorOpen,
    editing,
    dirty,
    editorKey,
    editorError,
    commentNote,
    commentTargetId,
    commentTargetMessage,
    retryRead: () => read("comments") ? showComments({ id: read("comments") }, read("commentId")) : load(),
    load,
    resetPage,
    changePage,
    openEditor,
    closeEditor,
    save,
    update,
    showComments,
    removeComment
  };
}
var flashes_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "flashes",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-content.flashes.title"),
      robots: "noindex, nofollow"
    });
    const { working, editorReady, editorOpen, editorKey, commentNote, commentTargetId, openEditor} = useAdminFlashes();
    const editorPanel = ref(null);
    const commentsPanel = ref(null);
    watch([editorOpen, editorKey], async () => {
      await nextTick();
      editorPanel.value?.focus();
    });
    watch(commentNote, async () => {
      await nextTick();
      const target = Array.from(commentsPanel.value?.querySelectorAll("[data-comment-id]") ?? []).find((item) => item.dataset.commentId === commentTargetId.value) ?? commentsPanel.value;
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({
        block: "center",
        behavior: "instant"
      });
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminPageHeader = PageHeader_default;
      const _component_Icon = components_default;
      const _component_ClientOnly = ClientOnly;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "admin-flashes" }, _attrs))} data-v-540f4967>`);
      _push(ssrRenderComponent(_component_AdminPageHeader, {
        title: _ctx.$t("admin-content.flashes.title"),
        intro: _ctx.$t("admin-content.flashes.intro")
      }, {
        actions: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="admin-btn--primary"${ssrIncludeBooleanAttr(unref(working) || !unref(editorReady)) ? " disabled" : ""} data-v-540f4967${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, { name: "lucide:plus" }, null, _parent2, _scopeId));
            _push2(`${ssrInterpolate(_ctx.$t("admin-content.flashes.create"))}</button>`);
          } else return [createVNode("button", {
            type: "button",
            class: "admin-btn--primary",
            disabled: unref(working) || !unref(editorReady),
            onClick: ($event) => unref(openEditor)()
          }, [createVNode(_component_Icon, { name: "lucide:plus" }), createTextVNode(toDisplayString(_ctx.$t("admin-content.flashes.create")), 1)], 8, ["disabled", "onClick"])];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup = flashes_vue_vue_type_script_setup_true_lang_default.setup;
flashes_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/flashes.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var flashes_default = /* @__PURE__ */ _plugin_vue_export_helper_default(flashes_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-540f4967"]]);

export { flashes_default as default };
//# sourceMappingURL=flashes-DJzKZ1yl.mjs.map
