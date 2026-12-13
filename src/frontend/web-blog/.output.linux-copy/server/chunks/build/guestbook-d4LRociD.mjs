import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, A as useSiteTimeZone, o as onBeforeRouteLeave, N as NuxtLink, C as ClientOnly, k as useRoute, c as useRouter, d as useNuxtApp, b as useCurrentUser, i as useAdminApi, r as refreshNuxtData, j as useToast } from '../virtual/entry.mjs';
import { P as PageHeader_default } from './PageHeader-DWpjTgST.mjs';
import { a as apiErrorMessage } from './apiError-ow5lDKtu.mjs';
import { u as useAdminBatchSelection, d as describeBatchResult } from './useAdminBatchSelection-BOftDvE0.mjs';
import { u as useGuestbookInteractions, a as useGuestbookRepository, b as useGuestbookCache } from './display-CC_ys9Nb.mjs';
import { defineComponent, computed, ref, mergeProps, withCtx, createTextVNode, toDisplayString, createVNode, watch, onScopeDispose, useSSRContext } from 'vue';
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
import './useLoginDrawer-D_vXOOgP.mjs';
import '@vueuse/core';
import './useGuestIdentity-6neTds_8.mjs';
import './visitorAvatar-D8UW6Iy5.mjs';

function useAdminGuestbook() {
  const route = useRoute(), router = useRouter(), app = useNuxtApp(), auth = useCurrentUser(), repo = useGuestbookRepository(), cache = useGuestbookCache(), adminApi = useAdminApi(), toast = useToast(), { t } = useI18n();
  const read = (name) => typeof route.query[name] === "string" ? route.query[name] : "";
  const q = ref(read("q")), status = ref(read("status") || "all"), unanswered = ref(read("unanswered") === "true"), date = ref(read("date"));
  const page = computed(() => {
    const value = Number(read("page"));
    return Number.isInteger(value) && value > 0 ? Math.min(value, 1e4) : 1;
  });
  const items = ref([]), total = ref(0), pending = ref(false), error = ref(""), busy = ref([]);
  const selected = ref(null), detailPending = ref(false), detailError = ref("");
  const focusId = ref(null);
  const selection = useAdminBatchSelection(items), batchBusy = ref("");
  let version = 0, detailVersion = 0, alive = true, actor = auth.currentUser.value?.id;
  async function load() {
    const current = ++version;
    pending.value = true;
    error.value = "";
    try {
      if (!await auth.restore()) throw new Error(t("admin-media.guestbook.loginRequired"));
      const identity = auth.currentUser.value?.id;
      const value = await repo.adminList({
        page: page.value,
        pageSize: 20,
        q: read("q") || void 0,
        date: read("date") || void 0,
        status: read("status") || "all",
        unanswered: read("unanswered") === "true" ? "true" : void 0
      });
      if (!alive || current !== version || auth.currentUser.value?.id !== identity) return;
      items.value = value.items;
      total.value = value.total;
      if (page.value > Math.max(1, Math.ceil(value.total / 20))) await setPage(Math.max(1, Math.ceil(value.total / 20)));
    } catch (cause) {
      if (alive && current === version) error.value = cause instanceof Error ? cause.message : t("admin-media.guestbook.loadFailed");
    } finally {
      if (alive && current === version) pending.value = false;
    }
  }
  async function focus(id) {
    focusId.value = id;
    const current = ++detailVersion, identity = auth.currentUser.value?.id;
    detailPending.value = true;
    detailError.value = "";
    try {
      const item = await repo.adminDetail(id);
      if (alive && current === detailVersion && identity === auth.currentUser.value?.id) selected.value = item;
    } catch (cause) {
      if (alive && current === detailVersion) detailError.value = cause instanceof Error ? cause.message : t("admin-media.guestbook.loadFailed");
    } finally {
      if (alive && current === detailVersion) detailPending.value = false;
    }
  }
  function close() {
    detailVersion++;
    selected.value = null;
    focusId.value = null;
    detailPending.value = false;
    detailError.value = "";
  }
  async function apply() {
    const query = Object.fromEntries(Object.entries({
      q: q.value.trim(),
      status: status.value === "all" ? "" : status.value,
      unanswered: unanswered.value ? "true" : "",
      date: date.value
    }).filter(([, value]) => !!value));
    if (JSON.stringify(query) === JSON.stringify(route.query)) await load();
    else await router.replace({
      path: "/admin/guestbook",
      query
    });
  }
  function setPage(value) {
    return router.replace({
      path: "/admin/guestbook",
      query: {
        ...route.query,
        page: value > 1 ? String(value) : void 0
      }
    });
  }
  async function change(note, patch, remove = false) {
    if (busy.value.includes(note.id) || !auth.isLoggedIn.value) return;
    if (remove && !(void 0).confirm(t("admin-media.guestbook.removeConfirm"))) return;
    const identity = auth.currentUser.value?.id;
    busy.value.push(note.id);
    error.value = "";
    try {
      if (remove) await repo.remove(note.id, note.revision);
      else await repo.update(note.id, {
        ...patch,
        revision: note.revision
      });
      cache.invalidate(note.id);
      app.runWithContext(() => refreshNuxtData("guestbook-metadata"));
      if (!alive || identity !== auth.currentUser.value?.id) return;
      if (selected.value?.id === note.id) {
        if (remove) close();
        else await focus(note.id);
      }
      await load();
    } catch (cause) {
      if (alive && identity === auth.currentUser.value?.id) {
        const message = cause instanceof Error ? cause.message : t("admin-media.guestbook.mutateFailed");
        if (cause.statusCode === 409) await load();
        error.value = message;
      }
    } finally {
      busy.value = busy.value.filter((id) => id !== note.id);
    }
  }
  async function batch(action) {
    const notes = selection.selectedItems.value;
    if (!notes.length || batchBusy.value || busy.value.length || !auth.isLoggedIn.value) return;
    const remove = action === "delete";
    if (remove && !(void 0).confirm(t("admin-media.guestbook.batchRemoveConfirm", { count: notes.length }, notes.length))) return;
    const identity = auth.currentUser.value?.id;
    const ids = notes.map((note) => note.id);
    batchBusy.value = action;
    busy.value.push(...ids);
    error.value = "";
    try {
      const body = { items: notes.map((note) => ({
        id: note.id,
        revision: note.revision
      })) };
      const result = remove ? await adminApi("/admin/guestbook/batch", {
        method: "DELETE",
        body
      }) : await adminApi("/admin/guestbook/batch", {
        method: "PATCH",
        body: {
          ...body,
          status: action
        }
      });
      ids.forEach((id) => cache.invalidate(id));
      app.runWithContext(() => refreshNuxtData("guestbook-metadata"));
      if (!alive || identity !== auth.currentUser.value?.id) return;
      selection.clear();
      if (selected.value && ids.includes(selected.value.id)) {
        if (remove) close();
        else await focus(selected.value.id);
      }
      await load();
      const message = describeBatchResult(result, t(`admin-media.guestbook.batchDone.${action}`), (count) => t("admin-media.guestbook.batchNoun", count), t);
      if (result.failedCount) error.value = message;
      else toast.success(message);
    } catch (cause) {
      if (alive && identity === auth.currentUser.value?.id) error.value = apiErrorMessage(cause, "admin-media.guestbook.batchFailed", { t });
    } finally {
      batchBusy.value = "";
      busy.value = busy.value.filter((id) => !ids.includes(id));
    }
  }
  watch(() => route.fullPath, () => {
    if (route.path !== "/admin/guestbook") return;
    q.value = read("q");
    status.value = read("status") || "all";
    unanswered.value = read("unanswered") === "true";
    date.value = read("date");
    load();
  });
  watch(auth.isLoggedIn, (value) => {
    if (value) load();
  });
  watch(() => auth.currentUser.value?.id, (next) => {
    if (next && actor && next !== actor) {
      version++;
      close();
      items.value = [];
      load();
    }
    if (next) actor = next;
  });
  onScopeDispose(() => {
    alive = false;
    version++;
    detailVersion++;
  });
  return {
    isLoggedIn: auth.isLoggedIn,
    restoring: auth.restoringPending,
    q,
    status,
    unanswered,
    date,
    page,
    items,
    total,
    pending,
    error,
    busy,
    selected,
    detailPending,
    detailError,
    load,
    focus,
    close,
    apply,
    setPage,
    change,
    selection,
    batchBusy,
    batch,
    retryDetail: () => focusId.value !== null && focus(focusId.value)
  };
}
var guestbook_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "guestbook",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-media.guestbook.title"),
      robots: "noindex, nofollow"
    });
    const { load} = useAdminGuestbook();
    computed(() => [
      {
        key: "published",
        label: t("admin-media.guestbook.batchPublish"),
        icon: "lucide:check"
      },
      {
        key: "hidden",
        label: t("admin-media.guestbook.batchHide"),
        icon: "lucide:eye-off"
      },
      {
        key: "delete",
        label: t("admin-media.guestbook.batchRemove"),
        icon: "lucide:trash-2",
        danger: true
      }
    ]);
    const interactions = useGuestbookInteractions(async () => {
      await load();
    }, "admin");
    ref(null);
    ref(null);
    computed(() => ({
      draft: interactions.state.draft,
      replyTo: interactions.state.reply,
      ready: interactions.ready.value,
      expired: interactions.expired.value,
      submitting: interactions.state.submitting,
      error: interactions.state.error,
      notice: interactions.state.notice,
      storageError: interactions.state.storageError,
      hasRecovery: !!interactions.state.recovery,
      identityLabel: t("admin-media.guestbook.owner")
    }));
    useSiteTimeZone();
    onBeforeRouteLeave(() => {
      if (interactions.state.submitting) return false;
      if (interactions.state.draft.trim()) {
        interactions.persist();
        return (void 0).confirm(t("admin-media.guestbook.leaveConfirm"));
      }
      return true;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminPageHeader = PageHeader_default;
      const _component_NuxtLink = NuxtLink;
      const _component_ClientOnly = ClientOnly;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "admin-guestbook" }, _attrs))} data-v-1d187b55>`);
      _push(ssrRenderComponent(_component_AdminPageHeader, { title: _ctx.$t("admin-media.guestbook.title") }, {
        actions: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_NuxtLink, {
            class: "admin-btn admin-btn--ghost",
            to: "/guestbook"
          }, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) _push3(`${ssrInterpolate(_ctx.$t("admin-media.guestbook.viewPublic"))}`);
              else return [createTextVNode(toDisplayString(_ctx.$t("admin-media.guestbook.viewPublic")), 1)];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_NuxtLink, {
            class: "admin-btn admin-btn--ghost",
            to: "/guestbook"
          }, {
            default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("admin-media.guestbook.viewPublic")), 1)]),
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
var _sfc_setup = guestbook_vue_vue_type_script_setup_true_lang_default.setup;
guestbook_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/guestbook.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var guestbook_default = /* @__PURE__ */ _plugin_vue_export_helper_default(guestbook_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1d187b55"]]);

export { guestbook_default as default };
//# sourceMappingURL=guestbook-d4LRociD.mjs.map
