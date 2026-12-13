import { y as __exportAll, _ as _plugin_vue_export_helper_default, L as useMotionPreference, a0 as useSiteSettings, k as useRoute, x as components_default, aX as appDiagnostics } from '../virtual/entry.mjs';
import { r as resolveScrollRoot } from './scrollRoot-CUX1I2dM.mjs';
import { defineComponent, ref, computed, watch, unref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderAttr, ssrRenderComponent } from 'vue/server-renderer';
import { useDocumentVisibility } from '@vueuse/core';
import 'node:module';
import 'node:buffer';
import 'node:http';
import 'node:https';
import 'node:zlib';
import 'node:stream';
import 'node:util';
import 'node:url';
import 'node:net';
import 'node:fs';
import 'node:path';
import '../nitro/nitro.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:events';
import 'node:crypto';
import 'consola';
import 'vue-router';
import 'markdown-it';
import 'isomorphic-dompurify';
import 'node:async_hooks';
import '@iconify/utils';
import 'sitemapd/parse';
import 'ipx';

var setInterval = (() => {
  appDiagnostics.NUXT_E1004();
});
var RootLayoutHero_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "RootLayoutHero",
  __ssrInlineRender: true,
  props: {
    scrollY: {},
    viewport: {}
  },
  setup(__props) {
    const props = __props;
    const { reducedMotion } = useMotionPreference();
    const documentVisibility = useDocumentVisibility();
    const { settings: siteSettings } = useSiteSettings();
    const route = useRoute();
    const heroRef = ref(null);
    const heroOnscreen = ref(true);
    const rotationEnabled = ref(false);
    const rotationError = ref(false);
    let heroObserver;
    const isHomePage = computed(() => route.path === "/" || route.path === "/moments");
    const heroImages = [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2670",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=2670",
      "https://images.unsplash.com/photo-1434725039720-abb26ce89892?auto=format&fit=crop&q=80&w=2670",
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=2670"
    ];
    const currentImageIndex = ref(0);
    const currentHeroImage = computed(() => heroImages[currentImageIndex.value]);
    let imageTimer = null;
    function stopImageRotation() {
      if (imageTimer) clearInterval(imageTimer);
      imageTimer = null;
    }
    function startImageRotation() {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      rotationError.value = false;
      imageTimer = setInterval();
    }
    watch([
      rotationEnabled,
      reducedMotion,
      documentVisibility,
      heroOnscreen,
      isHomePage
    ], () => {
      stopImageRotation();
      if (rotationEnabled.value && !reducedMotion.value && documentVisibility.value === "visible" && heroOnscreen.value && isHomePage.value) startImageRotation();
    });
    watch(reducedMotion, (reduced) => {
      if (reduced) rotationEnabled.value = false;
    });
    function observeHero() {
      heroObserver?.disconnect();
      if (!heroRef.value) return;
      heroObserver = new IntersectionObserver(([entry]) => {
        heroOnscreen.value = !!entry?.isIntersecting;
      }, { root: resolveScrollRoot(heroRef.value.parentElement) });
      heroObserver.observe(heroRef.value);
    }
    watch([heroRef, () => props.viewport], observeHero, { flush: "post" });
    const heroParallaxStyle = computed(() => ({ transform: `translateY(${reducedMotion.value || !heroOnscreen.value ? 0 : Math.min(props.scrollY, 500) * 0.15}px)` }));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      if (unref(isHomePage)) {
        _push(`<section${ssrRenderAttrs(mergeProps({
          ref_key: "heroRef",
          ref: heroRef,
          class: "aurora-hero"
        }, _attrs))} data-v-7a8569ee><div class="aurora-hero__bg-container" data-v-7a8569ee><div class="aurora-hero__bg" style="${ssrRenderStyle({
          ...unref(heroParallaxStyle),
          backgroundImage: `url(${unref(currentHeroImage)})`
        })}" data-v-7a8569ee></div><div class="aurora-hero__overlay" data-v-7a8569ee></div></div><div class="aurora-hero__inner" data-v-7a8569ee><p class="aurora-hero__title" data-v-7a8569ee>${ssrInterpolate(unref(siteSettings).name)}</p><p class="aurora-hero__subtitle" data-v-7a8569ee>${ssrInterpolate(unref(siteSettings).description)}</p></div><button class="aurora-hero__play" type="button"${ssrIncludeBooleanAttr(unref(reducedMotion)) ? " disabled" : ""}${ssrRenderAttr("aria-pressed", unref(rotationEnabled))} data-v-7a8569ee>`);
        if (unref(rotationEnabled)) _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:pause",
          size: "15"
        }, null, _parent));
        else _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:play",
          size: "15"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t(unref(reducedMotion) ? "theme.aurora.hero.staticBackground" : unref(rotationError) ? "theme.aurora.hero.retryRotation" : unref(rotationEnabled) ? "theme.aurora.hero.pauseBackground" : "theme.aurora.hero.playBackground"))}</button></section>`);
      } else _push(`<!---->`);
    };
  }
});
var RootLayoutHero_exports = /* @__PURE__ */ __exportAll({ default: () => RootLayoutHero_default });
var _sfc_setup = RootLayoutHero_vue_vue_type_script_setup_true_lang_default.setup;
RootLayoutHero_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../themes/aurora/app/components/RootLayoutHero.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var RootLayoutHero_default = /* @__PURE__ */ _plugin_vue_export_helper_default(RootLayoutHero_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-7a8569ee"]]);

export { RootLayoutHero_exports as n, RootLayoutHero_default as t };
//# sourceMappingURL=RootLayoutHero-DxV4qn2m.mjs.map
