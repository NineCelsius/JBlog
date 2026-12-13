import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, C as ClientOnly, i as useAdminApi, b as useCurrentUser, d as useNuxtApp, a0 as useSiteSettings, f as useState, k as useRoute, e as currentTranslate, g as randomUuid, o as onBeforeRouteLeave, $ as $fetch, j as useToast, n as invalidatePublicReads, p as clearNuxtData } from '../virtual/entry.mjs';
import { P as PageHeader_default } from './PageHeader-DWpjTgST.mjs';
import { a as apiErrorMessage } from './apiError-ow5lDKtu.mjs';
import { defineComponent, mergeProps, unref, ref, watch, shallowRef, useSSRContext } from 'vue';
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

function createBackupState() {
  return {
    pending: ref(false),
    guarded: ref(false),
    error: ref(""),
    mediaIncluded: ref(true),
    file: shallowRef(null),
    strategy: ref("skip"),
    includeSettings: ref(false),
    requestId: ref(""),
    job: ref(null),
    acknowledgement: ref("")
  };
}
function createBackupSession() {
  const app = useNuxtApp();
  const auth = useCurrentUser();
  const api = useAdminApi();
  const site = useSiteSettings();
  const pageContext = useState("page-content-context", () => "");
  const route = useRoute();
  const toast = useToast();
  const { t } = useI18n();
  const state = createBackupState();
  const translate = currentTranslate();
  const recent = ref([]);
  const recentError = ref("");
  const selections = /* @__PURE__ */ new Map();
  const session = {
    alive: true,
    generation: 0,
    operation: 0,
    recentVersion: 0,
    changingActor: false,
    identityInitialized: !!auth.currentUser.value,
    selectionActor: auth.currentUser.value?.id,
    jobOwner: null
  };
  const ownershipMessage = () => t("admin-system.backup.ownershipChanged");
  const captureOwner = () => ({
    actor: auth.currentUser.value?.id,
    context: pageContext.value,
    generation: session.generation
  });
  const owns = (owner) => session.alive && owner.generation === session.generation && owner.actor === auth.currentUser.value?.id && owner.context === pageContext.value;
  const ownershipError = () => Object.assign(new Error(ownershipMessage()), {
    statusCode: 409,
    ownershipChanged: true
  });
  function assertOwner(owner) {
    if (!owns(owner)) throw ownershipError();
  }
  function detail(cause, fallbackKey) {
    if (cause?.ownershipChanged) return ownershipMessage();
    return apiErrorMessage(cause, fallbackKey, { t });
  }
  return {
    ...state,
    app,
    auth,
    api,
    site,
    pageContext,
    route,
    toast,
    t,
    translate,
    recent,
    recentError,
    selections,
    session,
    ownershipMessage,
    captureOwner,
    owns,
    ownershipError,
    assertOwner,
    detail
  };
}
async function authenticated(s, owner, send2, refreshUnauthorized = true) {
  const restored = await s.auth.restore();
  const actor = s.auth.currentUser.value?.id;
  if (!s.session.alive || s.pageContext.value !== owner.context || owner.actor && (actor !== owner.actor || s.session.generation !== owner.generation)) throw s.ownershipError();
  if (!restored || !actor) throw new Error("\u8BF7\u91CD\u65B0\u767B\u5F55\u540E\u91CD\u8BD5");
  owner.actor = actor;
  owner.generation = s.session.generation;
  const attempt = async () => {
    s.assertOwner(owner);
    const value = await send2({
      ...s.auth.accessToken.value ? { Authorization: `Bearer ${s.auth.accessToken.value}` } : {},
      ...owner.context ? { "X-Content-Context": owner.context } : {}
    });
    s.assertOwner(owner);
    return value;
  };
  try {
    return await attempt();
  } catch (cause) {
    if (refreshUnauthorized && cause?.statusCode === 401) {
      s.assertOwner(owner);
      const refreshed = await s.auth.refresh();
      s.assertOwner(owner);
      if (refreshed) return attempt();
    }
    throw cause;
  }
}
function begin(s, sideEffect = true) {
  s.pending.value = true;
  s.guarded.value = sideEffect;
  s.error.value = "";
  return {
    owner: s.captureOwner(),
    version: ++s.session.operation
  };
}
async function fail(s, cause, fallbackKey, { owner, version }) {
  let message = s.detail(cause, fallbackKey);
  const blob = cause?.data;
  if (blob instanceof Blob && s.owns(owner)) try {
    const parsed = JSON.parse(await blob.text());
    if (typeof parsed.message === "string") message = parsed.message;
  } catch {
  }
  if (s.session.alive && version === s.session.operation) s.error.value = s.owns(owner) ? message : s.ownershipMessage();
}
function finish(s, version) {
  if (s.session.alive && version === s.session.operation) s.pending.value = s.guarded.value = false;
}
function resetJob(s) {
  s.job.value = null;
  s.session.jobOwner = null;
  s.acknowledgement.value = "";
}
async function exportPackage(s) {
  if (s.pending.value) return;
  const { owner, version } = begin(s);
  const body = { mediaIncluded: s.mediaIncluded.value };
  try {
    const response = await authenticated(s, owner, (headers) => $fetch.raw("/api/v1/admin/backup/export", {
      method: "POST",
      body,
      headers,
      credentials: "include",
      responseType: "blob",
      retry: 0,
      timeout: 12e4
    }));
    s.assertOwner(owner);
    if (!response._data) throw new Error("\u4E0B\u8F7D\u5185\u5BB9\u4E3A\u7A7A");
    const url = URL.createObjectURL(response._data);
    const anchor = (void 0).createElement("a");
    anchor.href = url;
    anchor.download = /filename="([^"]+)"/.exec(response.headers.get("content-disposition") ?? "")?.[1] ?? "blog-content.json";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
    s.toast.success(s.t("admin-system.backup.downloadStarted"));
  } catch (cause) {
    await fail(s, cause, "admin-system.backup.exportFailed", {
      owner,
      version
    });
  } finally {
    finish(s, version);
  }
}
function choose(s, selected) {
  if (s.pending.value) return;
  if (selected && (selected.size > 52428800 || !selected.name.toLowerCase().endsWith(".json"))) {
    s.error.value = s.t("admin-system.backup.fileInvalid");
    return;
  }
  s.file.value = selected;
  s.session.selectionActor = s.auth.currentUser.value?.id;
  s.requestId.value = selected ? randomUuid() : "";
  resetJob(s);
  s.error.value = "";
}
async function loadRecentFor(s, owner) {
  const version = ++s.session.recentVersion;
  s.recentError.value = "";
  try {
    const values = await authenticated(s, owner, () => s.api("/admin/backup/imports"), false);
    if (version === s.session.recentVersion && s.owns(owner)) s.recent.value = values;
  } catch {
    if (s.session.alive && version === s.session.recentVersion && s.owns(owner)) s.recentError.value = s.t("admin-system.backup.recentFailed");
  }
}
var IMPORT_ACKNOWLEDGEMENT = "\u5BFC\u5165\u4E3A\u65B0\u8349\u7A3F";
function importAcknowledgement(input, t) {
  return input === t("admin-system.maintenance.job.acknowledgementPhrase") ? IMPORT_ACKNOWLEDGEMENT : null;
}
async function accept(s, value, owner) {
  s.assertOwner(owner);
  if (value.completed) invalidatePublicReads(s.app);
  s.job.value = value;
  s.session.jobOwner = { ...owner };
  if (value.completed && value.result?.settings) {
    await s.site.refresh();
    s.assertOwner(owner);
  }
  await loadRecentFor(s, owner);
  s.assertOwner(owner);
}
async function preview(s) {
  if (s.pending.value || !s.file.value) return;
  const { owner, version } = begin(s);
  const selected = s.file.value, ticket = s.requestId.value, selectedStrategy = s.strategy.value, settings = s.includeSettings.value;
  const form = new FormData();
  form.append("file", selected, selected.name);
  form.append("requestId", ticket);
  form.append("strategy", selectedStrategy);
  form.append("includeSettings", String(settings));
  try {
    const value = await authenticated(s, owner, (headers) => $fetch("/api/v1/admin/backup/imports/preview", {
      method: "POST",
      body: form,
      headers,
      credentials: "include",
      retry: 0,
      timeout: 12e4
    }));
    s.assertOwner(owner);
    if (s.requestId.value !== ticket || s.file.value !== selected) throw new Error("\u5BFC\u5165\u9009\u9879\u5DF2\u53D8\u5316\uFF0C\u8BF7\u67E5\u8BE2\u539F\u7968\u636E\u540E\u91CD\u65B0\u6838\u5BF9");
    s.acknowledgement.value = "";
    await accept(s, value.data, owner);
  } catch (cause) {
    await fail(s, cause, "admin-system.backup.previewFailed", {
      owner,
      version
    });
  } finally {
    finish(s, version);
  }
}
async function read(s, ticket) {
  if (!ticket || s.pending.value) return;
  const { owner, version } = begin(s, false);
  try {
    await accept(s, await authenticated(s, owner, () => s.api(`/admin/backup/imports/${ticket}`), false), owner);
  } catch (cause) {
    await fail(s, cause, "admin-system.backup.readFailed", {
      owner,
      version
    });
  } finally {
    finish(s, version);
  }
}
async function submitTicket(s, request) {
  const { owner, version } = begin(s);
  if (request.clearAcknowledgement) s.acknowledgement.value = "";
  const options = request.body ? {
    method: "POST",
    body: request.body
  } : { method: "POST" };
  try {
    s.assertOwner(request.expected);
    await accept(s, await authenticated(s, owner, () => s.api(request.path, {
      ...options,
      timeout: 12e4
    }), false), owner);
    request.after?.(owner);
  } catch (cause) {
    await fail(s, cause, request.fallbackKey, {
      owner,
      version
    });
  } finally {
    finish(s, version);
  }
}
async function repreview(s) {
  if (!s.job.value || s.pending.value || !s.session.jobOwner) return;
  await submitTicket(s, {
    expected: s.session.jobOwner,
    path: `/admin/backup/imports/${s.job.value.ticket}/repreview`,
    clearAcknowledgement: true,
    fallbackKey: "admin-system.backup.repreviewFailed"
  });
}
async function execute(s) {
  const confirmed = importAcknowledgement(s.acknowledgement.value, s.translate);
  if (!s.job.value || s.pending.value || !s.session.jobOwner || !confirmed) return;
  await submitTicket(s, {
    expected: s.session.jobOwner,
    path: `/admin/backup/imports/${s.job.value.ticket}/execute`,
    body: {
      acknowledgement: confirmed,
      confirmation: s.job.value.confirmation
    },
    clearAcknowledgement: false,
    fallbackKey: "admin-system.backup.executeFailed",
    after: (owner) => {
      s.assertOwner(owner);
      if (s.job.value?.completed) {
        s.toast.success(s.t("admin-system.backup.executeSucceeded"));
        clearNuxtData((key) => key.startsWith("post-") || key.startsWith("article-"));
      }
    }
  });
}
function saveSelection(s, actor, previousActor) {
  if (actor === previousActor || !previousActor) return;
  s.selections.set(previousActor, {
    file: s.file.value,
    requestId: s.requestId.value,
    strategy: s.strategy.value,
    includeSettings: s.includeSettings.value
  });
}
function restoreSelection(s, actor, initialRestore) {
  const prior = actor ? s.selections.get(actor) : void 0;
  s.session.changingActor = true;
  if (!(initialRestore && s.file.value && !s.session.selectionActor)) {
    s.file.value = prior?.file ?? null;
    s.requestId.value = prior?.requestId ?? "";
    s.strategy.value = prior?.strategy ?? "skip";
    s.includeSettings.value = prior?.includeSettings ?? false;
  }
  s.session.selectionActor = actor;
  s.session.changingActor = false;
}
function switchIdentity(s, [actor, context], [previousActor, previousContext]) {
  const initialRestore = !s.session.identityInitialized && !previousActor && !!actor;
  s.session.identityInitialized ||= !!actor;
  saveSelection(s, actor, previousActor);
  if (!initialRestore) s.session.generation++;
  s.session.recentVersion++;
  if (!initialRestore) s.pending.value = s.guarded.value = false;
  s.job.value = null;
  s.session.jobOwner = null;
  s.acknowledgement.value = "";
  s.recent.value = [];
  s.recentError.value = "";
  if (actor !== previousActor) restoreSelection(s, actor, initialRestore);
  if (previousActor || context !== previousContext) s.error.value = s.ownershipMessage();
}
function useBackupLifecycle(s, actions) {
  watch([s.strategy, s.includeSettings], () => {
    if (!s.session.changingActor && s.file.value) {
      s.requestId.value = randomUuid();
      resetJob(s);
    }
  }, { flush: "sync" });
  watch([() => s.auth.currentUser.value?.id, s.pageContext], (current, previous) => switchIdentity(s, current, previous), { flush: "sync" });
  onBeforeRouteLeave(() => !s.guarded.value || (void 0).confirm(s.t("admin-system.backup.leaveConfirm")));
}
function useContentBackup() {
  const s = createBackupSession();
  const readTicket = (ticket = s.job.value?.ticket || s.requestId.value) => read(s, ticket);
  useBackupLifecycle(s);
  return {
    pending: s.pending,
    error: s.error,
    mediaIncluded: s.mediaIncluded,
    file: s.file,
    strategy: s.strategy,
    includeSettings: s.includeSettings,
    requestId: s.requestId,
    job: s.job,
    acknowledgement: s.acknowledgement,
    recent: s.recent,
    recentError: s.recentError,
    exportPackage: () => exportPackage(s),
    choose: (selected) => choose(s, selected),
    preview: () => preview(s),
    read: readTicket,
    repreview: () => repreview(s),
    execute: () => execute(s),
    loadRecent: () => loadRecentFor(s, s.captureOwner())
  };
}
function useMaintenanceDiagnostics() {
  const api = useAdminApi();
  useCurrentUser();
  const { t } = useI18n();
  const pending = ref(false);
  const error = ref("");
  const data = ref(null);
  const media = ref(null);
  async function load() {
    if (pending.value) return;
    pending.value = true;
    error.value = "";
    try {
      data.value = await api("/admin/maintenance/diagnostics");
    } catch {
      error.value = t("admin-system.maintenance.diagnostics.loadFailed");
    } finally {
      pending.value = false;
    }
  }
  async function checkMedia() {
    if (pending.value) return;
    pending.value = true;
    error.value = "";
    media.value = null;
    try {
      media.value = await api("/admin/maintenance/media-check", {
        method: "POST",
        timeout: 12e4
      });
    } catch {
      error.value = t("admin-system.maintenance.diagnostics.mediaFailed");
    } finally {
      pending.value = false;
    }
  }
  return {
    pending,
    error,
    data,
    media,
    load,
    checkMedia
  };
}
var maintenance_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "maintenance",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-system.maintenance.title"),
      robots: "noindex, nofollow"
    });
    useContentBackup();
    useMaintenanceDiagnostics();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminPageHeader = PageHeader_default;
      const _component_ClientOnly = ClientOnly;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "maintenance" }, _attrs))} data-v-1075565e>`);
      _push(ssrRenderComponent(_component_AdminPageHeader, { title: unref(t)("admin-system.maintenance.title") }, null, _parent));
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup = maintenance_vue_vue_type_script_setup_true_lang_default.setup;
maintenance_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/maintenance.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var maintenance_default = /* @__PURE__ */ _plugin_vue_export_helper_default(maintenance_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1075565e"]]);

export { maintenance_default as default };
//# sourceMappingURL=maintenance-6T4_b_QE.mjs.map
