import { _ as _plugin_vue_export_helper_default, u as useI18n, a as useSeoMeta, i as useAdminApi, aF as useSiteInfo, x as components_default, s as ssrRenderList$1, N as NuxtLink, Z as formatDateTime } from '../virtual/entry.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { L as ListSkeleton_default } from './ListSkeleton-BLTXGsNN.mjs';
import { u as useAdminReadResource } from './useAdminReadResource-d7oOiSeW.mjs';
import { defineComponent, ref, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, computed, resolveComponent, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderComponent, ssrRenderAttr, ssrRenderClass, ssrRenderStyle } from 'vue/server-renderer';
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

var HEIGHT = 32;
var BAR = 6;
var GAP = 2;
var MIN_BAR = 1;
var TrendBars_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TrendBars",
  __ssrInlineRender: true,
  props: {
    days: {},
    label: {}
  },
  setup(__props) {
    const props = __props;
    const { t, locale } = useI18n();
    const STEP = 8;
    const width = computed(() => Math.max(props.days.length * STEP - GAP, 1));
    const max = computed(() => Math.max(1, ...props.days.map((day) => day.value)));
    const active = ref(null);
    const activeDay = computed(() => active.value === null ? null : props.days[active.value]);
    const tooltipLeft = computed(() => active.value === null ? 0 : (active.value * STEP + BAR / 2) / width.value * 100);
    function barHeight(value) {
      return Math.max(MIN_BAR, value / max.value * HEIGHT);
    }
    function formatDay(date) {
      const [year, month, day] = date.split("-").map(Number);
      return new Intl.DateTimeFormat(locale.value, {
        month: "short",
        day: "numeric",
        timeZone: "UTC"
      }).format(new Date(Date.UTC(year, month - 1, day)));
    }
    const summary = computed(() => {
      const total = props.days.reduce((sum, day) => sum + day.value, 0);
      const peak = props.days.reduce((best, day) => day.value > best.value ? day : best, props.days[0]);
      return peak && peak.value > 0 ? t("admin-system.overview.trendSummary", {
        label: props.label,
        total,
        peak: peak.value,
        date: formatDay(peak.date)
      }) : t("admin-system.overview.trendEmpty", { label: props.label });
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "trend-bars" }, _attrs))} data-v-f984aaaf><svg class="trend-bars__plot"${ssrRenderAttr("viewBox", `0 0 ${unref(width)} ${HEIGHT}`)} preserveAspectRatio="none" role="img"${ssrRenderAttr("aria-label", unref(summary))} data-v-f984aaaf><!--[-->`);
      ssrRenderList$1(__props.days, (day, index) => {
        _push(`<rect class="${ssrRenderClass([{
          "is-latest": index === __props.days.length - 1,
          "is-active": index === unref(active)
        }, "trend-bars__bar"])}"${ssrRenderAttr("x", index * STEP)}${ssrRenderAttr("y", HEIGHT - barHeight(day.value))}${ssrRenderAttr("width", BAR)}${ssrRenderAttr("height", barHeight(day.value))} rx="1.5" data-v-f984aaaf></rect>`);
      });
      _push(`<!--]--><!--[-->`);
      ssrRenderList$1(__props.days, (day, index) => {
        _push(`<rect class="trend-bars__hit"${ssrRenderAttr("x", index * STEP - GAP / 2)} y="0"${ssrRenderAttr("width", STEP)}${ssrRenderAttr("height", HEIGHT)} data-v-f984aaaf></rect>`);
      });
      _push(`<!--]--></svg>`);
      if (unref(activeDay)) _push(`<p class="trend-bars__tooltip" style="${ssrRenderStyle({ left: `${unref(tooltipLeft)}%` })}" aria-hidden="true" data-v-f984aaaf><span data-v-f984aaaf>${ssrInterpolate(formatDay(unref(activeDay).date))}</span><strong data-v-f984aaaf>${ssrInterpolate(unref(activeDay).value)}</strong></p>`);
      else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$6 = TrendBars_vue_vue_type_script_setup_true_lang_default.setup;
