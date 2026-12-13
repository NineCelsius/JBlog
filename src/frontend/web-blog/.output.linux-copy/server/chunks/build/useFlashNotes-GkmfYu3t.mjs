import process from 'node:process';globalThis._importMeta_=globalThis._importMeta_||{url:"file:///_entry.js",env:process.env};import { _ as _plugin_vue_export_helper_default, J as useStaticSite, u as useI18n, f as useState, A as useSiteTimeZone, K as useSiteUrl, x as components_default, s as ssrRenderList$1, d as useNuxtApp, b as useCurrentUser, h as useRuntimeConfig, W as DEFAULT_SITE_TIME_ZONE, aH as invalidateFlashNotes, B as siteDayKey, aI as flashMomentMessage, aJ as formatCalendarDate, j as useToast, N as NuxtLink } from '../virtual/entry.mjs';
import { I as ImageFrame_default } from './ImageFrame-CjeLd5cK.mjs';
import { u as useModalFocus } from './useModalFocus-C_X7mrXZ.mjs';
import { u as useLoginDrawer } from './useLoginDrawer-D_vXOOgP.mjs';
import { r as renderFlashMarkdown } from './flashMarkdown-BX5DFl7u.mjs';
import { M as MarkdownImages_default } from './MarkdownImages-Kj2hnV4c.mjs';
import { u as useVisitorSubmissionForm, S as SubmissionTrap_default } from './useVisitorSubmissionForm-0APDH4Rq.mjs';
import { u as useLazyLightBox } from './useLazyLightBox-BAbju815.mjs';
import { m as mockOwnerUser } from './mock-DIVmYxG-.mjs';
import { u as useFlashRepository } from './useFlashRepository-BuOn7jTu.mjs';
import { defineComponent, ref, computed, mergeProps, unref, isRef, watch, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderClass, ssrIncludeBooleanAttr, ssrRenderTeleport } from 'vue/server-renderer';

