import { _ as _plugin_vue_export_helper_default, c as useRouter, d as useNuxtApp, f as useState, T as Tooltip_default, x as components_default } from '../virtual/entry.mjs';
import { s as scrollToRoot, r as resolveScrollRoot } from './scrollRoot-CUX1I2dM.mjs';
import { u as useScrollProgress } from './useScrollProgress-DUwQDofy.mjs';
import { defineComponent, ref, computed, watch, mergeProps, unref, withCtx, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderClass, ssrRenderStyle, ssrRenderSlot, ssrRenderTeleport, ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';

var ScrollbarTrack_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ScrollbarTrack",
  __ssrInlineRender: true,
  props: {
    visible: { type: Boolean },
    thumbHeight: {},
    thumbTop: {},
    viewport: {}
  },
  emits: [
    "dragChange",
    "reveal",
    "scheduleHide",
    "scroll"
  ],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const trackRef = ref(null);
    const isDragging = ref(false);
    const thumbStyle = computed(() => ({
      height: `${props.thumbHeight}px`,
      transform: `translateY(${props.thumbTop}px)`
    }));
    __expose({ track: trackRef });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "trackRef",
        ref: trackRef,
        class: "custom-scrollbar__track"
      }, _attrs, { style: __props.visible ? null : { display: "none" } }))} data-v-76c8e3b6><div class="${ssrRenderClass([{ "is-dragging": unref(isDragging) }, "custom-scrollbar__thumb"])}" style="${ssrRenderStyle(unref(thumbStyle))}" data-v-76c8e3b6></div></div>`);
    };
  }
});
var _sfc_setup$2 = ScrollbarTrack_vue_vue_type_script_setup_true_lang_default.setup;
ScrollbarTrack_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/scrollbar/ScrollbarTrack.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var ScrollbarTrack_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ScrollbarTrack_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-76c8e3b6"]]), { __name: "CommonScrollbarTrack" });
var ScrollbarBackToTop_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ScrollbarBackToTop",
  __ssrInlineRender: true,
  props: {
    visible: { type: Boolean },
    progress: {},
    clicked: { type: Boolean }
  },
  emits: ["click"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const displayProgress = computed(() => Math.round(props.progress));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonTooltip = Tooltip_default;
      const _component_Icon = components_default;
      if (__props.visible) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "custom-scrollbar__back-to-top" }, _attrs))} data-v-83d1e1fa>`);
        _push(ssrRenderComponent(_component_CommonTooltip, {
          content: _ctx.$t("layout.scrollbar.backToTop"),
          placement: "left"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<button type="button" class="${ssrRenderClass([{ "is-clicked": __props.clicked }, "custom-scrollbar__back-to-top-btn"])}"${ssrRenderAttr("aria-label", _ctx.$t("layout.scrollbar.backToTop"))} data-v-83d1e1fa${_scopeId}><span class="custom-scrollbar__progress-text" data-v-83d1e1fa${_scopeId}>${ssrInterpolate(unref(displayProgress))}%</span>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:arrow-up",
                size: "16",
                class: "custom-scrollbar__progress-icon"
              }, null, _parent2, _scopeId));
              _push2(`</button>`);
            } else return [createVNode("button", {
              type: "button",
              class: ["custom-scrollbar__back-to-top-btn", { "is-clicked": __props.clicked }],
              "aria-label": _ctx.$t("layout.scrollbar.backToTop"),
              onClick: ($event) => emit("click")
            }, [createVNode("span", { class: "custom-scrollbar__progress-text" }, toDisplayString(unref(displayProgress)) + "%", 1), createVNode(_component_Icon, {
              name: "lucide:arrow-up",
              size: "16",
              class: "custom-scrollbar__progress-icon"
            })], 10, ["aria-label", "onClick"])];
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$1 = ScrollbarBackToTop_vue_vue_type_script_setup_true_lang_default.setup;
ScrollbarBackToTop_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/scrollbar/ScrollbarBackToTop.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ScrollbarBackToTop_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ScrollbarBackToTop_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-83d1e1fa"]]), { __name: "CommonScrollbarBackToTop" });
function usePageScrollRestoration(viewport, enabled, preservedQueryKeys = () => []) {
  useRouter();
  useNuxtApp();
  useState("page-scroll-positions", () => ({}));
}
function computeScrollbarFadeMask(options) {
  const { fadeMask, fadeMaskInset = "0", atTop, atBottom } = options;
  if (!fadeMask) return {};
  const topActive = (fadeMask === "top" || fadeMask === "both") && !atTop;
  const botActive = (fadeMask === "bottom" || fadeMask === "both") && !atBottom;
  if (!topActive && !botActive) return {};
  const inset = fadeMaskInset;
  const hasInset = inset && inset !== "0";
  const stops = [];
  if (topActive) {
    stops.push("transparent 0%");
    if (hasInset) stops.push(`transparent ${inset}`);
    stops.push(hasInset ? `black calc(${inset} + 2.5rem)` : "black 2.5rem");
  } else stops.push("black 0%");
  if (botActive) {
    stops.push(hasInset ? `black calc(100% - ${inset} - 2.5rem)` : "black calc(100% - 2.5rem)");
    if (hasInset) stops.push(`transparent calc(100% - ${inset})`);
    stops.push("transparent 100%");
  } else stops.push("black 100%");
  const gradient = `linear-gradient(to bottom, ${stops.join(", ")})`;
  return {
    maskImage: gradient,
    WebkitMaskImage: gradient
  };
}
var CustomScrollbar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "CustomScrollbar",
  __ssrInlineRender: true,
  props: {
    viewportClass: { default: "" },
    autoHideDelay: { default: 1500 },
    showProgress: {
      type: Boolean,
      default: false
    },
    showBackToTop: {
      type: Boolean,
      default: true
    },
    backToTopThreshold: { default: 300 },
    primary: {
      type: Boolean,
      default: false
    },
    preservedQueryKeys: { default: () => [] },
    primaryDirection: { default: "up" },
    fadeMask: {
      type: [String, Boolean],
      default: false
    },
    fadeMaskInset: { default: "0" },
    showTrack: {
      type: Boolean,
      default: true
    }
  },
  setup(__props, { expose: __expose }) {
    const props = __props;
    const { scrollProgress: globalProgress, scrollResetFn: globalScrollResetFn, scrollDirection: globalScrollDirection } = useScrollProgress();
    let myResetFn = null;
    const rootRef = ref(null);
    const viewportRef = ref(null);
    usePageScrollRestoration(viewportRef, () => props.primary, () => props.preservedQueryKeys);
    const trackComponentRef = ref(null);
    const needsScrollbar = ref(false);
    const thumbVisible = ref(false);
    const isDragging = ref(false);
    const thumbHeight = ref(0);
    const thumbTop = ref(0);
    const scrollProgress = ref(0);
    const showBackToTopBtn = ref(false);
    const atTop = ref(true);
    const atBottom = ref(false);
    const progressClicked = ref(false);
    function onProgressClick() {
      scrollToTop(true);
      progressClicked.value = true;
    }
    function onTrackScroll(top) {
      if (viewportRef.value) viewportRef.value.scrollTop = top;
    }
    let hideTimer = null;
    let metricsFrame = 0;
    function scheduleMetrics() {
      if (metricsFrame) return;
      metricsFrame = requestAnimationFrame(() => {
        metricsFrame = 0;
        updateMetrics();
      });
    }
    const progressBarStyle = computed(() => ({ transform: `scaleX(${scrollProgress.value / 100})` }));
    function updateMetrics() {
      const el = viewportRef.value;
      if (!el) return;
      const { clientHeight, scrollHeight, scrollTop } = el;
      needsScrollbar.value = scrollHeight > clientHeight + 1;
      atTop.value = scrollTop <= 1;
      atBottom.value = !needsScrollbar.value || scrollTop + clientHeight >= scrollHeight - 1;
      if (!needsScrollbar.value) return;
      const rawTrackHeight = trackComponentRef.value?.track?.clientHeight ?? 0;
      const trackHeight = rawTrackHeight > 0 ? rawTrackHeight : clientHeight - 8;
      const ratio = clientHeight / scrollHeight;
      thumbHeight.value = Math.max(ratio * trackHeight, 32);
      const scrollRange = scrollHeight - clientHeight;
      const thumbRange = trackHeight - thumbHeight.value;
      thumbTop.value = scrollRange > 0 ? scrollTop / scrollRange * thumbRange : 0;
    }
    const viewportStyle = computed(() => computeScrollbarFadeMask({
      fadeMask: props.fadeMask,
      fadeMaskInset: props.fadeMaskInset,
      atTop: atTop.value,
      atBottom: atBottom.value
    }));
    function reveal() {
      if (hideTimer) clearTimeout(hideTimer);
      thumbVisible.value = true;
      scheduleMetrics();
    }
    function scheduleHide() {
      if (hideTimer) clearTimeout(hideTimer);
      if (isDragging.value) return;
      hideTimer = setTimeout(() => {
        thumbVisible.value = false;
      }, props.autoHideDelay);
    }
    function scrollToTop(smooth = true) {
      if (viewportRef.value) scrollToRoot(resolveScrollRoot(viewportRef.value), 0, smooth);
    }
    function scrollToBottom(smooth = true) {
      const el = viewportRef.value;
      if (!el) return;
      const root = resolveScrollRoot(el);
      scrollToRoot(root, root?.scrollHeight ?? (void 0).documentElement.scrollHeight, smooth);
    }
    __expose({
      /** 滚动视口元素 */
      viewport: viewportRef,
      /** 滚动进度 0~100 */
      scrollProgress,
      /** 滚动到顶部 */
      scrollToTop
    });
    watch(() => [props.primary, props.primaryDirection], syncPrimaryBinding);
    function syncPrimaryBinding() {
      if (!props.primary) {
        releasePrimaryBinding();
        return;
      }
      globalScrollDirection.value = props.primaryDirection;
      myResetFn = props.primaryDirection === "down" ? () => scrollToBottom(true) : () => scrollToTop(true);
      globalScrollResetFn.value = myResetFn;
      globalProgress.value = props.primaryDirection === "down" ? 100 - scrollProgress.value : scrollProgress.value;
    }
    function releasePrimaryBinding() {
      if (myResetFn && globalScrollResetFn.value === myResetFn) {
        globalProgress.value = 0;
        globalScrollResetFn.value = null;
        globalScrollDirection.value = "up";
      }
      myResetFn = null;
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonScrollbarTrack = ScrollbarTrack_default;
      const _component_CommonScrollbarBackToTop = ScrollbarBackToTop_default;
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "rootRef",
        ref: rootRef,
        class: "custom-scrollbar"
      }, _attrs))} data-v-a5c25bd7><div class="${ssrRenderClass([__props.viewportClass, "custom-scrollbar__viewport"])}" style="${ssrRenderStyle(unref(viewportStyle))}" data-v-a5c25bd7>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div>`);
      ssrRenderTeleport(_push, (_push2) => {
        if (__props.showProgress) _push2(`<div class="custom-scrollbar__progress" aria-hidden="true" data-v-a5c25bd7><div class="custom-scrollbar__progress-bar" style="${ssrRenderStyle(unref(progressBarStyle))}" data-v-a5c25bd7></div></div>`);
        else _push2(`<!---->`);
      }, "body", false, _parent);
      _push(ssrRenderComponent(_component_CommonScrollbarTrack, {
        ref_key: "trackComponentRef",
        ref: trackComponentRef,
        visible: __props.showTrack && unref(thumbVisible) && unref(needsScrollbar),
        "thumb-height": unref(thumbHeight),
        "thumb-top": unref(thumbTop),
        viewport: unref(viewportRef),
        onDragChange: ($event) => isDragging.value = $event,
        onReveal: reveal,
        onScheduleHide: scheduleHide,
        onScroll: onTrackScroll
      }, null, _parent));
      _push(ssrRenderComponent(_component_CommonScrollbarBackToTop, {
        visible: __props.showBackToTop && unref(showBackToTopBtn),
        progress: unref(scrollProgress),
        clicked: unref(progressClicked),
        onClick: onProgressClick
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
var _sfc_setup = CustomScrollbar_vue_vue_type_script_setup_true_lang_default.setup;
CustomScrollbar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/CustomScrollbar.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var CustomScrollbar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(CustomScrollbar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-a5c25bd7"]]), { __name: "CommonCustomScrollbar" });

export { CustomScrollbar_default as C };
//# sourceMappingURL=CustomScrollbar-B6XYqV-0.mjs.map