TrendBars_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/TrendBars.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var TrendBars_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TrendBars_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-f984aaaf"]]), { __name: "AdminTrendBars" });
var overviewDomains = [
  {
    domain: "post",
    labelKey: "admin-system.overview.domains.post",
    path: "/admin/posts",
    total: "posts",
    drafts: "drafts",
    icon: "lucide:file-text"
  },
  {
    domain: "flash",
    labelKey: "admin-system.overview.domains.flash",
    path: "/admin/flashes",
    total: "flashes",
    drafts: "flashDrafts",
    icon: "lucide:lightbulb"
  },
  {
    domain: "moment",
    labelKey: "admin-system.overview.domains.moment",
    path: "/admin/moments",
    total: "moments",
    drafts: "momentDrafts",
    icon: "lucide:messages-square"
  },
  {
    domain: "gallery",
    labelKey: "admin-system.overview.domains.gallery",
    path: "/admin/gallery",
    total: "gallery",
    drafts: "galleryDrafts",
    icon: "lucide:images"
  },
  {
    domain: "project",
    labelKey: "admin-system.overview.domains.project",
    path: "/admin/projects",
    total: "projects",
    drafts: "projectDrafts",
    icon: "lucide:folder-code"
  },
  {
    domain: "link",
    labelKey: "admin-system.overview.domains.link",
    path: "/admin/links",
    total: "links",
    drafts: "linkDrafts",
    icon: "lucide:link"
  }
];
var overviewTasks = [
  {
    key: "pendingComments",
    labelKey: "admin-system.overview.tasks.pendingComments",
    to: "/admin/comments?status=pending"
  },
  {
    key: "pendingMomentComments",
    labelKey: "admin-system.overview.tasks.pendingMomentComments",
    to: "/admin/moment-comments?status=pending"
  },
  {
    key: "pendingFlashComments",
    labelKey: "admin-system.overview.tasks.pendingFlashComments",
    to: "/admin/flash-comments?status=pending"
  },
  {
    key: "pendingGuestbook",
    labelKey: "admin-system.overview.tasks.pendingGuestbook",
    to: "/admin/guestbook?status=pending"
  },
  {
    key: "unanswered",
    labelKey: "admin-system.overview.tasks.unanswered",
    to: "/admin/comments?unanswered=true"
  },
  {
    key: "unansweredGuestbook",
    labelKey: "admin-system.overview.tasks.unansweredGuestbook",
    to: "/admin/guestbook?unanswered=true"
  }
];
function overviewEditorPath(item) {
  const domain = overviewDomains.find((value) => value.domain === item.domain);
  return item.domain === "flash" ? `${domain.path}?edit=${encodeURIComponent(item.id)}` : `${domain.path}/${encodeURIComponent(item.id)}`;
}
var OverviewMetrics_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "OverviewMetrics",
  __ssrInlineRender: true,
  props: { overview: {} },
  setup(__props) {
    const props = __props;
    const { t, n } = useI18n();
    const counts = computed(() => props.overview.counts);
    const trends = computed(() => props.overview.trends);
    const sum = (values) => values.reduce((total, value) => total + value, 0);
    const series = (key) => trends.value?.map((day) => ({
      date: day.date,
      value: day[key]
    })) ?? null;
    const metrics = computed(() => {
      const value = counts.value;
      const contentTotal = value ? sum(overviewDomains.map((domain) => value[domain.total] ?? 0)) : null;
      const pending = value ? sum(overviewTasks.map((task) => value[task.key] ?? 0)) : null;
      const recentContent = trends.value ? sum(trends.value.map((day) => day.content)) : null;
      const recentInteractions = trends.value ? sum(trends.value.map((day) => day.interactions)) : null;
      const format = (count) => count === null ? null : n(count);
      return [
        {
          key: "content",
          icon: "lucide:library",
          label: t("admin-system.overview.metrics.content"),
          value: format(contentTotal),
          hint: recentContent === null ? t("admin-system.overview.metrics.trendUnavailable") : t("admin-system.overview.metrics.contentHint", { count: recentContent }),
          trend: series("content")
        },
        {
          key: "interactions",
          icon: "lucide:messages-square",
          label: t("admin-system.overview.metrics.interactions"),
          value: format(recentInteractions),
          hint: recentInteractions === null ? t("admin-system.overview.metrics.trendUnavailable") : t("admin-system.overview.metrics.interactionsHint"),
          trend: series("interactions")
        },
        {
          key: "views",
          icon: "lucide:eye",
          label: t("admin-system.overview.metrics.views"),
          value: format(value?.views ?? null),
          hint: t("admin-system.overview.metrics.viewsHint"),
          trend: null
        },
        {
          key: "pending",
          icon: "lucide:inbox",
          label: t("admin-system.overview.metrics.pending"),
          value: format(pending),
          hint: pending ? t("admin-system.overview.metrics.pendingHint") : t("admin-system.overview.metrics.pendingDone"),
          trend: null
        }
      ];
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_AdminTrendBars = TrendBars_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "overview-metrics" }, _attrs))} data-v-9a0d7f98><!--[-->`);
      ssrRenderList$1(unref(metrics), (metric) => {
        _push(`<article class="admin-card overview-metric" data-v-9a0d7f98><div class="overview-metric__top" data-v-9a0d7f98><p class="overview-metric__label" data-v-9a0d7f98>${ssrInterpolate(metric.label)}</p><span class="${ssrRenderClass([`is-${metric.key}`, "overview-metric__icon-badge"])}" data-v-9a0d7f98>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: metric.icon,
          "aria-hidden": "true"
        }, null, _parent));
        _push(`</span></div><p class="overview-metric__value" data-v-9a0d7f98>${ssrInterpolate(metric.value ?? "\u2014")}</p><p class="overview-metric__hint" data-v-9a0d7f98>${ssrInterpolate(metric.hint)}</p>`);
        if (metric.trend) _push(ssrRenderComponent(_component_AdminTrendBars, {
          class: "overview-metric__trend",
          days: metric.trend,
          label: metric.label
        }, null, _parent));
        else _push(`<!---->`);
        _push(`</article>`);
      });
      _push(`<!--]--></div>`);
    };
  }
});
var _sfc_setup$5 = OverviewMetrics_vue_vue_type_script_setup_true_lang_default.setup;
OverviewMetrics_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/OverviewMetrics.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var OverviewMetrics_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(OverviewMetrics_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-9a0d7f98"]]), { __name: "AdminOverviewMetrics" });
var OverviewTasks_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "OverviewTasks",
  __ssrInlineRender: true,
  props: {
    counts: {},
    pending: { type: Boolean }
  },
  emits: ["reload"],
  setup(__props) {
    const { t } = useI18n();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_NuxtLink = NuxtLink;
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "admin-card",
        "aria-labelledby": "overview-tasks"
      }, _attrs))} data-v-227b8315><h2 id="overview-tasks" data-v-227b8315>${ssrInterpolate(unref(t)("admin-system.overview.tasksTitle"))}</h2>`);
      if (!__props.counts) _push(`<p role="alert" data-v-227b8315>${ssrInterpolate(unref(t)("admin-system.overview.countsUnavailable"))}<button type="button"${ssrIncludeBooleanAttr(__props.pending) ? " disabled" : ""} data-v-227b8315>${ssrInterpolate(unref(t)("admin-system.overview.reloadCounts"))}</button></p>`);
      else {
        _push(`<!--[-->`);
        if (unref(overviewTasks).every((task) => __props.counts[task.key] === 0)) {
          _push(`<p class="overview__empty" data-v-227b8315>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:circle-check",
            "aria-hidden": "true"
          }, null, _parent));
          _push(`${ssrInterpolate(unref(t)("admin-system.overview.noTasks"))}</p>`);
        } else _push(`<!---->`);
        _push(`<div class="overview__stats overview__tasks" data-v-227b8315><!--[-->`);
        ssrRenderList$1(unref(overviewTasks), (task) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: task.key,
            to: task.to,
            class: { "is-pending": __props.counts[task.key] }
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<span data-v-227b8315${_scopeId}>${ssrInterpolate(unref(t)(task.labelKey))}</span><strong data-v-227b8315${_scopeId}>${ssrInterpolate(__props.counts[task.key])}</strong>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:chevron-right",
                  "aria-hidden": "true"
                }, null, _parent2, _scopeId));
              } else return [
                createVNode("span", null, toDisplayString(unref(t)(task.labelKey)), 1),
                createVNode("strong", null, toDisplayString(__props.counts[task.key]), 1),
                createVNode(_component_Icon, {
                  name: "lucide:chevron-right",
                  "aria-hidden": "true"
                })
              ];
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div><!--]-->`);
      }
      _push(`<details data-v-227b8315><summary data-v-227b8315>${ssrInterpolate(unref(t)("admin-system.overview.countingRules"))}</summary><p data-v-227b8315>${ssrInterpolate(unref(t)("admin-system.overview.rulesUnanswered"))}</p><p data-v-227b8315>${ssrInterpolate(unref(t)("admin-system.overview.rulesPending"))}</p><p data-v-227b8315>${ssrInterpolate(unref(t)("admin-system.overview.rulesOther"))}</p></details></section>`);
    };
  }
});
var _sfc_setup$4 = OverviewTasks_vue_vue_type_script_setup_true_lang_default.setup;
OverviewTasks_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/OverviewTasks.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var OverviewTasks_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(OverviewTasks_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-227b8315"]]), { __name: "AdminOverviewTasks" });
var OverviewRecent_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "OverviewRecent",
  __ssrInlineRender: true,
  props: {
    items: {},
    pending: { type: Boolean }
  },
  emits: ["reload"],
  setup(__props) {
    const { t } = useI18n();
    function formatTime(value) {
      return formatDateTime(value, { hour12: false });
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "admin-card",
        "aria-labelledby": "overview-recent"
      }, _attrs))} data-v-07587170><h2 id="overview-recent" data-v-07587170>${ssrInterpolate(unref(t)("admin-system.overview.recentTitle"))}</h2>`);
      if (__props.items === null) _push(`<p role="alert" data-v-07587170>${ssrInterpolate(unref(t)("admin-system.overview.recentUnavailable"))}<button type="button"${ssrIncludeBooleanAttr(__props.pending) ? " disabled" : ""} data-v-07587170>${ssrInterpolate(unref(t)("admin-system.overview.reloadRecent"))}</button></p>`);
      else if (!__props.items.length) _push(`<p data-v-07587170>${ssrInterpolate(unref(t)("admin-system.overview.recentEmpty"))}</p>`);
      else {
        _push(`<ul class="overview__recent" data-v-07587170><!--[-->`);
        ssrRenderList$1(__props.items, (item) => {
          _push(`<li data-v-07587170>`);
          _push(ssrRenderComponent(_component_NuxtLink, { to: unref(overviewEditorPath)(item) }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(`${ssrInterpolate(item.title)}`);
              else return [createTextVNode(toDisplayString(item.title), 1)];
            }),
            _: 2
          }, _parent));
          _push(`<span data-v-07587170><span class="${ssrRenderClass([`is-${item.status}`, "overview__status"])}" data-v-07587170>${ssrInterpolate(unref(t)(`admin-system.overview.status.${item.status}`))}</span> ${ssrInterpolate(unref(t)(`admin-system.overview.domains.${item.domain}`))} \xB7 ${ssrInterpolate(formatTime(item.updatedAt))}</span></li>`);
        });
        _push(`<!--]--></ul>`);
      }
      _push(`</section>`);
    };
  }
});
var _sfc_setup$3 = OverviewRecent_vue_vue_type_script_setup_true_lang_default.setup;
OverviewRecent_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/OverviewRecent.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var OverviewRecent_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(OverviewRecent_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-07587170"]]), { __name: "AdminOverviewRecent" });
var OverviewDrafts_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "OverviewDrafts",
  __ssrInlineRender: true,
  props: { counts: {} },
  setup(__props) {
    const { t } = useI18n();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      const _component_i18n_t = resolveComponent("i18n-t");
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "admin-card",
        "aria-labelledby": "overview-drafts"
      }, _attrs))} data-v-b24626e5><h2 id="overview-drafts" data-v-b24626e5>${ssrInterpolate(unref(t)("admin-system.overview.draftsTitle"))}</h2>`);
      if (!__props.counts) _push(`<p role="alert" data-v-b24626e5>${ssrInterpolate(unref(t)("admin-system.overview.contentUnavailable"))}</p>`);
      else {
        _push(`<div class="overview__stats overview__domains" data-v-b24626e5><!--[-->`);
        ssrRenderList$1(unref(overviewDomains), (domain) => {
          _push(`<article data-v-b24626e5>`);
          _push(ssrRenderComponent(_component_NuxtLink, { to: domain.path }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_Icon, { name: domain.icon }, null, _parent2, _scopeId));
                _push2(`${ssrInterpolate(unref(t)("admin-system.overview.domainTotal", {
                  label: unref(t)(domain.labelKey),
                  count: __props.counts[domain.total]
                }, __props.counts[domain.total] ?? 0))}`);
              } else return [createVNode(_component_Icon, { name: domain.icon }, null, 8, ["name"]), createTextVNode(toDisplayString(unref(t)("admin-system.overview.domainTotal", {
                label: unref(t)(domain.labelKey),
                count: __props.counts[domain.total]
              }, __props.counts[domain.total] ?? 0)), 1)];
            }),
            _: 2
          }, _parent));
          _push(ssrRenderComponent(_component_NuxtLink, { to: domain.path + "?status=draft" }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(ssrRenderComponent(_component_i18n_t, {
                keypath: "admin-system.overview.draftCount",
                plural: __props.counts[domain.drafts] ?? 0,
                scope: "global"
              }, {
                count: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) _push3(`<strong data-v-b24626e5${_scopeId2}>${ssrInterpolate(__props.counts[domain.drafts])}</strong>`);
                  else return [createVNode("strong", null, toDisplayString(__props.counts[domain.drafts]), 1)];
                }),
                _: 2
              }, _parent2, _scopeId));
              else return [createVNode(_component_i18n_t, {
                keypath: "admin-system.overview.draftCount",
                plural: __props.counts[domain.drafts] ?? 0,
                scope: "global"
              }, {
                count: withCtx(() => [createVNode("strong", null, toDisplayString(__props.counts[domain.drafts]), 1)]),
                _: 2
              }, 1032, ["plural"])];
            }),
            _: 2
          }, _parent));
          _push(`</article>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`<footer class="overview__drafts-footer" data-v-b24626e5><p data-v-b24626e5>${ssrInterpolate(unref(t)("admin-system.overview.draftsNote"))}</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/posts?status=trash" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:trash-2",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`${ssrInterpolate(unref(t)("admin-system.overview.trash"))}`);
            if (__props.counts) _push2(`<span data-v-b24626e5${_scopeId}> \xB7 ${ssrInterpolate(unref(t)("admin-system.overview.trashCount", { count: __props.counts.trashed }, __props.counts.trashed ?? 0))}</span>`);
            else _push2(`<!---->`);
          } else return [
            createVNode(_component_Icon, {
              name: "lucide:trash-2",
              "aria-hidden": "true"
            }),
            createTextVNode(toDisplayString(unref(t)("admin-system.overview.trash")), 1),
            __props.counts ? (openBlock(), createBlock("span", { key: 0 }, " \xB7 " + toDisplayString(unref(t)("admin-system.overview.trashCount", { count: __props.counts.trashed }, __props.counts.trashed ?? 0)), 1)) : createCommentVNode("", true)
          ];
        }),
        _: 1
      }, _parent));
      _push(`</footer></section>`);
    };
  }
});
var _sfc_setup$2 = OverviewDrafts_vue_vue_type_script_setup_true_lang_default.setup;
OverviewDrafts_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/OverviewDrafts.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var OverviewDrafts_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(OverviewDrafts_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b24626e5"]]), { __name: "AdminOverviewDrafts" });
var OperationsSummary_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "OperationsSummary",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useAdminApi();
    const { data, pending, error, refresh } = useAdminReadResource();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_NuxtLink = NuxtLink;
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "operations-summary",
        "aria-labelledby": "operations-summary-title"
      }, _attrs))} data-v-4b3228ee><h2 id="operations-summary-title" data-v-4b3228ee>${ssrInterpolate(unref(t)("admin-system.opsSummary.title"))}</h2>`);
      if (unref(pending) || unref(error)) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        pending: unref(pending),
        title: unref(error) || unref(t)("admin-system.opsSummary.loading"),
        compact: !!unref(data),
        onRetry: unref(refresh)
      }, null, _parent));
      else _push(`<!---->`);
      if (unref(data)) {
        _push(`<!--[--><p data-v-4b3228ee>`);
        _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/notifications" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("admin-system.opsSummary.notifications"))}`);
              if (unref(data).notifications) _push2(`<span data-v-4b3228ee${_scopeId}> \xB7 ${ssrInterpolate(unref(t)("admin-system.opsSummary.unread", { count: unref(data).notifications.unread }, unref(data).notifications.unread))}</span>`);
              else _push2(`<!---->`);
            } else return [createTextVNode(toDisplayString(unref(t)("admin-system.opsSummary.notifications")), 1), unref(data).notifications ? (openBlock(), createBlock("span", { key: 0 }, " \xB7 " + toDisplayString(unref(t)("admin-system.opsSummary.unread", { count: unref(data).notifications.unread }, unref(data).notifications.unread)), 1)) : createCommentVNode("", true)];
          }),
          _: 1
        }, _parent));
        if (!unref(data).notifications) _push(`<span data-v-4b3228ee> \xB7 ${ssrInterpolate(unref(t)("admin-system.opsSummary.unreadUnavailable"))}</span>`);
        else _push(`<!---->`);
        _push(`</p><p data-v-4b3228ee>${ssrInterpolate(unref(t)("admin-system.opsSummary.readNote"))}</p>`);
        if (unref(data).operations?.runtime) {
          _push(`<!--[-->`);
          if (unref(data).operations.runtime.failures) _push(`<p role="alert" data-v-4b3228ee>${ssrInterpolate(unref(t)("admin-system.opsSummary.failures", { count: unref(data).operations.runtime.failures }, unref(data).operations.runtime.failures))}</p>`);
          else _push(`<!---->`);
          _push(`<p data-v-4b3228ee>${ssrInterpolate(unref(t)("admin-system.opsSummary.lastVerifiedBackup", { time: ("formatDateTime" in _ctx ? _ctx.formatDateTime : unref(formatDateTime))(unref(data).operations.runtime.lastVerifiedBackup) || unref(t)("admin-system.opsSummary.noRecord") }))}</p><p data-v-4b3228ee>${ssrInterpolate(unref(t)("admin-system.opsSummary.lastRecovery", { time: ("formatDateTime" in _ctx ? _ctx.formatDateTime : unref(formatDateTime))(unref(data).operations.runtime.lastRecovery) || unref(t)("admin-system.opsSummary.noRecord") }))}</p>`);
          if (unref(data).operations.backupOverdue || unref(data).operations.storage?.low) _push(`<p role="alert" data-v-4b3228ee>${ssrInterpolate(unref(t)("admin-system.opsSummary.backupWarning"))}</p>`);
          else _push(`<!---->`);
          _push(`<!--]-->`);
        } else _push(`<p role="alert" data-v-4b3228ee>${ssrInterpolate(unref(t)("admin-system.opsSummary.runtimeUnavailable"))}</p>`);
        if (!unref(data).notifications || !unref(data).operations?.runtime) _push(`<button type="button"${ssrIncludeBooleanAttr(unref(pending)) ? " disabled" : ""} data-v-4b3228ee>${ssrInterpolate(unref(t)("admin-system.opsSummary.reload"))}</button>`);
        else _push(`<!---->`);
        _push(`<!--]-->`);
      } else _push(`<!---->`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/operations" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(unref(t)("admin-system.opsSummary.viewOperations"))}`);
          else return [createTextVNode(toDisplayString(unref(t)("admin-system.opsSummary.viewOperations")), 1)];
        }),
        _: 1
      }, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup$1 = OperationsSummary_vue_vue_type_script_setup_true_lang_default.setup;
