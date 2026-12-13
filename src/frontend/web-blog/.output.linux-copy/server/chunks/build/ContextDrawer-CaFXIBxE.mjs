import { _ as _plugin_vue_export_helper_default, x as components_default } from '../virtual/entry.mjs';
import { u as useModalFocus } from './useModalFocus-C_X7mrXZ.mjs';
import { defineComponent, useModel, ref, mergeProps, mergeModels, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrInterpolate, ssrRenderTeleport, ssrRenderSlot } from 'vue/server-renderer';

var ContextDrawer_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ContextDrawer",
  __ssrInlineRender: true,
  props: /* @__PURE__ */ mergeModels({
    label: {},
    icon: { default: "lucide:menu" },
    triggerLabel: { default: void 0 }
  }, {
    "open": {
      type: Boolean,
      default: false
    },
    "openModifiers": {}
  }),
  emits: ["update:open"],
  setup(__props) {
    const open = useModel(__props, "open");
    const dialog = ref(null);
    useModalFocus(open, dialog);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "context-entry" }, _attrs))} data-v-541d5b95><button type="button" class="context-entry__button" aria-haspopup="dialog"${ssrRenderAttr("aria-expanded", open.value)} data-v-541d5b95>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: __props.icon,
        size: "18"
      }, null, _parent));
      _push(`<span data-v-541d5b95>${ssrInterpolate(__props.triggerLabel ?? __props.label)}</span></button>`);
      ssrRenderTeleport(_push, (_push2) => {
        if (open.value) {
          _push2(`<div class="context-drawer__overlay" data-v-541d5b95><section role="dialog" aria-modal="true"${ssrRenderAttr("aria-label", __props.label)} tabindex="-1" class="context-drawer" data-v-541d5b95><header class="context-drawer__header" data-v-541d5b95><h2 data-v-541d5b95>${ssrInterpolate(__props.label)}</h2><button type="button"${ssrRenderAttr("aria-label", _ctx.$t("layout.contextDrawer.close", { label: __props.label }))} data-v-541d5b95>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            size: "20"
          }, null, _parent));
          _push2(`</button></header><div class="context-drawer__body" data-v-541d5b95>`);
          ssrRenderSlot(_ctx.$slots, "default", { close: () => {
            open.value = false;
          } }, null, _push2, _parent);
          _push2(`</div></section></div>`);
        } else _push2(`<!---->`);
      }, "body", false, _parent);
      _push(`</div>`);
    };
  }
});
var _sfc_setup = ContextDrawer_vue_vue_type_script_setup_true_lang_default.setup;
ContextDrawer_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/ContextDrawer.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ContextDrawer_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ContextDrawer_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-541d5b95"]]), { __name: "CommonContextDrawer" });

export { ContextDrawer_default as C };
//# sourceMappingURL=ContextDrawer-CaFXIBxE.mjs.map
