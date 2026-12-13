import { a0 as useSiteSettings, aV as buildNavItems, _ as _plugin_vue_export_helper_default, aP as useTheme, aQ as useColorMode, aW as COLOR_MODE_LABELS, C as ClientOnly, x as components_default, av as useAppearanceSettings } from '../virtual/entry.mjs';
import { computed, defineComponent, mergeProps, unref, withCtx, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';

var ThemeSwitcher_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ThemeSwitcher",
  __ssrInlineRender: true,
  setup(__props) {
    const { currentPreference} = useTheme();
    const colorMode = useColorMode();
    const effectiveMode = computed(() => colorMode.value === "dark" ? "dark" : "light");
    computed(() => effectiveMode.value === "dark" ? "light" : "dark");
    computed(() => effectiveMode.value === "dark" ? "lucide:moon" : "lucide:sun");
    const label = computed(() => COLOR_MODE_LABELS[currentPreference.value]);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = ClientOnly;
      const _component_Icon = components_default;
      _push(`<button${ssrRenderAttrs(mergeProps({
        type: "button",
        class: "theme-switcher",
        "aria-label": _ctx.$t("article.themeSwitcher.label", { current: unref(label) })
      }, _attrs))} data-v-b86533e9>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, { fallback: withCtx((_, _push2, _parent2, _scopeId) => {
        if (_push2) _push2(ssrRenderComponent(_component_Icon, {
          name: "lucide:moon",
          size: "18"
        }, null, _parent2, _scopeId));
        else return [createVNode(_component_Icon, {
          name: "lucide:moon",
          size: "18"
        })];
      }) }, _parent));
      _push(`</button>`);
    };
  }
});
var _sfc_setup$1 = ThemeSwitcher_vue_vue_type_script_setup_true_lang_default.setup;
ThemeSwitcher_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/blog/ThemeSwitcher.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ThemeSwitcher_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ThemeSwitcher_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b86533e9"]]), { __name: "BlogThemeSwitcher" });
var AppearanceEntry_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "AppearanceEntry",
  __ssrInlineRender: true,
  setup(__props) {
    const { isDrawerOpen} = useAppearanceSettings();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<button${ssrRenderAttrs(mergeProps({
        class: ["appearance-fab", { "appearance-fab--open": unref(isDrawerOpen) }],
        type: "button",
        "aria-label": _ctx.$t("article.appearanceEntry.label"),
        "aria-haspopup": "dialog",
        "data-focus-key": "appearance",
        "aria-expanded": unref(isDrawerOpen)
      }, _attrs))} data-v-8c448bbe>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:settings",
        size: "18",
        class: "appearance-fab__icon"
      }, null, _parent));
      _push(`</button>`);
    };
  }
});
var _sfc_setup = AppearanceEntry_vue_vue_type_script_setup_true_lang_default.setup;
AppearanceEntry_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/blog/AppearanceEntry.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var AppearanceEntry_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(AppearanceEntry_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-8c448bbe"]]), { __name: "BlogAppearanceEntry" });
function useNavItems() {
  const { settings } = useSiteSettings();
  const navItems = computed(() => buildNavItems(settings.value.navigation));
  return {
    navItems,
    mobileNavItems: computed(() => navItems.value.filter((item) => !item.desktopOnly))
  };
}

export { AppearanceEntry_default as A, ThemeSwitcher_default as T, useNavItems as u };
//# sourceMappingURL=useNavItems-C27MRx3i.mjs.map
