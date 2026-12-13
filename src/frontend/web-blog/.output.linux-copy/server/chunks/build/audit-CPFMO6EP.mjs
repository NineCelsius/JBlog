import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, C as ClientOnly, i as useAdminApi, e as currentTranslate, b as useCurrentUser, k as useRoute, c as useRouter } from '../virtual/entry.mjs';
import { P as PageHeader_default } from './PageHeader-DWpjTgST.mjs';
import { defineComponent, mergeProps, unref, ref, watch, useSSRContext } from 'vue';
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

var auditStates = [
  "pending",
  "success",
  "partial",
  "failure",
  "unknown"
];
function isAuditState(value) {
  return auditStates.includes(value);
}
function useAuditLogs() {
  const api = useAdminApi();
  const t = currentTranslate();
  useCurrentUser();
  const route = useRoute();
  const router = useRouter();
  const items = ref([]);
  const total = ref(0);
  const page = ref(1);
  const action = ref("");
  const state = ref("");
  const from = ref("");
  const to = ref("");
  const actions = ref({});
  const pending = ref(false);
  const error = ref("");
  const actionsError = ref("");
  async function loadActions() {
    actionsError.value = "";
    try {
      actions.value = await api("/admin/audit/actions");
    } catch {
      actionsError.value = t("admin-system.audit.actionsFailed");
    }
  }
  const health = ref({
    waitingResults: 0,
    retryQueue: 0,
    droppedRetries: 0
  });
  let version = 0;
  function sync() {
    const text = (key) => typeof route.query[key] === "string" ? String(route.query[key]) : "";
    action.value = text("action");
    state.value = isAuditState(text("state")) ? text("state") : "";
    from.value = text("from");
    to.value = text("to");
    const number = Number(text("page"));
    page.value = Number.isSafeInteger(number) && number > 0 && number <= 1e4 ? number : 1;
  }
  async function navigate(number) {
    const query = {};
    if (action.value) query.action = action.value;
    if (state.value) query.state = state.value;
    if (from.value) query.from = from.value;
    if (to.value) query.to = to.value;
    if (number > 1) query.page = String(number);
    if (router.resolve({
      path: "/admin/audit",
      query
    }).fullPath === route.fullPath) await load();
    else await router.push({
      path: "/admin/audit",
      query
    });
  }
  async function load() {
    const current = ++version;
    pending.value = true;
    error.value = "";
    try {
      const result = await api("/admin/audit", { query: {
        page: page.value,
        action: action.value || void 0,
        state: state.value || void 0,
        from: from.value || void 0,
        to: to.value || void 0
      } });
      if (current !== version) return;
      items.value = result.items;
      total.value = result.total;
      health.value = result.health;
      if (page.value > Math.max(1, Math.ceil(total.value / 20))) await navigate(Math.max(1, Math.ceil(total.value / 20)));
    } catch {
      if (current === version) {
        items.value = [];
        error.value = t("admin-system.audit.loadFailed");
      }
    } finally {
      if (current === version) pending.value = false;
    }
  }
  function clear() {
    action.value = state.value = from.value = to.value = "";
    navigate(1);
  }
  watch(() => route.query, () => {
    sync();
  }, { immediate: true });
  return {
    items,
    total,
    page,
    action,
    state,
    from,
    to,
    actions,
    actionsError,
    loadActions,
    pending,
    error,
    health,
    navigate,
    load,
    clear
  };
}
var audit_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "audit",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-system.audit.title"),
      robots: "noindex, nofollow"
    });
    useAuditLogs();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminPageHeader = PageHeader_default;
      const _component_ClientOnly = ClientOnly;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "admin-audit" }, _attrs))} data-v-ff9685a8>`);
      _push(ssrRenderComponent(_component_AdminPageHeader, {
        title: unref(t)("admin-system.audit.title"),
        intro: unref(t)("admin-system.audit.intro")
      }, null, _parent));
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup = audit_vue_vue_type_script_setup_true_lang_default.setup;
audit_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/audit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var audit_default = /* @__PURE__ */ _plugin_vue_export_helper_default(audit_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ff9685a8"]]);

export { audit_default as default };
//# sourceMappingURL=audit-CPFMO6EP.mjs.map
