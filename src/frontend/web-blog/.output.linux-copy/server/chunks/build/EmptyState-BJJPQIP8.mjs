import { x as components_default } from '../virtual/entry.mjs';
import { defineComponent, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderSlot } from 'vue/server-renderer';

var EmptyState_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "EmptyState",
  __ssrInlineRender: true,
  props: {
    title: {},
    description: { default: "" },
    icon: { default: "lucide:inbox" }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "admin-empty" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: __props.icon,
        size: "28",
        class: "admin-empty__icon",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`<p class="admin-empty__title">${ssrInterpolate(__props.title)}</p>`);
      if (__props.description) _push(`<p class="admin-empty__description">${ssrInterpolate(__props.description)}</p>`);
      else _push(`<!---->`);
      if (_ctx.$slots.actions) {
        _push(`<div class="admin-empty__actions admin-toolbar">`);
        ssrRenderSlot(_ctx.$slots, "actions", {}, null, _push, _parent);
        _push(`</div>`);
      } else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup = EmptyState_vue_vue_type_script_setup_true_lang_default.setup;
EmptyState_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/EmptyState.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var EmptyState_default = Object.assign(EmptyState_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEmptyState" });

export { EmptyState_default as E };
//# sourceMappingURL=EmptyState-BJJPQIP8.mjs.map
