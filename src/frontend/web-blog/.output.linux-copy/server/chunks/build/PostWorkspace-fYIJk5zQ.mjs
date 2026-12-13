import { _ as _plugin_vue_export_helper_default, N as NuxtLink, C as ClientOnly, i as useAdminApi, u as useI18n, b as useCurrentUser, f as useState, k as useRoute, j as useToast, o as onBeforeRouteLeave, p as clearNuxtData, s as ssrRenderList$1, q as navigateTo } from '../virtual/entry.mjs';
import { a as apiErrorMessage } from './apiError-ow5lDKtu.mjs';
import { c as copyContentRelations, a as contentRelationSummary } from './editor-SnOybEGj.mjs';
import { defineComponent, mergeProps, unref, withCtx, createTextVNode, toDisplayString, ref, computed, watch, onScopeDispose, toRaw, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderAttr } from 'vue/server-renderer';

function postDifference(before, after) {
  const original = before.split("\n");
  const revised = after.split("\n");
  let start = 0;
  while (start < original.length && start < revised.length && original[start] === revised[start]) start += 1;
  let end = 0;
  while (end < original.length - start && end < revised.length - start && original[original.length - end - 1] === revised[revised.length - end - 1]) end += 1;
  return {
    prefix: original.slice(0, start),
    removed: original.slice(start, original.length - end),
    added: revised.slice(start, revised.length - end),
    suffix: end ? original.slice(-end) : []
  };
}
var PostConflict_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PostConflict",
  __ssrInlineRender: true,
  props: {
    local: {},
    server: {},
    title: {},
    description: {},
    localLabel: {},
    serverLabel: {},
    useServerLabel: {},
    keepLocalLabel: {}
  },
  emits: ["useServer", "keepLocal"],
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const titleText = computed(() => props.title ?? t("admin-content.postConflict.defaultTitle"));
    const descriptionText = computed(() => props.description ?? t("admin-content.postConflict.defaultDescription"));
    const localLabelText = computed(() => props.localLabel ?? t("admin-content.postConflict.defaultLocal"));
    const serverLabelText = computed(() => props.serverLabel ?? t("admin-content.postConflict.defaultServer"));
    const useServerLabelText = computed(() => props.useServerLabel ?? t("admin-content.postConflict.defaultUseServer"));
    const keepLocalLabelText = computed(() => props.keepLocalLabel ?? t("admin-content.postConflict.defaultKeepLocal"));
    const difference = computed(() => postDifference(props.server.contentRaw, props.local.contentRaw));
    const versions = computed(() => [{
      label: localLabelText.value,
      draft: props.local
    }, {
      label: serverLabelText.value,
      draft: props.server
    }]);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "post-conflict",
        "aria-label": _ctx.$t("admin-content.postConflict.region")
      }, _attrs))} data-v-af369b46><h2 data-v-af369b46>${ssrInterpolate(unref(titleText))}</h2><p data-v-af369b46>${ssrInterpolate(unref(descriptionText))}</p><div class="post-conflict__columns" data-v-af369b46><!--[-->`);
      ssrRenderList$1(unref(versions), (item) => {
        _push(`<section data-v-af369b46><h3 data-v-af369b46>${ssrInterpolate(_ctx.$t("admin-content.postConflict.versionHeading", {
          label: item.label,
          revision: item.draft.revision ?? _ctx.$t("admin-content.postConflict.unknown")
        }))}</h3><p data-v-af369b46>${ssrInterpolate(_ctx.$t("admin-content.postConflict.fieldTitle", { value: item.draft.title }))}</p><p data-v-af369b46>${ssrInterpolate(_ctx.$t("admin-content.postConflict.fieldSummary", { value: item.draft.summary }))}</p><p data-v-af369b46>${ssrInterpolate(_ctx.$t("admin-content.postConflict.fieldRelations", { value: unref(contentRelationSummary)(item.draft.relatedContent, _ctx.$t) }))}</p><p data-v-af369b46>${ssrInterpolate(_ctx.$t("admin-content.postConflict.fieldTaxonomy", {
          folder: item.draft.folder,
          tags: item.draft.tags.join(_ctx.$t("admin-content.postConflict.tagSeparator"))
        }))}</p><p data-v-af369b46>${ssrInterpolate(_ctx.$t("admin-content.postConflict.fieldCover", { value: item.draft.cover || _ctx.$t("admin-content.postConflict.none") }))}</p><p data-v-af369b46>${ssrInterpolate(_ctx.$t("admin-content.postConflict.fieldAddress", {
          slug: item.draft.slug || _ctx.$t("admin-content.postConflict.numericAddress"),
          alt: item.draft.coverAlt || _ctx.$t("admin-content.postConflict.notSet")
        }))}</p><p data-v-af369b46>${ssrInterpolate(_ctx.$t("admin-content.postConflict.fieldSeoTitle", { value: item.draft.seoTitle || _ctx.$t("admin-content.postConflict.useTitle") }))}</p><p data-v-af369b46>${ssrInterpolate(_ctx.$t("admin-content.postConflict.fieldSeo", {
          description: item.draft.seoDescription || _ctx.$t("admin-content.postConflict.useSummary"),
          indexing: item.draft.seoNoindex ? _ctx.$t("admin-content.postConflict.noindex") : _ctx.$t("admin-content.postConflict.index")
        }))}</p><p data-v-af369b46>${ssrInterpolate(_ctx.$t("admin-content.postConflict.fieldMeta", {
          status: item.draft.status,
          minutes: item.draft.readTimeMinutes,
          pinned: item.draft.pinned ? _ctx.$t("admin-content.postConflict.yes") : _ctx.$t("admin-content.postConflict.no")
        }))}</p><label data-v-af369b46>${ssrInterpolate(_ctx.$t("admin-content.postConflict.bodyLabel", { label: item.label }))}<textarea readonly rows="12" data-v-af369b46>${ssrInterpolate(item.draft.contentRaw)}</textarea></label></section>`);
      });
      _push(`<!--]--></div><details class="post-conflict__diff" data-v-af369b46><summary data-v-af369b46>${ssrInterpolate(_ctx.$t("admin-content.postConflict.diffSummary", {
        removed: unref(difference).removed.length,
        added: unref(difference).added.length
      }))}</summary><p data-v-af369b46>${ssrInterpolate(_ctx.$t("admin-content.postConflict.diffHint", {
        from: unref(serverLabelText),
        to: unref(localLabelText)
      }))}</p><pre data-v-af369b46>${ssrInterpolate(unref(difference).prefix.slice(-3).join("\n"))}</pre>`);
      if (unref(difference).removed.length) _push(`<pre class="post-conflict__removed"${ssrRenderAttr("aria-label", _ctx.$t("admin-content.postConflict.removed"))} data-v-af369b46>${ssrInterpolate(unref(difference).removed.join("\n"))}</pre>`);
      else _push(`<!---->`);
      if (unref(difference).added.length) _push(`<pre class="post-conflict__added"${ssrRenderAttr("aria-label", _ctx.$t("admin-content.postConflict.added"))} data-v-af369b46>${ssrInterpolate(unref(difference).added.join("\n"))}</pre>`);
      else _push(`<!---->`);
      _push(`<pre data-v-af369b46>${ssrInterpolate(unref(difference).suffix.slice(0, 3).join("\n"))}</pre></details><button type="button" data-v-af369b46>${ssrInterpolate(unref(useServerLabelText))}</button><button type="button" data-v-af369b46>${ssrInterpolate(unref(keepLocalLabelText))}</button></section>`);
    };
  }
});
var _sfc_setup$1 = PostConflict_vue_vue_type_script_setup_true_lang_default.setup;
PostConflict_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/PostConflict.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var PostConflict_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PostConflict_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-af369b46"]]), { __name: "AdminPostConflict" });
function recoveryPrefix(owner, postId) {
  return `blog-post-recovery:${encodeURIComponent(owner)}:${postId ?? "new"}:`;
}
function usePostRecovery(postId) {
  const { t } = useI18n();
  const recoveries = ref([]);
  const localSavedAt = ref("");
  const localError = ref("");
  let prefix = "";
  let activeKey = null;
  function reload() {
  }
  function initialize(owner) {
    prefix = recoveryPrefix(owner, postId);
  }
  function persist(draft) {
    return false;
  }
  function preserve(draft) {
    return false;
  }
  function clearSaved(sourceKey) {
    try {
      if (activeKey) localStorage.removeItem(activeKey);
      if (sourceKey?.startsWith(prefix)) localStorage.removeItem(sourceKey);
      activeKey = null;
      localSavedAt.value = "";
      localError.value = "";
    } catch {
      localError.value = t("admin-content.postRecovery.clearFailed");
    }
  }
  function discard(key) {
    if (!key.startsWith(prefix)) return;
    try {
      localStorage.removeItem(key);
    } catch {
      localError.value = t("admin-content.postRecovery.discardFailed");
    }
  }
  return {
    recoveries,
    localSavedAt,
    localError,
    initialize,
    reload,
    persist,
    preserve,
    clearSaved,
    discard
  };
}
function splitPostTags(value) {
  return value.split(/[,，]/).map((tag) => tag.trim()).filter(Boolean);
}
function emptyPostDraft() {
  return {
    relatedContent: [],
    title: "",
    summary: "",
    cover: "",
    folder: "\u968F\u7B14\u65E5\u8BB0",
    category: "life",
    status: "draft",
    contentRaw: "",
    pinned: false,
    readTimeMinutes: 5,
    tags: []
  };
}
function createPostEditorState(id) {
  return {
    draft: ref(emptyPostDraft()),
    tags: ref(""),
    options: ref({
      folders: [],
      tags: []
    }),
    baseline: ref(""),
    pending: ref(false),
    ready: ref(false),
    error: ref(""),
    recovery: usePostRecovery(id),
    automaticSaving: ref(false),
    serverAutoSave: ref(true),
    reviewingPublication: ref(false),
    autoSavePaused: ref(false),
    recoverySelection: ref(null),
    recoveryServer: ref(null),
    recoveryReviewPending: ref(false),
    conflict: ref(null),
    preservedLocal: ref(null)
  };
}
function createPostEditorSession(id) {
  const api = useAdminApi();
  const auth = useCurrentUser();
  const route = useRoute();
  const { success } = useToast();
  const { t } = useI18n();
  const state = createPostEditorState(id);
  const { draft, tags, ready, baseline } = state;
  const session = {
    recoveredSourceKey: void 0,
    localTimer: void 0,
    serverTimer: void 0
  };
  const localForCompare = computed(() => ({
    ...draft.value,
    relatedContent: copyContentRelations(draft.value.relatedContent),
    tags: splitPostTags(tags.value)
  }));
  const snapshot = computed(() => JSON.stringify({
    ...draft.value,
    tags: tags.value
  }));
  const dirty = computed(() => ready.value && snapshot.value !== baseline.value);
  function acceptSaved(value) {
    draft.value = value;
    tags.value = draft.value.tags.join(", ");
    baseline.value = snapshot.value;
  }
  return {
    ...state,
    id,
    api,
    auth,
    route,
    success,
    t,
    session,
    localForCompare,
    snapshot,
    dirty,
    acceptSaved
  };
}
var statusOf = (cause) => cause.statusCode ?? 0;
async function readLatest(s, postId) {
  const latest = await s.api(`/admin/posts/${postId}`);
  if (latest.revision !== s.draft.value.revision) s.conflict.value = latest;
}
async function savedPost(s, value, status, automatic) {
  s.acceptSaved(value);
  s.conflict.value = null;
  s.autoSavePaused.value = false;
  s.recovery.clearSaved(s.session.recoveredSourceKey);
  s.session.recoveredSourceKey = void 0;
  if (!automatic) s.success(s.t(`admin-content.postSave.saved.${status}`));
  clearNuxtData((key) => key.startsWith("article-") || key === "post-list" || key.startsWith("post-list:") || key === "post-metadata");
  if (!s.id) await navigateTo(`/admin/posts/${s.draft.value.id}`, { replace: true });
}
async function savePost(s, status, automatic = false) {
  if (s.pending.value || !s.ready.value) return;
  if (s.dirty.value) s.recovery.persist(s.localForCompare.value);
  s.pending.value = true;
  s.automaticSaving.value = automatic;
  s.error.value = "";
  const { id: savedId, savedAt: _savedAt, deletedAt: _deletedAt, ...body } = s.draft.value;
  try {
    await savedPost(s, await s.api(savedId ? `/admin/posts/${savedId}` : "/admin/posts", {
      method: savedId ? "PATCH" : "POST",
      body: {
        ...body,
        status,
        tags: splitPostTags(s.tags.value)
      }
    }), status, automatic);
  } catch (cause) {
    s.autoSavePaused.value = true;
    s.error.value = apiErrorMessage(cause, "admin-content.postSave.saveFailed", { t: s.t });
    if (savedId && [409, 428].includes(statusOf(cause))) await readLatest(s, savedId).catch(() => {
      s.error.value = s.t("admin-content.postSave.serverReadFailed", { message: s.error.value });
    });
  } finally {
    s.pending.value = false;
    s.automaticSaving.value = false;
  }
}
async function restoreHistorical(s, historical) {
  if (s.pending.value || !s.draft.value.id) return;
  if (!(void 0).confirm(s.t("admin-content.postSave.restoreRevisionConfirm"))) return;
  if (s.dirty.value && !s.recovery.preserve(s.localForCompare.value)) return;
  s.pending.value = true;
  s.error.value = "";
  try {
    s.acceptSaved(await s.api(`/admin/posts/${s.draft.value.id}/revisions/${historical}/restore`, {
      method: "POST",
      body: { revision: s.draft.value.revision }
    }));
    s.conflict.value = null;
    s.autoSavePaused.value = false;
    s.recovery.clearSaved();
    clearNuxtData((key) => key.startsWith("post-") || key.startsWith("article-"));
    s.success(s.t("admin-content.postSave.revisionRestored"));
  } catch (cause) {
    s.autoSavePaused.value = true;
    s.error.value = apiErrorMessage(cause, "admin-content.postSave.revisionRestoreFailed", { t: s.t });
    if (statusOf(cause) === 409) await readLatest(s, s.draft.value.id).catch(() => {
    });
  } finally {
    s.pending.value = false;
  }
}
function adoptServerVersion(s) {
  if (!s.conflict.value) return;
  if (!s.recovery.preserve(s.localForCompare.value)) return;
  s.preservedLocal.value = structuredClone(toRaw(s.localForCompare.value));
  s.acceptSaved(structuredClone(toRaw(s.conflict.value)));
  s.conflict.value = null;
  s.error.value = "";
}
function keepLocalVersion(s) {
  if (!s.conflict.value) return;
  s.draft.value.revision = s.conflict.value.revision;
  s.autoSavePaused.value = true;
  s.conflict.value = null;
  s.error.value = s.t("admin-content.postSave.keptLocal");
}
function recoverPreservedLocal(s) {
  if (!s.preservedLocal.value) return;
  const revision = s.draft.value.revision;
  s.draft.value = {
    ...structuredClone(toRaw(s.preservedLocal.value)),
    revision
  };
  s.tags.value = s.draft.value.tags.join(", ");
  s.preservedLocal.value = null;
  s.autoSavePaused.value = true;
}
async function reviewRecovery(s, item) {
  if (s.pending.value || s.recoveryReviewPending.value) return;
  s.recoveryReviewPending.value = true;
  try {
    s.recoveryServer.value = s.id ? await s.api(`/admin/posts/${s.id}`) : structuredClone(toRaw(s.localForCompare.value));
    s.recoverySelection.value = item;
  } catch {
    s.error.value = s.t("admin-content.postSave.recoveryServerFailed");
  } finally {
    s.recoveryReviewPending.value = false;
  }
}
function applyRecovery(s) {
  if (!s.recoverySelection.value || !s.recoveryServer.value) return;
  if (s.dirty.value && !s.recovery.preserve(s.localForCompare.value)) return;
  const current = s.recoveryServer.value;
  s.draft.value = {
    ...structuredClone(toRaw(s.recoverySelection.value.draft)),
    id: current.id,
    revision: current.revision,
    status: current.status,
    savedAt: current.savedAt
  };
  s.tags.value = s.draft.value.tags.join(", ");
  s.session.recoveredSourceKey = s.recoverySelection.value.key;
  s.recoverySelection.value = null;
  s.recoveryServer.value = null;
  s.autoSavePaused.value = true;
  s.error.value = s.t("admin-content.postSave.recoveryApplied");
  s.recovery.persist(s.localForCompare.value);
}
function skipRecovery(s) {
  s.recoverySelection.value = null;
  s.recoveryServer.value = null;
}
function discardRecovery(s, item) {
  if (!(void 0).confirm(s.t("admin-content.postSave.discardRecoveryConfirm"))) return;
  s.recovery.discard(item.key);
}
function persistLocal(s) {
  if (s.ready.value && s.dirty.value) s.recovery.persist(s.localForCompare.value);
}
function historicalDraft(current, source) {
  return {
    id: current.id,
    revision: current.revision,
    savedAt: current.savedAt,
    status: current.status,
    title: source.title,
    slug: source.slug ?? current.slug,
    coverAlt: source.coverAlt ?? current.coverAlt,
    seoTitle: source.seoTitle ?? current.seoTitle,
    seoDescription: source.seoDescription ?? current.seoDescription,
    seoNoindex: source.seoNoindex ?? current.seoNoindex,
    summary: source.summary,
    cover: source.cover,
    category: source.category,
    folder: source.folder,
    contentRaw: source.contentRaw,
    readTimeMinutes: source.readTimeMinutes,
    pinned: source.pinned,
    tags: [...source.tags],
    relatedContent: copyContentRelations(source.relatedContent)
  };
}
function loadHistorical(s, source) {
  if (s.pending.value) return;
  if (s.dirty.value && !s.recovery.preserve(s.localForCompare.value)) return;
  s.draft.value = historicalDraft(s.draft.value, source);
  s.tags.value = s.draft.value.tags.join(", ");
  s.autoSavePaused.value = true;
  s.error.value = s.t("admin-content.postSave.historyLoaded");
  s.recovery.persist(s.localForCompare.value);
}
function scheduleSaves(s, save) {
  clearTimeout(s.session.localTimer);
  clearTimeout(s.session.serverTimer);
  if (!s.ready.value || !s.dirty.value) return;
  s.session.localTimer = setTimeout(() => persistLocal(s), 400);
  if (s.serverAutoSave.value && !s.autoSavePaused.value && !s.conflict.value && !s.reviewingPublication.value && s.draft.value.status === "draft") s.session.serverTimer = setTimeout(() => {
    if (!s.pending.value && s.dirty.value && s.draft.value.title.trim() && s.draft.value.contentRaw.trim()) save("draft", true);
  }, 15e3);
}
function usePostEditorLifecycle(s, actions) {
  watch([
    s.snapshot,
    s.serverAutoSave,
    s.autoSavePaused,
    s.reviewingPublication
  ], () => scheduleSaves(s, actions.save));
  onBeforeRouteLeave(() => !s.dirty.value || (void 0).confirm(s.t("admin-content.postSave.leaveConfirm")));
}
function usePostEditor(id) {
  const s = createPostEditorSession(id);
  const save = (status, automatic = false) => savePost(s, status, automatic);
  usePostEditorLifecycle(s, {
    save
  });
  return {
    draft: s.draft,
    tags: s.tags,
    options: s.options,
    pending: s.pending,
    ready: s.ready,
    error: s.error,
    dirty: s.dirty,
    save,
    conflict: s.conflict,
    localForCompare: s.localForCompare,
    preservedLocal: s.preservedLocal,
    useServerVersion: () => adoptServerVersion(s),
    keepLocalVersion: () => keepLocalVersion(s),
    recoverPreservedLocal: () => recoverPreservedLocal(s),
    recovery: s.recovery,
    automaticSaving: s.automaticSaving,
    serverAutoSave: s.serverAutoSave,
    autoSavePaused: s.autoSavePaused,
    recoverySelection: s.recoverySelection,
    recoveryServer: s.recoveryServer,
    recoveryReviewPending: s.recoveryReviewPending,
    reviewRecovery: (item) => reviewRecovery(s, item),
    applyRecovery: () => applyRecovery(s),
    skipRecovery: () => skipRecovery(s),
    discardRecovery: (item) => discardRecovery(s, item),
    continueWithoutRecovery: () => {
      s.autoSavePaused.value = false;
    },
    persistLocal: () => persistLocal(s),
    loadHistorical: (source) => loadHistorical(s, source),
    restoreHistorical: (historical) => restoreHistorical(s, historical),
    reviewingPublication: s.reviewingPublication
  };
}
function usePostPreviewLink(draft, busy) {
  const api = useAdminApi();
  const { t } = useI18n();
  const auth = useCurrentUser();
  const context = useState("page-content-context", () => "");
  const link = ref(null);
  const pending = ref(false);
  const copying = ref(false);
  const error = ref("");
  const notice = ref("");
  const url = computed(() => (link.value, ""));
  const available = computed(() => !!draft.value.id && draft.value.status === "draft" && !draft.value.deletedAt);
  let generation = 0;
  let alive = true;
  watch([
    () => draft.value.id,
    () => draft.value.status,
    () => draft.value.deletedAt,
    () => auth.currentUser.value?.id,
    context
  ], () => {
    generation += 1;
    link.value = null;
    pending.value = false;
    copying.value = false;
    error.value = "";
    notice.value = "";
  }, { flush: "sync" });
  async function generate() {
    if (!available.value || busy.value || pending.value) return;
    const current = generation;
    const postId = draft.value.id;
    pending.value = true;
    error.value = "";
    notice.value = "";
    try {
      const result = await api(`/admin/posts/${postId}/preview-link`, { method: "POST" });
      if (!alive || generation !== current) return;
      link.value = result;
      notice.value = t("admin-content.postPreview.generated");
    } catch (cause) {
      if (!alive || generation !== current) return;
      error.value = apiErrorMessage(cause, "admin-content.postPreview.generateFailed", { t });
    } finally {
      if (alive && generation === current) pending.value = false;
    }
  }
  async function copy() {
    if (!url.value || copying.value || pending.value || busy.value) return;
    const current = generation;
    const target = url.value;
    copying.value = true;
    error.value = "";
    notice.value = "";
    try {
      await (void 0).clipboard.writeText(target);
      if (alive && generation === current) notice.value = t("admin-content.postPreview.copied");
    } catch {
      if (alive && generation === current) error.value = t("admin-content.postPreview.copyFailed");
    } finally {
      if (alive && generation === current) copying.value = false;
    }
  }
  onScopeDispose(() => {
    alive = false;
    generation += 1;
    link.value = null;
  });
  return {
    link,
    url,
    available,
    pending,
    copying,
    error,
    notice,
    generate,
    copy
  };
}
var PostWorkspace_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PostWorkspace",
  __ssrInlineRender: true,
  props: { id: {} },
  setup(__props) {
    const { draft, pending, ready, error, conflict, localForCompare, preservedLocal, useServerVersion, keepLocalVersion: keepLocalVersion2, recoverySelection, recoveryServer, applyRecovery: applyRecovery2, skipRecovery: skipRecovery2} = usePostEditor(__props.id);
    usePostPreviewLink(draft, pending);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      const _component_ClientOnly = ClientOnly;
      const _component_AdminPostConflict = PostConflict_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "post-workspace" }, _attrs))} data-v-8e937b07>`);
      if (unref(error) && !unref(ready)) _push(`<p role="alert" data-v-8e937b07>${ssrInterpolate(unref(error))}</p>`);
      else _push(`<!---->`);
      if (unref(draft).deletedAt) _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/posts?status=trash" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(_ctx.$t("admin-content.postWorkspace.goToTrash"))}`);
          else return [createTextVNode(toDisplayString(_ctx.$t("admin-content.postWorkspace.goToTrash")), 1)];
        }),
        _: 1
      }, _parent));
      else _push(`<!---->`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      if (unref(conflict)) _push(ssrRenderComponent(_component_AdminPostConflict, {
        local: unref(localForCompare),
        server: unref(conflict),
        onUseServer: unref(useServerVersion),
        onKeepLocal: unref(keepLocalVersion2)
      }, null, _parent));
      else _push(`<!---->`);
      if (unref(recoverySelection) && unref(recoveryServer)) _push(ssrRenderComponent(_component_AdminPostConflict, {
        local: unref(recoverySelection).draft,
        server: unref(recoveryServer),
        title: _ctx.$t("admin-content.postWorkspace.compareTitle"),
        description: _ctx.$t("admin-content.postWorkspace.compareDescription"),
        "local-label": _ctx.$t("admin-content.postWorkspace.compareLocal"),
        "server-label": _ctx.$t("admin-content.postWorkspace.compareServer"),
        "use-server-label": _ctx.$t("admin-content.postWorkspace.compareUseServer"),
        "keep-local-label": _ctx.$t("admin-content.postWorkspace.compareKeepLocal"),
        onUseServer: unref(skipRecovery2),
        onKeepLocal: unref(applyRecovery2)
      }, null, _parent));
      else _push(`<!---->`);
      if (unref(preservedLocal)) _push(`<p data-v-8e937b07>${ssrInterpolate(_ctx.$t("admin-content.postWorkspace.preserved"))}<button type="button" data-v-8e937b07>${ssrInterpolate(_ctx.$t("admin-content.postWorkspace.recoverPreserved"))}</button></p>`);
      else _push(`<!---->`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup = PostWorkspace_vue_vue_type_script_setup_true_lang_default.setup;
PostWorkspace_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/PostWorkspace.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PostWorkspace_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PostWorkspace_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-8e937b07"]]), { __name: "AdminPostWorkspace" });

export { PostWorkspace_default as P };
//# sourceMappingURL=PostWorkspace-fYIJk5zQ.mjs.map
