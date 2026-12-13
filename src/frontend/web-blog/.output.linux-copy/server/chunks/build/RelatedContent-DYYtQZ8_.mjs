import { _ as _plugin_vue_export_helper_default, s as ssrRenderList$1, N as NuxtLink } from '../virtual/entry.mjs';
import { c as contentRelationTypeKey } from './types-CCCK7fzJ.mjs';
import { defineComponent, mergeProps, withCtx, unref, createVNode, toDisplayString, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';

var RelatedContent_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "RelatedContent",
  __ssrInlineRender: true,
  props: { items: {} },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      if (__props.items?.length) {
        _push(`<section${ssrRenderAttrs(mergeProps({
          class: "related-content",
          "aria-label": _ctx.$t("layout.related.label")
        }, _attrs))} data-v-e4023769><h2 data-v-e4023769>${ssrInterpolate(_ctx.$t("layout.related.title"))}</h2><ul data-v-e4023769><!--[-->`);
        ssrRenderList$1(__props.items, (item) => {
          _push(`<li data-v-e4023769>`);
          _push(ssrRenderComponent(_component_NuxtLink, { to: item.url }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(`<span data-v-e4023769${_scopeId}>${ssrInterpolate(_ctx.$t(unref(contentRelationTypeKey)(item.type)))}</span>${ssrInterpolate(item.title)}`);
              else return [createVNode("span", null, toDisplayString(_ctx.$t(unref(contentRelationTypeKey)(item.type))), 1), createTextVNode(toDisplayString(item.title), 1)];
            }),
            _: 2
          }, _parent));
          _push(`</li>`);
        });
        _push(`<!--]--></ul></section>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup = RelatedContent_vue_vue_type_script_setup_true_lang_default.setup;
RelatedContent_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/RelatedContent.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var RelatedContent_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(RelatedContent_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e4023769"]]), { __name: "CommonRelatedContent" });

export { RelatedContent_default as R };
//# sourceMappingURL=RelatedContent-DYYtQZ8_.mjs.map