OperationsSummary_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/OperationsSummary.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var OperationsSummary_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(OperationsSummary_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-4b3228ee"]]), { __name: "AdminOperationsSummary" });
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useSeoMeta({
      title: () => t("admin-system.overview.title"),
      robots: "noindex, nofollow"
    });
    useAdminApi();
    const { data, pending, error, refresh: load } = useAdminReadResource();
    useSiteInfo();
    const greeting = ref("");
    function formatTime(value) {
      return formatDateTime(value, { hour12: false });
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_NuxtLink = NuxtLink;
      const _component_AdminListSkeleton = ListSkeleton_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_AdminOverviewMetrics = OverviewMetrics_default;
      const _component_AdminOverviewTasks = OverviewTasks_default;
      const _component_AdminOverviewRecent = OverviewRecent_default;
      const _component_AdminOverviewDrafts = OverviewDrafts_default;
      const _component_AdminOperationsSummary = OperationsSummary_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "overview" }, _attrs))} data-v-87ddf6a9><header class="overview__header" data-v-87ddf6a9><div data-v-87ddf6a9><h1 data-v-87ddf6a9>${ssrInterpolate(unref(t)("admin-system.overview.title"))}</h1><p data-v-87ddf6a9>`);
      if (unref(greeting)) _push(`<!--[-->${ssrInterpolate(unref(greeting))} \xB7 <!--]-->`);
      else _push(`<!---->`);
      _push(`${ssrInterpolate(unref(t)("admin-system.overview.subtitle"))}</p></div><button type="button" class="admin-btn admin-btn--ghost"${ssrIncludeBooleanAttr(unref(pending)) ? " disabled" : ""} data-v-87ddf6a9>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:refresh-cw",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`${ssrInterpolate(unref(t)("admin-system.overview.refresh"))}</button></header><nav class="overview__quick"${ssrRenderAttr("aria-label", unref(t)("admin-system.overview.quickCreate"))} data-v-87ddf6a9><!--[-->`);
      ssrRenderList$1(unref(overviewDomains), (domain) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: domain.domain,
          to: domain.domain === "flash" ? "/admin/flashes?create=true" : domain.path + "/new",
          class: { "overview__quick-primary": domain.domain === "post" }
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, { name: domain.icon }, null, _parent2, _scopeId));
              _push2(`${ssrInterpolate(unref(t)(`admin-system.overview.create.${domain.domain}`))}`);
            } else return [createVNode(_component_Icon, { name: domain.icon }, null, 8, ["name"]), createTextVNode(toDisplayString(unref(t)(`admin-system.overview.create.${domain.domain}`)), 1)];
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></nav>`);
      if (unref(pending) && !unref(error)) _push(ssrRenderComponent(_component_AdminListSkeleton, {
        label: unref(t)("admin-system.overview.loading"),
        rows: !!unref(data) ? 0 : 4,
        variant: "cards"
      }, null, _parent));
      else _push(`<!---->`);
      if (unref(error)) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        compact: !!unref(data),
        pending: unref(pending),
        title: unref(error),
        onRetry: unref(load)
      }, null, _parent));
      else _push(`<!---->`);
      if (unref(error) && unref(data)) _push(`<p role="status" data-v-87ddf6a9>${ssrInterpolate(unref(t)("admin-system.overview.stale"))}</p>`);
      else _push(`<!---->`);
      if (unref(data)) {
        _push(`<!--[-->`);
        _push(ssrRenderComponent(_component_AdminOverviewMetrics, { overview: unref(data) }, null, _parent));
        _push(`<div class="overview__columns" data-v-87ddf6a9>`);
        _push(ssrRenderComponent(_component_AdminOverviewTasks, {
          counts: unref(data).counts,
          pending: unref(pending),
          onReload: unref(load)
        }, null, _parent));
        _push(ssrRenderComponent(_component_AdminOverviewRecent, {
          items: unref(data).recentContent,
          pending: unref(pending),
          onReload: unref(load)
        }, null, _parent));
        _push(`</div>`);
        _push(ssrRenderComponent(_component_AdminOverviewDrafts, { counts: unref(data).counts }, null, _parent));
        _push(`<p class="overview__time" data-v-87ddf6a9>${ssrInterpolate(unref(t)("admin-system.overview.readAt", { time: formatTime(unref(data).generatedAt) }))}</p><!--]-->`);
      } else _push(`<!---->`);
      _push(ssrRenderComponent(_component_AdminOperationsSummary, null, null, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var admin_default = /* @__PURE__ */ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-87ddf6a9"]]);

export { admin_default as default };
//# sourceMappingURL=admin-C6GTIWOO.mjs.map