var FlashImageLightBox_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "FlashImageLightBox",
  __ssrInlineRender: true,
  props: {
    images: {},
    descriptions: { default: () => [] },
    currentIndex: {},
    visible: { type: Boolean }
  },
  emits: ["close", "change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const dialogRef = ref(null);
    useModalFocus(() => props.visible, dialogRef);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonImageFrame = ImageFrame_default;
      ssrRenderTeleport(_push, (_push2) => {
        if (__props.visible && __props.images.length > 0) {
          _push2(`<div class="flash-lightbox" role="dialog" tabindex="-1" aria-modal="true"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.lightbox.dialog"))} data-v-ebf9d4b0><button type="button" class="flash-lightbox__close"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.lightbox.close"))} data-v-ebf9d4b0>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            size: "24"
          }, null, _parent));
          _push2(`</button>`);
          if (__props.currentIndex > 0) {
            _push2(`<button type="button" class="flash-lightbox__nav flash-lightbox__nav--prev"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.lightbox.prev"))} data-v-ebf9d4b0>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:chevron-left",
              size: "28"
            }, null, _parent));
            _push2(`</button>`);
          } else _push2(`<!---->`);
          _push2(`<div class="flash-lightbox__content" data-v-ebf9d4b0>`);
          _push2(ssrRenderComponent(_component_CommonImageFrame, {
            src: __props.images[__props.currentIndex],
            alt: __props.descriptions[__props.currentIndex] || _ctx.$t("flash-moment.lightbox.imageAlt"),
            class: "flash-lightbox__img",
            fit: "contain",
            loading: "eager",
            "max-height": "78vh"
          }, null, _parent));
          if (__props.images.length > 1) _push2(`<div class="flash-lightbox__counter" data-v-ebf9d4b0>${ssrInterpolate(__props.currentIndex + 1)} / ${ssrInterpolate(__props.images.length)}</div>`);
          else _push2(`<!---->`);
          _push2(`</div>`);
          if (__props.currentIndex < __props.images.length - 1) {
            _push2(`<button type="button" class="flash-lightbox__nav flash-lightbox__nav--next"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.lightbox.next"))} data-v-ebf9d4b0>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:chevron-right",
              size: "28"
            }, null, _parent));
            _push2(`</button>`);
          } else _push2(`<!---->`);
          _push2(`</div>`);
        } else _push2(`<!---->`);
      }, "body", false, _parent);
    };
  }
});
var _sfc_setup$4 = FlashImageLightBox_vue_vue_type_script_setup_true_lang_default.setup;
FlashImageLightBox_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/flash/FlashImageLightBox.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var FlashImageLightBox_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(FlashImageLightBox_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ebf9d4b0"]]), { __name: "FlashImageLightBox" });
var FlashImageGrid_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "FlashImageGrid",
  __ssrInlineRender: true,
  props: {
    images: {},
    descriptions: { default: () => [] }
  },
  setup(__props) {
    const props = __props;
    const { mounted: lightBoxMounted, visible: lightBoxVisible, index: currentIndex, close: closeLightBox } = useLazyLightBox();
    const imageFailures = ref({});
    function updateImageFailure(key, state) {
      if (state !== "loading") imageFailures.value[key] = state === "error";
    }
    const gridClass = computed(() => {
      const len = props.images.length;
      if (len === 1) return "flash-grid--1";
      if (len === 2 || len === 4) return "flash-grid--2";
      return "flash-grid--3";
    });
    const imageSizes = computed(() => ({
      "flash-grid--1": "240px",
      "flash-grid--2": "(max-width: 480px) 40vw, 190px",
      "flash-grid--3": "(max-width: 480px) 26vw, 130px"
    })[gridClass.value]);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonImageFrame = ImageFrame_default;
      const _component_FlashImageLightBox = FlashImageLightBox_default;
      if (__props.images.length > 0) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: ["flash-grid", unref(gridClass)] }, _attrs))} data-v-ec03cd35><!--[-->`);
        ssrRenderList$1(__props.images, (img, idx) => {
          _push(`<div class="flash-grid__cell" data-v-ec03cd35>`);
          _push(ssrRenderComponent(_component_CommonImageFrame, {
            alt: __props.descriptions?.[idx] || _ctx.$t("flash-moment.imageGrid.alt"),
            loading: "lazy",
            class: "flash-grid__img",
            sizes: unref(imageSizes),
            src: img,
            onState: ($event) => updateImageFailure(img + idx, $event)
          }, null, _parent));
          if (img && !unref(imageFailures)[img + idx]) _push(`<button type="button"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.imageGrid.preview", { name: __props.descriptions[idx] || idx + 1 }))} class="flash-grid__preview" data-v-ec03cd35></button>`);
          else _push(`<!---->`);
          _push(`</div>`);
        });
        _push(`<!--]-->`);
        if (unref(lightBoxMounted)) _push(ssrRenderComponent(_component_FlashImageLightBox, {
          images: __props.images,
          descriptions: __props.descriptions,
          "current-index": unref(currentIndex),
          visible: unref(lightBoxVisible),
          onClose: unref(closeLightBox),
          onChange: ($event) => currentIndex.value = $event
        }, null, _parent));
        else _push(`<!---->`);
        _push(`</div>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$3 = FlashImageGrid_vue_vue_type_script_setup_true_lang_default.setup;
FlashImageGrid_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/flash/FlashImageGrid.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var FlashImageGrid_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(FlashImageGrid_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ec03cd35"]]), { __name: "FlashImageGrid" });
var FlashNoteCardFooter_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "FlashNoteCardFooter",
  __ssrInlineRender: true,
  props: {
    note: {},
    liked: { type: Boolean },
    commentOpen: { type: Boolean },
    commentCount: {},
    relativeTime: {},
    typeMeta: {},
    readOnly: { type: Boolean },
    busy: { type: Boolean },
    interactive: { type: Boolean }
  },
  emits: [
    "toggle-like",
    "update:commentOpen",
    "edit",
    "set-pinned",
    "set-archived",
    "remove"
  ],
  setup(__props, { emit: __emit }) {
    const staticSite = useStaticSite();
    const { success, error: toastError } = useToast();
    const { t } = useI18n();
    const copied = ref(false);
    const confirmingDelete = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_NuxtLink = NuxtLink;
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "fnc__footer" }, _attrs))} data-v-140af7f6>`);
      if (__props.typeMeta) {
        _push(`<span class="${ssrRenderClass([`fnc__type--${__props.note.type}`, "fnc__type"])}" data-v-140af7f6>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: __props.typeMeta.icon,
          size: "11"
        }, null, _parent));
        _push(` ${ssrInterpolate(__props.typeMeta.label)}</span>`);
      } else _push(`<!---->`);
      if (!__props.note.isDraft && !__props.note.isArchived) _push(ssrRenderComponent(_component_NuxtLink, {
        to: `/flash/${__props.note.id}`,
        class: "fnc__time",
        "aria-label": _ctx.$t("flash-moment.noteCard.viewDetail", { time: __props.relativeTime })
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:clock-3",
              size: "11"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(__props.relativeTime)}`);
          } else return [createVNode(_component_Icon, {
            name: "lucide:clock-3",
            size: "11"
          }), createTextVNode(" " + toDisplayString(__props.relativeTime), 1)];
        }),
        _: 1
      }, _parent));
      else _push(`<span class="fnc__time" data-v-140af7f6>${ssrInterpolate(__props.relativeTime)} <span aria-hidden="true" data-v-140af7f6>\xB7</span> ${ssrInterpolate(_ctx.$t("flash-moment.noteCard.unpublished"))}</span>`);
      _push(`<div class="fnc__actions" data-v-140af7f6>`);
      if (!unref(staticSite)) {
        _push(`<button type="button" class="${ssrRenderClass([{ "fnc__action--active": __props.liked }, "fnc__action"])}"${ssrRenderAttr("aria-label", __props.liked ? _ctx.$t("flash-moment.noteCard.unlike") : _ctx.$t("flash-moment.noteCard.like"))}${ssrRenderAttr("aria-pressed", __props.liked)}${ssrIncludeBooleanAttr(__props.busy || __props.interactive === false || __props.note.isDraft || __props.note.isArchived) ? " disabled" : ""} data-v-140af7f6>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: __props.liked ? "lucide:heart" : "lucide:heart",
          size: "14",
          class: __props.liked ? "fnc__heart-filled" : ""
        }, null, _parent));
        if (__props.note.likes > 0) _push(`<span class="fnc__action-count" data-v-140af7f6>${ssrInterpolate(__props.note.likes)}</span>`);
        else _push(`<!---->`);
        _push(`</button>`);
      } else _push(`<!---->`);
      if (!unref(staticSite)) {
        _push(`<button type="button" class="${ssrRenderClass([{ "fnc__action--active": __props.commentOpen }, "fnc__action"])}"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.noteCard.comment"))}${ssrRenderAttr("aria-expanded", __props.commentOpen)}${ssrIncludeBooleanAttr(__props.busy || __props.interactive === false || __props.note.isDraft || __props.note.isArchived) ? " disabled" : ""} data-v-140af7f6>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:message-circle",
          size: "14"
        }, null, _parent));
        if (__props.commentCount > 0) _push(`<span class="fnc__action-count" data-v-140af7f6>${ssrInterpolate(__props.commentCount)}</span>`);
        else _push(`<!---->`);
        _push(`</button>`);
      } else _push(`<!---->`);
      _push(`<button type="button" class="fnc__action"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.noteCard.copy"))} data-v-140af7f6>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: unref(copied) ? "lucide:check" : "lucide:copy",
        size: "14"
      }, null, _parent));
      _push(`</button>`);
      if (!__props.readOnly) {
        _push(`<button type="button" class="fnc__action"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.noteCard.edit"))}${ssrIncludeBooleanAttr(__props.busy) ? " disabled" : ""} data-v-140af7f6>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:pencil",
          size: "14"
        }, null, _parent));
        _push(`</button>`);
      } else _push(`<!---->`);
      if (!__props.readOnly) {
        _push(`<button${ssrIncludeBooleanAttr(__props.busy) ? " disabled" : ""} type="button" class="${ssrRenderClass([{ "fnc__action--active": __props.note.isPinned }, "fnc__action"])}"${ssrRenderAttr("aria-label", __props.note.isPinned ? _ctx.$t("flash-moment.noteCard.unpin") : _ctx.$t("flash-moment.noteCard.pin"))} data-v-140af7f6>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: __props.note.isPinned ? "lucide:pin-off" : "lucide:pin",
          size: "14"
        }, null, _parent));
        _push(`</button>`);
      } else _push(`<!---->`);
      if (!__props.readOnly) {
        _push(`<button${ssrIncludeBooleanAttr(__props.busy) ? " disabled" : ""} type="button" class="fnc__action"${ssrRenderAttr("aria-label", __props.note.isArchived ? _ctx.$t("flash-moment.noteCard.restore") : _ctx.$t("flash-moment.noteCard.archive"))} data-v-140af7f6>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: __props.note.isArchived ? "lucide:archive-restore" : "lucide:archive",
          size: "14"
        }, null, _parent));
        _push(`</button>`);
      } else _push(`<!---->`);
      if (unref(confirmingDelete)) {
        _push(`<div class="fnc__confirm-delete" data-v-140af7f6><span class="fnc__confirm-delete-text" data-v-140af7f6>${ssrInterpolate(_ctx.$t("flash-moment.noteCard.confirmDelete"))}</span><button type="button" class="fnc__confirm-yes"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.noteCard.confirmDeleteAria"))}${ssrIncludeBooleanAttr(__props.busy) ? " disabled" : ""} data-v-140af7f6>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:check",
          size: "12"
        }, null, _parent));
        _push(`</button><button type="button" class="fnc__confirm-no"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.noteCard.cancelDelete"))} data-v-140af7f6>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:x",
          size: "12"
        }, null, _parent));
        _push(`</button></div>`);
      } else if (!__props.readOnly) {
        _push(`<button type="button" class="fnc__action fnc__action--danger"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.noteCard.delete"))} data-v-140af7f6>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:trash-2",
          size: "14"
        }, null, _parent));
        _push(`</button>`);
      } else _push(`<!---->`);
      _push(`</div></footer>`);
    };
  }
});
var _sfc_setup$2 = FlashNoteCardFooter_vue_vue_type_script_setup_true_lang_default.setup;
FlashNoteCardFooter_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/flash/FlashNoteCardFooter.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var FlashNoteCardFooter_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(FlashNoteCardFooter_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-140af7f6"]]), { __name: "FlashNoteCardFooter" });
var FLASH_TYPE_META = {
  idea: {
    icon: "lucide:lightbulb",
    labelKey: "flash-moment.flashType.idea"
  },
  todo: {
    icon: "lucide:check-square",
    labelKey: "flash-moment.flashType.todo"
  }
};
function formatFlashCalendarDate(iso, clockReady, t, timeZone = DEFAULT_SITE_TIME_ZONE) {
  if (clockReady) return formatCalendarDate(iso, t, timeZone);
  return siteDayKey(iso, timeZone) || t("common.date.unknown");
}
function formatFlashRelative(iso, clock, t) {
  const { now, ready: clockReady, timeZone = DEFAULT_SITE_TIME_ZONE } = clock;
  const created = new Date(iso).getTime();
  if (!Number.isFinite(created) || created > now) return formatFlashCalendarDate(iso, clockReady, t, timeZone);
  const diff = now - created;
  const minute = 6e4;
  const hour = 60 * minute;
  const day = 24 * hour;
  if (diff < minute) return t("flash-moment.noteCard.justNow");
  if (diff < hour) return t("flash-moment.noteCard.minutesAgo", { count: Math.floor(diff / minute) }, Math.floor(diff / minute));
  if (diff < day) return t("flash-moment.noteCard.hoursAgo", { count: Math.floor(diff / hour) }, Math.floor(diff / hour));
  if (diff < 2 * day) return t("flash-moment.noteCard.yesterday");
  if (diff < 7 * day) return t("flash-moment.noteCard.daysAgo", { count: Math.floor(diff / day) }, Math.floor(diff / day));
  return formatFlashCalendarDate(iso, clockReady, t, timeZone);
}
var FlashNoteCardComments_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "FlashNoteCardComments",
  __ssrInlineRender: true,
  props: {
    noteId: {},
    open: { type: Boolean },
    comments: {},
    canInteract: { type: Boolean },
    busy: { type: Boolean },
    readOnly: { type: Boolean },
    currentUserId: {},
    renderClock: {},
    clockReady: { type: Boolean }
  },
  emits: ["remove-comment", "add-comment"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const { t } = useI18n();
    const commentDraft = ref("");
    const { website } = useVisitorSubmissionForm({ active: () => props.open });
    const commentSending = ref(false);
    const timeZone = useSiteTimeZone();
    function formatCommentTime(iso) {
      return formatFlashRelative(iso, {
        now: props.clockReady ? Date.now() : props.renderClock,
        ready: props.clockReady,
        timeZone: timeZone.value
      }, t);
    }
    function canDeleteComment(_authorId) {
      return !props.readOnly && !!props.currentUserId;
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonSubmissionTrap = SubmissionTrap_default;
      if (__props.open) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "fnc__comments" }, _attrs))} data-v-a6e33add>`);
        if (__props.comments.length > 0) {
          _push(`<div class="fnc__comment-list" data-v-a6e33add><!--[-->`);
          ssrRenderList$1(__props.comments, (c) => {
            _push(`<div class="fnc__comment" data-v-a6e33add><img${ssrRenderAttr("src", c.authorAvatar)}${ssrRenderAttr("alt", c.authorName)} class="fnc__comment-avatar" data-v-a6e33add><div class="fnc__comment-body" data-v-a6e33add><div class="fnc__comment-head" data-v-a6e33add><span class="fnc__comment-name" data-v-a6e33add>${ssrInterpolate(c.authorName)}</span><span class="fnc__comment-time" data-v-a6e33add>${ssrInterpolate(formatCommentTime(c.createdAt))}</span>`);
            if (c.moderationStatus === "pending") _push(`<small class="fnc__comment-status" data-v-a6e33add>${ssrInterpolate(canDeleteComment(c.authorId) ? _ctx.$t("flash-moment.noteCard.commentPending") : _ctx.$t("flash-moment.noteCard.commentPendingSelf"))}</small>`);
            else if (c.moderationStatus === "hidden") _push(`<small class="fnc__comment-status" data-v-a6e33add>${ssrInterpolate(_ctx.$t("flash-moment.noteCard.commentHidden"))}</small>`);
            else _push(`<!---->`);
            _push(`</div><div class="fnc__comment-text" data-v-a6e33add>${ssrInterpolate(c.content)}</div></div>`);
            if (canDeleteComment(c.authorId)) {
              _push(`<button type="button" class="fnc__comment-remove"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.noteCard.deleteComment"))} data-v-a6e33add>`);
              _push(ssrRenderComponent(_component_Icon, {
                name: "lucide:x",
                size: "11"
              }, null, _parent));
              _push(`</button>`);
            } else _push(`<!---->`);
            _push(`</div>`);
          });
          _push(`<!--]--></div>`);
        } else _push(`<!---->`);
        _push(`<form class="fnc__comment-form" data-v-a6e33add>`);
        _push(ssrRenderComponent(_component_CommonSubmissionTrap, {
          modelValue: unref(website),
          "onUpdate:modelValue": ($event) => isRef(website) ? website.value = $event : null
        }, null, _parent));
        _push(`<input${ssrRenderAttr("value", unref(commentDraft))}${ssrIncludeBooleanAttr(!__props.canInteract || unref(commentSending) || __props.busy) ? " disabled" : ""} type="text"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.noteCard.commentInput"))} class="fnc__comment-input"${ssrRenderAttr("placeholder", _ctx.$t("flash-moment.noteCard.commentPlaceholder"))} maxlength="500" data-v-a6e33add><button${ssrRenderAttr("aria-busy", unref(commentSending))} type="submit" class="fnc__comment-send"${ssrIncludeBooleanAttr(!__props.canInteract || !unref(commentDraft) || unref(commentSending) || __props.busy) ? " disabled" : ""}${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.noteCard.sendComment"))} data-v-a6e33add>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:send-horizontal",
          size: "14"
        }, null, _parent));
        _push(`</button></form></div>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$1 = FlashNoteCardComments_vue_vue_type_script_setup_true_lang_default.setup;
FlashNoteCardComments_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/flash/FlashNoteCardComments.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var FlashNoteCardComments_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(FlashNoteCardComments_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-a6e33add"]]), { __name: "FlashNoteCardComments" });
function publishedCommentCount(note) {
  return note.commentCount ?? note.comments.filter((comment) => isPublished(comment)).length;
}
function isPublished(comment) {
  return (comment.moderationStatus ?? "published") === "published";
}
function commentSubmittedMessage(comment, t) {
  return flashMomentMessage(comment.moderationStatus === "pending" ? "flash-moment.comment.pendingSubmitted" : "flash-moment.comment.sent", t);
}
function appendComment(note, comment) {
  return {
    ...note,
    comments: [...note.comments, comment],
    ...note.commentCount === void 0 ? {} : { commentCount: note.commentCount + (isPublished(comment) ? 1 : 0) }
  };
}
function withoutComment(note, commentId) {
  const removed = note.comments.find((comment) => comment.id === commentId);
  return {
    ...note,
    comments: note.comments.filter((comment) => comment.id !== commentId),
    ...note.commentCount === void 0 || !removed || !isPublished(removed) ? {} : { commentCount: Math.max(0, note.commentCount - 1) }
  };
}
var FlashNoteCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "FlashNoteCard",
  __ssrInlineRender: true,
  props: {
    note: {},
    cited: { type: Boolean },
    readOnly: { type: Boolean },
    busy: { type: Boolean },
    interactive: {
      type: Boolean,
      default: true
    },
    highlighted: { type: Boolean },
    currentUserId: { default: null },
    guestId: { default: null }
  },
  emits: [
    "remove",
    "edit",
    "toggle-like",
    "set-pinned",
    "set-archived",
    "remove-comment",
    "add-comment",
    "tag-click"
  ],
  setup(__props) {
    const staticSite = useStaticSite();
    const props = __props;
    const { t } = useI18n();
    const commentOpen = ref(false);
    const liked = computed(() => !!props.note.liked);
    const commentCount = computed(() => publishedCommentCount(props.note));
    const canInteract = computed(() => props.interactive && !props.note.isDraft && !props.note.isArchived);
    const renderClock = useState("flash-render-clock", () => Date.now());
    const clockReady = ref(false);
    const timeZone = useSiteTimeZone();
    const relativeTime = computed(() => {
      const now = clockReady.value ? Date.now() : renderClock.value;
      return formatFlashRelative(props.note.createdAt, {
        now,
        ready: clockReady.value,
        timeZone: timeZone.value
      }, t);
    });
    const typeMeta = computed(() => {
      const meta = props.note.type ? FLASH_TYPE_META[props.note.type] : void 0;
      return meta ? {
        icon: meta.icon,
        label: t(meta.labelKey)
      } : void 0;
    });
    const siteUrl = useSiteUrl();
    const renderedContent = computed(() => renderFlashMarkdown(props.note.content, {
      siteUrl,
      t
    }));
    const contentRef = ref(null);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonMarkdownImages = MarkdownImages_default;
      const _component_FlashImageGrid = FlashImageGrid_default;
      const _component_FlashNoteCardFooter = FlashNoteCardFooter_default;
      const _component_FlashNoteCardComments = FlashNoteCardComments_default;
      _push(`<article${ssrRenderAttrs(mergeProps({
        id: "flash-note-" + __props.note.id,
        class: ["fnc", {
          "fnc--cited": __props.cited,
          "fnc--commenting": unref(commentOpen),
          "fnc--highlighted": __props.highlighted,
          "fnc--pinned": __props.note.isPinned,
          "fnc--draft": __props.note.isDraft
        }]
      }, _attrs))} data-v-88a4f1f2>`);
      if (__props.note.isPinned || __props.note.isDraft) {
        _push(`<div class="fnc__badges" data-v-88a4f1f2>`);
        if (__props.note.isPinned) {
          _push(`<span class="fnc__badge fnc__badge--pin" data-v-88a4f1f2>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:pin",
            size: "11"
          }, null, _parent));
          _push(` ${ssrInterpolate(_ctx.$t("flash-moment.noteCard.pinned"))}</span>`);
        } else _push(`<!---->`);
        if (__props.note.isDraft) {
          _push(`<span class="fnc__badge fnc__badge--draft" data-v-88a4f1f2>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:file-edit",
            size: "11"
          }, null, _parent));
          _push(` ${ssrInterpolate(_ctx.$t("flash-moment.noteCard.draft"))}</span>`);
        } else _push(`<!---->`);
        _push(`</div>`);
      } else _push(`<!---->`);
      _push(`<div class="fnc__content" data-v-88a4f1f2>${unref(renderedContent) ?? ""}</div>`);
      _push(ssrRenderComponent(_component_CommonMarkdownImages, {
        root: unref(contentRef),
        html: unref(renderedContent)
      }, null, _parent));
      if (__props.note.images && __props.note.images.length > 0) _push(ssrRenderComponent(_component_FlashImageGrid, {
        images: __props.note.images,
        descriptions: __props.note.imageAlts
      }, null, _parent));
      else _push(`<!---->`);
      if (__props.note.tags.length > 0) {
        _push(`<div class="fnc__tags" data-v-88a4f1f2><!--[-->`);
        ssrRenderList$1(__props.note.tags, (tag) => {
          _push(`<!--[-->`);
          if (__props.interactive === false) _push(`<span class="fnc__tag" data-v-88a4f1f2>#${ssrInterpolate(tag)}</span>`);
          else _push(`<button type="button" class="fnc__tag" data-v-88a4f1f2>#${ssrInterpolate(tag)}</button>`);
          _push(`<!--]-->`);
        });
        _push(`<!--]--></div>`);
      } else _push(`<!---->`);
      _push(ssrRenderComponent(_component_FlashNoteCardFooter, {
        "comment-open": unref(commentOpen),
        "onUpdate:commentOpen": ($event) => isRef(commentOpen) ? commentOpen.value = $event : null,
        note: __props.note,
        liked: unref(liked),
        "comment-count": unref(commentCount),
        "relative-time": unref(relativeTime),
        "type-meta": unref(typeMeta),
        "read-only": __props.readOnly,
        busy: __props.busy,
        interactive: __props.interactive,
        onToggleLike: ($event) => _ctx.$emit("toggle-like", $event),
        onEdit: ($event) => _ctx.$emit("edit"),
        onSetPinned: ($event) => _ctx.$emit("set-pinned", $event),
        onSetArchived: ($event) => _ctx.$emit("set-archived", $event),
        onRemove: ($event) => _ctx.$emit("remove", $event)
      }, null, _parent));
      if (!unref(staticSite)) _push(ssrRenderComponent(_component_FlashNoteCardComments, {
        "note-id": __props.note.id,
        open: unref(commentOpen),
        comments: __props.note.comments,
        "can-interact": unref(canInteract),
        busy: __props.busy,
        "read-only": __props.readOnly,
        "current-user-id": __props.currentUserId,
        "render-clock": unref(renderClock),
        "clock-ready": unref(clockReady),
        onAddComment: ($event) => _ctx.$emit("add-comment", $event),
        onRemoveComment: ($event) => _ctx.$emit("remove-comment", $event)
      }, null, _parent));
      else _push(`<!---->`);
      _push(`</article>`);
    };
  }
});
var _sfc_setup = FlashNoteCard_vue_vue_type_script_setup_true_lang_default.setup;
FlashNoteCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/flash/FlashNoteCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var FlashNoteCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(FlashNoteCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-88a4f1f2"]]), { __name: "FlashNoteCard" });
var EXCERPT_LENGTH = 300;
function recollection(note) {
  return {
    id: note.id,
    content: note.content.slice(0, EXCERPT_LENGTH),
    createdAt: note.createdAt
  };
}
function summarizeFlashNotes(notes, now = /* @__PURE__ */ new Date(), timeZone = DEFAULT_SITE_TIME_ZONE) {
  const dates = /* @__PURE__ */ new Map();
  const tags = /* @__PURE__ */ new Map();
  const today = siteDayKey(now, timeZone);
  const month = today.slice(0, 7);
  const monthDay = today.slice(5, 10);
  const year = Number(today.slice(0, 4));
  let monthCount = 0;
  let onThisDay = null;
  for (const note of notes) {
    const day = siteDayKey(note.createdAt, timeZone);
    dates.set(day, (dates.get(day) ?? 0) + 1);
    note.tags.forEach((tag) => tags.set(tag, (tags.get(tag) ?? 0) + 1));
    if (day.startsWith(month)) monthCount += 1;
    if (day.slice(5) === monthDay && Number(day.slice(0, 4)) < year) {
      if (!onThisDay || new Date(note.createdAt).getTime() > new Date(onThisDay.createdAt).getTime()) onThisDay = note;
    }
  }
  return {
    total: notes.length,
    monthCount,
    dates: [...dates.entries()].map(([date, count]) => ({
      date,
      count
    })).sort((a, b) => b.date.localeCompare(a.date)),
    tags: [...tags.entries()].map(([name, count]) => ({
      name,
      count
    })).sort((a, b) => b.count - a.count || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0)),
    onThisDay: onThisDay ? recollection(onThisDay) : null,
    recollections: notes.map(recollection),
    likedIds: notes.filter((note) => note.liked).map((note) => note.id)
  };
}
function useFlashOverviewState(ctx) {
  const { pagedPublic, notes, loaded, publicTotal } = ctx;
  const overview = useState("flash-overview", () => null);
  const overviewLoaded = useState("flash-overview-loaded", () => false);
  const overviewLoading = useState("flash-overview-loading", () => false);
  const overviewError = useState("flash-overview-error", () => null);
  useState("flash-overview-loaded-at", () => 0);
  useState("flash-overview-version", () => 0);
  const overviewRetrying = ref(false);
  async function loadOverview(force = false) {
  }
  async function retryOverview() {
    if (overviewLoading.value) return;
    overviewRetrying.value = true;
    try {
      await loadOverview(true);
    } finally {
      overviewRetrying.value = false;
    }
  }
  const timeZone = useSiteTimeZone();
  const overviewData = computed(() => {
    if (pagedPublic.value) return overview.value;
    return loaded.value ? summarizeFlashNotes(notes.value, /* @__PURE__ */ new Date(), timeZone.value) : null;
  });
  return {
    overview,
    overviewData,
    overviewLoaded,
    overviewLoading,
    overviewError,
    overviewRetrying,
    aggregatesReady: computed(() => pagedPublic.value ? overviewLoaded.value : loaded.value),
    totalCount: computed(() => {
      if (!pagedPublic.value) return loaded.value ? notes.value.length : null;
      return overview.value?.total ?? publicTotal.value;
    }),
    tagCloud: computed(() => overviewData.value?.tags ?? []),
    monthlyCount: computed(() => overviewData.value?.monthCount ?? 0),
    loadOverview,
    retryOverview
  };
}
var defaultFlashNoteSeeds = [
  {
    id: "flash-seed-today-think",
    content: "\u7A81\u7136\u60F3\u901A\uFF1A\u6240\u8C13 **\u67B6\u6784\u80FD\u529B**\uFF0C\u5176\u5B9E\u662F\u300C\u5728\u4E0D\u786E\u5B9A\u4E2D\u7ED9\u51FA\u6700\u5C0F\u53EF\u9006\u51B3\u7B56\u300D\u7684\u80FD\u529B\u3002\n\n\u53C2\u8003\uFF1A[A Philosophy of Software Design](https://web.stanford.edu/~ouster/cgi-bin/aphilosophyofsoftwaredesign.php)",
    tags: ["\u601D\u8003", "\u67B6\u6784"],
    type: "idea",
    createdAt: "2026-04-17T09:30:00Z"
  },
  {
    id: "flash-seed-16-week-todo",
    content: "\u672C\u5468\u6536\u5C3E TODO\uFF1A\n\n- [x] \u95EA\u5FF5\u8BE6\u60C5\u9875 + RSS\n- [x] \u72B6\u6001\u673A\uFF08\u7F6E\u9876/\u5F52\u6863/\u8349\u7A3F\uFF09\n- [ ] \u6574\u7406\u535A\u5BA2\u6280\u672F\u6808\u8BF4\u660E\n- [ ] \u5468\u672B\u590D\u76D8 1Q \u76EE\u6807",
    tags: ["\u8BA1\u5212", "\u590D\u76D8"],
    type: "todo",
    createdAt: "2026-04-16T21:15:00Z"
  },
  {
    id: "flash-seed-16-walk",
    content: "\u508D\u665A\u53BB\u6DF1\u5733\u6E7E\u8D70\u4E86\u4E00\u5708\uFF0C\u6D77\u98CE\u628A\u4E00\u5468\u7684\u75B2\u60EB\u5439\u6563\u4E86\u3002",
    tags: ["\u751F\u6D3B", "\u6444\u5F71\u8BB0\u5F55"],
    type: "memo",
    images: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
      "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?w=800&q=80",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&q=80"
    ],
    createdAt: "2026-04-16T17:40:00Z"
  },
  {
    id: "flash-seed-15-pin-tip",
    content: "\u8C03\u8BD5 Vite \u65F6\u8BB0\u4E0B\u6765\u7684\u5C0F\u6280\u5DE7\uFF1A\u7528 `globalThis._importMeta_.glob({ eager: true })` \u66FF\u4EE3\u624B\u5199 import\uFF0C\u6BD4\u4E00\u4E00\u5217\u6587\u4EF6\u66F4\u7A33\u3002\n\n> Vite 4 \u8D77\u8FD9\u662F\u9996\u9009\u5199\u6CD5",
    tags: ["\u524D\u7AEF", "\u6280\u672F"],
    type: "idea",
    isPinned: true,
    createdAt: "2026-04-15T10:25:00Z"
  },
  {
    id: "flash-seed-14-quote",
    content: "> \u6211\u4EEC\u9AD8\u4F30\u4E86\u4E00\u5E74\u80FD\u505A\u7684\u4E8B\uFF0C\u4F4E\u4F30\u4E86\u5341\u5E74\u80FD\u505A\u7684\u4E8B\u3002\n\n\u2014\u2014 Bill Gates\uFF0C\u6700\u8FD1\u88AB\u53CD\u590D\u60F3\u8D77\u7684\u4E00\u53E5\u8BDD",
    tags: ["\u601D\u8003", "\u8BFB\u4E66\u7B14\u8BB0"],
    type: "memo",
    createdAt: "2026-04-14T22:00:00Z"
  },
  {
    id: "flash-seed-13-bug",
    content: "\u4ECA\u5929\u8FFD\u4E00\u4E2A bug \u8FFD\u5230\u6000\u7591\u4EBA\u751F\uFF0C\u6700\u540E\u53D1\u73B0\u662F\u4E00\u4E2A `==` \u5199\u6210 `===` \u5F15\u53D1\u7684\u7EA7\u8054\u6548\u5E94\u3002Code review \u65F6\u4E25\u683C\u7528 ESLint \u89C4\u5219\u53EF\u4EE5\u4ECE\u6E90\u5934\u62E6\u622A\u3002",
    tags: ["\u524D\u7AEF", "Bug"],
    type: "todo",
    createdAt: "2026-04-13T20:50:00Z"
  },
  {
    id: "flash-seed-12-music",
    content: "\u6700\u8FD1\u5FAA\u73AF Bon Iver \u7684 22, A Million\uFF0C\u5199\u4EE3\u7801\u65F6\u914D\u5B83\u7279\u522B\u4E13\u6CE8\u3002",
    tags: ["\u751F\u6D3B", "\u97F3\u4E50"],
    type: "memo",
    images: ["https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80"],
    createdAt: "2026-04-12T08:10:00Z"
  },
  {
    id: "flash-seed-welcome",
    content: "\u6B22\u8FCE\u6765\u5230\u95EA\u5FF5\uFF01\u8FD9\u91CC\u8BB0\u5F55\u6BCF\u4E00\u4E2A\u7A0D\u7EB5\u5373\u901D\u7684\u7075\u611F\uFF0C\u4E09\u79D2\u949F\u5C31\u80FD\u5199\u4E00\u6761\u3002",
    tags: ["\u6B22\u8FCE", "\u4EA7\u54C1"],
    type: "memo",
    createdAt: "2026-04-11T09:00:00Z"
  },
  {
    id: "flash-seed-10-css",
    content: "`color-mix(in srgb, ...)` \u771F\u9999\uFF0C\u6E10\u53D8\u8272\u5361\u7247\u518D\u4E5F\u4E0D\u7528\u9884\u751F\u6210 5 \u4E2A\u8272\u9636\u53D8\u91CF\u4E86\u3002",
    tags: ["\u524D\u7AEF", "CSS"],
    type: "idea",
    createdAt: "2026-04-10T15:30:00Z"
  },
  {
    id: "flash-seed-focus",
    content: "\u4ECA\u5929\u8BFB\u5230\u4E00\u53E5\u8BDD\uFF1A\u300C\u4E13\u6CE8\u662F\u4E00\u79CD\u6392\u9664\u566A\u97F3\u7684\u80FD\u529B\u300D\u2014\u2014\u503C\u5F97\u8D34\u5728\u5C4F\u5E55\u8FB9\u3002",
    tags: ["\u8BFB\u4E66\u7B14\u8BB0", "\u601D\u8003"],
    type: "memo",
    createdAt: "2026-04-09T12:30:00Z"
  },
  {
    id: "flash-seed-08-mood-draft",
    content: "\u5176\u5B9E\u4ECA\u5929\u672C\u6765\u6709\u4EF6\u4E8B\u60F3\u5199\u51FA\u6765\uFF0C\u4F46\u8FD8\u662F\u5148\u5B58\u8349\u7A3F\uFF0C\u7B49\u60F3\u6E05\u695A\u518D\u53D1\u3002",
    tags: ["\u968F\u60F3"],
    type: "memo",
    isDraft: true,
    createdAt: "2026-04-08T22:30:00Z"
  },
  {
    id: "flash-seed-vapor",
    content: "Vue 4 \u7684 Vapor Mode \u8BA9\u7EC4\u4EF6\u8FD0\u884C\u65F6\u5F00\u9500\u66F4\u63A5\u8FD1 Svelte\uFF0C\u503C\u5F97\u8DDF\u8FDB\u3002",
    tags: ["\u524D\u7AEF", "\u6280\u672F"],
    type: "idea",
    images: ["https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80"],
    createdAt: "2026-04-07T16:45:00Z"
  },
  {
    id: "flash-seed-06-ai-conf",
    content: "\u770B\u5230 Anthropic \u53C8\u53D1\u4E86\u65B0\u7684 Claude \u6A21\u578B\uFF0C\u957F\u4E0A\u4E0B\u6587 + Tool Use \u7684\u7EC4\u5408\u8D8A\u6765\u8D8A\u597D\u7528\u4E86\u3002\u51C6\u5907\u7ED9\u535A\u5BA2\u52A0\u4E00\u4E2A AI \u6458\u8981\u529F\u80FD\u8BD5\u8BD5\u3002",
    tags: ["AI", "\u60F3\u6CD5"],
    type: "idea",
    createdAt: "2026-04-06T11:00:00Z"
  },
  {
    id: "flash-seed-ai-summary",
    content: "\u60F3\u505A\u4E00\u4E2A\u7528 AI \u603B\u7ED3\u5168\u5E74\u95EA\u5FF5\u7684\u811A\u672C\uFF0C\u5E74\u7EC8\u56DE\u987E\u5C31\u6709\u7D20\u6750\u4E86\u3002",
    tags: ["\u60F3\u6CD5", "AI"],
    type: "idea",
    createdAt: "2026-04-05T20:10:00Z"
  },
  {
    id: "flash-seed-04-archived",
    content: "\u539F\u672C\u60F3\u5199\u4E00\u4E2A\u957F\u6587\u804A\u804A\u300C\u4E3A\u4EC0\u4E48\u6211\u53C8\u5F00\u59CB\u7528\u8BB0\u4E8B\u672C\u300D\uFF0C\u5199\u4E86\u4E00\u534A\u53D1\u73B0\u6CA1\u4EC0\u4E48\u65B0\u4E1C\u897F\uFF0C\u5148\u5F52\u6863\u3002",
    tags: ["\u590D\u76D8"],
    type: "memo",
    isArchived: true,
    createdAt: "2026-04-04T18:20:00Z"
  },
  {
    id: "flash-seed-03-link",
    content: "[bun.sh](https://bun.sh/) \u73B0\u5728 install \u901F\u5EA6\u771F\u7684\u79BB\u8C31\uFF0C\u672C\u5730\u88C5 nuxt \u9879\u76EE\u80FD\u4ECE 30s \u964D\u5230 3s\u3002",
    tags: ["\u5DE5\u5177", "\u524D\u7AEF"],
    type: "idea",
    createdAt: "2026-04-03T09:15:00Z"
  },
  {
    id: "flash-seed-coffee",
    content: "\u5496\u5561\u673A\u6C34\u57A2\u4E09\u4E2A\u6708\u6E05\u4E00\u6B21\uFF0C\u4E0B\u6B21\u63D0\u9192\uFF1A6 \u6708 11 \u65E5\u3002",
    tags: ["\u751F\u6D3B", "\u63D0\u9192"],
    type: "todo",
    images: ["https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80", "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80"],
    createdAt: "2026-04-02T08:20:00Z"
  },
  {
    id: "flash-seed-repo-pattern",
    content: "\u8BBE\u8BA1 Repository \u6A21\u5F0F\u65F6\uFF0C\u4F18\u5148\u62BD\u63A5\u53E3\u3001\u518D\u5199\u5B9E\u73B0 \u2014\u2014 \u8FD9\u6837\u672A\u6765\u5207\u6362\u6570\u636E\u6E90\u4EE3\u4EF7\u6700\u5C0F\u3002",
    tags: ["\u67B6\u6784", "\u590D\u76D8"],
    type: "memo",
    createdAt: "2026-03-29T14:00:00Z"
  },
  {
    id: "flash-seed-mar-25-book",
    content: "\u300A\u4EE3\u7801\u5927\u5168\u300B\u7B2C\u4E8C\u7248\u91CD\u8BFB\u4E86\u4E00\u904D \u2014\u2014 \u51E0\u4E4E\u6240\u6709\u770B\u4F3C\u65B0\u6F6E\u7684\u5DE5\u7A0B\u5B9E\u8DF5\uFF0C\u91CC\u9762 20 \u5E74\u524D\u90FD\u8BB2\u8FC7\u4E86\u3002",
    tags: ["\u8BFB\u4E66\u7B14\u8BB0"],
    type: "memo",
    createdAt: "2026-03-25T19:30:00Z"
  },
  {
    id: "flash-seed-mar-15-spring",
    content: "\u6DF1\u5733\u7684\u6625\u5929\u77ED\u5F97\u50CF\u4E00\u6B21\u53F9\u606F\u3002",
    tags: ["\u751F\u6D3B"],
    type: "memo",
    createdAt: "2026-03-15T07:45:00Z"
  },
  {
    id: "flash-seed-jan-recall",
    content: "\u5143\u65E6\u90A3\u4F1A\u513F\u5199\u7684\u5E74\u5EA6\u8BA1\u5212\uFF0C\u5230\u73B0\u5728\u5DF2\u7ECF\u5B8C\u6210\u4E86 6/12 \u9879\uFF0C\u5269\u4E0B\u534A\u5E74\u6162\u6162\u63A8\u3002",
    tags: ["\u590D\u76D8"],
    type: "memo",
    createdAt: "2026-01-20T11:30:00Z"
  },
  {
    id: "flash-seed-throwback-2025",
    content: "\u4E00\u5E74\u524D\u7684\u4ECA\u5929\uFF0C\u521A\u5F00\u59CB\u7528\u95EA\u5FF5\u7B14\u8BB0\u5E94\u7528\u3002\u5F53\u65F6\u8FD8\u5728\u6298\u817E\u9009\u54EA\u4E00\u6B3E\uFF0C\u73B0\u5728\u5DF2\u7ECF\u628A\u8FD9\u4E8B\u5185\u7F6E\u8FDB\u81EA\u5DF1\u7684\u535A\u5BA2\u4E86\u3002",
    tags: ["\u590D\u76D8", "\u4EA7\u54C1"],
    type: "memo",
    createdAt: "2025-04-17T12:00:00Z"
  }
];
async function ensureSeedsUpToDate(repo, userId) {
}
function normalizeFilter(filter) {
  return {
    tag: filter.tag || null,
    q: filter.q.trim(),
    type: filter.type || null,
    date: filter.date || null
  };
}
function filterKey(filter) {
  return JSON.stringify([
    filter.tag,
    filter.q,
    filter.type,
    filter.date
  ]);
}
function isUnfiltered(filter) {
  return !filter.tag && !filter.q && !filter.type && !filter.date;
}
function isPublicNote(note) {
  return !note.isDraft && !note.isArchived;
}
function buildPageQuery(page, filter) {
  return {
    page,
    pageSize: 20,
    ...filter.tag ? { tag: filter.tag } : {},
    ...filter.q ? { q: filter.q } : {},
    ...filter.type ? { type: filter.type } : {},
    ...filter.date ? { date: filter.date } : {}
  };
}
function useFlashActions(ctx) {
  const { app, repo, currentUser, isLoggedIn, contentOwnerId, ownerKey, notes, loaded, overview, pagedPublic, overviewLoaded, shouldSeedLocally, load, loadOverview } = ctx;
  const { open: openLoginDrawer } = useLoginDrawer();
  function assertOwner(owner) {
    if (owner !== ownerKey.value) throw new Error(flashMomentMessage("flash-moment.request.ownerChanged"));
  }
  function acceptWrite(owner, apply) {
    assertOwner(owner);
    invalidateFlashNotes(app);
    notes.value = apply(notes.value);
    if (!loaded.value) load(true);
    if (pagedPublic.value && !overviewLoaded.value) loadOverview(true);
  }
  async function add(draft) {
    if (!isLoggedIn.value || !currentUser.value) {
      openLoginDrawer("login");
      return null;
    }
    const owner = ownerKey.value;
    const created = await repo.create(contentOwnerId.value, draft);
    acceptWrite(owner, (current) => [created, ...current.filter((note) => note.id !== created.id)]);
    return created;
  }
  async function update(id, patch) {
    if (!isLoggedIn.value || !currentUser.value) {
      openLoginDrawer("login");
      return null;
    }
    const owner = ownerKey.value;
    const updated = await repo.update(id, patch);
    acceptWrite(owner, (current) => current.map((n) => n.id === id ? updated : n));
    return updated;
  }
  async function remove(id) {
    if (!isLoggedIn.value || !currentUser.value) {
      openLoginDrawer("login");
      return false;
    }
    const owner = ownerKey.value;
    await repo.remove(id);
    acceptWrite(owner, (current) => current.filter((n) => n.id !== id));
    return true;
  }
  async function search(query) {
    const owner = ownerKey.value;
    const targetUserId = contentOwnerId.value;
    const result = await repo.search(targetUserId, query);
    assertOwner(owner);
    return result;
  }
  async function fetchOwnerNotes() {
    if (repo.listPublic) return repo.listPublic();
    let list = await repo.list(mockOwnerUser.id);
    if (shouldSeedLocally) {
      if (list.length === 0) {
        for (const draft of defaultFlashNoteSeeds) await repo.create(mockOwnerUser.id, draft);
        list = await repo.list(mockOwnerUser.id);
      } else {
        await /* @__PURE__ */ ensureSeedsUpToDate(repo, mockOwnerUser.id);
        list = await repo.list(mockOwnerUser.id);
      }
    }
    return list.filter((note) => isPublicNote(note));
  }
  async function toggleLike(id) {
    const owner = ownerKey.value;
    const updated = await repo.toggleLike(id);
    acceptWrite(owner, (current2) => current2.map((n) => n.id === id ? updated : n));
    const current = overview.value;
    if (pagedPublic.value && current) {
      const others = current.likedIds.filter((likedId) => likedId !== id);
      overview.value = {
        ...current,
        likedIds: updated.liked ? [...others, id] : others
      };
    }
    return true;
  }
  async function setPinned(id, pinned) {
    if (!isLoggedIn.value) {
      openLoginDrawer("login");
      return null;
    }
    const owner = ownerKey.value;
    const updated = await repo.setPinned(id, pinned);
    acceptWrite(owner, (current) => current.map((n) => n.id === id ? updated : n));
    return updated;
  }
  async function setArchived(id, archived) {
    if (!isLoggedIn.value) {
      openLoginDrawer("login");
      return null;
    }
    const owner = ownerKey.value;
    const updated = await repo.setArchived(id, archived);
    acceptWrite(owner, (current) => {
      const remaining = current.filter((n) => n.id !== id);
      return archived ? remaining : [updated, ...remaining];
    });
    return updated;
  }
  async function loadArchived() {
    const owner = ownerKey.value;
    const targetUserId = contentOwnerId.value;
    const result = await repo.listArchived(targetUserId);
    assertOwner(owner);
    return result;
  }
  async function addComment(noteId, content, guestAuthor, fields = {}) {
    let authorId;
    let authorName;
    let authorAvatar;
    if (isLoggedIn.value && currentUser.value) {
      authorId = currentUser.value.id;
      authorName = currentUser.value.nickname;
      authorAvatar = currentUser.value.avatar;
    } else if (guestAuthor) {
      authorId = guestAuthor.id;
      authorName = guestAuthor.name;
      authorAvatar = guestAuthor.avatar;
    } else return null;
    const owner = ownerKey.value;
    const created = await repo.addComment(noteId, {
      ...fields,
      authorId,
      authorName,
      authorAvatar,
      content
    });
    acceptWrite(owner, (current) => current.map((n) => n.id === noteId ? appendComment(n, created) : n));
    return created;
  }
  async function removeComment(noteId, commentId) {
    const owner = ownerKey.value;
    await repo.removeComment(noteId, commentId);
    acceptWrite(owner, (current) => current.map((n) => n.id === noteId ? withoutComment(n, commentId) : n));
    return true;
  }
  return {
    add,
    update,
    remove,
    search,
    fetchOwnerNotes,
    toggleLike,
    setPinned,
    setArchived,
    loadArchived,
    addComment,
    removeComment
  };
}
function useFlashNotesStore() {
  return {
    notes: useState("flash-notes", () => []),
    loaded: useState("flash-notes-loaded", () => false),
    loading: useState("flash-notes-loading", () => false),
    error: useState("flash-notes-error", () => null),
    loadedAt: useState("flash-notes-loaded-at", () => 0),
    invalidated: useState("flash-notes-invalidated", () => false),
    loadedOwner: useState("flash-notes-owner", () => ""),
    total: useState("flash-notes-total", () => 0),
    pagesLoaded: useState("flash-notes-pages", () => 0),
    loadedQuery: useState("flash-notes-query", () => ""),
    publicTotal: useState("flash-public-total", () => null),
    serverRendered: useState("flash-notes-ssr", () => false),
    moreLoading: useState("flash-more-loading", () => false),
    moreError: useState("flash-more-error", () => null)
  };
}
function createFlashNotesSession() {
  const app = useNuxtApp();
  const repo = useFlashRepository();
  const { currentUser, isLoggedIn } = useCurrentUser();
  const contentOwnerId = computed(() => currentUser.value?.role === "owner" ? mockOwnerUser.id : currentUser.value?.id ?? mockOwnerUser.id);
  const shouldSeedLocally = useRuntimeConfig().public.useMockRepo !== false;
  const store = useFlashNotesStore();
  const publicFilter = ref({
    tag: null,
    q: "",
    type: null,
    date: null
  });
  const publicQueryKey = computed(() => filterKey(publicFilter.value));
  const contentContext = useState("page-content-context", () => "");
  const viewingScope = useState("flash-notes-scope", () => "owner");
  const ownerKey = computed(() => JSON.stringify([
    currentUser.value?.id ?? null,
    isLoggedIn.value ? "self" : "owner",
    contentOwnerId.value,
    contentContext.value
  ]));
  function synchronizeOwner() {
    if (store.loadedOwner.value === ownerKey.value) return;
    invalidateFlashNotes(app, { clear: true });
    store.loadedOwner.value = ownerKey.value;
    viewingScope.value = isLoggedIn.value ? "self" : "owner";
  }
  synchronizeOwner();
  watch(ownerKey, synchronizeOwner, { flush: "sync" });
  const identity = {
    app,
    repo,
    currentUser,
    isLoggedIn,
    contentOwnerId,
    shouldSeedLocally,
    ownerKey
  };
  const query = {
    publicFilter,
    publicQueryKey,
    viewingScope,
    synchronizeOwner
  };
  return {
    ...store,
    ...identity,
    ...query,
    ...createFlashPagingFlags(store, repo, isLoggedIn)
  };
}
function createFlashPagingFlags(store, repo, isLoggedIn) {
  const { loaded, pagesLoaded, total } = store;
  const isReadOnly = computed(() => !isLoggedIn.value);
  const pagedPublic = computed(() => !isLoggedIn.value && typeof repo.listPublicPage === "function");
  return {
    isReadOnly,
    pagedPublic,
    hasMore: computed(() => pagedPublic.value && loaded.value && pagesLoaded.value * 20 < total.value)
  };
}
function flashLoadFreshness(input) {
  const { sameQuery, invalidated, shouldSeedLocally, age, timedPublicRead } = input;
  return {
    fresh: sameQuery && !invalidated && (shouldSeedLocally || age >= 0 && age < 3e4),
    stale: timedPublicRead && (!sameQuery || invalidated || age < 0 || age > 3e5)
  };
}
async function readPublicPages(repo, query, ownsLoad) {
  const collected = /* @__PURE__ */ new Map();
  let count = 0;
  let read = 0;
  for (let page = 1; page <= query.pageCount; page++) {
    const result = await repo.listPublicPage(buildPageQuery(page, query.filter));
    if (!ownsLoad()) return null;
    result.items.filter(isPublicNote).forEach((note) => collected.set(note.id, note));
    count = result.total;
    read = page;
    if (!result.items.length || page * 20 >= result.total) break;
  }
  return {
    notes: [...collected.values()],
    count,
    read
  };
}
async function seedLocalNotes(repo, targetUserId, list) {
  if (list.length === 0) for (const draft of defaultFlashNoteSeeds) await repo.create(targetUserId, draft);
  else await /* @__PURE__ */ ensureSeedsUpToDate();
  return repo.list(targetUserId);
}
function createFlashNotesLoader(s) {
  const { repo, notes, loaded, total, pagesLoaded, loadedQuery, loadedAt, invalidated, viewingScope } = s;
  const loadVersion = useState("flash-load-version", () => 0);
  function markLoaded(plan) {
    loadedQuery.value = plan.queryKey;
    viewingScope.value = plan.nextScope;
    loaded.value = true;
    loadedAt.value = Date.now();
    invalidated.value = false;
  }
  async function readPaged(plan, ownsLoad) {
    const filter = { ...s.publicFilter.value };
    const pageCount = plan.sameQuery && loaded.value ? Math.max(1, pagesLoaded.value) : 1;
    const pages = await readPublicPages(repo, {
      filter,
      pageCount
    }, ownsLoad);
    if (!pages) return;
    notes.value = pages.notes;
    total.value = pages.count;
    pagesLoaded.value = pages.read;
    loadedQuery.value = plan.queryKey;
    if (isUnfiltered(filter)) s.publicTotal.value = pages.count;
    s.serverRendered.value = true;
    markLoaded(plan);
  }
  async function readList(plan, targetUserId, ownsLoad) {
    let list = await repo.list(targetUserId);
    if (!ownsLoad()) return;
    if (s.shouldSeedLocally) list = await seedLocalNotes(repo, targetUserId, list);
    if (!ownsLoad()) return;
    notes.value = plan.nextScope === "owner" ? list.filter(isPublicNote) : list;
    total.value = notes.value.length;
    pagesLoaded.value = 0;
    markLoaded(plan);
  }
  return {
    loadVersion,
    ...createFlashLoad(s, loadVersion, {
      readPaged,
      readList
    })
  };
}
function createFlashLoad(s, loadVersion, readers) {
  const { notes, loaded, total, pagesLoaded, loading, error, ownerKey } = s;
  function planLoad() {
    const nextScope = s.isLoggedIn.value ? "self" : "owner";
    const paged = s.pagedPublic.value;
    const queryKey = paged ? s.publicQueryKey.value : "";
    const sameQuery = s.loadedQuery.value === queryKey;
    const age = Date.now() - s.loadedAt.value;
    return {
      nextScope,
      paged,
      queryKey,
      sameQuery,
      ...flashLoadFreshness({
        sameQuery,
        invalidated: s.invalidated.value,
        shouldSeedLocally: s.shouldSeedLocally,
        age,
        timedPublicRead: nextScope === "owner" && !s.shouldSeedLocally
      })
    };
  }
  async function load(force = false, options = {}) {
    s.synchronizeOwner();
    const owner = ownerKey.value;
    const targetUserId = s.contentOwnerId.value;
    const { fresh, stale, ...plan } = planLoad();
    if (loaded.value && !force && fresh) return;
    const version = ++loadVersion.value;
    const ownsLoad = () => version === loadVersion.value && owner === ownerKey.value;
    if (stale) {
      notes.value = [];
      loaded.value = false;
      total.value = 0;
      pagesLoaded.value = 0;
    }
    loading.value = true;
    error.value = null;
    s.moreLoading.value = false;
    s.moreError.value = null;
    try {
      if (plan.paged && s.repo.listPublicPage) await readers.readPaged(plan, ownsLoad);
      else await readers.readList(plan, targetUserId, ownsLoad);
    } catch (e) {
      if (ownsLoad()) error.value = e instanceof Error ? e.message : String(e);
      if (options.rethrow) throw e;
    } finally {
      if (ownsLoad()) loading.value = false;
    }
  }
  return { load };
}
function createFlashPublicPaging(s, loadVersion, load) {
  const { repo, notes, loadedQuery, publicQueryKey, moreLoading, moreError, ownerKey } = s;
  function setPublicFilter(next) {
    const normalized = normalizeFilter(next);
    if (filterKey(normalized) === publicQueryKey.value) return;
    s.publicFilter.value = normalized;
    if (s.pagedPublic.value) load();
  }
  async function loadMore() {
    if (!s.hasMore.value || s.loading.value || moreLoading.value || !repo.listPublicPage) return;
    if (loadedQuery.value !== publicQueryKey.value) return;
    const version = loadVersion.value;
    const owner = ownerKey.value;
    const queryKey = loadedQuery.value;
    const owns = () => version === loadVersion.value && owner === ownerKey.value && queryKey === loadedQuery.value;
    const page = s.pagesLoaded.value + 1;
    moreLoading.value = true;
    moreError.value = null;
    try {
      const result = await repo.listPublicPage(buildPageQuery(page, s.publicFilter.value));
      if (!owns()) return;
      const seen = new Set(notes.value.map((note) => note.id));
      notes.value = [...notes.value, ...result.items.filter((note) => isPublicNote(note) && !seen.has(note.id))];
      s.total.value = result.total;
      s.pagesLoaded.value = page;
    } catch (e) {
      if (owns()) moreError.value = e instanceof Error ? e.message : String(e);
    } finally {
      if (owns()) moreLoading.value = false;
    }
  }
  return {
    setPublicFilter,
    loadMore
  };
}
function useFlashNotes() {
  const s = createFlashNotesSession();
  const { app, repo, notes, loaded, pagedPublic, ownerKey } = s;
  const overviewState = useFlashOverviewState({
    pagedPublic,
    notes,
    loaded,
    publicTotal: s.publicTotal
  });
  const { loadVersion, load } = createFlashNotesLoader(s);
  const { setPublicFilter, loadMore } = createFlashPublicPaging(s, loadVersion, load);
  const actions = useNotesActions(s, overviewState, load);
  return {
    notes,
    loaded,
    loading: s.loading,
    error: s.error,
    viewingScope: s.viewingScope,
    ownerKey,
    isReadOnly: s.isReadOnly,
    pagedPublic,
    total: s.total,
    hasMore: s.hasMore,
    moreLoading: s.moreLoading,
    moreError: s.moreError,
    overview: overviewState.overviewData,
    overviewLoaded: overviewState.overviewLoaded,
    overviewLoading: overviewState.overviewLoading,
    overviewError: overviewState.overviewError,
    overviewRetrying: overviewState.overviewRetrying,
    aggregatesReady: overviewState.aggregatesReady,
    totalCount: overviewState.totalCount,
    tagCloud: overviewState.tagCloud,
    monthlyCount: overviewState.monthlyCount,
    load,
    loadMore,
    loadOverview: overviewState.loadOverview,
    retryOverview: overviewState.retryOverview,
    setPublicFilter,
    ...actions
  };
}
function useNotesActions(s, overviewState, load) {
  return useFlashActions({
    app: s.app,
    repo: s.repo,
    currentUser: s.currentUser,
    isLoggedIn: s.isLoggedIn,
    contentOwnerId: s.contentOwnerId,
    ownerKey: s.ownerKey,
    notes: s.notes,
    loaded: s.loaded,
    overview: overviewState.overview,
    pagedPublic: s.pagedPublic,
    overviewLoaded: overviewState.overviewLoaded,
    shouldSeedLocally: s.shouldSeedLocally,
    load,
    loadOverview: overviewState.loadOverview
  });
}

export { FlashNoteCard_default as F, commentSubmittedMessage as c, useFlashNotes as u };
//# sourceMappingURL=useFlashNotes-GkmfYu3t.mjs.map
