import { h as useRuntimeConfig, l as useMomentRepository, b as useCurrentUser, u as useI18n, d as useNuxtApp, c as useRouter, o as onBeforeRouteLeave, m as fetchPostPage, r as refreshNuxtData, g as randomUuid } from '../virtual/entry.mjs';
import { c as createDirtyTracker, r as requestStatusCode, a as readLatestQuietly } from './editorState-BhRwmybS.mjs';
import { u as useMomentStore } from './useMomentStore-C_TfjYWf.mjs';
import { reactive, ref, watch, onScopeDispose } from 'vue';

function momentForm(note) {
  return {
    content: note?.content ?? "",
    topics: [...note?.topics ?? []],
    images: [...note?.images ?? []],
    location: note?.location ?? "",
    device: note?.device ?? "",
    mood: note?.mood ?? "",
    linkedArticleId: note?.linkedArticleId ?? null,
    linkedLink: note?.linkedLink ? { ...note.linkedLink } : null,
    status: note?.status ?? "draft",
    isPinned: note?.isPinned ?? false,
    publishedAt: note?.publishedAt ?? ""
  };
}
function parseMomentRecovery(raw) {
  if (!raw || raw.length > 6e4) return null;
  try {
    const value = JSON.parse(raw);
    if (value.version !== 1 || typeof value.requestId !== "string" || !/^[0-9a-f-]{36}$/i.test(value.requestId) || value.id !== null && typeof value.id !== "string" || value.revision !== null && (!Number.isInteger(value.revision) || value.revision < 0)) return null;
    const form = value.form;
    if (!form || typeof form.content !== "string" || form.content.length > 1e4 || ![
      "draft",
      "published",
      "archived"
    ].includes(form.status) || typeof form.isPinned !== "boolean") return null;
    if (!Array.isArray(form.images) || form.images.length > 9 || !form.images.every((url) => typeof url === "string" && url.length <= 2048)) return null;
    if (!Array.isArray(form.topics) || form.topics.length > 10 || !form.topics.every((topic) => typeof topic === "string" && topic.length <= 40)) return null;
    if (![
      form.location,
      form.device,
      form.mood
    ].every((text) => typeof text === "string" && text.length <= 160)) return null;
    if (form.linkedArticleId !== null && (!Number.isInteger(form.linkedArticleId) || form.linkedArticleId < 1)) return null;
    if (form.linkedLink && (typeof form.linkedLink.url !== "string" || typeof form.linkedLink.title !== "string")) return null;
    if (form.publishedAt !== void 0 && typeof form.publishedAt !== "string") return null;
    if (form.publishedAt && Number.isNaN(Date.parse(form.publishedAt))) return null;
    const linked = form.linkedLink;
    if (linked && [
      linked.description,
      linked.image,
      linked.siteName,
      linked.favicon
    ].some((item) => item !== void 0 && typeof item !== "string")) return null;
    return {
      version: 1,
      id: value.id,
      revision: value.revision,
      requestId: value.requestId,
      savedAt: value.savedAt,
      form: {
        content: form.content,
        topics: [...form.topics],
        images: [...form.images],
        location: form.location,
        device: form.device,
        mood: form.mood,
        status: form.status,
        isPinned: form.isPinned,
        publishedAt: form.publishedAt ?? "",
        linkedArticleId: form.linkedArticleId,
        linkedLink: linked ? {
          url: linked.url,
          title: linked.title,
          description: linked.description,
          image: linked.image,
          siteName: linked.siteName,
          favicon: linked.favicon
        } : null
      }
    };
  } catch {
    return null;
  }
}
function createMomentActions(s, load) {
  const { form, t } = s;
  function change(value) {
    Object.assign(form, value);
    s.error.value = "";
    s.notice.value = "";
  }
  async function reload() {
    if (s.saving.value || s.dirty.value && !(void 0).confirm(t("admin-content.momentEditor.reloadConfirm"))) return;
    s.persistLocal();
    await load();
  }
  function restoreRecovery() {
    const value = s.recovery.value;
    if (!value || s.saving.value) return;
    Object.assign(form, value.form);
    s.id.value = value.id;
    s.revision.value = value.revision;
    s.session.requestId = value.requestId;
    s.recovery.value = null;
    s.notice.value = t("admin-content.momentEditor.recoveryRestored");
  }
  function discardRecovery() {
    try {
      sessionStorage.removeItem(s.key());
      s.recovery.value = null;
    } catch {
      s.localError.value = t("admin-content.momentEditor.recoveryDiscardFailed");
    }
  }
  return {
    change,
    reload,
    restoreRecovery,
    discardRecovery
  };
}
function resetForAccount(s) {
  s.persistLocal();
  s.ready.value = false;
  s.id.value = s.initialId;
  s.revision.value = null;
  s.saved.value = null;
  s.serverVersion.value = null;
  Object.assign(s.form, momentForm());
  s.markClean();
  s.session.requestId = "";
}
function useMomentEditorLifecycle(s, load, dispose) {
  const { auth, session, t } = s;
  onBeforeRouteLeave(() => {
    if (s.saving.value) return false;
    if (!s.dirty.value) return true;
    s.persistLocal();
    return (void 0).confirm(t("admin-content.momentEditor.leaveConfirm"));
  });
  watch(s.form, s.persistLocal, { deep: true });
  watch(auth.isLoggedIn, (loggedIn) => {
    if (loggedIn && !s.ready.value) load();
  });
  watch(() => auth.currentUser.value?.id, (next) => {
    if (!next || !session.actor || next === session.actor) return;
    resetForAccount(s);
    load();
  });
  onScopeDispose(() => {
    s.persistLocal();
    session.alive = false;
    session.version++;
    dispose();
  });
}
var savedNoticeKeys = {
  published: "admin-content.momentEditor.published",
  archived: "admin-content.momentEditor.archived",
  draft: "admin-content.momentEditor.draftSaved"
};
var ownsMoment = (s, user) => s.session.alive && s.auth.currentUser.value?.id === user;
function applySavedMoment(s, effects, saved) {
  const { note, capture, status } = saved;
  const wasNew = !s.id.value;
  s.id.value = note.id;
  s.revision.value = note.revision;
  s.saved.value = note;
  s.serverVersion.value = null;
  const value = momentForm(note);
  s.markClean(value);
  if (JSON.stringify(s.form) === capture) Object.assign(s.form, value);
  s.notice.value = s.t(savedNoticeKeys[status]);
  effects.forget(note.id);
  effects.refresh();
  try {
    if (!s.dirty.value) sessionStorage.removeItem(s.key());
    else s.persistLocal();
  } catch {
    s.localError.value = s.t("admin-content.momentEditor.recoveryCleanupFailed");
  }
  s.recovery.value = null;
  return wasNew && !s.dirty.value ? `/admin/moments/${encodeURIComponent(note.id)}` : null;
}
async function readMomentConflict(s, user) {
  let stale = false;
  await readLatestQuietly(() => s.id.value ? s.repo.adminDetail(s.id.value) : s.repo.submission(s.session.requestId), (latest) => {
    stale = !ownsMoment(s, user);
    if (stale) return;
    s.serverVersion.value = latest;
    if (s.id.value) return;
    s.id.value = latest.id;
    s.revision.value = latest.revision;
    s.saved.value = latest;
    s.error.value = s.t("admin-content.momentEditor.submissionFound");
  });
  return !stale;
}
function createMomentSave(s) {
  const app = useNuxtApp(), router = useRouter(), store = useMomentStore();
  const { form, session, t } = s;
  const effects = {
    forget: (id) => store.forget(id),
    refresh: () => void app.runWithContext(() => refreshNuxtData())
  };
  const canSave = () => !s.saving.value && !s.loading.value && s.ready.value && !!form.content.trim();
  async function save(status) {
    if (!canSave()) return;
    s.saving.value = true;
    s.error.value = "";
    s.notice.value = "";
    const capture = JSON.stringify(form), user = s.auth.currentUser.value?.id;
    const body = {
      ...JSON.parse(capture),
      status
    };
    s.persistLocal();
    let redirect = null;
    try {
      const note = await s.repo.save(body, session.requestId, s.id.value ?? void 0, s.revision.value ?? void 0);
      if (!ownsMoment(s, user)) return;
      redirect = applySavedMoment(s, effects, {
        note,
        capture,
        status
      });
    } catch (cause) {
      if (!ownsMoment(s, user)) return;
      s.error.value = cause instanceof Error ? cause.message : t("admin-content.momentEditor.saveFailed");
      if (requestStatusCode(cause) === 409 && !await readMomentConflict(s, user)) return;
      s.persistLocal();
    } finally {
      if (session.alive) s.saving.value = false;
    }
    if (redirect) await router.replace(redirect);
  }
  return { save };
}
function createMomentEditorSession(initialId) {
  const repo = useMomentRepository(), auth = useCurrentUser();
  const { t } = useI18n();
  const form = reactive(momentForm());
  const id = ref(initialId), revision = ref(null), saved = ref(null), serverVersion = ref(null);
  const { dirty, markClean } = createDirtyTracker(form);
  const ready = ref(false), loading = ref(false), saving = ref(false);
  const error = ref(""), notice = ref(""), localError = ref(""), recovery = ref(null);
  const session = {
    actor: "",
    requestId: "",
    version: 0,
    alive: true
  };
  const key = () => `blog-moment-editor:${session.actor}:${initialId ?? "new"}`;
  function persistLocal() {
  }
  return {
    form,
    id,
    revision,
    saved,
    serverVersion,
    dirty,
    ready,
    loading,
    saving,
    error,
    notice,
    localError,
    recovery,
    initialId,
    repo,
    auth,
    t,
    markClean,
    session,
    key,
    persistLocal
  };
}
function createMomentLoader(s, onAccepted) {
  const { form, auth, session, t } = s;
  function accept(note) {
    s.saved.value = note;
    s.id.value = note.id;
    s.revision.value = note.revision;
    Object.assign(form, momentForm(note));
    s.markClean();
    onAccepted(note);
  }
  function readRecovery() {
    try {
      s.recovery.value = parseMomentRecovery(sessionStorage.getItem(s.key()));
    } catch {
      s.localError.value = t("admin-content.momentEditor.recoveryReadFailed");
    }
  }
  async function load() {
    const current = ++session.version;
    s.loading.value = true;
    s.error.value = "";
    const isCurrent = () => current === session.version && session.alive;
    try {
      if (!await auth.restore()) throw new Error(t("admin-content.momentEditor.loginFirst"));
      const user = auth.currentUser.value.id;
      if (session.actor && session.actor !== user) {
        s.persistLocal();
        Object.assign(form, momentForm());
        s.markClean();
      }
      session.actor = user;
      session.requestId ||= randomUuid();
      const note = s.id.value ? await s.repo.adminDetail(s.id.value) : null;
      if (!isCurrent() || auth.currentUser.value?.id !== user) return;
      if (note) accept(note);
      s.ready.value = true;
      readRecovery();
    } catch (cause) {
      if (isCurrent()) s.error.value = cause instanceof Error ? cause.message : t("admin-content.momentEditor.loadFailed");
    } finally {
      if (isCurrent()) s.loading.value = false;
    }
  }
  return { load };
}
function useMomentArticleSearch(options) {
  const { t } = useI18n();
  const articleChoices = ref([]), articlesPending = ref(false), articlesError = ref("");
  let articleVersion = 0;
  let articleTimer;
  let articleController;
  function searchArticles(query) {
    const current = ++articleVersion;
    if (articleTimer) clearTimeout(articleTimer);
    articleController?.abort();
    articlesPending.value = true;
    articlesError.value = "";
    articleTimer = setTimeout(() => void fetchArticles(query, current), 250);
  }
  async function fetchArticles(query, current) {
    articleController = new AbortController();
    const isCurrent = () => options.isAlive() && current === articleVersion;
    try {
      const result = await fetchPostPage(options.apiBase, {
        search: query.slice(0, 200),
        pageSize: 20
      }, articleController.signal);
      if (!isCurrent()) return;
      const retained = articleChoices.value.filter((item) => item.id === options.linkedArticleId() && !result.items.some((post) => post.id === item.id));
      articleChoices.value = [...retained, ...result.items.map((item) => ({
        id: item.id,
        title: item.title
      }))];
    } catch {
      if (isCurrent()) articlesError.value = t("admin-content.momentEditor.articleSearchFailed");
    } finally {
      if (isCurrent()) articlesPending.value = false;
    }
  }
  function showLinkedArticle(note) {
    if (!note.linkedArticleId) return;
    articleChoices.value = [{
      id: note.linkedArticleId,
      title: note.linkedArticle?.title ?? t("admin-content.momentEditor.hiddenArticle")
    }];
  }
  function dispose() {
    articleVersion++;
    if (articleTimer) clearTimeout(articleTimer);
    articleController?.abort();
  }
  return {
    articleChoices,
    articlesPending,
    articlesError,
    searchArticles,
    showLinkedArticle,
    dispose
  };
}
function useAdminMomentEditor(initialId) {
  const session = createMomentEditorSession(initialId);
  const articles = useMomentArticleSearch({
    apiBase: String(useRuntimeConfig().public.apiBaseUrl),
    isAlive: () => session.session.alive,
    linkedArticleId: () => session.form.linkedArticleId
  });
  const { load } = createMomentLoader(session, articles.showLinkedArticle);
  const { save } = createMomentSave(session);
  const { change, reload, restoreRecovery, discardRecovery } = createMomentActions(session, load);
  useMomentEditorLifecycle(session, load, articles.dispose);
  const { form, id, saved, serverVersion, dirty, ready, loading, saving, error, notice, localError, recovery } = session;
  const { articleChoices, articlesPending, articlesError, searchArticles } = articles;
  return {
    form,
    id,
    saved,
    serverVersion,
    dirty,
    ready,
    loading,
    saving,
    error,
    notice,
    localError,
    recovery,
    change,
    save,
    reload,
    restoreRecovery,
    discardRecovery,
    persistLocal: session.persistLocal,
    articleChoices,
    articlesPending,
    articlesError,
    searchArticles
  };
}

export { useAdminMomentEditor as u };
//# sourceMappingURL=useAdminMomentEditor-OQauMH9x.mjs.map
