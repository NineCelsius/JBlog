import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, k as useRoute, i as useAdminApi, b as useCurrentUser, f as useState, N as NuxtLink, s as ssrRenderList$1, Z as formatDateTime } from '../virtual/entry.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { P as PageHeader_default } from './PageHeader-DWpjTgST.mjs';
import { L as ListSkeleton_default } from './ListSkeleton-BLTXGsNN.mjs';
import { u as useAdminReadResource } from './useAdminReadResource-d7oOiSeW.mjs';
import { defineComponent, computed, ref, watch, onScopeDispose, mergeProps, unref, withCtx, createTextVNode, toDisplayString, nextTick, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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

var OperationTask_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "OperationTask",
  __ssrInlineRender: true,
  props: {
    task: {},
    disabled: { type: Boolean }
  },
  emits: ["retry"],
  setup(__props) {
    const { t } = useI18n();
    const states = [
      "queued",
      "running",
      "retry",
      "succeeded",
      "failed",
      "uncertain",
      "paused",
      "restored"
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<article${ssrRenderAttrs(mergeProps({
        class: "operation-task",
        "data-operation-task-id": __props.task.id,
        tabindex: "-1"
      }, _attrs))} data-v-82ce696c><h3 data-v-82ce696c>${ssrInterpolate(__props.task.outcome?.recoveryVerified ? unref(t)("admin-system.operationTask.kindRecovery") : __props.task.kind === "mail" ? unref(t)("admin-system.operationTask.kindMail") : unref(t)("admin-system.operationTask.kindBackup"))} \xB7 ${ssrInterpolate(states.includes(__props.task.state) ? unref(t)(`admin-system.operationTask.state.${__props.task.state}`) : __props.task.state)}</h3><p data-v-82ce696c>${ssrInterpolate(("formatDateTime" in _ctx ? _ctx.formatDateTime : unref(formatDateTime))(__props.task.createdAt))} \xB7 ${ssrInterpolate(unref(t)("admin-system.operationTask.attempts", { count: __props.task.attempts }, __props.task.attempts))}</p>`);
      if (__props.task.outcome?.suppressed) _push(`<p data-v-82ce696c>${ssrInterpolate(unref(t)("admin-system.operationTask.suppressed"))}</p>`);
      else if (__props.task.kind === "mail" && __props.task.outcome?.accepted) _push(`<p data-v-82ce696c>${ssrInterpolate(unref(t)("admin-system.operationTask.accepted"))}</p>`);
      else _push(`<!---->`);
      if (__props.task.kind === "backup" && __props.task.outcome?.integrityVerified) _push(`<p data-v-82ce696c>${ssrInterpolate(unref(t)("admin-system.operationTask.integrityVerified"))}${ssrInterpolate(__props.task.outcome.transferConfigured ? __props.task.outcome.transferVerified ? unref(t)("admin-system.operationTask.transferVerified") : unref(t)("admin-system.operationTask.transferUnverified") : unref(t)("admin-system.operationTask.transferNotConfigured"))}${ssrInterpolate(__props.task.outcome.recoveryVerified ? unref(t)("admin-system.operationTask.recoveryRecorded") : unref(t)("admin-system.operationTask.recoveryMissing"))}</p>`);
      else _push(`<!---->`);
      if (__props.task.state === "uncertain") _push(`<p data-v-82ce696c>${ssrInterpolate(__props.task.outcome?.accepted ? unref(t)("admin-system.operationTask.uncertainAccepted") : unref(t)("admin-system.operationTask.uncertainUnknown"))}</p>`);
      else _push(`<!---->`);
      if (__props.task.state === "restored") _push(`<p data-v-82ce696c>${ssrInterpolate(unref(t)("admin-system.operationTask.restored"))}</p>`);
      else _push(`<!---->`);
      if (__props.task.outcome?.recoveryVerified) _push(`<p data-v-82ce696c>${ssrInterpolate(unref(t)("admin-system.operationTask.recoveryVerified"))}</p>`);
      else _push(`<!---->`);
      if (__props.task.errorCode) _push(`<p data-v-82ce696c>${ssrInterpolate(unref(t)("admin-system.operationTask.errorCode", { code: __props.task.errorCode }))}</p>`);
      else _push(`<!---->`);
      if ([
        "failed",
        "uncertain",
        "restored"
      ].includes(__props.task.state)) _push(`<button type="button"${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""} data-v-82ce696c>${ssrInterpolate(unref(t)("admin-system.operationTask.retry"))}</button>`);
      else _push(`<!---->`);
      _push(`</article>`);
    };
  }
});
var _sfc_setup$1 = OperationTask_vue_vue_type_script_setup_true_lang_default.setup;
OperationTask_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/OperationTask.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var OperationTask_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(OperationTask_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-82ce696c"]]), { __name: "AdminOperationTask" });
var operations_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "operations",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-system.operations.title"),
      robots: "noindex, nofollow"
    });
    const route = useRoute(), api = useAdminApi(), auth = useCurrentUser();
    const contentContext = useState("page-content-context", () => "");
    const page = computed(() => Math.max(1, Number.isSafeInteger(Number(route.query.page)) ? Number(route.query.page) : 1));
    const { data, pending, error, refresh, captureOwnership } = useAdminReadResource();
    const focused = ref(null), focusedError = ref(""), working = ref(""), actionError = ref("");
    let version = 0, alive = true;
    function date(value) {
      return value && formatDateTime(value) || t("admin-system.operations.noRecord");
    }
    async function focusTask() {
      const turn = ++version;
      const owns = captureOwnership();
      focused.value = null;
      focusedError.value = "";
      const id = typeof route.query.task === "string" ? route.query.task : "";
      if (!id || !data.value) return;
      if (!/^[0-9a-f-]{36}$/i.test(id)) {
        focusedError.value = t("admin-system.operations.invalidTask");
        return;
      }
      try {
        const task = await api(`/admin/operations/tasks/${id}`);
        if (alive && turn === version && owns()) focused.value = task;
      } catch {
        if (alive && turn === version && owns()) focusedError.value = t("admin-system.operations.taskUnavailable");
      }
    }
    watch(() => route.fullPath, () => {
      refresh();
    });
    watch([
      () => route.fullPath,
      () => auth.currentUser.value?.id,
      contentContext
    ], () => {
      version++;
      focused.value = null;
      focusedError.value = "";
      working.value = "";
      actionError.value = "";
    }, { flush: "sync" });
    watch(data, () => {
      focusTask();
    });
    onScopeDispose(() => {
      alive = false;
      version++;
    });
    async function retryTask(task) {
      if (working.value || ![
        "failed",
        "uncertain",
        "restored"
      ].includes(task.state)) return;
      const acknowledgement = task.state === "uncertain" ? "\u5DF2\u6838\u5BF9\u672A\u9001\u8FBE\u5E76\u627F\u62C5\u91CD\u590D\u6295\u9012\u98CE\u9669" : task.state === "restored" ? "\u660E\u786E\u91CD\u65B0\u6295\u9012\u6062\u590D\u524D\u4EFB\u52A1" : "\u91CD\u8BD5\u5931\u8D25\u4EFB\u52A1";
      const confirmKind = task.state === "uncertain" ? "uncertain" : task.state === "restored" ? "restored" : "failed";
      if (!(void 0).confirm(t("admin-system.operations.retryConfirm", { action: t(`admin-system.operations.retryAction.${confirmKind}`) }))) return;
      const owns = captureOwnership();
      working.value = task.id;
      actionError.value = "";
      try {
        await api(`/admin/operations/tasks/${task.id}/retry`, {
          method: "POST",
          body: {
            expectedState: task.state,
            expectedAttempts: task.attempts,
            acknowledgement
          }
        });
        if (owns()) {
          await refresh();
          await nextTick();
          if (owns()) (void 0).querySelector(`[data-operation-task-id="${task.id}"]`)?.focus();
        }
      } catch {
        if (owns()) actionError.value = t("admin-system.operations.retryFailed");
      } finally {
        if (owns()) working.value = "";
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminPageHeader = PageHeader_default;
      const _component_NuxtLink = NuxtLink;
      const _component_AdminListSkeleton = ListSkeleton_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_AdminOperationTask = OperationTask_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "operations" }, _attrs))} data-v-b9b8c3b8>`);
      _push(ssrRenderComponent(_component_AdminPageHeader, {
        title: unref(t)("admin-system.operations.title"),
        intro: unref(t)("admin-system.operations.intro")
      }, null, _parent));
      _push(`<nav class="operations__toolbar"${ssrRenderAttr("aria-label", unref(t)("admin-system.operations.toolbar"))} data-v-b9b8c3b8>`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/notifications" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(unref(t)("admin-system.nav.notifications"))}`);
          else return [createTextVNode(toDisplayString(unref(t)("admin-system.nav.notifications")), 1)];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/maintenance" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(unref(t)("admin-system.nav.maintenance"))}`);
          else return [createTextVNode(toDisplayString(unref(t)("admin-system.nav.maintenance")), 1)];
        }),
        _: 1
      }, _parent));
      _push(`<button type="button"${ssrIncludeBooleanAttr(unref(pending)) ? " disabled" : ""} data-v-b9b8c3b8>${ssrInterpolate(unref(t)("admin-system.operations.refresh"))}</button></nav>`);
      if (unref(pending) && !unref(error)) _push(ssrRenderComponent(_component_AdminListSkeleton, {
        label: unref(t)("admin-system.operations.loading"),
        rows: !!unref(data) ? 0 : 4
      }, null, _parent));
      else _push(`<!---->`);
      if (unref(error)) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        compact: !!unref(data),
        pending: unref(pending),
        title: unref(error),
        onRetry: unref(refresh)
      }, null, _parent));
      else _push(`<!---->`);
      if (unref(error) && unref(data)) _push(`<p role="status" data-v-b9b8c3b8>${ssrInterpolate(unref(t)("admin-system.operations.stale"))}</p>`);
      else _push(`<!---->`);
      if (unref(actionError)) _push(`<p role="alert" data-v-b9b8c3b8>${ssrInterpolate(unref(actionError))}</p>`);
      else _push(`<!---->`);
      if (unref(data)) {
        _push(`<!--[--><section${ssrRenderAttr("aria-label", unref(t)("admin-system.operations.checks"))} data-v-b9b8c3b8><h2 data-v-b9b8c3b8>${ssrInterpolate(unref(t)("admin-system.operations.checks"))}</h2><p${ssrRenderAttr("role", unref(data).databaseAvailable ? void 0 : "alert")} data-v-b9b8c3b8>${ssrInterpolate(unref(t)("admin-system.operations.database", { status: unref(data).databaseAvailable ? unref(t)("admin-system.operations.databaseOk") : unref(t)("admin-system.operations.databaseDown") }))}</p>`);
        if (unref(data).storage) _push(`<p${ssrRenderAttr("role", unref(data).storage.low ? "alert" : void 0)} data-v-b9b8c3b8>${ssrInterpolate(unref(t)("admin-system.operations.storage", { size: (unref(data).storage.availableBytes / 1024 ** 3).toFixed(1) }))}${ssrInterpolate(unref(data).storage.low ? unref(t)("admin-system.operations.storageLow") : "")}</p>`);
        else _push(`<p role="alert" data-v-b9b8c3b8>${ssrInterpolate(unref(t)("admin-system.operations.storageUnavailable"))}</p>`);
        _push(`<p data-v-b9b8c3b8>${ssrInterpolate(unref(t)("admin-system.operations.email", { status: !unref(data).configured.email.enabled || !unref(data).configured.email.configured ? unref(t)("admin-system.operations.notConfigured") : unref(data).runtime?.control.externalPaused ? unref(t)("admin-system.operations.paused") : unref(t)("admin-system.operations.emailReady") }))}</p><p data-v-b9b8c3b8>${ssrInterpolate(unref(t)("admin-system.operations.backup", { status: !unref(data).configured.backup.enabled || !unref(data).configured.backup.configured ? unref(t)("admin-system.operations.notConfigured") : unref(data).runtime?.control.backupPaused ? unref(t)("admin-system.operations.paused") : unref(t)("admin-system.operations.backupReady") }))}</p>`);
        if (unref(data).backupOverdue) _push(`<p role="alert" data-v-b9b8c3b8>${ssrInterpolate(unref(t)("admin-system.operations.backupOverdue"))}</p>`);
        else _push(`<!---->`);
        _push(`<p data-v-b9b8c3b8>${ssrInterpolate(unref(t)("admin-system.operations.channelNote"))}</p></section>`);
        if (unref(data).runtime) {
          _push(`<!--[--><p data-v-b9b8c3b8>${ssrInterpolate(unref(t)("admin-system.operations.lastRuns", {
            backup: date(unref(data).runtime.lastVerifiedBackup),
            recovery: date(unref(data).runtime.lastRecovery)
          }))}</p>`);
          if (unref(data).runtime.failures) _push(`<p role="alert" data-v-b9b8c3b8>${ssrInterpolate(unref(t)("admin-system.operations.failures", { count: unref(data).runtime.failures }, unref(data).runtime.failures))}</p>`);
          else _push(`<!---->`);
          if (unref(focusedError)) _push(`<p role="alert" data-v-b9b8c3b8>${ssrInterpolate(unref(focusedError))}</p>`);
          else _push(`<!---->`);
          if (unref(focused)) {
            _push(`<section${ssrRenderAttr("aria-label", unref(t)("admin-system.operations.focused"))} data-v-b9b8c3b8><h2 data-v-b9b8c3b8>${ssrInterpolate(unref(t)("admin-system.operations.focused"))}</h2>`);
            _push(ssrRenderComponent(_component_AdminOperationTask, {
              task: unref(focused),
              disabled: !!unref(working),
              onRetry: retryTask
            }, null, _parent));
            _push(`</section>`);
          } else _push(`<!---->`);
          _push(`<h2 data-v-b9b8c3b8>${ssrInterpolate(unref(t)("admin-system.operations.tasks"))}</h2>`);
          if (!unref(data).runtime.tasks.length) _push(`<p data-v-b9b8c3b8>${ssrInterpolate(unref(t)("admin-system.operations.noTasks"))}</p>`);
          else _push(`<!---->`);
          _push(`<!--[-->`);
          ssrRenderList$1(unref(data).runtime.tasks, (task) => {
            _push(ssrRenderComponent(_component_AdminOperationTask, {
              key: task.id,
              task,
              disabled: !!unref(working),
              onRetry: retryTask
            }, null, _parent));
          });
          _push(`<!--]--><nav class="operations__pagination"${ssrRenderAttr("aria-label", unref(t)("admin-system.operations.pagination"))} data-v-b9b8c3b8>`);
          if (unref(page) > 1) _push(ssrRenderComponent(_component_NuxtLink, { to: { query: { page: unref(page) - 1 } } }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(`${ssrInterpolate(unref(t)("admin-system.operations.prev"))}`);
              else return [createTextVNode(toDisplayString(unref(t)("admin-system.operations.prev")), 1)];
            }),
            _: 1
          }, _parent));
          else _push(`<!---->`);
          _push(`<span data-v-b9b8c3b8>${ssrInterpolate(unref(page))} / ${ssrInterpolate(Math.max(1, Math.ceil(unref(data).runtime.total / 20)))}</span>`);
          if (unref(page) * 20 < unref(data).runtime.total) _push(ssrRenderComponent(_component_NuxtLink, { to: { query: { page: unref(page) + 1 } } }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(`${ssrInterpolate(unref(t)("admin-system.operations.next"))}`);
              else return [createTextVNode(toDisplayString(unref(t)("admin-system.operations.next")), 1)];
            }),
            _: 1
          }, _parent));
          else _push(`<!---->`);
          _push(`</nav><!--]-->`);
        } else _push(`<!---->`);
        _push(`<!--]-->`);
      } else _push(`<!---->`);
      _push(`</section>`);
    };
  }
});
var _sfc_setup = operations_vue_vue_type_script_setup_true_lang_default.setup;
operations_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/operations.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var operations_default = /* @__PURE__ */ _plugin_vue_export_helper_default(operations_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b9b8c3b8"]]);

export { operations_default as default };
//# sourceMappingURL=operations-B98CbxmN.mjs.map
