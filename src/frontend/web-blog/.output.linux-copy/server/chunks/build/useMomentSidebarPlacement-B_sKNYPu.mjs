import { d as useNuxtApp, H as momentSession, l as useMomentRepository, b as useCurrentUser, e as currentTranslate, _ as _plugin_vue_export_helper_default, g as randomUuid, r as refreshNuxtData, I as seedMomentState, x as components_default, s as ssrRenderList$1, J as useStaticSite, A as useSiteTimeZone, B as siteDayKey, K as useSiteUrl, u as useI18n, z as ContentImage_default, N as NuxtLink, j as useToast, L as useMotionPreference } from '../virtual/entry.mjs';
import { m as markdownLinks } from './markdownLinks-CCfCTadL.mjs';
import { I as ImageFrame_default } from './ImageFrame-CjeLd5cK.mjs';
import { u as useModalFocus } from './useModalFocus-C_X7mrXZ.mjs';
import { t as MomentAuthorCard_default } from './MomentAuthorCard-wlthbKyG.mjs';
import { t as MomentCalendarCard_default } from './MomentCalendarCard-COWzp_4f.mjs';
import { C as ContextDrawer_default } from './ContextDrawer-CaFXIBxE.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { u as useLoginDrawer } from './useLoginDrawer-D_vXOOgP.mjs';
import { m as markdownTaskLabels } from './markdownTaskLabels-DNz5b6Nx.mjs';
import { u as useGuestIdentity } from './useGuestIdentity-6neTds_8.mjs';
import { d as displayAvatar } from './visitorAvatar-D8UW6Iy5.mjs';
import { u as useMomentStore } from './useMomentStore-C_TfjYWf.mjs';
import { M as MarkdownImages_default } from './MarkdownImages-Kj2hnV4c.mjs';
import { u as useVisitorSubmissionForm, S as SubmissionTrap_default } from './useVisitorSubmissionForm-0APDH4Rq.mjs';
import { G as GuestIdentityModal_default } from './GuestIdentityModal-CW5hBZuq.mjs';
import { u as useThemeSidebarVisibility } from './useThemeSidebarVisibility-Dn8dBIuj.mjs';
import { u as useLazyLightBox } from './useLazyLightBox-BAbju815.mjs';
import { r as reactionMeta } from './reactions-CV4E8Prj.mjs';
import { ref, onScopeDispose, watch, computed, defineComponent, mergeProps, unref, useModel, withCtx, createVNode, openBlock, createBlock, createCommentVNode, renderSlot, mergeModels, createTextVNode, toDisplayString, nextTick, shallowReactive, isRef, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderAttrs, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrRenderStyle, ssrRenderSlot, ssrRenderTeleport, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { useMediaQuery } from '@vueuse/core';
import MarkdownIt from 'markdown-it';
import taskLists from 'markdown-it-task-lists';
import DOMPurify from 'isomorphic-dompurify';

var InfoDrawer_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "InfoDrawer",
  __ssrInlineRender: true,
  props: /* @__PURE__ */ mergeModels({
    stats: {},
    profile: {},
    dates: {},
    dateCounts: { default: void 0 },
    available: {
      type: Boolean,
      default: true
    },
    selectedDate: {},
    showInfo: { type: Boolean },
    label: { default: "" }
  }, {
    "open": {
      type: Boolean,
      default: false
    },
    "openModifiers": {}
  }),
  emits: /* @__PURE__ */ mergeModels(["selectDate"], ["update:open"]),
  setup(__props) {
    const open = useModel(__props, "open");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonContextDrawer = ContextDrawer_default;
      const _component_SidebarMomentAuthorCard = MomentAuthorCard_default;
      const _component_SidebarMomentCalendarCard = MomentCalendarCard_default;
      _push(ssrRenderComponent(_component_CommonContextDrawer, mergeProps({
        open: open.value,
        "onUpdate:open": ($event) => open.value = $event,
        class: "page-context-entry",
        label: __props.label || _ctx.$t("flash-moment.infoDrawer.label"),
        icon: "lucide:list-filter"
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="moment-info-drawer" data-v-a792cacd${_scopeId}>`);
            if (__props.showInfo) _push2(ssrRenderComponent(_component_SidebarMomentAuthorCard, {
              stats: __props.stats,
              profile: __props.profile
            }, null, _parent2, _scopeId));
            else _push2(`<!---->`);
            if (__props.showInfo) _push2(ssrRenderComponent(_component_SidebarMomentCalendarCard, {
              "moment-dates": __props.dates,
              "date-counts": __props.dateCounts,
              available: __props.available,
              "selected-date": __props.selectedDate,
              onSelectDate: ($event) => _ctx.$emit("selectDate", $event)
            }, null, _parent2, _scopeId));
            else _push2(`<!---->`);
            ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
            _push2(`</div>`);
          } else return [createVNode("div", { class: "moment-info-drawer" }, [
            __props.showInfo ? (openBlock(), createBlock(_component_SidebarMomentAuthorCard, {
              key: 0,
              stats: __props.stats,
              profile: __props.profile
            }, null, 8, ["stats", "profile"])) : createCommentVNode("", true),
            __props.showInfo ? (openBlock(), createBlock(_component_SidebarMomentCalendarCard, {
              key: 1,
              "moment-dates": __props.dates,
              "date-counts": __props.dateCounts,
              available: __props.available,
              "selected-date": __props.selectedDate,
              onSelectDate: ($event) => _ctx.$emit("selectDate", $event)
            }, null, 8, [
              "moment-dates",
              "date-counts",
              "available",
              "selected-date",
              "onSelectDate"
            ])) : createCommentVNode("", true),
            renderSlot(_ctx.$slots, "default", {}, void 0, true)
          ])];
        }),
        _: 3
      }, _parent));
    };
  }
});
var _sfc_setup$12 = InfoDrawer_vue_vue_type_script_setup_true_lang_default.setup;
InfoDrawer_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/moment/InfoDrawer.vue");
  return _sfc_setup$12 ? _sfc_setup$12(props, ctx) : void 0;
};
var InfoDrawer_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(InfoDrawer_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-a792cacd"]]), { __name: "MomentInfoDrawer" });
var MomentTopicCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MomentTopicCard",
  __ssrInlineRender: true,
  props: {
    topics: {},
    activeTopic: {}
  },
  emits: ["select"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const sortedTopics = computed(() => [...props.topics].sort((a, b) => b.count - a.count));
    const maxCount = computed(() => Math.max(...props.topics.map((t) => t.count), 1));
    function barWidth(count) {
      return `${count / maxCount.value * 100}%`;
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "card moment-topic-card" }, _attrs))} data-v-00381ec8><div class="moment-topic-card__header" data-v-00381ec8><h2 class="moment-topic-card__title" data-v-00381ec8>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:hash",
        size: "16"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("layout.sidebar.topics.title"))}</h2><button type="button" class="${ssrRenderClass([{ "is-active": !__props.activeTopic }, "moment-topic-card__view-all"])}"${ssrRenderAttr("aria-pressed", !__props.activeTopic)} data-v-00381ec8>${ssrInterpolate(_ctx.$t("layout.sidebar.topics.all"))}</button></div><ul class="moment-topic-card__list" data-v-00381ec8><!--[-->`);
      ssrRenderList$1(unref(sortedTopics), (topic, index) => {
        _push(`<li data-v-00381ec8><button type="button" class="${ssrRenderClass([{ "is-active": __props.activeTopic === topic.name }, "moment-topic-card__item"])}"${ssrRenderAttr("aria-pressed", __props.activeTopic === topic.name)} data-v-00381ec8><span class="moment-topic-card__bar" style="${ssrRenderStyle({
          width: barWidth(topic.count),
          background: topic.color + "08"
        })}" data-v-00381ec8></span><div class="moment-topic-card__item-left" data-v-00381ec8><span class="moment-topic-card__tag-icon" style="${ssrRenderStyle({
          background: topic.color + "18",
          color: topic.color
        })}" data-v-00381ec8>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: topic.icon,
          size: "14"
        }, null, _parent));
        _push(`</span><div class="moment-topic-card__item-info" data-v-00381ec8><span class="moment-topic-card__tag-name" data-v-00381ec8>#${ssrInterpolate(topic.name)}</span><span class="moment-topic-card__tag-desc" data-v-00381ec8>${ssrInterpolate(topic.description)}</span></div></div><div class="moment-topic-card__item-right" data-v-00381ec8>`);
        if (index === 0) _push(`<span class="moment-topic-card__hot" data-v-00381ec8>HOT</span>`);
        else _push(`<!---->`);
        _push(`<span class="moment-topic-card__count" data-v-00381ec8>${ssrInterpolate(topic.count)}</span></div></button></li>`);
      });
      _push(`<!--]--></ul></section>`);
    };
  }
});
var _sfc_setup$11 = MomentTopicCard_vue_vue_type_script_setup_true_lang_default.setup;
MomentTopicCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sidebar/MomentTopicCard.vue");
  return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
var MomentTopicCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MomentTopicCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-00381ec8"]]), { __name: "SidebarMomentTopicCard" });
var MomentUserPopover_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MomentUserPopover",
  __ssrInlineRender: true,
  props: {
    profile: {},
    isOwner: { type: Boolean },
    placement: {}
  },
  setup(__props) {
    const show = ref(false);
    const triggerRef = ref(null);
    const floatingStyle = ref({});
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonContentImage = ContentImage_default;
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "triggerRef",
        ref: triggerRef,
        class: "moment-user-popover"
      }, _attrs))} data-v-1d8ad77d>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      ssrRenderTeleport(_push, (_push2) => {
        if (unref(show) && __props.profile) {
          _push2(`<div class="moment-user-popover__card" style="${ssrRenderStyle(unref(floatingStyle))}" data-v-1d8ad77d><div class="moment-user-popover__header" data-v-1d8ad77d><div class="moment-user-popover__avatar" data-v-1d8ad77d>`);
          _push2(ssrRenderComponent(_component_CommonContentImage, {
            src: unref(displayAvatar)(__props.profile.avatar, __props.profile.name, __props.isOwner),
            alt: __props.profile.name,
            width: "40",
            height: "40",
            class: "moment-user-popover__avatar-img"
          }, null, _parent));
          _push2(`</div><div class="moment-user-popover__info" data-v-1d8ad77d><span class="${ssrRenderClass([{ "is-owner": __props.isOwner }, "moment-user-popover__name"])}" data-v-1d8ad77d>${ssrInterpolate(__props.profile.name)}</span>`);
          if (__props.isOwner) _push2(`<span class="moment-user-popover__badge" data-v-1d8ad77d>${ssrInterpolate(_ctx.$t("flash-moment.userPopover.owner"))}</span>`);
          else _push2(`<!---->`);
          _push2(`</div></div>`);
          if (__props.profile.bio) _push2(`<p class="moment-user-popover__bio" data-v-1d8ad77d>${ssrInterpolate(__props.profile.bio)}</p>`);
          else _push2(`<!---->`);
          if (__props.profile.link) {
            _push2(`<a${ssrRenderAttr("href", __props.profile.link)} target="_blank" rel="noopener noreferrer" class="moment-user-popover__link" data-v-1d8ad77d>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:external-link",
              size: "12"
            }, null, _parent));
            _push2(` ${ssrInterpolate(_ctx.$t("flash-moment.userPopover.homepage"))}</a>`);
          } else _push2(`<!---->`);
          _push2(`</div>`);
        } else _push2(`<!---->`);
      }, "body", false, _parent);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$10 = MomentUserPopover_vue_vue_type_script_setup_true_lang_default.setup;
MomentUserPopover_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/moment/MomentUserPopover.vue");
  return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
var MomentUserPopover_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MomentUserPopover_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1d8ad77d"]]), { __name: "MomentUserPopover" });
var MomentLightBox_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MomentLightBox",
  __ssrInlineRender: true,
  props: {
    images: {},
    alts: {},
    currentIndex: {},
    visible: { type: Boolean }
  },
  emits: ["close", "change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    ref(null);
    const dialogRef = ref(null);
    useModalFocus(() => props.visible, dialogRef);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonImageFrame = ImageFrame_default;
      ssrRenderTeleport(_push, (_push2) => {
        if (__props.visible && __props.images.length > 0) {
          _push2(`<div class="moment-lightbox" role="dialog" tabindex="-1" aria-modal="true"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.lightbox.dialog"))} data-v-14739a26><button type="button" class="moment-lightbox__close"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.lightbox.close"))} data-v-14739a26>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            size: "24"
          }, null, _parent));
          _push2(`</button>`);
          if (__props.currentIndex > 0) {
            _push2(`<button type="button" class="moment-lightbox__nav moment-lightbox__nav--prev"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.lightbox.prev"))} data-v-14739a26>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:chevron-left",
              size: "28"
            }, null, _parent));
            _push2(`</button>`);
          } else _push2(`<!---->`);
          _push2(`<div class="moment-lightbox__content" data-v-14739a26>`);
          _push2(ssrRenderComponent(_component_CommonImageFrame, {
            src: __props.images[__props.currentIndex],
            alt: __props.alts?.[__props.currentIndex] || _ctx.$t("flash-moment.momentCard.imageAlt", { index: __props.currentIndex + 1 }),
            class: "moment-lightbox__img",
            fit: "contain",
            loading: "eager",
            "max-height": "78vh"
          }, null, _parent));
          if (__props.images.length > 1) _push2(`<div class="moment-lightbox__counter" data-v-14739a26>${ssrInterpolate(__props.currentIndex + 1)} / ${ssrInterpolate(__props.images.length)}</div>`);
          else _push2(`<!---->`);
          _push2(`</div>`);
          if (__props.currentIndex < __props.images.length - 1) {
            _push2(`<button type="button" class="moment-lightbox__nav moment-lightbox__nav--next"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.lightbox.next"))} data-v-14739a26>`);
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
var _sfc_setup$9 = MomentLightBox_vue_vue_type_script_setup_true_lang_default.setup;
MomentLightBox_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/moment/MomentLightBox.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var MomentLightBox_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MomentLightBox_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-14739a26"]]), { __name: "MomentLightBox" });
var MomentCardImages_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MomentCardImages",
  __ssrInlineRender: true,
  props: {
    images: { default: () => [] },
    imageAlts: { default: () => [] }
  },
  setup(__props) {
    const props = __props;
    const gridClass = computed(() => {
      const size = props.images?.length || 0;
      return size === 1 ? "grid-1" : size === 2 || size === 4 ? "grid-2" : "grid-3";
    });
    const imageFailures = ref({});
    function updateImageFailure(key, state) {
      if (state !== "loading") imageFailures.value[key] = state === "error";
    }
    const imageSizes = computed(() => ({
      "grid-1": "240px",
      "grid-2": "(max-width: 480px) 34vw, 200px",
      "grid-3": "(max-width: 480px) 22vw, 135px"
    })[gridClass.value]);
    const { mounted: lightBoxMounted, visible: lightBoxVisible, index: lightBoxIndex, close: closeLightBox } = useLazyLightBox();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonImageFrame = ImageFrame_default;
      const _component_MomentLightBox = MomentLightBox_default;
      _push(`<!--[-->`);
      if (__props.images && __props.images.length > 0) {
        _push(`<div class="${ssrRenderClass([unref(gridClass), "moment-card__images"])}" data-v-cc756406><!--[-->`);
        ssrRenderList$1(__props.images, (img, idx) => {
          _push(`<div class="moment-card__image-wrap" data-v-cc756406>`);
          _push(ssrRenderComponent(_component_CommonImageFrame, {
            alt: __props.imageAlts?.[idx] || _ctx.$t("flash-moment.momentCard.imageAlt", { index: idx + 1 }),
            class: "moment-card__image",
            loading: "lazy",
            sizes: unref(imageSizes),
            src: img,
            onState: ($event) => updateImageFailure(img + idx, $event)
          }, null, _parent));
          if (img && !unref(imageFailures)[img + idx]) _push(`<button type="button" class="moment-card__image-preview"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.momentCard.viewImage", { index: idx + 1 }))} data-v-cc756406></button>`);
          else _push(`<!---->`);
          _push(`</div>`);
        });
        _push(`<!--]--></div>`);
      } else _push(`<!---->`);
      if (unref(lightBoxMounted)) _push(ssrRenderComponent(_component_MomentLightBox, {
        images: __props.images ?? [],
        alts: __props.images?.map((_, idx) => __props.imageAlts?.[idx] ?? ""),
        "current-index": unref(lightBoxIndex),
        visible: unref(lightBoxVisible),
        onClose: unref(closeLightBox),
        onChange: ($event) => lightBoxIndex.value = $event
      }, null, _parent));
      else _push(`<!---->`);
      _push(`<!--]-->`);
    };
  }
});
var _sfc_setup$8 = MomentCardImages_vue_vue_type_script_setup_true_lang_default.setup;
MomentCardImages_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/moment/MomentCardImages.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var MomentCardImages_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MomentCardImages_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-cc756406"]]), { __name: "MomentCardImages" });
var MomentArticleCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MomentArticleCard",
  __ssrInlineRender: true,
  props: { article: {} },
  setup(__props) {
    const coverFailures = ref({});
    function updateCoverFailure(source, state) {
      if (source && state !== "loading") coverFailures.value[source] = state === "error";
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonImageFrame = ImageFrame_default;
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "moment-article-card" }, _attrs))} data-v-6b763d8a>`);
      if (__props.article.cover) {
        _push(`<div class="moment-article-card__cover" data-v-6b763d8a>`);
        _push(ssrRenderComponent(_component_CommonImageFrame, {
          key: __props.article.cover,
          src: __props.article.cover,
          alt: __props.article.title,
          loading: "lazy",
          sizes: "80px",
          compact: "",
          onState: ($event) => updateCoverFailure(__props.article.cover, $event)
        }, null, _parent));
        if (!unref(coverFailures)[__props.article.cover]) _push(ssrRenderComponent(_component_NuxtLink, {
          to: __props.article.url,
          "aria-label": _ctx.$t("flash-moment.articleCard.read", { title: __props.article.title }),
          class: "moment-article-card__cover-link"
        }, null, _parent));
        else _push(`<!---->`);
        _push(`</div>`);
      } else _push(`<!---->`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: __props.article.url,
        class: "moment-article-card__body"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="moment-article-card__title" data-v-6b763d8a${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:file-text",
              size: "14",
              class: "moment-article-card__icon"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(__props.article.title)}</div><p class="moment-article-card__summary" data-v-6b763d8a${_scopeId}>${ssrInterpolate(__props.article.summary)}</p>`);
          } else return [createVNode("div", { class: "moment-article-card__title" }, [createVNode(_component_Icon, {
            name: "lucide:file-text",
            size: "14",
            class: "moment-article-card__icon"
          }), createTextVNode(" " + toDisplayString(__props.article.title), 1)]), createVNode("p", { class: "moment-article-card__summary" }, toDisplayString(__props.article.summary), 1)];
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
var _sfc_setup$7 = MomentArticleCard_vue_vue_type_script_setup_true_lang_default.setup;
MomentArticleCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/moment/MomentArticleCard.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var MomentArticleCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MomentArticleCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-6b763d8a"]]), { __name: "MomentArticleCard" });
var MomentLinkCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MomentLinkCard",
  __ssrInlineRender: true,
  props: { link: {} },
  setup(__props) {
    const props = __props;
    const faviconError = ref(false);
    const coverFailures = ref({});
    function updateCoverFailure(source, state) {
      if (source && state !== "loading") coverFailures.value[source] = state === "error";
    }
    const siteLabel = computed(() => {
      if (props.link.siteName) return props.link.siteName;
      try {
        return new URL(props.link.url).host.replace(/^www\./, "");
      } catch {
        return props.link.url;
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonImageFrame = ImageFrame_default;
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: ["moment-link-card", { "has-image": !!__props.link.image }] }, _attrs))} data-v-38aaa6f0>`);
      if (__props.link.image) {
        _push(`<div class="moment-link-card__cover" data-v-38aaa6f0>`);
        _push(ssrRenderComponent(_component_CommonImageFrame, {
          key: __props.link.image,
          src: __props.link.image,
          alt: __props.link.title,
          loading: "lazy",
          sizes: "80px",
          compact: "",
          onState: ($event) => updateCoverFailure(__props.link.image, $event)
        }, null, _parent));
        if (!unref(coverFailures)[__props.link.image]) _push(`<a${ssrRenderAttr("href", __props.link.url)} target="_blank" rel="noopener noreferrer"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.linkCard.open", { title: __props.link.title }))} class="moment-link-card__cover-link" data-v-38aaa6f0></a>`);
        else _push(`<!---->`);
        _push(`</div>`);
      } else _push(`<!---->`);
      _push(`<a${ssrRenderAttr("href", __props.link.url)} target="_blank" rel="noopener noreferrer" class="moment-link-card__body" data-v-38aaa6f0><div class="moment-link-card__head" data-v-38aaa6f0>`);
      if (__props.link.favicon && !unref(faviconError)) _push(`<img${ssrRenderAttr("src", __props.link.favicon)} alt="" class="moment-link-card__favicon" data-v-38aaa6f0>`);
      else _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:link",
        size: "12",
        class: "moment-link-card__favicon-fallback"
      }, null, _parent));
      _push(`<span class="moment-link-card__site" data-v-38aaa6f0>${ssrInterpolate(unref(siteLabel))}</span>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:external-link",
        size: "12",
        class: "moment-link-card__external"
      }, null, _parent));
      _push(`</div><div class="moment-link-card__title" data-v-38aaa6f0>${ssrInterpolate(__props.link.title)}</div>`);
      if (__props.link.description) _push(`<p class="moment-link-card__desc" data-v-38aaa6f0>${ssrInterpolate(__props.link.description)}</p>`);
      else _push(`<!---->`);
      _push(`</a></div>`);
    };
  }
});
var _sfc_setup$6 = MomentLinkCard_vue_vue_type_script_setup_true_lang_default.setup;
MomentLinkCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/moment/MomentLinkCard.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var MomentLinkCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MomentLinkCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-38aaa6f0"]]), { __name: "MomentLinkCard" });
var MomentCardFooter_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MomentCardFooter",
  __ssrInlineRender: true,
  props: {
    momentId: {},
    formattedDate: {},
    location: {},
    device: {},
    detailQuery: {},
    likes: {},
    isLiked: { type: Boolean },
    commentCount: {},
    showComments: { type: Boolean },
    likePending: { type: Boolean },
    syncing: { type: Boolean }
  },
  emits: ["toggle-comments", "like"],
  setup(__props, { emit: __emit }) {
    const staticSite = useStaticSite();
    const hydrated = ref(false);
    const justLiked = ref(false);
    const { reducedMotion } = useMotionPreference();
    function finishLike() {
      justLiked.value = false;
    }
    watch(reducedMotion, (value) => {
      if (value) finishLike();
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "moment-card__footer" }, _attrs))} data-v-047cd639><div class="moment-card__meta" data-v-047cd639>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: {
          path: `/moments/${__props.momentId}`,
          query: __props.detailQuery
        },
        class: "moment-card__time",
        "aria-label": _ctx.$t("flash-moment.momentCard.viewDetail", { date: __props.formattedDate })
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(__props.formattedDate)}`);
          else return [createTextVNode(toDisplayString(__props.formattedDate), 1)];
        }),
        _: 1
      }, _parent));
      if (__props.location) {
        _push(`<span class="moment-card__location" data-v-047cd639>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:map-pin",
          size: "12"
        }, null, _parent));
        _push(` ${ssrInterpolate(__props.location)}</span>`);
      } else _push(`<!---->`);
      if (__props.device) {
        _push(`<span class="moment-card__device" data-v-047cd639>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:smartphone",
          size: "12"
        }, null, _parent));
        _push(` ${ssrInterpolate(__props.device)}</span>`);
      } else _push(`<!---->`);
      _push(`</div>`);
      if (!unref(staticSite)) {
        _push(`<div class="moment-card__actions" data-v-047cd639><button type="button" class="${ssrRenderClass([{ "is-active": __props.showComments }, "moment-action-btn"])}"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.momentCard.viewComments"))}${ssrRenderAttr("aria-expanded", __props.showComments)} data-v-047cd639>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:message-square",
          size: "15"
        }, null, _parent));
        if (__props.commentCount > 0) _push(`<span class="moment-action-count" data-v-047cd639>${ssrInterpolate(__props.commentCount)}</span>`);
        else _push(`<!---->`);
        _push(`</button><button type="button" class="${ssrRenderClass([{ "is-liked": __props.isLiked }, "moment-action-btn"])}"${ssrRenderAttr("aria-label", __props.isLiked ? _ctx.$t("flash-moment.momentCard.unlike") : _ctx.$t("flash-moment.momentCard.like"))}${ssrRenderAttr("aria-pressed", __props.isLiked)}${ssrIncludeBooleanAttr(__props.likePending || __props.syncing || !unref(hydrated)) ? " disabled" : ""} data-v-047cd639><span class="${ssrRenderClass([{ "like-icon-wrap--burst": unref(justLiked) }, "like-icon-wrap"])}" data-v-047cd639>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:heart",
          size: "15",
          class: { "fill-current": __props.isLiked }
        }, null, _parent));
        _push(`</span><span class="moment-action-count-wrap" data-v-047cd639>`);
        if (__props.likes > 0) _push(`<span class="moment-action-count" data-v-047cd639>${ssrInterpolate(__props.likes)}</span>`);
        else _push(`<!---->`);
        _push(`</span></button></div>`);
      } else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$5 = MomentCardFooter_vue_vue_type_script_setup_true_lang_default.setup;
