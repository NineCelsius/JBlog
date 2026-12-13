import { ref, watch, defineComponent, useModel, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr } from 'vue/server-renderer';

var SubmissionTrap_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "SubmissionTrap",
  __ssrInlineRender: true,
  props: {
    "modelValue": { required: true },
    "modelModifiers": {}
  },
  emits: ["update:modelValue"],
  setup(__props) {
    const website = useModel(__props, "modelValue");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        hidden: "",
        "aria-hidden": "true"
      }, _attrs))}><input${ssrRenderAttr("value", website.value)} type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"></div>`);
    };
  }
});
var _sfc_setup = SubmissionTrap_vue_vue_type_script_setup_true_lang_default.setup;
SubmissionTrap_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/SubmissionTrap.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var SubmissionTrap_default = Object.assign(SubmissionTrap_vue_vue_type_script_setup_true_lang_default, { __name: "CommonSubmissionTrap" });
function useVisitorSubmissionForm(options = {}) {
  const website = ref("");
  function restart() {
  }
  if (options.active) watch(options.active, (active) => {
  });
  if (options.submitting) watch(options.submitting, (submitting, previous) => {
    if (previous && !submitting && !options.error?.()) ;
  });
  function fields() {
    return {
      website: website.value,
      formElapsedMs: void 0
    };
  }
  return {
    website,
    fields,
    restart
  };
}

export { SubmissionTrap_default as S, useVisitorSubmissionForm as u };
//# sourceMappingURL=useVisitorSubmissionForm-0APDH4Rq.mjs.map
