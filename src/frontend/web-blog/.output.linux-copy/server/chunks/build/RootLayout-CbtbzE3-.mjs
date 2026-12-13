import { _ as _plugin_vue_export_helper_default, ay as usePostMetadata, k as useRoute, t as useMomentOverview, av as useAppearanceSettings, s as ssrRenderList$1, a4 as renderList$1, u as useI18n, au as useLivePresenceState, h as useRuntimeConfig, x as components_default, X as formatNumber } from '../virtual/entry.mjs';
import { T as ThemeComponent_default } from './ThemeComponent-B2167uAZ.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { u as useFullbleedPage } from './useFullbleedPage-DtG6jKGZ.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { u as useMomentFilters } from './useMomentFilters-if1hj3mv.mjs';
import { t as DailyQuoteCard_default } from './DailyQuoteCard-BylS5KAV.mjs';
import { t as OwnerProfileCard_default } from './OwnerProfileCard-DTaWJdad.mjs';
import { t as SiteAnnouncementCard_default } from './SiteAnnouncementCard-D6vCu4q_.mjs';
import { t as SidebarFooterCard_default } from './SidebarFooterCard-M0KkRKO1.mjs';
import { defineComponent, withAsyncContext, computed, mergeProps, unref, withCtx, createVNode, Transition, openBlock, createBlock, createCommentVNode, Fragment, defineAsyncComponent, ref, watch, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrRenderSlot, ssrRenderStyle, ssrInterpolate, ssrRenderAttr, ssrRenderTeleport } from 'vue/server-renderer';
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

