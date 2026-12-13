import { _ as _plugin_vue_export_helper_default, x as components_default } from '../virtual/entry.mjs';
import { defineComponent, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';

var SiteAnnouncement_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "SiteAnnouncement",
  __ssrInlineRender: true,
  props: {
    content: {},
    date: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      if (__props.content) {
        _push(`<aside${ssrRenderAttrs(mergeProps({
          class: "site-announcement",
          "aria-label": _ctx.$t("layout.announcement.label")
        }, _attrs))} data-v-1c137066>`);
        _push(ssrRenderComponent(_component_Icon, { name: "lucide:megaphone" }, null, _parent));
        _push(`<p data-v-1c137066>${ssrInterpolate(__props.content)}</p>`);
        if (__props.date) _push(`<time${ssrRenderAttr("datetime", __props.date)} data-v-1c137066>${ssrInterpolate(__props.date.slice(0, 10))}</time>`);
        else _push(`<!---->`);
        _push(`</aside>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup = SiteAnnouncement_vue_vue_type_script_setup_true_lang_default.setup;
SiteAnnouncement_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/SiteAnnouncement.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var SiteAnnouncement_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(SiteAnnouncement_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1c137066"]]), { __name: "CommonSiteAnnouncement" });

export { SiteAnnouncement_default as S };
//# sourceMappingURL=SiteAnnouncement-s3xCe6YK.mjs.map
