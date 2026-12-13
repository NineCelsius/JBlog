import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, N as NuxtLink, C as ClientOnly, k as useRoute, c as useRouter, d as useNuxtApp, b as useCurrentUser, l as useMomentRepository, f as useState, o as onBeforeRouteLeave, g as randomUuid, a1 as invalidateMomentComments, r as refreshNuxtData, j as useToast } from '../virtual/entry.mjs';
import { P as PageHeader_default } from './PageHeader-DWpjTgST.mjs';
import { u as useMomentStore } from './useMomentStore-C_TfjYWf.mjs';
import { defineComponent, ref, watch, nextTick, mergeProps, withCtx, createTextVNode, toDisplayString, createVNode, computed, onScopeDispose, useSSRContext } from 'vue';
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

function useAdminMomentComments(ctx) {
  const route = useRoute(), app = useNuxtApp(), auth = useCurrentUser(), repo = useMomentRepository(), store = useMomentStore(), toast = useToast();
  const { t } = useI18n();
  const commentNote = ref(null), commentItems = ref([]);
  const commentTotal = ref(0), commentPage = ref(1), commentsPending = ref(false), commentsError = ref("");
  const commentTargetId = ref(""), commentsLinkError = ref(""), commentsLinkPending = ref(false), commentsFocusVersion = ref(0);
  const replyPending = ref(false), replyDraft = ref(""), replyRequest = ref(""), replyBody = ref("");
  const replyTarget = ref(null);
  let commentsVersion = 0, commentsLinkVersion = 0;
  function invalidateComments(id, count) {
    invalidateMomentComments(app, id);
    store.patch(id, {
      comments: [],
      commentCount: count
    });
    app.runWithContext(() => refreshNuxtData());
  }
  async function openComments(note, targetPage = 1) {
    if (commentNote.value?.id !== note.id) {
      if (replyDraft.value.trim() && !(void 0).confirm(t("admin-content.moments.discardReplyConfirm"))) return;
      commentItems.value = [];
      replyDraft.value = "";
      replyRequest.value = "";
      replyBody.value = "";
      replyTarget.value = null;
    }
    const current = ++commentsVersion;
    const requestedPath = route.fullPath, requestedContext = ctx.contentContext.value;
    commentNote.value = note;
    commentTargetId.value = "";
    commentsLinkError.value = "";
    commentsPending.value = true;
    commentsError.value = "";
    const actor = auth.currentUser.value?.id;
    try {
      const data = await repo.adminComments(note.id, targetPage);
      if (current !== commentsVersion || auth.currentUser.value?.id !== actor || route.fullPath !== requestedPath || ctx.contentContext.value !== requestedContext) return;
      const last = Math.max(1, Math.ceil(data.total / 15));
      if (targetPage > last) {
        await openComments(note, last);
        return;
      }
      commentItems.value = data.items;
      commentTotal.value = data.total;
      commentPage.value = data.page;
    } catch (cause) {
      if (current === commentsVersion && route.fullPath === requestedPath && ctx.contentContext.value !== requestedContext && auth.currentUser.value?.id === actor) commentsError.value = cause instanceof Error ? cause.message : t("admin-content.moments.commentsLoadFailed");
    } finally {
      if (current === commentsVersion) commentsPending.value = false;
    }
  }
  function closeComments() {
    if (commentNote.value && ctx.busyIds.value.includes(commentNote.value.id)) return false;
    if (replyDraft.value.trim() && !(void 0).confirm(t("admin-content.moments.discardReplyConfirm"))) return false;
    commentsVersion++;
    commentNote.value = null;
    replyDraft.value = "";
    replyTarget.value = null;
    commentsPending.value = false;
    return true;
  }
  async function openLinkedComments() {
    if (route.path !== "/admin/moments") return;
    const sourceId = ctx.read("comments"), targetId = ctx.read("commentId");
    const current = ++commentsLinkVersion, actor = auth.currentUser.value?.id, context = ctx.contentContext.value, path = route.fullPath;
    const owns = () => current === commentsLinkVersion && actor === auth.currentUser.value?.id && context === ctx.contentContext.value && path === route.fullPath;
    commentsLinkError.value = "";
    commentTargetId.value = "";
    if (!sourceId) {
      commentsLinkPending.value = false;
      return;
    }
    commentsLinkPending.value = true;
    try {
      const note = await repo.adminDetail(sourceId);
      if (!owns()) return;
      const location = targetId ? await repo.adminCommentLocation(sourceId, targetId) : { page: 1 };
      if (!owns()) return;
      await openComments(note, location.page);
      if (!owns()) return;
      if (commentNote.value?.id !== sourceId) {
        commentsLinkError.value = t("admin-content.moments.replyKept");
        return;
      }
      commentTargetId.value = targetId;
      if (targetId && !commentsError.value && !commentItems.value.some((item) => item.id === targetId)) commentsLinkError.value = t("admin-content.moments.commentMoved");
      commentsFocusVersion.value++;
    } catch (cause) {
      if (owns()) commentsLinkError.value = cause instanceof Error ? cause.message : t("admin-content.moments.commentLocateFailed");
    } finally {
      if (current === commentsLinkVersion) commentsLinkPending.value = false;
    }
  }
  async function moderate(comment, next) {
    const actor = auth.currentUser.value?.id;
    const note = commentNote.value;
    if (!note) return;
    await ctx.perform(note, async () => {
      const result = await repo.moderate(note.id, comment.id, next, comment.moderationStatus ?? "published");
      invalidateComments(note.id, result.commentCount);
      if (actor === auth.currentUser.value?.id) {
        await openComments(note, commentPage.value);
        await ctx.load();
      }
    });
  }
  async function removeComment(comment) {
    const actor = auth.currentUser.value?.id;
    const note = commentNote.value;
    if (!note || ctx.busyIds.value.includes(note.id) || !(void 0).confirm(t("admin-content.moments.removeCommentConfirm"))) return;
    await ctx.perform(note, async () => {
      const result = await repo.removeComment(note.id, comment.id);
      invalidateComments(note.id, result.commentCount);
      if (actor === auth.currentUser.value?.id) {
        await openComments(note, 1);
        await ctx.load();
      }
    });
  }
  function startReply(comment) {
    replyTarget.value = {
      id: comment.id,
      author: comment.author
    };
  }
  function cancelReply() {
    replyTarget.value = null;
  }
  async function reply() {
    const actor = auth.currentUser.value?.id;
    const note = commentNote.value, content = replyDraft.value.trim(), replyToId = replyTarget.value?.id;
    if (!note || !content) return;
    const body = JSON.stringify([content, replyToId ?? null]);
    if (replyBody.value !== body) {
      replyBody.value = body;
      replyRequest.value = randomUuid();
    }
    await ctx.perform(note, async () => {
      replyPending.value = true;
      try {
        const result = await repo.comment(note.id, {
          requestId: replyRequest.value,
          content,
          ...replyToId ? { replyToId } : {}
        }, true);
        invalidateComments(note.id, result.commentCount);
        if (actor === auth.currentUser.value?.id) {
          if (replyDraft.value.trim() === content) replyDraft.value = "";
          replyRequest.value = "";
          replyBody.value = "";
          replyTarget.value = null;
          await openComments(note, Math.max(1, Math.ceil((commentTotal.value + 1) / 15)));
          await ctx.load();
          toast.success(t("admin-content.moments.replySent"));
        }
      } finally {
        replyPending.value = false;
      }
    });
  }
  function resetActor() {
    commentNote.value = null;
    commentItems.value = [];
    replyDraft.value = "";
    replyBody.value = "";
    replyRequest.value = "";
    replyTarget.value = null;
    commentsVersion++;
    commentsLinkVersion++;
    commentsLinkPending.value = false;
    commentTargetId.value = "";
    commentsPending.value = false;
  }
  function cancelPending() {
    commentsVersion++;
    commentsLinkVersion++;
  }
  return {
    commentNote,
    commentItems,
    commentTotal,
    commentPage,
    commentsPending,
    commentsError,
    commentTargetId,
    commentsLinkError,
    commentsLinkPending,
    commentsFocusVersion,
    replyPending,
    replyDraft,
    replyTarget,
    startReply,
    cancelReply,
    openComments,
    closeComments,
    openLinkedComments,
    moderate,
    removeComment,
    reply,
    resetActor,
    cancelPending
  };
}
function useAdminMoments() {
  const route = useRoute(), router = useRouter(), app = useNuxtApp();
  const auth = useCurrentUser(), repo = useMomentRepository(), store = useMomentStore(), toast = useToast();
  const { t } = useI18n();
  const read = (key) => {
    const value = route.query[key];
    return String(Array.isArray(value) ? value[0] ?? "" : value ?? "");
  };
  const search = ref(read("q")), status = ref(read("status") || "all"), topic = ref(read("topic")), date = ref(read("date"));
  const page = computed(() => Math.max(1, Math.min(1e4, Number(read("page")) || 1)));
  const items = ref([]), total = ref(0), pending = ref(false), error = ref("");
  const busyIds = ref([]);
  const contentContext = useState("page-content-context", () => "");
  let alive = true, version = 0;
  let lastActor = auth.currentUser.value?.id;
  async function load() {
    const current = ++version;
    pending.value = true;
    error.value = "";
    try {
      if (!await auth.restore()) throw new Error(t("admin-content.moments.loginFirst"));
      const actor = auth.currentUser.value?.id;
      const data = await repo.adminList({
        page: page.value,
        pageSize: 15,
        q: read("q") || void 0,
        status: read("status") || "all",
        topic: read("topic") || void 0,
        date: read("date") || void 0
      });
      if (!alive || current !== version || auth.currentUser.value?.id !== actor) return;
      items.value = data.items;
      total.value = data.total;
      const last = Math.max(1, Math.ceil(data.total / 15));
      if (page.value > last) await setPage(last);
    } catch (cause) {
      if (alive && current === version) error.value = cause instanceof Error ? cause.message : t("admin-content.moments.loadFailed");
    } finally {
      if (alive && current === version) pending.value = false;
    }
  }
  async function applyFilters() {
    const query = Object.fromEntries(Object.entries({
      q: search.value.trim(),
      status: status.value,
      topic: topic.value.trim(),
      date: date.value
    }).filter(([, value]) => value && value !== "all"));
    if (JSON.stringify(query) === JSON.stringify(route.query)) await load();
    else await router.replace({
      path: "/admin/moments",
      query
    });
  }
  function setPage(value) {
    return router.replace({
      path: "/admin/moments",
      query: {
        ...route.query,
        page: value > 1 ? String(value) : void 0
      }
    });
  }
  async function perform(note, operation) {
    if (busyIds.value.includes(note.id) || !auth.isLoggedIn.value) return;
    busyIds.value.push(note.id);
    const actor = auth.currentUser.value?.id;
    try {
      await operation();
    } catch (cause) {
      if (alive && actor === auth.currentUser.value?.id) toast.error(cause instanceof Error ? cause.message : t("admin-content.moments.operationFailed"));
    } finally {
      busyIds.value = busyIds.value.filter((id) => id !== note.id);
    }
  }
  const comments = useAdminMomentComments({
    busyIds,
    contentContext,
    load,
    perform,
    read
  });
  async function update(note, patch) {
    const actor = auth.currentUser.value?.id;
    await perform(note, async () => {
      const result = await repo.update(note.id, patch, note.revision);
      if (result.status !== "published") store.forget(note.id);
      else store.invalidate();
      app.runWithContext(() => refreshNuxtData([
        "moment-overview",
        "moment-feed",
        `moment-detail:${note.id}`
      ]));
      if (alive && actor === auth.currentUser.value?.id) {
        if (comments.commentNote.value?.id === note.id) comments.commentNote.value = result;
        toast.success(t("admin-content.moments.statusUpdated"));
        await load();
      }
    });
  }
  async function remove(note) {
    const actor = auth.currentUser.value?.id;
    if (busyIds.value.includes(note.id) || !(void 0).confirm(t("admin-content.moments.removeConfirm"))) return;
    await perform(note, async () => {
      await repo.remove(note.id, note.revision);
      store.forget(note.id);
      invalidateMomentComments(app, note.id);
      app.runWithContext(() => refreshNuxtData([
        "moment-overview",
        "moment-feed",
        `moment-detail:${note.id}`
      ]));
      if (alive && actor === auth.currentUser.value?.id) {
        if (comments.commentNote.value?.id === note.id) comments.commentNote.value = null;
        toast.success(t("admin-content.moments.removed"));
        await load();
      }
    });
  }
  watch(() => route.fullPath, async () => {
    if (route.path !== "/admin/moments") return;
    search.value = read("q");
    status.value = read("status") || "all";
    topic.value = read("topic");
    date.value = read("date");
    await load();
    await comments.openLinkedComments();
  });
  watch(auth.isLoggedIn, (loggedIn) => {
    if (loggedIn) {
      load();
      if (comments.commentNote.value) comments.openComments(comments.commentNote.value, comments.commentPage.value);
    }
  });
  watch(() => auth.currentUser.value?.id, (next) => {
    if (next && lastActor && next !== lastActor) {
      items.value = [];
      comments.resetActor();
      version++;
      load();
    }
    if (next) lastActor = next;
  });
  onBeforeRouteLeave(() => !comments.replyDraft.value.trim() || (void 0).confirm(t("admin-content.moments.leaveConfirm")));
  onScopeDispose(() => {
    alive = false;
    version++;
    comments.cancelPending();
  });
  return {
    restoringPending: auth.restoringPending,
    isLoggedIn: auth.isLoggedIn,
    items,
    total,
    pending,
    error,
    search,
    status,
    topic,
    date,
    page,
    busyIds,
    load,
    applyFilters,
    setPage,
    update,
    remove,
    commentNote: comments.commentNote,
    commentItems: comments.commentItems,
    commentTotal: comments.commentTotal,
    commentPage: comments.commentPage,
    commentsPending: comments.commentsPending,
    commentsError: comments.commentsError,
    commentTargetId: comments.commentTargetId,
    commentsLinkError: comments.commentsLinkError,
    commentsLinkPending: comments.commentsLinkPending,
    commentsFocusVersion: comments.commentsFocusVersion,
    openLinkedComments: comments.openLinkedComments,
    openComments: comments.openComments,
    closeComments: comments.closeComments,
    moderate: comments.moderate,
    removeComment: comments.removeComment,
    replyDraft: comments.replyDraft,
    replyPending: comments.replyPending,
    replyTarget: comments.replyTarget,
    startReply: comments.startReply,
    cancelReply: comments.cancelReply,
    reply: comments.reply
  };
}
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-content.moments.title"),
      robots: "noindex, nofollow"
    });
    const { commentTargetId, commentsFocusVersion} = useAdminMoments();
    const commentsPanel = ref(null);
    watch(commentsFocusVersion, async () => {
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
      const _component_NuxtLink = NuxtLink;
      const _component_ClientOnly = ClientOnly;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "admin-moments" }, _attrs))} data-v-6995a352>`);
      _push(ssrRenderComponent(_component_AdminPageHeader, {
        title: _ctx.$t("admin-content.moments.title"),
        intro: _ctx.$t("admin-content.moments.intro")
      }, {
        actions: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_NuxtLink, {
            class: "admin-btn admin-btn--primary",
            to: "/admin/moments/new"
          }, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) _push3(`${ssrInterpolate(_ctx.$t("admin-content.moments.create"))}`);
              else return [createTextVNode(toDisplayString(_ctx.$t("admin-content.moments.create")), 1)];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_NuxtLink, {
            class: "admin-btn admin-btn--primary",
            to: "/admin/moments/new"
          }, {
            default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("admin-content.moments.create")), 1)]),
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/moments/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var moments_default = /* @__PURE__ */ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-6995a352"]]);

export { moments_default as default };
//# sourceMappingURL=moments-CX4ebS3i.mjs.map
