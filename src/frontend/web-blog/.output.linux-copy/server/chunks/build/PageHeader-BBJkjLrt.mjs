import { _ as _plugin_vue_export_helper_default, x as components_default } from '../virtual/entry.mjs';
import { defineComponent, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderSlot } from 'vue/server-renderer';

var PageHeader_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PageHeader",
  __ssrInlineRender: true,
  props: {
    title: {},
    subtitle: {},
    icon: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "main-content__header" }, _attrs))} data-v-64e05301><div class="page-header__info" data-v-64e05301><h1 class="page-header__title" data-v-64e05301>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: __props.icon,
        size: "18",
        class: "page-header__icon"
      }, null, _parent));
      _push(` ${ssrInterpolate(__props.title)}</h1>`);
      if (__props.subtitle) _push(`<p class="page-header__subtitle" data-v-64e05301>${ssrInterpolate(__props.subtitle)}</p>`);
      else _push(`<!---->`);
      _push(`</div>`);
      ssrRenderSlot(_ctx.$slots, "action", {}, null, _push, _parent);
      _push(`</div>`);
    };
  }
});
var _sfc_setup = PageHeader_vue_vue_type_script_setup_true_lang_default.setup;
PageHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/PageHeader.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PageHeader_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PageHeader_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-64e05301"]]), { __name: "CommonPageHeader" });

export { PageHeader_default as P };
//# sourceMappingURL=PageHeader-BBJkjLrt.mjs.map
