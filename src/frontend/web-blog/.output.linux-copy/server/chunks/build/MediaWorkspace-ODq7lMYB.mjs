import { _ as _plugin_vue_export_helper_default, i as useAdminApi, b as useCurrentUser, f as useState, e as currentTranslate, k as useRoute, c as useRouter, V as onBeforeRouteUpdate, o as onBeforeRouteLeave, s as ssrRenderList$1, j as useToast, N as NuxtLink, u as useI18n, T as Tooltip_default, x as components_default, g as randomUuid } from '../virtual/entry.mjs';
import { a as apiErrorMessage, c as apiResponseMessage } from './apiError-ow5lDKtu.mjs';
import { defineComponent, watch, mergeProps, unref, reactive, computed, ref, nextTick, useId, withCtx, createTextVNode, toDisplayString, createVNode, markRaw, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderAttrs, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';

var MediaLibraryUpload_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MediaLibraryUpload",
  __ssrInlineRender: true,
  props: { controller: {} },
  setup(__props) {
    const { uploadAlt, jobs, ready, working, uploading, chooseFiles, dropFiles, retry } = __props.controller;
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[--><div class="media-library__drop" data-v-942abecf><p data-v-942abecf>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.uploadRules"))}</p><p data-v-942abecf>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.uploadPrivacy"))}</p><label data-v-942abecf>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.chooseFiles"))}<input type="file" accept="image/jpeg,image/png,image/webp" multiple${ssrIncludeBooleanAttr(unref(uploading) || unref(working) || !unref(ready)) ? " disabled" : ""} data-v-942abecf></label><label data-v-942abecf>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.defaultAlt"))}<input${ssrRenderAttr("value", unref(uploadAlt))} maxlength="300"${ssrIncludeBooleanAttr(unref(uploading) || unref(working) || !unref(ready)) ? " disabled" : ""} data-v-942abecf></label></div>`);
      if (unref(jobs).length) {
        _push(`<ul class="media-library__jobs" data-v-942abecf><!--[-->`);
        ssrRenderList$1(unref(jobs), (job) => {
          _push(`<li data-v-942abecf><span class="media-library__job-name" data-v-942abecf>${ssrInterpolate(job.name)} \xB7 ${ssrInterpolate(job.status === "done" ? _ctx.$t("admin-media.mediaLibrary.job.done") : job.status === "processing" ? _ctx.$t("admin-media.mediaLibrary.job.processing") : job.status === "failed" ? _ctx.$t("admin-media.mediaLibrary.job.failed") : job.status === "queued" ? _ctx.$t("admin-media.mediaLibrary.job.queued") : _ctx.$t("admin-media.mediaLibrary.job.uploading", { progress: job.progress }))}</span>`);
          if (job.status === "uploading" || job.status === "processing") _push(`<progress${ssrRenderAttr("value", job.progress)} max="100"${ssrRenderAttr("aria-label", _ctx.$t("admin-media.mediaLibrary.job.progressLabel", { name: job.name }))} data-v-942abecf></progress>`);
          else _push(`<!---->`);
          if (job.error) _push(`<span role="alert" data-v-942abecf>${ssrInterpolate(job.error)}</span>`);
          else _push(`<!---->`);
          if (job.status === "failed" && job.file) _push(`<button type="button"${ssrIncludeBooleanAttr(unref(uploading) || unref(working) || !unref(ready)) ? " disabled" : ""} data-v-942abecf>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.job.retry"))}</button>`);
          else _push(`<!---->`);
          _push(`</li>`);
        });
        _push(`<!--]--></ul>`);
      } else _push(`<!---->`);
      _push(`<!--]-->`);
    };
  }
});
var _sfc_setup$7 = MediaLibraryUpload_vue_vue_type_script_setup_true_lang_default.setup;
MediaLibraryUpload_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/MediaLibraryUpload.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var MediaLibraryUpload_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MediaLibraryUpload_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-942abecf"]]), { __name: "AdminMediaLibraryUpload" });
var MediaLibraryFilters_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MediaLibraryFilters",
  __ssrInlineRender: true,
  props: {
    selectable: { type: Boolean },
    controller: {}
  },
  setup(__props) {
    const { search, deleted, orientation, usage, hasDirtyMetadata, pending, ready, working, searchMedia } = __props.controller;
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[--><form class="media-library__filters" data-v-e8286303><input${ssrRenderAttr("value", unref(search))} class="media-library__search"${ssrIncludeBooleanAttr(!unref(ready) || unref(working)) ? " disabled" : ""}${ssrRenderAttr("placeholder", _ctx.$t("admin-media.mediaLibrary.searchPlaceholder"))}${ssrRenderAttr("aria-label", _ctx.$t("admin-media.mediaLibrary.searchLabel"))} maxlength="128" data-v-e8286303>`);
      if (!__props.selectable) _push(`<select${ssrIncludeBooleanAttr(!unref(ready) || unref(working)) ? " disabled" : ""}${ssrRenderAttr("aria-label", _ctx.$t("admin-media.mediaLibrary.stateLabel"))} data-v-e8286303><option value="false" data-v-e8286303${ssrIncludeBooleanAttr(Array.isArray(unref(deleted)) ? ssrLooseContain(unref(deleted), "false") : ssrLooseEqual(unref(deleted), "false")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.stateAvailable"))}</option><option value="true" data-v-e8286303${ssrIncludeBooleanAttr(Array.isArray(unref(deleted)) ? ssrLooseContain(unref(deleted), "true") : ssrLooseEqual(unref(deleted), "true")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.stateDeleted"))}</option></select>`);
      else _push(`<!---->`);
      _push(`<select${ssrIncludeBooleanAttr(!unref(ready) || unref(working) || unref(hasDirtyMetadata)) ? " disabled" : ""}${ssrRenderAttr("aria-label", _ctx.$t("admin-media.mediaLibrary.orientationLabel"))} data-v-e8286303><option value="" data-v-e8286303${ssrIncludeBooleanAttr(Array.isArray(unref(orientation)) ? ssrLooseContain(unref(orientation), "") : ssrLooseEqual(unref(orientation), "")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.orientationAll"))}</option><option value="landscape" data-v-e8286303${ssrIncludeBooleanAttr(Array.isArray(unref(orientation)) ? ssrLooseContain(unref(orientation), "landscape") : ssrLooseEqual(unref(orientation), "landscape")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.orientationLandscape"))}</option><option value="portrait" data-v-e8286303${ssrIncludeBooleanAttr(Array.isArray(unref(orientation)) ? ssrLooseContain(unref(orientation), "portrait") : ssrLooseEqual(unref(orientation), "portrait")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.orientationPortrait"))}</option><option value="square" data-v-e8286303${ssrIncludeBooleanAttr(Array.isArray(unref(orientation)) ? ssrLooseContain(unref(orientation), "square") : ssrLooseEqual(unref(orientation), "square")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.orientationSquare"))}</option></select><select${ssrIncludeBooleanAttr(!unref(ready) || unref(working) || unref(hasDirtyMetadata)) ? " disabled" : ""}${ssrRenderAttr("aria-label", _ctx.$t("admin-media.mediaLibrary.usageLabel"))} data-v-e8286303><option value="" data-v-e8286303${ssrIncludeBooleanAttr(Array.isArray(unref(usage)) ? ssrLooseContain(unref(usage), "") : ssrLooseEqual(unref(usage), "")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.usageAll"))}</option><option value="used" data-v-e8286303${ssrIncludeBooleanAttr(Array.isArray(unref(usage)) ? ssrLooseContain(unref(usage), "used") : ssrLooseEqual(unref(usage), "used")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.usageUsed"))}</option><option value="unused" data-v-e8286303${ssrIncludeBooleanAttr(Array.isArray(unref(usage)) ? ssrLooseContain(unref(usage), "unused") : ssrLooseEqual(unref(usage), "unused")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.usageUnused"))}</option></select><button${ssrRenderAttr("aria-busy", unref(pending))} type="submit"${ssrIncludeBooleanAttr(unref(pending) || !unref(ready) || unref(working)) ? " disabled" : ""} data-v-e8286303>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.search"))}</button></form><p data-v-e8286303>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.usageHint"))}</p><!--]-->`);
    };
  }
});
var _sfc_setup$6 = MediaLibraryFilters_vue_vue_type_script_setup_true_lang_default.setup;
MediaLibraryFilters_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/MediaLibraryFilters.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var MediaLibraryFilters_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MediaLibraryFilters_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e8286303"]]), { __name: "AdminMediaLibraryFilters" });
var MAX_UPLOAD_BYTES = 8388608;
function readMediaOrientation(value) {
  return typeof value === "string" && [
    "landscape",
    "portrait",
    "square"
  ].includes(value) ? value : "";
}
function readMediaUsage(value) {
  return typeof value === "string" && ["used", "unused"].includes(value) ? value : "";
}
function readMediaPage(value) {
  const page = Number(value);
  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}