MomentCardFooter_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/moment/MomentCardFooter.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var MomentCardFooter_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MomentCardFooter_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-047cd639"]]), { __name: "MomentCardFooter" });
var MomentReactions_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MomentReactions",
  __ssrInlineRender: true,
  props: {
    reactions: {},
    pending: { type: Boolean }
  },
  emits: ["react"],
  setup(__props, { emit: __emit }) {
    const options = [
      "\u2764\uFE0F",
      "\u{1F389}",
      "\u{1F525}",
      "\u{1F604}",
      "\u{1F64F}",
      "\u{1F4A1}"
    ];
    const props = __props;
    const { t } = useI18n();
    const open = ref(false);
    const label = (emoji) => t(reactionMeta(emoji).labelKey);
    const isReacted = (emoji) => props.reactions.some((item) => item.emoji === emoji && item.reacted);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "moment-reactions",
        role: "group",
        "aria-label": _ctx.$t("flash-moment.reactions.group")
      }, _attrs))} data-v-412de8c0><!--[-->`);
      ssrRenderList$1(__props.reactions, (item) => {
        _push(`<button type="button" class="${ssrRenderClass([{ "is-active": item.reacted }, "moment-reactions__chip"])}"${ssrRenderAttr("aria-pressed", item.reacted)}${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.reactions.chip", {
          name: label(item.emoji),
          count: item.count
        }))}${ssrRenderAttr("aria-disabled", __props.pending)} data-v-412de8c0>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: unref(reactionMeta)(item.emoji).icon,
          size: "13"
        }, null, _parent));
        _push(`<span data-v-412de8c0>${ssrInterpolate(item.count)}</span></button>`);
      });
      _push(`<!--]--><button type="button" class="moment-reactions__add"${ssrRenderAttr("aria-expanded", unref(open))}${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.reactions.add"))} data-v-412de8c0>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:smile-plus",
        size: "14"
      }, null, _parent));
      _push(`</button>`);
      if (unref(open)) {
        _push(`<div class="moment-reactions__menu" data-v-412de8c0><!--[-->`);
        ssrRenderList$1(options, (emoji) => {
          _push(`<button type="button" class="moment-reactions__option"${ssrRenderAttr("aria-pressed", isReacted(emoji))}${ssrRenderAttr("aria-label", label(emoji))}${ssrRenderAttr("title", label(emoji))} data-v-412de8c0>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: unref(reactionMeta)(emoji).icon,
            size: "15"
          }, null, _parent));
          _push(`</button>`);
        });
        _push(`<!--]--></div>`);
      } else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$4 = MomentReactions_vue_vue_type_script_setup_true_lang_default.setup;
