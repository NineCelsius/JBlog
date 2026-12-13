import { _ as _plugin_vue_export_helper_default, G as useLayoutTheme } from '../virtual/entry.mjs';
import { defineComponent, computed, unref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderTeleport, ssrRenderSlot, ssrRenderAttrs } from 'vue/server-renderer';

var ThemeSidebarPortal_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ThemeSidebarPortal",
  __ssrInlineRender: true,
  setup(__props) {
    const { activeTheme } = useLayoutTheme();
    const showRightSidebar = computed(() => activeTheme.value.capabilities.rightSidebar);
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(showRightSidebar)) ssrRenderTeleport(_push, (_push2) => {
        ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent);
      }, "#right-sidebar-target", false, _parent);
      else _push(`<!---->`);
    };
  }
});
var _sfc_setup$1 = ThemeSidebarPortal_vue_vue_type_script_setup_true_lang_default.setup;
ThemeSidebarPortal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/ThemeSidebarPortal.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ThemeSidebarPortal_default = Object.assign(ThemeSidebarPortal_vue_vue_type_script_setup_true_lang_default, { __name: "CommonThemeSidebarPortal" });
var RightSidebar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "RightSidebar",
  __ssrInlineRender: true,
  setup(__props) {
    const initial = true;
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "right-sidebar-wrapper",
        "data-initial": unref(initial) || void 0
      }, _attrs))} data-v-7541f5e6>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div>`);
    };
  }
});
var _sfc_setup = RightSidebar_vue_vue_type_script_setup_true_lang_default.setup;
RightSidebar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sidebar/RightSidebar.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var RightSidebar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(RightSidebar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-7541f5e6"]]), { __name: "SidebarRightSidebar" });

export { RightSidebar_default as R, ThemeSidebarPortal_default as T };
//# sourceMappingURL=RightSidebar-B-N1roQF.mjs.map
