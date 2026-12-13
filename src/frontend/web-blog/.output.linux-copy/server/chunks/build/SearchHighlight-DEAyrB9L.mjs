import { _ as _plugin_vue_export_helper_default, s as ssrRenderList$1 } from '../virtual/entry.mjs';
import { s as splitHighlight } from './splitHighlight-C44qmKKN.mjs';
import { defineComponent, computed, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate } from 'vue/server-renderer';

var SearchHighlight_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "SearchHighlight",
  __ssrInlineRender: true,
  props: {
    text: {},
    keyword: {}
  },
  setup(__props) {
    const props = __props;
    const parts = computed(() => splitHighlight(props.text, props.keyword));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<span${ssrRenderAttrs(mergeProps({ class: "search-highlight" }, _attrs))} data-v-304feac5><!--[-->`);
      ssrRenderList$1(parts.value, (part, index) => {
        _push(`<!--[-->`);
        if (part.match) _push(`<mark class="search-highlight__match" data-v-304feac5>${ssrInterpolate(part.text)}</mark>`);
        else _push(`<!--[-->${ssrInterpolate(part.text)}<!--]-->`);
        _push(`<!--]-->`);
      });
      _push(`<!--]--></span>`);
    };
  }
});
var _sfc_setup = SearchHighlight_vue_vue_type_script_setup_true_lang_default.setup;
SearchHighlight_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/SearchHighlight.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var SearchHighlight_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(SearchHighlight_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-304feac5"]]), { __name: "CommonSearchHighlight" });

export { SearchHighlight_default as S };
//# sourceMappingURL=SearchHighlight-DEAyrB9L.mjs.map
