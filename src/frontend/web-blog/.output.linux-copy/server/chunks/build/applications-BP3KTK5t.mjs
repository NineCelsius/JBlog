import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, C as ClientOnly, b as useCurrentUser, k as useRoute, c as useRouter, e as currentTranslate, d as useNuxtApp, f as useState, r as refreshNuxtData } from '../virtual/entry.mjs';
import { P as PageHeader_default } from './PageHeader-DWpjTgST.mjs';
import { B as BackLink_default } from './BackLink-CaymjbD2.mjs';
import { u as useLinkRepository, f as failureText, a as failureStatus } from './useLinkRepository-CDa85Vfc.mjs';
import { u as useLinkApplicationRepository, l as linkApplicationPage, a as linkApplicationFilter } from './application-D_U53m-2.mjs';
import { defineComponent, watch, mergeProps, withCtx, createTextVNode, toDisplayString, ref, computed, onScopeDispose, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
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

function useAdminActionScope() {
  const auth = useCurrentUser(), context = useState("page-content-context", () => "");
  let alive = true;
  onScopeDispose(() => {
    alive = false;
  });
  function capture() {
    const user = auth.currentUser.value?.id, started = context.value;
    return () => alive && !!user && auth.currentUser.value?.id === user && context.value === started;
  }
  return {
    capture,
    context
  };
}
function useAdminLinkApplicationList() {
  const links = useLinkRepository(), applications = useLinkApplicationRepository(), auth = useCurrentUser(), route = useRoute(), router = useRouter(), scope = useAdminActionScope(), t = currentTranslate();
  const data = ref(null), settings = ref(null), pending = ref(false), error = ref(""), mounted = ref(false);
  const query = computed(() => ({
    status: linkApplicationFilter(route.query.status),
    page: linkApplicationPage(route.query.page)
  }));
  const focus = computed(() => typeof route.query.focus === "string" ? route.query.focus : "");
  let generation = 0;
  async function load() {
    if (!mounted.value) return;
    const version = ++generation, valid = scope.capture(), requested = JSON.stringify(query.value);
    const current = () => valid() && generation === version && JSON.stringify(query.value) === requested;
    pending.value = true;
    error.value = "";
    try {
      if (!auth.currentUser.value) throw new Error(t("admin-media.linkList.loginRequired"));
      const [page, value] = await Promise.all([applications.list(query.value), links.settings()]);
      if (!current()) return;
      data.value = page;
      settings.value = value;
    } catch (cause) {
      if (current()) error.value = failureText(cause, t("admin-media.linkApplications.loadFailed"));
    } finally {
      if (generation === version) pending.value = false;
    }
  }
  function filter(patch) {
    return router.push({ query: {
      ...route.query,
      page: void 0,
      focus: void 0,
      ...patch
    } });
  }
  watch(query, () => void load());
  watch([() => auth.currentUser.value?.id, scope.context], () => {
    data.value = null;
    settings.value = null;
    load();
  });
  onScopeDispose(() => generation++);
  return {
    data,
    settings,
    pending,
    error,
    query,
    focus,
    filter,
    load
  };
}
var decisionKeys = {
  approve: {
    confirm: "admin-media.linkApplications.approveConfirm",
    done: "admin-media.linkApplications.approved"
  },
  reject: {
    confirm: "admin-media.linkApplications.rejectConfirm",
    done: "admin-media.linkApplications.rejected"
  }
};
function useLinkApplicationActions(list) {
  const applications = useLinkApplicationRepository(), scope = useAdminActionScope(), t = currentTranslate();
  const busy = ref([]), approvedLinks = ref({});
  async function run(item, decision) {
    if (decision === "reject") return void await applications.reject(item.id);
    const result = await applications.approve(item.id);
    approvedLinks.value = {
      ...approvedLinks.value,
      [item.id]: result.link.id
    };
  }
  async function decide(item, decision) {
    if (busy.value.includes(item.id) || list.pending.value) return;
    if (!(void 0).confirm(t(decisionKeys[decision].confirm, { name: item.name }))) return;
    const valid = scope.capture();
    busy.value = [...busy.value, item.id];
    list.error.value = "";
    list.notice.value = "";
    try {
      await run(item, decision);
      if (!valid()) return;
      list.notice.value = t(decisionKeys[decision].done, { name: item.name });
      await list.load();
    } catch (cause) {
      if (valid()) list.error.value = failureText(cause, t("admin-media.linkApplications.decideFailed"));
    } finally {
      busy.value = busy.value.filter((id) => id !== item.id);
    }
  }
  return {
    busy,
    approvedLinks,
    decide
  };
}
function useLinkApplicationSwitch(list) {
  const links = useLinkRepository(), app = useNuxtApp(), scope = useAdminActionScope(), t = currentTranslate();
  const toggling = ref(false);
  async function toggle() {
    const current = list.settings.value;
    if (!current || toggling.value || list.pending.value) return;
    const valid = scope.capture(), enabled = !current.applicationsEnabled;
    toggling.value = true;
    list.error.value = "";
    list.notice.value = "";
    try {
      const next = await links.saveSettings({
        rules: current.rules,
        revision: current.revision,
        applicationsEnabled: enabled
      });
      if (!valid()) return;
      list.settings.value = next;
      list.notice.value = t(enabled ? "admin-media.linkApplications.opened" : "admin-media.linkApplications.closed");
      app.runWithContext(() => refreshNuxtData("links-metadata"));
    } catch (cause) {
      if (!valid()) return;
      list.error.value = failureText(cause, t("admin-media.linkApplications.toggleFailed"));
      if (failureStatus(cause) === 409) await list.load();
    } finally {
      toggling.value = false;
    }
  }
  return {
    toggling,
    toggle
  };
}
function useAdminLinkApplications() {
  const auth = useCurrentUser();
  const list = {
    ...useAdminLinkApplicationList(),
    notice: ref("")
  };
  return {
    ...list,
    ...useLinkApplicationActions(list),
    ...useLinkApplicationSwitch(list),
    isLoggedIn: auth.isLoggedIn,
    restoringPending: auth.restoringPending
  };
}
var applications_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "applications",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-media.linkApplications.title"),
      robots: "noindex, nofollow"
    });
    const { data, focus} = useAdminLinkApplications();
    watch(() => [focus.value, data.value], ([id]) => {
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminPageHeader = PageHeader_default;
      const _component_AdminBackLink = BackLink_default;
      const _component_ClientOnly = ClientOnly;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "admin-link-applications" }, _attrs))} data-v-de9b646f>`);
      _push(ssrRenderComponent(_component_AdminPageHeader, {
        title: _ctx.$t("admin-media.linkApplications.title"),
        intro: _ctx.$t("admin-media.linkApplications.intro")
      }, null, _parent));
      _push(ssrRenderComponent(_component_AdminBackLink, { to: "/admin/links" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(_ctx.$t("admin-media.linkSettings.back"))}`);
          else return [createTextVNode(toDisplayString(_ctx.$t("admin-media.linkSettings.back")), 1)];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup = applications_vue_vue_type_script_setup_true_lang_default.setup;
applications_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/links/applications.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var applications_default = /* @__PURE__ */ _plugin_vue_export_helper_default(applications_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-de9b646f"]]);

export { applications_default as default };
//# sourceMappingURL=applications-BP3KTK5t.mjs.map
