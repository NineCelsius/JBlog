import { _ as _plugin_vue_export_helper_default, a0 as useSiteSettings, k as useRoute, av as useAppearanceSettings } from '../virtual/entry.mjs';
import { T as ThemeComponent_default } from './ThemeComponent-B2167uAZ.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { S as SiteAnnouncement_default } from './SiteAnnouncement-s3xCe6YK.mjs';
import { t as RootLayoutTopbar_default } from './RootLayoutTopbar-IIfnwHRo.mjs';
import { t as RootLayoutHero_default } from './RootLayoutHero-DxV4qn2m.mjs';
import { defineComponent, computed, ref, watch, mergeProps, unref, withCtx, createVNode, renderSlot, withDirectives, vShow, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot, ssrRenderStyle, ssrRenderClass } from 'vue/server-renderer';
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
import './LiveOnlineBadge-CFnYOPt_.mjs';
import './useApiLatency-CU5mn2k7.mjs';
import './scrollRoot-CUX1I2dM.mjs';
import './useScrollProgress-DUwQDofy.mjs';
import './useNavItems-C27MRx3i.mjs';
import './useLoginDrawer-D_vXOOgP.mjs';
import '@vueuse/core';

var RootLayout_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "RootLayout",
  __ssrInlineRender: true,
  setup(__props) {
    const { settings: siteSettings } = useSiteSettings();
    const route = useRoute();
    const { sidebarAnimationClass } = useAppearanceSettings();
    const isHomePage = computed(() => route.path === "/" || route.path === "/moments");
    const scrollbarRef = ref(null);
    const isScrolled = ref(false);
    const scrollProgress = ref(0);
    const scrollY = ref(0);
    const isHeroVisible = computed(() => isHomePage.value && scrollY.value < 100);
    const showProgress = computed(() => scrollProgress.value > 0);
    const displayProgress = computed(() => Math.round(scrollProgress.value));
    const progressClicked = ref(false);
    function scrollToTop() {
      scrollbarRef.value?.scrollToTop(true);
    }
    function onProgressClick() {
      progressClicked.value = true;
      scrollToTop();
    }
    watch(showProgress, (val) => {
      if (!val) progressClicked.value = false;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_CommonSiteAnnouncement = SiteAnnouncement_default;
      const _component_ThemeComponent = ThemeComponent_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "page-root theme-aurora" }, _attrs))} data-v-afd6c545>`);
      _push(ssrRenderComponent(RootLayoutTopbar_default, {
        "is-scrolled": unref(isScrolled),
        "is-hero-visible": unref(isHeroVisible),
        "show-progress": unref(showProgress),
        "progress-clicked": unref(progressClicked),
        "display-progress": unref(displayProgress),
        onProgressClick
      }, null, _parent));
      _push(ssrRenderComponent(_component_CommonCustomScrollbar, {
        ref_key: "scrollbarRef",
        ref: scrollbarRef,
        "show-back-to-top": false,
        class: "aurora-scroll-area",
        "viewport-class": "aurora-scroll-viewport"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(RootLayoutHero_default, {
              "scroll-y": unref(scrollY),
              viewport: unref(scrollbarRef)?.viewport ?? null
            }, null, _parent2, _scopeId));
            _push2(`<div class="aurora-body" data-v-afd6c545${_scopeId}><main id="main-content" class="aurora-main" tabindex="-1" data-v-afd6c545${_scopeId}><div class="main-content" data-v-afd6c545${_scopeId}>`);
            _push2(ssrRenderComponent(_component_CommonSiteAnnouncement, {
              content: unref(siteSettings).announcement,
              date: unref(siteSettings).announcementUpdatedAt
            }, null, _parent2, _scopeId));
            ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
            _push2(`</div></main><aside class="aurora-aside" style="${ssrRenderStyle(unref(route).meta.rightSidebar !== false ? null : { display: "none" })}" data-v-afd6c545${_scopeId}>`);
            _push2(ssrRenderComponent(_component_CommonCustomScrollbar, {
              "show-back-to-top": false,
              class: "aurora-aside__scroll",
              "viewport-class": "aurora-aside__viewport"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) _push3(`<div id="right-sidebar-target" class="${ssrRenderClass(unref(sidebarAnimationClass))}" data-v-afd6c545${_scopeId2}></div>`);
                else return [createVNode("div", {
                  id: "right-sidebar-target",
                  class: unref(sidebarAnimationClass)
                }, null, 2)];
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</aside></div><footer class="aurora-footer" data-v-afd6c545${_scopeId}>`);
            _push2(ssrRenderComponent(_component_ThemeComponent, { name: "StatusFooter" }, null, _parent2, _scopeId));
            _push2(`</footer>`);
          } else return [
            createVNode(RootLayoutHero_default, {
              "scroll-y": unref(scrollY),
              viewport: unref(scrollbarRef)?.viewport ?? null
            }, null, 8, ["scroll-y", "viewport"]),
            createVNode("div", { class: "aurora-body" }, [createVNode("main", {
              id: "main-content",
              class: "aurora-main",
              tabindex: "-1"
            }, [createVNode("div", { class: "main-content" }, [createVNode(_component_CommonSiteAnnouncement, {
              content: unref(siteSettings).announcement,
              date: unref(siteSettings).announcementUpdatedAt
            }, null, 8, ["content", "date"]), renderSlot(_ctx.$slots, "default", {}, void 0, true)])]), withDirectives(createVNode("aside", { class: "aurora-aside" }, [createVNode(_component_CommonCustomScrollbar, {
              "show-back-to-top": false,
              class: "aurora-aside__scroll",
              "viewport-class": "aurora-aside__viewport"
            }, {
              default: withCtx(() => [createVNode("div", {
                id: "right-sidebar-target",
                class: unref(sidebarAnimationClass)
              }, null, 2)]),
              _: 1
            })], 512), [[vShow, unref(route).meta.rightSidebar !== false]])]),
            createVNode("footer", { class: "aurora-footer" }, [createVNode(_component_ThemeComponent, { name: "StatusFooter" })])
          ];
        }),
        _: 3
      }, _parent));
      _push(`</div>`);
    };
  }
});
var _sfc_setup = RootLayout_vue_vue_type_script_setup_true_lang_default.setup;
RootLayout_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../themes/aurora/app/components/RootLayout.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var RootLayout_default = /* @__PURE__ */ _plugin_vue_export_helper_default(RootLayout_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-afd6c545"]]);

export { RootLayout_default as default };
//# sourceMappingURL=RootLayout-M-2cPXIl.mjs.map
