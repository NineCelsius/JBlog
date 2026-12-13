import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, C as ClientOnly, b as useCurrentUser, d as useNuxtApp, e as currentTranslate, f as useState, o as onBeforeRouteLeave, r as refreshNuxtData } from '../virtual/entry.mjs';
import { r as readEditorRecoveries, e as editorRecoveryKey } from './editorRecoveryStorage-CWeSsviX.mjs';
import { B as BackLink_default } from './BackLink-CaymjbD2.mjs';
import { u as useAdminSaveShortcut } from './useAdminSaveShortcut-F2s-zPHw.mjs';
import { u as useLinkRepository } from './useLinkRepository-CDa85Vfc.mjs';
import { defineComponent, ref, mergeProps, withCtx, createTextVNode, toDisplayString, computed, watch, onScopeDispose, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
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
import './apiError-ow5lDKtu.mjs';

function parseRulesRecovery(raw) {
  if (!raw || raw.length > 15e3) return null;
  try {
    const value = JSON.parse(raw);
    return value.version === 1 && typeof value.context === "string" && value.context.length <= 200 && typeof value.savedAt === "string" && Array.isArray(value.rules) && value.rules.length <= 12 && value.rules.every((rule) => typeof rule === "string" && rule.length <= 300) ? {
      version: 1,
      context: value.context,
      savedAt: value.savedAt,
      rules: [...value.rules]
    } : null;
  } catch {
    return null;
  }
}
function useLinkSettingsEditor() {
  const repo = useLinkRepository(), auth = useCurrentUser(), app = useNuxtApp(), t = currentTranslate(), context = useState("page-content-context", () => "");
  const draft = ref(null), conflict = ref(null), recovery = ref(null), previousRecoveries = ref([]);
  const pending = ref(false), ready = ref(false), error = ref(""), notice = ref(""), baseline = ref("");
  const dirty = computed(() => !!draft.value && JSON.stringify(draft.value.rules) !== baseline.value);
  let actor = "", ownedContext = "", generation = 0, alive = true;
  const prefix = () => `blog-link-rules:${actor}`, key = () => editorRecoveryKey(prefix(), ownedContext);
  function persist() {
  }
  async function load() {
    if (pending.value) return;
    const version = ++generation;
    pending.value = true;
    error.value = "";
    try {
      if (!await auth.restore()) throw new Error(t("admin-media.linkSettings.loginRequired"));
      const user = auth.currentUser.value.id, startedContext = context.value;
      if (!alive || generation !== version) return;
      actor = user;
      ownedContext = startedContext;
      const copies = readEditorRecoveries(sessionStorage, prefix(), ownedContext, parseRulesRecovery);
      recovery.value = copies.current?.value ?? null;
      previousRecoveries.value = copies.previous;
      if (copies.migrationIssue) error.value = t("admin-media.linkSettings.migrationIssue");
      const value = await repo.settings();
      if (!alive || generation !== version || auth.currentUser.value?.id !== user || context.value !== startedContext) return;
      draft.value = value;
      baseline.value = JSON.stringify(value.rules);
      conflict.value = null;
      ready.value = true;
    } catch (cause) {
      if (alive && generation === version) error.value = cause instanceof Error ? cause.message : t("admin-media.linkSettings.loadFailed");
    } finally {
      if (alive && generation === version) pending.value = false;
    }
  }
  async function save() {
    if (!draft.value || pending.value || !ready.value || !dirty.value) return;
    const user = auth.currentUser.value?.id, version = generation;
    if (!user || user !== actor || context.value !== ownedContext) return;
    pending.value = true;
    error.value = "";
    notice.value = "";
    const owns = () => alive && generation === version && auth.currentUser.value?.id === user && context.value === ownedContext;
    try {
      const value = await repo.saveSettings({
        rules: [...draft.value.rules],
        revision: draft.value.revision
      });
      if (!owns()) return;
      draft.value = value;
      baseline.value = JSON.stringify(value.rules);
      conflict.value = null;
      recovery.value = null;
      try {
        sessionStorage.removeItem(key());
      } catch {
        error.value = t("admin-media.linkSettings.recoveryNotRemoved");
      }
      notice.value = t("admin-media.linkSettings.saved");
      app.runWithContext(() => refreshNuxtData("links-metadata"));
    } catch (cause) {
      if (!owns()) return;
      error.value = cause instanceof Error ? cause.message : t("admin-media.linkSettings.saveFailed");
      if (cause.statusCode === 409) try {
        const latest = await repo.settings();
        if (owns()) conflict.value = latest;
      } catch {
      }
    } finally {
      if (owns()) pending.value = false;
    }
  }
  function restore() {
    if (draft.value && recovery.value && ready.value && !pending.value && recovery.value.context === ownedContext) {
      draft.value.rules = [...recovery.value.rules];
      recovery.value = null;
    }
  }
  function merge() {
    if (draft.value && conflict.value && !pending.value) {
      draft.value.revision = conflict.value.revision;
      conflict.value = null;
      notice.value = t("admin-media.linkSettings.merged");
    }
  }
  watch(draft, persist, { deep: true });
  watch(() => auth.currentUser.value?.id, (next) => {
    if (actor && next !== actor) {
      generation++;
      pending.value = false;
      ready.value = false;
      if (next) {
        draft.value = null;
        recovery.value = null;
        previousRecoveries.value = [];
        conflict.value = null;
        actor = "";
        load();
      }
    } else if (next && !ready.value && !pending.value) {
      if (draft.value && ownedContext === context.value) ready.value = true;
      else load();
    }
  });
  watch(context, () => {
    if (actor && context.value !== ownedContext) {
      generation++;
      ready.value = false;
      pending.value = false;
      error.value = t("admin-media.linkSettings.contextSwitched");
    }
  });
  onBeforeRouteLeave(() => {
    if (pending.value) return false;
    if (!dirty.value) return true;
    return (void 0).confirm(t("admin-media.linkSettings.leaveConfirm"));
  });
  onScopeDispose(() => {
    alive = false;
    generation++;
  });
  return {
    draft,
    conflict,
    recovery,
    previousRecoveries,
    pending,
    ready,
    error,
    notice,
    dirty,
    load,
    save,
    restore,
    merge,
    persist
  };
}
var settings_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "settings",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-media.linkSettings.title"),
      robots: "noindex, nofollow"
    });
    const editorForm = ref(null);
    useAdminSaveShortcut({ form: editorForm });
    useLinkSettingsEditor();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminBackLink = BackLink_default;
      const _component_ClientOnly = ClientOnly;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "link-settings" }, _attrs))} data-v-6d3b0f7e><header class="admin-page-header" data-v-6d3b0f7e><div data-v-6d3b0f7e><h1 data-v-6d3b0f7e>${ssrInterpolate(_ctx.$t("admin-media.linkSettings.title"))}</h1></div></header>`);
      _push(ssrRenderComponent(_component_AdminBackLink, { to: "/admin/links" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(_ctx.$t("admin-media.linkSettings.back"))}`);
          else return [createTextVNode(toDisplayString(_ctx.$t("admin-media.linkSettings.back")), 1)];
        }),
        _: 1
      }, _parent));
      _push(`<p data-v-6d3b0f7e>${ssrInterpolate(_ctx.$t("admin-media.linkSettings.intro"))}</p>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup = settings_vue_vue_type_script_setup_true_lang_default.setup;
settings_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/links/settings.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var settings_default = /* @__PURE__ */ _plugin_vue_export_helper_default(settings_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-6d3b0f7e"]]);

export { settings_default as default };
//# sourceMappingURL=settings-5O3-AoJ9.mjs.map
