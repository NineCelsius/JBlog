import { _ as _plugin_vue_export_helper_default, O as managedImageSrcset, Q as useImageState, R as ImageFailure_default, x as components_default } from '../virtual/entry.mjs';
import { defineComponent, computed, watch, ref, mergeProps, unref, nextTick, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';

var ImageFrame_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ImageFrame",
  __ssrInlineRender: true,
  props: {
    src: { default: "" },
    alt: {},
    width: { default: void 0 },
    height: { default: void 0 },
    fit: { default: "cover" },
    loading: { default: "lazy" },
    priority: {
      type: Boolean,
      default: false
    },
    sizes: { default: void 0 },
    maxHeight: { default: void 0 },
    compact: {
      type: Boolean,
      default: false
    }
  },
  emits: ["state"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const srcset = computed(() => props.width || props.sizes ? managedImageSrcset(props.src, props.width) : void 0);
    const { image, state, retry } = useImageState(() => props.src);
    const initial = true;
    const emit = __emit;
    watch(state, (value) => emit("state", value), { immediate: true });
    const naturalRatio = ref("3 / 2");
    const failureVisible = ref(false);
    const frame = ref(null);
    let restoreFocus = false;
    function retryImage() {
      restoreFocus = !!frame.value?.contains((void 0).activeElement);
      retry();
    }
    watch(state, (value) => {
      if (value === "error") failureVisible.value = true;
      if (value === "ready" || value === "empty") failureVisible.value = false;
      if (value === "ready" && image.value?.naturalWidth && image.value.naturalHeight) naturalRatio.value = `${image.value.naturalWidth} / ${image.value.naturalHeight}`;
      if (value === "ready" && restoreFocus) {
        const source = props.src;
        const focused = frame.value?.contains((void 0).activeElement);
        restoreFocus = false;
        nextTick(() => {
          if (!focused || source !== props.src || state.value !== "ready" || (void 0).activeElement !== (void 0).body) return;
          if (!image.value) return;
          image.value.tabIndex = -1;
          image.value.focus({ preventScroll: true });
        });
      }
    });
    watch(() => props.src, () => {
      naturalRatio.value = "3 / 2";
      failureVisible.value = false;
      restoreFocus = false;
    }, { flush: "sync" });
    const frameStyle = computed(() => ({
      aspectRatio: props.width && props.height ? `${props.width} / ${props.height}` : naturalRatio.value,
      maxHeight: props.maxHeight,
      "--image-fit": props.fit === "contain" ? "scale-down" : props.fit
    }));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonImageFailure = ImageFailure_default;
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "frame",
        ref: frame,
        class: ["image-frame", `image-frame--${unref(state)}`],
        "data-initial": unref(initial) || void 0,
        "aria-busy": unref(state) === "loading",
        style: unref(frameStyle)
      }, _attrs))} data-v-c6930a5a>`);
      if (__props.src) _push(`<img class="image-frame__image"${ssrRenderAttr("alt", __props.alt)}${ssrRenderAttr("width", __props.width)}${ssrRenderAttr("height", __props.height)}${ssrRenderAttr("loading", __props.priority ? "eager" : __props.loading)}${ssrRenderAttr("fetchpriority", __props.priority ? "high" : void 0)}${ssrRenderAttr("sizes", unref(srcset) ? __props.sizes ?? "100vw" : void 0)}${ssrRenderAttr("srcset", unref(srcset))}${ssrRenderAttr("src", __props.src)} referrerpolicy="no-referrer" data-v-c6930a5a>`);
      else _push(`<!---->`);
      if (unref(failureVisible)) _push(ssrRenderComponent(_component_CommonImageFailure, {
        alt: __props.alt,
        "retry-label": _ctx.$t("layout.image.reload", { name: __props.alt }),
        compact: __props.compact,
        retrying: unref(state) === "loading",
        onRetry: retryImage
      }, null, _parent));
      else if (unref(state) === "loading") _push(`<span class="image-frame__status" aria-hidden="true" data-v-c6930a5a>${ssrInterpolate(_ctx.$t("layout.image.loading"))}</span>`);
      else if (unref(state) === "empty") {
        _push(`<div class="image-frame__status" data-v-c6930a5a>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:image-off",
          size: "22",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`<span data-v-c6930a5a>${ssrInterpolate(_ctx.$t("layout.image.empty"))}</span></div>`);
      } else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup = ImageFrame_vue_vue_type_script_setup_true_lang_default.setup;
ImageFrame_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/ImageFrame.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ImageFrame_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ImageFrame_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-c6930a5a"]]), { __name: "CommonImageFrame" });

export { ImageFrame_default as I };
//# sourceMappingURL=ImageFrame-CjeLd5cK.mjs.map