function mediaLastPage(total) {
  return Math.max(1, Math.ceil(total / 20));
}
function mediaListQuery(filters) {
  return {
    page: filters.page,
    pageSize: 20,
    search: filters.search || void 0,
    deleted: filters.deleted,
    orientation: filters.orientation || void 0,
    usage: filters.usage || void 0
  };
}
function mediaAddressQuery(filters) {
  return {
    ...filters.search ? { search: filters.search } : {},
    ...filters.deleted === "true" ? { deleted: "true" } : {},
    ...filters.orientation ? { orientation: filters.orientation } : {},
    ...filters.usage ? { usage: filters.usage } : {},
    ...filters.page > 1 ? { page: String(filters.page) } : {}
  };
}
function isAcceptedMediaUpload(file) {
  return file.size <= MAX_UPLOAD_BYTES && /\.(jpe?g|png|webp)$/i.test(file.name);
}
function mediaErrorText(cause, t) {
  return cause instanceof Error ? cause.message : t("admin-media.mediaMessages.operationFailed");
}
function referencedRemovalResult(asset, refs, t) {
  return {
    id: asset.id,
    name: asset.name,
    status: "referenced",
    message: t("admin-media.mediaMessages.referencedResult", { total: refs.total }),
    references: refs
  };
}
function failedRemovalResult(asset, cause, checked, t) {
  const message = apiResponseMessage(cause) ?? mediaErrorText(cause, t);
  return {
    id: asset.id,
    name: asset.name,
    status: "failed",
    message: checked ? t("admin-media.mediaMessages.removeFailedRecheck", { message }) : t("admin-media.mediaMessages.checkFailed", { message })
  };
}
var mediaReferenceLabelKeys = {
  post: "admin-media.mediaLibrary.kind.post",
  revision: "admin-media.mediaLibrary.kind.revision",
  flash: "admin-media.mediaLibrary.kind.flash",
  site: "admin-media.mediaLibrary.kind.site",
  "site-revision": "admin-media.mediaLibrary.kind.siteRevision",
  comment: "admin-media.mediaLibrary.kind.comment",
  "flash-comment": "admin-media.mediaLibrary.kind.flashComment",
  moment: "admin-media.mediaLibrary.kind.moment",
  "moment-comment": "admin-media.mediaLibrary.kind.momentComment",
  guestbook: "admin-media.mediaLibrary.kind.guestbook",
  gallery: "admin-media.mediaLibrary.kind.gallery",
  project: "admin-media.mediaLibrary.kind.project",
  link: "admin-media.mediaLibrary.kind.link",
  "image-prompt": "admin-media.mediaLibrary.kind.imagePrompt",
  subscription: "admin-media.mediaLibrary.kind.subscription"
};
var mediaRemovalStatusKeys = {
  removed: "admin-media.mediaLibrary.removal.removed",
  referenced: "admin-media.mediaLibrary.removal.referenced",
  failed: "admin-media.mediaLibrary.removal.failed"
};
function mediaReferenceLabel(item, t) {
  const label = t(mediaReferenceLabelKeys[item.kind]);
  return (item.kind === "revision" || item.kind === "site-revision") && item.revision != null ? t("admin-media.mediaLibrary.references.versioned", {
    label,
    revision: item.revision
  }) : label;
}
function useMediaReferenceLabel() {
  const { t } = useI18n();
  const translate = (key, params) => params ? t(key, params) : t(key);
  return (item) => mediaReferenceLabel(item, translate);
}
var MediaLibraryReferences_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MediaLibraryReferences",
  __ssrInlineRender: true,
  props: { controller: {} },
  setup(__props, { expose: __expose }) {
    const { references, referenceId, referenceName, referenceLoading, referenceError, ready, working, showReferences, closeReferences } = __props.controller;
    const referenceLabel = useMediaReferenceLabel();
    const heading = ref(null);
    const headingId = `media-references-${useId()}`;
    const focus = () => heading.value?.focus();
    __expose({ focus });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "media-library__references",
        "aria-labelledby": headingId,
        "aria-busy": unref(referenceLoading)
      }, _attrs))} data-v-0bfda430><h3${ssrRenderAttr("id", headingId)} tabindex="-1" data-v-0bfda430>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.references.heading", { name: unref(referenceName) }))}`);
      if (unref(references)) _push(`<span data-v-0bfda430>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.references.count", { total: unref(references).total }))}</span>`);
      else _push(`<!---->`);
      _push(`</h3><p data-v-0bfda430>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.references.hint"))}</p><button type="button" data-v-0bfda430>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.references.close"))}</button>`);
      if (unref(referenceLoading)) _push(`<p role="status" data-v-0bfda430>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.references.loading"))}</p>`);
      else if (unref(referenceError)) _push(`<p role="alert" data-v-0bfda430>${ssrInterpolate(unref(referenceError))} <button type="button"${ssrIncludeBooleanAttr(!unref(ready) || unref(working)) ? " disabled" : ""} data-v-0bfda430>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.references.retry"))}</button></p>`);
      else if (unref(references)) {
        _push(`<!--[-->`);
        if (!unref(references).total) _push(`<p data-v-0bfda430>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.references.none"))}</p>`);
        else {
          _push(`<ul class="media-library__reference-list" data-v-0bfda430><!--[-->`);
          ssrRenderList$1(unref(references).items, (item, index) => {
            _push(`<li data-v-0bfda430>`);
            _push(ssrRenderComponent(_component_NuxtLink, { to: item.url }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) _push2(`${ssrInterpolate(item.title)}`);
                else return [createTextVNode(toDisplayString(item.title), 1)];
              }),
              _: 2
            }, _parent));
            _push(` \xB7 ${ssrInterpolate(unref(referenceLabel)(item))}</li>`);
          });
          _push(`<!--]--></ul>`);
        }
        if (unref(references).total) _push(`<div class="media-library__reference-pagination" data-v-0bfda430><button type="button"${ssrIncludeBooleanAttr(!unref(ready) || unref(working) || unref(references).page <= 1) ? " disabled" : ""} data-v-0bfda430>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.references.previous"))}</button><span data-v-0bfda430>${ssrInterpolate(unref(references).page)} / ${ssrInterpolate(Math.max(1, Math.ceil(unref(references).total / unref(references).pageSize)))}</span><button type="button"${ssrIncludeBooleanAttr(!unref(ready) || unref(working) || unref(references).page * unref(references).pageSize >= unref(references).total) ? " disabled" : ""} data-v-0bfda430>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.references.next"))}</button></div>`);
        else _push(`<!---->`);
        _push(`<!--]-->`);
      } else _push(`<!---->`);
      _push(`</section>`);
    };
  }
});
var _sfc_setup$5 = MediaLibraryReferences_vue_vue_type_script_setup_true_lang_default.setup;
MediaLibraryReferences_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/MediaLibraryReferences.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var MediaLibraryReferences_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MediaLibraryReferences_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-0bfda430"]]), { __name: "AdminMediaLibraryReferences" });
var MediaLibraryBatchBar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MediaLibraryBatchBar",
  __ssrInlineRender: true,
  props: {
    selectable: { type: Boolean },
    controller: {}
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const { deleted, items, jobs, pending, ready, working, uploading, hasDirtyMetadata, selectedIds, allSelected, someSelected, canBatchSelect, batchResults, batchProgress, toggleAll, clearSelection, removeSelected } = props.controller;
    const batchSummary = computed(() => {
      if (batchProgress.value || !batchResults.value.length) return "";
      const count = (status) => batchResults.value.filter((result) => result.status === status).length;
      return t("admin-media.mediaLibrary.batch.summary", {
        removed: count("removed"),
        referenced: count("referenced"),
        failed: count("failed")
      });
    });
    const batchHintId = `media-batch-hint-${useId()}`;
    const batchHint = computed(() => {
      if (canBatchSelect.value) return selectedIds.value.length ? "" : t("admin-media.mediaLibrary.batch.hintNoSelection");
      if (!ready.value || pending.value) return t("admin-media.mediaLibrary.batch.hintLoading");
      if (working.value || uploading.value) return t("admin-media.mediaLibrary.batch.hintBusy");
      if (jobs.value.some((job) => !!job.file)) return t("admin-media.mediaLibrary.batch.hintPendingJobs");
      if (hasDirtyMetadata.value) return t("admin-media.mediaLibrary.batch.hintDirty");
      return t("admin-media.mediaLibrary.batch.hintOwnership");
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonTooltip = Tooltip_default;
      const _component_Icon = components_default;
      _push(`<!--[-->`);
      if (!__props.selectable && unref(deleted) === "false") {
        _push(`<div class="media-library__batch" data-v-bcd27386><label class="media-library__selection" data-v-bcd27386>`);
        _push(ssrRenderComponent(_component_CommonTooltip, { content: _ctx.$t("admin-media.mediaLibrary.batch.selectHint") }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`<input type="checkbox"${ssrIncludeBooleanAttr(unref(allSelected)) ? " checked" : ""}${ssrRenderAttr("indeterminate", unref(someSelected))}${ssrIncludeBooleanAttr(!unref(canBatchSelect) || !unref(items).length) ? " disabled" : ""} data-v-bcd27386${_scopeId}>`);
            else return [createVNode("input", {
              type: "checkbox",
              checked: unref(allSelected),
              indeterminate: unref(someSelected),
              disabled: !unref(canBatchSelect) || !unref(items).length,
              onChange: unref(toggleAll)
            }, null, 40, [
              "checked",
              "indeterminate",
              "disabled",
              "onChange"
            ])];
          }),
          _: 1
        }, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.batch.selectAll"))}</label><span role="status" data-v-bcd27386>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.batch.selected", { count: unref(selectedIds).length }))}</span><button type="button"${ssrIncludeBooleanAttr(!unref(canBatchSelect) || !unref(selectedIds).length) ? " disabled" : ""} data-v-bcd27386>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.batch.clear"))}</button>`);
        _push(ssrRenderComponent(_component_CommonTooltip, { content: _ctx.$t("admin-media.mediaLibrary.batch.removeHint") }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<button type="button"${ssrIncludeBooleanAttr(!unref(canBatchSelect) || !unref(selectedIds).length) ? " disabled" : ""}${ssrRenderAttr("aria-describedby", batchHint.value ? batchHintId : void 0)} data-v-bcd27386${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:trash-2",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.batch.remove"))}</button>`);
            } else return [createVNode("button", {
              type: "button",
              disabled: !unref(canBatchSelect) || !unref(selectedIds).length,
              "aria-describedby": batchHint.value ? batchHintId : void 0,
              onClick: unref(removeSelected)
            }, [createVNode(_component_Icon, {
              name: "lucide:trash-2",
              "aria-hidden": "true"
            }), createTextVNode(" " + toDisplayString(_ctx.$t("admin-media.mediaLibrary.batch.remove")), 1)], 8, [
              "disabled",
              "aria-describedby",
              "onClick"
            ])];
          }),
          _: 1
        }, _parent));
        if (batchHint.value) _push(`<p${ssrRenderAttr("id", batchHintId)} class="media-library__batch-hint" data-v-bcd27386>${ssrInterpolate(batchHint.value)}</p>`);
        else _push(`<!---->`);
        _push(`</div>`);
      } else _push(`<!---->`);
      if (unref(batchProgress)) _push(`<p role="status" data-v-bcd27386>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.batch.progress", {
        completed: unref(batchProgress).completed,
        total: unref(batchProgress).total
      }))}</p>`);
      else _push(`<!---->`);
      if (batchSummary.value) _push(`<p role="status" class="media-library__batch-summary" data-v-bcd27386>${ssrInterpolate(batchSummary.value)}</p>`);
      else _push(`<!---->`);
      _push(`<!--]-->`);
    };
  }
});
var _sfc_setup$4 = MediaLibraryBatchBar_vue_vue_type_script_setup_true_lang_default.setup;
MediaLibraryBatchBar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/MediaLibraryBatchBar.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var MediaLibraryBatchBar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MediaLibraryBatchBar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-bcd27386"]]), { __name: "AdminMediaLibraryBatchBar" });
var MediaLibraryResults_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MediaLibraryResults",
  __ssrInlineRender: true,
  props: { controller: {} },
  emits: ["openReferences"],
  setup(__props, { emit: __emit }) {
    const { batchResults, ready, working } = __props.controller;
    const referenceLabel = useMediaReferenceLabel();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "media-library__results",
        "aria-label": _ctx.$t("admin-media.mediaLibrary.batch.resultsTitle")
      }, _attrs))} data-v-c18df8d0><h3 data-v-c18df8d0>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.batch.resultsTitle"))}</h3><ul data-v-c18df8d0><!--[-->`);
      ssrRenderList$1(unref(batchResults), (result) => {
        _push(`<li data-v-c18df8d0><p data-v-c18df8d0><strong data-v-c18df8d0>${ssrInterpolate(result.name)}</strong> \xB7 ${ssrInterpolate(_ctx.$t(unref(mediaRemovalStatusKeys)[result.status]))}</p><p data-v-c18df8d0>${ssrInterpolate(result.message)}</p>`);
        if (result.status === "referenced") {
          _push(`<!--[-->`);
          if (result.references?.items.length) {
            _push(`<ul class="media-library__reference-list" data-v-c18df8d0><!--[-->`);
            ssrRenderList$1(result.references.items, (item, index) => {
              _push(`<li data-v-c18df8d0>`);
              _push(ssrRenderComponent(_component_NuxtLink, { to: item.url }, {
                default: withCtx((_, _push2, _parent2, _scopeId) => {
                  if (_push2) _push2(`${ssrInterpolate(item.title)}`);
                  else return [createTextVNode(toDisplayString(item.title), 1)];
                }),
                _: 2
              }, _parent));
              _push(` \xB7 ${ssrInterpolate(unref(referenceLabel)(item))}</li>`);
            });
            _push(`<!--]--></ul>`);
          } else _push(`<!---->`);
          _push(`<button type="button"${ssrIncludeBooleanAttr(!unref(ready) || unref(working)) ? " disabled" : ""} data-v-c18df8d0>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.references.viewAll"))}`);
          if (result.references) _push(`<span data-v-c18df8d0>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.references.count", { total: result.references.total }))}</span>`);
          else _push(`<!---->`);
          _push(`</button><!--]-->`);
        } else _push(`<!---->`);
        _push(`</li>`);
      });
      _push(`<!--]--></ul></section>`);
    };
  }
});
var _sfc_setup$3 = MediaLibraryResults_vue_vue_type_script_setup_true_lang_default.setup;
MediaLibraryResults_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/MediaLibraryResults.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var MediaLibraryResults_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MediaLibraryResults_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-c18df8d0"]]), { __name: "AdminMediaLibraryResults" });
var MediaLibraryCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MediaLibraryCard",
  __ssrInlineRender: true,
  props: {
    asset: {},
    selectable: { type: Boolean },
    controller: {}
  },
  emits: ["openReferences", "use"],
  setup(__props, { emit: __emit }) {
    const { deleted, ready, working, uploading, altDrafts, descriptionDrafts, selectedIds, canBatchSelect, canSelect, toggleSelection, saveAlt, saveDescription, remove, restore } = __props.controller;
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<li${ssrRenderAttrs(mergeProps({ class: "media-library__card" }, _attrs))} data-v-899c72b3>`);
      if (!__props.selectable && unref(deleted) === "false" && !__props.asset.deleted) _push(`<label class="media-library__selection" data-v-899c72b3><input type="checkbox"${ssrIncludeBooleanAttr(unref(selectedIds).includes(__props.asset.id)) ? " checked" : ""}${ssrIncludeBooleanAttr(!unref(canBatchSelect)) ? " disabled" : ""}${ssrRenderAttr("aria-label", _ctx.$t("admin-media.mediaLibrary.asset.select", { name: __props.asset.name }))} data-v-899c72b3> ${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.asset.selectLabel"))}</label>`);
      else _push(`<!---->`);
      if (!__props.asset.deleted) _push(`<img${ssrRenderAttr("src", __props.asset.url)}${ssrRenderAttr("alt", __props.asset.alt || __props.asset.name)} loading="lazy" data-v-899c72b3>`);
      else {
        _push(`<div class="media-library__removed" data-v-899c72b3>`);
        _push(ssrRenderComponent(_component_Icon, { name: "lucide:image-off" }, null, _parent));
        _push(`${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.asset.removed"))}</div>`);
      }
      _push(`<strong class="media-library__asset-name" data-v-899c72b3>${ssrInterpolate(__props.asset.name)}</strong><p data-v-899c72b3>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.asset.size", {
        width: __props.asset.width,
        height: __props.asset.height,
        size: Math.ceil(__props.asset.byteSize / 1024)
      }))}</p><label data-v-899c72b3>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.asset.alt"))}<input${ssrRenderAttr("value", unref(altDrafts)[__props.asset.id])}${ssrRenderAttr("aria-label", _ctx.$t("admin-media.mediaLibrary.asset.altLabel", { name: __props.asset.name }))} maxlength="300"${ssrIncludeBooleanAttr(!unref(ready) || __props.asset.deleted || unref(working)) ? " disabled" : ""} data-v-899c72b3></label><label data-v-899c72b3>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.asset.description"))}<textarea${ssrRenderAttr("aria-label", _ctx.$t("admin-media.mediaLibrary.asset.descriptionLabel", { name: __props.asset.name }))} maxlength="1000" rows="3"${ssrIncludeBooleanAttr(!unref(ready) || __props.asset.deleted || unref(working)) ? " disabled" : ""} data-v-899c72b3>${ssrInterpolate(unref(descriptionDrafts)[__props.asset.id])}</textarea></label><div class="media-library__actions" data-v-899c72b3>`);
      if (!__props.asset.deleted) _push(`<button type="button"${ssrIncludeBooleanAttr(!unref(ready) || unref(working) || unref(altDrafts)[__props.asset.id] === __props.asset.alt) ? " disabled" : ""} data-v-899c72b3>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.asset.saveAlt"))}</button>`);
      else _push(`<!---->`);
      if (unref(altDrafts)[__props.asset.id] !== __props.asset.alt) _push(`<button type="button"${ssrIncludeBooleanAttr(!unref(ready) || unref(working)) ? " disabled" : ""} data-v-899c72b3>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.asset.cancelAlt"))}</button>`);
      else _push(`<!---->`);
      if (!__props.asset.deleted) _push(`<button type="button"${ssrIncludeBooleanAttr(!unref(ready) || unref(working) || unref(descriptionDrafts)[__props.asset.id] === __props.asset.description) ? " disabled" : ""} data-v-899c72b3>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.asset.saveDescription"))}</button>`);
      else _push(`<!---->`);
      if (unref(descriptionDrafts)[__props.asset.id] !== __props.asset.description) _push(`<button type="button"${ssrIncludeBooleanAttr(!unref(ready) || unref(working)) ? " disabled" : ""} data-v-899c72b3>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.asset.cancelDescription"))}</button>`);
      else _push(`<!---->`);
      _push(`<button type="button"${ssrIncludeBooleanAttr(!unref(ready) || unref(working)) ? " disabled" : ""} data-v-899c72b3>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.asset.references"))}</button>`);
      if (__props.asset.deleted) _push(`<button type="button"${ssrIncludeBooleanAttr(!unref(ready) || unref(working)) ? " disabled" : ""} data-v-899c72b3>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.asset.restore"))}</button>`);
      else _push(`<button type="button"${ssrIncludeBooleanAttr(!unref(ready) || unref(working) || unref(uploading)) ? " disabled" : ""} data-v-899c72b3>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.asset.remove"))}</button>`);
      if (__props.selectable && !__props.asset.deleted) _push(`<button type="button"${ssrIncludeBooleanAttr(!unref(canSelect)(__props.asset)) ? " disabled" : ""} data-v-899c72b3>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.asset.use"))}</button>`);
      else _push(`<!---->`);
      _push(`</div></li>`);
    };
  }
});
var _sfc_setup$2 = MediaLibraryCard_vue_vue_type_script_setup_true_lang_default.setup;
MediaLibraryCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/MediaLibraryCard.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var MediaLibraryCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MediaLibraryCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-899c72b3"]]), { __name: "AdminMediaLibraryCard" });
var MediaLibrary_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MediaLibrary",
  __ssrInlineRender: true,
  props: {
    selectable: { type: Boolean },
    controller: {}
  },
  emits: ["selected"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    function select(asset) {
      if (props.controller.canSelect(asset)) emit("selected", asset);
    }
    const { page, total, items, pending, ready, working, error, referenceId, batchResults, load, changePage, showReferences } = props.controller;
    const referencePanel = ref(null);
    let referenceTrigger = null;
    function openReferences(id, event) {
      referenceTrigger = event.currentTarget instanceof HTMLElement ? event.currentTarget : null;
      showReferences(id);
      nextTick(() => referencePanel.value?.focus());
    }
    watch(referenceId, async (id, previousId) => {
      if (id && id !== previousId) {
        if (!referenceTrigger?.isConnected) referenceTrigger = (void 0).activeElement instanceof HTMLElement ? (void 0).activeElement : null;
        await nextTick();
        referencePanel.value?.focus();
      } else if (!id && previousId) {
        await nextTick();
        if (referenceTrigger?.isConnected) referenceTrigger.focus();
        referenceTrigger = null;
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminMediaLibraryUpload = MediaLibraryUpload_default;
      const _component_AdminMediaLibraryFilters = MediaLibraryFilters_default;
      const _component_AdminMediaLibraryReferences = MediaLibraryReferences_default;
      const _component_AdminMediaLibraryBatchBar = MediaLibraryBatchBar_default;
      const _component_AdminMediaLibraryResults = MediaLibraryResults_default;
      const _component_AdminMediaLibraryCard = MediaLibraryCard_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "media-library" }, _attrs))} data-v-f404ba70>`);
      _push(ssrRenderComponent(_component_AdminMediaLibraryUpload, { controller: __props.controller }, null, _parent));
      _push(ssrRenderComponent(_component_AdminMediaLibraryFilters, {
        selectable: __props.selectable,
        controller: __props.controller
      }, null, _parent));
      if (unref(error)) _push(`<p role="alert" data-v-f404ba70>${ssrInterpolate(unref(error))} <button type="button"${ssrIncludeBooleanAttr(unref(pending) || unref(working)) ? " disabled" : ""} data-v-f404ba70>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.reload"))}</button></p>`);
      else _push(`<!---->`);
      if (unref(pending)) _push(`<p role="status" data-v-f404ba70>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.loading"))}</p>`);
      else _push(`<!---->`);
      if (unref(referenceId)) _push(ssrRenderComponent(_component_AdminMediaLibraryReferences, {
        ref_key: "referencePanel",
        ref: referencePanel,
        controller: __props.controller
      }, null, _parent));
      else _push(`<!---->`);
      _push(ssrRenderComponent(_component_AdminMediaLibraryBatchBar, {
        selectable: __props.selectable,
        controller: __props.controller
      }, null, _parent));
      if (unref(batchResults).length) _push(ssrRenderComponent(_component_AdminMediaLibraryResults, {
        controller: __props.controller,
        onOpenReferences: openReferences
      }, null, _parent));
      else _push(`<!---->`);
      if (!unref(pending) && !unref(error) && !unref(items).length) _push(`<p data-v-f404ba70>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.empty"))}</p>`);
      else _push(`<!---->`);
      _push(`<ul class="media-library__grid" data-v-f404ba70><!--[-->`);
      ssrRenderList$1(unref(items), (asset) => {
        _push(ssrRenderComponent(_component_AdminMediaLibraryCard, {
          key: asset.id,
          asset,
          selectable: __props.selectable,
          controller: __props.controller,
          onOpenReferences: openReferences,
          onUse: ($event) => select(asset)
        }, null, _parent));
      });
      _push(`<!--]--></ul><div class="media-library__pagination" data-v-f404ba70><button type="button"${ssrIncludeBooleanAttr(!unref(ready) || unref(pending) || unref(working) || unref(page) <= 1) ? " disabled" : ""} data-v-f404ba70>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.pagination.previous"))}</button><span class="media-library__page-summary" data-v-f404ba70>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.pagination.summary", {
        page: unref(page),
        pages: Math.max(1, Math.ceil(unref(total) / 20)),
        total: unref(total)
      }))}</span><button type="button"${ssrIncludeBooleanAttr(!unref(ready) || unref(pending) || unref(working) || unref(page) * 20 >= unref(total)) ? " disabled" : ""} data-v-f404ba70>${ssrInterpolate(_ctx.$t("admin-media.mediaLibrary.pagination.next"))}</button></div></section>`);
    };
  }
});
var _sfc_setup$1 = MediaLibrary_vue_vue_type_script_setup_true_lang_default.setup;
MediaLibrary_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/MediaLibrary.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var MediaLibrary_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MediaLibrary_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-f404ba70"]]), { __name: "AdminMediaLibrary" });
function createMediaAssetActions(ctx, panel, load) {
  const { api, t, working, error } = ctx;
  async function remove(asset) {
    if (working.value || !ctx.allowAction(asset)) return;
    const operation = ctx.guard.ownershipVersion;
    working.value = true;
    try {
      const refs = await api(`/admin/media/${asset.id}/references`);
      if (!ctx.ownsOperation(operation)) return;
      if (refs.total) {
        panel.closeReferences();
        panel.referenceId.value = asset.id;
        panel.references.value = refs;
        error.value = t("admin-media.mediaMessages.stillReferenced");
        return;
      }
      if (!(void 0).confirm(t("admin-media.mediaMessages.removeConfirm"))) return;
      if (!ctx.ownsOperation(operation)) return;
      await api(`/admin/media/${asset.id}`, { method: "DELETE" });
      if (!ctx.ownsOperation(operation)) return;
      ctx.toast.success(t("admin-media.mediaMessages.removed"));
      await load();
    } catch (cause) {
      if (ctx.ownsOperation(operation)) error.value = apiErrorMessage(cause, "admin-media.mediaMessages.removeFailed");
    } finally {
      working.value = false;
    }
  }
  async function restore(asset) {
    if (working.value || !ctx.allowAction(asset)) return;
    const operation = ctx.guard.ownershipVersion;
    working.value = true;
    try {
      await api(`/admin/media/${asset.id}/restore`, { method: "POST" });
      if (!ctx.ownsOperation(operation)) return;
      ctx.toast.success(t("admin-media.mediaMessages.restored"));
      await load();
    } catch {
      if (ctx.ownsOperation(operation)) error.value = t("admin-media.mediaMessages.restoreFailed");
    } finally {
      working.value = false;
    }
  }
  return {
    remove,
    restore
  };
}
function createMediaBatchSelection(ctx, hasDirtyMetadata, jobs) {
  const { items, ready, pending, working, uploading, deleted } = ctx;
  const selectedIds = ref([]);
  const busy = computed(() => working.value || uploading.value || hasDirtyMetadata.value || jobs.value.some((job) => !!job.file));
  const selectableItems = computed(() => items.value.filter((asset) => !asset.deleted));
  const allSelected = computed(() => selectableItems.value.length > 0 && selectableItems.value.every((asset) => selectedIds.value.includes(asset.id)));
  const someSelected = computed(() => selectedIds.value.length > 0 && !allSelected.value);
  const canBatchSelect = computed(() => !ctx.selectable && deleted.value === "false" && ready.value && ctx.ownsWorkspace() && !pending.value && !busy.value);
  function clearSelection() {
    selectedIds.value = [];
  }
  function toggleSelection(asset) {
    if (!canBatchSelect.value || !ctx.allowAction(asset) || asset.deleted) return;
    selectedIds.value = selectedIds.value.includes(asset.id) ? selectedIds.value.filter((id) => id !== asset.id) : [...selectedIds.value, asset.id];
  }
  function toggleAll() {
    if (!canBatchSelect.value || !ctx.allowAction()) return;
    selectedIds.value = allSelected.value ? [] : selectableItems.value.map((asset) => asset.id);
  }
  function canSelect(asset) {
    return ready.value && ctx.ownsWorkspace() && items.value.includes(asset) && !asset.deleted && !pending.value && !busy.value;
  }
  return {
    selectedIds,
    allSelected,
    someSelected,
    canBatchSelect,
    busy,
    clearSelection,
    toggleSelection,
    toggleAll,
    canSelect
  };
}
async function recheckAfterFailure(ctx, asset, operation) {
  try {
    const refs = await ctx.api(`/admin/media/${asset.id}/references`);
    if (!ctx.ownsOperation(operation)) return "stale";
    return refs.total ? referencedRemovalResult(asset, refs, ctx.t) : null;
  } catch {
    return ctx.ownsOperation(operation) ? null : "stale";
  }
}
async function removeBatchAsset(ctx, asset, operation) {
  let checked = false;
  try {
    const refs = await ctx.api(`/admin/media/${asset.id}/references`);
    if (!ctx.ownsOperation(operation)) return;
    if (refs.total) return referencedRemovalResult(asset, refs, ctx.t);
    checked = true;
    await ctx.api(`/admin/media/${asset.id}`, { method: "DELETE" });
    if (!ctx.ownsOperation(operation)) return;
    return {
      id: asset.id,
      name: asset.name,
      status: "removed",
      message: ctx.t("admin-media.mediaMessages.removedResult")
    };
  } catch (cause) {
    if (!ctx.ownsOperation(operation)) return;
    if (checked) {
      const recheck = await recheckAfterFailure(ctx, asset, operation);
      if (recheck === "stale") return;
      if (recheck) return recheck;
    }
    return failedRemovalResult(asset, cause, checked, ctx.t);
  }
}
function createMediaBatchRemoval(ctx, selection, closeReferences, load) {
  const { t, working, error, batchResults, batchProgress } = ctx;
  const owns = (operation) => ctx.ownsOperation(operation);
  async function removeSelected() {
    if (!selection.canBatchSelect.value || !ctx.allowAction()) return;
    const selected = ctx.items.value.filter((asset) => !asset.deleted && selection.selectedIds.value.includes(asset.id));
    if (!selected.length) return;
    const operation = ctx.guard.ownershipVersion;
    if (!(void 0).confirm(t("admin-media.mediaMessages.batchConfirm", { count: selected.length })) || !owns(operation) || !selection.canBatchSelect.value) return;
    working.value = true;
    error.value = "";
    closeReferences();
    batchResults.value = [];
    batchProgress.value = {
      completed: 0,
      total: selected.length
    };
    try {
      for (const asset of selected) {
        if (!owns(operation)) break;
        const result = await removeBatchAsset(ctx, asset, operation);
        if (!result || !owns(operation)) break;
        batchResults.value.push(result);
        batchProgress.value = {
          completed: batchResults.value.length,
          total: selected.length
        };
      }
      if (!owns(operation)) return;
      const removed = batchResults.value.filter((result) => result.status === "removed").length;
      if (removed) ctx.toast.success(t("admin-media.mediaMessages.batchRemoved", { count: removed }));
      await load();
    } finally {
      working.value = false;
      batchProgress.value = null;
    }
  }
  return { removeSelected };
}
function syncDraft(drafts, saved, id, value) {
  if (drafts[id] === void 0 || drafts[id] === saved[id]) drafts[id] = value;
  saved[id] = value;
}
function createMediaDrafts() {
  const altDrafts = reactive({});
  const savedAlts = reactive({});
  const hasDirtyAlt = computed(() => Object.entries(altDrafts).some(([id, value]) => value !== savedAlts[id]));
  const descriptionDrafts = reactive({});
  const savedDescriptions = reactive({});
  const hasDirtyDescription = computed(() => Object.entries(descriptionDrafts).some(([id, value]) => value !== savedDescriptions[id]));
  const hasDirtyMetadata = computed(() => hasDirtyAlt.value || hasDirtyDescription.value);
  function syncDrafts(assets) {
    for (const asset of assets) {
      syncDraft(altDrafts, savedAlts, asset.id, asset.alt);
      syncDraft(descriptionDrafts, savedDescriptions, asset.id, asset.description ?? "");
    }
  }
  function discardDrafts() {
    for (const [id, value] of Object.entries(savedAlts)) altDrafts[id] = value;
    for (const [id, value] of Object.entries(savedDescriptions)) descriptionDrafts[id] = value;
  }
  return {
    altDrafts,
    savedAlts,
    hasDirtyAlt,
    descriptionDrafts,
    savedDescriptions,
    hasDirtyDescription,
    hasDirtyMetadata,
    syncDrafts,
    discardDrafts
  };
}
function createMediaMetadataSave(ctx, drafts) {
  const { api, t, working, error, items } = ctx;
  async function saveField(asset, field) {
    if (working.value || !ctx.allowAction(asset)) return;
    const operation = ctx.guard.ownershipVersion;
    const draftMap = field === "alt" ? drafts.altDrafts : drafts.descriptionDrafts;
    const saved = field === "alt" ? drafts.savedAlts : drafts.savedDescriptions;
    const submitted = draftMap[asset.id] ?? "";
    working.value = true;
    error.value = "";
    try {
      const result = await api(`/admin/media/${asset.id}`, {
        method: "PATCH",
        body: { [field]: submitted }
      });
      if (!ctx.ownsOperation(operation)) return;
      const value = result[field] ?? "";
      const current = items.value.find((item) => item.id === asset.id);
      if (current) current[field] = value;
      saved[asset.id] = value;
      if (draftMap[asset.id] === submitted) draftMap[asset.id] = value;
      ctx.toast.success(field === "alt" ? t("admin-media.mediaMessages.altSaved") : t("admin-media.mediaMessages.descriptionSaved"));
    } catch {
      if (ctx.ownsOperation(operation)) error.value = field === "alt" ? t("admin-media.mediaMessages.altSaveFailed") : t("admin-media.mediaMessages.descriptionSaveFailed");
    } finally {
      working.value = false;
    }
  }
  const saveAlt = (asset) => saveField(asset, "alt");
  const saveDescription = (asset) => saveField(asset, "description");
  return {
    saveAlt,
    saveDescription
  };
}
function watchMediaOwnership(ctx, deps) {
  const { guard } = ctx;
  watch([() => ctx.auth.currentUser.value?.id, () => ctx.pageContext.value], () => {
    if (!guard.owner || guard.disposed) return;
    guard.ownershipVersion++;
    guard.requestVersion++;
    ctx.ready.value = false;
    ctx.pending.value = false;
    ctx.items.value = [];
    ctx.total.value = 0;
    deps.closeReferences();
    deps.clearSelection();
    ctx.batchResults.value = [];
    ctx.batchProgress.value = null;
    ctx.error.value = ctx.ownershipMessage();
    ctx.uploader.cancel();
    deps.failActiveJobs(ctx.ownershipMessage());
  }, { flush: "sync" });
}
function useMediaPageGuards(ctx, deps) {
  const { t, guard } = ctx;
  onBeforeRouteUpdate(() => {
    if (ctx.working.value || ctx.uploading.value) return false;
    if (!deps.hasDirtyMetadata.value) return true;
    if (!(void 0).confirm(t("admin-media.mediaMessages.discardDraftsConfirm"))) return false;
    deps.discardDrafts();
    return true;
  });
  onBeforeRouteLeave(() => {
    if (!deps.busy.value) return true;
    const batch = !!ctx.batchProgress.value;
    const leave = (void 0).confirm(batch ? t("admin-media.mediaMessages.leaveBatchConfirm") : t("admin-media.mediaMessages.leaveDirtyConfirm"));
    if (!leave) ctx.toast.info(batch ? t("admin-media.mediaMessages.stayBatch") : t("admin-media.mediaMessages.stayDirty"));
    return leave;
  });
}
var MEDIA_PATH = "/admin/media";
function currentFilters(ctx) {
  return {
    search: ctx.search.value,
    deleted: ctx.deleted.value,
    orientation: ctx.orientation.value,
    usage: ctx.usage.value,
    page: ctx.page.value
  };
}
function createMediaLoader(ctx, deps) {
  const { guard, items, total, page, pending, ready, error } = ctx;
  async function load() {
    if (guard.disposed) return;
    deps.clearSelection();
    if (!ctx.claimWorkspace()) return;
    const version = ++guard.requestVersion;
    const operation = guard.ownershipVersion;
    pending.value = true;
    error.value = "";
    try {
      const result = await ctx.api(MEDIA_PATH, { query: mediaListQuery(currentFilters(ctx)) });
      if (version !== guard.requestVersion || !ctx.ownsOperation(operation)) return;
      items.value = result.items;
      ready.value = true;
      error.value = "";
      total.value = result.total;
      deps.syncDrafts(result.items);
      const last = mediaLastPage(total.value);
      if (page.value > last) {
        page.value = last;
        await load();
      }
    } catch {
      if (version === guard.requestVersion) error.value = ctx.t("admin-media.mediaMessages.loadFailed");
    } finally {
      if (version === guard.requestVersion) pending.value = false;
    }
  }
  return { load };
}
function createMediaNavigation(ctx, hasDirtyMetadata, load) {
  const route = useRoute();
  const router = useRouter();
  const { working, uploading, pending, page } = ctx;
  async function syncAddress() {
    if (ctx.selectable) return false;
    const query = mediaAddressQuery(currentFilters(ctx));
    if (router.resolve({
      path: MEDIA_PATH,
      query
    }).fullPath === route.fullPath) return false;
    await router.replace({
      path: MEDIA_PATH,
      query
    });
    return true;
  }
  async function goTo(value) {
    if (working.value || uploading.value || pending.value || !ctx.allowAction()) return;
    if (hasDirtyMetadata.value) {
      ctx.error.value = ctx.t("admin-media.mediaMessages.saveDraftsFirst");
      return;
    }
    page.value = value;
    if (!await syncAddress()) await load();
  }
  watch(() => route.query, () => {
    if (ctx.selectable || route.path !== MEDIA_PATH) return;
    ctx.search.value = typeof route.query.search === "string" ? route.query.search : "";
    ctx.deleted.value = route.query.deleted === "true" ? "true" : "false";
    ctx.orientation.value = readMediaOrientation(route.query.orientation);
    ctx.usage.value = readMediaUsage(route.query.usage);
    page.value = readMediaPage(route.query.page);
    if (ctx.ready.value) load();
  });
  return {
    searchMedia: () => goTo(1),
    changePage: goTo
  };
}
function createMediaReferences(ctx) {
  const { items, batchResults, working, t } = ctx;
  const references = ref(null);
  const referenceId = ref("");
  const referenceLoading = ref(false);
  const referenceError = ref("");
  let referenceVersion = 0;
  const referenceName = computed(() => items.value.find((asset) => asset.id === referenceId.value)?.name ?? batchResults.value.find((result) => result.id === referenceId.value)?.name ?? referenceId.value);
  function closeReferences() {
    referenceVersion++;
    references.value = null;
    referenceId.value = "";
    referenceLoading.value = false;
    referenceError.value = "";
  }
  const isKnown = (id) => items.value.some((asset) => asset.id === id) || batchResults.value.some((result) => result.id === id);
  async function showReferences(id, currentPage = 1) {
    if (working.value || !ctx.allowAction() || !Number.isSafeInteger(currentPage) || currentPage < 1 || !isKnown(id)) return;
    const operation = ctx.guard.ownershipVersion;
    const version = ++referenceVersion;
    referenceId.value = id;
    references.value = null;
    referenceError.value = "";
    referenceLoading.value = true;
    try {
      const result = await ctx.api(`/admin/media/${id}/references`, { query: { page: currentPage } });
      if (ctx.ownsOperation(operation) && version === referenceVersion) references.value = result;
    } catch {
      if (ctx.ownsOperation(operation) && version === referenceVersion) referenceError.value = t("admin-media.mediaMessages.referencesFailed");
    } finally {
      if (version === referenceVersion) referenceLoading.value = false;
    }
  }
  return {
    references,
    referenceId,
    referenceName,
    referenceLoading,
    referenceError,
    closeReferences,
    showReferences
  };
}
function createUploadJob(file, alt, t) {
  const valid = isAcceptedMediaUpload(file);
  return {
    id: randomUuid(),
    name: file.name,
    file: valid ? markRaw(file) : void 0,
    alt,
    progress: 0,
    status: valid ? "queued" : "failed",
    error: valid ? "" : t("admin-media.mediaMessages.invalidFile")
  };
}
function createMediaUploadRunner(ctx, jobs, load) {
  const { uploading } = ctx;
  async function uploadJob(job, file, operation) {
    job.status = "uploading";
    job.error = "";
    try {
      await ctx.uploader.upload(file, job.id, job.alt, (value) => {
        if (!ctx.ownsOperation(operation)) return;
        job.progress = value;
        job.status = value === 100 ? "processing" : "uploading";
      });
      if (!ctx.ownsOperation(operation)) return false;
      job.status = "done";
      job.file = void 0;
    } catch (cause) {
      if (!ctx.ownsOperation(operation)) return false;
      job.status = "failed";
      job.error = mediaErrorText(cause, ctx.t);
    }
    return true;
  }
  return async function runQueue() {
    if (uploading.value || !ctx.allowAction()) return;
    const operation = ctx.guard.ownershipVersion;
    uploading.value = true;
    try {
      for (const job of jobs.value.filter((item) => item.status === "queued")) {
        if (!ctx.ownsOperation(operation) || !job.file) break;
        if (!await uploadJob(job, job.file, operation)) break;
      }
      if (ctx.ownsOperation(operation)) {
        ctx.page.value = 1;
        await load();
      }
    } finally {
      uploading.value = false;
    }
  };
}
function createMediaUploadQueue(ctx, hasDirtyMetadata, load) {
  const { t, uploading, working, error } = ctx;
  const uploadAlt = ref("");
  const jobs = ref([]);
  const runQueue = createMediaUploadRunner(ctx, jobs, load);
  function enqueue(files) {
    if (!ctx.allowAction() || uploading.value || working.value) return;
    if (hasDirtyMetadata.value) {
      error.value = t("admin-media.mediaMessages.saveDraftsFirst");
      return;
    }
    if (files.length > 10) {
      error.value = t("admin-media.mediaMessages.tooManyFiles");
      return;
    }
    for (const file of files) jobs.value.push(createUploadJob(file, uploadAlt.value, t));
    runQueue();
  }
  function chooseFiles(event) {
    const input = event.target;
    enqueue(Array.from(input.files ?? []));
    input.value = "";
  }
  const dropFiles = (event) => {
    if (!uploading.value) enqueue(Array.from(event.dataTransfer?.files ?? []));
  };
  function retry(job) {
    if (ctx.allowAction() && jobs.value.includes(job) && job.file && !uploading.value) {
      job.status = "queued";
      job.progress = 0;
      runQueue();
    }
  }
  function failActiveJobs(message) {
    for (const job of jobs.value) {
      if (!job.file || ![
        "queued",
        "uploading",
        "processing"
      ].includes(job.status)) continue;
      job.status = "failed";
      job.error = message;
    }
  }
  return {
    uploadAlt,
    jobs,
    chooseFiles,
    dropFiles,
    retry,
    failActiveJobs
  };
}
function useMediaUpload() {
  const auth = useCurrentUser();
  const pageContext = useState("page-content-context", () => "");
  const t = currentTranslate();
  const active = /* @__PURE__ */ new Set();
  let cancellation = 0;
  const ownershipError = () => Object.assign(new Error(t("admin-media.mediaUpload.ownership")), { statusCode: 409 });
  async function upload(file, id, alt, progress) {
    const startedActor = auth.currentUser.value?.id;
    const context = pageContext.value;
    const startedCancellation = cancellation;
    const assertActive = () => {
      if (startedCancellation !== cancellation) throw new Error(t("admin-media.mediaUpload.cancelled"));
    };
    assertActive();
    const restored = await auth.restore();
    assertActive();
    const actor = auth.currentUser.value?.id;
    if (startedActor && actor !== startedActor || pageContext.value !== context) throw ownershipError();
    if (!restored || !actor) throw new Error(t("admin-media.mediaUpload.loginRequired"));
    const assertOwnership = () => {
      assertActive();
      if (auth.currentUser.value?.id !== actor || pageContext.value !== context) throw ownershipError();
    };
    const send = () => {
      assertOwnership();
      return new Promise((resolve, reject) => {
        const xhr = new (void 0)();
        active.add(xhr);
        let settled = false;
        const finish = (complete) => {
          if (settled) return;
          settled = true;
          active.delete(xhr);
          xhr.onload = xhr.onerror = xhr.ontimeout = xhr.onabort = null;
          xhr.upload.onprogress = null;
          try {
            assertOwnership();
            complete();
          } catch (cause) {
            reject(cause);
          }
        };
        try {
          xhr.open("POST", "/api/v1/admin/media");
          xhr.withCredentials = true;
          xhr.responseType = "json";
          xhr.timeout = 6e4;
          if (auth.accessToken.value) xhr.setRequestHeader("Authorization", `Bearer ${auth.accessToken.value}`);
          if (context) xhr.setRequestHeader("X-Content-Context", context);
          xhr.upload.onprogress = (event) => {
            try {
              assertOwnership();
              if (event.lengthComputable) progress(Math.round(event.loaded / event.total * 100));
            } catch (cause) {
              finish(() => reject(cause));
              xhr.abort();
            }
          };
          xhr.onload = () => finish(() => {
            if (xhr.status >= 200 && xhr.status < 300 && xhr.response?.data) resolve(xhr.response.data);
            else reject(Object.assign(new Error(typeof xhr.response?.message === "string" ? xhr.response.message : t("admin-media.mediaUpload.failed")), { statusCode: xhr.status }));
          });
          xhr.onerror = () => finish(() => reject(new Error(t("admin-media.mediaUpload.network"))));
          xhr.ontimeout = () => finish(() => reject(new Error(t("admin-media.mediaUpload.timeout"))));
          xhr.onabort = () => finish(() => reject(new Error(t("admin-media.mediaUpload.cancelled"))));
          const form = new FormData();
          form.append("file", file, file.name);
          form.append("uploadId", id);
          form.append("alt", alt);
          xhr.send(form);
        } catch (cause) {
          finish(() => reject(cause));
        }
      });
    };
    try {
      return await send();
    } catch (error) {
      assertOwnership();
      if (error.statusCode === 401) {
        const refreshed = await auth.refresh();
        assertOwnership();
        if (refreshed) return send();
      }
      throw error;
    }
  }
  function cancel() {
    cancellation++;
    for (const xhr of [...active]) xhr.abort();
  }
  return {
    upload,
    cancel
  };
}
function createMediaState(selectable) {
  const query = selectable ? {} : useRoute().query;
  return {
    search: ref(typeof query.search === "string" ? query.search : ""),
    deleted: ref(query.deleted === "true" ? "true" : "false"),
    orientation: ref(readMediaOrientation(query.orientation)),
    usage: ref(readMediaUsage(query.usage)),
    page: ref(readMediaPage(query.page)),
    total: ref(0),
    items: ref([]),
    pending: ref(false),
    ready: ref(false),
    working: ref(false),
    uploading: ref(false),
    error: ref(""),
    batchResults: ref([]),
    batchProgress: ref(null)
  };
}
function createMediaOwnership({ auth, pageContext, t, guard, state }) {
  const { items, ready, pending, error } = state;
  const ownershipMessage = () => t("admin-media.mediaMessages.ownership");
  const ownsWorkspace = () => !guard.disposed && guard.owner?.actor === auth.currentUser.value?.id && guard.owner?.context === pageContext.value;
  const ownsOperation = (version) => ownsWorkspace() && version === guard.ownershipVersion;
  function allowAction(asset) {
    if (!ready.value) {
      if (!error.value) error.value = pending.value ? t("admin-media.mediaMessages.stillLoading") : t("admin-media.mediaMessages.loadFirst");
      return false;
    }
    if (!ownsWorkspace() || asset && !items.value.includes(asset)) {
      error.value = ownershipMessage();
      return false;
    }
    return true;
  }
  function claimWorkspace() {
    const actor = auth.currentUser.value?.id;
    if (!actor) {
      ready.value = false;
      error.value = t("admin-media.mediaMessages.loginRequired");
      return false;
    }
    guard.owner ??= {
      actor,
      context: pageContext.value
    };
    if (ownsWorkspace()) return true;
    ready.value = false;
    error.value = ownershipMessage();
    return false;
  }
  return {
    ownershipMessage,
    ownsWorkspace,
    ownsOperation,
    allowAction,
    claimWorkspace
  };
}
function createMediaWorkspace(selectable) {
  const api = useAdminApi();
  const auth = useCurrentUser();
  const pageContext = useState("page-content-context", () => "");
  const uploader = useMediaUpload();
  const t = currentTranslate();
  const toast = useToast();
  const state = createMediaState(selectable);
  const guard = {
    disposed: false,
    requestVersion: 0,
    ownershipVersion: 0,
    owner: null
  };
  const ownership = createMediaOwnership({
    auth,
    pageContext,
    t,
    guard,
    state
  });
  return {
    ...state,
    ...ownership,
    state,
    api,
    auth,
    pageContext,
    uploader,
    t,
    toast,
    guard,
    selectable
  };
}
function useMediaLibrary(selectable = false) {
  const ctx = createMediaWorkspace(selectable);
  const draftStore = createMediaDrafts();
  const { syncDrafts, discardDrafts, ...drafts } = draftStore;
  const { hasDirtyMetadata } = drafts;
  const { failActiveJobs, ...upload } = createMediaUploadQueue(ctx, hasDirtyMetadata, () => loader.load());
  const selection = createMediaBatchSelection(ctx, hasDirtyMetadata, upload.jobs);
  const panel = createMediaReferences(ctx);
  const { closeReferences, clearSelection } = {
    ...panel,
    ...selection
  };
  watchMediaOwnership(ctx, {
    closeReferences,
    clearSelection,
    failActiveJobs
  });
  const loader = createMediaLoader(ctx, {
    clearSelection,
    syncDrafts
  });
  const { load } = loader;
  const navigation = createMediaNavigation(ctx, hasDirtyMetadata, load);
  const saving = createMediaMetadataSave(ctx, draftStore);
  const removal = createMediaBatchRemoval(ctx, selection, closeReferences, load);
  const actions = createMediaAssetActions(ctx, panel, load);
  useMediaPageGuards(ctx, {
    busy: selection.busy,
    hasDirtyMetadata,
    discardDrafts,
    load
  });
  return {
    ...ctx.state,
    ...drafts,
    ...upload,
    ...panel,
    ...selection,
    ...navigation,
    ...saving,
    ...removal,
    ...actions,
    load
  };
}
var MediaWorkspace_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MediaWorkspace",
  __ssrInlineRender: true,
  props: { selectable: {
    type: Boolean,
    default: false
  } },
  emits: ["selected", "busy"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const controller = useMediaLibrary(props.selectable);
    watch(controller.busy, (value) => emit("busy", value), { immediate: true });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(MediaLibrary_default, mergeProps({
        selectable: __props.selectable,
        controller: unref(controller),
        onSelected: ($event) => _ctx.$emit("selected", $event)
      }, _attrs), null, _parent));
    };
  }
});
var _sfc_setup = MediaWorkspace_vue_vue_type_script_setup_true_lang_default.setup;
MediaWorkspace_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/MediaWorkspace.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var MediaWorkspace_default = Object.assign(MediaWorkspace_vue_vue_type_script_setup_true_lang_default, { __name: "AdminMediaWorkspace" });

export { MediaWorkspace_default as M };
//# sourceMappingURL=MediaWorkspace-ODq7lMYB.mjs.map
