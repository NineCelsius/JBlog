import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, N as NuxtLink, C as ClientOnly, b as useCurrentUser, k as useRoute, c as useRouter, d as useNuxtApp, e as currentTranslate, f as useState, r as refreshNuxtData } from '../virtual/entry.mjs';
import { P as PageHeader_default } from './PageHeader-DWpjTgST.mjs';
import { u as useLinkRepository } from './useLinkRepository-CDa85Vfc.mjs';
import { l as linkQuery } from './query-RT5iZveu.mjs';
import { defineComponent, computed, mergeProps, withCtx, createTextVNode, toDisplayString, createVNode, ref, watch, onScopeDispose, useSSRContext } from 'vue';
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

function useAdminLinks() {
  const repo = useLinkRepository(), auth = useCurrentUser(), route = useRoute(), router = useRouter(), app = useNuxtApp(), t = currentTranslate();
  const context = useState("page-content-context", () => "");
  const data = ref(null), pending = ref(false), error = ref(""), notice = ref(""), busy = ref([]);
  const mounted = ref(false);
  const acceptedKey = ref("");
  const query = computed(() => ({
    ...linkQuery(route.query),
    status: [
      "draft",
      "published",
      "withdrawn"
    ].includes(String(route.query.status)) ? String(route.query.status) : "all"
  }));
  const key = computed(() => JSON.stringify(query.value));
  let generation = 0, alive = true;
  async function load() {
    if (!mounted.value) return;
    const version = ++generation, user = auth.currentUser.value?.id, requested = key.value, currentContext = context.value;
    pending.value = true;
    error.value = "";
    try {
      if (!user) throw new Error(t("admin-media.linkList.loginRequired"));
      const result = await repo.adminList(query.value);
      if (alive && generation === version && auth.currentUser.value?.id === user && key.value === requested && context.value === currentContext) {
        data.value = result;
        acceptedKey.value = requested;
      }
    } catch (cause) {
      if (alive && generation === version) error.value = cause instanceof Error ? cause.message : t("admin-media.linkList.loadFailed");
    } finally {
      if (alive && generation === version) pending.value = false;
    }
  }
  function filter(patch) {
    return router.push({ query: {
      ...route.query,
      page: void 0,
      ...patch
    } });
  }
  async function mutate(link, patch) {
    if (busy.value.includes(link.id) || pending.value || !auth.currentUser.value) return;
    if (!patch && !(void 0).confirm(t("admin-media.linkList.deleteConfirm", { name: link.name }))) return;
    const user = auth.currentUser.value.id, currentContext = context.value, requested = key.value;
    busy.value.push(link.id);
    error.value = "";
    notice.value = "";
    try {
      if (patch) await repo.update(link.id, patch, link.revision);
      else await repo.remove(link.id, link.revision);
      if (!alive || auth.currentUser.value?.id !== user || currentContext !== context.value) return;
      notice.value = patch ? t("admin-media.linkList.updated") : t("admin-media.linkList.deleted");
      app.runWithContext(() => refreshNuxtData(["links-feed", "links-metadata"]));
      if (requested === key.value) await load();
    } catch (cause) {
      if (!alive || auth.currentUser.value?.id !== user || currentContext !== context.value) return;
      error.value = cause instanceof Error ? cause.message : t("admin-media.linkList.mutateFailed");
      if (cause.statusCode === 409) error.value += t("admin-media.linkList.conflictHint");
    } finally {
      if (alive && auth.currentUser.value?.id === user) busy.value = busy.value.filter((id) => id !== link.id);
    }
  }
  watch(key, () => {
    load();
  });
  watch(() => auth.currentUser.value?.id, () => {
    generation++;
    data.value = null;
    busy.value = [];
    if (auth.currentUser.value) load();
    else pending.value = false;
  });
  watch(context, () => {
    generation++;
    data.value = null;
    busy.value = [];
    load();
  });
  onScopeDispose(() => {
    alive = false;
    generation++;
  });
  return {
    data,
    pending,
    error,
    notice,
    busy,
    query,
    filter,
    load,
    mutate,
    isLoggedIn: auth.isLoggedIn,
    restoringPending: auth.restoringPending,
    stale: computed(() => !!data.value && acceptedKey.value !== key.value)
  };
}
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-media.linkList.title"),
      robots: "noindex, nofollow"
    });
    useAdminLinks();
    computed(() => ({
      edit: t("admin-media.linkEditor.editTitle"),
      view: t("admin-media.linkList.viewPublished"),
      publish: t("admin-media.linkList.publish"),
      withdraw: t("admin-media.linkList.withdraw"),
      raise: t("admin-media.linkList.raiseSort"),
      lower: t("admin-media.linkList.lowerSort"),
      remove: t("admin-media.linkList.delete")
    }));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminPageHeader = PageHeader_default;
      const _component_NuxtLink = NuxtLink;
      const _component_ClientOnly = ClientOnly;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "admin-links" }, _attrs))} data-v-e861c484>`);
      _push(ssrRenderComponent(_component_AdminPageHeader, {
        title: _ctx.$t("admin-media.linkList.title"),
        intro: _ctx.$t("admin-media.linkList.intro")
      }, {
        actions: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_NuxtLink, {
              class: "admin-btn admin-btn--primary",
              to: "/admin/links/new"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) _push3(`${ssrInterpolate(_ctx.$t("admin-media.linkEditor.createTitle"))}`);
                else return [createTextVNode(toDisplayString(_ctx.$t("admin-media.linkEditor.createTitle")), 1)];
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_NuxtLink, {
              class: "admin-btn admin-btn--ghost",
              to: "/admin/links/applications"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) _push3(`${ssrInterpolate(_ctx.$t("admin-media.linkApplications.title"))}`);
                else return [createTextVNode(toDisplayString(_ctx.$t("admin-media.linkApplications.title")), 1)];
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_NuxtLink, {
              class: "admin-btn admin-btn--ghost",
              to: "/admin/links/settings"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) _push3(`${ssrInterpolate(_ctx.$t("admin-media.linkSettings.title"))}`);
                else return [createTextVNode(toDisplayString(_ctx.$t("admin-media.linkSettings.title")), 1)];
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_NuxtLink, {
              class: "admin-btn admin-btn--ghost",
              to: "/links"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) _push3(`${ssrInterpolate(_ctx.$t("admin-media.linkList.viewPublic"))}`);
                else return [createTextVNode(toDisplayString(_ctx.$t("admin-media.linkList.viewPublic")), 1)];
              }),
              _: 1
            }, _parent2, _scopeId));
          } else return [
            createVNode(_component_NuxtLink, {
              class: "admin-btn admin-btn--primary",
              to: "/admin/links/new"
            }, {
              default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("admin-media.linkEditor.createTitle")), 1)]),
              _: 1
            }),
            createVNode(_component_NuxtLink, {
              class: "admin-btn admin-btn--ghost",
              to: "/admin/links/applications"
            }, {
              default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("admin-media.linkApplications.title")), 1)]),
              _: 1
            }),
            createVNode(_component_NuxtLink, {
              class: "admin-btn admin-btn--ghost",
              to: "/admin/links/settings"
            }, {
              default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("admin-media.linkSettings.title")), 1)]),
              _: 1
            }),
            createVNode(_component_NuxtLink, {
              class: "admin-btn admin-btn--ghost",
              to: "/links"
            }, {
              default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("admin-media.linkList.viewPublic")), 1)]),
              _: 1
            })
          ];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/links/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var links_default = /* @__PURE__ */ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e861c484"]]);

export { links_default as default };
//# sourceMappingURL=links-BkC93uy1.mjs.map
