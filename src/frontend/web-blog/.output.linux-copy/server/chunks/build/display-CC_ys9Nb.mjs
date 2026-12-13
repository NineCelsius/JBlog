import { W as DEFAULT_SITE_TIME_ZONE, d as useNuxtApp, e as currentTranslate, b as useCurrentUser, B as siteDayKey, u as useI18n, X as formatNumber, A as useSiteTimeZone, h as useRuntimeConfig, i as useAdminApi, f as useState, Y as ensureVisitorId, g as randomUuid, Z as formatDateTime, $ as $fetch, n as invalidatePublicReads } from '../virtual/entry.mjs';
import { u as useLoginDrawer } from './useLoginDrawer-D_vXOOgP.mjs';
import { a as apiErrorMessage } from './apiError-ow5lDKtu.mjs';
import { u as useGuestIdentity } from './useGuestIdentity-6neTds_8.mjs';
import { d as displayAvatar } from './visitorAvatar-D8UW6Iy5.mjs';
import { ref, computed, watch, onScopeDispose, nextTick, reactive } from 'vue';

function useGuestbookRepository() {
  const base = String(useRuntimeConfig().public.apiBaseUrl).replace(/\/$/, "");
  const admin = useAdminApi();
  const contentContext = useState("page-content-context", () => "");
  const t = currentTranslate();
  function failure(value) {
    const cause = value;
    const statusCode = cause?.statusCode ?? cause?.status;
    const message = !statusCode || statusCode >= 500 ? t("interaction.guestbookSession.serviceUnavailable") : apiErrorMessage(value, statusCode === 404 ? "interaction.guestbookSession.notFound" : "interaction.guestbookSession.invalid", { t });
    return Object.assign(new Error(message, { cause: value }), { statusCode });
  }
  async function request(path, options = {}) {
    try {
      const visitor = ensureVisitorId();
      const response = await $fetch(base + path, {
        ...options,
        body: options.body,
        headers: {
          ...visitor ? { "X-Visitor-Id": visitor } : {},
          ...contentContext.value ? { "X-Content-Context": contentContext.value } : {}
        },
        retry: 0,
        timeout: 1e4
      });
      if (response.code !== 0) throw new Error(t("interaction.guestbookSession.requestIncomplete"));
      return response.data;
    } catch (error) {
      throw failure(error);
    }
  }
  async function manage(path, options) {
    try {
      return await admin(path, options);
    } catch (error) {
      throw failure(error);
    }
  }
  return {
    list: (query, signal) => request("/guestbook", {
      query: { ...query },
      signal
    }),
    metadata: (signal) => request("/guestbook/metadata", { signal }),
    detail: (id, signal) => request(`/guestbook/${id}`, { signal }),
    create: (body, owner) => owner ? manage("/admin/guestbook", {
      method: "POST",
      body: {
        requestId: body.requestId,
        content: body.content,
        replyToId: body.replyToId ?? null
      }
    }) : request("/guestbook", {
      method: "POST",
      body
    }),
    react: (id, emoji, reacted) => request(`/guestbook/${id}/reactions`, {
      method: "PUT",
      body: {
        emoji,
        reacted
      }
    }),
    adminList: (query) => manage("/admin/guestbook", { query }),
    adminDetail: (id) => manage(`/admin/guestbook/${id}`),
    update: (id, body) => manage(`/admin/guestbook/${id}`, {
      method: "PATCH",
      body
    }),
    remove: (id, revision) => manage(`/admin/guestbook/${id}`, {
      method: "DELETE",
      query: { revision }
    })
  };
}
var viewIndexes = /* @__PURE__ */ new WeakMap();
function useGuestbookCache() {
  const app = useNuxtApp();
  if (!viewIndexes.has(app)) viewIndexes.set(app, /* @__PURE__ */ new WeakMap());
  const indexes = viewIndexes.get(app);
  const entries = useState("guestbook-records", () => /* @__PURE__ */ Object.create(null));
  const versions = useState("guestbook-record-versions", () => /* @__PURE__ */ Object.create(null));
  const clock = useState("guestbook-clock", () => 0);
  const generation = useState("guestbook-generation", () => 0);
  function accept(records, started, expectedGeneration) {
    if (expectedGeneration !== generation.value) return;
    for (const record of records) if ((versions.value[record.id] ?? 0) <= started) entries.value[record.id] = record;
  }
  function patch(id, value) {
    versions.value[id] = ++clock.value;
    if (entries.value[id]) entries.value[id] = {
      ...entries.value[id],
      ...value
    };
  }
  function invalidate(id) {
    if (id !== void 0) {
      versions.value[id] = ++clock.value;
      Reflect.deleteProperty(entries.value, id);
    }
    invalidatePublicReads(app, ["guestbook-feed", "guestbook-metadata"]);
  }
  function project(snapshot) {
    const projection = {
      ids: snapshot.ids.filter((id) => entries.value[id]?.moderationStatus === "published"),
      key: snapshot.key,
      generation: snapshot.generation,
      readAt: snapshot.readAt
    };
    indexes.set(projection, snapshot);
    return projection;
  }
  function restore(value) {
    if (!value || typeof value !== "object") return void 0;
    const snapshot = indexes.get(value);
    if (snapshot?.generation !== generation.value || snapshot.ids.some((id) => !entries.value[id] || entries.value[id]?.moderationStatus === "hidden")) return void 0;
    return snapshot;
  }
  return {
    entries,
    clock,
    generation,
    accept,
    patch,
    invalidate,
    project,
    restore
  };
}
var sessions = /* @__PURE__ */ new WeakMap();
function guestbookSession(app, scope = "public") {
  let scopes = sessions.get(app);
  if (!scopes) {
    scopes = /* @__PURE__ */ new Map();
    sessions.set(app, scopes);
  }
  let state = scopes.get(scope);
  if (!state) {
    state = reactive({
      actor: "",
      draft: "",
      reply: null,
      revision: 0,
      epoch: 0,
      nonce: "",
      signature: "",
      submitting: false,
      error: "",
      notice: "",
      storageError: "",
      recovery: null
    });
    scopes.set(scope, state);
  }
  return state;
}
function parseGuestbookRecovery(raw) {
  if (!raw || raw.length > 12e3) return null;
  try {
    const value = JSON.parse(raw);
    if (typeof value.content !== "string" || value.content.length > 500 || typeof value.nonce !== "string" || value.nonce && !/^[0-9a-f-]{36}$/i.test(value.nonce) || typeof value.signature !== "string" || value.signature.length > 7e3 || value.replyId !== null && (!Number.isInteger(value.replyId) || value.replyId < 1 || value.replyId > 2147483647)) return null;
    return {
      content: value.content,
      replyId: value.replyId,
      nonce: value.nonce,
      signature: value.signature
    };
  } catch {
    return null;
  }
}
function useGuestbookInteractions(onSent, draftScope = "public") {
  const app = useNuxtApp(), t = currentTranslate(), auth = useCurrentUser(), identity = useGuestIdentity(), login = useLoginDrawer();
  const repo = useGuestbookRepository(), cache = useGuestbookCache(), state = guestbookSession(app, draftScope);
  const mounted = ref(false), identityVisible = ref(false), reacting = ref([]), reactionErrors = ref({});
  let alive = true;
  const key = (actor = state.actor) => `blog-guestbook-draft:${draftScope}:${actor}`;
  const expired = computed(() => !auth.isLoggedIn.value && !!auth.authError.value && state.actor.startsWith("admin:"));
  const ready = computed(() => mounted.value && auth.initialized.value && !auth.restoringPending.value && !expired.value);
  const identityLabel = computed(() => auth.isLoggedIn.value ? t("interaction.guestbookSession.identityOwner") : identity.guestIdentity.value?.nickname || t("interaction.guestbookSession.identityGuest"));
  function persist() {
  }
  function synchronizeActor() {
    if (!mounted.value || !auth.initialized.value || auth.restoringPending.value || expired.value) return;
    const actor = auth.isLoggedIn.value ? "admin:" + auth.currentUser.value.id : "visitor:" + ensureVisitorId();
    if (state.actor === actor) return;
    if (!state.actor) {
      state.actor = actor;
      try {
        state.recovery = parseGuestbookRecovery(sessionStorage.getItem(key()));
      } catch {
        state.storageError = t("interaction.guestbookSession.storageReadFailed");
      }
      return;
    }
    Object.assign(state, {
      actor,
      draft: "",
      reply: null,
      nonce: "",
      signature: "",
      submitting: false,
      error: "",
      notice: "",
      recovery: null,
      revision: state.revision + 1,
      epoch: state.epoch + 1
    });
    try {
      state.recovery = parseGuestbookRecovery(sessionStorage.getItem(key()));
    } catch {
      state.storageError = t("interaction.guestbookSession.storageReadFailed");
    }
  }
  function setDraft(value) {
    state.draft = value.slice(0, 500);
    state.revision++;
    state.error = "";
    state.notice = "";
  }
  function setReply(message) {
    state.reply = message ? {
      id: message.id,
      author: message.author,
      content: message.content
    } : null;
    state.revision++;
  }
  async function restore() {
    const recovery = state.recovery;
    if (!recovery || state.submitting) return;
    if (state.draft.trim() && !(void 0).confirm(t("interaction.guestbookSession.restoreConfirm"))) return;
    const epoch = state.epoch;
    state.recovery = null;
    state.draft = recovery.content;
    state.nonce = recovery.nonce;
    state.signature = recovery.signature;
    state.revision++;
    state.reply = recovery.replyId ? {
      id: recovery.replyId,
      author: "",
      content: t("interaction.guestbookSession.replyConfirming")
    } : null;
    if (recovery.replyId) try {
      const record = await repo.detail(recovery.replyId);
      if (state.epoch === epoch && state.reply?.id === recovery.replyId) state.reply = {
        id: record.id,
        author: record.author,
        content: record.content
      };
    } catch {
      if (state.epoch === epoch && state.reply?.id === recovery.replyId) state.reply = {
        id: recovery.replyId,
        author: "",
        content: t("interaction.guestbookSession.replyUnavailable")
      };
    }
  }
  function discardRecovery() {
    state.recovery = null;
  }
  let pendingFields = {};
  async function submit(fields) {
    if (fields) pendingFields = fields;
    if (state.submitting || !state.draft.trim()) return;
    if (!ready.value) {
      state.error = t("interaction.guestbookSession.confirmLogin");
      return;
    }
    if (!auth.isLoggedIn.value && !identity.hasIdentity.value) {
      identityVisible.value = true;
      return;
    }
    const owner = auth.isLoggedIn.value, content = state.draft.trim(), epoch = state.epoch, revision = state.revision;
    const body = {
      content,
      replyToId: state.reply?.id ?? null,
      ...owner ? {} : {
        author: identity.guestIdentity.value.nickname,
        avatar: identity.resolveAvatar()
      }
    };
    const signature = JSON.stringify({
      actor: state.actor,
      ...body
    });
    if (signature !== state.signature) {
      state.nonce = randomUuid();
      state.signature = signature;
    }
    state.submitting = true;
    state.error = "";
    state.notice = "";
    try {
      const record = await repo.create({
        ...body,
        requestId: state.nonce,
        ...owner ? {} : pendingFields
      }, owner);
      cache.invalidate();
      if (state.epoch !== epoch) return;
      if (state.revision === revision) {
        state.draft = "";
        state.reply = null;
        state.revision++;
      }
      state.nonce = "";
      state.signature = "";
      let notice = record.moderationStatus === "pending" ? t("interaction.guestbookSession.savedPending") : "";
      if (alive) try {
        await onSent(record);
      } catch {
        const stale = t("interaction.guestbookSession.listStale");
        notice = notice ? `${notice} ${stale}` : stale;
      }
      state.notice = notice;
    } catch (cause) {
      if (state.epoch === epoch) state.error = cause instanceof Error ? cause.message : t("interaction.guestbookSession.sendFailed");
    } finally {
      if (state.epoch === epoch) state.submitting = false;
    }
  }
  async function react(value) {
    if (reacting.value.includes(value.id)) return;
    reacting.value.push(value.id);
    Reflect.deleteProperty(reactionErrors.value, value.id);
    const generation = cache.generation.value;
    try {
      const result = await repo.react(value.id, value.emoji, value.reacted);
      if (generation === cache.generation.value) cache.patch(value.id, { reactions: result.reactions });
    } catch (cause) {
      if (alive) reactionErrors.value[value.id] = cause instanceof Error ? cause.message : t("interaction.guestbookSession.reactFailed");
    } finally {
      reacting.value = reacting.value.filter((id) => id !== value.id);
      if (alive) {
        await nextTick();
        value.complete?.();
      }
    }
  }
  watch([
    auth.currentUser,
    auth.initialized,
    auth.restoringPending,
    auth.authError
  ], synchronizeActor);
  onScopeDispose(() => {
    alive = false;
  });
  return {
    state,
    ready,
    expired,
    identityLabel,
    identityVisible,
    reacting,
    reactionErrors,
    setDraft,
    setReply,
    persist,
    restore,
    discardRecovery,
    submit,
    react,
    confirmIdentity: async () => {
      identityVisible.value = false;
      await nextTick();
      await submit();
    },
    openLogin: () => {
      identityVisible.value = false;
      login.open("login");
    }
  };
}
function guestbookDisplay(note, ownerAvatar, timeZone = DEFAULT_SITE_TIME_ZONE) {
  const time = formatDateTime(note.createdAt, {
    timeZone,
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
  return {
    ...note,
    avatar: note.isOwner && ownerAvatar ? ownerAvatar : displayAvatar(note.avatar, note.author, note.isOwner),
    time,
    replyTo: note.replyTo ?? void 0
  };
}
function guestbookGroups(notes, ascending, ownerAvatar, timeZone = DEFAULT_SITE_TIME_ZONE) {
  const ordered = [...notes].sort((a, b) => (a.createdAt.localeCompare(b.createdAt) || a.id - b.id) * (ascending ? 1 : -1));
  const groups = /* @__PURE__ */ new Map();
  for (const note of ordered) {
    const date = siteDayKey(note.createdAt, timeZone);
    if (!groups.has(date)) groups.set(date, []);
    groups.get(date).push(guestbookDisplay(note, ownerAvatar, timeZone));
  }
  return [...groups].map(([date, messages]) => ({
    date,
    messages
  }));
}
function guestbookComposerProps(interactions, isChatMode) {
  return computed(() => ({
    draft: interactions.state.draft,
    replyTo: interactions.state.reply,
    ready: interactions.ready.value,
    expired: interactions.expired.value,
    submitting: interactions.state.submitting,
    error: interactions.state.error,
    notice: interactions.state.notice,
    storageError: interactions.state.storageError,
    hasRecovery: !!interactions.state.recovery,
    identityLabel: interactions.identityLabel.value,
    replyPlacement: isChatMode.value ? "above" : "below"
  }));
}
function useGuestbookStats(metadata, hasMore, itemsLength, pending, error) {
  const { t } = useI18n();
  const messageCountText = computed(() => {
    const count = metadata.value?.stats.messages;
    return t("interaction.guestbook.messageCount", { count: count == null ? "\u2014" : formatNumber(count) }, count ?? 2);
  });
  const historyComplete = computed(() => !hasMore.value && itemsLength.value > 0 && !pending.value && !error.value);
  const timeZone = useSiteTimeZone();
  return {
    messageCountText,
    historyComplete,
    pinned: computed(() => metadata.value?.pinned ? {
      ...metadata.value.pinned,
      time: siteDayKey(metadata.value.pinned.createdAt, timeZone.value)
    } : null)
  };
}

export { useGuestbookRepository as a, useGuestbookCache as b, useGuestbookStats as c, guestbookComposerProps as d, guestbookGroups as g, useGuestbookInteractions as u };
//# sourceMappingURL=display-CC_ys9Nb.mjs.map
