import { _ as _plugin_vue_export_helper_default } from '../virtual/entry.mjs';
import { defineComponent, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderSlot } from 'vue/server-renderer';

var PageFrame_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PageFrame",
  __ssrInlineRender: true,
  props: { headerKey: {} },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "page-frame",
        "data-page-frame": "",
        "data-page-header-key": __props.headerKey
      }, _attrs))} data-v-42d20639>`);
      if (_ctx.$slots.header) {
        _push(`<div class="page-frame__header" data-page-header data-v-42d20639>`);
        ssrRenderSlot(_ctx.$slots, "header", {}, null, _push, _parent);
        _push(`</div>`);
      } else _push(`<!---->`);
      _push(`<div class="page-frame__body" data-page-body-frame data-v-42d20639><div class="page-frame__content" data-page-body data-v-42d20639>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div></div>`);
      ssrRenderSlot(_ctx.$slots, "overlays", {}, null, _push, _parent);
      _push(`</div>`);
    };
  }
});
var _sfc_setup = PageFrame_vue_vue_type_script_setup_true_lang_default.setup;
PageFrame_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/PageFrame.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PageFrame_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PageFrame_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-42d20639"]]), { __name: "CommonPageFrame" });

export { PageFrame_default as P };
//# sourceMappingURL=PageFrame-DQ7VBdN0.mjs.map
