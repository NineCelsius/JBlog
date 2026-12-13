import { b as useCurrentUser, c as useRouter, d as useNuxtApp, e as currentTranslate, f as useState, o as onBeforeRouteLeave, g as randomUuid, r as refreshNuxtData } from '../virtual/entry.mjs';
import { e as editorRecoveryKey, r as readEditorRecoveries } from './editorRecoveryStorage-CWeSsviX.mjs';
import { c as createDirtyTracker, r as requestStatusCode, a as readLatestQuietly } from './editorState-BhRwmybS.mjs';
import { watch, onScopeDispose, ref, reactive } from 'vue';

function isPendingCreateMatched(pending, form, clone) {
  return !pending || JSON.stringify({
    ...clone(form),
    status: pending.status
  }) === JSON.stringify(pending);
}
function removeRecoverySafe(key) {
  try {
    if (typeof sessionStorage !== "undefined") sessionStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}
function readRecoveriesSafe(input) {
  const { storage, prefix, context, parse, fallbackKey } = input;
  if (!storage) return {
    recovery: null,
    key: fallbackKey,
    previous: [],
    migrationIssue: false,
    failed: false
  };
  try {
    const copies = readEditorRecoveries(storage, prefix, context, parse);
    return {
      recovery: copies.current?.value ?? null,
      key: copies.current?.key ?? fallbackKey,
      previous: copies.previous,
      migrationIssue: copies.migrationIssue,
      failed: false
    };
  } catch {
    return {
      recovery: null,
      key: fallbackKey,
      previous: [],
      migrationIssue: false,
      failed: true
    };
  }
}
function createEditorState(initialId, defaultForm) {
  return {
    form: reactive(defaultForm),
    id: ref(initialId),
    revision: ref(null),
    saved: ref(null),
    serverVersion: ref(null),
    recovery: ref(null),
    previousRecoveries: ref([]),
    pendingCreate: ref(null),
    ready: ref(false),
    loading: ref(false),
    saving: ref(false),
    error: ref(""),
    notice: ref(""),
    localError: ref("")
  };
}
function useEditorLifecycle(persist, shouldGuard, isSaving, confirmLeave) {
  onBeforeRouteLeave(() => {
    if (isSaving()) return false;
    if (!shouldGuard()) return true;
    persist();
    return confirmLeave();
  });
  onScopeDispose(() => {
    persist();
  });
}
function createRecordActions(s, p, load) {
  const { options, state, session, t } = s;
  const { form, id, revision, recovery, error, notice, saving, ready } = state;
  const { messages } = options;
  function change(value) {
    if (!ready.value) return;
    Object.assign(form, value);
    error.value = notice.value = "";
  }
  async function reload() {
    if (saving.value || s.dirty.value && !(void 0).confirm(t(messages.reloadConfirm))) return;
    p.persistLocal();
    await load(true);
  }
  function restoreRecovery() {
    const value = recovery.value;
    if (!value || saving.value || !ready.value) return;
    if (value.context !== session.ownedContext || options.initialId !== null && value.id !== options.initialId) {
      error.value = t(messages.recoveryMismatch);
      return;
    }
    Object.assign(form, value.form);
    id.value = value.id;
    revision.value = value.revision;
    session.requestId = value.requestId;
    state.pendingCreate.value = value.pendingCreate;
    recovery.value = null;
    notice.value = t(messages.restored);
  }
  function discardRecovery() {
    if (!removeRecoverySafe(session.currentRecoveryKey || s.storageKey())) state.localError.value = t(messages.discardFailed);
    else recovery.value = null;
  }
  function mergeConflict() {
    const latest = state.serverVersion.value;
    if (!latest || saving.value || !ready.value || latest.id !== id.value) return;
    revision.value = latest.revision;
    state.saved.value = latest;
    state.serverVersion.value = null;
    s.baseline.value = JSON.stringify(options.entityToForm(latest));
    notice.value = t(messages.merged);
    error.value = "";
    p.persistLocal();
  }
  return {
    change,
    reload,
    restoreRecovery,
    discardRecovery,
    mergeConflict
  };
}
function useRecordLifecycle(s, p, load) {
  const { state, session, t, options } = s;
  useEditorLifecycle(p.persistLocal, () => s.dirty.value || state.saving.value || Boolean(state.pendingCreate.value), () => state.saving.value, () => (void 0).confirm(t(options.messages.leaveConfirm)));
  watch(state.form, p.persistLocal, { deep: true });
  watch(() => s.auth.currentUser.value?.id, (next) => {
    if (session.actor && next !== session.actor) {
      p.invalidate();
      if (next) {
        p.resetSession(next);
        load();
      }
    } else if (next && !state.ready.value && !state.loading.value) load();
  });
  watch(s.context, () => {
    if (session.actor && s.context.value !== session.ownedContext) p.invalidate(t(options.messages.contextSwitched));
  });
  onScopeDispose(() => {
    session.alive = false;
    session.generation++;
  });
}
function createRecordSubmission(s, p) {
  const { options, state, session, t } = s;
  const { form, id, revision, pendingCreate } = state;
  async function findSubmission(user, version) {
    try {
      const known = await options.repo.submission(session.requestId);
      if (!s.owns(user, version)) return "stale";
      if (known.state === "deleted") throw new Error(t(options.messages.submissionDeleted));
      return known.item;
    } catch (cause) {
      if (requestStatusCode(cause) !== 404) throw cause;
      return null;
    }
  }
  function submit(status) {
    const body = !id.value && pendingCreate.value ? pendingCreate.value : {
      ...options.cloneForm(form),
      status
    };
    if (!id.value) pendingCreate.value = body;
    p.persistLocal();
    return options.repo.save(body, session.requestId, id.value ?? void 0, revision.value ?? void 0);
  }
  function applySaved(entity, capture, recoveringMatches) {
    const wasNew = id.value === null;
    const rawAccepted = options.entityToForm(entity);
    const accepted = options.processAccepted ? options.processAccepted(options.cloneForm(rawAccepted), form) : rawAccepted;
    const shouldSync = JSON.stringify(form) === capture && recoveringMatches;
    p.accept(entity, shouldSync ? accepted : form);
    pendingCreate.value = null;
    state.notice.value = s.dirty.value ? t(options.messages.savedDirty) : t(options.messages.saved);
    if (!s.dirty.value) {
      if (!removeRecoverySafe(s.storageKey()) && options.messages.recoveryNotRemoved) state.localError.value = t(options.messages.recoveryNotRemoved);
      state.recovery.value = null;
    } else p.persistLocal();
    s.app.runWithContext(() => refreshNuxtData(options.refreshKeys));
    return wasNew && !s.dirty.value ? options.redirectPath(entity) : void 0;
  }
  return {
    findSubmission,
    submit,
    applySaved
  };
}
function createRecordSave(s, p) {
  const { options, state, session, t } = s;
  const { form, id, pendingCreate, error, notice, saving } = state;
  const submission = createRecordSubmission(s, p);
  const canStart = () => state.ready.value && !saving.value && !state.loading.value && options.canSave(form);
  const ownsSession = (user) => !!user && user === session.actor && session.ownedContext === s.context.value;
  async function handleFailure(cause, user, version) {
    error.value = cause instanceof Error ? cause.message : t(options.messages.saveFailed);
    const statusCode = requestStatusCode(cause);
    if (statusCode === 400) pendingCreate.value = null;
    const conflictId = id.value;
    if (statusCode === 409 && conflictId) await readLatestQuietly(() => options.repo.adminDetail(conflictId), (latest) => {
      if (s.owns(user, version)) state.serverVersion.value = latest;
    });
    if (!id.value && pendingCreate.value) error.value += t(options.messages.pendingHint);
    p.persistLocal();
  }
  async function save(status) {
    if (!canStart()) return;
    const user = s.auth.currentUser.value?.id, version = session.generation, capture = JSON.stringify(form);
    const recoveringMatches = isPendingCreateMatched(pendingCreate.value, form, options.cloneForm);
    if (!ownsSession(user)) {
      state.ready.value = false;
      error.value = t(options.messages.contextChanged);
      return;
    }
    saving.value = true;
    error.value = notice.value = "";
    let redirect;
    try {
      const known = !id.value && pendingCreate.value ? await submission.findSubmission(user, version) : null;
      if (known === "stale") return;
      const entity = known ?? await submission.submit(status);
      if (!s.owns(user, version)) return;
      redirect = submission.applySaved(entity, capture, recoveringMatches);
    } catch (cause) {
      if (s.owns(user, version)) await handleFailure(cause, user, version);
    } finally {
      if (session.alive && session.generation === version) saving.value = false;
    }
    if (redirect && s.owns(user, version)) await s.router.replace(redirect);
  }
  return { save };
}
function createRecordSession(options) {
  const { initialId, storagePrefix: domain } = options;
  const auth = useCurrentUser(), router = useRouter(), app = useNuxtApp();
  const t = currentTranslate();
  const context = useState("page-content-context", () => "");
  const state = createEditorState(initialId, options.createDefaultForm());
  const { baseline, dirty } = createDirtyTracker(state.form);
  const session = {
    currentRecoveryKey: "",
    actor: "",
    requestId: "",
    ownedContext: "",
    generation: 0,
    alive: true
  };
  const storagePrefix = () => `${domain}:${session.actor}:${initialId ?? "new"}`;
  const storageKey = () => editorRecoveryKey(storagePrefix(), session.ownedContext);
  const owns = (user, version) => session.alive && session.generation === version && auth.currentUser.value?.id === user && session.ownedContext === context.value;
  return {
    options,
    auth,
    router,
    app,
    t,
    context,
    state,
    baseline,
    dirty,
    session,
    storagePrefix,
    storageKey,
    owns
  };
}
function createRecordPersistence(s) {
  const { options, state, session } = s;
  const { form, id, revision, saved, serverVersion, recovery, previousRecoveries, pendingCreate } = state;
  function persistLocal() {
  }
  function accept(entity, nextForm) {
    saved.value = entity;
    id.value = entity.id;
    revision.value = entity.revision;
    serverVersion.value = null;
    const raw = options.entityToForm(entity);
    s.baseline.value = JSON.stringify(raw);
    Object.assign(form, nextForm ?? raw);
  }
  function invalidate(nextError = "") {
    session.generation++;
    state.ready.value = state.saving.value = state.loading.value = false;
    if (nextError) state.error.value = nextError;
  }
  function resetSession(nextActor) {
    session.actor = nextActor;
    session.requestId = session.currentRecoveryKey = "";
    session.ownedContext = s.context.value;
    id.value = options.initialId;
    revision.value = saved.value = serverVersion.value = recovery.value = pendingCreate.value = null;
    previousRecoveries.value = [];
    Object.assign(form, options.createDefaultForm());
    s.baseline.value = JSON.stringify(form);
  }
  return {
    persistLocal,
    accept,
    invalidate,
    resetSession
  };
}
function readRecordRecovery(s) {
  const { options, state, session, t } = s;
  const recovered = readRecoveriesSafe({
    storage: sessionStorage,
    prefix: s.storagePrefix(),
    context: session.ownedContext,
    parse: options.parseRecovery,
    fallbackKey: s.storageKey()
  });
  state.recovery.value = recovered.recovery;
  session.currentRecoveryKey = recovered.key;
  state.previousRecoveries.value = recovered.previous;
  if (recovered.migrationIssue) state.localError.value = t(options.messages.migrationIssue);
  if (recovered.failed) state.localError.value = t(options.messages.recoveryUnreadable);
}
function createRecordLoader(s, accept) {
  const { options, state, session, t } = s;
  const { messages } = options;
  async function claim(version) {
    if (!await s.auth.restore()) throw new Error(t(messages.loginRequired));
    const user = s.auth.currentUser.value.id;
    if (!session.alive || version !== session.generation) return null;
    session.actor ||= user;
    session.ownedContext ||= s.context.value;
    session.requestId ||= randomUuid();
    if (session.ownedContext !== s.context.value) throw new Error(t(messages.contextChangedOnLoad));
    return user;
  }
  async function syncDetail(user, version, replace) {
    if (!replace && (s.dirty.value || state.saved.value)) return true;
    const entity = state.id.value ? await options.repo.adminDetail(state.id.value) : null;
    if (!s.owns(user, version)) return false;
    if (entity) accept(entity);
    return true;
  }
  async function load(replace = false) {
    const version = ++session.generation;
    state.loading.value = true;
    state.error.value = "";
    try {
      const user = await claim(version);
      if (user === null) return;
      readRecordRecovery(s);
      if (!await syncDetail(user, version, replace) || !s.owns(user, version)) return;
      state.ready.value = true;
    } catch (cause) {
      if (session.alive && version === session.generation) state.error.value = cause instanceof Error ? cause.message : t(messages.loadFailed);
    } finally {
      if (session.alive && version === session.generation) state.loading.value = false;
    }
  }
  return { load };
}
function useAdminRecordEditor(options) {
  const session = createRecordSession(options);
  const persistence = createRecordPersistence(session);
  const { load } = createRecordLoader(session, persistence.accept);
  const { save } = createRecordSave(session, persistence);
  const actions = createRecordActions(session, persistence, load);
  useRecordLifecycle(session, persistence, load);
  const { change, reload, restoreRecovery, discardRecovery, mergeConflict } = actions;
  return {
    ...session.state,
    dirty: session.dirty,
    change,
    save,
    reload,
    restoreRecovery,
    discardRecovery,
    persistLocal: persistence.persistLocal,
    mergeConflict
  };
}

export { useAdminRecordEditor as u };
//# sourceMappingURL=useAdminRecordEditor-Dww_Pc9L.mjs.map
