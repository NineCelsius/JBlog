import { az as useThemeRuntime, f as useState, aA as themeCacheVersion, aB as themeComponentRegistry, aC as themeComponentLoaders, _ as _plugin_vue_export_helper_default, aD as preloadLayoutTheme, aE as getThemeComponentCache, k as useRoute, aF as useSiteInfo, s as ssrRenderList$1, N as NuxtLink, T as Tooltip_default, x as components_default, u as useI18n, A as useSiteTimeZone, aG as formatRelativeDate, z as ContentImage_default, a9 as articlePath, X as formatNumber } from '../virtual/entry.mjs';
import { L as LiveOnlineBadge_default } from './LiveOnlineBadge-CFnYOPt_.mjs';
import { u as useApiLatency } from './useApiLatency-CU5mn2k7.mjs';
import { defineComponent, useAttrs, useSlots, shallowRef, computed, watch, onServerPrefetch, h, defineAsyncComponent, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, createCommentVNode, ref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderAttr, ssrRenderClass, ssrRenderComponent, ssrRenderStyle } from 'vue/server-renderer';

var ThemeLoadError_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ThemeLoadError",
  __ssrInlineRender: true,
  props: {
    snapshot: {},
    retry: { type: [Function, null] },
    retrying: { type: Boolean }
  },
  setup(__props) {
    const route = useRoute();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "theme-error-recovery" }, _attrs))} data-v-10b17766><section class="theme-component-error" role="alert" data-v-10b17766><p data-v-10b17766>${ssrInterpolate(__props.snapshot ? _ctx.$t("layout.themeError.readonly") : _ctx.$t("layout.themeError.failed"))}</p><div class="theme-error-recovery__actions" data-v-10b17766>`);
      if (__props.retry) _push(`<button type="button" class="btn-primary"${ssrIncludeBooleanAttr(__props.retrying) ? " disabled" : ""} data-v-10b17766>${ssrInterpolate(_ctx.$t("layout.themeError.retry"))}</button>`);
      else _push(`<!---->`);
      _push(`<a${ssrRenderAttr("href", unref(route).fullPath)} class="${ssrRenderClass(__props.retry ? "theme-error-recovery__reload" : "btn-primary")}" data-v-10b17766>${ssrInterpolate(_ctx.$t("layout.themeError.reload"))}</a></div></section>`);
      if (__props.snapshot) _push(`<div class="theme-static-content" data-v-10b17766>${__props.snapshot ?? ""}</div>`);
      else _push(`<!---->`);
      _push(`</section>`);
    };
  }
});
var _sfc_setup$6 = ThemeLoadError_vue_vue_type_script_setup_true_lang_default.setup;
ThemeLoadError_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/ThemeLoadError.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var ThemeLoadError_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ThemeLoadError_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-10b17766"]]), { __name: "CommonThemeLoadError" });
var PostCardMeta_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PostCardMeta",
  __ssrInlineRender: true,
  props: {
    post: {},
    hasCover: { type: Boolean }
  },
  setup(__props) {
    const tagStyles = Object.fromEntries([
      "emerald",
      "rose",
      "sky",
      "orange",
      "blue",
      "amber"
    ].map((c) => [c, {
      background: `var(--tag-${c}-bg)`,
      color: `var(--tag-${c}-text)`,
      borderColor: `var(--tag-${c}-border)`
    }]));
    function tagStyle(color) {
      return tagStyles[color] ?? tagStyles.blue;
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "post-item__footer" }, _attrs))} data-v-3b789be2><div class="post-item__tags" data-v-3b789be2><!--[-->`);
      ssrRenderList$1(__props.post.tags, (tag) => {
        _push(`<span class="tag-badge" style="${ssrRenderStyle(tagStyle(tag.color))}" data-v-3b789be2> # ${ssrInterpolate(tag.label)}</span>`);
      });
      _push(`<!--]--></div><div class="${ssrRenderClass([{ "post-item__meta-bottom--on-cover": __props.hasCover }, "post-item__meta-bottom"])}" data-v-3b789be2><span class="post-item__meta-item" data-v-3b789be2>${ssrInterpolate(__props.post.folder)}</span><span class="post-item__dot" data-v-3b789be2></span><span class="post-item__meta-item" data-v-3b789be2>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:clock",
        size: "12"
      }, null, _parent));
      _push(` ${ssrInterpolate(__props.post.readTime)} min</span><span class="post-item__meta-item" data-v-3b789be2>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:eye",
        size: "12"
      }, null, _parent));
      _push(` ${ssrInterpolate(("formatNumber" in _ctx ? _ctx.formatNumber : unref(formatNumber))(__props.post.views))}</span><span class="post-item__meta-item" data-v-3b789be2>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:heart",
        size: "12"
      }, null, _parent));
      _push(` ${ssrInterpolate(__props.post.likes)}</span><span class="post-item__meta-item" data-v-3b789be2>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:message-square",
        size: "12"
      }, null, _parent));
      _push(` ${ssrInterpolate(__props.post.comments)}</span></div></div>`);
    };
  }
});
var _sfc_setup$5 = PostCardMeta_vue_vue_type_script_setup_true_lang_default.setup;
PostCardMeta_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/blog/PostCardMeta.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var PostCardMeta_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PostCardMeta_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-3b789be2"]]), { __name: "BlogPostCardMeta" });
var PostCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PostCard",
  __ssrInlineRender: true,
  props: {
    post: {},
    priority: { type: Boolean }
  },
  setup(__props) {
    const props = __props;
    const coverError = ref(false);
    const { t } = useI18n();
    const timeZone = useSiteTimeZone();
    const formattedDate = computed(() => formatRelativeDate(props.post.date, t, timeZone.value));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonContentImage = ContentImage_default;
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      const _component_BlogPostCardMeta = PostCardMeta_default;
      _push(`<article${ssrRenderAttrs(mergeProps({ class: ["post-item", { "post-item--cover-error": unref(coverError) }] }, _attrs))} data-v-158c84ce>`);
      if (__props.post.cover) {
        _push(`<div class="post-item__cover-bg" data-v-158c84ce>`);
        _push(ssrRenderComponent(_component_CommonContentImage, {
          src: __props.post.cover,
          alt: _ctx.$t("article.postCard.coverAlt", { title: __props.post.title }),
          loading: "lazy",
          priority: __props.priority,
          format: "webp",
          width: "400",
          height: "155",
          sizes: "(min-width: 640px) 380px, 50vw",
          compact: "",
          onState: ($event) => coverError.value = $event === "error"
        }, null, _parent));
        _push(`</div>`);
      } else _push(`<!---->`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: ("articlePath" in _ctx ? _ctx.articlePath : unref(articlePath))(__props.post),
        class: "post-item__content"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="post-item__header" data-v-158c84ce${_scopeId}><div class="post-item__title-wrapper" data-v-158c84ce${_scopeId}>`);
            if (__props.post.pinned) {
              _push2(`<span class="post-item__pin" data-v-158c84ce${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:pin",
                size: "12"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(_ctx.$t("article.postCard.pinned"))}</span>`);
            } else _push2(`<!---->`);
            _push2(`<h2 class="post-item__title" data-v-158c84ce${_scopeId}><span class="${ssrRenderClass({ "post-item__title-highlight": !!__props.post.cover })}" data-v-158c84ce${_scopeId}>${ssrInterpolate(__props.post.title)}</span></h2></div><div class="post-item__date" data-v-158c84ce${_scopeId}>${ssrInterpolate(unref(formattedDate))}</div></div><p class="post-item__summary line-clamp-2" data-v-158c84ce${_scopeId}>${ssrInterpolate(__props.post.summary)}</p>`);
            _push2(ssrRenderComponent(_component_BlogPostCardMeta, {
              post: __props.post,
              "has-cover": !!__props.post.cover
            }, null, _parent2, _scopeId));
          } else return [
            createVNode("div", { class: "post-item__header" }, [createVNode("div", { class: "post-item__title-wrapper" }, [__props.post.pinned ? (openBlock(), createBlock("span", {
              key: 0,
              class: "post-item__pin"
            }, [createVNode(_component_Icon, {
              name: "lucide:pin",
              size: "12"
            }), createTextVNode(" " + toDisplayString(_ctx.$t("article.postCard.pinned")), 1)])) : createCommentVNode("", true), createVNode("h2", { class: "post-item__title" }, [createVNode("span", { class: { "post-item__title-highlight": !!__props.post.cover } }, toDisplayString(__props.post.title), 3)])]), createVNode("div", { class: "post-item__date" }, toDisplayString(unref(formattedDate)), 1)]),
            createVNode("p", { class: "post-item__summary line-clamp-2" }, toDisplayString(__props.post.summary), 1),
            createVNode(_component_BlogPostCardMeta, {
              post: __props.post,
              "has-cover": !!__props.post.cover
            }, null, 8, ["post", "has-cover"])
          ];
        }),
        _: 1
      }, _parent));
      _push(`</article>`);
    };
  }
});
var _sfc_setup$4 = PostCard_vue_vue_type_script_setup_true_lang_default.setup;
PostCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/blog/PostCard.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var PostCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PostCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-158c84ce"]]), { __name: "BlogPostCard" });
var DefaultPostCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  inheritAttrs: false,
  __name: "DefaultPostCard",
  __ssrInlineRender: true,
  props: {
    post: {},
    priority: { type: Boolean }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(PostCard_default, mergeProps(_ctx.$attrs, {
        post: __props.post,
        priority: __props.priority
      }, _attrs), null, _parent));
    };
  }
});
var _sfc_setup$3 = DefaultPostCard_vue_vue_type_script_setup_true_lang_default.setup;
DefaultPostCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/theme/DefaultPostCard.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var DefaultPostCard_default = Object.assign(DefaultPostCard_vue_vue_type_script_setup_true_lang_default, { __name: "ThemeDefaultPostCard" });
var StatusFooter_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "StatusFooter",
  __ssrInlineRender: true,
  setup(__props) {
    const { copyrightText, icp, footerLinks, poweredBy, siteStatus } = useSiteInfo();
    const { pingMs } = useApiLatency();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      const _component_CommonLiveOnlineBadge = LiveOnlineBadge_default;
      const _component_CommonTooltip = Tooltip_default;
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "site-footer" }, _attrs))} data-v-57b0d367><div class="footer__left" data-v-57b0d367><span class="footer__copyright" data-v-57b0d367>${ssrInterpolate(unref(copyrightText))}`);
      if (unref(icp)) _push(`<a class="footer__icp"${ssrRenderAttr("href", unref(icp).href)} target="_blank" rel="noopener noreferrer" data-v-57b0d367>${ssrInterpolate(unref(icp).number)}</a>`);
      else _push(`<!---->`);
      _push(`</span>`);
      if (unref(footerLinks).length) {
        _push(`<nav class="footer__links"${ssrRenderAttr("aria-label", _ctx.$t("layout.footer.linksLabel"))} data-v-57b0d367><!--[-->`);
        ssrRenderList$1(unref(footerLinks), (link) => {
          _push(`<!--[-->`);
          if (link.external) _push(`<a${ssrRenderAttr("href", link.href)}${ssrRenderAttr("target", link.newTab ? "_blank" : void 0)}${ssrRenderAttr("rel", link.newTab ? "noopener" : void 0)} data-v-57b0d367>${ssrInterpolate(link.label)}</a>`);
          else _push(ssrRenderComponent(_component_NuxtLink, { to: link.href }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(`${ssrInterpolate(link.label)}`);
              else return [createTextVNode(toDisplayString(link.label), 1)];
            }),
            _: 2
          }, _parent));
          _push(`<!--]-->`);
        });
        _push(`<!--]--></nav>`);
      } else _push(`<!---->`);
      _push(`</div><div class="footer__right" data-v-57b0d367><div class="footer__powered" data-v-57b0d367><span class="footer__powered-label" data-v-57b0d367>Powered by</span><!--[-->`);
      ssrRenderList$1(unref(poweredBy), (item, idx) => {
        _push(`<!--[-->`);
        if (idx > 0) _push(`<span class="footer__powered-amp" aria-hidden="true" data-v-57b0d367>&amp;</span>`);
        else _push(`<!---->`);
        _push(`<a${ssrRenderAttr("href", item.href)} class="footer__powered-link" target="_blank" rel="noopener" data-v-57b0d367>${ssrInterpolate(item.label)}</a><!--]-->`);
      });
      _push(`<!--]--></div><div class="footer__divider" aria-hidden="true" data-v-57b0d367></div>`);
      _push(ssrRenderComponent(_component_CommonLiveOnlineBadge, { class: "footer__online" }, null, _parent));
      _push(ssrRenderComponent(_component_CommonTooltip, {
        content: _ctx.$t("layout.footer.apiLatencyTip"),
        placement: "top"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="footer__status" role="status" tabindex="0" data-v-57b0d367${_scopeId}>`);
            if (unref(pingMs) !== null) {
              _push2(`<span class="footer__ping" data-v-57b0d367${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:activity",
                size: "12"
              }, null, _parent2, _scopeId));
              _push2(` API ${ssrInterpolate(unref(pingMs))} ms</span>`);
            } else _push2(`<!---->`);
            _push2(`<span class="footer__dot" data-v-57b0d367${_scopeId}></span><span class="footer__operational" data-v-57b0d367${_scopeId}>${ssrInterpolate(unref(siteStatus).statusText)}</span></div>`);
          } else return [createVNode("div", {
            class: "footer__status",
            role: "status",
            tabindex: "0"
          }, [
            unref(pingMs) !== null ? (openBlock(), createBlock("span", {
              key: 0,
              class: "footer__ping"
            }, [createVNode(_component_Icon, {
              name: "lucide:activity",
              size: "12"
            }), createTextVNode(" API " + toDisplayString(unref(pingMs)) + " ms", 1)])) : createCommentVNode("", true),
            createVNode("span", { class: "footer__dot" }),
            createVNode("span", { class: "footer__operational" }, toDisplayString(unref(siteStatus).statusText), 1)
          ])];
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
    };
  }
});
var _sfc_setup$2 = StatusFooter_vue_vue_type_script_setup_true_lang_default.setup;
StatusFooter_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/layout/StatusFooter.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var StatusFooter_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(StatusFooter_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-57b0d367"]]), { __name: "LayoutStatusFooter" });
var DefaultStatusFooter_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "DefaultStatusFooter",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(StatusFooter_default, _attrs, null, _parent));
    };
  }
});
var _sfc_setup$1 = DefaultStatusFooter_vue_vue_type_script_setup_true_lang_default.setup;
DefaultStatusFooter_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/theme/DefaultStatusFooter.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var HOST_DEFAULT_COMPONENTS = {
  PostCard: DefaultPostCard_default,
  StatusFooter: Object.assign(DefaultStatusFooter_vue_vue_type_script_setup_true_lang_default, { __name: "ThemeDefaultStatusFooter" })
};
var runtimeCaches = /* @__PURE__ */ new WeakMap();
function getRuntimeCaches(cache) {
  if (!runtimeCaches.has(cache)) runtimeCaches.set(cache, {
    loading: /* @__PURE__ */ new Map(),
    wrappers: /* @__PURE__ */ new Map()
  });
  return runtimeCaches.get(cache);
}
function resolveThemeComponent(themeName, componentName) {
  const entry = themeComponentRegistry[themeName]?.[componentName];
  const loader = themeComponentLoaders[themeName]?.[componentName];
  if (entry && loader) return {
    cacheKey: `${entry.sourceTheme}:${componentName}`,
    loader
  };
  const hostDefault = HOST_DEFAULT_COMPONENTS[componentName];
  if (hostDefault) return {
    cacheKey: `host:${componentName}`,
    loader: async () => ({ default: hostDefault }),
    component: hostDefault
  };
  return null;
}
async function loadThemeComponent(cacheKey, loader, themeComponentCache) {
  const loadingTaskCache = getRuntimeCaches(themeComponentCache).loading;
  const preloaded = themeComponentCache.get(cacheKey);
  if (preloaded) return preloaded;
  const loading = loadingTaskCache.get(cacheKey);
  if (loading) return loading;
  const task = loader().then((module) => {
    const component = module.default ?? null;
    if (component) themeComponentCache.set(cacheKey, component);
    return component;
  }).finally(() => {
    loadingTaskCache.delete(cacheKey);
  });
  loadingTaskCache.set(cacheKey, task);
  return task;
}
function getAsyncComponent(cacheKey, loader, themeComponentCache) {
  const asyncComponentCache = getRuntimeCaches(themeComponentCache).wrappers;
  if (!asyncComponentCache.has(cacheKey)) asyncComponentCache.set(cacheKey, defineAsyncComponent({
    errorComponent: ThemeLoadError_default,
    timeout: 8e3,
    loader: async () => {
      try {
        return await loadThemeComponent(cacheKey, loader, themeComponentCache) ?? ThemeLoadError_default;
      } catch {
        return ThemeLoadError_default;
      }
    }
  }));
  return asyncComponentCache.get(cacheKey) ?? null;
}
var _sfc_main = defineComponent({
  name: "ThemeComponent",
  inheritAttrs: false,
  props: { name: {
    type: String,
    required: true
  } },
  setup(props) {
    const themeComponentCache = getThemeComponentCache();
    const attrs = useAttrs();
    const slots = useSlots();
    const { currentTheme } = useThemeRuntime();
    const startupContent = useState("theme-startup-content", () => null);
    const startupError = useState("theme-startup-error", () => null);
    const displayedComponent = shallowRef(null);
    const displayedCacheKey = shallowRef(null);
    const retrying = shallowRef(false);
    const targetComponent = computed(() => resolveThemeComponent(currentTheme.value, props.name));
    let activeRequestId = 0;
    async function syncDisplayedComponent() {
      const requestId = ++activeRequestId;
      const resolved = targetComponent.value;
      if (!resolved) {
        displayedComponent.value = props.name === "RootLayout" ? ThemeLoadError_default : null;
        displayedCacheKey.value = null;
        return;
      }
      if (displayedCacheKey.value === resolved.cacheKey && displayedComponent.value) return;
      const preloaded = resolved.component ?? themeComponentCache.get(resolved.cacheKey);
      if (preloaded) {
        if (props.name === "RootLayout") startupContent.value = null;
        displayedComponent.value = preloaded;
        displayedCacheKey.value = resolved.cacheKey;
        return;
      }
      if (!Boolean(displayedComponent.value)) {
        displayedComponent.value = getAsyncComponent(resolved.cacheKey, resolved.loader, themeComponentCache);
        displayedCacheKey.value = resolved.cacheKey;
      }
      try {
        const loaded = await loadThemeComponent(resolved.cacheKey, resolved.loader, themeComponentCache);
        if (!loaded || requestId !== activeRequestId) return;
        displayedComponent.value = loaded;
        displayedCacheKey.value = resolved.cacheKey;
      } catch {
        if (requestId !== activeRequestId) return;
        displayedComponent.value = ThemeLoadError_default;
        displayedCacheKey.value = null;
      }
    }
    async function retryThemeLoad() {
      if (retrying.value) return;
      retrying.value = true;
      try {
        await preloadLayoutTheme(currentTheme.value);
        startupError.value = null;
        await syncDisplayedComponent();
      } catch {
        startupError.value = "layout.themeError.failed";
      } finally {
        retrying.value = false;
      }
    }
    watch([
      () => currentTheme.value,
      () => props.name,
      themeCacheVersion
    ], () => {
      syncDisplayedComponent();
    }, { immediate: true });
    onServerPrefetch(syncDisplayedComponent);
    return () => {
      if (!displayedComponent.value) return null;
      if (displayedComponent.value === ThemeLoadError_default && props.name === "ThemeAccessory" && startupContent.value) return null;
      const errorProps = displayedComponent.value === ThemeLoadError_default ? {
        ...props.name === "RootLayout" ? { snapshot: startupContent.value } : {},
        retry: retryThemeLoad,
        retrying: retrying.value
      } : {};
      return h(displayedComponent.value, {
        ...attrs,
        ...errorProps
      }, slots);
    };
  }
});
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ThemeComponent.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ThemeComponent_default = Object.assign(_sfc_main, { __name: "ThemeComponent" });

export { ThemeComponent_default as T };
//# sourceMappingURL=ThemeComponent-B2167uAZ.mjs.map
