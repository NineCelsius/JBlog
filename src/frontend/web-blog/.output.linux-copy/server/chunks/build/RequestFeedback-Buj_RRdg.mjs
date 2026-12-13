import { _ as _plugin_vue_export_helper_default, x as components_default } from '../virtual/entry.mjs';
import { defineComponent, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';

var RequestFeedback_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "RequestFeedback",
  __ssrInlineRender: true,
  props: {
    title: {},
    description: {},
    pending: { type: Boolean },
    compact: { type: Boolean }
  },
  emits: ["retry"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["request-feedback", { "request-feedback--compact": __props.compact }],
        "aria-busy": __props.pending
      }, _attrs))} data-v-1de51283><div class="request-feedback__message"${ssrRenderAttr("role", __props.pending ? "status" : "alert")} data-v-1de51283>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: __props.pending ? "lucide:loader-circle" : "lucide:cloud-off",
        size: "24",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`<div data-v-1de51283><p class="request-feedback__title" data-v-1de51283>${ssrInterpolate(__props.pending ? _ctx.$t("layout.requestFeedback.loading") : __props.title)}</p>`);
      if (__props.description && !__props.pending) _push(`<p class="request-feedback__description" data-v-1de51283>${ssrInterpolate(__props.description)}</p>`);
      else _push(`<!---->`);
      _push(`</div></div><button${ssrRenderAttr("aria-busy", __props.pending)} type="button"${ssrRenderAttr("aria-disabled", __props.pending)} data-v-1de51283>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:refresh-cw",
        size: "14",
        "aria-hidden": "true"
      }, null, _parent));
      _push(` ${ssrInterpolate(__props.pending ? _ctx.$t("layout.requestFeedback.pending") : _ctx.$t("layout.requestFeedback.retry"))}</button></div>`);
    };
  }
});
var _sfc_setup = RequestFeedback_vue_vue_type_script_setup_true_lang_default.setup;
RequestFeedback_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/RequestFeedback.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var RequestFeedback_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(RequestFeedback_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1de51283"]]), { __name: "CommonRequestFeedback" });

export { RequestFeedback_default as R };
//# sourceMappingURL=RequestFeedback-Buj_RRdg.mjs.map
