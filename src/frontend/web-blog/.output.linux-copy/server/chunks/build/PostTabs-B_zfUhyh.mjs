import { _ as _plugin_vue_export_helper_default, u as useI18n, x as components_default, s as ssrRenderList$1, N as NuxtLink } from '../virtual/entry.mjs';
import { defineComponent, mergeProps, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';

var PostTabs_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PostTabs",
  __ssrInlineRender: true,
  props: {
    modelValue: {},
    tabs: {}
  },
  setup(__props) {
    const { t } = useI18n();
    const tabLabelKeys = {
      all: "article.tabs.all",
      moments: "article.tabs.moments"
    };
    function tabLabel(tab) {
      const key = tabLabelKeys[tab.value];
      return key ? t(key) : tab.label;
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_NuxtLink = NuxtLink;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "post-tabs" }, _attrs))} data-v-6531ae40><div class="page-title__icon-wrap" aria-hidden="true" data-v-6531ae40>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: __props.modelValue === "moments" ? "lucide:messages-square" : "lucide:newspaper",
        size: "18"
      }, null, _parent));
      _push(`</div><nav class="post-tabs__links no-scrollbar"${ssrRenderAttr("aria-label", _ctx.$t("article.tabs.label"))} data-v-6531ae40><!--[-->`);
      ssrRenderList$1(__props.tabs, (tab) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: tab.value,
          to: tab.value === "moments" ? "/moments" : "/",
          class: ["tab-btn post-tabs__link", { "tab-active": __props.modelValue === tab.value }],
          "data-focus-key": `content-tab-${tab.value}`,
          "aria-current": __props.modelValue === tab.value ? "page" : void 0
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`${ssrInterpolate(tabLabel(tab))}`);
            else return [createTextVNode(toDisplayString(tabLabel(tab)), 1)];
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></nav></div>`);
    };
  }
});
var _sfc_setup = PostTabs_vue_vue_type_script_setup_true_lang_default.setup;
PostTabs_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/blog/PostTabs.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PostTabs_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PostTabs_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-6531ae40"]]), { __name: "BlogPostTabs" });

export { PostTabs_default as P };
//# sourceMappingURL=PostTabs-B_zfUhyh.mjs.map
