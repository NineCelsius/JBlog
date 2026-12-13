import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, b as useCurrentUser, i as useAdminApi, C as ClientOnly, e as currentTranslate, q as navigateTo, j as useToast } from '../virtual/entry.mjs';
import { P as PageHeader_default } from './PageHeader-DWpjTgST.mjs';
import { defineComponent, ref, mergeProps, unref, useSSRContext } from 'vue';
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

function useAdminSessions() {
  const api = useAdminApi();
  const auth = useCurrentUser();
  const toast = useToast();
  const t = currentTranslate();
  const items = ref([]);
  const page = ref(1);
  const total = ref(0);
  const pending = ref(false);
  const error = ref("");
  async function load(currentPage = page.value) {
    if (pending.value) return;
    pending.value = true;
    error.value = "";
    try {
      const result = await api("/auth/sessions", { query: { page: currentPage } });
      items.value = result.items;
      total.value = result.total;
      page.value = currentPage;
    } catch {
      error.value = t("admin-system.sessions.loadFailed");
    } finally {
      pending.value = false;
    }
  }
  async function revoke(item) {
    if (pending.value) return;
    if (!(void 0).confirm(item.current ? t("admin-system.sessions.confirmRevokeCurrent") : t("admin-system.sessions.confirmRevoke", { device: item.device }))) return;
    pending.value = true;
    error.value = "";
    try {
      if ((await api(`/auth/sessions/${item.id}`, { method: "DELETE" })).current) {
        await auth.clearSession();
        await navigateTo("/admin/login");
        return;
      }
      toast.success(t("admin-system.sessions.revoked"));
    } catch {
      error.value = t("admin-system.sessions.revokeUncertain");
    } finally {
      pending.value = false;
    }
    if (!error.value) await load(1);
  }
  async function revokeOthers() {
    if (pending.value || total.value <= 1) return;
    if (!(void 0).confirm(t("admin-system.sessions.confirmRevokeOthers", { count: total.value }))) return;
    pending.value = true;
    error.value = "";
    try {
      const result = await api("/auth/sessions/revoke-others", { method: "POST" });
      toast.success(t("admin-system.sessions.revokedOthers", { count: result.revoked }));
    } catch {
      error.value = t("admin-system.sessions.revokeOthersUncertain");
    } finally {
      pending.value = false;
    }
    if (!error.value) await load(1);
  }
  return {
    items,
    page,
    total,
    pending,
    error,
    load,
    revoke,
    revokeOthers
  };
}
var account_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "account",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-system.account.title"),
      robots: "noindex, nofollow"
    });
    const { isLoggedIn } = useCurrentUser();
    useAdminApi();
    useAdminSessions();
    const { success } = useToast();
    ref(null);
    ref(false);
    ref("");
    ref("");
    ref("");
    ref("");
    ref("");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminPageHeader = PageHeader_default;
      const _component_ClientOnly = ClientOnly;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "account" }, _attrs))} data-v-2a28ea80>`);
      _push(ssrRenderComponent(_component_AdminPageHeader, { title: unref(t)("admin-system.account.title") }, null, _parent));
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup = account_vue_vue_type_script_setup_true_lang_default.setup;
account_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/account.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var account_default = /* @__PURE__ */ _plugin_vue_export_helper_default(account_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-2a28ea80"]]);

export { account_default as default };
//# sourceMappingURL=account-o3GHNvNW.mjs.map