MomentReactions_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/moment/MomentReactions.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var MomentReactions_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MomentReactions_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-412de8c0"]]), { __name: "MomentReactions" });
var MomentCommentReplyBar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MomentCommentReplyBar",
  __ssrInlineRender: true,
  props: { author: {} },
  emits: ["cancel"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "moment-reply-bar",
        role: "status"
      }, _attrs))} data-v-d1529517><span data-v-d1529517>${ssrInterpolate(_ctx.$t("flash-moment.momentComments.replyingTo", { author: __props.author }))}</span><button type="button" class="moment-reply-bar__cancel"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.momentComments.cancelReply"))} data-v-d1529517>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:x",
        size: "12"
      }, null, _parent));
      _push(`</button></div>`);
    };
  }
});
var _sfc_setup$3 = MomentCommentReplyBar_vue_vue_type_script_setup_true_lang_default.setup;
MomentCommentReplyBar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/moment/MomentCommentReplyBar.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var MomentCommentReplyBar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MomentCommentReplyBar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-d1529517"]]), { __name: "MomentCommentReplyBar" });
function useMomentCommentReply(options) {
  const replyTarget = ref(null);
  function startReply(comment) {
    replyTarget.value = {
      id: comment.id,
      author: comment.author
    };
    options.input.value?.focus();
  }
  function cancelReply() {
    replyTarget.value = null;
    options.input.value?.focus();
  }
  function submit() {
    options.emit(replyTarget.value ? { replyToId: replyTarget.value.id } : {});
  }
  watch(options.submitting, (submitting, was) => {
    if (was && !submitting && options.succeeded()) replyTarget.value = null;
  });
  return {
    replyTarget,
    startReply,
    cancelReply,
    submit
  };
}
var md = new MarkdownIt({
  html: false,
  linkify: true,
  breaks: true,
  typographer: true
}).use(taskLists, {
  enabled: false,
  label: false
}).use(markdownTaskLabels).use(markdownLinks);
md.linkify.set({ fuzzyLink: true });
md.core.ruler.push("moment-mentions", (state) => {
  if (!state.env.mentions) return;
  for (const block of state.tokens) {
    if (!block.children) continue;
    let linkDepth = 0;
    const children = [];
    for (const token of block.children) {
      if (token.type === "link_open") linkDepth++;
      if (token.type === "link_close") linkDepth--;
      if (token.type === "text" && linkDepth === 0 && /@[^\s<@]+/.test(token.content)) {
        const mention = new state.Token("html_inline", "", 0);
        mention.content = md.utils.escapeHtml(token.content).replace(/@([^\s<@]+)/g, '<span class="mention">@$1</span>');
        children.push(mention);
      } else children.push(token);
    }
    block.children = children;
  }
});
function renderMomentMarkdown(text, options = {}) {
  if (!text) return "";
  const environment = {
    markdownLinks: options,
    mentions: Boolean(options.inline && options.mentions)
  };
  const html = options.inline ? md.renderInline(text, environment) : md.render(text, environment);
  return DOMPurify.sanitize(html, { ADD_ATTR: [
    "target",
    "rel",
    "type",
    "checked",
    "disabled",
    "aria-label"
  ] });
}
var MomentCommentSection_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MomentCommentSection",
  __ssrInlineRender: true,
  props: {
    comments: {},
    draft: {},
    submitting: { type: Boolean },
    submitError: {},
    notice: {},
    loading: { type: Boolean },
    loadError: {},
    hasMore: { type: Boolean }
  },
  emits: [
    "update:draft",
    "submit",
    "load-more"
  ],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const visitorForm = useVisitorSubmissionForm({
      submitting: () => !!props.submitting,
      error: () => props.submitError
    });
    const { website } = visitorForm;
    const feedbackRef = ref(null);
    const moreButtonRef = ref(null);
    const inputRef = ref(null);
    watch([() => props.loadError, () => props.hasMore], async () => {
      const previous = feedbackRef.value?.$el.querySelector("button") ?? moreButtonRef.value;
      if (!previous || (void 0).activeElement !== previous) return;
      await nextTick();
      if (previous.isConnected || (void 0).activeElement !== previous && (void 0).activeElement !== (void 0).body) return;
      (feedbackRef.value?.$el.querySelector("button") ?? moreButtonRef.value ?? inputRef.value)?.focus({ preventScroll: true });
    }, { flush: "pre" });
    const siteUrl = useSiteUrl();
    const { t } = useI18n();
    const renderedComments = computed(() => props.comments.map((comment) => ({
      ...comment,
      html: renderMomentMarkdown(comment.content, {
        inline: true,
        mentions: true,
        ugc: true,
        siteUrl,
        t
      })
    })));
    const commentRoots = shallowReactive(/* @__PURE__ */ new Map());
    const { replyTarget, cancelReply} = useMomentCommentReply({
      input: inputRef,
      submitting: () => !!props.submitting,
      succeeded: () => !props.draft.trim() && !props.submitError,
      emit: (fields) => emit("submit", {
        ...visitorForm.fields(),
        ...fields
      })
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_MomentUserPopover = MomentUserPopover_default;
      const _component_CommonContentImage = ContentImage_default;
      const _component_CommonMarkdownImages = MarkdownImages_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_CommonSubmissionTrap = SubmissionTrap_default;
      const _component_MomentCommentReplyBar = MomentCommentReplyBar_default;
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "moment-comments" }, _attrs))} data-v-a74a957c>`);
      if (__props.comments.length) {
        _push(`<div class="moment-comments__list" data-v-a74a957c><!--[-->`);
        ssrRenderList$1(unref(renderedComments), (c) => {
          _push(`<div class="moment-comments__item" data-v-a74a957c>`);
          _push(ssrRenderComponent(_component_MomentUserPopover, {
            profile: c.profile,
            "is-owner": c.isOwner
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="moment-comments__avatar" data-v-a74a957c${_scopeId}>`);
                _push2(ssrRenderComponent(_component_CommonContentImage, {
                  src: unref(displayAvatar)(c.avatar, c.author, c.isOwner),
                  alt: c.author,
                  width: "24",
                  height: "24",
                  class: "moment-comments__avatar-img"
                }, null, _parent2, _scopeId));
                _push2(`</div>`);
              } else return [createVNode("div", { class: "moment-comments__avatar" }, [createVNode(_component_CommonContentImage, {
                src: unref(displayAvatar)(c.avatar, c.author, c.isOwner),
                alt: c.author,
                width: "24",
                height: "24",
                class: "moment-comments__avatar-img"
              }, null, 8, ["src", "alt"])])];
            }),
            _: 2
          }, _parent));
          _push(`<div class="moment-comments__body" data-v-a74a957c><span class="${ssrRenderClass([{ "is-owner": c.isOwner }, "moment-comments__author"])}" data-v-a74a957c>${ssrInterpolate(c.author)}</span>`);
          if (c.replyTo) {
            _push(`<!--[--><span class="moment-comments__reply-word" data-v-a74a957c>${ssrInterpolate(_ctx.$t("flash-moment.momentComments.replyWord"))}</span>`);
            if (c.replyTo.author) _push(`<span class="moment-comments__author" data-v-a74a957c>${ssrInterpolate(c.replyTo.author)}</span>`);
            else _push(`<span class="moment-comments__reply-word" data-v-a74a957c>${ssrInterpolate(_ctx.$t("flash-moment.momentComments.replyUnavailable"))}</span>`);
            _push(`<!--]-->`);
          } else _push(`<!---->`);
          _push(`<span class="moment-comments__sep" aria-hidden="true" data-v-a74a957c>${ssrInterpolate(_ctx.$t("flash-moment.momentComments.separator"))}</span><span class="moment-comments__text markdown-body-inline" data-v-a74a957c>${c.html ?? ""}</span>`);
          _push(ssrRenderComponent(_component_CommonMarkdownImages, {
            root: unref(commentRoots).get(c.id) ?? null,
            html: c.html
          }, null, _parent));
          if (c.moderationStatus === "pending") _push(`<small data-v-a74a957c>${ssrInterpolate(_ctx.$t("flash-moment.momentComments.pendingSelf"))}</small>`);
          else if (c.moderationStatus !== "hidden") _push(`<button type="button" class="moment-comments__reply"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.momentComments.replyTo", { author: c.author }))} data-v-a74a957c>${ssrInterpolate(_ctx.$t("flash-moment.momentComments.reply"))}</button>`);
          else _push(`<!---->`);
          _push(`</div></div>`);
        });
        _push(`<!--]--></div>`);
      } else _push(`<!---->`);
      if (__props.loadError) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        ref_key: "feedbackRef",
        ref: feedbackRef,
        compact: "",
        pending: __props.loading,
        title: __props.loadError,
        onRetry: ($event) => _ctx.$emit("load-more")
      }, null, _parent));
      else if (__props.hasMore) _push(`<button${ssrRenderAttr("aria-busy", __props.loading)} type="button" class="moment-comments__expand"${ssrRenderAttr("aria-disabled", __props.loading)} data-v-a74a957c>${ssrInterpolate(__props.loading ? _ctx.$t("flash-moment.momentComments.loading") : _ctx.$t("flash-moment.momentComments.more"))}</button>`);
      else _push(`<!---->`);
      if (__props.submitError) _push(`<p role="alert" class="moment-comments__notice" data-v-a74a957c>${ssrInterpolate(__props.submitError)}</p>`);
      else _push(`<!---->`);
      _push(`<div aria-live="polite" data-v-a74a957c>`);
      if (__props.notice) _push(`<p role="status" class="moment-comments__notice" data-v-a74a957c>${ssrInterpolate(__props.notice)}</p>`);
      else _push(`<!---->`);
      _push(`</div>`);
      _push(ssrRenderComponent(_component_CommonSubmissionTrap, {
        modelValue: unref(website),
        "onUpdate:modelValue": ($event) => isRef(website) ? website.value = $event : null
      }, null, _parent));
      if (unref(replyTarget)) _push(ssrRenderComponent(_component_MomentCommentReplyBar, {
        author: unref(replyTarget).author,
        onCancel: unref(cancelReply)
      }, null, _parent));
      else _push(`<!---->`);
      _push(`<div class="moment-comments__input-wrap"${ssrRenderAttr("aria-busy", __props.submitting)} data-v-a74a957c><input${ssrRenderAttr("value", __props.draft)} type="text"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.momentComments.input"))} class="moment-comments__input"${ssrRenderAttr("placeholder", unref(replyTarget) ? _ctx.$t("flash-moment.momentComments.replyPlaceholder", { author: unref(replyTarget).author }) : _ctx.$t("flash-moment.momentComments.placeholder"))} maxlength="1000" data-v-a74a957c><button type="button" class="moment-comments__send"${ssrRenderAttr("aria-busy", __props.submitting)}${ssrIncludeBooleanAttr(!__props.draft.trim() || __props.submitting) ? " disabled" : ""}${ssrRenderAttr("aria-label", __props.submitting ? _ctx.$t("flash-moment.momentComments.sending") : _ctx.$t("flash-moment.momentComments.send"))} data-v-a74a957c>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: __props.submitting ? "lucide:loader-circle" : "lucide:send",
        size: "14"
      }, null, _parent));
      _push(`</button></div></div>`);
    };
  }
});
var _sfc_setup$2 = MomentCommentSection_vue_vue_type_script_setup_true_lang_default.setup;
MomentCommentSection_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/moment/MomentCommentSection.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var MomentCommentSection_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MomentCommentSection_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-a74a957c"]]), { __name: "MomentCommentSection" });
var MomentCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MomentCard",
  __ssrInlineRender: true,
  props: {
    moment: {},
    ownerProfile: {},
    state: {},
    syncing: { type: Boolean },
    detailQuery: {}
  },
  emits: [
    "like",
    "draft",
    "comment",
    "comments",
    "react"
  ],
  setup(__props, { emit: __emit }) {
    const staticSite = useStaticSite();
    const props = __props;
    const emit = __emit;
    const timeZone = useSiteTimeZone();
    const formattedDate = computed(() => siteDayKey(props.moment.date, timeZone.value));
    const siteUrl = useSiteUrl();
    const { t } = useI18n();
    const renderedContent = computed(() => renderMomentMarkdown(props.moment.content, {
      siteUrl,
      t
    }));
    const contentRef = ref(null);
    const isLiked = computed(() => props.moment.isLiked);
    const likes = computed(() => props.moment.likes);
    const commentCount = computed(() => props.moment.commentCount ?? props.moment.comments?.length ?? 0);
    const showComments = ref((props.moment.comments?.length ?? 0) > 0);
    function toggleComments() {
      showComments.value = !showComments.value;
      if (showComments.value && !props.state?.initialized) emit("comments", props.moment.id);
    }
    function handleLike(complete) {
      emit("like", {
        id: props.moment.id,
        liked: !props.moment.isLiked,
        complete
      });
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_MomentUserPopover = MomentUserPopover_default;
      const _component_CommonContentImage = ContentImage_default;
      const _component_Icon = components_default;
      const _component_CommonMarkdownImages = MarkdownImages_default;
      const _component_NuxtLink = NuxtLink;
      const _component_MomentCardImages = MomentCardImages_default;
      const _component_MomentArticleCard = MomentArticleCard_default;
      const _component_MomentLinkCard = MomentLinkCard_default;
      const _component_MomentCardFooter = MomentCardFooter_default;
      const _component_MomentReactions = MomentReactions_default;
      const _component_MomentCommentSection = MomentCommentSection_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: ["moment-card", { "is-pinned": __props.moment.isPinned }] }, _attrs))} data-v-5e03bba0>`);
      _push(ssrRenderComponent(_component_MomentUserPopover, {
        profile: __props.ownerProfile,
        "is-owner": "",
        placement: "top"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="moment-card__avatar" data-v-5e03bba0${_scopeId}>`);
            _push2(ssrRenderComponent(_component_CommonContentImage, {
              src: __props.ownerProfile.avatar || "/avatar.svg",
              alt: __props.ownerProfile.name,
              width: "44",
              height: "44",
              class: "moment-card__avatar-img",
              format: "webp"
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else return [createVNode("div", { class: "moment-card__avatar" }, [createVNode(_component_CommonContentImage, {
            src: __props.ownerProfile.avatar || "/avatar.svg",
            alt: __props.ownerProfile.name,
            width: "44",
            height: "44",
            class: "moment-card__avatar-img",
            format: "webp"
          }, null, 8, ["src", "alt"])])];
        }),
        _: 1
      }, _parent));
      _push(`<div class="moment-card__body" data-v-5e03bba0><div class="moment-card__header" data-v-5e03bba0><span class="moment-card__author" data-v-5e03bba0>${ssrInterpolate(__props.ownerProfile.name)}</span>`);
      if (__props.moment.mood) _push(`<span class="moment-card__mood" data-v-5e03bba0>${ssrInterpolate(__props.moment.mood)}</span>`);
      else _push(`<!---->`);
      if (__props.moment.isPinned) {
        _push(`<span class="moment-card__pin"${ssrRenderAttr("aria-label", _ctx.$t("flash-moment.momentCard.pinned"))} data-v-5e03bba0>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:pin",
          size: "11"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("flash-moment.momentCard.pinned"))}</span>`);
      } else _push(`<!---->`);
      _push(`</div><div class="moment-card__content markdown-body" data-v-5e03bba0>${unref(renderedContent) ?? ""}</div>`);
      _push(ssrRenderComponent(_component_CommonMarkdownImages, {
        root: unref(contentRef),
        html: unref(renderedContent)
      }, null, _parent));
      if (__props.moment.topics && __props.moment.topics.length > 0) {
        _push(`<div class="moment-card__topics" data-v-5e03bba0><!--[-->`);
        ssrRenderList$1(__props.moment.topics, (topic) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: topic,
            to: `/moments/topic/${encodeURIComponent(topic)}`,
            class: "moment-card__topic-tag"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(` #${ssrInterpolate(topic)}`);
              else return [createTextVNode(" #" + toDisplayString(topic), 1)];
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div>`);
      } else _push(`<!---->`);
      _push(ssrRenderComponent(_component_MomentCardImages, {
        images: __props.moment.images,
        "image-alts": __props.moment.imageAlts
      }, null, _parent));
      if (__props.moment.linkedArticle) _push(ssrRenderComponent(_component_MomentArticleCard, { article: __props.moment.linkedArticle }, null, _parent));
      else if (__props.moment.linkedLink) _push(ssrRenderComponent(_component_MomentLinkCard, { link: __props.moment.linkedLink }, null, _parent));
      else _push(`<!---->`);
      _push(ssrRenderComponent(_component_MomentCardFooter, {
        "moment-id": __props.moment.id,
        "formatted-date": unref(formattedDate),
        location: __props.moment.location,
        device: __props.moment.device,
        "detail-query": __props.detailQuery,
        likes: unref(likes),
        "is-liked": unref(isLiked),
        "comment-count": unref(commentCount),
        "show-comments": unref(showComments),
        "like-pending": __props.state?.likePending,
        syncing: __props.syncing,
        onToggleComments: toggleComments,
        onLike: handleLike
      }, null, _parent));
      if (!unref(staticSite)) _push(ssrRenderComponent(_component_MomentReactions, {
        reactions: __props.moment.reactions ?? [],
        pending: __props.state?.reactionPending,
        onReact: ($event) => _ctx.$emit("react", {
          id: __props.moment.id,
          ...$event
        })
      }, null, _parent));
      else _push(`<!---->`);
      if (unref(showComments) && !unref(staticSite)) _push(ssrRenderComponent(_component_MomentCommentSection, {
        comments: __props.state?.comments ?? __props.moment.comments ?? [],
        draft: __props.state?.draft ?? "",
        submitting: __props.state?.submitting,
        "submit-error": __props.state?.submitError,
        notice: __props.state?.notice,
        loading: __props.state?.loading,
        "load-error": __props.state?.loadError,
        "has-more": !__props.state?.initialized || (__props.state?.comments.length ?? 0) < (__props.state?.total ?? 0),
        "onUpdate:draft": ($event) => _ctx.$emit("draft", {
          id: __props.moment.id,
          value: $event
        }),
        onSubmit: ($event) => _ctx.$emit("comment", {
          id: __props.moment.id,
          ...$event
        }),
        onLoadMore: ($event) => _ctx.$emit("comments", __props.moment.id)
      }, null, _parent));
      else _push(`<!---->`);
      _push(`</div></div>`);
    };
  }
});
var _sfc_setup$1 = MomentCard_vue_vue_type_script_setup_true_lang_default.setup;
MomentCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/moment/MomentCard.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var MomentCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MomentCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-5e03bba0"]]), { __name: "MomentCard" });
var InteractionDialogs_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "InteractionDialogs",
  __ssrInlineRender: true,
  props: { visible: { type: Boolean } },
  emits: [
    "confirm",
    "cancel",
    "login"
  ],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(GuestIdentityModal_default, mergeProps({
        visible: __props.visible,
        onConfirm: ($event) => _ctx.$emit("confirm"),
        onCancel: ($event) => _ctx.$emit("cancel"),
        onLogin: ($event) => _ctx.$emit("login")
      }, _attrs), null, _parent));
    };
  }
});
var _sfc_setup = InteractionDialogs_vue_vue_type_script_setup_true_lang_default.setup;
InteractionDialogs_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/moment/InteractionDialogs.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var InteractionDialogs_default = Object.assign(InteractionDialogs_vue_vue_type_script_setup_true_lang_default, { __name: "MomentInteractionDialogs" });
function useMomentInteractions() {
  const app = useNuxtApp();
  const session = momentSession(app);
  const repo = useMomentRepository();
  const store = useMomentStore();
  const auth = useCurrentUser();
  const identity = useGuestIdentity();
  const login = useLoginDrawer();
  const toast = useToast();
  const t = currentTranslate();
  const identityVisible = ref(false);
  let waitingSubmission = null;
  onScopeDispose(() => {
  });
  function seed(notes) {
    notes.forEach((note) => seedMomentState(session, note));
  }
  function stateFor(id) {
    const note = store.entries.value[id];
    return session.states[id] ?? (note ? seedMomentState(session, note) : void 0);
  }
  function draft({ id, value }) {
    const state = stateFor(id);
    if (state) {
      state.draft = value.slice(0, 1e3);
      state.submitError = "";
      state.notice = "";
    }
  }
  async function like({ id, liked, complete }) {
    const state = stateFor(id);
    if (!state || state.likePending) return;
    state.likePending = true;
    const epoch = session.epoch;
    try {
      const result = await repo.like(id, liked);
      if (epoch !== session.epoch) return;
      store.patch(id, result);
      complete?.(true);
      app.runWithContext(() => refreshNuxtData("moment-overview"));
    } catch (cause) {
      if (epoch === session.epoch) toast.error(cause instanceof Error ? cause.message : t("flash-moment.interactions.likeFailed"));
      complete?.(false);
    } finally {
      if (epoch === session.epoch) state.likePending = false;
    }
  }
  async function react({ id, emoji, reacted }) {
    const state = stateFor(id);
    if (!state || state.reactionPending) return;
    state.reactionPending = true;
    const epoch = session.epoch;
    try {
      const result = await repo.react(id, emoji, reacted);
      if (epoch === session.epoch) store.patch(id, { reactions: result.reactions });
    } catch (cause) {
      if (epoch === session.epoch) toast.error(cause instanceof Error ? cause.message : t("flash-moment.interactions.reactionFailed"));
    } finally {
      if (epoch === session.epoch) state.reactionPending = false;
    }
  }
  async function comments(id, reset = false) {
    const state = stateFor(id);
    if (!state || state.loading) return;
    state.loading = true;
    const epoch = session.epoch;
    const version = state.version;
    const page = reset || !state.initialized ? 1 : state.page + 1;
    try {
      const result = await repo.comments(id, page);
      if (epoch !== session.epoch || version !== state.version) return;
      const merged = new Map((page === 1 ? [] : state.comments).map((comment) => [comment.id, comment]));
      result.items.forEach((comment) => merged.set(comment.id, comment));
      state.comments = [...merged.values()].sort((a, b) => a.time.localeCompare(b.time) || a.id.localeCompare(b.id));
      state.total = result.total;
      state.page = result.page;
      state.initialized = true;
      state.loadError = "";
    } catch (cause) {
      if (epoch === session.epoch && version === state.version) state.loadError = cause instanceof Error ? cause.message : t("flash-moment.interactions.commentsLoadFailed");
    } finally {
      if (epoch === session.epoch && version === state.version) state.loading = false;
    }
  }
  async function submit(submission) {
    const { id, replyToId, ...fields } = submission;
    const state = stateFor(id);
    if (!state || state.submitting || !state.draft.trim()) return;
    if (!auth.initialized.value || auth.restoringPending.value) {
      state.submitError = t("flash-moment.interactions.authPending");
      auth.restore();
      return;
    }
    if (!auth.isLoggedIn.value && !identity.hasIdentity.value) {
      waitingSubmission = submission;
      identityVisible.value = true;
      return;
    }
    const content = state.draft.trim();
    const owner = auth.isLoggedIn.value;
    const value = {
      content,
      ...replyToId ? { replyToId } : {},
      ...owner ? {} : {
        author: identity.guestIdentity.value.nickname,
        avatar: identity.resolveAvatar()
      }
    };
    const key = JSON.stringify({
      ...value,
      owner
    });
    if (state.requestBody !== key) {
      state.requestId = randomUuid();
      state.requestBody = key;
    }
    const epoch = session.epoch;
    state.submitting = true;
    state.submitError = "";
    state.notice = "";
    const version = state.version;
    try {
      const result = await repo.comment(id, {
        ...value,
        requestId: state.requestId,
        ...owner ? {} : fields
      }, owner);
      if (epoch !== session.epoch) return;
      if (version !== state.version) {
        if (state.draft.trim() === content) state.draft = "";
        state.notice = t("flash-moment.interactions.stateChanged");
        comments(id, true);
        return;
      }
      const known = state.comments.some((comment) => comment.id === result.id);
      if (!known) state.comments.push(result);
      state.total = Math.max(state.total + (known ? 0 : 1), result.commentCount);
      store.patch(id, {
        commentCount: result.commentCount,
        comments: [...state.comments].slice(-3)
      });
      if (state.draft.trim() === content) state.draft = "";
      state.requestId = "";
      state.requestBody = "";
      state.notice = result.moderationStatus === "pending" ? t("flash-moment.interactions.commentPending") : t("flash-moment.interactions.commentSent");
      app.runWithContext(() => refreshNuxtData("moment-overview"));
    } catch (cause) {
      if (epoch === session.epoch) state.submitError = cause instanceof Error ? cause.message : t("flash-moment.interactions.commentFailed");
    } finally {
      if (epoch === session.epoch) state.submitting = false;
    }
  }
  function confirmIdentity() {
    identityVisible.value = false;
    const submission = waitingSubmission;
    waitingSubmission = null;
    if (submission) submit(submission);
  }
  function cancelIdentity() {
    identityVisible.value = false;
    waitingSubmission = null;
  }
  function switchToLogin() {
    identityVisible.value = false;
    login.open("login");
  }
  watch(auth.isLoggedIn, (loggedIn) => {
    if (loggedIn && waitingSubmission) confirmIdentity();
  });
  return {
    states: session.states,
    seed,
    draft,
    like,
    react,
    comments,
    submit,
    identityVisible,
    confirmIdentity,
    cancelIdentity,
    switchToLogin
  };
}
function useMomentSidebarPlacement() {
  const { rightSidebarVisible, momentInfoSidebar } = useThemeSidebarVisibility();
  const leftSidebarVisible = useMediaQuery("(min-width: 1024px)");
  const drawerOpen = ref(false);
  const rightInfo = computed(() => momentInfoSidebar.value === "right");
  const drawerInfo = computed(() => {
    if (momentInfoSidebar.value === "right") return !rightSidebarVisible.value;
    if (momentInfoSidebar.value === "left") return !leftSidebarVisible.value;
    return true;
  });
  watch([
    rightInfo,
    rightSidebarVisible,
    leftSidebarVisible
  ], () => {
    drawerOpen.value = false;
  });
  return {
    rightInfo,
    drawerInfo,
    drawerOpen
  };
}

export { InteractionDialogs_default as I, MomentTopicCard_default as M, useMomentSidebarPlacement as a, InfoDrawer_default as b, MomentCard_default as c, useMomentInteractions as u };
//# sourceMappingURL=useMomentSidebarPlacement-B_sKNYPu.mjs.map
