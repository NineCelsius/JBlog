import { _ as _plugin_vue_export_helper_default, au as useLivePresenceState, X as formatNumber } from '../virtual/entry.mjs';
import { defineComponent, computed, unref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate } from 'vue/server-renderer';

var LiveOnlineBadge_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "LiveOnlineBadge",
  __ssrInlineRender: true,
  setup(__props) {
    const live = useLivePresenceState();
    const online = computed(() => live.value?.online ?? null);
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(online) !== null) _push(`<span${ssrRenderAttrs(mergeProps({
        class: "live-online",
        title: _ctx.$t("layout.presence.onlineCountLabel")
      }, _attrs))} data-v-4f393fd7><span class="live-online__dot" aria-hidden="true" data-v-4f393fd7></span><span data-v-4f393fd7>${ssrInterpolate(_ctx.$t("layout.presence.onlineCount", { count: unref(formatNumber)(unref(online)) }))}</span></span>`);
      else _push(`<!---->`);
    };
  }
});
var _sfc_setup = LiveOnlineBadge_vue_vue_type_script_setup_true_lang_default.setup;
LiveOnlineBadge_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/LiveOnlineBadge.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var LiveOnlineBadge_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(LiveOnlineBadge_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-4f393fd7"]]), { __name: "CommonLiveOnlineBadge" });

export { LiveOnlineBadge_default as L };
//# sourceMappingURL=LiveOnlineBadge-CFnYOPt_.mjs.map
