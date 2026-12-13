import { f as useState, N as NuxtLink } from '../virtual/entry.mjs';
import { defineComponent, mergeProps, unref, withCtx, renderSlot, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderSlot } from 'vue/server-renderer';

var BackLink_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "BackLink",
  __ssrInlineRender: true,
  props: { to: {} },
  setup(__props) {
    const lists = useState("admin-list-return-paths", () => ({}));
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(NuxtLink, mergeProps({ to: unref(lists)[__props.to] || __props.to }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
          else return [renderSlot(_ctx.$slots, "default")];
        }),
        _: 3
      }, _parent));
    };
  }
});
var _sfc_setup = BackLink_vue_vue_type_script_setup_true_lang_default.setup;
BackLink_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/BackLink.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var BackLink_default = Object.assign(BackLink_vue_vue_type_script_setup_true_lang_default, { __name: "AdminBackLink" });

export { BackLink_default as B };
//# sourceMappingURL=BackLink-CaymjbD2.mjs.map
