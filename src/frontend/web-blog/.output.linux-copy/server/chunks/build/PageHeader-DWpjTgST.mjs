import { defineComponent, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderSlot } from 'vue/server-renderer';

var PageHeader_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PageHeader",
  __ssrInlineRender: true,
  props: {
    title: {},
    intro: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "admin-page-header" }, _attrs))}><div><h1>${ssrInterpolate(__props.title)}</h1>`);
      if (__props.intro) _push(`<p>${ssrInterpolate(__props.intro)}</p>`);
      else _push(`<!---->`);
      _push(`</div>`);
      if (_ctx.$slots.actions) {
        _push(`<div class="admin-toolbar">`);
        ssrRenderSlot(_ctx.$slots, "actions", {}, null, _push, _parent);
        _push(`</div>`);
      } else _push(`<!---->`);
      _push(`</header>`);
    };
  }
});
var _sfc_setup = PageHeader_vue_vue_type_script_setup_true_lang_default.setup;
PageHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/PageHeader.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PageHeader_default = Object.assign(PageHeader_vue_vue_type_script_setup_true_lang_default, { __name: "AdminPageHeader" });

export { PageHeader_default as P };
//# sourceMappingURL=PageHeader-DWpjTgST.mjs.map
