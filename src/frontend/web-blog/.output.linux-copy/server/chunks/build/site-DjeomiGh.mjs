import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, h as useRuntimeConfig, C as ClientOnly, i as useAdminApi, b as useCurrentUser, a0 as useSiteSettings, f as useState, o as onBeforeRouteLeave, j as useToast, a2 as defaultSiteSettings } from '../virtual/entry.mjs';
import { p as publicAbout, e as emptyAbout, a as aboutSectionLabelKeys, b as aboutSectionLabel, A as ABOUT_SECTION_KINDS } from './settings-BdavWLD5.mjs';
import { a as apiErrorMessage } from './apiError-ow5lDKtu.mjs';
import { u as useAdminSaveShortcut } from './useAdminSaveShortcut-F2s-zPHw.mjs';
import { defineComponent, ref, mergeProps, unref, watch, computed, toRaw, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderComponent } from 'vue/server-renderer';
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

function mergeAbout(versions, { choose, equal: equal2, conflicts }) {
  const { base, local, server } = versions;
  const before = base ?? emptyAbout(), input = local ?? emptyAbout(), latest = server ?? emptyAbout();
  const sections = /* @__PURE__ */ new Map();
  for (const kind of ABOUT_SECTION_KINDS) {
    const section = choose(before.sections.find((item) => item.kind === kind), input.sections.find((item) => item.kind === kind), latest.sections.find((item) => item.kind === kind), `about.${kind}`);
    if (section) sections.set(kind, section);
  }
  const common = before.sections.map((section) => section.kind).filter((kind) => input.sections.some((item) => item.kind === kind) && latest.sections.some((item) => item.kind === kind));
  const order = (items) => items.map((section) => section.kind).filter((kind) => common.includes(kind));
  const localReordered = !equal2(order(before.sections), order(input.sections));
  if (localReordered && !equal2(order(before.sections), order(latest.sections)) && !equal2(order(input.sections), order(latest.sections))) conflicts.push("about.sections.order");
  const ordered = [
    ...localReordered ? input.sections : latest.sections,
    ...input.sections,
    ...latest.sections
  ];
  const en = choose(before.en, input.en, latest.en, "about.en");
  const showSiteInfo = choose(before.showSiteInfo, input.showSiteInfo, latest.showSiteInfo, "about.showSiteInfo");
  const support = choose(before.support, input.support, latest.support, "about.support");
  return {
    visible: choose(before.visible, input.visible, latest.visible, "about.visible"),
    introduction: choose(before.introduction, input.introduction, latest.introduction, "about.introduction"),
    sections: [...new Set(ordered.map((section) => section.kind))].flatMap((kind) => sections.has(kind) ? [sections.get(kind)] : []),
    ...en ? { en } : {},
    ...showSiteInfo !== void 0 ? { showSiteInfo } : {},
    ...support ? { support } : {}
  };
}
var text = (value, max) => typeof value === "string" && value.length <= max;
var optional = (value, check) => value === void 0 || check(value);
function isItem(entry) {
  return !!entry && typeof entry.visible === "boolean" && text(entry.title, 120) && text(entry.period, 80) && text(entry.detail, 1e3) && optional(entry.url, (url) => text(url, 500)) && optional(entry.en, (en) => !!en && text(en.title, 120) && text(en.period, 80) && text(en.detail, 1e3));
}
function isSupport(support) {
  return !!support && typeof support.visible === "boolean" && text(support.message, 300) && optional(support.messageEn, (message) => text(message, 300)) && Array.isArray(support.methods) && support.methods.length <= 6 && support.methods.every((method) => !!method && text(method.label, 40) && text(method.url, 500) && text(method.image, 1e3));
}
function isAboutSettings(about) {
  if (about === void 0) return true;
  return !!about && typeof about.visible === "boolean" && text(about.introduction, 5e3) && optional(about.en, (en) => !!en && text(en.introduction, 5e3)) && optional(about.showSiteInfo, (value) => typeof value === "boolean") && optional(about.support, (support) => isSupport(support)) && Array.isArray(about.sections) && about.sections.length <= ABOUT_SECTION_KINDS.length && new Set(about.sections.map((section) => section?.kind)).size === about.sections.length && about.sections.every((section) => section && Object.hasOwn(aboutSectionLabelKeys, section.kind) && typeof section.visible === "boolean" && optional(section.updatedAt, (value) => text(value, 10)) && Array.isArray(section.items) && section.items.length <= 30 && section.items.every(isItem));
}
var comparable = (value) => {
  if (Array.isArray(value)) return value.map(comparable);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).sort(([left], [right]) => left.localeCompare(right)).map(([key, item]) => [key, comparable(item)]));
  return value;
};
var equal = (left, right) => JSON.stringify(comparable(left)) === JSON.stringify(comparable(right));
var LATER_KEYS = [
  "navigation",
  "footerLinks",
  "quotes",
  "icpNumber",
  "icpUrl",
  "copyright",
  "searchIndexing",
  "presenceExpiresAt",
  "timeZone"
];
var normalizeSiteSettings = (value) => {
  const copy = JSON.parse(JSON.stringify(value));
  for (const key of LATER_KEYS) if (copy[key] === void 0) Object.assign(copy, { [key]: structuredClone(defaultSiteSettings[key]) });
  return {
    ...copy,
    about: JSON.parse(JSON.stringify(value.about ?? emptyAbout()))
  };
};
function sameSiteValues(left, right) {
  const values = ({ revision: _revision, updatedAt: _updatedAt, announcementUpdatedAt: _announcementUpdatedAt, ...value }) => value;
  return equal(values(normalizeSiteSettings(left)), values(normalizeSiteSettings(right)));
}
function mergeSiteSettings(base, local, server) {
  const merged = normalizeSiteSettings(server);
  const conflicts = [];
  const choose = (before, input, latest, path) => {
    if (equal(input, before)) return structuredClone(latest);
    if (!equal(latest, before) && !equal(latest, input)) conflicts.push(path);
    return structuredClone(input);
  };
  for (const key of Object.keys(defaultSiteSettings)) {
    if ([
      "revision",
      "updatedAt",
      "announcementUpdatedAt",
      "about"
    ].includes(key)) continue;
    Object.assign(merged, { [key]: choose(base[key], local[key], server[key], key) });
  }
  merged.about = mergeAbout({
    base: base.about,
    local: local.about,
    server: server.about
  }, {
    choose,
    equal,
    conflicts
  });
  return {
    merged,
    conflicts
  };
}
var shortText = (value, max = 2e3) => typeof value === "string" && value.length <= max;
function isLaterLists(item) {
  const { navigation, footerLinks, quotes } = item;
  if (navigation !== void 0 && !(Array.isArray(navigation) && navigation.length <= 30 && navigation.every((entry) => entry && typeof entry.visible === "boolean" && (entry.type === "route" && shortText(entry.key, 40) || entry.type === "external" && shortText(entry.label) && shortText(entry.url) && typeof entry.newTab === "boolean")))) return false;
  if (footerLinks !== void 0 && !(Array.isArray(footerLinks) && footerLinks.length <= 30 && footerLinks.every((link) => link && shortText(link.label) && shortText(link.url) && typeof link.newTab === "boolean"))) return false;
  return quotes === void 0 || Array.isArray(quotes) && quotes.length <= 100 && quotes.every((quote) => shortText(quote));
}
function isSettings(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const item = value;
  if (Object.keys(item).some((key) => !Object.hasOwn(defaultSiteSettings, key) && key !== "about")) return false;
  for (const key of Object.keys(defaultSiteSettings)) {
    if ([
      "socials",
      "revision",
      "navigation",
      "footerLinks",
      "quotes"
    ].includes(key)) continue;
    if (item[key] === void 0 && LATER_KEYS.includes(key)) continue;
    if (key === "searchIndexing") {
      if (typeof item[key] !== "boolean") return false;
      continue;
    }
    if (typeof item[key] !== "string" || item[key].length > 1e4) return false;
  }
  if (!isLaterLists(item)) return false;
  if (!Number.isSafeInteger(item.revision) || item.revision < 0 || !Array.isArray(item.socials) || item.socials.length > 8) return false;
  if (!item.socials.every((social) => social && [
    "label",
    "href",
    "icon"
  ].every((key) => typeof social[key] === "string" && social[key].length <= 2e3))) return false;
  return isAboutSettings(item.about);
}
function parseSiteSettingsRecovery(raw) {
  if (raw.length > 2e6) return null;
  try {
    const value = JSON.parse(raw);
    const baseline = typeof value.baseline === "string" ? JSON.parse(value.baseline) : value.baseline;
    if (value.version !== void 0 && value.version !== 1 || !isSettings(value.draft) || !isSettings(baseline)) return null;
    const copy = (entry) => {
      if (!entry) return null;
      const candidate = entry;
      if (!isSettings(candidate.draft) || !isSettings(candidate.base)) throw new Error("\u6062\u590D\u5185\u5BB9\u4E0D\u5B8C\u6574");
      return {
        draft: normalizeSiteSettings(candidate.draft),
        base: normalizeSiteSettings(candidate.base)
      };
    };
    return {
      version: 1,
      draft: normalizeSiteSettings(value.draft),
      baseline: normalizeSiteSettings(baseline),
      preserved: copy(value.preserved),
      submission: copy(value.submission)
    };
  } catch {
    return null;
  }
}
var SITE_EDITOR_I18N = "admin-system.site.editor";
var FIELDS = [
  "name",
  "description",
  "ownerName",
  "ownerTitle",
  "avatar",
  "avatarAlt",
  "seoTitle",
  "seoDescription",
  "searchIndexing",
  "announcement",
  "socials",
  "presenceLabel",
  "presenceSignature",
  "launchedAt",
  "presenceStatus",
  "presenceExpiresAt",
  "timeZone",
  "navigation",
  "footerLinks",
  "quotes",
  "icpNumber",
  "icpUrl",
  "copyright"
];
function siteConflictLabels(paths, t) {
  const S = SITE_EDITOR_I18N;
  const labels = {
    ...Object.fromEntries(FIELDS.map((field) => [field, t(`${S}.fields.${field}`)])),
    "about.visible": t(`${S}.fields.aboutVisible`),
    "about.introduction": t(`${S}.fields.aboutIntroduction`),
    "about.sections.order": t(`${S}.fields.aboutOrder`),
    "about.en": t(`${S}.fields.aboutEnglish`),
    "about.showSiteInfo": t(`${S}.fields.aboutSiteInfo`),
    "about.support": t(`${S}.fields.aboutSupport`),
    ...Object.fromEntries(Object.keys(aboutSectionLabelKeys).map((kind) => [`about.${kind}`, t(`${S}.fields.aboutSection`, { section: aboutSectionLabel(kind, t) })]))
  };
  return paths.map((path) => labels[path] ?? t(`${S}.fields.fallback`)).join(t(`${S}.fields.separator`));
}
function createSiteEditorState() {
  const ready = ref(false);
  const draft = ref(null);
  const conflict = ref(null);
  const historical = ref(null);
  const preserved = ref(null);
  const preservedBase = ref(null);
  const submission = ref(null);
  const pending = ref(false);
  const error = ref("");
  const baseline = ref("");
  return {
    ready,
    draft,
    conflict,
    historical,
    preserved,
    preservedBase,
    submission,
    pending,
    error,
    baseline,
    history: ref([]),
    historyPage: ref(1),
    historyTotal: ref(0),
    historyPending: ref(false),
    historyError: ref(""),
    dirty: computed(() => !!draft.value && JSON.stringify(draft.value) !== baseline.value)
  };
}
function createSiteEditorSession() {
  const api = useAdminApi();
  const auth = useCurrentUser();
  const publicSite = useSiteSettings();
  const toast = useToast();
  const { t } = useI18n();
  const context = useState("page-content-context", () => "");
  const state = createSiteEditorState();
  const session = {
    actor: "",
    ownedContext: "",
    generation: 0,
    alive: true,
    unreadableRecovery: false
  };
  const owns = (version) => session.alive && session.generation === version && session.actor === auth.currentUser.value?.id && session.ownedContext === context.value;
  const recoveryKey = () => `blog-site-settings:${session.actor}:${session.ownedContext}`;
  const clone = (value) => structuredClone(toRaw(value));
  const s = {
    ...state,
    api,
    auth,
    publicSite,
    toast,
    t,
    context,
    session,
    owns,
    recoveryKey,
    clone
  };
  const persist = () => persistSiteRecovery();
  function accept(value) {
    const normalized = normalizeSiteSettings(value);
    state.draft.value = normalized;
    state.baseline.value = JSON.stringify(normalized);
    state.conflict.value = null;
    publicSite.accept({
      ...clone(normalized),
      about: publicAbout(normalized.about)
    });
  }
  return {
    ...s,
    persist,
    accept
  };
}
function persistSiteRecovery(s) {
}
function createSiteEditorLoader(s) {
  const { api, auth, session, owns, t } = s;
  function readRecovery() {
    try {
      const raw = sessionStorage.getItem(s.recoveryKey());
      if (!raw || !s.draft.value) return;
      const value = parseSiteSettingsRecovery(raw);
      if (!value) {
        session.unreadableRecovery = true;
        s.error.value = t(`${SITE_EDITOR_I18N}.recoveryInvalid`);
        return;
      }
      const copy = !sameSiteValues(value.draft, value.baseline) ? {
        draft: value.draft,
        base: value.baseline
      } : value.preserved;
      s.preserved.value = copy?.draft ?? null;
      s.preservedBase.value = copy?.base ?? null;
      s.submission.value = value.submission;
      if (s.submission.value) s.error.value = t(`${SITE_EDITOR_I18N}.submissionPendingOnLoad`);
    } catch {
      s.error.value = t(`${SITE_EDITOR_I18N}.recoveryUnreadable`);
    }
  }
  async function load() {
    if (!session.alive || s.pending.value) return;
    s.persist();
    const version = ++session.generation;
    s.ready.value = false;
    s.historyPending.value = false;
    s.pending.value = true;
    s.error.value = "";
    session.unreadableRecovery = false;
    try {
      if (!await auth.restore()) throw new Error("\u8BF7\u5148\u767B\u5F55");
      if (!session.alive || version !== session.generation) return;
      session.actor = auth.currentUser.value.id;
      session.ownedContext = s.context.value;
      const value = await api("/admin/site");
      if (!owns(version)) return;
      s.accept(value);
      readRecovery();
      s.ready.value = true;
    } catch {
      if (session.alive && version === session.generation) s.error.value = t(`${SITE_EDITOR_I18N}.loadFailed`);
    } finally {
      if (session.alive && version === session.generation) s.pending.value = false;
    }
  }
  return {
    load,
    ...createSiteHistoryLoader(s)
  };
}
function createSiteHistoryLoader(s) {
  const { api, session, owns, t, historyPending, historyError } = s;
  async function loadHistory(page = s.historyPage.value) {
    if (historyPending.value || !s.ready.value || !owns(session.generation)) return;
    const version = session.generation;
    historyPending.value = true;
    historyError.value = "";
    try {
      const result = await api("/admin/site/revisions", { query: { page } });
      if (!owns(version)) return;
      s.history.value = result.items;
      s.historyTotal.value = result.total;
      s.historyPage.value = page;
    } catch {
      if (owns(version)) historyError.value = t(`${SITE_EDITOR_I18N}.historyFailed`);
    } finally {
      if (owns(version)) historyPending.value = false;
    }
  }
  async function inspect(revision) {
    if (historyPending.value || !s.ready.value || !owns(session.generation)) return;
    const version = session.generation;
    historyPending.value = true;
    historyError.value = "";
    try {
      const value = await api(`/admin/site/revisions/${revision}`);
      if (owns(version)) s.historical.value = {
        ...value,
        about: value.about ?? emptyAbout()
      };
    } catch {
      if (owns(version)) historyError.value = t(`${SITE_EDITOR_I18N}.revisionFailed`);
    } finally {
      if (owns(version)) historyPending.value = false;
    }
  }
  return {
    loadHistory,
    inspect
  };
}
function createSiteEditorSaver(s, loadHistory) {
  const { api, owns, session, clone, t, draft, submission, pending, error } = s;
  async function readConflict(version) {
    try {
      const latest = await api("/admin/site");
      if (owns(version)) s.conflict.value = latest;
    } catch {
      if (owns(version)) error.value += t(`${SITE_EDITOR_I18N}.latestFailedSuffix`);
    }
  }
  async function writeFailed(cause, version) {
    const status = cause.statusCode;
    if (status && status >= 400 && status < 500 && status !== 408) submission.value = null;
    error.value = submission.value ? t(`${SITE_EDITOR_I18N}.submissionUnconfirmed`) : apiErrorMessage(cause, `${SITE_EDITOR_I18N}.saveFailed`, { t });
    if (status === 409) await readConflict(version);
    s.persist();
  }
  async function write(path, method, body, expected) {
    if (pending.value || submission.value || s.conflict.value || !s.ready.value || !draft.value) return;
    if (!owns(session.generation)) return;
    const version = session.generation;
    const input = clone(draft.value);
    submission.value = {
      draft: clone(expected),
      base: JSON.parse(s.baseline.value)
    };
    s.persist();
    pending.value = true;
    error.value = "";
    try {
      const value = await api(path, {
        method,
        body
      });
      if (!owns(version)) return;
      const current = clone(draft.value);
      s.accept(value);
      draft.value = mergeSiteSettings(input, current, clone(draft.value)).merged;
      submission.value = null;
      s.persist();
      s.toast.success(t(`${SITE_EDITOR_I18N}.saved`));
      await loadHistory(1);
    } catch (cause) {
      if (!owns(version)) return;
      await writeFailed(cause, version);
    } finally {
      if (owns(version)) pending.value = false;
    }
  }
  async function save() {
    if (!draft.value) return;
    const { updatedAt: _updatedAt, announcementUpdatedAt: _announcementUpdatedAt, ...body } = draft.value;
    await write("/admin/site", "PATCH", body, clone(draft.value));
  }
  return {
    write,
    save,
    checkSubmission: createSubmissionCheck(s)
  };
}
function createSubmissionCheck(s) {
  const { api, owns, session, clone, t, draft, submission, preserved, error } = s;
  function confirmSubmission(latest) {
    const current = clone(draft.value);
    const sent = clone(submission.value.draft);
    const prior = clone(submission.value.base);
    s.accept(latest);
    if (preserved.value && sameSiteValues(preserved.value, sent)) {
      preserved.value = null;
      s.preservedBase.value = null;
    }
    if (!sameSiteValues(current, prior) && !sameSiteValues(current, latest)) draft.value = mergeSiteSettings(sent, current, clone(draft.value)).merged;
    error.value = t(`${SITE_EDITOR_I18N}.submissionConfirmed`);
  }
  return async function checkSubmission() {
    if (!submission.value || s.pending.value || !s.ready.value || !owns(session.generation)) return;
    const version = session.generation;
    s.pending.value = true;
    try {
      const latest = await api("/admin/site");
      if (!owns(version)) return;
      if (sameSiteValues(submission.value.draft, latest)) confirmSubmission(latest);
      else {
        s.conflict.value = normalizeSiteSettings(latest);
        error.value = t(`${SITE_EDITOR_I18N}.submissionDiffers`);
      }
      submission.value = null;
      s.persist();
    } catch {
      if (owns(version)) error.value = t(`${SITE_EDITOR_I18N}.submissionStillUnknown`);
    } finally {
      if (owns(version)) s.pending.value = false;
    }
  };
}
function createSiteEditorActions(s, write) {
  const { owns, session, clone, draft, historical, preserved, preservedBase, pending, submission } = s;
  function keepDirtyDraft() {
    if (s.dirty.value) {
      preserved.value = clone(draft.value);
      preservedBase.value = JSON.parse(s.baseline.value);
    }
  }
  function loadHistorical() {
    if (!historical.value || !draft.value || pending.value || submission.value || !owns(session.generation)) return;
    keepDirtyDraft();
    draft.value = {
      ...clone(historical.value),
      revision: draft.value.revision,
      updatedAt: draft.value.updatedAt
    };
    historical.value = null;
  }
  async function restoreHistorical() {
    if (!historical.value || !draft.value || pending.value || submission.value || !owns(session.generation)) return;
    if (!(void 0).confirm(s.t(`admin-system.site.editor.restoreConfirm`, { revision: historical.value.revision }))) return;
    keepDirtyDraft();
    await write(`/admin/site/revisions/${historical.value.revision}/restore`, "POST", { revision: draft.value.revision }, {
      ...clone(historical.value),
      revision: draft.value.revision
    });
  }
  return {
    loadHistorical,
    restoreHistorical,
    ...createSiteMergeActions(s)
  };
}
function createSiteMergeActions(s) {
  const { owns, session, clone, t, draft, conflict, preserved, preservedBase, pending, submission } = s;
  function mergeConflict() {
    if (!conflict.value || !draft.value || pending.value || submission.value || !owns(session.generation)) return;
    const result = mergeSiteSettings(JSON.parse(s.baseline.value), clone(draft.value), clone(conflict.value));
    if (result.conflicts.length && !(void 0).confirm(t(`admin-system.site.editor.mergeConfirm`, { fields: siteConflictLabels(result.conflicts, t) }))) return;
    s.baseline.value = JSON.stringify(conflict.value);
    draft.value = result.merged;
    conflict.value = null;
    s.error.value = t(`${SITE_EDITOR_I18N}.merged`);
    s.persist();
  }
  function recoverPreserved() {
    if (!preserved.value || !preservedBase.value || !draft.value || pending.value || submission.value) return;
    if (!s.ready.value || !owns(session.generation)) return;
    const current = clone(draft.value);
    const result = mergeSiteSettings(clone(preservedBase.value), clone(preserved.value), current);
    if (result.conflicts.length && !(void 0).confirm(t(`admin-system.site.editor.recoverConfirm`, { fields: siteConflictLabels(result.conflicts, t) }))) return;
    draft.value = result.merged;
    preserved.value = current;
    preservedBase.value = JSON.parse(s.baseline.value);
    s.persist();
  }
  return {
    mergeConflict,
    recoverPreserved
  };
}
function resetForContextChange(s) {
  const { session } = s;
  s.persist();
  session.generation++;
  s.ready.value = false;
  s.pending.value = false;
  s.historyPending.value = false;
  s.draft.value = null;
  s.conflict.value = null;
  s.historical.value = null;
  s.preserved.value = null;
  s.history.value = [];
  s.submission.value = null;
  s.preservedBase.value = null;
  s.baseline.value = "";
  session.actor = "";
  session.ownedContext = "";
  session.unreadableRecovery = false;
  s.error.value = s.t(`${SITE_EDITOR_I18N}.contextChanged`);
}
function useSiteEditorLifecycle(s, { load, loadHistory }) {
  const { session, auth, dirty, pending, t } = s;
  watch(s.draft, () => {
    if (s.ready.value) s.persist();
  }, {
    deep: true,
    flush: "sync"
  });
  watch([() => auth.currentUser.value?.id, s.context], () => {
    if (!session.actor || session.actor === auth.currentUser.value?.id && session.ownedContext === s.context.value) return;
    resetForContextChange(s);
  }, { flush: "sync" });
  onBeforeRouteLeave(() => !pending.value && (!dirty.value || (void 0).confirm(t(`admin-system.site.editor.leaveConfirm`))));
}
function useSiteSettingsEditor() {
  const s = createSiteEditorSession();
  const { load, loadHistory, inspect } = createSiteEditorLoader(s);
  const { write, save, checkSubmission } = createSiteEditorSaver(s, loadHistory);
  const { loadHistorical, restoreHistorical, mergeConflict, recoverPreserved } = createSiteEditorActions(s, write);
  useSiteEditorLifecycle(s, {
    load,
    loadHistory
  });
  return {
    draft: s.draft,
    ready: s.ready,
    conflict: s.conflict,
    historical: s.historical,
    preserved: s.preserved,
    submission: s.submission,
    checkSubmission,
    pending: s.pending,
    error: s.error,
    dirty: s.dirty,
    history: s.history,
    historyPage: s.historyPage,
    historyTotal: s.historyTotal,
    historyPending: s.historyPending,
    historyError: s.historyError,
    load,
    save,
    loadHistory,
    inspect,
    loadHistorical,
    restoreHistorical,
    mergeConflict,
    recoverPreserved
  };
}
var site_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "site",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-system.site.page.title"),
      robots: "noindex, nofollow"
    });
    const siteUrl = useRuntimeConfig().public.siteUrl;
    const { draft, pending, error, dirty} = useSiteSettingsEditor();
    ref(false);
    const editorForm = ref(null);
    useAdminSaveShortcut({
      form: editorForm,
      dirty: () => dirty.value
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = ClientOnly;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "admin-site" }, _attrs))} data-v-ee46380d><header class="admin-page-header" data-v-ee46380d><div data-v-ee46380d><h1 data-v-ee46380d>${ssrInterpolate(unref(t)("admin-system.site.page.title"))}</h1><p data-v-ee46380d>${ssrInterpolate(unref(t)("admin-system.site.page.intro"))}</p><p data-v-ee46380d>${ssrInterpolate(unref(t)("admin-system.site.page.siteUrl", { url: unref(siteUrl) }))}</p></div></header>`);
      if (unref(pending)) _push(`<p role="status" data-v-ee46380d>${ssrInterpolate(unref(t)("admin-system.site.page.processing"))}</p>`);
      else _push(`<!---->`);
      if (unref(error)) {
        _push(`<p role="alert" data-v-ee46380d>${ssrInterpolate(unref(error))} `);
        if (!unref(draft)) _push(`<button type="button"${ssrIncludeBooleanAttr(unref(pending)) ? " disabled" : ""} data-v-ee46380d>${ssrInterpolate(unref(t)("admin-system.site.page.retryLoad"))}</button>`);
        else _push(`<!---->`);
        _push(`</p>`);
      } else _push(`<!---->`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup = site_vue_vue_type_script_setup_true_lang_default.setup;
site_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/site.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var site_default = /* @__PURE__ */ _plugin_vue_export_helper_default(site_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ee46380d"]]);

export { site_default as default };
//# sourceMappingURL=site-DjeomiGh.mjs.map
