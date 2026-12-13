import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, C as ClientOnly, b as useCurrentUser, d as useNuxtApp, f as useState, o as onBeforeRouteLeave, r as refreshNuxtData } from '../virtual/entry.mjs';
import { u as useGalleryRepository } from './useGalleryRepository-DPwTjWK_.mjs';
import { B as BackLink_default } from './BackLink-CaymjbD2.mjs';
import { u as useAdminSaveShortcut } from './useAdminSaveShortcut-F2s-zPHw.mjs';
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
import './editor-SnOybEGj.mjs';
import './types-CCCK7fzJ.mjs';

function useGallerySettingsEditor() {
  const repo = useGalleryRepository(), auth = useCurrentUser(), app = useNuxtApp(), { t } = useI18n(), context = useState("page-content-context", () => "");
  const draft = ref(null), conflict = ref(null), recovery = ref(null), previousRecoveries = ref([]);
  const pending = ref(false), ready = ref(false), error = ref(""), notice = ref(""), baseline = ref("");
  const dirty = computed(() => !!draft.value && JSON.stringify(draft.value.gear) !== baseline.value);
  let actor = "", ownedContext = "", generation = 0, alive = true;
  const prefix = () => `blog-gallery-gear:${actor}`;
  const key = () => `${prefix()}:${ownedContext}`;
  function persist() {
  }
  function readRecovery() {
    try {
      recovery.value = null;
      previousRecoveries.value = [];
      const keys = Object.keys(sessionStorage).filter((name) => name === prefix() || name.startsWith(`${prefix()}:`));
      for (const name of keys) {
        const raw = sessionStorage.getItem(name);
        if (!raw || raw.length > 3e4) continue;
        const value = JSON.parse(raw);
        if (typeof value.context === "string" && Array.isArray(value.gear) && value.gear.length <= 12 && value.gear.every((item) => [
          "lucide:camera",
          "lucide:circle",
          "lucide:smartphone"
        ].includes(item.icon) && typeof item.name === "string" && item.name.length <= 80 && typeof item.description === "string" && item.description.length <= 300)) {
          const gear = value.gear.map(({ icon, name: name2, description }) => ({
            icon,
            name: name2,
            description
          }));
          if (value.context === ownedContext) recovery.value = gear;
          else previousRecoveries.value.push({
            key: name,
            gear
          });
        }
      }
    } catch {
      error.value = t("misc.gallery.settingsEditor.recoveryUnreadable");
    }
  }
  async function load() {
    if (pending.value) return;
    const version = ++generation;
    pending.value = true;
    error.value = "";
    try {
      if (!await auth.restore()) throw new Error(t("misc.gallery.settingsEditor.loginRequired"));
      const user = auth.currentUser.value.id, startedContext = context.value;
      const value = await repo.settings();
      if (!alive || version !== generation || auth.currentUser.value?.id !== user || context.value !== startedContext) return;
      actor = user;
      ownedContext = startedContext;
      draft.value = value;
      baseline.value = JSON.stringify(value.gear);
      conflict.value = null;
      ready.value = true;
      readRecovery();
    } catch (cause) {
      if (alive && version === generation) error.value = cause instanceof Error ? cause.message : t("misc.gallery.settingsEditor.loadFailed");
    } finally {
      if (alive && version === generation) pending.value = false;
    }
  }
  async function save() {
    if (!draft.value || pending.value || !ready.value || !dirty.value) return;
    const user = auth.currentUser.value?.id, version = generation, captured = JSON.stringify(draft.value.gear);
    if (!user || actor !== user || context.value !== ownedContext) return;
    pending.value = true;
    error.value = "";
    notice.value = "";
    const owns = () => alive && generation === version && auth.currentUser.value?.id === user && context.value === ownedContext;
    try {
      const value = await repo.saveSettings({
        gear: JSON.parse(captured),
        revision: draft.value.revision
      });
      if (!owns()) return;
      draft.value = value;
      baseline.value = JSON.stringify(value.gear);
      conflict.value = null;
      recovery.value = null;
      try {
        sessionStorage.removeItem(key());
      } catch {
        error.value = t("misc.gallery.settingsEditor.recoveryNotRemoved");
      }
      notice.value = t("misc.gallery.settingsEditor.saved");
      app.runWithContext(() => refreshNuxtData("gallery-metadata"));
    } catch (cause) {
      if (!owns()) return;
      error.value = cause instanceof Error ? cause.message : t("misc.gallery.settingsEditor.saveFailed");
      if (cause.statusCode === 409) try {
        const value = await repo.settings();
        if (owns()) conflict.value = value;
      } catch {
      }
    } finally {
      if (owns()) pending.value = false;
    }
  }
  function restore() {
    if (draft.value && recovery.value && ready.value && !pending.value) {
      draft.value.gear = recovery.value;
      recovery.value = null;
    }
  }
  function merge() {
    if (draft.value && conflict.value) {
      draft.value.revision = conflict.value.revision;
      conflict.value = null;
      notice.value = t("misc.gallery.settingsEditor.mergeNotice");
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
    if (actor && ownedContext !== context.value) {
      generation++;
      pending.value = false;
      ready.value = false;
      error.value = t("misc.gallery.settingsEditor.contextChanged");
    }
  });
  onBeforeRouteLeave(() => {
    if (pending.value) return false;
    if (!dirty.value) return true;
    return (void 0).confirm(t("misc.gallery.settingsEditor.leaveConfirm"));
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
      title: () => t("admin-media.gallerySettings.title"),
      robots: "noindex, nofollow"
    });
    const editorForm = ref(null);
    useAdminSaveShortcut({ form: editorForm });
    useGallerySettingsEditor();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminBackLink = BackLink_default;
      const _component_ClientOnly = ClientOnly;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "gallery-settings" }, _attrs))} data-v-d2b15e21><header class="admin-page-header" data-v-d2b15e21><div data-v-d2b15e21><h1 data-v-d2b15e21>${ssrInterpolate(_ctx.$t("admin-media.gallerySettings.title"))}</h1></div></header>`);
      _push(ssrRenderComponent(_component_AdminBackLink, { to: "/admin/gallery" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(_ctx.$t("admin-media.gallerySettings.back"))}`);
          else return [createTextVNode(toDisplayString(_ctx.$t("admin-media.gallerySettings.back")), 1)];
        }),
        _: 1
      }, _parent));
      _push(`<p data-v-d2b15e21>${ssrInterpolate(_ctx.$t("admin-media.gallerySettings.intro"))}</p>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup = settings_vue_vue_type_script_setup_true_lang_default.setup;
settings_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/gallery/settings.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var settings_default = /* @__PURE__ */ _plugin_vue_export_helper_default(settings_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-d2b15e21"]]);

export { settings_default as default };
//# sourceMappingURL=settings-ajnfAoku.mjs.map