var HeatmapGrid_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "HeatmapGrid",
  __ssrInlineRender: true,
  props: { activity: {} },
  setup(__props) {
    const { t } = useI18n();
    const weekdayKeys = [
      "mon",
      "tue",
      "wed",
      "thu",
      "fri",
      "sat",
      "sun"
    ];
    const lightColors = [
      "#ebedf0",
      "#9be9a8",
      "#40c463",
      "#30a14e",
      "#216e39"
    ];
    ref(null);
    ref(null);
    const hoveredIdx = ref(null);
    const tooltipPos = ref({
      left: 0,
      top: 0
    });
    const tooltipVisible = ref(false);
    const activeCell = computed(() => {
      if (hoveredIdx.value === null) return null;
      return cells.value[hoveredIdx.value] ?? null;
    });
    const tooltipStyle = computed(() => ({
      left: `${tooltipPos.value.left}px`,
      top: `${tooltipPos.value.top}px`,
      opacity: tooltipVisible.value && activeCell.value ? "1" : "0",
      pointerEvents: "none"
    }));
    const props = __props;
    const focusedIndex = ref(0);
    const cells = computed(() => props.activity.map((item) => {
      const total = item.articles + item.comments;
      return {
        ...item,
        weekday: t(`layout.sidebar.heatmap.weekdays.${weekdayKeys[((/* @__PURE__ */ new Date(`${item.date}T00:00:00Z`)).getUTCDay() + 6) % 7]}`),
        level: total === 0 ? 0 : total <= 2 ? 1 : total <= 5 ? 2 : total <= 10 ? 3 : 4
      };
    }));
    watch(() => cells.value.length, (length) => {
      focusedIndex.value = Math.max(0, Math.min(focusedIndex.value, length - 1));
      if (hoveredIdx.value !== null && hoveredIdx.value >= length) {
        hoveredIdx.value = null;
        tooltipVisible.value = false;
      }
    });
    function heatmapColor(level) {
      const colors = [
        "var(--heatmap-0)",
        "var(--heatmap-1)",
        "var(--heatmap-2)",
        "var(--heatmap-3)",
        "var(--heatmap-4)"
      ];
      return colors[level] ?? colors[0];
    }
    function heatmapLightColor(level) {
      return lightColors[level] ?? lightColors[0];
    }
    function cellDetail(cell) {
      const parts = [];
      if (cell.articles > 0) parts.push(t("layout.sidebar.heatmap.articles", { count: cell.articles }));
      if (cell.comments > 0) parts.push(t("layout.sidebar.heatmap.comments", { count: cell.comments }));
      return parts.length > 0 ? parts.join(t("layout.sidebar.heatmap.separator")) : t("layout.sidebar.heatmap.empty");
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "heatmap" }, _attrs))} data-v-4c1d3ddd><div class="heatmap__header" data-v-4c1d3ddd><span class="heatmap__title" data-v-4c1d3ddd>${ssrInterpolate(_ctx.$t("layout.sidebar.heatmap.title"))}</span><span class="heatmap__subtitle" data-v-4c1d3ddd>${ssrInterpolate(_ctx.$t("layout.sidebar.heatmap.subtitle", { weeks: 15 }))}</span></div><div class="heatmap__body" data-v-4c1d3ddd><div class="heatmap__week-labels" data-v-4c1d3ddd><span data-v-4c1d3ddd>${ssrInterpolate(_ctx.$t("layout.sidebar.calendar.weekdays.mon"))}</span><span data-v-4c1d3ddd></span><span data-v-4c1d3ddd>${ssrInterpolate(_ctx.$t("layout.sidebar.calendar.weekdays.wed"))}</span><span data-v-4c1d3ddd></span><span data-v-4c1d3ddd>${ssrInterpolate(_ctx.$t("layout.sidebar.calendar.weekdays.fri"))}</span><span data-v-4c1d3ddd></span><span data-v-4c1d3ddd>${ssrInterpolate(_ctx.$t("layout.sidebar.calendar.weekdays.sun"))}</span></div><div class="heatmap__grid" role="group"${ssrRenderAttr("aria-label", _ctx.$t("layout.sidebar.heatmap.gridLabel"))} data-v-4c1d3ddd><!--[-->`);
      ssrRenderList$1(unref(cells), (cell, i) => {
        _push(`<button type="button" class="heatmap__cell"${ssrRenderAttr("data-idx", i)}${ssrRenderAttr("tabindex", i === unref(focusedIndex) ? 0 : -1)}${ssrRenderAttr("aria-label", _ctx.$t("layout.sidebar.heatmap.cellLabel", {
          date: cell.date,
          articles: cell.articles,
          comments: cell.comments
        }))} style="${ssrRenderStyle({ background: heatmapColor(cell.level) })}" data-v-4c1d3ddd></button>`);
      });
      _push(`<!--]--></div></div><div class="heatmap__legend" data-v-4c1d3ddd><span class="heatmap__legend-text" data-v-4c1d3ddd>Less</span><!--[-->`);
      ssrRenderList$1(5, (n) => {
        _push(`<div class="heatmap__legend-dot" style="${ssrRenderStyle({ background: heatmapColor(n - 1) })}" data-v-4c1d3ddd></div>`);
      });
      _push(`<!--]--><span class="heatmap__legend-text" data-v-4c1d3ddd>More</span></div>`);
      ssrRenderTeleport(_push, (_push2) => {
        _push2(`<div class="heatmap-tooltip" style="${ssrRenderStyle(unref(tooltipStyle))}" data-v-4c1d3ddd>`);
        if (unref(activeCell)) {
          _push2(`<!--[--><div class="heatmap-tooltip__date" data-v-4c1d3ddd>${ssrInterpolate(unref(activeCell).date)} ${ssrInterpolate(unref(activeCell).weekday)}</div>`);
          if (unref(activeCell).level > 0) _push2(`<!--[--><div class="heatmap-tooltip__level" data-v-4c1d3ddd><span class="heatmap-tooltip__dot" style="${ssrRenderStyle({ background: heatmapLightColor(unref(activeCell).level) })}" data-v-4c1d3ddd></span> ${ssrInterpolate(_ctx.$t("layout.sidebar.heatmap.level"))}</div><div class="heatmap-tooltip__detail" data-v-4c1d3ddd>${ssrInterpolate(cellDetail(unref(activeCell)))}</div><!--]-->`);
          else _push2(`<div class="heatmap-tooltip__inactive" data-v-4c1d3ddd>${ssrInterpolate(_ctx.$t("layout.sidebar.heatmap.inactive"))}</div>`);
          _push2(`<!--]-->`);
        } else _push2(`<!---->`);
        _push2(`<div class="heatmap-tooltip__arrow" data-v-4c1d3ddd></div></div>`);
      }, "body", false, _parent);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$2 = HeatmapGrid_vue_vue_type_script_setup_true_lang_default.setup;
HeatmapGrid_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sidebar/HeatmapGrid.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var HeatmapGrid_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(HeatmapGrid_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-4c1d3ddd"]]), { __name: "SidebarHeatmapGrid" });
var SiteStatsCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "SiteStatsCard",
  __ssrInlineRender: true,
  props: { stats: {} },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const live = useLivePresenceState();
    const config = useRuntimeConfig().public;
    const liveVisible = computed(() => !config.staticSite && !config.useMockRepo && (live.value === null || live.value.stats !== null));
    const liveItems = computed(() => {
      const stats = live.value?.stats;
      const value = (count) => count === void 0 ? "\u2014" : formatNumber(count);
      return [
        {
          label: t("layout.sidebar.stats.visitors"),
          value: value(stats?.visitors)
        },
        {
          label: t("layout.sidebar.stats.todayViews"),
          value: value(stats?.todayViews)
        },
        {
          label: t("layout.sidebar.stats.totalViews"),
          value: value(stats?.totalViews)
        }
      ];
    });
    const statItems = computed(() => [
      {
        label: t("layout.sidebar.stats.articles"),
        value: props.stats.articles
      },
      {
        label: t("layout.sidebar.stats.views"),
        value: props.stats.views
      },
      {
        label: t("layout.sidebar.stats.comments"),
        value: props.stats.comments
      },
      {
        label: t("layout.sidebar.stats.tags"),
        value: props.stats.tags
      }
    ]);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_SidebarHeatmapGrid = HeatmapGrid_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "card stats-card" }, _attrs))} data-v-11113938><div class="stats-card__title-row" data-v-11113938>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:bar-chart-2",
        size: "16"
      }, null, _parent));
      _push(`<span data-v-11113938>${ssrInterpolate(_ctx.$t("layout.sidebar.stats.title"))}</span></div><div class="stats-card__uptime" data-v-11113938><div class="stats-card__uptime-left" data-v-11113938><span class="stats-card__ping-dot" data-v-11113938></span><div class="stats-card__uptime-text" data-v-11113938><span class="stats-card__uptime-label" data-v-11113938>${ssrInterpolate(_ctx.$t("layout.sidebar.stats.uptime"))}</span><span class="stats-card__uptime-days" data-v-11113938>${ssrInterpolate(_ctx.$t("layout.sidebar.stats.days", { days: unref(formatNumber)(__props.stats.siteAgeDays) }, __props.stats.siteAgeDays))}</span></div></div>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:shield-check",
        size: "20",
        class: "stats-card__uptime-icon"
      }, null, _parent));
      _push(`</div><div class="stats-card__grid" data-v-11113938><!--[-->`);
      ssrRenderList$1(unref(statItems), (item) => {
        _push(`<div class="stats-card__item" data-v-11113938><span class="stats-card__value" data-v-11113938>${ssrInterpolate(item.value)}</span><span class="stats-card__label" data-v-11113938>${ssrInterpolate(item.label)}</span></div>`);
      });
      _push(`<!--]--></div>`);
      if (unref(liveVisible)) {
        _push(`<div class="stats-card__grid stats-card__grid--live" data-v-11113938><!--[-->`);
        ssrRenderList$1(unref(liveItems), (item) => {
          _push(`<div class="stats-card__item" data-v-11113938><span class="stats-card__value" data-v-11113938>${ssrInterpolate(item.value)}</span><span class="stats-card__label" data-v-11113938>${ssrInterpolate(item.label)}</span></div>`);
        });
        _push(`<!--]--></div>`);
      } else _push(`<!---->`);
      if (__props.stats.activity?.length) _push(ssrRenderComponent(_component_SidebarHeatmapGrid, { activity: __props.stats.activity }, null, _parent));
      else _push(`<!---->`);
      _push(`</section>`);
    };
  }
});
var _sfc_setup$1 = SiteStatsCard_vue_vue_type_script_setup_true_lang_default.setup;
SiteStatsCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sidebar/SiteStatsCard.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var SiteStatsCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(SiteStatsCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-11113938"]]), { __name: "SidebarSiteStatsCard" });
var __nuxt_component_3_lazy = defineAsyncComponent(() => import('./MomentAuthorCard-wlthbKyG.mjs').then((n) => n.n).then((c) => c.default || c));
var __nuxt_component_4_lazy = defineAsyncComponent(() => import('./MomentCalendarCard-COWzp_4f.mjs').then((n) => n.n).then((c) => c.default || c));
var RootLayout_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "RootLayout",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { siteStats, error: statsError, pending: statsPending, refresh: refreshStats } = ([__temp, __restore] = withAsyncContext(() => usePostMetadata()), __temp = await __temp, __restore(), __temp);
    const route = useRoute();
    const isMomentsMode = computed(() => route.path.startsWith("/moments"));
    const { authorStats: momentAuthorStats, ownerCard, momentDates, momentDateCounts, metadata: momentMetadata } = ([__temp, __restore] = withAsyncContext(() => useMomentOverview({ immediate: isMomentsMode.value })), __temp = await __temp, __restore(), __temp);
    const { sidebarAnimationClass } = useAppearanceSettings();
    const { isFullbleed } = useFullbleedPage();
    const showRightSidebar = computed(() => route.meta.rightSidebar !== false);
    const { selectedDate } = useMomentFilters();
    function onDateSelect(date) {
      selectedDate.value = date;
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_SidebarSiteStatsCard = SiteStatsCard_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_LazySidebarMomentAuthorCard = __nuxt_component_3_lazy;
      const _component_LazySidebarMomentCalendarCard = __nuxt_component_4_lazy;
      const _component_ThemeComponent = ThemeComponent_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: ["page-root theme-nexus", { "is-fullbleed-page": unref(isFullbleed) }] }, _attrs))} data-v-b1e84fab><div class="blog-grid" data-v-b1e84fab><aside class="aside-left anim-fade-in-up anim-delay-1" data-v-b1e84fab>`);
      _push(ssrRenderComponent(_component_CommonCustomScrollbar, {
        "show-back-to-top": false,
        "show-track": false,
        "fade-mask": "both",
        "fade-mask-inset": "2rem",
        class: "aside-left__scroll",
        "viewport-class": "aside-left__viewport"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(``);
            if (!unref(isMomentsMode)) {
              _push2(`<div class="aside-left__group" data-v-b1e84fab${_scopeId}>`);
              _push2(ssrRenderComponent(OwnerProfileCard_default, null, null, _parent2, _scopeId));
              _push2(ssrRenderComponent(SiteAnnouncementCard_default, null, null, _parent2, _scopeId));
              if (unref(siteStats)) _push2(ssrRenderComponent(_component_SidebarSiteStatsCard, { stats: unref(siteStats) }, null, _parent2, _scopeId));
              else _push2(`<!---->`);
              if (unref(statsError)) _push2(ssrRenderComponent(_component_CommonRequestFeedback, {
                compact: "",
                pending: unref(statsPending),
                title: _ctx.$t("theme.nexus.stats.unavailableTitle"),
                description: unref(siteStats) ? _ctx.$t("theme.nexus.stats.staleDescription") : void 0,
                onRetry: ($event) => unref(refreshStats)()
              }, null, _parent2, _scopeId));
              else _push2(`<!---->`);
              _push2(ssrRenderComponent(DailyQuoteCard_default, null, null, _parent2, _scopeId));
              _push2(ssrRenderComponent(SidebarFooterCard_default, null, null, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              _push2(`<div class="aside-left__group" data-v-b1e84fab${_scopeId}>`);
              _push2(ssrRenderComponent(_component_LazySidebarMomentAuthorCard, {
                stats: unref(momentAuthorStats),
                profile: unref(ownerCard)
              }, null, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_LazySidebarMomentCalendarCard, {
                "moment-dates": unref(momentDates),
                "date-counts": unref(momentDateCounts),
                available: !!unref(momentMetadata),
                "selected-date": unref(selectedDate),
                onSelectDate: onDateSelect
              }, null, _parent2, _scopeId));
              _push2(ssrRenderComponent(DailyQuoteCard_default, null, null, _parent2, _scopeId));
              _push2(ssrRenderComponent(SidebarFooterCard_default, null, null, _parent2, _scopeId));
              _push2(`</div>`);
            }
          } else return [createVNode(Transition, {
            name: "sidebar-slide-left",
            mode: "out-in"
          }, {
            default: withCtx(() => [!unref(isMomentsMode) ? (openBlock(), createBlock("div", {
              key: "default",
              class: "aside-left__group"
            }, [
              createVNode(OwnerProfileCard_default),
              createVNode(SiteAnnouncementCard_default),
              unref(siteStats) ? (openBlock(), createBlock(_component_SidebarSiteStatsCard, {
                key: 0,
                stats: unref(siteStats)
              }, null, 8, ["stats"])) : createCommentVNode("", true),
              unref(statsError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                key: 1,
                compact: "",
                pending: unref(statsPending),
                title: _ctx.$t("theme.nexus.stats.unavailableTitle"),
                description: unref(siteStats) ? _ctx.$t("theme.nexus.stats.staleDescription") : void 0,
                onRetry: ($event) => unref(refreshStats)()
              }, null, 8, [
                "pending",
                "title",
                "description",
                "onRetry"
              ])) : createCommentVNode("", true),
              createVNode(DailyQuoteCard_default),
              createVNode(SidebarFooterCard_default)
            ])) : (openBlock(), createBlock("div", {
              key: "moments",
              class: "aside-left__group"
            }, [
              createVNode(_component_LazySidebarMomentAuthorCard, {
                stats: unref(momentAuthorStats),
                profile: unref(ownerCard)
              }, null, 8, ["stats", "profile"]),
              createVNode(_component_LazySidebarMomentCalendarCard, {
                "moment-dates": unref(momentDates),
                "date-counts": unref(momentDateCounts),
                available: !!unref(momentMetadata),
                "selected-date": unref(selectedDate),
                onSelectDate: onDateSelect
              }, null, 8, [
                "moment-dates",
                "date-counts",
                "available",
                "selected-date"
              ]),
              createVNode(DailyQuoteCard_default),
              createVNode(SidebarFooterCard_default)
            ]))]),
            _: 1
          })];
        }),
        _: 1
      }, _parent));
      _push(`</aside><div class="${ssrRenderClass([{ "page-columns--without-sidebar": !unref(showRightSidebar) }, "page-columns anim-fade-in-up anim-delay-2"])}" data-v-b1e84fab><main id="main-content" class="main-content" tabindex="-1" data-v-b1e84fab>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main><aside class="aside-right" style="${ssrRenderStyle(unref(showRightSidebar) ? null : { display: "none" })}" data-v-b1e84fab>`);
      _push(ssrRenderComponent(_component_CommonCustomScrollbar, {
        "show-back-to-top": false,
        "show-track": false,
        "fade-mask": "both",
        "fade-mask-inset": "2rem",
        class: "aside-right__scroll",
        "viewport-class": "aside-right__viewport"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div id="right-sidebar-target" class="${ssrRenderClass(unref(sidebarAnimationClass))}" data-v-b1e84fab${_scopeId}></div><div class="aside-right__skeleton" aria-hidden="true" data-v-b1e84fab${_scopeId}><div class="aside-right__skeleton-card" data-v-b1e84fab${_scopeId}><div class="aside-right__skeleton-line aside-right__skeleton-line--title" data-v-b1e84fab${_scopeId}></div><div class="aside-right__skeleton-tags" data-v-b1e84fab${_scopeId}><!--[-->`);
            ssrRenderList$1(6, (i) => {
              _push2(`<span class="aside-right__skeleton-tag" data-v-b1e84fab${_scopeId}></span>`);
            });
            _push2(`<!--]--></div></div><div class="aside-right__skeleton-card" data-v-b1e84fab${_scopeId}><div class="aside-right__skeleton-line aside-right__skeleton-line--title" data-v-b1e84fab${_scopeId}></div><div class="aside-right__skeleton-line" data-v-b1e84fab${_scopeId}></div><div class="aside-right__skeleton-line aside-right__skeleton-line--short" data-v-b1e84fab${_scopeId}></div><div class="aside-right__skeleton-line" data-v-b1e84fab${_scopeId}></div><div class="aside-right__skeleton-line aside-right__skeleton-line--short" data-v-b1e84fab${_scopeId}></div></div></div>`);
          } else return [createVNode("div", {
            id: "right-sidebar-target",
            class: unref(sidebarAnimationClass)
          }, null, 2), createVNode("div", {
            class: "aside-right__skeleton",
            "aria-hidden": "true"
          }, [createVNode("div", { class: "aside-right__skeleton-card" }, [createVNode("div", { class: "aside-right__skeleton-line aside-right__skeleton-line--title" }), createVNode("div", { class: "aside-right__skeleton-tags" }, [(openBlock(), createBlock(Fragment, null, renderList$1(6, (i) => {
            return createVNode("span", {
              key: i,
              class: "aside-right__skeleton-tag"
            });
          }), 64))])]), createVNode("div", { class: "aside-right__skeleton-card" }, [
            createVNode("div", { class: "aside-right__skeleton-line aside-right__skeleton-line--title" }),
            createVNode("div", { class: "aside-right__skeleton-line" }),
            createVNode("div", { class: "aside-right__skeleton-line aside-right__skeleton-line--short" }),
            createVNode("div", { class: "aside-right__skeleton-line" }),
            createVNode("div", { class: "aside-right__skeleton-line aside-right__skeleton-line--short" })
          ])])];
        }),
        _: 1
      }, _parent));
      _push(`</aside></div></div><div class="footer-row" data-v-b1e84fab>`);
      _push(ssrRenderComponent(_component_ThemeComponent, {
        name: "StatusFooter",
        class: "footer-row__content anim-fade-in-up anim-delay-5"
      }, null, _parent));
      _push(`</div></div>`);
    };
  }
});
var _sfc_setup = RootLayout_vue_vue_type_script_setup_true_lang_default.setup;
RootLayout_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../themes/nexus/app/components/RootLayout.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var RootLayout_default = /* @__PURE__ */ _plugin_vue_export_helper_default(RootLayout_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b1e84fab"]]);

export { RootLayout_default as default };
//# sourceMappingURL=RootLayout-CbtbzE3-.mjs.map
