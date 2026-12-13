import { _ as _plugin_vue_export_helper_default, k as useRoute, ay as usePostMetadata, x as components_default, aO as mockPostTabs, aM as SearchBox_default, a0 as useSiteSettings, K as useSiteUrl, u as useI18n, aK as useDefaultShareImage, w as usePageSeo, ao as useJsonLd, aL as socialProfiles, c as useRouter, d as useNuxtApp, o as onBeforeRouteLeave, aw as isNavigationFailure, ax as NavigationFailureType, q as navigateTo, T as Tooltip_default, s as ssrRenderList$1, N as NuxtLink } from '../virtual/entry.mjs';
import { C as ContextDrawer_default } from './ContextDrawer-CaFXIBxE.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { u as useRelMeLinks } from './useRelMeLinks-D28OQHUM.mjs';
import { u as useSetupStatus, a as useDevPreview } from './useDevPreview-B-o3DsCk.mjs';
import { P as PageFrame_default } from './PageFrame-DQ7VBdN0.mjs';
import { T as ThemeSidebarPortal_default, R as RightSidebar_default } from './RightSidebar-B-N1roQF.mjs';
import { u as usePostList, P as PostCardList_default, r as readPostListQuery, w as writePostListQuery, p as postTagPath, b as postCategoryPath } from './usePostList-VM8YIvCB.mjs';
import { P as PostTabs_default } from './PostTabs-B_zfUhyh.mjs';
import { defineComponent, shallowRef, withAsyncContext, computed, watch, inject, mergeProps, withCtx, unref, createVNode, toDisplayString, openBlock, createBlock, createTextVNode, createCommentVNode, isRef, ref, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderAttrs, ssrRenderTeleport, ssrRenderClass, ssrRenderStyle } from 'vue/server-renderer';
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
import './useModalFocus-C_X7mrXZ.mjs';
import './settings-BdavWLD5.mjs';
import './scrollRoot-CUX1I2dM.mjs';
import './ThemeComponent-B2167uAZ.mjs';
import './LiveOnlineBadge-CFnYOPt_.mjs';
import './useApiLatency-CU5mn2k7.mjs';
import './CustomScrollbar-B6XYqV-0.mjs';
import './useScrollProgress-DUwQDofy.mjs';
import './useFooterExpand-MpgqetSj.mjs';
import './useEntranceMotion-DKvIW9Cm.mjs';

var TagCloudCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TagCloudCard",
  __ssrInlineRender: true,
  props: {
    tags: {},
    activeTag: { default: null },
    limit: { default: 14 }
  },
  emits: ["select"],
  setup(__props) {
    const props = __props;
    const isExpanded = ref(false);
    const hasMore = computed(() => props.tags.length > props.limit);
    watch(() => props.activeTag, (tag) => {
      if (!tag) return;
      if (props.tags.findIndex((item) => item.name === tag) >= props.limit) isExpanded.value = true;
    }, { immediate: true });
    const displayedTags = computed(() => {
      if (isExpanded.value || !hasMore.value) return props.tags;
      return props.tags.slice(0, props.limit);
    });
    const remainingCount = computed(() => Math.max(0, props.tags.length - props.limit));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_NuxtLink = NuxtLink;
      const _component_CommonTooltip = Tooltip_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "card tag-cloud-card" }, _attrs))} data-v-19d8d6f4><div class="tag-cloud-card__header" data-v-19d8d6f4><h2 class="tag-cloud-card__title" data-v-19d8d6f4>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:hash",
        size: "16"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("layout.sidebar.tags.title"))}</h2><span class="tag-cloud-card__count text-xs" data-v-19d8d6f4>${ssrInterpolate(_ctx.$t("layout.sidebar.tags.count", { count: __props.tags.length }))}</span></div><div class="tag-cloud-card__tags" role="group"${ssrRenderAttr("aria-label", _ctx.$t("layout.sidebar.tags.groupLabel"))} data-v-19d8d6f4><!--[-->`);
      ssrRenderList$1(displayedTags.value, (tag) => {
        _push(`<div class="${ssrRenderClass([{ "is-active": __props.activeTag === tag.name }, "tag-cloud-card__tag"])}" data-v-19d8d6f4>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(postTagPath)(tag.name),
          class: "tag-cloud-card__link"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`<span class="tag-cloud-card__hash" aria-hidden="true" style="${ssrRenderStyle({ color: tag.color })}" data-v-19d8d6f4${_scopeId}>#</span> ${ssrInterpolate(tag.name)} <span class="tag-cloud-card__tag-count" data-v-19d8d6f4${_scopeId}>${ssrInterpolate(tag.count)}</span>`);
            else return [
              createVNode("span", {
                class: "tag-cloud-card__hash",
                "aria-hidden": "true",
                style: { color: tag.color }
              }, "#", 4),
              createTextVNode(" " + toDisplayString(tag.name) + " ", 1),
              createVNode("span", { class: "tag-cloud-card__tag-count" }, toDisplayString(tag.count), 1)
            ];
          }),
          _: 2
        }, _parent));
        _push(ssrRenderComponent(_component_CommonTooltip, { content: _ctx.$t("layout.sidebar.tags.filter", { name: tag.name }) }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<button type="button" class="tag-cloud-card__filter"${ssrRenderAttr("aria-label", _ctx.$t("layout.sidebar.tags.filter", { name: tag.name }))}${ssrRenderAttr("aria-pressed", __props.activeTag === tag.name)} data-v-19d8d6f4${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:list-filter",
                size: "13",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(`</button>`);
            } else return [createVNode("button", {
              type: "button",
              class: "tag-cloud-card__filter",
              "aria-label": _ctx.$t("layout.sidebar.tags.filter", { name: tag.name }),
              "aria-pressed": __props.activeTag === tag.name,
              onClick: ($event) => _ctx.$emit("select", tag.name)
            }, [createVNode(_component_Icon, {
              name: "lucide:list-filter",
              size: "13",
              "aria-hidden": "true"
            })], 8, [
              "aria-label",
              "aria-pressed",
              "onClick"
            ])];
          }),
          _: 2
        }, _parent));
        _push(`</div>`);
      });
      _push(`<!--]--></div>`);
      if (hasMore.value) {
        _push(`<div class="tag-cloud-card__footer" data-v-19d8d6f4><button type="button" class="tag-cloud-card__toggle"${ssrRenderAttr("aria-expanded", isExpanded.value)} data-v-19d8d6f4><span data-v-19d8d6f4>${ssrInterpolate(isExpanded.value ? _ctx.$t("layout.sidebar.tags.collapse") : _ctx.$t("layout.sidebar.tags.expand", { count: remainingCount.value }))}</span>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: isExpanded.value ? "lucide:chevron-up" : "lucide:chevron-down",
          size: "14",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`</button></div>`);
      } else _push(`<!---->`);
      if (!__props.tags.length) _push(`<p class="tag-cloud-card__empty" data-v-19d8d6f4>${ssrInterpolate(_ctx.$t("layout.sidebar.tags.empty"))}</p>`);
      else _push(`<!---->`);
      _push(`</section>`);
    };
  }
});
var _sfc_setup$6 = TagCloudCard_vue_vue_type_script_setup_true_lang_default.setup;
TagCloudCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sidebar/TagCloudCard.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var TagCloudCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TagCloudCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-19d8d6f4"]]), { __name: "SidebarTagCloudCard" });
var CategoryCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "CategoryCard",
  __ssrInlineRender: true,
  props: {
    categories: {},
    activeCategory: {}
  },
  emits: ["select"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_NuxtLink = NuxtLink;
      const _component_CommonTooltip = Tooltip_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "card category-card" }, _attrs))} data-v-0f222b3d><div class="category-card__header" data-v-0f222b3d><h2 class="category-card__title" data-v-0f222b3d>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:folder-open",
        size: "16"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("layout.sidebar.category.title"))}</h2></div><ul class="category-card__list" data-v-0f222b3d><!--[-->`);
      ssrRenderList$1(__props.categories, (cat) => {
        _push(`<li class="category-card__row" data-v-0f222b3d>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(postCategoryPath)(cat.name),
          class: ["category-card__item", { "is-active": __props.activeCategory === cat.name }]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="category-card__left" data-v-0f222b3d${_scopeId}><span class="category-card__icon" style="${ssrRenderStyle({
                color: cat.iconColor,
                background: cat.iconBg
              })}" data-v-0f222b3d${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: cat.icon,
                size: "16"
              }, null, _parent2, _scopeId));
              _push2(`</span><span class="font-medium text-sm" data-v-0f222b3d${_scopeId}>${ssrInterpolate(cat.name)}</span></div><div class="category-card__right" data-v-0f222b3d${_scopeId}><span class="category-card__badge" data-v-0f222b3d${_scopeId}>${ssrInterpolate(cat.count)}</span>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:chevron-right",
                size: "14",
                class: "category-card__arrow"
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            } else return [createVNode("div", { class: "category-card__left" }, [createVNode("span", {
              class: "category-card__icon",
              style: {
                color: cat.iconColor,
                background: cat.iconBg
              }
            }, [createVNode(_component_Icon, {
              name: cat.icon,
              size: "16"
            }, null, 8, ["name"])], 4), createVNode("span", { class: "font-medium text-sm" }, toDisplayString(cat.name), 1)]), createVNode("div", { class: "category-card__right" }, [createVNode("span", { class: "category-card__badge" }, toDisplayString(cat.count), 1), createVNode(_component_Icon, {
              name: "lucide:chevron-right",
              size: "14",
              class: "category-card__arrow"
            })])];
          }),
          _: 2
        }, _parent));
        _push(ssrRenderComponent(_component_CommonTooltip, { content: _ctx.$t("layout.sidebar.category.filter", { name: cat.name }) }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<button type="button" class="category-card__filter"${ssrRenderAttr("aria-label", _ctx.$t("layout.sidebar.category.filter", { name: cat.name }))}${ssrRenderAttr("aria-pressed", __props.activeCategory === cat.name)} data-v-0f222b3d${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:list-filter",
                size: "15",
                "aria-hidden": "true"
              }, null, _parent2, _scopeId));
              _push2(`</button>`);
            } else return [createVNode("button", {
              type: "button",
              class: "category-card__filter",
              "aria-label": _ctx.$t("layout.sidebar.category.filter", { name: cat.name }),
              "aria-pressed": __props.activeCategory === cat.name,
              onClick: ($event) => _ctx.$emit("select", cat.name)
            }, [createVNode(_component_Icon, {
              name: "lucide:list-filter",
              size: "15",
              "aria-hidden": "true"
            })], 8, [
              "aria-label",
              "aria-pressed",
              "onClick"
            ])];
          }),
          _: 2
        }, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--></ul>`);
      if (!__props.categories.length) _push(`<p class="text-sm text-soft" data-v-0f222b3d>${ssrInterpolate(_ctx.$t("layout.sidebar.category.empty"))}</p>`);
      else _push(`<!---->`);
      _push(`</section>`);
    };
  }
});
var _sfc_setup$5 = CategoryCard_vue_vue_type_script_setup_true_lang_default.setup;
CategoryCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sidebar/CategoryCard.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var CategoryCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(CategoryCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-0f222b3d"]]), { __name: "SidebarCategoryCard" });
var PostFilters_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PostFilters",
  __ssrInlineRender: true,
  props: {
    tags: {},
    categories: {},
    available: { type: Boolean },
    pending: { type: Boolean },
    error: { type: Boolean },
    activeTag: {},
    activeCategory: {}
  },
  emits: [
    "retry",
    "select-tag",
    "select-category"
  ],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_SidebarTagCloudCard = TagCloudCard_default;
      const _component_SidebarCategoryCard = CategoryCard_default;
      _push(`<!--[-->`);
      if (__props.pending || __props.error) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        class: "card",
        compact: "",
        pending: __props.pending,
        title: _ctx.$t("layout.sidebar.filters.unavailable"),
        description: __props.available ? _ctx.$t("layout.sidebar.filters.stale") : void 0,
        onRetry: ($event) => _ctx.$emit("retry")
      }, null, _parent));
      else _push(`<!---->`);
      if (__props.available) {
        _push(`<!--[-->`);
        _push(ssrRenderComponent(_component_SidebarTagCloudCard, {
          tags: __props.tags,
          "active-tag": __props.activeTag,
          onSelect: ($event) => _ctx.$emit("select-tag", $event)
        }, null, _parent));
        _push(ssrRenderComponent(_component_SidebarCategoryCard, {
          categories: __props.categories,
          "active-category": __props.activeCategory,
          onSelect: ($event) => _ctx.$emit("select-category", $event)
        }, null, _parent));
        _push(`<!--]-->`);
      } else _push(`<!---->`);
      _push(`<!--]-->`);
    };
  }
});
var _sfc_setup$4 = PostFilters_vue_vue_type_script_setup_true_lang_default.setup;
PostFilters_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sidebar/PostFilters.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var PostFilters_default = Object.assign(PostFilters_vue_vue_type_script_setup_true_lang_default, { __name: "SidebarPostFilters" });
var SubscribeCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "SubscribeCard",
  __ssrInlineRender: true,
  props: { embedded: {
    type: Boolean,
    default: false
  } },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: ["card subscribe-card", { "subscribe-card--embedded": __props.embedded }] }, _attrs))} data-v-32d1b90b><div class="subscribe-card__decor" data-v-32d1b90b></div><div class="subscribe-card__content" data-v-32d1b90b><h3 class="subscribe-card__title" data-v-32d1b90b><span class="subscribe-card__icon" data-v-32d1b90b>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:rss",
        size: "16",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`</span> ${ssrInterpolate(_ctx.$t("article.subscribe.title"))}</h3><p class="subscribe-card__desc" data-v-32d1b90b>${ssrInterpolate(_ctx.$t("article.subscribe.description"))}</p><a href="/rss.xml" type="application/rss+xml" class="subscribe-card__button btn-primary" aria-haspopup="dialog" data-v-32d1b90b>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:rss",
        size: "16",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`<span data-v-32d1b90b>${ssrInterpolate(_ctx.$t("article.subscribe.button"))}</span></a></div></section>`);
    };
  }
});
var _sfc_setup$3 = SubscribeCard_vue_vue_type_script_setup_true_lang_default.setup;
SubscribeCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/blog/SubscribeCard.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var SubscribeCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(SubscribeCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-32d1b90b"]]), { __name: "BlogSubscribeCard" });
var PostDisplayModeToggle_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PostDisplayModeToggle",
  __ssrInlineRender: true,
  props: { modelValue: {} },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonTooltip = Tooltip_default;
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "display-mode-toggle",
        role: "group",
        "aria-label": _ctx.$t("article.home.displayMode")
      }, _attrs))} data-v-4a497bbb>`);
      _push(ssrRenderComponent(_component_CommonTooltip, { content: _ctx.$t("article.home.waterfall") }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button"${ssrRenderAttr("aria-label", _ctx.$t("article.home.waterfall"))}${ssrRenderAttr("aria-pressed", __props.modelValue === "waterfall")} class="${ssrRenderClass([{ "display-mode-toggle__btn--active": __props.modelValue === "waterfall" }, "display-mode-toggle__btn"])}" data-v-4a497bbb${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:scroll-text",
              size: "15"
            }, null, _parent2, _scopeId));
            _push2(`</button>`);
          } else return [createVNode("button", {
            type: "button",
            "aria-label": _ctx.$t("article.home.waterfall"),
            "aria-pressed": __props.modelValue === "waterfall",
            class: ["display-mode-toggle__btn", { "display-mode-toggle__btn--active": __props.modelValue === "waterfall" }],
            onClick: ($event) => emit("update:modelValue", "waterfall")
          }, [createVNode(_component_Icon, {
            name: "lucide:scroll-text",
            size: "15"
          })], 10, [
            "aria-label",
            "aria-pressed",
            "onClick"
          ])];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_CommonTooltip, { content: _ctx.$t("article.home.pagination") }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button"${ssrRenderAttr("aria-label", _ctx.$t("article.home.pagination"))}${ssrRenderAttr("aria-pressed", __props.modelValue === "pagination")} class="${ssrRenderClass([{ "display-mode-toggle__btn--active": __props.modelValue === "pagination" }, "display-mode-toggle__btn"])}" data-v-4a497bbb${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:book-open",
              size: "15"
            }, null, _parent2, _scopeId));
            _push2(`</button>`);
          } else return [createVNode("button", {
            type: "button",
            "aria-label": _ctx.$t("article.home.pagination"),
            "aria-pressed": __props.modelValue === "pagination",
            class: ["display-mode-toggle__btn", { "display-mode-toggle__btn--active": __props.modelValue === "pagination" }],
            onClick: ($event) => emit("update:modelValue", "pagination")
          }, [createVNode(_component_Icon, {
            name: "lucide:book-open",
            size: "15"
          })], 10, [
            "aria-label",
            "aria-pressed",
            "onClick"
          ])];
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
var _sfc_setup$2 = PostDisplayModeToggle_vue_vue_type_script_setup_true_lang_default.setup;
PostDisplayModeToggle_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/blog/PostDisplayModeToggle.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var PostDisplayModeToggle_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PostDisplayModeToggle_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-4a497bbb"]]), { __name: "BlogPostDisplayModeToggle" });
var SetupWatermark_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "SetupWatermark",
  __ssrInlineRender: true,
  setup(__props) {
    const setupPending = ref(false);
    useSetupStatus();
    useDevPreview();
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(setupPending)) ssrRenderTeleport(_push, (_push2) => {
        _push2(`<div class="setup-watermark" role="status" data-v-dc4bc50d><div class="setup-watermark__inner" data-v-dc4bc50d><p class="setup-watermark__title" data-v-dc4bc50d>${ssrInterpolate(_ctx.$t("article.home.setupWatermark"))}</p><p class="setup-watermark__text" data-v-dc4bc50d>${ssrInterpolate(_ctx.$t("article.home.setupPending"))}</p></div></div>`);
      }, "body", false, _parent);
      else _push(`<!---->`);
    };
  }
});
var _sfc_setup$1 = SetupWatermark_vue_vue_type_script_setup_true_lang_default.setup;
SetupWatermark_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/blog/SetupWatermark.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var SetupWatermark_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(SetupWatermark_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-dc4bc50d"]]), { __name: "BlogSetupWatermark" });
function usePostListRoute() {
  const route = useRoute();
  const router = useRouter();
  const app = useNuxtApp();
  const hydrating = ref(false);
  let initialState = readPostListQuery(route.query);
  const serverPage = app.payload.data["post-list"];
  if (hydrating.value && Number.isInteger(serverPage?.page) && typeof serverPage?.scopeKey === "string") try {
    const scope = JSON.parse(serverPage.scopeKey);
    initialState = readPostListQuery({
      page: String(serverPage.page),
      tag: scope.tag,
      category: scope.folder,
      mode: scope.mode
    });
  } catch {
  }
  let leavingTo;
  onBeforeRouteLeave((to) => {
    leavingTo = to.fullPath;
  });
  router.afterEach((to, from, failure) => {
    if (router.currentRoute.value.path === "/" && (!failure && to.path === "/" || to.fullPath === leavingTo && from.path === "/" && isNavigationFailure(failure, NavigationFailureType.aborted))) leavingTo = void 0;
  });
  const state = computed(() => hydrating.value ? initialState : readPostListQuery(route.query));
  function update(patch, replace = false) {
    if (leavingTo || router.currentRoute.value.path !== "/" || route.path !== "/") return Promise.resolve();
    const next = {
      ...state.value,
      ...patch
    };
    if ("tag" in patch || "category" in patch || "mode" in patch) next.page = 1;
    const query = Object.fromEntries(Object.entries(route.query).filter(([key]) => ![
      "page",
      "tag",
      "category",
      "mode"
    ].includes(key)));
    Object.assign(query, writePostListQuery(next));
    return replace ? router.replace({
      path: "/",
      query
    }) : router.push({
      path: "/",
      query
    });
  }
  return {
    page: computed({
      get: () => state.value.page,
      set: (value) => {
        update({ page: value }, state.value.mode === "waterfall");
      }
    }),
    selectedTag: computed({
      get: () => state.value.tag,
      set: (value) => {
        update({ tag: value });
      }
    }),
    selectedCategory: computed({
      get: () => state.value.category,
      set: (value) => {
        update({ category: value });
      }
    }),
    displayMode: computed({
      get: () => state.value.mode,
      set: (value) => {
        update({ mode: value });
      }
    }),
    clearFilters: () => update({
      tag: null,
      category: null
    }),
    replacePage: (value) => update({ page: value }, true)
  };
}
function useHomeSeo(options) {
  const { postSummary } = options;
  const { settings: siteSettings } = useSiteSettings();
  const route = useRoute();
  const siteUrl = useSiteUrl();
  const { t, locale } = useI18n();
  const homeTitle = computed(() => siteSettings.value.seoTitle || siteSettings.value.name);
  const homeDescription = computed(() => siteSettings.value.seoDescription || siteSettings.value.description);
  const homeImage = useDefaultShareImage();
  const listSeo = computed(() => {
    const { page, tag, category } = readPostListQuery(route.query);
    const tagLabel = postSummary.value?.tags.find((item) => item.slug === tag)?.label ?? tag;
    const label = [
      category ? t("article.home.seoCategory", { name: category }) : "",
      tagLabel ? t("article.home.seoTag", { name: tagLabel }) : "",
      page > 1 ? t("article.pagination.page", { page }) : ""
    ].filter(Boolean).join(" \xB7 ");
    const search = new URLSearchParams(writePostListQuery({
      page,
      tag,
      category,
      mode: "pagination"
    })).toString();
    return {
      label,
      canonical: `/${search ? `?${search}` : ""}`
    };
  });
  usePageSeo({
    title: () => listSeo.value.label || homeTitle.value,
    shareTitle: () => listSeo.value.label ? `${listSeo.value.label} - ${siteSettings.value.name}` : homeTitle.value,
    description: () => homeDescription.value,
    type: "website",
    canonical: () => listSeo.value.canonical
  });
  useJsonLd("home", () => ({
    "@context": "https://schema.org",
    "@graph": [{
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: siteSettings.value.name,
      ...homeDescription.value ? { description: homeDescription.value } : {},
      inLanguage: locale.value,
      publisher: { "@id": `${siteUrl}/#person` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${siteUrl}/search?q={search_term_string}`
        },
        "query-input": "required name=search_term_string"
      }
    }, {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: siteSettings.value.ownerName || siteSettings.value.name,
      url: `${siteUrl}/about`,
      ...siteSettings.value.ownerTitle ? { jobTitle: siteSettings.value.ownerTitle } : {},
      ...homeImage.value ? { image: homeImage.value.url } : {},
      ...socialProfiles(siteSettings.value.socials).length ? { sameAs: socialProfiles(siteSettings.value.socials) } : {}
    }]
  }));
  return { siteSettings };
}
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    useRelMeLinks();
    const postSummary = shallowRef(null);
    const { siteSettings } = useHomeSeo({ postSummary });
    const tabs = mockPostTabs;
    const { page: postPage, selectedTag, selectedCategory, displayMode: listDisplayMode, clearFilters, replacePage } = usePostListRoute();
    const metadataTask = usePostMetadata();
    const postsTask = usePostList({
      page: postPage,
      selectedTag,
      selectedCategory,
      displayMode: listDisplayMode,
      resetOnScopeChange: false
    });
    const [metadataResult, postsResult] = ([__temp, __restore] = withAsyncContext(() => Promise.all([metadataTask, postsTask])), __temp = await __temp, __restore(), __temp);
    const { metadata, tags, categories, pending: metadataPending, error: metadataError, refresh: refreshMetadata } = metadataResult;
    const { posts, total: postTotal, pending: postsPending, error: postsError, refresh: refreshPosts } = postsResult;
    const activeTagName = computed(() => metadata.value?.tags.find((tag) => tag.slug === selectedTag.value)?.label ?? selectedTag.value);
    watch(metadata, (value) => {
      postSummary.value = value ?? null;
    }, { immediate: true });
    const activeFilterLabel = computed(() => [selectedCategory.value, activeTagName.value].filter(Boolean).join(" \xB7 "));
    async function retryArticles() {
      if (postsPending.value) return;
      await Promise.all([refreshPosts(), ...metadataError.value ? [refreshMetadata()] : []]);
    }
    function onTagSelect(tag) {
      const slug = metadata.value?.tags.find((item) => item.label === tag)?.slug ?? tag;
      selectedTag.value = activeTagName.value === tag ? null : slug;
    }
    function onCategorySelect(category) {
      selectedCategory.value = selectedCategory.value === category ? null : category;
    }
    const searchModal = inject("searchModal", null);
    function openSearch() {
      searchModal?.open();
    }
    watch([
      postTotal,
      postsPending,
      postsError
    ], () => {
      if (postsPending.value || postsError.value) return;
      const lastPage = Math.max(1, Math.ceil(postTotal.value / 15));
      if (postPage.value > lastPage) replacePage(lastPage);
    }, { immediate: true });
    function migrateMomentHash() {
      if (route.hash === "#moments") navigateTo({
        path: "/moments",
        query: route.query
      }, { replace: true });
    }
    watch(() => route.hash, migrateMomentHash);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonPageFrame = PageFrame_default;
      const _component_BlogPostTabs = PostTabs_default;
      const _component_CommonSearchBox = SearchBox_default;
      const _component_CommonContextDrawer = ContextDrawer_default;
      const _component_SidebarPostFilters = PostFilters_default;
      const _component_BlogSubscribeCard = SubscribeCard_default;
      const _component_BlogPostDisplayModeToggle = PostDisplayModeToggle_default;
      const _component_BlogSetupWatermark = SetupWatermark_default;
      const _component_Icon = components_default;
      const _component_BlogPostCardList = PostCardList_default;
      const _component_CommonThemeSidebarPortal = ThemeSidebarPortal_default;
      const _component_SidebarRightSidebar = RightSidebar_default;
      _push(ssrRenderComponent(_component_CommonPageFrame, mergeProps({
        class: "main-inner articles-page",
        "header-key": "feed"
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="main-content__header" data-v-9c92bf54${_scopeId}>`);
            _push2(ssrRenderComponent(_component_BlogPostTabs, {
              tabs: unref(tabs),
              "model-value": "all"
            }, null, _parent2, _scopeId));
            _push2(`<div class="page-actions" data-v-9c92bf54${_scopeId}>`);
            _push2(ssrRenderComponent(_component_CommonSearchBox, {
              placeholder: _ctx.$t("article.home.searchPlaceholder"),
              readonly: "",
              onClick: openSearch
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_CommonContextDrawer, {
              class: "page-context-entry",
              label: _ctx.$t("article.home.filterDrawer"),
              icon: "lucide:list-filter"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_SidebarPostFilters, {
                    tags: unref(tags),
                    categories: unref(categories),
                    available: !!unref(metadata),
                    pending: unref(metadataPending),
                    error: !!unref(metadataError),
                    "active-tag": unref(activeTagName),
                    "active-category": unref(selectedCategory),
                    onSelectTag: onTagSelect,
                    onSelectCategory: onCategorySelect,
                    onRetry: ($event) => unref(refreshMetadata)()
                  }, null, _parent3, _scopeId2));
                  if (unref(activeFilterLabel)) _push3(`<button type="button" class="filter-badge" data-v-9c92bf54${_scopeId2}>${ssrInterpolate(_ctx.$t("article.home.clearFilterWith", { filter: unref(activeFilterLabel) }))}</button>`);
                  else _push3(`<!---->`);
                  _push3(ssrRenderComponent(_component_BlogSubscribeCard, { embedded: "" }, null, _parent3, _scopeId2));
                } else return [
                  createVNode(_component_SidebarPostFilters, {
                    tags: unref(tags),
                    categories: unref(categories),
                    available: !!unref(metadata),
                    pending: unref(metadataPending),
                    error: !!unref(metadataError),
                    "active-tag": unref(activeTagName),
                    "active-category": unref(selectedCategory),
                    onSelectTag: onTagSelect,
                    onSelectCategory: onCategorySelect,
                    onRetry: ($event) => unref(refreshMetadata)()
                  }, null, 8, [
                    "tags",
                    "categories",
                    "available",
                    "pending",
                    "error",
                    "active-tag",
                    "active-category",
                    "onRetry"
                  ]),
                  unref(activeFilterLabel) ? (openBlock(), createBlock("button", {
                    key: 0,
                    type: "button",
                    class: "filter-badge",
                    onClick: unref(clearFilters)
                  }, toDisplayString(_ctx.$t("article.home.clearFilterWith", { filter: unref(activeFilterLabel) })), 9, ["onClick"])) : createCommentVNode("", true),
                  createVNode(_component_BlogSubscribeCard, { embedded: "" })
                ];
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_BlogPostDisplayModeToggle, {
              modelValue: unref(listDisplayMode),
              "onUpdate:modelValue": ($event) => isRef(listDisplayMode) ? listDisplayMode.value = $event : null
            }, null, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else return [createVNode("div", { class: "main-content__header" }, [createVNode(_component_BlogPostTabs, {
            tabs: unref(tabs),
            "model-value": "all"
          }, null, 8, ["tabs"]), createVNode("div", { class: "page-actions" }, [
            createVNode(_component_CommonSearchBox, {
              placeholder: _ctx.$t("article.home.searchPlaceholder"),
              readonly: "",
              onClick: openSearch
            }, null, 8, ["placeholder"]),
            createVNode(_component_CommonContextDrawer, {
              class: "page-context-entry",
              label: _ctx.$t("article.home.filterDrawer"),
              icon: "lucide:list-filter"
            }, {
              default: withCtx(() => [
                createVNode(_component_SidebarPostFilters, {
                  tags: unref(tags),
                  categories: unref(categories),
                  available: !!unref(metadata),
                  pending: unref(metadataPending),
                  error: !!unref(metadataError),
                  "active-tag": unref(activeTagName),
                  "active-category": unref(selectedCategory),
                  onSelectTag: onTagSelect,
                  onSelectCategory: onCategorySelect,
                  onRetry: ($event) => unref(refreshMetadata)()
                }, null, 8, [
                  "tags",
                  "categories",
                  "available",
                  "pending",
                  "error",
                  "active-tag",
                  "active-category",
                  "onRetry"
                ]),
                unref(activeFilterLabel) ? (openBlock(), createBlock("button", {
                  key: 0,
                  type: "button",
                  class: "filter-badge",
                  onClick: unref(clearFilters)
                }, toDisplayString(_ctx.$t("article.home.clearFilterWith", { filter: unref(activeFilterLabel) })), 9, ["onClick"])) : createCommentVNode("", true),
                createVNode(_component_BlogSubscribeCard, { embedded: "" })
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_BlogPostDisplayModeToggle, {
              modelValue: unref(listDisplayMode),
              "onUpdate:modelValue": ($event) => isRef(listDisplayMode) ? listDisplayMode.value = $event : null
            }, null, 8, ["modelValue", "onUpdate:modelValue"])
          ])])];
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h1 class="sr-only" data-v-9c92bf54${_scopeId}>${ssrInterpolate(unref(siteSettings).name)}</h1>`);
            _push2(ssrRenderComponent(_component_BlogSetupWatermark, null, null, _parent2, _scopeId));
            if (unref(activeFilterLabel)) {
              _push2(`<div class="articles-filter-summary" data-v-9c92bf54${_scopeId}><span role="status" data-v-9c92bf54${_scopeId}>${ssrInterpolate(_ctx.$t("article.home.activeFilter", { filter: unref(activeFilterLabel) }))}</span><button type="button" class="filter-badge"${ssrRenderAttr("aria-label", _ctx.$t("article.home.clearFilterWith", { filter: unref(activeFilterLabel) }))} data-v-9c92bf54${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:x",
                size: "14"
              }, null, _parent2, _scopeId));
              _push2(`${ssrInterpolate(_ctx.$t("article.home.clearFilter"))}</button></div>`);
            } else _push2(`<!---->`);
            _push2(ssrRenderComponent(_component_BlogPostCardList, {
              posts: unref(posts),
              total: unref(postTotal),
              "current-page": unref(postPage),
              pending: unref(postsPending),
              "error-message": unref(postsError) ? _ctx.$t("article.list.loadFailed") : "",
              "active-tab": "all",
              "display-mode": unref(listDisplayMode),
              "selected-tag": unref(selectedTag),
              "selected-category": unref(selectedCategory),
              onPage: ($event) => postPage.value = $event,
              onRetry: retryArticles
            }, null, _parent2, _scopeId));
          } else return [
            createVNode("h1", { class: "sr-only" }, toDisplayString(unref(siteSettings).name), 1),
            createVNode(_component_BlogSetupWatermark),
            unref(activeFilterLabel) ? (openBlock(), createBlock("div", {
              key: 0,
              class: "articles-filter-summary"
            }, [createVNode("span", { role: "status" }, toDisplayString(_ctx.$t("article.home.activeFilter", { filter: unref(activeFilterLabel) })), 1), createVNode("button", {
              type: "button",
              class: "filter-badge",
              "aria-label": _ctx.$t("article.home.clearFilterWith", { filter: unref(activeFilterLabel) }),
              onClick: unref(clearFilters)
            }, [createVNode(_component_Icon, {
              name: "lucide:x",
              size: "14"
            }), createTextVNode(toDisplayString(_ctx.$t("article.home.clearFilter")), 1)], 8, ["aria-label", "onClick"])])) : createCommentVNode("", true),
            createVNode(_component_BlogPostCardList, {
              posts: unref(posts),
              total: unref(postTotal),
              "current-page": unref(postPage),
              pending: unref(postsPending),
              "error-message": unref(postsError) ? _ctx.$t("article.list.loadFailed") : "",
              "active-tab": "all",
              "display-mode": unref(listDisplayMode),
              "selected-tag": unref(selectedTag),
              "selected-category": unref(selectedCategory),
              onPage: ($event) => postPage.value = $event,
              onRetry: retryArticles
            }, null, 8, [
              "posts",
              "total",
              "current-page",
              "pending",
              "error-message",
              "display-mode",
              "selected-tag",
              "selected-category",
              "onPage"
            ])
          ];
        }),
        overlays: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonThemeSidebarPortal, null, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) _push3(ssrRenderComponent(_component_SidebarRightSidebar, null, {
                default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    _push4(ssrRenderComponent(_component_SidebarPostFilters, {
                      tags: unref(tags),
                      categories: unref(categories),
                      available: !!unref(metadata),
                      pending: unref(metadataPending),
                      error: !!unref(metadataError),
                      "active-tag": unref(activeTagName),
                      "active-category": unref(selectedCategory),
                      onSelectTag: onTagSelect,
                      onSelectCategory: onCategorySelect,
                      onRetry: ($event) => unref(refreshMetadata)()
                    }, null, _parent4, _scopeId3));
                    _push4(ssrRenderComponent(_component_BlogSubscribeCard, null, null, _parent4, _scopeId3));
                  } else return [createVNode(_component_SidebarPostFilters, {
                    tags: unref(tags),
                    categories: unref(categories),
                    available: !!unref(metadata),
                    pending: unref(metadataPending),
                    error: !!unref(metadataError),
                    "active-tag": unref(activeTagName),
                    "active-category": unref(selectedCategory),
                    onSelectTag: onTagSelect,
                    onSelectCategory: onCategorySelect,
                    onRetry: ($event) => unref(refreshMetadata)()
                  }, null, 8, [
                    "tags",
                    "categories",
                    "available",
                    "pending",
                    "error",
                    "active-tag",
                    "active-category",
                    "onRetry"
                  ]), createVNode(_component_BlogSubscribeCard)];
                }),
                _: 1
              }, _parent3, _scopeId2));
              else return [createVNode(_component_SidebarRightSidebar, null, {
                default: withCtx(() => [createVNode(_component_SidebarPostFilters, {
                  tags: unref(tags),
                  categories: unref(categories),
                  available: !!unref(metadata),
                  pending: unref(metadataPending),
                  error: !!unref(metadataError),
                  "active-tag": unref(activeTagName),
                  "active-category": unref(selectedCategory),
                  onSelectTag: onTagSelect,
                  onSelectCategory: onCategorySelect,
                  onRetry: ($event) => unref(refreshMetadata)()
                }, null, 8, [
                  "tags",
                  "categories",
                  "available",
                  "pending",
                  "error",
                  "active-tag",
                  "active-category",
                  "onRetry"
                ]), createVNode(_component_BlogSubscribeCard)]),
                _: 1
              })];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonThemeSidebarPortal, null, {
            default: withCtx(() => [createVNode(_component_SidebarRightSidebar, null, {
              default: withCtx(() => [createVNode(_component_SidebarPostFilters, {
                tags: unref(tags),
                categories: unref(categories),
                available: !!unref(metadata),
                pending: unref(metadataPending),
                error: !!unref(metadataError),
                "active-tag": unref(activeTagName),
                "active-category": unref(selectedCategory),
                onSelectTag: onTagSelect,
                onSelectCategory: onCategorySelect,
                onRetry: ($event) => unref(refreshMetadata)()
              }, null, 8, [
                "tags",
                "categories",
                "available",
                "pending",
                "error",
                "active-tag",
                "active-category",
                "onRetry"
              ]), createVNode(_component_BlogSubscribeCard)]),
              _: 1
            })]),
            _: 1
          })];
        }),
        _: 1
      }, _parent));
    };
  }
});
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var pages_default = /* @__PURE__ */ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-9c92bf54"]]);

export { pages_default as default };
//# sourceMappingURL=pages-D48kuq2G.mjs.map
