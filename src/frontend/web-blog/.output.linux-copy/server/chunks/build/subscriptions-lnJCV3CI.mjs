import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, N as NuxtLink, C as ClientOnly, k as useRoute, c as useRouter, d as useNuxtApp, r as refreshNuxtData } from '../virtual/entry.mjs';
import { P as PageHeader_default } from './PageHeader-DWpjTgST.mjs';
import { u as useAdminReadResource } from './useAdminReadResource-d7oOiSeW.mjs';
import { u as useSubscriptionToday, a as useSubscriptionRepository, s as subscriptionQuery, b as subscriptionErrorMessage, r as require_subscription_domain } from './labels-_hHgmCKj.mjs';
import { defineComponent, mergeProps, withCtx, createTextVNode, toDisplayString, createVNode, computed, ref, watch, useSSRContext } from 'vue';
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
import '@vueuse/core';

function useAdminSubscriptions() {
  const repo = useSubscriptionRepository(), route = useRoute(), router = useRouter(), app = useNuxtApp(), { t } = useI18n();
  const query = computed(() => ({
    ...subscriptionQuery(route.query),
    status: [
      "draft",
      "published",
      "withdrawn"
    ].includes(String(route.query.status)) ? String(route.query.status) : "all"
  }));
  const key = computed(() => JSON.stringify(query.value)), acceptedKey = ref("");
  const resource = useAdminReadResource(async () => {
    const requested = key.value, result = await repo.adminList(query.value);
    acceptedKey.value = requested;
    return {
      key: requested,
      ...result
    };
  }, t("admin-media.subscriptionList.unavailable"));
  const error = ref(""), notice = ref(""), busy = ref([]);
  watch(key, () => {
    error.value = "";
    resource.refresh();
  });
  const data = computed(() => resource.data.value?.key === key.value ? resource.data.value : null);
  async function mutate(item, patch, sort = false) {
    if (busy.value.includes(item.id) || resource.pending.value) return;
    if (!patch && !(void 0).confirm(t("admin-media.subscriptionList.removeConfirm", { name: item.name }))) return;
    const owns = resource.captureOwnership();
    busy.value = [...busy.value, item.id];
    error.value = "";
    notice.value = "";
    try {
      if (sort && patch?.sortOrder !== void 0) await repo.sort([{
        id: item.id,
        revision: item.revision,
        sortOrder: patch.sortOrder
      }]);
      else if (patch) await repo.update(item.id, patch, item.revision);
      else await repo.remove(item.id, item.revision);
      if (!owns()) return;
      notice.value = patch ? t("admin-media.subscriptionList.updated") : t("admin-media.subscriptionList.removed");
      app.runWithContext(() => refreshNuxtData("subscriptions-feed"));
      await resource.refresh();
    } catch (cause) {
      if (owns()) error.value = (subscriptionErrorMessage(cause, t) ?? t("admin-media.subscriptionList.mutateFailed")) + (cause.statusCode === 409 ? t("admin-media.subscriptionList.conflictSuffix") : "");
    } finally {
      busy.value = busy.value.filter((id) => id !== item.id);
    }
  }
  return {
    data,
    pending: resource.pending,
    error: computed(() => error.value || resource.error.value),
    notice,
    busy,
    query,
    filter: (patch) => router.push({ query: {
      ...route.query,
      page: void 0,
      ...patch
    } }),
    load: resource.refresh,
    mutate,
    stale: computed(() => !!resource.data.value && acceptedKey.value !== key.value)
  };
}
require_subscription_domain();
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSubscriptionToday();
    useSeoMeta({
      title: () => t("admin-media.subscriptionList.title"),
      robots: "noindex, nofollow"
    });
    useAdminSubscriptions();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminPageHeader = PageHeader_default;
      const _component_NuxtLink = NuxtLink;
      const _component_ClientOnly = ClientOnly;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "subscription-ui subscription-stack" }, _attrs))} data-v-10fdff0a>`);
      _push(ssrRenderComponent(_component_AdminPageHeader, {
        title: _ctx.$t("admin-media.subscriptionList.title"),
        intro: _ctx.$t("admin-media.subscriptionList.intro")
      }, {
        actions: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_NuxtLink, {
              class: "admin-btn admin-btn--primary",
              to: "/admin/subscriptions/new"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) _push3(`${ssrInterpolate(_ctx.$t("admin-media.subscriptionList.create"))}`);
                else return [createTextVNode(toDisplayString(_ctx.$t("admin-media.subscriptionList.create")), 1)];
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_NuxtLink, {
              class: "admin-btn admin-btn--ghost",
              to: "/subscriptions"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) _push3(`${ssrInterpolate(_ctx.$t("admin-media.subscriptionList.viewPublic"))}`);
                else return [createTextVNode(toDisplayString(_ctx.$t("admin-media.subscriptionList.viewPublic")), 1)];
              }),
              _: 1
            }, _parent2, _scopeId));
          } else return [createVNode(_component_NuxtLink, {
            class: "admin-btn admin-btn--primary",
            to: "/admin/subscriptions/new"
          }, {
            default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("admin-media.subscriptionList.create")), 1)]),
            _: 1
          }), createVNode(_component_NuxtLink, {
            class: "admin-btn admin-btn--ghost",
            to: "/subscriptions"
          }, {
            default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("admin-media.subscriptionList.viewPublic")), 1)]),
            _: 1
          })];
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/subscriptions/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var subscriptions_default = /* @__PURE__ */ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-10fdff0a"]]);

export { subscriptions_default as default };
//# sourceMappingURL=subscriptions-lnJCV3CI.mjs.map
