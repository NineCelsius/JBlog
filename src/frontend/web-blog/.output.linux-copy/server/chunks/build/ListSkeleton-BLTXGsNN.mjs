import { s as ssrRenderList$1 } from '../virtual/entry.mjs';
import { defineComponent, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate } from 'vue/server-renderer';

var ListSkeleton_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ListSkeleton",
  __ssrInlineRender: true,
  props: {
    label: {},
    rows: { default: 4 },
    variant: { default: "rows" }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["admin-skeleton", `admin-skeleton--${__props.variant}`],
        role: "status",
        "aria-live": "polite"
      }, _attrs))}><span class="sr-only">${ssrInterpolate(__props.label)}</span><!--[-->`);
      ssrRenderList$1(__props.rows, (index) => {
        _push(`<span class="admin-skeleton__item" aria-hidden="true"><span class="admin-skeleton__line admin-skeleton__line--title"></span><span class="admin-skeleton__line"></span></span>`);
      });
      _push(`<!--]--></div>`);
    };
  }
});
var _sfc_setup = ListSkeleton_vue_vue_type_script_setup_true_lang_default.setup;
ListSkeleton_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/ListSkeleton.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ListSkeleton_default = Object.assign(ListSkeleton_vue_vue_type_script_setup_true_lang_default, { __name: "AdminListSkeleton" });

export { ListSkeleton_default as L };
//# sourceMappingURL=ListSkeleton-BLTXGsNN.mjs.map
