import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, C as ClientOnly, i as useAdminApi, b as useCurrentUser, o as onBeforeRouteLeave, p as clearNuxtData, j as useToast } from '../virtual/entry.mjs';
import { a as apiErrorMessage } from './apiError-ow5lDKtu.mjs';
import { defineComponent, ref, mergeProps, unref, computed, nextTick, useSSRContext } from 'vue';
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

var TAG_COLORS = [
  "sky",
  "blue",
  "emerald",
  "rose",
  "orange",
  "amber"
];
function taxonomyColorOptions(t) {
  return TAG_COLORS.map((value) => ({
    value,
    label: t(`admin-content.taxonomy.colors.${value}`)
  }));
}
function taxonomyGroups(data, t) {
  return data ? [{
    kind: "folders",
    title: t("admin-content.taxonomy.folders"),
    empty: t("admin-content.taxonomy.group.emptyFolders"),
    items: data.folders
  }, {
    kind: "tags",
    title: t("admin-content.taxonomy.tags"),
    empty: t("admin-content.taxonomy.group.emptyTags"),
    items: data.tags
  }] : [];
}
function taxonomyWriteRequest(input) {
  const { kind, editingId, label, color } = input;
  return {
    path: `/admin/taxonomy/${kind}${editingId === null ? "" : `/${editingId}`}`,
    method: editingId === null ? "POST" : "PATCH",
    body: {
      label: label.trim(),
      ...kind === "tags" ? { color } : {}
    }
  };
}
function createTaxonomyEditor(t) {
  const kind = ref("folders");
  const label = ref("");
  const color = ref("sky");
  const editingId = ref(null);
  const baseline = ref("");
  const snapshot = computed(() => JSON.stringify([
    kind.value,
    label.value,
    color.value
  ]));
  const dirty = computed(() => (editingId.value !== null || !!label.value.trim()) && snapshot.value !== baseline.value);
  function allowDiscard() {
    return !dirty.value || (void 0).confirm(t("admin-content.taxonomy.discardConfirm"));
  }
  function resetEditor() {
    if (!allowDiscard()) return;
    editingId.value = null;
    label.value = "";
    color.value = "sky";
    baseline.value = snapshot.value;
  }
  function markSaved() {
    baseline.value = snapshot.value;
  }
  return {
    kind,
    label,
    color,
    editingId,
    baseline,
    snapshot,
    dirty,
    allowDiscard,
    resetEditor,
    markSaved
  };
}
function useAdminTaxonomy() {
  const { t } = useI18n();
  const api = useAdminApi();
  const { success } = useToast();
  const data = ref(null);
  const pending = ref(false);
  const ready = ref(false);
  const working = ref(false);
  const saving = ref(false);
  const error = ref("");
  const editor = createTaxonomyEditor(t);
  const colors = computed(() => taxonomyColorOptions(t));
  const groups = computed(() => taxonomyGroups(data.value, t));
  async function load() {
    if (pending.value) return;
    pending.value = true;
    error.value = "";
    try {
      data.value = await api("/admin/taxonomy");
      ready.value = true;
    } catch {
      error.value = t("admin-content.taxonomy.loadFailed");
    } finally {
      pending.value = false;
    }
  }
  const state = {
    data,
    pending,
    ready,
    working,
    saving,
    error,
    colors,
    groups
  };
  const writes = createTaxonomyWrites({
    ...state,
    editor,
    api,
    success,
    t,
    load
  });
  useTaxonomyLifecycle({
    editor,
    working});
  return {
    ...state,
    ...editor,
    load,
    ...writes
  };
}
function createTaxonomyWrites(ctx) {
  const { editor, api, t, working, pending, error } = ctx;
  const clearPostReads = () => clearNuxtData((key) => key.startsWith("post-") || key.startsWith("article-"));
  async function save() {
    if (working.value || pending.value) return;
    working.value = true;
    ctx.saving.value = true;
    error.value = "";
    try {
      const request = taxonomyWriteRequest({
        kind: editor.kind.value,
        editingId: editor.editingId.value,
        label: editor.label.value,
        color: editor.color.value
      });
      await api(request.path, {
        method: request.method,
        body: request.body
      });
      editor.markSaved();
      editor.resetEditor();
      clearPostReads();
      ctx.success(t("admin-content.taxonomy.saved"));
      await ctx.load();
    } catch (cause) {
      error.value = apiErrorMessage(cause, "admin-content.taxonomy.saveFailed");
    } finally {
      working.value = false;
      ctx.saving.value = false;
    }
  }
  return {
    save,
    ...createTaxonomyItemActions(ctx, clearPostReads)
  };
}
function createTaxonomyItemActions(ctx, clearPostReads) {
  const { editor, api, t, working, pending, error } = ctx;
  function edit(type, item, focus) {
    if (working.value || pending.value || !editor.allowDiscard()) return;
    editor.kind.value = type;
    editor.editingId.value = item.id;
    editor.label.value = item.label;
    editor.color.value = item.color ?? "sky";
    editor.markSaved();
    nextTick(focus);
  }
  async function remove(type, item) {
    const confirmKey = type === "folders" ? "admin-content.taxonomy.deleteFolderConfirm" : "admin-content.taxonomy.deleteTagConfirm";
    if (working.value || item.total || !(void 0).confirm(t(confirmKey, { label: item.label }))) return;
    working.value = true;
    error.value = "";
    try {
      await api(`/admin/taxonomy/${type}/${item.id}`, { method: "DELETE" });
      if (editor.kind.value === type && editor.editingId.value === item.id) {
        editor.markSaved();
        editor.resetEditor();
      }
      clearPostReads();
      ctx.success(t("admin-content.taxonomy.deleted"));
      await ctx.load();
    } catch (cause) {
      error.value = apiErrorMessage(cause, "admin-content.taxonomy.deleteFailed");
    } finally {
      working.value = false;
    }
  }
  return {
    edit,
    remove
  };
}
function useTaxonomyLifecycle(ctx) {
  const { editor, working} = ctx;
  const { restore } = useCurrentUser();
  onBeforeRouteLeave(() => !working.value && editor.allowDiscard());
}
var taxonomy_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "taxonomy",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-content.taxonomy.title"),
      robots: "noindex, nofollow"
    });
    const { data, pending, ready, working, saving, error, colors, groups, kind, label, color, editingId, ...actions } = useAdminTaxonomy();
    const { load, save, edit, remove, resetEditor } = actions;
    ref(null);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = ClientOnly;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "taxonomy" }, _attrs))} data-v-a06107b1><header class="admin-page-header" data-v-a06107b1><div data-v-a06107b1><h1 data-v-a06107b1>${ssrInterpolate(unref(t)("admin-content.taxonomy.title"))}</h1><p class="taxonomy__intro" data-v-a06107b1>${ssrInterpolate(unref(t)("admin-content.taxonomy.intro"))}</p></div></header>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup = taxonomy_vue_vue_type_script_setup_true_lang_default.setup;
taxonomy_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/taxonomy.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var taxonomy_default = /* @__PURE__ */ _plugin_vue_export_helper_default(taxonomy_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-a06107b1"]]);

export { taxonomy_default as default };
//# sourceMappingURL=taxonomy-BSL_20hU.mjs.map
