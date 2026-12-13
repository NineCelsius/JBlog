import { _ as _plugin_vue_export_helper_default, u as useI18n, k as useRoute, w as usePageSeo, S as StateBlock_default, s as ssrRenderList$1, C as ClientOnly, a4 as renderList$1, x as components_default, c as useRouter, d as useNuxtApp, M as usePublicReadData, b as useCurrentUser, o as onBeforeRouteLeave, N as NuxtLink, aM as SearchBox_default, f as useState, g as randomUuid, A as useSiteTimeZone, e as currentTranslate, r as refreshNuxtData, U as siteDateTime } from '../virtual/entry.mjs';
import { u as useModalFocus } from './useModalFocus-C_X7mrXZ.mjs';
import { C as ContextDrawer_default } from './ContextDrawer-CaFXIBxE.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { r as readEditorRecoveries, e as editorRecoveryKey } from './editorRecoveryStorage-CWeSsviX.mjs';
import { B as BackLink_default } from './BackLink-CaymjbD2.mjs';
import { c as currencyOptions, a as useSubscriptionRepository, p as publicSubscriptionQuery, u as useSubscriptionToday, f as filterSubscriptions, r as require_subscription_domain, d as rateConfig, e as categoryLabel, g as stateLabel, h as cycleSuffix, b as subscriptionErrorMessage, i as isOneOf, j as categoryOptions, k as stateOptions, l as cycleLabel, m as cycleOptions, n as publicationLabel, o as publicationOptions } from './labels-_hHgmCKj.mjs';
import { P as PageFrame_default } from './PageFrame-DQ7VBdN0.mjs';
import { P as PageHeader_default } from './PageHeader-BBJkjLrt.mjs';
import { u as usePageRequestScope } from './usePageRequestScope-CR0pXGSn.mjs';
import { defineComponent, ref, withAsyncContext, watch, mergeProps, withCtx, unref, isRef, createVNode, openBlock, createBlock, createCommentVNode, toDisplayString, Fragment, withDirectives, vShow, createTextVNode, computed, reactive, onScopeDispose, nextTick, useId, inject, useTemplateRef, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderAttrs, ssrRenderClass, ssrRenderStyle, ssrRenderTeleport, ssrRenderSlot } from 'vue/server-renderer';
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
import './scrollRoot-CUX1I2dM.mjs';
import './useScrollProgress-DUwQDofy.mjs';
import './apiError-ow5lDKtu.mjs';
import '@vueuse/core';

var import_subscription_domain = require_subscription_domain();
var Stats_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Stats",
  __ssrInlineRender: true,
  props: {
    stats: {},
    currency: {},
    rates: {},
    estimate: {}
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const methodId = useId(), methodOpen = ref(false);
    const selected = computed(() => props.stats.currencies.find((item) => item.currency === props.currency));
    const monthlyAmount = computed(() => selected.value?.monthlyAmount ?? 0);
    const annualAmount = computed(() => selected.value?.annualAmount ?? 0);
    const converted = computed(() => props.rates && props.rates.base !== props.currency ? (0, import_subscription_domain.convertAmount)(monthlyAmount.value, props.currency, props.rates) : null);
    const spending = computed(() => props.stats.spending?.find((item) => item.currency === props.currency) ?? null);
    const amountNumber = (amount) => (0, import_subscription_domain.formatAmount)(amount, props.currency).slice(props.currency.length + 1);
    const monthlyNumber = computed(() => amountNumber(monthlyAmount.value));
    const orderedCategories = computed(() => [...selected.value?.categories ?? []].sort((a, b) => b.annualAmount - a.annualAmount));
    const positiveCategories = computed(() => orderedCategories.value.filter((item) => item.annualAmount > 0));
    const chartHeight = computed(() => Math.max(108, positiveCategories.value.length * 42 + 12));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_ClientOnly = ClientOnly;
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "subscription-overview",
        "aria-label": _ctx.$t("misc.subscription.stats.label"),
        "data-currency": __props.currency
      }, _attrs))} data-v-5fa9fbc8><div class="subscription-overview__main" data-v-5fa9fbc8><div class="subscription-budget" data-v-5fa9fbc8><div class="subscription-budget__heading" data-v-5fa9fbc8><h2 data-v-5fa9fbc8>${ssrInterpolate(_ctx.$t("misc.subscription.stats.monthlyTitle", { currency: __props.currency }))}</h2><button type="button" class="subscription-budget__info"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.stats.methodToggle"))}${ssrRenderAttr("aria-expanded", unref(methodOpen))}${ssrRenderAttr("aria-controls", unref(methodId))} data-v-5fa9fbc8>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:info",
        size: "18"
      }, null, _parent));
      _push(`</button></div><p class="subscription-budget__amount"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.stats.monthlyLabel", { amount: unref(import_subscription_domain.formatAmount)(unref(monthlyAmount), __props.currency) }))} data-v-5fa9fbc8><strong class="${ssrRenderClass({ "subscription-budget__number--long": unref(monthlyNumber).length > 10 })}" data-v-5fa9fbc8>${ssrInterpolate(unref(monthlyNumber))}</strong><span data-v-5fa9fbc8>${ssrInterpolate(_ctx.$t("misc.subscription.cycleSuffix.monthly"))}</span></p><p class="subscription-budget__annual" data-v-5fa9fbc8>${ssrInterpolate(_ctx.$t("misc.subscription.stats.annual", { amount: unref(import_subscription_domain.formatAmount)(unref(annualAmount), __props.currency) }))}<span aria-hidden="true" data-v-5fa9fbc8> \xB7 </span><span data-v-5fa9fbc8>${ssrInterpolate(_ctx.$t("misc.subscription.stats.recurringCount", { count: unref(selected)?.recurringCount ?? 0 }, unref(selected)?.recurringCount ?? 0))}</span></p>`);
      if (unref(converted) !== null && __props.rates) _push(`<p class="subscription-budget__annual" data-v-5fa9fbc8>${ssrInterpolate(_ctx.$t("misc.subscription.stats.converted", { amount: unref(import_subscription_domain.formatAmount)(unref(converted), __props.rates.base) }))}</p>`);
      else _push(`<!---->`);
      if (unref(spending)) {
        _push(`<p class="subscription-budget__annual" data-v-5fa9fbc8>${ssrInterpolate(_ctx.$t("misc.subscription.stats.spent", { amount: unref(import_subscription_domain.formatAmount)(unref(spending).amount, __props.currency) }))}`);
        if (unref(spending).unknownCount) _push(`<span data-v-5fa9fbc8> \xB7 ${ssrInterpolate(_ctx.$t("misc.subscription.stats.spentUnknown", { count: unref(spending).unknownCount }, unref(spending).unknownCount))}</span>`);
        else _push(`<!---->`);
        _push(`</p>`);
      } else _push(`<!---->`);
      if (__props.estimate && __props.estimate.monthly) {
        _push(`<p class="subscription-budget__estimate" data-v-5fa9fbc8>${ssrInterpolate(_ctx.$t("misc.subscription.stats.estimateTotal", { amount: unref(import_subscription_domain.formatAmount)(__props.estimate.monthly, __props.estimate.base) }))}`);
        if (__props.estimate.missing.length) _push(`<span data-v-5fa9fbc8> \xB7 ${ssrInterpolate(_ctx.$t("misc.subscription.stats.estimateMissing", { currencies: __props.estimate.missing.join(" / ") }))}</span>`);
        else _push(`<!---->`);
        if (__props.estimate.updatedAt) _push(`<small data-v-5fa9fbc8>${ssrInterpolate(_ctx.$t("misc.subscription.stats.ratesAsOf", { date: __props.estimate.updatedAt }))}</small>`);
        else _push(`<!---->`);
        _push(`</p>`);
      } else _push(`<!---->`);
      _push(`</div><figure class="subscription-breakdown" data-v-5fa9fbc8><figcaption data-v-5fa9fbc8>${ssrInterpolate(_ctx.$t("misc.subscription.stats.breakdownTitle", { currency: __props.currency }))}</figcaption>`);
      if (unref(positiveCategories).length) _push(ssrRenderComponent(_component_ClientOnly, null, { fallback: withCtx((_, _push2, _parent2, _scopeId) => {
        if (_push2) _push2(`<div class="subscription-breakdown__loading" style="${ssrRenderStyle({ minHeight: `${unref(chartHeight)}px` })}" role="status" data-v-5fa9fbc8${_scopeId}>${ssrInterpolate(_ctx.$t("misc.subscription.stats.chartLoading"))}</div>`);
        else return [createVNode("div", {
          class: "subscription-breakdown__loading",
          style: { minHeight: `${unref(chartHeight)}px` },
          role: "status"
        }, toDisplayString(_ctx.$t("misc.subscription.stats.chartLoading")), 5)];
      }) }, _parent));
      else _push(`<p class="subscription-breakdown__empty" data-v-5fa9fbc8>${ssrInterpolate(unref(selected)?.count ? _ctx.$t("misc.subscription.stats.noRecurring") : _ctx.$t("misc.subscription.stats.noItems", { currency: __props.currency }))}</p>`);
      _push(`<details class="subscription-disclosure" data-v-5fa9fbc8><summary data-v-5fa9fbc8>${ssrInterpolate(_ctx.$t("misc.subscription.stats.details"))}`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:chevron-down",
        size: "14"
      }, null, _parent));
      _push(`</summary>`);
      if (unref(selected)?.categories.length) {
        _push(`<ul class="subscription-breakdown__list" data-v-5fa9fbc8><!--[-->`);
        ssrRenderList$1(unref(orderedCategories), (category) => {
          _push(`<li data-v-5fa9fbc8><span data-v-5fa9fbc8>${ssrInterpolate(unref(categoryLabel)(category.category, unref(t)))}<small data-v-5fa9fbc8>${ssrInterpolate(_ctx.$t("misc.subscription.stats.recordCount", { count: category.count }, category.count))}</small></span><strong data-v-5fa9fbc8>${ssrInterpolate(_ctx.$t("misc.subscription.stats.perYear", { amount: unref(import_subscription_domain.formatAmount)(category.annualAmount, __props.currency) }))}</strong></li>`);
        });
        _push(`<!--]--></ul>`);
      } else _push(`<p data-v-5fa9fbc8>${ssrInterpolate(_ctx.$t("misc.subscription.stats.noCategories"))}</p>`);
      _push(`</details></figure></div>`);
      if (unref(methodOpen)) _push(`<div${ssrRenderAttr("id", unref(methodId))} class="subscription-budget__method" role="region"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.stats.methodLabel"))} data-v-5fa9fbc8><p data-v-5fa9fbc8>${ssrInterpolate(_ctx.$t("misc.subscription.stats.methodScope", {
        asOf: __props.stats.asOf,
        currency: __props.currency,
        count: unref(selected)?.count ?? 0
      }, unref(selected)?.count ?? 0))}</p><p data-v-5fa9fbc8>${ssrInterpolate(_ctx.$t("misc.subscription.stats.methodRecurring"))}</p><p data-v-5fa9fbc8>${ssrInterpolate(_ctx.$t("misc.subscription.stats.methodOneTime", { amount: unref(import_subscription_domain.formatAmount)(unref(selected)?.oneTimeAmount ?? 0, __props.currency) }))}</p></div>`);
      else _push(`<!---->`);
      _push(`</section>`);
    };
  }
});
var _sfc_setup$18 = Stats_vue_vue_type_script_setup_true_lang_default.setup;
Stats_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/subscription/Stats.vue");
  return _sfc_setup$18 ? _sfc_setup$18(props, ctx) : void 0;
};
var Stats_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Stats_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-5fa9fbc8"]]), { __name: "SubscriptionStats" });
var Filters_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Filters",
  __ssrInlineRender: true,
  props: {
    query: {},
    disabled: { type: Boolean },
    compact: { type: Boolean }
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    const { t } = useI18n();
    const categoryKeys = categoryOptions, stateKeys = stateOptions;
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "subscription-ui subscription-grid" }, _attrs))} data-v-2b267c52>`);
      if (!__props.compact) _push(`<label data-v-2b267c52>${ssrInterpolate(_ctx.$t("misc.subscription.filters.search"))}<input${ssrRenderAttr("value", __props.query.q ?? "")} type="search" maxlength="200"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.filters.search"))}${ssrRenderAttr("placeholder", _ctx.$t("misc.subscription.filters.searchPlaceholder"))}${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""} data-v-2b267c52></label>`);
      else _push(`<!---->`);
      _push(`<label data-v-2b267c52>${ssrInterpolate(_ctx.$t("misc.subscription.filters.category"))}<select${ssrRenderAttr("value", __props.query.category ?? "")}${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.filters.categoryLabel"))}${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""} data-v-2b267c52><option value="" data-v-2b267c52>${ssrInterpolate(_ctx.$t("misc.subscription.filters.allCategories"))}</option><!--[-->`);
      ssrRenderList$1(unref(categoryKeys), (key) => {
        _push(`<option${ssrRenderAttr("value", key)} data-v-2b267c52>${ssrInterpolate(unref(categoryLabel)(key, unref(t)))}</option>`);
      });
      _push(`<!--]--></select></label>`);
      if (!__props.compact) {
        _push(`<label data-v-2b267c52>${ssrInterpolate(_ctx.$t("misc.subscription.filters.currency"))}<select${ssrRenderAttr("value", __props.query.currency ?? "")}${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.filters.currencyLabel"))}${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""} data-v-2b267c52><option value="" data-v-2b267c52>${ssrInterpolate(_ctx.$t("misc.subscription.filters.allCurrencies"))}</option><!--[-->`);
        ssrRenderList$1(unref(currencyOptions), (currency) => {
          _push(`<option${ssrRenderAttr("value", currency)} data-v-2b267c52>${ssrInterpolate(currency)}</option>`);
        });
        _push(`<!--]--></select></label>`);
      } else _push(`<!---->`);
      _push(`<label data-v-2b267c52>${ssrInterpolate(_ctx.$t("misc.subscription.filters.status"))}<select${ssrRenderAttr("value", __props.query.subscriptionStatus ?? "")}${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.filters.statusLabel"))}${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""} data-v-2b267c52><option value="" data-v-2b267c52>${ssrInterpolate(_ctx.$t("misc.subscription.filters.allStatuses"))}</option><!--[-->`);
      ssrRenderList$1(unref(stateKeys), (key) => {
        _push(`<option${ssrRenderAttr("value", key)} data-v-2b267c52>${ssrInterpolate(unref(stateLabel)(key, unref(t)))}</option>`);
      });
      _push(`<!--]--></select></label><label data-v-2b267c52>${ssrInterpolate(_ctx.$t("misc.subscription.filters.sort"))}<select${ssrRenderAttr("value", __props.query.sort ?? "manual")}${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.filters.sortLabel"))}${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""} data-v-2b267c52><option value="manual" data-v-2b267c52>${ssrInterpolate(_ctx.$t("misc.subscription.filters.sortManual"))}</option><option value="amount-asc" data-v-2b267c52>${ssrInterpolate(_ctx.$t("misc.subscription.filters.sortAmountAsc"))}</option><option value="amount-desc" data-v-2b267c52>${ssrInterpolate(_ctx.$t("misc.subscription.filters.sortAmountDesc"))}</option></select></label></div>`);
    };
  }
});
var _sfc_setup$17 = Filters_vue_vue_type_script_setup_true_lang_default.setup;
Filters_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/subscription/Filters.vue");
  return _sfc_setup$17 ? _sfc_setup$17(props, ctx) : void 0;
};
var Filters_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Filters_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-2b267c52"]]), { __name: "SubscriptionFilters" });
var SubscriptionToolbar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "SubscriptionToolbar",
  __ssrInlineRender: true,
  props: {
    currency: {},
    total: {},
    searchText: {},
    controlsReady: { type: Boolean },
    query: {},
    filtered: { type: Boolean },
    sorted: { type: Boolean },
    filterCount: {}
  },
  emits: [
    "update:search-text",
    "search",
    "change-query",
    "clear-filters"
  ],
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const filtersOpen = ref(false);
    const sortLabel = computed(() => t(props.query.sort === "amount-asc" ? "misc.subscription.page.sortAsc" : "misc.subscription.page.sortDesc"));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonSearchBox = SearchBox_default;
      const _component_CommonContextDrawer = ContextDrawer_default;
      const _component_SubscriptionFilters = Filters_default;
      const _component_Icon = components_default;
      _push(`<!--[--><div class="subscription-toolbar" data-v-096881ff><h2 data-v-096881ff>${ssrInterpolate(_ctx.$t("misc.subscription.page.listTitle", { currency: __props.currency }))}`);
      if (__props.total !== null) _push(`<span role="status" data-v-096881ff> \xB7 ${ssrInterpolate(__props.total)}</span>`);
      else _push(`<!---->`);
      _push(`</h2><form class="subscription-search" role="search" data-v-096881ff>`);
      _push(ssrRenderComponent(_component_CommonSearchBox, {
        "model-value": __props.searchText,
        label: _ctx.$t("misc.subscription.page.searchLabel"),
        placeholder: _ctx.$t("misc.subscription.page.searchPlaceholder"),
        disabled: !__props.controlsReady,
        "onUpdate:modelValue": ($event) => _ctx.$emit("update:search-text", $event),
        onChange: ($event) => _ctx.$emit("search")
      }, null, _parent));
      _push(`</form>`);
      _push(ssrRenderComponent(_component_CommonContextDrawer, {
        open: unref(filtersOpen),
        "onUpdate:open": ($event) => isRef(filtersOpen) ? filtersOpen.value = $event : null,
        label: __props.filterCount ? _ctx.$t("misc.subscription.page.filtersCount", { count: __props.filterCount }) : _ctx.$t("misc.subscription.page.filters"),
        icon: "lucide:sliders-horizontal"
      }, {
        default: withCtx(({ close }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="subscription-ui subscription-stack" data-v-096881ff${_scopeId}><p class="subscription-note" data-v-096881ff${_scopeId}>${ssrInterpolate(_ctx.$t("misc.subscription.page.filtersNote", { currency: __props.currency }))}</p>`);
            _push2(ssrRenderComponent(_component_SubscriptionFilters, {
              query: __props.query,
              compact: "",
              disabled: !__props.controlsReady,
              onChange: ($event) => _ctx.$emit("change-query", $event)
            }, null, _parent2, _scopeId));
            _push2(`<div class="subscription-row" data-v-096881ff${_scopeId}><button type="button" data-v-096881ff${_scopeId}>${ssrInterpolate(_ctx.$t("misc.subscription.page.resetFilters"))}</button><button type="button" data-v-096881ff${_scopeId}>${ssrInterpolate(_ctx.$t("misc.subscription.page.viewResults"))}</button></div></div>`);
          } else return [createVNode("div", { class: "subscription-ui subscription-stack" }, [
            createVNode("p", { class: "subscription-note" }, toDisplayString(_ctx.$t("misc.subscription.page.filtersNote", { currency: __props.currency })), 1),
            createVNode(_component_SubscriptionFilters, {
              query: __props.query,
              compact: "",
              disabled: !__props.controlsReady,
              onChange: ($event) => _ctx.$emit("change-query", $event)
            }, null, 8, [
              "query",
              "disabled",
              "onChange"
            ]),
            createVNode("div", { class: "subscription-row" }, [createVNode("button", {
              type: "button",
              onClick: ($event) => _ctx.$emit("clear-filters")
            }, toDisplayString(_ctx.$t("misc.subscription.page.resetFilters")), 9, ["onClick"]), createVNode("button", {
              type: "button",
              onClick: close
            }, toDisplayString(_ctx.$t("misc.subscription.page.viewResults")), 9, ["onClick"])])
          ])];
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      if (__props.filtered || __props.sorted) {
        _push(`<div class="subscription-active-filters"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.page.activeFilters"))} data-v-096881ff>`);
        if (__props.query.q) _push(`<span data-v-096881ff>${ssrInterpolate(_ctx.$t("misc.subscription.page.activeSearch", { q: __props.query.q }))}</span>`);
        else _push(`<!---->`);
        if (__props.query.category) _push(`<span data-v-096881ff>${ssrInterpolate(unref(categoryLabel)(__props.query.category, unref(t)))}</span>`);
        else _push(`<!---->`);
        if (__props.query.subscriptionStatus) _push(`<span data-v-096881ff>${ssrInterpolate(unref(stateLabel)(__props.query.subscriptionStatus, unref(t)))}</span>`);
        else _push(`<!---->`);
        if (__props.sorted) _push(`<span data-v-096881ff>${ssrInterpolate(unref(sortLabel))}</span>`);
        else _push(`<!---->`);
        _push(`<button type="button" data-v-096881ff>${ssrInterpolate(_ctx.$t("misc.subscription.page.clearFilters"))} `);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:x",
          size: "14"
        }, null, _parent));
        _push(`</button></div>`);
      } else _push(`<!---->`);
      _push(`<!--]-->`);
    };
  }
});
var _sfc_setup$16 = SubscriptionToolbar_vue_vue_type_script_setup_true_lang_default.setup;
SubscriptionToolbar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/subscription/SubscriptionToolbar.vue");
  return _sfc_setup$16 ? _sfc_setup$16(props, ctx) : void 0;
};
var SubscriptionToolbar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(SubscriptionToolbar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-096881ff"]]), { __name: "SubscriptionToolbar" });
var History_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "History",
  __ssrInlineRender: true,
  props: { history: {} },
  setup(__props) {
    const props = __props, expanded = ref(false);
    const { t } = useI18n();
    const timeZone = useSiteTimeZone();
    const displayTime = (value) => siteDateTime(value, timeZone.value);
    const segments = computed(() => {
      const groups = [];
      for (const entry of props.history) {
        const last = groups.at(-1);
        if (last?.[0]?.currency === entry.currency && last[0].billingCycle === entry.billingCycle) last.push(entry);
        else groups.push([entry]);
      }
      return groups;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = ClientOnly;
      _push(`<details${ssrRenderAttrs(mergeProps({ class: "subscription-ui subscription-history" }, _attrs))} data-v-fc15a18a><summary data-v-fc15a18a>${ssrInterpolate(_ctx.$t("misc.subscription.history.summary", { count: __props.history.length }, __props.history.length))}</summary><p class="subscription-note" data-v-fc15a18a>${ssrInterpolate(_ctx.$t("misc.subscription.history.note"))}</p><ol data-v-fc15a18a><!--[-->`);
      ssrRenderList$1(__props.history, (entry, i) => {
        _push(`<li data-v-fc15a18a><strong data-v-fc15a18a>${ssrInterpolate(_ctx.$t(i === 0 ? "misc.subscription.history.initial" : "misc.subscription.history.change", {
          amount: unref(import_subscription_domain.formatAmount)(entry.amount, entry.currency),
          cycle: unref(cycleLabel)(entry.billingCycle, unref(t))
        }))}</strong><p data-v-fc15a18a>${ssrInterpolate(_ctx.$t("misc.subscription.history.times", {
          effective: displayTime(entry.effectiveAt),
          recorded: displayTime(entry.recordedAt)
        }))}</p>`);
        if (entry.reason) _push(`<p data-v-fc15a18a>${ssrInterpolate(entry.reason)}</p>`);
        else _push(`<!---->`);
        _push(`</li>`);
      });
      _push(`<!--]--></ol>`);
      if (unref(expanded)) {
        _push(`<!--[-->`);
        ssrRenderList$1(unref(segments), (segment, index) => {
          _push(`<section class="subscription-history__segment" data-v-fc15a18a><h3 data-v-fc15a18a>${ssrInterpolate(_ctx.$t("misc.subscription.history.segment", {
            currency: segment[0].currency,
            cycle: unref(cycleLabel)(segment[0].billingCycle, unref(t)),
            index: index + 1
          }))}</h3>`);
          _push(ssrRenderComponent(_component_ClientOnly, null, { fallback: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`<div class="subscription-chart-placeholder" data-v-fc15a18a${_scopeId}>${ssrInterpolate(_ctx.$t("misc.subscription.history.chartLoading"))}</div>`);
            else return [createVNode("div", { class: "subscription-chart-placeholder" }, toDisplayString(_ctx.$t("misc.subscription.history.chartLoading")), 1)];
          }) }, _parent));
          _push(`</section>`);
        });
        _push(`<!--]-->`);
      } else _push(`<!---->`);
      _push(`</details>`);
    };
  }
});
var _sfc_setup$15 = History_vue_vue_type_script_setup_true_lang_default.setup;
History_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/subscription/History.vue");
  return _sfc_setup$15 ? _sfc_setup$15(props, ctx) : void 0;
};
var History_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(History_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-fc15a18a"]]), { __name: "SubscriptionHistory" });
var subscriptionStorageKey = "blog-my-subscriptions";
var MAX_LOCAL_SUBSCRIPTIONS = 1e3;
function localError(key, params) {
  return new Error(currentTranslate()(`misc.subscription.local.${key}`, params));
}
function safeSubscriptionUrl(value) {
  if (value === null || value === "") return null;
  if (typeof value !== "string" || value.length > 2048 || [...value].some((character) => character.charCodeAt(0) <= 32 || character.charCodeAt(0) === 127)) throw localError("urlInvalid");
  let url;
  try {
    url = new URL(value);
  } catch {
    throw localError("urlInvalid");
  }
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) throw localError("urlUnsafe");
  return url.href;
}
function validateLocalFields(value) {
  (0, import_subscription_domain.validatePricing)(value);
  if (typeof value.name !== "string" || !value.name.trim() || value.name.length > 160 || typeof value.description !== "string" || value.description.length > 5e3 || typeof value.notes !== "string" || value.notes.length > 5e3 || value.platform !== null && (typeof value.platform !== "string" || value.platform.length > 160) || !isOneOf(categoryOptions, value.category) || !isOneOf(stateOptions, value.subscriptionStatus)) throw localError("fieldsInvalid");
  safeSubscriptionUrl(value.url);
  if ([
    value.startDate,
    value.nextBillingDate,
    value.trialEndDate,
    value.endDate
  ].some((date) => date !== null && !(0, import_subscription_domain.isDate)(date))) throw localError("dateInvalid");
  if (value.startDate && value.nextBillingDate && value.nextBillingDate < value.startDate) throw localError("nextBeforeStart");
  if (value.startDate && value.trialEndDate && value.trialEndDate < value.startDate) throw localError("trialEndBeforeStart");
  if (value.startDate && value.endDate && value.endDate < value.startDate) throw localError("endBeforeStart");
  if (value.planName !== null && (typeof value.planName !== "string" || value.planName.length > 80) || value.paymentMethod !== null && (typeof value.paymentMethod !== "string" || value.paymentMethod.length > 160)) throw localError("fieldsInvalid");
  try {
    (0, import_subscription_domain.validatePausedPeriods)(value.pausedPeriods, value.startDate);
  } catch {
    throw localError("pausesInvalid");
  }
  if (value.priceChangeReason && value.priceChangeReason.length > 500) throw localError("reasonTooLong", { max: 500 });
}
function parseLocalSubscriptions(raw, now = (/* @__PURE__ */ new Date()).toISOString()) {
  if (raw === null) return {
    version: 2,
    revision: "",
    items: []
  };
  try {
    if (raw.length > 5e6) throw new Error("size");
    const envelope = JSON.parse(raw);
    if (![1, 2].includes(envelope.version) || !Array.isArray(envelope.items) || envelope.items.length > 1e3 || envelope.version === 2 && typeof envelope.revision !== "string") throw new Error("version");
    const ids = /* @__PURE__ */ new Set();
    const items = envelope.items.map((raw2) => {
      if (!raw2 || typeof raw2.id !== "string" || !raw2.id || ids.has(raw2.id)) throw new Error("id");
      ids.add(raw2.id);
      const entry = {
        ...raw2,
        trialEndDate: raw2.trialEndDate ?? null,
        endDate: raw2.endDate ?? null,
        pausedPeriods: raw2.pausedPeriods ?? [],
        planName: raw2.planName ?? null,
        paymentMethod: raw2.paymentMethod ?? null
      };
      const migrated = envelope.version === 1 ? {
        ...entry,
        notes: entry.notes ?? "",
        description: entry.description ?? "",
        platform: entry.platform ?? null,
        url: entry.url ?? null,
        startDate: entry.startDate ?? null,
        nextBillingDate: entry.nextBillingDate ?? null,
        revision: entry.revision ?? 0,
        createdAt: entry.createdAt ?? now,
        updatedAt: entry.updatedAt ?? now
      } : entry;
      validateLocalFields(migrated);
      if (!Number.isSafeInteger(migrated.revision) || migrated.revision < 0 || !Number.isFinite(Date.parse(migrated.createdAt)) || !Number.isFinite(Date.parse(migrated.updatedAt))) throw new Error("revision");
      const history = migrated.priceHistory ?? (envelope.version === 1 ? (0, import_subscription_domain.appendPriceHistory)([], migrated, {
        id: randomUuid(),
        recordedAt: now,
        reason: "\u8FC1\u79FB\u65F6\u9996\u6B21\u8BB0\u5F55\u7684\u4EF7\u683C\uFF1B\u4E4B\u524D\u4EF7\u683C\u672A\u77E5"
      }) : null);
      return {
        ...migrated,
        iconMediaId: null,
        iconUrl: null,
        faviconUrl: null,
        publishedAt: null,
        status: "draft",
        sortOrder: 0,
        priceChangeReason: "",
        priceHistory: (0, import_subscription_domain.validatePriceHistory)(history, migrated)
      };
    });
    return {
      version: 2,
      revision: envelope.revision ?? "",
      items
    };
  } catch {
    throw localError("corrupted");
  }
}
function renewLocalSubscription(item, now) {
  const nextBillingDate = (0, import_subscription_domain.advanceBilling)(item);
  if (!nextBillingDate) return null;
  return {
    ...item,
    nextBillingDate,
    revision: item.revision + 1,
    updatedAt: now
  };
}
function serializeLocalSubscriptions(value) {
  if (value.items.length > 1e3) throw localError("tooMany", { max: MAX_LOCAL_SUBSCRIPTIONS });
  const raw = JSON.stringify(value);
  if (raw.length > 5e6) throw localError("tooLarge");
  parseLocalSubscriptions(raw);
  return raw;
}
var CardDetailDialog_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "CardDetailDialog",
  __ssrInlineRender: true,
  props: {
    open: { type: Boolean },
    item: {},
    icon: {},
    imageFailed: { type: Boolean },
    cycleSuffix: {},
    future: { type: Boolean },
    overdue: { type: Boolean },
    nextDate: {},
    today: {},
    editable: { type: Boolean },
    local: { type: Boolean },
    busy: { type: Boolean }
  },
  emits: [
    "close",
    "image-error",
    "edit",
    "remove",
    "renew"
  ],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const { t } = useI18n();
    const spentText = computed(() => {
      const list = (0, import_subscription_domain.charges)(props.item, props.today);
      if (list === null) return t("misc.subscription.card.spentUnknown");
      const totals = /* @__PURE__ */ new Map();
      for (const charge of list) totals.set(charge.currency, (totals.get(charge.currency) ?? 0) + charge.amount);
      if (!totals.size) return t("misc.subscription.card.spentNone");
      const amounts = [...totals].map(([currency, amount]) => (0, import_subscription_domain.formatAmount)(amount, currency)).join(" + ");
      return t("misc.subscription.card.spentValue", {
        amount: amounts,
        count: list.length
      }, list.length);
    });
    const paymentMethod = computed(() => props.item.paymentMethod ?? null);
    const pausedText = computed(() => (props.item.pausedPeriods ?? []).map((period) => `${period.from} \u2013 ${period.to ?? t("misc.subscription.card.pauseOngoing")}`).join("\uFF1B"));
    const renewDate = computed(() => props.overdue ? (0, import_subscription_domain.advanceBilling)(props.item) : null);
    const dialog = ref(null);
    const website = computed(() => {
      try {
        return safeSubscriptionUrl(props.item.url);
      } catch {
        return null;
      }
    });
    useModalFocus(() => props.open, dialog);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_SubscriptionHistory = History_default;
      ssrRenderTeleport(_push, (_push2) => {
        if (__props.open) {
          _push2(`<div class="subscription-detail-overlay" data-v-a503074f><section class="subscription-ui subscription-detail-panel" role="dialog" aria-modal="true"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.card.dialogLabel", { name: __props.item.name }))} tabindex="-1" data-v-a503074f><header class="subscription-detail-header" data-v-a503074f><span data-v-a503074f>${ssrInterpolate(__props.local ? _ctx.$t("misc.subscription.card.localHeading") : _ctx.$t("misc.subscription.card.blogHeading"))}</span><button type="button" class="subscription-detail-close"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.card.close"))} data-v-a503074f>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            size: "20",
            "aria-hidden": "true"
          }, null, _parent));
          _push2(`</button></header><div class="subscription-detail-body" data-v-a503074f><div class="subscription-detail-identity" data-v-a503074f><span class="subscription-list-icon" data-v-a503074f>`);
          if (__props.icon && !__props.imageFailed) _push2(`<img${ssrRenderAttr("src", __props.icon)}${ssrRenderAttr("alt", _ctx.$t("misc.subscription.card.iconAlt", { name: __props.item.name }))} width="44" height="44" data-v-a503074f>`);
          else _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:credit-card",
            size: "22",
            "aria-hidden": "true"
          }, null, _parent));
          _push2(`</span><div data-v-a503074f><p class="subscription-list-category" data-v-a503074f>${ssrInterpolate(unref(categoryLabel)(__props.item.category, unref(t)))}</p><h2 data-v-a503074f>${ssrInterpolate(__props.item.name)}</h2></div></div><p class="subscription-detail-price" data-v-a503074f><strong data-v-a503074f>${ssrInterpolate(unref(import_subscription_domain.formatAmount)(__props.item.amount, __props.item.currency))}</strong><span data-v-a503074f>${ssrInterpolate(__props.cycleSuffix)}</span></p>`);
          if (__props.item.description) _push2(`<p class="subscription-detail-description" data-v-a503074f>${ssrInterpolate(__props.item.description)}</p>`);
          else _push2(`<!---->`);
          _push2(`<dl class="subscription-detail-facts" data-v-a503074f><div data-v-a503074f><dt data-v-a503074f>${ssrInterpolate(_ctx.$t("misc.subscription.card.platform"))}</dt><dd data-v-a503074f>${ssrInterpolate(__props.item.platform || _ctx.$t("misc.subscription.card.notFilled"))}</dd></div>`);
          if (__props.item.planName) _push2(`<div data-v-a503074f><dt data-v-a503074f>${ssrInterpolate(_ctx.$t("misc.subscription.card.planName"))}</dt><dd data-v-a503074f>${ssrInterpolate(__props.item.planName)}</dd></div>`);
          else _push2(`<!---->`);
          if (unref(paymentMethod)) _push2(`<div data-v-a503074f><dt data-v-a503074f>${ssrInterpolate(_ctx.$t("misc.subscription.card.paymentMethod"))}</dt><dd data-v-a503074f>${ssrInterpolate(unref(paymentMethod))}</dd></div>`);
          else _push2(`<!---->`);
          if (__props.item.pausedPeriods?.length) _push2(`<div data-v-a503074f><dt data-v-a503074f>${ssrInterpolate(_ctx.$t("misc.subscription.card.pausedPeriods"))}</dt><dd data-v-a503074f>${ssrInterpolate(unref(pausedText))}</dd></div>`);
          else _push2(`<!---->`);
          _push2(`<div data-v-a503074f><dt data-v-a503074f>${ssrInterpolate(_ctx.$t("misc.subscription.card.status"))}</dt><dd data-v-a503074f>${ssrInterpolate(unref(stateLabel)(__props.item.subscriptionStatus, unref(t)))}${ssrInterpolate(__props.future ? ` \xB7 ${unref(t)("misc.subscription.card.future")}` : "")}</dd></div><div data-v-a503074f><dt data-v-a503074f>${ssrInterpolate(_ctx.$t("misc.subscription.card.cycle"))}</dt><dd data-v-a503074f>${ssrInterpolate(unref(cycleLabel)(__props.item.billingCycle, unref(t)))}</dd></div><div data-v-a503074f><dt data-v-a503074f>${ssrInterpolate(_ctx.$t("misc.subscription.card.startDate"))}</dt><dd data-v-a503074f>${ssrInterpolate(__props.item.startDate ?? _ctx.$t("misc.subscription.card.unset"))}</dd></div><div data-v-a503074f><dt data-v-a503074f>${ssrInterpolate(_ctx.$t("misc.subscription.card.nextBilling"))}</dt><dd class="${ssrRenderClass({ "subscription-list-date--overdue": __props.overdue })}" data-v-a503074f>${ssrInterpolate(__props.nextDate ?? _ctx.$t("misc.subscription.card.unset"))}${ssrInterpolate(__props.overdue ? ` \xB7 ${unref(t)("misc.subscription.card.overdue")}` : "")}</dd></div>`);
          if (__props.item.trialEndDate) _push2(`<div data-v-a503074f><dt data-v-a503074f>${ssrInterpolate(_ctx.$t("misc.subscription.card.trialEnd"))}</dt><dd data-v-a503074f>${ssrInterpolate(__props.item.trialEndDate)}</dd></div>`);
          else _push2(`<!---->`);
          if (__props.item.endDate) _push2(`<div data-v-a503074f><dt data-v-a503074f>${ssrInterpolate(_ctx.$t("misc.subscription.card.endDate"))}</dt><dd data-v-a503074f>${ssrInterpolate(__props.item.endDate)}</dd></div>`);
          else _push2(`<!---->`);
          _push2(`<div data-v-a503074f><dt data-v-a503074f>${ssrInterpolate(_ctx.$t("misc.subscription.card.spent"))}</dt><dd data-v-a503074f>${ssrInterpolate(unref(spentText))}</dd></div>`);
          if (unref(website)) {
            _push2(`<div data-v-a503074f><dt data-v-a503074f>${ssrInterpolate(_ctx.$t("misc.subscription.card.website"))}</dt><dd data-v-a503074f><a${ssrRenderAttr("href", unref(website))} target="_blank" rel="noopener noreferrer" data-v-a503074f>${ssrInterpolate(_ctx.$t("misc.subscription.card.visitWebsite"))} `);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:external-link",
              size: "14",
              "aria-hidden": "true"
            }, null, _parent));
            _push2(`<span class="sr-only" data-v-a503074f>${ssrInterpolate(_ctx.$t("misc.subscription.card.newTab"))}</span></a></dd></div>`);
          } else _push2(`<!---->`);
          _push2(`</dl>`);
          _push2(ssrRenderComponent(_component_SubscriptionHistory, { history: __props.item.priceHistory }, null, _parent));
          if (__props.editable || __props.local) {
            _push2(`<footer class="subscription-detail-actions" data-v-a503074f>`);
            if (__props.editable) {
              _push2(`<button type="button"${ssrIncludeBooleanAttr(__props.busy) ? " disabled" : ""} data-v-a503074f>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:pencil",
                size: "15",
                "aria-hidden": "true"
              }, null, _parent));
              _push2(`${ssrInterpolate(_ctx.$t("misc.subscription.card.edit"))}</button>`);
            } else _push2(`<!---->`);
            if (__props.local && unref(renewDate)) {
              _push2(`<button type="button"${ssrIncludeBooleanAttr(__props.busy) ? " disabled" : ""} data-v-a503074f>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:calendar-check",
                size: "15",
                "aria-hidden": "true"
              }, null, _parent));
              _push2(`${ssrInterpolate(_ctx.$t("misc.subscription.card.renew", { date: unref(renewDate) }))}</button>`);
            } else _push2(`<!---->`);
            if (__props.local) {
              _push2(`<button type="button" class="subscription-detail-remove"${ssrIncludeBooleanAttr(__props.busy) ? " disabled" : ""} data-v-a503074f>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:trash-2",
                size: "15",
                "aria-hidden": "true"
              }, null, _parent));
              _push2(`${ssrInterpolate(_ctx.$t("misc.subscription.card.remove"))}</button>`);
            } else _push2(`<!---->`);
            _push2(`</footer>`);
          } else _push2(`<!---->`);
          _push2(`</div></section></div>`);
        } else _push2(`<!---->`);
      }, "body", false, _parent);
    };
  }
});
var _sfc_setup$14 = CardDetailDialog_vue_vue_type_script_setup_true_lang_default.setup;
CardDetailDialog_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/subscription/CardDetailDialog.vue");
  return _sfc_setup$14 ? _sfc_setup$14(props, ctx) : void 0;
};
var CardDetailDialog_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(CardDetailDialog_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-a503074f"]]), { __name: "SubscriptionCardDetailDialog" });
var Card_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Card",
  __ssrInlineRender: true,
  props: {
    item: {},
    today: {},
    rollForward: { type: Boolean },
    editable: { type: Boolean },
    local: { type: Boolean },
    busy: { type: Boolean }
  },
  emits: [
    "edit",
    "remove",
    "renew"
  ],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { t } = useI18n();
    const rowId = useId();
    const open = ref(false), rowImage = ref(null), imageFailed = ref(false), icon = computed(() => props.item.iconUrl || props.item.faviconUrl);
    const future = computed(() => !!props.item.startDate && props.item.startDate > props.today), overdue = computed(() => !props.rollForward && (0, import_subscription_domain.isOverdue)(props.item, props.today)), nextDate = computed(() => props.rollForward ? (0, import_subscription_domain.nextChargeDate)(props.item, props.today) ?? props.item.nextBillingDate : props.item.nextBillingDate);
    const dueHint = computed(() => {
      const next = nextDate.value;
      if (!next || overdue.value) return "";
      const days = Math.round((Date.parse(`${next}T00:00:00Z`) - Date.parse(`${props.today}T00:00:00Z`)) / 864e5);
      if (!Number.isFinite(days) || days > 7) return "";
      return days === 0 ? t("misc.subscription.card.dueToday") : days === 1 ? t("misc.subscription.card.dueTomorrow") : t("misc.subscription.card.dueInDays", { days });
    });
    const cycleSuffix$1 = computed(() => cycleSuffix(props.item.billingCycle, t));
    function checkLoadedImage() {
      const image = rowImage.value;
      if (image?.complete && image.naturalWidth === 0) imageFailed.value = true;
    }
    watch([icon, () => props.item], async () => {
      imageFailed.value = false;
      await nextTick();
      checkLoadedImage();
    });
    async function requestEdit() {
      if (!props.editable || props.busy) return;
      open.value = false;
      await nextTick();
      emit("edit");
    }
    async function requestRenew() {
      if (!props.local || props.busy || !overdue.value) return;
      open.value = false;
      await nextTick();
      emit("renew");
    }
    async function requestRemove() {
      if (!props.local || props.busy) return;
      open.value = false;
      await nextTick();
      emit("remove");
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<article${ssrRenderAttrs(mergeProps({
        class: "subscription-ui subscription-list-item",
        "aria-label": __props.item.name
      }, _attrs))} data-v-2cab0c50><div class="subscription-list-row" data-v-2cab0c50><span class="subscription-list-icon" data-v-2cab0c50>`);
      if (unref(icon) && !unref(imageFailed)) _push(`<img${ssrRenderAttr("src", unref(icon))}${ssrRenderAttr("alt", _ctx.$t("misc.subscription.card.iconAlt", { name: __props.item.name }))} width="44" height="44" loading="lazy" data-v-2cab0c50>`);
      else _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:credit-card",
        size: "22",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`</span><span class="subscription-list-identity" data-v-2cab0c50><button type="button" class="subscription-list-open"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.card.openLabel", { name: __props.item.name }))} aria-haspopup="dialog"${ssrRenderAttr("aria-expanded", unref(open))}${ssrRenderAttr("aria-describedby", `${unref(rowId)}-price ${unref(rowId)}-state ${unref(rowId)}-date`)}${ssrRenderAttr("data-focus-key", `subscription-detail-${__props.item.id}`)} data-v-2cab0c50><span class="subscription-list-name" data-v-2cab0c50>${ssrInterpolate(__props.item.name)}</span></button><span class="subscription-list-category" data-v-2cab0c50>${ssrInterpolate(unref(categoryLabel)(__props.item.category, unref(t)))}`);
      if (__props.item.planName) _push(`<!--[--> \xB7 ${ssrInterpolate(__props.item.planName)}<!--]-->`);
      else _push(`<!---->`);
      _push(`</span></span><span${ssrRenderAttr("id", `${unref(rowId)}-price`)} class="subscription-list-price" data-v-2cab0c50><strong data-v-2cab0c50>${ssrInterpolate(unref(import_subscription_domain.formatAmount)(__props.item.amount, __props.item.currency))}</strong><span data-v-2cab0c50>${ssrInterpolate(unref(cycleSuffix$1))}</span></span><span class="subscription-list-meta" data-v-2cab0c50><span${ssrRenderAttr("id", `${unref(rowId)}-state`)} class="${ssrRenderClass([`subscription-list-status--${__props.item.subscriptionStatus}`, "subscription-list-status"])}" data-v-2cab0c50><span class="subscription-list-status__dot" aria-hidden="true" data-v-2cab0c50></span><span data-v-2cab0c50>${ssrInterpolate(unref(stateLabel)(__props.item.subscriptionStatus, unref(t)))}`);
      if (unref(future)) _push(`<small data-v-2cab0c50> \xB7 ${ssrInterpolate(_ctx.$t("misc.subscription.card.future"))}</small>`);
      else _push(`<!---->`);
      _push(`</span></span><span${ssrRenderAttr("id", `${unref(rowId)}-date`)} class="${ssrRenderClass([{ "subscription-list-date--overdue": unref(overdue) }, "subscription-list-date"])}" data-v-2cab0c50><span data-v-2cab0c50>${ssrInterpolate(unref(nextDate) ?? _ctx.$t("misc.subscription.card.billingDateUnset"))}</span>`);
      if (unref(overdue)) _push(`<span class="subscription-list-date-note" data-v-2cab0c50>${ssrInterpolate(_ctx.$t("misc.subscription.card.overdue"))}</span>`);
      else if (unref(dueHint)) _push(`<span class="subscription-list-date-note subscription-list-date-note--soon" data-v-2cab0c50>${ssrInterpolate(unref(dueHint))}</span>`);
      else _push(`<!---->`);
      _push(`</span></span>`);
      _push(ssrRenderComponent(_component_Icon, {
        class: "subscription-list-chevron",
        name: "lucide:chevron-right",
        size: "17",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(CardDetailDialog_default, {
        open: unref(open),
        item: __props.item,
        icon: unref(icon),
        "image-failed": unref(imageFailed),
        "cycle-suffix": unref(cycleSuffix$1),
        future: unref(future),
        overdue: unref(overdue),
        "next-date": unref(nextDate),
        today: __props.today,
        editable: __props.editable,
        local: __props.local,
        busy: __props.busy,
        onClose: ($event) => open.value = false,
        onImageError: ($event) => imageFailed.value = true,
        onEdit: requestEdit,
        onRemove: requestRemove,
        onRenew: requestRenew
      }, null, _parent));
      _push(`</article>`);
    };
  }
});
var _sfc_setup$13 = Card_vue_vue_type_script_setup_true_lang_default.setup;
Card_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/subscription/Card.vue");
  return _sfc_setup$13 ? _sfc_setup$13(props, ctx) : void 0;
};
var Card_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Card_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-2cab0c50"]]), { __name: "SubscriptionCard" });
var Forecast_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Forecast",
  __ssrInlineRender: true,
  props: {
    stats: {},
    currency: {}
  },
  setup(__props) {
    const props = __props;
    const selected = computed(() => props.stats.currencies.find((item) => item.currency === props.currency));
    const forecast = computed(() => selected.value?.forecast ?? []);
    const upcoming = computed(() => [...selected.value?.upcoming ?? []].sort((a, b) => a.date.localeCompare(b.date)));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = ClientOnly;
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "subscription-forecast",
        "aria-label": _ctx.$t("misc.subscription.forecast.label", { currency: __props.currency }),
        "data-currency": __props.currency
      }, _attrs))} data-v-cbad2b96><header data-v-cbad2b96><p class="subscription-forecast__eyebrow" data-v-cbad2b96>${ssrInterpolate(_ctx.$t("misc.subscription.forecast.eyebrow", { currency: __props.currency }))}</p><h2 data-v-cbad2b96>${ssrInterpolate(_ctx.$t("misc.subscription.forecast.title"))}</h2><p data-v-cbad2b96>${ssrInterpolate(_ctx.$t("misc.subscription.forecast.range"))}</p></header>`);
      if (unref(forecast).length) _push(ssrRenderComponent(_component_ClientOnly, null, { fallback: withCtx((_, _push2, _parent2, _scopeId) => {
        if (_push2) _push2(`<p class="subscription-forecast__placeholder" role="status" data-v-cbad2b96${_scopeId}>${ssrInterpolate(_ctx.$t("misc.subscription.forecast.chartLoading"))}</p>`);
        else return [createVNode("p", {
          class: "subscription-forecast__placeholder",
          role: "status"
        }, toDisplayString(_ctx.$t("misc.subscription.forecast.chartLoading")), 1)];
      }) }, _parent));
      else _push(`<p class="subscription-forecast__empty" data-v-cbad2b96>${ssrInterpolate(_ctx.$t("misc.subscription.forecast.noItems", { currency: __props.currency }))}</p>`);
      if (unref(forecast).length && !unref(forecast).some((month) => month.amount > 0)) _push(`<p class="subscription-forecast__note" data-v-cbad2b96>${ssrInterpolate(_ctx.$t("misc.subscription.forecast.noPositive"))}</p>`);
      else _push(`<!---->`);
      _push(`<details class="subscription-forecast__details" data-v-cbad2b96><summary data-v-cbad2b96>${ssrInterpolate(_ctx.$t("misc.subscription.forecast.amountsSummary"))}`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:chevron-down",
        size: "15"
      }, null, _parent));
      _push(`</summary>`);
      if (unref(forecast).length) {
        _push(`<ul class="subscription-forecast__amounts" data-v-cbad2b96><!--[-->`);
        ssrRenderList$1(unref(forecast), (month) => {
          _push(`<li data-v-cbad2b96><span data-v-cbad2b96>${ssrInterpolate(month.month)}</span><strong data-v-cbad2b96>${ssrInterpolate(unref(import_subscription_domain.formatAmount)(month.amount, __props.currency))}</strong></li>`);
        });
        _push(`<!--]--></ul>`);
      } else _push(`<p data-v-cbad2b96>${ssrInterpolate(_ctx.$t("misc.subscription.forecast.noMonths"))}</p>`);
      _push(`</details><section class="subscription-forecast__payments"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.forecast.payments"))} data-v-cbad2b96><h3 data-v-cbad2b96>${ssrInterpolate(_ctx.$t("misc.subscription.forecast.payments"))}</h3>`);
      if (unref(upcoming).length) {
        _push(`<ul data-v-cbad2b96><!--[-->`);
        ssrRenderList$1(unref(upcoming), (item) => {
          _push(`<li data-v-cbad2b96><div data-v-cbad2b96><strong data-v-cbad2b96>${ssrInterpolate(item.name)}</strong><span data-v-cbad2b96>${ssrInterpolate(item.date)}`);
          if (item.overdue) _push(`<span class="subscription-forecast__overdue" data-v-cbad2b96> \xB7 ${ssrInterpolate(_ctx.$t("misc.subscription.card.overdue"))}</span>`);
          else if (item.trial) _push(`<span data-v-cbad2b96> \xB7 ${ssrInterpolate(_ctx.$t("misc.subscription.forecast.trialConversion"))}</span>`);
          else _push(`<!---->`);
          _push(`</span></div><strong data-v-cbad2b96>${ssrInterpolate(unref(import_subscription_domain.formatAmount)(item.amount, __props.currency))}</strong></li>`);
        });
        _push(`<!--]--></ul>`);
      } else _push(`<p class="subscription-forecast__empty" data-v-cbad2b96>${ssrInterpolate(_ctx.$t("misc.subscription.forecast.noPayments"))}</p>`);
      _push(`</section><details class="subscription-forecast__details" data-v-cbad2b96><summary data-v-cbad2b96>${ssrInterpolate(_ctx.$t("misc.subscription.forecast.notesSummary"))}`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:chevron-down",
        size: "15"
      }, null, _parent));
      _push(`</summary><p data-v-cbad2b96>${ssrInterpolate(_ctx.$t("misc.subscription.forecast.notesEstimate", { asOf: __props.stats.asOf }))}</p><p data-v-cbad2b96>${ssrInterpolate(_ctx.$t("misc.subscription.forecast.notesPayments"))}</p></details></section>`);
    };
  }
});
var _sfc_setup$12 = Forecast_vue_vue_type_script_setup_true_lang_default.setup;
Forecast_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/subscription/Forecast.vue");
  return _sfc_setup$12 ? _sfc_setup$12(props, ctx) : void 0;
};
var Forecast_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Forecast_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-cbad2b96"]]), { __name: "SubscriptionForecast" });
var Annual_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Annual",
  __ssrInlineRender: true,
  props: {
    records: {},
    priceChanges: {},
    currency: {},
    today: {},
    allRecords: {},
    rates: {}
  },
  setup(__props) {
    const props = __props;
    const dated = computed(() => props.records.flatMap((record) => ((0, import_subscription_domain.charges)(record, props.today) ?? []).filter((charge) => charge.currency === props.currency && charge.date).map((charge) => ({
      id: record.id,
      name: record.name,
      year: Number(charge.date.slice(0, 4)),
      amount: charge.amount
    }))));
    const years = computed(() => [...new Set(dated.value.map((charge) => charge.year))].sort((a, b) => b - a));
    const pickedYear = ref(null);
    const selectedYear = computed(() => pickedYear.value !== null && years.value.includes(pickedYear.value) ? pickedYear.value : years.value[0] ?? null);
    const inYear = computed(() => dated.value.filter((charge) => charge.year === selectedYear.value));
    const yearTotal = computed(() => inYear.value.reduce((sum, charge) => sum + charge.amount, 0));
    const yearCharges = computed(() => inYear.value.length);
    const ranking = computed(() => {
      const rows = /* @__PURE__ */ new Map();
      for (const charge of inYear.value) {
        const key = String(charge.id);
        const row = rows.get(key) ?? {
          id: charge.id,
          name: charge.name,
          amount: 0,
          count: 0
        };
        row.amount += charge.amount;
        row.count++;
        rows.set(key, row);
      }
      return [...rows.values()].sort((a, b) => b.amount - a.amount || a.name.localeCompare(b.name));
    });
    const converted = computed(() => {
      const rates = props.rates, year = selectedYear.value;
      if (!rates || year === null || !props.allRecords?.length) return null;
      const totals = /* @__PURE__ */ new Map();
      for (const record of props.allRecords) for (const charge of (0, import_subscription_domain.charges)(record, props.today) ?? []) if (charge.date?.startsWith(`${year}-`)) totals.set(charge.currency, (totals.get(charge.currency) ?? 0) + charge.amount);
      if (![...totals.keys()].some((code) => code !== props.currency)) return null;
      let amount = 0;
      const missing = [];
      for (const [code, value] of totals) {
        const result = (0, import_subscription_domain.convertAmount)(value, code, rates);
        if (result === null) missing.push(code);
        else amount += result;
      }
      return {
        base: rates.base,
        amount,
        missing
      };
    });
    const yearChanges = computed(() => props.priceChanges.filter((change) => change.currency === props.currency && Number(change.date.slice(0, 4)) === selectedYear.value));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "subscription-annual",
        "aria-label": _ctx.$t("misc.subscription.annual.label", { currency: __props.currency })
      }, _attrs))} data-v-ed80e47c><header data-v-ed80e47c><p class="subscription-annual__eyebrow" data-v-ed80e47c>${ssrInterpolate(_ctx.$t("misc.subscription.annual.eyebrow", { currency: __props.currency }))}</p><h2 data-v-ed80e47c>${ssrInterpolate(_ctx.$t("misc.subscription.annual.title"))}</h2></header>`);
      if (!unref(years).length) _push(`<p class="subscription-annual__empty" data-v-ed80e47c>${ssrInterpolate(_ctx.$t("misc.subscription.annual.empty", { currency: __props.currency }))}</p>`);
      else {
        _push(`<!--[--><div class="subscription-annual__years" role="group"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.annual.yearLabel"))} data-v-ed80e47c><!--[-->`);
        ssrRenderList$1(unref(years), (year) => {
          _push(`<button type="button"${ssrRenderAttr("aria-pressed", year === unref(selectedYear))} data-v-ed80e47c>${ssrInterpolate(year)}</button>`);
        });
        _push(`<!--]--></div>`);
        if (unref(converted)) {
          _push(`<p class="subscription-annual__converted" data-v-ed80e47c>${ssrInterpolate(_ctx.$t("misc.subscription.annual.convertedTotal", { amount: unref(import_subscription_domain.formatAmount)(unref(converted).amount, unref(converted).base) }))}`);
          if (unref(converted).missing.length) _push(`<span data-v-ed80e47c> \xB7 ${ssrInterpolate(_ctx.$t("misc.subscription.annual.convertedMissing", { currencies: unref(converted).missing.join(" / ") }))}</span>`);
          else _push(`<!---->`);
          _push(`</p>`);
        } else _push(`<!---->`);
        _push(`<p class="subscription-annual__total" data-v-ed80e47c><strong data-v-ed80e47c>${ssrInterpolate(unref(import_subscription_domain.formatAmount)(unref(yearTotal), __props.currency))}</strong><span data-v-ed80e47c>${ssrInterpolate(_ctx.$t("misc.subscription.annual.summary", {
          count: unref(yearCharges),
          services: unref(ranking).length
        }, unref(yearCharges)))}</span></p><ol class="subscription-annual__ranking"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.annual.rankingLabel"))} data-v-ed80e47c><!--[-->`);
        ssrRenderList$1(unref(ranking), (row) => {
          _push(`<li data-v-ed80e47c><span data-v-ed80e47c>${ssrInterpolate(row.name)}</span><small data-v-ed80e47c>${ssrInterpolate(_ctx.$t("misc.subscription.annual.chargeCount", { count: row.count }, row.count))}</small><strong data-v-ed80e47c>${ssrInterpolate(unref(import_subscription_domain.formatAmount)(row.amount, __props.currency))}</strong></li>`);
        });
        _push(`<!--]--></ol><section class="subscription-annual__changes"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.annual.changesLabel"))} data-v-ed80e47c><h3 data-v-ed80e47c>${ssrInterpolate(_ctx.$t("misc.subscription.annual.changesTitle"))}</h3>`);
        if (unref(yearChanges).length) {
          _push(`<ul data-v-ed80e47c><!--[-->`);
          ssrRenderList$1(unref(yearChanges), (change) => {
            _push(`<li data-v-ed80e47c><span data-v-ed80e47c>${ssrInterpolate(change.name)}<small data-v-ed80e47c> \xB7 ${ssrInterpolate(change.date)}</small></span><strong class="${ssrRenderClass(change.toAmount > change.fromAmount ? "is-up" : "is-down")}" data-v-ed80e47c>`);
            _push(ssrRenderComponent(_component_Icon, {
              name: change.toAmount > change.fromAmount ? "lucide:trending-up" : "lucide:trending-down",
              size: "14",
              "aria-hidden": "true"
            }, null, _parent));
            _push(` ${ssrInterpolate(unref(import_subscription_domain.formatAmount)(change.fromAmount, __props.currency))} \u2192 ${ssrInterpolate(unref(import_subscription_domain.formatAmount)(change.toAmount, __props.currency))}</strong></li>`);
          });
          _push(`<!--]--></ul>`);
        } else _push(`<p class="subscription-annual__empty" data-v-ed80e47c>${ssrInterpolate(_ctx.$t("misc.subscription.annual.noChanges"))}</p>`);
        _push(`</section><!--]-->`);
      }
      _push(`<p class="subscription-annual__note" data-v-ed80e47c>${ssrInterpolate(_ctx.$t("misc.subscription.annual.note", { asOf: __props.today }))}</p></section>`);
    };
  }
});
var _sfc_setup$11 = Annual_vue_vue_type_script_setup_true_lang_default.setup;
Annual_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/subscription/Annual.vue");
  return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
var Annual_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Annual_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ed80e47c"]]), { __name: "SubscriptionAnnual" });
var SubscriptionFooter_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "SubscriptionFooter",
  __ssrInlineRender: true,
  props: {
    stats: {},
    currency: {},
    nextRenewal: {},
    renewalDayHint: {},
    overdueCount: {},
    records: {},
    today: {},
    allRecords: {},
    rates: {}
  },
  setup(__props) {
    const forecastOpen = ref(false), annualOpen = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonContextDrawer = ContextDrawer_default;
      const _component_SubscriptionForecast = Forecast_default;
      const _component_SubscriptionAnnual = Annual_default;
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "subscription-footer" }, _attrs))} data-v-e563643e>`);
      _push(ssrRenderComponent(_component_CommonContextDrawer, {
        open: unref(forecastOpen),
        "onUpdate:open": ($event) => isRef(forecastOpen) ? forecastOpen.value = $event : null,
        label: _ctx.$t("misc.subscription.page.forecast"),
        icon: "lucide:calendar-days"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_SubscriptionForecast, {
            stats: __props.stats,
            currency: __props.currency
          }, null, _parent2, _scopeId));
          else return [createVNode(_component_SubscriptionForecast, {
            stats: __props.stats,
            currency: __props.currency
          }, null, 8, ["stats", "currency"])];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_CommonContextDrawer, {
        open: unref(annualOpen),
        "onUpdate:open": ($event) => isRef(annualOpen) ? annualOpen.value = $event : null,
        label: _ctx.$t("misc.subscription.page.annual"),
        icon: "lucide:receipt-text"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_SubscriptionAnnual, {
            records: __props.records,
            "price-changes": __props.stats.priceChanges ?? [],
            currency: __props.currency,
            today: __props.today,
            "all-records": __props.allRecords,
            rates: __props.rates
          }, null, _parent2, _scopeId));
          else return [createVNode(_component_SubscriptionAnnual, {
            records: __props.records,
            "price-changes": __props.stats.priceChanges ?? [],
            currency: __props.currency,
            today: __props.today,
            "all-records": __props.allRecords,
            rates: __props.rates
          }, null, 8, [
            "records",
            "price-changes",
            "currency",
            "today",
            "all-records",
            "rates"
          ])];
        }),
        _: 1
      }, _parent));
      _push(`<p class="subscription-note" data-v-e563643e>`);
      if (__props.nextRenewal) _push(`<!--[-->${ssrInterpolate(_ctx.$t("misc.subscription.page.nextRenewal", {
        name: __props.nextRenewal.name,
        date: __props.nextRenewal.date,
        hint: __props.renewalDayHint,
        amount: unref(import_subscription_domain.formatAmount)(__props.nextRenewal.amount, __props.currency)
      }))}<!--]-->`);
      else _push(`<!--[-->${ssrInterpolate(_ctx.$t("misc.subscription.page.noRenewal"))}<!--]-->`);
      if (__props.overdueCount) _push(`<button type="button" class="subscription-overdue" data-v-e563643e>${ssrInterpolate(_ctx.$t("misc.subscription.page.overdueCount", { count: __props.overdueCount }, __props.overdueCount))}</button>`);
      else _push(`<!---->`);
      _push(`</p></footer>`);
    };
  }
});
var _sfc_setup$10 = SubscriptionFooter_vue_vue_type_script_setup_true_lang_default.setup;
SubscriptionFooter_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/subscription/SubscriptionFooter.vue");
  return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
var SubscriptionFooter_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(SubscriptionFooter_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e563643e"]]), { __name: "SubscriptionFooter" });
var Recovery_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Recovery",
  __ssrInlineRender: true,
  props: { value: {} },
  setup(__props) {
    const fields = [
      "name",
      "description",
      "url",
      "platform",
      "category",
      "currency",
      "amountInput",
      "billingCycle",
      "startDate",
      "nextBillingDate",
      "subscriptionStatus",
      "notes",
      "iconMediaId",
      "status",
      "sortOrder",
      "priceChangeReason"
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<dl${ssrRenderAttrs(mergeProps({ class: "subscription-recovery" }, _attrs))} data-v-8ed1e7a9><!--[-->`);
      ssrRenderList$1(fields, (key) => {
        _push(`<!--[--><dt data-v-8ed1e7a9>${ssrInterpolate(_ctx.$t(`misc.subscription.recovery.${key}`))}</dt><dd data-v-8ed1e7a9>${ssrInterpolate(String(__props.value[key] ?? "") || _ctx.$t("misc.subscription.recovery.notFilled"))}</dd><!--]-->`);
      });
      _push(`<!--]--></dl>`);
    };
  }
});
var _sfc_setup$9 = Recovery_vue_vue_type_script_setup_true_lang_default.setup;
Recovery_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/subscription/Recovery.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var Recovery_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Recovery_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-8ed1e7a9"]]), { __name: "SubscriptionRecovery" });
var pad = (value) => String(value).padStart(2, "0");
function toIsoDate({ year, month, day }) {
  return `${String(year).padStart(4, "0")}-${pad(month + 1)}-${pad(day)}`;
}
function parseIsoDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [year, month, day] = [
    Number(match[1]),
    Number(match[2]) - 1,
    Number(match[3])
  ];
  const date = new Date(year, month, day);
  if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) return null;
  return {
    year,
    month,
    day
  };
}
function todayDate(now = /* @__PURE__ */ new Date()) {
  return {
    year: now.getFullYear(),
    month: now.getMonth(),
    day: now.getDate()
  };
}
function fromDate(date) {
  return {
    year: date.getFullYear(),
    month: date.getMonth(),
    day: date.getDate()
  };
}
function monthGrid(year, month, weekStart) {
  const offset = (new Date(year, month, 1).getDay() - weekStart + 7) % 7;
  return Array.from({ length: 42 }, (_, index) => {
    const date = fromDate(new Date(year, month, 1 - offset + index));
    return {
      ...date,
      iso: toIsoDate(date),
      inMonth: date.month === month && date.year === year
    };
  });
}
var DatePickerPanel_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "DatePickerPanel",
  __ssrInlineRender: true,
  props: {
    value: {},
    min: {},
    max: {},
    clearable: { type: Boolean }
  },
  emits: ["select"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const { t, locale } = useI18n();
    const root = useTemplateRef("root");
    const view = ref("days");
    const today = todayDate();
    const todayIso = toIsoDate(today);
    const selected = computed(() => parseIsoDate(props.value));
    const cursor = ref(selected.value ?? today);
    const cursorIso = computed(() => toIsoDate(cursor.value));
    const weekStart = computed(() => locale.value === "en" ? 0 : 1);
    const weeks = computed(() => {
      const cells = monthGrid(cursor.value.year, cursor.value.month, weekStart.value);
      return Array.from({ length: 6 }, (_, row) => cells.slice(row * 7, row * 7 + 7));
    });
    const weekdays = computed(() => {
      const format = new Intl.DateTimeFormat(locale.value, { weekday: "narrow" });
      return Array.from({ length: 7 }, (_, index) => format.format(new Date(2023, 0, 1 + weekStart.value + index)));
    });
    const monthNames = computed(() => {
      const format = new Intl.DateTimeFormat(locale.value, { month: "short" });
      return Array.from({ length: 12 }, (_, month) => format.format(new Date(2023, month, 1)));
    });
    const yearStart = computed(() => Math.floor(cursor.value.year / 12) * 12);
    const years = computed(() => Array.from({ length: 12 }, (_, index) => yearStart.value + index));
    const title = computed(() => {
      if (view.value === "years") return `${yearStart.value} \u2013 ${yearStart.value + 11}`;
      const date = new Date(cursor.value.year, cursor.value.month, 1);
      return view.value === "months" ? new Intl.DateTimeFormat(locale.value, { year: "numeric" }).format(date) : new Intl.DateTimeFormat(locale.value, {
        year: "numeric",
        month: "long"
      }).format(date);
    });
    function navLabel(direction) {
      const key = {
        days: "Month",
        months: "Year",
        years: "Years"
      }[view.value];
      return t(`common.datePicker.${direction < 0 ? "previous" : "next"}${key}`);
    }
    function formatLong(date) {
      return new Intl.DateTimeFormat(locale.value, { dateStyle: "long" }).format(new Date(date.year, date.month, date.day));
    }
    function outOfRange(iso) {
      return !!props.min && iso < props.min || !!props.max && iso > props.max;
    }
    async function focusCursor() {
      await nextTick();
      root.value?.querySelector(`[data-iso="${cursorIso.value}"]`)?.focus();
    }
    function reveal(date) {
      cursor.value = date;
      view.value = "days";
    }
    __expose({
      focusCursor,
      reveal
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "root",
        ref: root,
        class: "date-picker-panel",
        role: "dialog",
        "aria-label": unref(t)("common.datePicker.dialog")
      }, _attrs))} data-v-9eabdca1><div class="date-picker-panel__header" data-v-9eabdca1><button type="button" class="date-picker__nav"${ssrRenderAttr("aria-label", navLabel(-1))} data-v-9eabdca1>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:chevron-left",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`</button><button type="button" class="date-picker__title"${ssrIncludeBooleanAttr(unref(view) === "years") ? " disabled" : ""}${ssrRenderAttr("aria-label", unref(t)("common.datePicker.switchView"))} data-v-9eabdca1>${ssrInterpolate(unref(title))} `);
      if (unref(view) !== "years") _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:chevron-down",
        "aria-hidden": "true"
      }, null, _parent));
      else _push(`<!---->`);
      _push(`</button><button type="button" class="date-picker__nav"${ssrRenderAttr("aria-label", navLabel(1))} data-v-9eabdca1>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:chevron-right",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`</button></div>`);
      if (unref(view) === "days") {
        _push(`<div class="date-picker-panel__days" role="grid"${ssrRenderAttr("aria-label", unref(title))} data-v-9eabdca1><div class="date-picker-panel__row" role="row" data-v-9eabdca1><!--[-->`);
        ssrRenderList$1(unref(weekdays), (name) => {
          _push(`<span class="date-picker-panel__weekday" role="columnheader" data-v-9eabdca1>${ssrInterpolate(name)}</span>`);
        });
        _push(`<!--]--></div><!--[-->`);
        ssrRenderList$1(unref(weeks), (week, row) => {
          _push(`<div class="date-picker-panel__row" role="row" data-v-9eabdca1><!--[-->`);
          ssrRenderList$1(week, (cell) => {
            _push(`<button type="button" role="gridcell" class="${ssrRenderClass([{
              "is-outside": !cell.inMonth,
              "is-today": cell.iso === unref(todayIso),
              "is-selected": cell.iso === __props.value
            }, "date-picker__day"])}"${ssrRenderAttr("tabindex", cell.iso === unref(cursorIso) ? 0 : -1)}${ssrIncludeBooleanAttr(outOfRange(cell.iso)) ? " disabled" : ""}${ssrRenderAttr("aria-selected", cell.iso === __props.value)}${ssrRenderAttr("aria-current", cell.iso === unref(todayIso) ? "date" : void 0)}${ssrRenderAttr("aria-label", formatLong(cell))}${ssrRenderAttr("data-iso", cell.iso)} data-v-9eabdca1>${ssrInterpolate(cell.day)}</button>`);
          });
          _push(`<!--]--></div>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<div class="date-picker-panel__grid" data-v-9eabdca1>`);
        if (unref(view) === "months") {
          _push(`<!--[-->`);
          ssrRenderList$1(unref(monthNames), (name, month) => {
            _push(`<button type="button" class="${ssrRenderClass([{ "is-selected": unref(selected)?.year === unref(cursor).year && unref(selected)?.month === month }, "date-picker__cell"])}" data-v-9eabdca1>${ssrInterpolate(name)}</button>`);
          });
          _push(`<!--]-->`);
        } else {
          _push(`<!--[-->`);
          ssrRenderList$1(unref(years), (year) => {
            _push(`<button type="button" class="${ssrRenderClass([{
              "is-selected": unref(selected)?.year === year,
              "is-today": year === unref(today).year
            }, "date-picker__cell"])}" data-v-9eabdca1>${ssrInterpolate(year)}</button>`);
          });
          _push(`<!--]-->`);
        }
        _push(`</div>`);
      }
      _push(`<div class="date-picker-panel__footer" data-v-9eabdca1>`);
      if (__props.clearable && __props.value) _push(`<button type="button" class="date-picker__clear" data-v-9eabdca1>${ssrInterpolate(unref(t)("common.datePicker.clear"))}</button>`);
      else _push(`<!---->`);
      _push(`<button type="button" class="date-picker__today"${ssrIncludeBooleanAttr(outOfRange(unref(todayIso))) ? " disabled" : ""} data-v-9eabdca1>${ssrInterpolate(unref(t)("common.datePicker.today"))}</button></div></div>`);
    };
  }
});
var _sfc_setup$8 = DatePickerPanel_vue_vue_type_script_setup_true_lang_default.setup;
DatePickerPanel_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/DatePickerPanel.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var DatePickerPanel_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(DatePickerPanel_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-9eabdca1"]]), { __name: "CommonDatePickerPanel" });
var DatePicker_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "DatePicker",
  __ssrInlineRender: true,
  props: {
    modelValue: {},
    id: {},
    min: {},
    max: {},
    placeholder: {},
    invalid: {},
    describedby: {},
    ariaLabel: {},
    disabled: { type: Boolean },
    clearable: { type: Boolean }
  },
  emits: ["update:modelValue", "change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { t, locale } = useI18n();
    const root = useTemplateRef("root");
    const input = useTemplateRef("input");
    const panel = useTemplateRef("panel");
    const panelId = useId();
    const open = ref(false);
    const above = ref(false);
    const offset = ref(0);
    const focused = ref(false);
    const draft = ref("");
    const typedInvalid = ref(false);
    const text = computed(() => {
      if (focused.value) return draft.value;
      const date = parseIsoDate(props.modelValue);
      return date ? new Intl.DateTimeFormat(locale.value, { dateStyle: "long" }).format(new Date(date.year, date.month, date.day)) : "";
    });
    function close(returnFocus = false) {
      open.value = false;
      if (returnFocus) input.value?.focus();
    }
    function emitValue(value) {
      typedInvalid.value = false;
      draft.value = value;
      if (value === props.modelValue) return;
      emit("update:modelValue", value);
      emit("change", value);
    }
    function pick(value) {
      emitValue(value);
      close(true);
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonDatePickerPanel = DatePickerPanel_default;
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "root",
        ref: root,
        class: "date-picker"
      }, _attrs))} data-v-49470410><div class="${ssrRenderClass([{
        "is-open": unref(open),
        "is-invalid": __props.invalid === "true" || unref(typedInvalid),
        "is-disabled": __props.disabled
      }, "input-field date-picker__field"])}" data-v-49470410><input${ssrRenderAttr("id", __props.id)} class="date-picker__input" type="text" inputmode="numeric" autocomplete="off" spellcheck="false" role="combobox" aria-haspopup="dialog"${ssrRenderAttr("aria-expanded", unref(open))}${ssrRenderAttr("aria-controls", unref(open) ? unref(panelId) : void 0)}${ssrRenderAttr("aria-invalid", __props.invalid ?? (unref(typedInvalid) ? "true" : void 0))}${ssrRenderAttr("aria-describedby", __props.describedby)}${ssrRenderAttr("aria-label", __props.ariaLabel)}${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""}${ssrRenderAttr("placeholder", unref(focused) ? "YYYY-MM-DD" : __props.placeholder || unref(t)("common.datePicker.choose"))}${ssrRenderAttr("value", unref(text))} data-v-49470410><button type="button" class="date-picker__toggle"${ssrRenderAttr("aria-label", unref(t)("common.datePicker.open"))}${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""} data-v-49470410>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:calendar-days",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`</button></div>`);
      if (unref(open)) {
        _push(`<div${ssrRenderAttr("id", unref(panelId))} class="${ssrRenderClass([{ "is-above": unref(above) }, "date-picker__popover"])}" style="${ssrRenderStyle({ left: `${unref(offset)}px` })}" data-v-49470410>`);
        _push(ssrRenderComponent(_component_CommonDatePickerPanel, {
          ref_key: "panel",
          ref: panel,
          value: __props.modelValue,
          min: __props.min,
          max: __props.max,
          clearable: __props.clearable,
          onSelect: pick
        }, null, _parent));
        _push(`</div>`);
      } else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$7 = DatePicker_vue_vue_type_script_setup_true_lang_default.setup;
DatePicker_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/DatePicker.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var DatePicker_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(DatePicker_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-49470410"]]), { __name: "CommonDatePicker" });
var PausedPeriodsField_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PausedPeriodsField",
  __ssrInlineRender: true,
  props: {
    periods: {},
    startDate: {}
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const canAdd = computed(() => {
      const last = props.periods.at(-1);
      return props.periods.length < import_subscription_domain.MAX_PAUSED_PERIODS && (!last || last.to !== null);
    });
    const minFrom = (index) => index ? props.periods[index - 1]?.to ?? void 0 : props.startDate ?? void 0;
    function update(index, patch) {
      emit("change", props.periods.map((period, at) => at === index ? {
        ...period,
        ...patch
      } : period));
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonDatePicker = DatePicker_default;
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "subscription-stack",
        "aria-label": _ctx.$t("misc.subscription.fields.pausedPeriods")
      }, _attrs))} data-v-d48425f6><div class="subscription-row" data-v-d48425f6><h3 data-v-d48425f6>${ssrInterpolate(_ctx.$t("misc.subscription.fields.pausedPeriods"))}</h3><button type="button"${ssrIncludeBooleanAttr(!unref(canAdd)) ? " disabled" : ""} data-v-d48425f6>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:plus",
        size: "15",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`${ssrInterpolate(_ctx.$t("misc.subscription.fields.addPause"))}</button></div>`);
      if (__props.periods.length) {
        _push(`<ol class="subscription-pauses" data-v-d48425f6><!--[-->`);
        ssrRenderList$1(__props.periods, (period, index) => {
          _push(`<li class="subscription-grid" data-v-d48425f6><label data-v-d48425f6>${ssrInterpolate(_ctx.$t("misc.subscription.fields.pauseFrom", { index: index + 1 }))}`);
          _push(ssrRenderComponent(_component_CommonDatePicker, {
            "model-value": period.from,
            min: minFrom(index),
            "aria-label": _ctx.$t("misc.subscription.fields.pauseFrom", { index: index + 1 }),
            "onUpdate:modelValue": ($event) => update(index, { from: $event })
          }, null, _parent));
          _push(`</label><label data-v-d48425f6>${ssrInterpolate(_ctx.$t("misc.subscription.fields.pauseTo", { index: index + 1 }))}`);
          _push(ssrRenderComponent(_component_CommonDatePicker, {
            "model-value": period.to ?? "",
            min: period.from || void 0,
            "aria-label": _ctx.$t("misc.subscription.fields.pauseTo", { index: index + 1 }),
            clearable: "",
            "onUpdate:modelValue": ($event) => update(index, { to: $event || null })
          }, null, _parent));
          _push(`</label><button type="button" class="subscription-pauses__remove"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.fields.removePause", { index: index + 1 }))} data-v-d48425f6>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            size: "15",
            "aria-hidden": "true"
          }, null, _parent));
          _push(`</button></li>`);
        });
        _push(`<!--]--></ol>`);
      } else _push(`<!---->`);
      _push(`<p class="subscription-note" data-v-d48425f6>${ssrInterpolate(_ctx.$t("misc.subscription.fields.pauseNote"))}</p></section>`);
    };
  }
});
var _sfc_setup$6 = PausedPeriodsField_vue_vue_type_script_setup_true_lang_default.setup;
PausedPeriodsField_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/subscription/PausedPeriodsField.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var PausedPeriodsField_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PausedPeriodsField_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-d48425f6"]]), { __name: "SubscriptionPausedPeriodsField" });
var Fields_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Fields",
  __ssrInlineRender: true,
  props: {
    value: {},
    managed: { type: Boolean },
    changed: { type: Boolean },
    disabled: { type: Boolean },
    fetchingIcon: { type: Boolean },
    faviconUrl: {},
    iconMessage: {}
  },
  emits: ["change", "favicon"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const { t } = useI18n();
    const categoryKeys = categoryOptions, cycleKeys = cycleOptions, stateKeys = stateOptions, publicationKeys = publicationOptions;
    ref(false);
    function change(key, value) {
      emit("change", { [key]: value });
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonDatePicker = DatePicker_default;
      const _component_SubscriptionPausedPeriodsField = PausedPeriodsField_default;
      const _component_ClientOnly = ClientOnly;
      _push(`<fieldset${ssrRenderAttrs(mergeProps({
        class: "subscription-ui",
        disabled: __props.disabled
      }, _attrs))} data-v-694b50bf><div class="subscription-grid" data-v-694b50bf><label data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.name"))}<input${ssrRenderAttr("value", __props.value.name)} required maxlength="160"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.fields.name"))} data-subscription-field="name" data-v-694b50bf></label><label data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.platform"))}<input${ssrRenderAttr("value", __props.value.platform ?? "")} maxlength="160"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.fields.platform"))} data-v-694b50bf></label><label data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.planName"))}<input${ssrRenderAttr("value", __props.value.planName ?? "")} maxlength="80"${ssrRenderAttr("placeholder", _ctx.$t("misc.subscription.fields.planNamePlaceholder"))}${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.fields.planName"))} data-v-694b50bf></label></div><label data-v-694b50bf>${ssrInterpolate(__props.managed ? _ctx.$t("misc.subscription.fields.publicDescription") : _ctx.$t("misc.subscription.fields.description"))}<textarea maxlength="5000" rows="3"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.fields.descriptionLabel"))} data-v-694b50bf>${ssrInterpolate(__props.value.description)}</textarea></label><label data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.url"))}<input${ssrRenderAttr("value", __props.value.url ?? "")} type="url" pattern="https?://.+" maxlength="2048" placeholder="https://"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.fields.url"))} data-v-694b50bf></label><div class="subscription-grid" data-v-694b50bf><label data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.category"))}<select${ssrRenderAttr("value", __props.value.category)}${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.fields.categoryLabel"))} data-v-694b50bf><!--[-->`);
      ssrRenderList$1(unref(categoryKeys), (key) => {
        _push(`<option${ssrRenderAttr("value", key)} data-v-694b50bf>${ssrInterpolate(unref(categoryLabel)(key, unref(t)))}</option>`);
      });
      _push(`<!--]--></select></label><label data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.currency"))}<select${ssrRenderAttr("value", __props.value.currency)}${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.fields.currencyLabel"))} data-v-694b50bf><!--[-->`);
      ssrRenderList$1(unref(currencyOptions), (currency) => {
        _push(`<option${ssrRenderAttr("value", currency)} data-v-694b50bf>${ssrInterpolate(currency)}</option>`);
      });
      _push(`<!--]--></select></label><label data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.amount"))}<input${ssrRenderAttr("value", __props.value.amountInput)} inputmode="decimal" required maxlength="40"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.fields.amountLabel"))} data-v-694b50bf></label><label data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.cycle"))}<select${ssrRenderAttr("value", __props.value.billingCycle)}${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.fields.cycle"))} data-v-694b50bf><!--[-->`);
      ssrRenderList$1(unref(cycleKeys), (key) => {
        _push(`<option${ssrRenderAttr("value", key)} data-v-694b50bf>${ssrInterpolate(unref(cycleLabel)(key, unref(t)))}</option>`);
      });
      _push(`<!--]--></select></label></div><p class="subscription-note" data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.amountNote"))}</p><div class="subscription-grid" data-v-694b50bf><label data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.status"))}<select${ssrRenderAttr("value", __props.value.subscriptionStatus)}${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.fields.status"))} data-v-694b50bf><!--[-->`);
      ssrRenderList$1(unref(stateKeys), (key) => {
        _push(`<option${ssrRenderAttr("value", key)} data-v-694b50bf>${ssrInterpolate(unref(stateLabel)(key, unref(t)))}</option>`);
      });
      _push(`<!--]--></select></label><label data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.startDate"))}`);
      _push(ssrRenderComponent(_component_CommonDatePicker, {
        "model-value": __props.value.startDate ?? "",
        "aria-label": _ctx.$t("misc.subscription.fields.startDate"),
        clearable: "",
        "onUpdate:modelValue": ($event) => change("startDate", $event || null)
      }, null, _parent));
      _push(`</label><label data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.nextBillingDate"))}`);
      _push(ssrRenderComponent(_component_CommonDatePicker, {
        "model-value": __props.value.nextBillingDate ?? "",
        min: __props.value.startDate ?? void 0,
        "aria-label": _ctx.$t("misc.subscription.fields.nextBillingDate"),
        clearable: "",
        "onUpdate:modelValue": ($event) => change("nextBillingDate", $event || null)
      }, null, _parent));
      _push(`</label>`);
      if (__props.value.subscriptionStatus === "trial" || __props.value.trialEndDate) {
        _push(`<label data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.trialEndDate"))}`);
        _push(ssrRenderComponent(_component_CommonDatePicker, {
          "model-value": __props.value.trialEndDate ?? "",
          min: __props.value.startDate ?? void 0,
          "aria-label": _ctx.$t("misc.subscription.fields.trialEndDate"),
          clearable: "",
          "onUpdate:modelValue": ($event) => change("trialEndDate", $event || null)
        }, null, _parent));
        _push(`</label>`);
      } else _push(`<!---->`);
      _push(`<label data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.endDate"))}`);
      _push(ssrRenderComponent(_component_CommonDatePicker, {
        "model-value": __props.value.endDate ?? "",
        min: __props.value.startDate ?? void 0,
        "aria-label": _ctx.$t("misc.subscription.fields.endDate"),
        clearable: "",
        "onUpdate:modelValue": ($event) => change("endDate", $event || null)
      }, null, _parent));
      _push(`</label></div><p class="subscription-note" data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.dateNote"))}</p>`);
      _push(ssrRenderComponent(_component_SubscriptionPausedPeriodsField, {
        periods: __props.value.pausedPeriods,
        "start-date": __props.value.startDate,
        onChange: ($event) => change("pausedPeriods", $event)
      }, null, _parent));
      if (__props.changed) _push(`<label data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.priceChangeReason"))}<textarea rows="2" maxlength="500"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.fields.priceChangeReason"))}${ssrRenderAttr("placeholder", _ctx.$t("misc.subscription.fields.priceChangeReasonPlaceholder"))} data-v-694b50bf>${ssrInterpolate(__props.value.priceChangeReason ?? "")}</textarea></label>`);
      else _push(`<!---->`);
      if (__props.changed) _push(`<p class="subscription-note" data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.priceChangeNote"))}</p>`);
      else _push(`<!---->`);
      _push(`<label data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.paymentMethod"))}<input${ssrRenderAttr("value", __props.value.paymentMethod ?? "")} maxlength="160"${ssrRenderAttr("placeholder", _ctx.$t("misc.subscription.fields.paymentMethodPlaceholder"))}${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.fields.paymentMethod"))} data-v-694b50bf></label><label data-v-694b50bf>${ssrInterpolate(__props.managed ? _ctx.$t("misc.subscription.fields.managedNotes") : _ctx.$t("misc.subscription.fields.localNotes"))}<textarea maxlength="5000" rows="3"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.fields.notesLabel"))} data-v-694b50bf>${ssrInterpolate(__props.value.notes)}</textarea></label>`);
      if (__props.managed) {
        _push(`<!--[--><section${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.fields.icon"))} class="subscription-stack" data-v-694b50bf><div class="subscription-row" data-v-694b50bf><h3 data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.icon"))}</h3><button type="button" data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.pickIcon"))}</button>`);
        if (__props.value.iconMediaId) _push(`<button type="button" data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.removeIcon"))}</button>`);
        else _push(`<!---->`);
        _push(`<button type="button"${ssrIncludeBooleanAttr(!__props.value.url || __props.fetchingIcon) ? " disabled" : ""} data-v-694b50bf>${ssrInterpolate(__props.fetchingIcon ? _ctx.$t("misc.subscription.fields.fetchingIcon") : _ctx.$t("misc.subscription.fields.fetchIcon"))}</button></div>`);
        if (__props.value.iconMediaId) _push(`<img class="subscription-icon-preview"${ssrRenderAttr("src", `/api/v1/media/${__props.value.iconMediaId}.webp`)}${ssrRenderAttr("alt", _ctx.$t("misc.subscription.fields.manualIconAlt"))} data-v-694b50bf>`);
        else if (__props.faviconUrl) _push(`<img class="subscription-icon-preview"${ssrRenderAttr("src", __props.faviconUrl)}${ssrRenderAttr("alt", _ctx.$t("misc.subscription.fields.faviconAlt"))} data-v-694b50bf>`);
        else _push(`<!---->`);
        _push(`<p class="subscription-note" data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.iconNote"))}</p>`);
        if (__props.iconMessage) _push(`<p role="status" data-v-694b50bf>${ssrInterpolate(__props.iconMessage)}</p>`);
        else _push(`<!---->`);
        _push(`</section><div class="subscription-grid" data-v-694b50bf><label data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.publication"))}<select${ssrRenderAttr("value", __props.value.status)}${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.fields.publicationLabel"))} data-v-694b50bf><!--[-->`);
        ssrRenderList$1(unref(publicationKeys), (key) => {
          _push(`<option${ssrRenderAttr("value", key)} data-v-694b50bf>${ssrInterpolate(unref(publicationLabel)(key, unref(t)))}</option>`);
        });
        _push(`<!--]--></select></label><label data-v-694b50bf>${ssrInterpolate(_ctx.$t("misc.subscription.fields.sortOrder"))}<input${ssrRenderAttr("value", __props.value.sortOrder)} type="number" min="-1000000" max="1000000" step="1"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.fields.sortOrderLabel"))} data-v-694b50bf></label></div>`);
        _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
        _push(`<!--]-->`);
      } else _push(`<!---->`);
      _push(`</fieldset>`);
    };
  }
});
var _sfc_setup$5 = Fields_vue_vue_type_script_setup_true_lang_default.setup;
Fields_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/subscription/Fields.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var Fields_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Fields_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-694b50bf"]]), { __name: "SubscriptionFields" });
function subscriptionForm(value) {
  return {
    name: value?.name ?? "",
    description: value?.description ?? "",
    url: value?.url ?? null,
    platform: value?.platform ?? null,
    category: value?.category ?? "other",
    currency: value?.currency ?? "CNY",
    amountInput: value?.amountInput ?? (0, import_subscription_domain.amountInput)(value?.amount ?? 0, value?.currency ?? "CNY"),
    billingCycle: value?.billingCycle ?? "monthly",
    startDate: value?.startDate ?? null,
    nextBillingDate: value?.nextBillingDate ?? null,
    trialEndDate: value?.trialEndDate ?? null,
    endDate: value?.endDate ?? null,
    pausedPeriods: (value?.pausedPeriods ?? []).map((period) => ({
      from: period.from,
      to: period.to ?? null
    })),
    planName: value?.planName ?? null,
    paymentMethod: value?.paymentMethod ?? null,
    subscriptionStatus: value?.subscriptionStatus ?? "active",
    notes: value?.notes ?? "",
    iconMediaId: value?.iconMediaId ?? null,
    status: value?.status ?? "draft",
    sortOrder: value?.sortOrder ?? 0,
    priceChangeReason: value?.priceChangeReason ?? ""
  };
}
function subscriptionBody(value, status = value.status) {
  const { amountInput: input, ...fields } = subscriptionForm(value);
  return {
    ...fields,
    name: fields.name.trim(),
    amount: (0, import_subscription_domain.parseAmount)(input, fields.currency),
    status
  };
}
function validSubscriptionForm(value) {
  if (!value || typeof value !== "object") return false;
  const v = value;
  return typeof v.name === "string" && v.name.length <= 160 && typeof v.description === "string" && v.description.length <= 5e3 && typeof v.notes === "string" && v.notes.length <= 5e3 && typeof v.amountInput === "string" && v.amountInput.length <= 40 && isOneOf(currencyOptions, v.currency) && isOneOf(categoryOptions, v.category) && isOneOf(cycleOptions, v.billingCycle) && isOneOf(stateOptions, v.subscriptionStatus) && isOneOf(publicationOptions, v.status) && Number.isInteger(v.sortOrder) && Math.abs(v.sortOrder) <= 1e6 && [
    v.url,
    v.platform,
    v.startDate,
    v.nextBillingDate,
    v.iconMediaId
  ].every((field) => field === null || typeof field === "string") && [
    v.trialEndDate,
    v.endDate,
    v.planName,
    v.paymentMethod
  ].every((field) => field === void 0 || field === null || typeof field === "string") && (v.pausedPeriods === void 0 || Array.isArray(v.pausedPeriods) && v.pausedPeriods.length <= 50 && v.pausedPeriods.every((period) => period && typeof period.from === "string")) && (v.priceChangeReason === void 0 || typeof v.priceChangeReason === "string");
}
function parseSubscriptionRecovery(raw) {
  if (!raw || raw.length > 1e5) return null;
  try {
    const v = JSON.parse(raw);
    if (v.version !== 1 || typeof v.context !== "string" || typeof v.requestId !== "string" || !/^[0-9a-f-]{36}$/i.test(v.requestId) || typeof v.savedAt !== "string" || v.id !== null && (!Number.isSafeInteger(v.id) || v.id < 1) || v.revision !== null && (!Number.isSafeInteger(v.revision) || v.revision < 0) || !validSubscriptionForm(v.form) || v.pendingCreate !== null && (!validSubscriptionForm(subscriptionForm(v.pendingCreate)) || !Number.isSafeInteger(v.pendingCreate.amount) || v.pendingCreate.amount < 0)) return null;
    return {
      ...v,
      form: subscriptionForm(v.form),
      pendingCreate: v.pendingCreate ? subscriptionBody(subscriptionForm(v.pendingCreate)) : null
    };
  } catch {
    return null;
  }
}
function priceChanged(value, saved) {
  if (!saved) return false;
  try {
    return (0, import_subscription_domain.parseAmount)(value.amountInput, value.currency) !== saved.amount || value.currency !== saved.currency || value.billingCycle !== saved.billingCycle;
  } catch {
    return true;
  }
}
var SubscriptionLocalPanel_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "SubscriptionLocalPanel",
  __ssrInlineRender: true,
  props: {
    error: {},
    notice: {},
    conflict: { type: Boolean },
    latest: {},
    editingId: {},
    editing: { type: Boolean },
    form: {},
    ready: { type: Boolean },
    saving: { type: Boolean },
    priceChanged: { type: Boolean }
  },
  emits: [
    "retry",
    "merge",
    "save",
    "cancel",
    "update-form"
  ],
  setup(__props, { expose: __expose }) {
    const panel = ref(null);
    function focusName() {
      panel.value?.scrollIntoView({ block: "start" });
      panel.value?.querySelector('input[data-subscription-field="name"]')?.focus({ preventScroll: true });
    }
    __expose({
      focusName,
      scrollIntoView: (options) => panel.value?.scrollIntoView(options)
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_SubscriptionRecovery = Recovery_default;
      const _component_SubscriptionFields = Fields_default;
      _push(`<section${ssrRenderAttrs(mergeProps({
        ref_key: "panel",
        ref: panel,
        class: "subscription-stack subscription-local-panel"
      }, _attrs))} data-v-63fa5f7e>`);
      if (__props.error) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        compact: "",
        title: _ctx.$t("misc.subscription.page.localFailed"),
        description: __props.error,
        onRetry: ($event) => _ctx.$emit("retry")
      }, null, _parent));
      else _push(`<!---->`);
      if (__props.notice) _push(`<p role="status" data-v-63fa5f7e>${ssrInterpolate(__props.notice)}</p>`);
      else _push(`<!---->`);
      if (__props.conflict) {
        _push(`<div class="subscription-panel" data-v-63fa5f7e><p data-v-63fa5f7e>${ssrInterpolate(_ctx.$t("misc.subscription.page.conflictBody"))}</p>`);
        if (__props.latest) _push(ssrRenderComponent(_component_SubscriptionRecovery, { value: unref(subscriptionForm)(__props.latest) }, null, _parent));
        else if (__props.editingId) _push(`<p data-v-63fa5f7e>${ssrInterpolate(_ctx.$t("misc.subscription.page.conflictDeleted"))}</p>`);
        else _push(`<!---->`);
        _push(`<button type="button" data-v-63fa5f7e>${ssrInterpolate(_ctx.$t("misc.subscription.page.mergeLatest"))}</button></div>`);
      } else _push(`<!---->`);
      if (__props.editing) {
        _push(`<form class="subscription-panel subscription-stack" data-v-63fa5f7e><h2 data-v-63fa5f7e>${ssrInterpolate(__props.editingId ? _ctx.$t("misc.subscription.page.editLocal") : _ctx.$t("misc.subscription.page.addLocalLabel"))}</h2>`);
        _push(ssrRenderComponent(_component_SubscriptionFields, {
          value: __props.form,
          disabled: !__props.ready || __props.saving,
          changed: __props.priceChanged,
          onChange: ($event) => _ctx.$emit("update-form", $event)
        }, null, _parent));
        _push(`<div class="subscription-row" data-v-63fa5f7e><button type="submit"${ssrIncludeBooleanAttr(!__props.ready || __props.saving || __props.conflict) ? " disabled" : ""}${ssrRenderAttr("aria-busy", __props.saving)} data-v-63fa5f7e>${ssrInterpolate(__props.saving ? _ctx.$t("misc.subscription.editor.saving") : _ctx.$t("misc.subscription.page.saveLocal"))}</button><button type="button"${ssrIncludeBooleanAttr(__props.saving) ? " disabled" : ""} data-v-63fa5f7e>${ssrInterpolate(_ctx.$t("misc.subscription.editor.cancel"))}</button></div></form>`);
      } else _push(`<!---->`);
      _push(`</section>`);
    };
  }
});
var _sfc_setup$4 = SubscriptionLocalPanel_vue_vue_type_script_setup_true_lang_default.setup;
SubscriptionLocalPanel_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/subscription/SubscriptionLocalPanel.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var SubscriptionLocalPanel_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(SubscriptionLocalPanel_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-63fa5f7e"]]), { __name: "SubscriptionLocalPanel" });
var ActionBar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ActionBar",
  __ssrInlineRender: true,
  props: { position: { default: "bottom" } },
  setup(__props) {
    const { t } = useI18n();
    const bar = ref(null);
    inject("admin-action-target", null);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<footer${ssrRenderAttrs(mergeProps({
        ref_key: "bar",
        ref: bar,
        class: ["admin-action-bar", { "admin-action-bar--top": __props.position === "top" }],
        "aria-label": unref(t)("admin-system.layout.jumpToActions"),
        tabindex: "-1"
      }, _attrs))} data-v-0ac72bf3>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</footer>`);
    };
  }
});
var _sfc_setup$3 = ActionBar_vue_vue_type_script_setup_true_lang_default.setup;
ActionBar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/ActionBar.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var ActionBar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ActionBar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-0ac72bf3"]]), { __name: "AdminActionBar" });
function useSubscriptionEditorRecovery(ctx) {
  const { t } = useI18n();
  const recovery = ref(null);
  const previousRecoveries = ref([]);
  let currentRecoveryKey = "";
  function loadRecoveries() {
    try {
      const copies = readEditorRecoveries(sessionStorage, ctx.storagePrefix(), ctx.getOwnedContext(), parseSubscriptionRecovery);
      recovery.value = copies.current?.value ?? null;
      currentRecoveryKey = copies.current?.key ?? ctx.storageKey();
      previousRecoveries.value = copies.previous;
      if (copies.migrationIssue) ctx.localError.value = t("admin-media.subscriptionEditor.migrationPending");
    } catch {
      ctx.localError.value = t("admin-media.subscriptionEditor.recoveryReadFailed");
    }
  }
  function persistLocal() {
    return !ctx.dirty.value && !ctx.pendingCreate.value;
  }
  function restoreRecovery() {
    const value = recovery.value;
    if (!value || ctx.saving.value || ctx.loading.value || !ctx.ready.value || ctx.ownershipLost.value) return;
    if (value.context !== ctx.getOwnedContext() || ctx.initialId !== null && value.id !== ctx.initialId) {
      ctx.error.value = t("admin-media.subscriptionEditor.recoveryMismatch");
      return;
    }
    if (ctx.dirty.value && JSON.stringify(ctx.form) !== JSON.stringify(value.form) && !(void 0).confirm(t("admin-media.subscriptionEditor.restoreConfirm"))) return;
    Object.assign(ctx.form, value.form);
    ctx.id.value = value.id;
    ctx.revision.value = value.revision;
    ctx.setRequestId(value.requestId);
    ctx.pendingCreate.value = value.pendingCreate;
    recovery.value = null;
    ctx.serverVersion.value = null;
    ctx.notice.value = t("admin-media.subscriptionEditor.restored");
    persistLocal();
  }
  function discardRecovery() {
    if (!recovery.value || ctx.saving.value || ctx.loading.value || ctx.ownershipLost.value) return;
    const previous = recovery.value;
    recovery.value = null;
    if (!persistLocal()) {
      recovery.value = previous;
      ctx.localError.value = t("admin-media.subscriptionEditor.discardFailed");
      return;
    }
    if (currentRecoveryKey && currentRecoveryKey !== ctx.storageKey()) try {
      sessionStorage.removeItem(currentRecoveryKey);
    } catch {
      ctx.localError.value = t("admin-media.subscriptionEditor.discardFailedKept");
    }
    ctx.notice.value = ctx.dirty.value || ctx.pendingCreate.value ? t("admin-media.subscriptionEditor.discardedKept") : t("admin-media.subscriptionEditor.discarded");
  }
  function mergeConflict() {
    const latest = ctx.serverVersion.value;
    if (!latest || ctx.saving.value || ctx.loading.value || !ctx.ready.value || ctx.ownershipLost.value || latest.id !== ctx.id.value) return;
    ctx.revision.value = latest.revision;
    ctx.saved.value = latest;
    ctx.baseline.value = JSON.stringify(subscriptionForm(latest));
    ctx.serverVersion.value = null;
    ctx.notice.value = t("admin-media.subscriptionEditor.merged");
    ctx.error.value = "";
    persistLocal();
  }
  async function handleSaveConflict(cause, user, version) {
    ctx.error.value = subscriptionErrorMessage(cause, t) ?? t("admin-media.subscriptionEditor.saveFailed");
    const { statusCode, conflictKind } = cause;
    if (statusCode === 400) ctx.pendingCreate.value = null;
    if (statusCode === 409) ctx.serverVersion.value = null;
    if (statusCode === 409 && conflictKind === "context") {
      ctx.ready.value = false;
      ctx.requiresReload.value = true;
    }
    if (statusCode === 409 && conflictKind === "revision" && ctx.id.value) try {
      const latest = await ctx.fetchDetail(ctx.id.value);
      if (ctx.owns(user, version)) ctx.serverVersion.value = latest;
    } catch {
    }
    if (!ctx.id.value && ctx.pendingCreate.value) ctx.error.value += t("admin-media.subscriptionEditor.pendingCreateSuffix");
    persistLocal();
  }
  function canLeave() {
    if (ctx.saving.value || ctx.loading.value) return false;
    if (!ctx.dirty.value && !ctx.pendingCreate.value) return true;
    const preserved = persistLocal();
    return (void 0).confirm(preserved ? t("admin-media.subscriptionEditor.leaveConfirm") : t("admin-media.subscriptionEditor.leaveConfirmUnsaved"));
  }
  function handleBeforeUnload(event) {
    if (ctx.dirty.value || ctx.saving.value || ctx.pendingCreate.value) {
      persistLocal();
      event.preventDefault();
      event.returnValue = "";
    }
  }
  function clearSession() {
    recovery.value = null;
    previousRecoveries.value = [];
    currentRecoveryKey = "";
  }
  return {
    recovery,
    previousRecoveries,
    loadRecoveries,
    persistLocal,
    restoreRecovery,
    discardRecovery,
    mergeConflict,
    handleSaveConflict,
    canLeave,
    handleBeforeUnload,
    clearSession
  };
}
function useAdminSubscriptionEditor(initialId, options = {}) {
  const repo = useSubscriptionRepository(), auth = useCurrentUser(), router = useRouter(), app = useNuxtApp(), { t } = useI18n();
  const context = useState("page-content-context", () => "");
  const form = reactive(subscriptionForm()), id = ref(initialId), revision = ref(null);
  const saved = ref(null), serverVersion = ref(null);
  const ready = ref(false), loading = ref(false), saving = ref(false), error = ref(""), notice = ref(""), localError2 = ref(""), requiresReload = ref(false);
  const baseline = ref(JSON.stringify(form)), dirty = computed(() => JSON.stringify(form) !== baseline.value);
  const pendingCreate = ref(null);
  let actor = "", requestId = "", ownedContext = "", generation = 0, alive = true;
  const ownershipLost = computed(() => {
    const currentActor = auth.currentUser.value?.id;
    const authenticated = auth.isLoggedIn.value;
    const currentContext = context.value;
    return requiresReload.value || !!actor && (!authenticated || currentActor !== actor || currentContext !== ownedContext);
  });
  const storagePrefix = () => `blog-subscription-editor:${actor}:${initialId ?? "new"}`;
  const storageKey = () => editorRecoveryKey(storagePrefix(), ownedContext);
  const owns = (user, version) => alive && generation === version && auth.isLoggedIn.value && auth.currentUser.value?.id === user && ownedContext === context.value;
  const recoveryManager = useSubscriptionEditorRecovery({
    getActor: () => actor,
    getOwnedContext: () => ownedContext,
    getRequestId: () => requestId,
    initialId,
    id,
    revision,
    saved,
    serverVersion,
    form,
    baseline,
    dirty,
    pendingCreate,
    ready,
    saving,
    loading,
    requiresReload,
    ownershipLost,
    error,
    notice,
    localError: localError2,
    storagePrefix,
    storageKey,
    setRequestId: (val) => {
      requestId = val;
    },
    fetchDetail: (targetId) => repo.adminDetail(targetId),
    owns
  });
  function accept(subscription) {
    saved.value = subscription;
    id.value = subscription.id;
    revision.value = subscription.revision;
    Object.assign(form, subscriptionForm(subscription));
    baseline.value = JSON.stringify(form);
    serverVersion.value = null;
  }
  async function load(replace = false) {
    if (requiresReload.value) return;
    const version = ++generation;
    loading.value = true;
    error.value = "";
    try {
      if (!await auth.restore()) throw new Error(t("admin-media.subscriptionEditor.loginRequired"));
      const user = auth.currentUser.value.id;
      if (!alive || version !== generation) return;
      actor ||= user;
      ownedContext ||= context.value;
      requestId ||= randomUuid();
      if (ownedContext !== context.value) throw new Error(t("admin-media.subscriptionEditor.contextChangedLoad"));
      recoveryManager.loadRecoveries();
      if (replace || !dirty.value && !saved.value) {
        const subscription = id.value ? await repo.adminDetail(id.value) : null;
        if (!owns(user, version)) return;
        if (subscription) accept(subscription);
      }
      if (!owns(user, version)) return;
      ready.value = true;
    } catch (cause) {
      if (alive && version === generation) error.value = cause instanceof Error ? cause.message : t("admin-media.subscriptionEditor.loadFailed");
    } finally {
      if (alive && version === generation) loading.value = false;
    }
  }
  function change(value) {
    if (!ready.value || saving.value || loading.value || ownershipLost.value) return;
    Object.assign(form, value);
    error.value = "";
    notice.value = "";
  }
  async function resolvePendingSubmission(user, version) {
    if (id.value || !pendingCreate.value) return null;
    try {
      const known = await repo.submission(requestId);
      if (!owns(user, version)) return null;
      if (known.state === "deleted") throw new Error(t("admin-media.subscriptionEditor.submissionDeleted"));
      return known.item;
    } catch (cause) {
      if (cause.statusCode !== 404) throw cause;
      return null;
    }
  }
  function applySaved(subscription, capture, recoveringMatches) {
    saved.value = subscription;
    id.value = subscription.id;
    revision.value = subscription.revision;
    pendingCreate.value = null;
    serverVersion.value = null;
    baseline.value = JSON.stringify(subscriptionForm(subscription));
    if (JSON.stringify(form) === capture && recoveringMatches) Object.assign(form, subscriptionForm(subscription));
    notice.value = dirty.value ? t("admin-media.subscriptionEditor.savedWithChanges") : t("admin-media.subscriptionEditor.saved");
    if (!dirty.value) try {
      sessionStorage.removeItem(storageKey());
      recoveryManager.recovery.value = null;
    } catch {
      localError2.value = t("admin-media.subscriptionEditor.savedDiscardFailed");
    }
    else recoveryManager.persistLocal();
    app.runWithContext(() => refreshNuxtData());
  }
  async function save(status) {
    if (!ready.value || saving.value || loading.value || !form.name.trim()) return;
    const user = auth.currentUser.value?.id, version = generation, capture = JSON.stringify(form);
    const recoveringMatches = !pendingCreate.value || JSON.stringify({
      ...subscriptionForm(form),
      status: pendingCreate.value.status
    }) === JSON.stringify(subscriptionForm(pendingCreate.value));
    if (!auth.isLoggedIn.value || !user || user !== actor || ownedContext !== context.value) {
      ready.value = false;
      error.value = t("admin-media.subscriptionEditor.contextChanged");
      return;
    }
    saving.value = true;
    error.value = "";
    notice.value = "";
    let redirect;
    try {
      subscriptionBody(form, status);
      let subscription = await resolvePendingSubmission(user, version);
      if (!subscription) {
        const body = !id.value && pendingCreate.value ? pendingCreate.value : subscriptionBody(form, status);
        if (!id.value) pendingCreate.value = body;
        recoveryManager.persistLocal();
        subscription = await repo.save(body, requestId, id.value ?? void 0, revision.value ?? void 0);
      }
      if (!owns(user, version)) return;
      const wasNew = id.value === null;
      applySaved(subscription, capture, recoveringMatches);
      if (wasNew && !dirty.value && !options.inline) redirect = `/admin/subscriptions/${subscription.id}`;
    } catch (cause) {
      if (owns(user, version)) await recoveryManager.handleSaveConflict(cause, user, version);
    } finally {
      if (alive && generation === version) saving.value = false;
    }
    if (redirect && owns(user, version)) await router.replace(redirect);
  }
  async function reload() {
    if (saving.value || loading.value || ownershipLost.value) return;
    const msg = recoveryManager.persistLocal() ? t("admin-media.subscriptionEditor.reloadConfirm") : t("admin-media.subscriptionEditor.reloadConfirmUnsaved");
    if ((dirty.value || pendingCreate.value) && !(void 0).confirm(msg)) return;
    await load(true);
  }
  onBeforeRouteLeave(recoveryManager.canLeave);
  watch(form, () => {
    if (ready.value) recoveryManager.persistLocal();
  }, { deep: true });
  watch([
    () => auth.currentUser.value?.id,
    () => auth.isLoggedIn.value,
    context
  ], ([next, authenticated]) => {
    if (actor && (!authenticated || next !== actor || context.value !== ownedContext)) {
      recoveryManager.persistLocal();
      generation++;
      ready.value = false;
      saving.value = false;
      loading.value = false;
      error.value = t("admin-media.subscriptionEditor.ownershipChanged");
    }
    if (!next || !authenticated) return;
    if (actor && next !== actor) {
      actor = next;
      requestId = "";
      ownedContext = context.value;
      id.value = initialId;
      revision.value = null;
      saved.value = null;
      serverVersion.value = null;
      recoveryManager.clearSession();
      pendingCreate.value = null;
      Object.assign(form, subscriptionForm());
      baseline.value = JSON.stringify(form);
    }
    if ((!actor || ownedContext === context.value) && !ready.value && !loading.value) load();
  }, { flush: "sync" });
  onScopeDispose(() => {
    recoveryManager.persistLocal();
    alive = false;
    generation++;
  });
  return {
    form,
    ownershipLost,
    requiresReload,
    load,
    id,
    saved,
    serverVersion,
    recovery: recoveryManager.recovery,
    previousRecoveries: recoveryManager.previousRecoveries,
    ready,
    loading,
    saving,
    error,
    notice,
    localError: localError2,
    dirty,
    pendingCreate,
    change,
    save,
    reload,
    restoreRecovery: recoveryManager.restoreRecovery,
    discardRecovery: recoveryManager.discardRecovery,
    persistLocal: recoveryManager.persistLocal,
    canLeave: recoveryManager.canLeave,
    mergeConflict: recoveryManager.mergeConflict
  };
}
var Editor_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Editor",
  __ssrInlineRender: true,
  props: {
    id: {},
    inline: { type: Boolean }
  },
  emits: ["saved", "cancel"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const editor = useAdminSubscriptionEditor(props.id, { inline: props.inline }), repo = useSubscriptionRepository(), auth = useCurrentUser(), context = useState("page-content-context", () => "");
    const fetchingIcon = ref(false), iconMessage = ref(""), faviconUrl = ref(null), editorForm = ref(null);
    const { t } = useI18n();
    let alive = true, focusRequested = false;
    async function focusWhenReady() {
      await nextTick();
      if (!alive || !focusRequested) return;
      if (editor.ownershipLost.value) {
        focusRequested = false;
        return;
      }
      if (!editor.ready.value || editor.loading.value || editor.saving.value) return;
      const input = editorForm.value?.querySelector('input[data-subscription-field="name"]');
      if (!input || input.matches(":disabled")) return;
      focusRequested = false;
      input.focus({ preventScroll: true });
    }
    function focusName() {
      focusRequested = true;
      focusWhenReady();
    }
    watch([
      editor.ready,
      editor.loading,
      editor.saving,
      editor.ownershipLost
    ], () => void focusWhenReady(), { flush: "post" });
    async function fetchIcon() {
      const url = editor.form.url, actor = auth.currentUser.value?.id, ownedContext = context.value;
      if (!url || fetchingIcon.value) return;
      fetchingIcon.value = true;
      iconMessage.value = "";
      try {
        const result = await repo.favicon(url);
        if (alive && editor.form.url === url && actor === auth.currentUser.value?.id && ownedContext === context.value) {
          faviconUrl.value = result.faviconUrl;
          iconMessage.value = result.faviconUrl ? t("misc.subscription.editor.iconFetched") : t("misc.subscription.editor.iconMissing");
        }
      } catch (cause) {
        if (alive) iconMessage.value = t("misc.subscription.editor.iconFailed", { message: cause instanceof Error ? cause.message : t("misc.subscription.editor.iconFailedDefault") });
      } finally {
        if (alive) fetchingIcon.value = false;
      }
    }
    async function save(status) {
      await editor.save(status);
      if (!editor.error.value && !editor.dirty.value && editor.saved.value) emit("saved");
    }
    const canLeave = editor.canLeave;
    __expose({
      canLeave,
      dirty: editor.dirty,
      focusName
    });
    onScopeDispose(() => {
      alive = false;
      focusRequested = false;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminBackLink = BackLink_default;
      const _component_NuxtLink = NuxtLink;
      const _component_SubscriptionRecovery = Recovery_default;
      const _component_SubscriptionFields = Fields_default;
      const _component_SubscriptionHistory = History_default;
      const _component_AdminActionBar = ActionBar_default;
      _push(`<form${ssrRenderAttrs(mergeProps({
        ref_key: "editorForm",
        ref: editorForm,
        class: "subscription-ui subscription-stack"
      }, _attrs))} data-v-f042af86><header class="subscription-row" data-v-f042af86>`);
      if (!__props.inline) _push(`<h1 data-v-f042af86>${ssrInterpolate(unref(editor).id.value ? _ctx.$t("misc.subscription.editor.editTitle") : _ctx.$t("misc.subscription.editor.createTitle"))}</h1>`);
      else _push(`<h2 data-v-f042af86>${ssrInterpolate(unref(editor).id.value ? _ctx.$t("misc.subscription.editor.inlineEditTitle") : _ctx.$t("misc.subscription.editor.inlineCreateTitle"))}</h2>`);
      if (!__props.inline) _push(ssrRenderComponent(_component_AdminBackLink, { to: "/admin/subscriptions" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(_ctx.$t("misc.subscription.editor.back"))}`);
          else return [createTextVNode(toDisplayString(_ctx.$t("misc.subscription.editor.back")), 1)];
        }),
        _: 1
      }, _parent));
      else _push(`<!---->`);
      if (__props.inline) _push(`<button type="button"${ssrIncludeBooleanAttr(unref(editor).saving.value || unref(editor).loading.value) ? " disabled" : ""} data-v-f042af86>${ssrInterpolate(_ctx.$t("misc.subscription.editor.cancel"))}</button>`);
      else _push(`<!---->`);
      _push(`</header>`);
      if (unref(editor).ownershipLost.value) {
        _push(`<section class="subscription-panel"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.editor.lockedLabel"))} role="status" data-v-f042af86><h2 data-v-f042af86>${ssrInterpolate(_ctx.$t("misc.subscription.editor.lockedTitle"))}</h2><p data-v-f042af86>${ssrInterpolate(_ctx.$t("misc.subscription.editor.lockedBody"))}</p>`);
        if (unref(editor).requiresReload.value) _push(`<p data-v-f042af86>${ssrInterpolate(_ctx.$t("misc.subscription.editor.lockedReload"))}</p>`);
        else _push(`<!---->`);
        if (unref(editor).localError.value) _push(`<p role="alert" data-v-f042af86>${ssrInterpolate(_ctx.$t("misc.subscription.editor.lockedLocalError"))}</p>`);
        else _push(`<!---->`);
        _push(`<div class="subscription-row" data-v-f042af86>`);
        _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/login" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`${ssrInterpolate(_ctx.$t("misc.subscription.editor.relogin"))}`);
            else return [createTextVNode(toDisplayString(_ctx.$t("misc.subscription.editor.relogin")), 1)];
          }),
          _: 1
        }, _parent));
        if (!unref(editor).requiresReload.value) _push(`<button type="button" data-v-f042af86>${ssrInterpolate(_ctx.$t("misc.subscription.editor.recheck"))}</button>`);
        else _push(`<!---->`);
        _push(`</div></section>`);
      } else {
        _push(`<!--[-->`);
        if (unref(editor).error.value) _push(`<p role="alert" data-v-f042af86>${ssrInterpolate(unref(editor).error.value)} <button type="button"${ssrIncludeBooleanAttr(unref(editor).saving.value || unref(editor).loading.value) ? " disabled" : ""} data-v-f042af86>${ssrInterpolate(_ctx.$t("misc.subscription.editor.reload"))}</button></p>`);
        else _push(`<!---->`);
        if (unref(editor).notice.value) _push(`<p role="status" data-v-f042af86>${ssrInterpolate(unref(editor).notice.value)}</p>`);
        else _push(`<!---->`);
        if (unref(editor).localError.value) _push(`<p role="alert" data-v-f042af86>${ssrInterpolate(unref(editor).localError.value)} <button type="button" data-v-f042af86>${ssrInterpolate(_ctx.$t("misc.subscription.editor.retryLocal"))}</button></p>`);
        else _push(`<!---->`);
        if (unref(editor).recovery.value) {
          _push(`<section class="subscription-panel"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.editor.recoveryLabel"))} data-v-f042af86><h2 data-v-f042af86>${ssrInterpolate(_ctx.$t("misc.subscription.editor.recoveryTitle"))}</h2>`);
          _push(ssrRenderComponent(_component_SubscriptionRecovery, { value: unref(editor).recovery.value.form }, null, _parent));
          _push(`<div class="subscription-row" data-v-f042af86><button type="button"${ssrIncludeBooleanAttr(!unref(editor).ready.value || unref(editor).saving.value || unref(editor).loading.value) ? " disabled" : ""} data-v-f042af86>${ssrInterpolate(_ctx.$t("misc.subscription.editor.restore"))}</button><button type="button" data-v-f042af86>${ssrInterpolate(_ctx.$t("misc.subscription.editor.discardRecovery"))}</button></div></section>`);
        } else _push(`<!---->`);
        if (unref(editor).previousRecoveries.value.length) {
          _push(`<section class="subscription-panel"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.editor.previousLabel"))} data-v-f042af86><h2 data-v-f042af86>${ssrInterpolate(_ctx.$t("misc.subscription.editor.previousTitle"))}</h2><p data-v-f042af86>${ssrInterpolate(_ctx.$t("misc.subscription.editor.previousBody"))}</p><!--[-->`);
          ssrRenderList$1(unref(editor).previousRecoveries.value, (copy) => {
            _push(`<details data-v-f042af86><summary data-v-f042af86>${ssrInterpolate(copy.value.form.name || _ctx.$t("misc.subscription.editor.untitled"))} \xB7 ${ssrInterpolate(copy.value.savedAt)}</summary>`);
            _push(ssrRenderComponent(_component_SubscriptionRecovery, { value: copy.value.form }, null, _parent));
            _push(`</details>`);
          });
          _push(`<!--]--></section>`);
        } else _push(`<!---->`);
        if (unref(editor).serverVersion.value) {
          _push(`<section class="subscription-panel"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.editor.serverLabel"))} data-v-f042af86><h2 data-v-f042af86>${ssrInterpolate(_ctx.$t("misc.subscription.editor.serverTitle", { revision: unref(editor).serverVersion.value.revision }))}</h2>`);
          _push(ssrRenderComponent(_component_SubscriptionRecovery, { value: unref(subscriptionForm)(unref(editor).serverVersion.value) }, null, _parent));
          _push(`<div class="subscription-row" data-v-f042af86><button type="button"${ssrIncludeBooleanAttr(unref(editor).saving.value || unref(editor).loading.value) ? " disabled" : ""} data-v-f042af86>${ssrInterpolate(_ctx.$t("misc.subscription.editor.loadServer"))}</button><button type="button"${ssrIncludeBooleanAttr(unref(editor).saving.value || unref(editor).loading.value) ? " disabled" : ""} data-v-f042af86>${ssrInterpolate(_ctx.$t("misc.subscription.editor.mergeServer"))}</button></div></section>`);
        } else _push(`<!---->`);
        if (unref(editor).loading.value) _push(`<p role="status" data-v-f042af86>${ssrInterpolate(_ctx.$t("misc.subscription.editor.loading"))}</p>`);
        else _push(`<!---->`);
        _push(ssrRenderComponent(_component_SubscriptionFields, {
          value: unref(editor).form,
          managed: "",
          disabled: !unref(editor).ready.value || unref(editor).loading.value || unref(editor).saving.value,
          changed: unref(priceChanged)(unref(editor).form, unref(editor).saved.value),
          "fetching-icon": unref(fetchingIcon),
          "favicon-url": unref(faviconUrl) ?? unref(editor).saved.value?.faviconUrl,
          "icon-message": unref(iconMessage),
          onChange: unref(editor).change,
          onFavicon: fetchIcon
        }, null, _parent));
        if (unref(editor).saved.value) _push(ssrRenderComponent(_component_SubscriptionHistory, { history: unref(editor).saved.value.priceHistory }, null, _parent));
        else _push(`<!---->`);
        _push(ssrRenderComponent(_component_AdminActionBar, null, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`<button type="submit"${ssrIncludeBooleanAttr(!unref(editor).ready.value || unref(editor).saving.value || !unref(editor).form.name.trim()) ? " disabled" : ""}${ssrRenderAttr("aria-busy", unref(editor).saving.value)} data-v-f042af86${_scopeId}>${ssrInterpolate(unref(editor).saving.value ? _ctx.$t("misc.subscription.editor.saving") : _ctx.$t("misc.subscription.editor.save"))}</button><button type="button"${ssrIncludeBooleanAttr(!unref(editor).ready.value || unref(editor).saving.value || !unref(editor).form.name.trim()) ? " disabled" : ""} data-v-f042af86${_scopeId}>${ssrInterpolate(_ctx.$t("misc.subscription.editor.saveDraft"))}</button><button type="button"${ssrIncludeBooleanAttr(!unref(editor).ready.value || unref(editor).saving.value || !unref(editor).form.name.trim()) ? " disabled" : ""} data-v-f042af86${_scopeId}>${ssrInterpolate(_ctx.$t("misc.subscription.editor.publish"))}</button><span data-v-f042af86${_scopeId}>${ssrInterpolate(unref(editor).dirty.value ? _ctx.$t("misc.subscription.editor.dirty") : unref(editor).saved.value ? _ctx.$t("misc.subscription.editor.savedState") : _ctx.$t("misc.subscription.editor.unsaved"))}</span>`);
            else return [
              createVNode("button", {
                type: "submit",
                disabled: !unref(editor).ready.value || unref(editor).saving.value || !unref(editor).form.name.trim(),
                "aria-busy": unref(editor).saving.value
              }, toDisplayString(unref(editor).saving.value ? _ctx.$t("misc.subscription.editor.saving") : _ctx.$t("misc.subscription.editor.save")), 9, ["disabled", "aria-busy"]),
              createVNode("button", {
                type: "button",
                disabled: !unref(editor).ready.value || unref(editor).saving.value || !unref(editor).form.name.trim(),
                onClick: ($event) => save("draft")
              }, toDisplayString(_ctx.$t("misc.subscription.editor.saveDraft")), 9, ["disabled", "onClick"]),
              createVNode("button", {
                type: "button",
                disabled: !unref(editor).ready.value || unref(editor).saving.value || !unref(editor).form.name.trim(),
                onClick: ($event) => save("published")
              }, toDisplayString(_ctx.$t("misc.subscription.editor.publish")), 9, ["disabled", "onClick"]),
              createVNode("span", null, toDisplayString(unref(editor).dirty.value ? _ctx.$t("misc.subscription.editor.dirty") : unref(editor).saved.value ? _ctx.$t("misc.subscription.editor.savedState") : _ctx.$t("misc.subscription.editor.unsaved")), 1)
            ];
          }),
          _: 1
        }, _parent));
        _push(`<!--]-->`);
      }
      _push(`</form>`);
    };
  }
});
var _sfc_setup$2 = Editor_vue_vue_type_script_setup_true_lang_default.setup;
Editor_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/subscription/Editor.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var Editor_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Editor_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-f042af86"]]), { __name: "SubscriptionEditor" });
async function useSubscriptions() {
  const repo = useSubscriptionRepository(), route = useRoute(), router = useRouter(), scope = usePageRequestScope(), app = useNuxtApp();
  const ready = ref(false), hydrating = ref(false);
  let initialQuery = publicSubscriptionQuery(route.query);
  const serverKey = app.payload.data["subscriptions-feed"]?.key;
  if (hydrating.value && serverKey) try {
    initialQuery = publicSubscriptionQuery(JSON.parse(serverKey));
  } catch {
  }
  const query = computed(() => hydrating.value ? initialQuery : publicSubscriptionQuery(route.query));
  const key = computed(() => JSON.stringify(query.value));
  const feed = usePublicReadData("subscriptions-feed", async (_app, { signal }) => {
    const requested = key.value, current2 = query.value, ownedSignal = AbortSignal.any([scope.signal, signal]);
    const [page, stats] = await Promise.all([repo.list(current2, ownedSignal), repo.stats(current2, ownedSignal)]);
    return {
      key: requested,
      page,
      stats
    };
  }, {
    domain: "subscriptions",
    query: () => query.value
  });
  const accepted = ref(null);
  watch(feed.data, (value) => {
    if (value?.key === key.value && !scope.signal.aborted) accepted.value = value;
  }, { immediate: true });
  watch(key, () => {
    feed.reload();
  });
  watch(feed.generation, () => {
    accepted.value = null;
  }, { flush: "sync" });
  await feed;
  scope.assertActive();
  if (feed.data.value?.key === key.value) accepted.value = feed.data.value;
  const current = computed(() => accepted.value?.key === key.value ? accepted.value : null);
  return {
    query,
    ready,
    items: computed(() => current.value?.page.items ?? []),
    total: computed(() => current.value?.page.total ?? null),
    stats: computed(() => current.value?.stats ?? null),
    pending: feed.pending,
    error: feed.error,
    refresh: feed.refresh,
    changeQuery: (patch) => router.push({
      path: "/subscriptions",
      query: {
        ...route.query,
        page: void 0,
        ...patch
      }
    })
  };
}
function useLocalSubscriptions() {
  const { t } = useI18n();
  const data = ref({
    version: 2,
    revision: "",
    items: []
  }), ready = ref(false), saving = ref(false), error = ref(""), notice = ref(""), conflict = ref(false), latest = ref(null);
  const editing = ref(false), editingId = ref(null), form = reactive(subscriptionForm()), baseline = ref(JSON.stringify(form));
  const dirty = computed(() => editing.value && JSON.stringify(form) !== baseline.value), saved = computed(() => data.value.items.find((item) => item.id === editingId.value) ?? null);
  let acceptedRaw = null, alive = true;
  function load(preserve = true) {
    try {
      const raw = localStorage.getItem(subscriptionStorageKey), next = parseLocalSubscriptions(raw);
      if (preserve && dirty.value && raw !== acceptedRaw) {
        latest.value = next.items.find((item) => item.id === editingId.value) ?? null;
        conflict.value = true;
        error.value = t("misc.subscription.local.otherTabChanged");
        return;
      }
      if (preserve && editing.value && editingId.value && raw !== acceptedRaw) {
        const latest2 = next.items.find((item) => item.id === editingId.value);
        if (!latest2) {
          conflict.value = true;
          error.value = t("misc.subscription.local.editingDeleted");
          return;
        }
        Object.assign(form, subscriptionForm(latest2));
        baseline.value = JSON.stringify(form);
      }
      data.value = next;
      acceptedRaw = raw;
      ready.value = true;
      error.value = "";
      conflict.value = false;
      latest.value = null;
    } catch (cause) {
      ready.value = false;
      error.value = subscriptionErrorMessage(cause, t) ?? t("misc.subscription.local.storageUnavailable");
    }
  }
  function edit(item, initialCurrency) {
    if (saving.value || dirty.value && !(void 0).confirm(t("misc.subscription.local.confirmSwitch"))) return false;
    editing.value = true;
    editingId.value = item?.id ?? null;
    Object.assign(form, subscriptionForm(item ?? (initialCurrency ? { currency: initialCurrency } : void 0)));
    baseline.value = JSON.stringify(form);
    notice.value = "";
    return true;
  }
  function cancel() {
    if (saving.value || dirty.value && !(void 0).confirm(t("misc.subscription.local.confirmDiscard"))) return false;
    editing.value = false;
    editingId.value = null;
    Object.assign(form, subscriptionForm());
    baseline.value = JSON.stringify(form);
    if (conflict.value) load(false);
    return true;
  }
  async function write(transform) {
    const expectedRaw = acceptedRaw;
    const snapshot = JSON.parse(JSON.stringify(data.value.items));
    const mutate = async () => {
      const current = localStorage.getItem(subscriptionStorageKey);
      if (current !== expectedRaw) {
        latest.value = parseLocalSubscriptions(current).items.find((item) => item.id === editingId.value) ?? null;
        conflict.value = true;
        throw new Error(t("misc.subscription.local.writeConflict"));
      }
      const next = {
        version: 2,
        revision: randomUuid(),
        items: transform(snapshot)
      };
      const raw = serializeLocalSubscriptions(next);
      if (localStorage.getItem("blog-my-subscriptions") !== raw) {
        conflict.value = true;
        throw new Error(t("misc.subscription.local.saveConflict"));
      }
      if (alive) {
        data.value = next;
        acceptedRaw = raw;
      }
    };
    if ((void 0).locks) await (void 0).locks.request("blog-subscriptions-write", mutate);
    else await mutate();
  }
  async function save() {
    if (!ready.value || saving.value || conflict.value) return;
    saving.value = true;
    error.value = "";
    notice.value = "";
    const capture = JSON.stringify(form);
    try {
      const body = subscriptionBody(form, "draft");
      validateLocalFields(body);
      const original = saved.value, now = (/* @__PURE__ */ new Date()).toISOString(), id = editingId.value ?? randomUuid();
      if (editingId.value && !original) throw new Error(t("misc.subscription.local.recordDeleted"));
      const item = {
        ...body,
        url: safeSubscriptionUrl(body.url),
        id,
        revision: (original?.revision ?? -1) + 1,
        iconMediaId: null,
        iconUrl: null,
        faviconUrl: null,
        publishedAt: null,
        sortOrder: 0,
        priceChangeReason: "",
        createdAt: original?.createdAt ?? now,
        updatedAt: now,
        priceHistory: (0, import_subscription_domain.appendPriceHistory)(original?.priceHistory ?? [], body, {
          id: randomUuid(),
          recordedAt: now,
          reason: body.priceChangeReason
        })
      };
      await write((items) => original ? items.map((record) => record.id === id ? item : record) : [...items, item]);
      if (!alive) return;
      editingId.value = id;
      baseline.value = JSON.stringify(subscriptionForm(item));
      if (capture === JSON.stringify(form)) {
        Object.assign(form, subscriptionForm(item));
        editing.value = false;
      }
      notice.value = t("misc.subscription.local.saved");
    } catch (cause) {
      if (alive) error.value = subscriptionErrorMessage(cause, t) ?? t("misc.subscription.local.saveFailed");
    } finally {
      if (alive) saving.value = false;
    }
  }
  async function remove(item) {
    if (!ready.value || saving.value || conflict.value || !(void 0).confirm(t("misc.subscription.local.confirmRemove", { name: item.name }))) return;
    if (dirty.value && editingId.value === item.id) {
      error.value = t("misc.subscription.local.removeWhileEditing");
      return;
    }
    saving.value = true;
    try {
      await write((items) => items.filter((record) => record.id !== item.id));
      if (editingId.value === item.id) {
        editing.value = false;
        editingId.value = null;
      }
      notice.value = t("misc.subscription.local.removed");
      error.value = "";
    } catch (cause) {
      error.value = subscriptionErrorMessage(cause, t) ?? t("misc.subscription.local.removeFailed");
    } finally {
      saving.value = false;
    }
  }
  async function renew(item) {
    if (!ready.value || saving.value || conflict.value) return;
    if (dirty.value && editingId.value === item.id) {
      error.value = t("misc.subscription.local.renewWhileEditing");
      return;
    }
    const next = renewLocalSubscription(item, (/* @__PURE__ */ new Date()).toISOString());
    if (!next) return;
    saving.value = true;
    try {
      await write((items) => items.map((record) => record.id === item.id ? next : record));
      notice.value = t("misc.subscription.local.renewed", { date: next.nextBillingDate });
      error.value = "";
    } catch (cause) {
      error.value = subscriptionErrorMessage(cause, t) ?? t("misc.subscription.local.saveFailed");
    } finally {
      saving.value = false;
    }
  }
  function mergeLatest() {
    const before = JSON.parse(baseline.value);
    const localInput = subscriptionForm(form);
    load(false);
    if (!ready.value) return;
    if (editingId.value && !saved.value) {
      conflict.value = true;
      error.value = t("misc.subscription.local.mergeDeleted");
      return;
    }
    const incoming = subscriptionForm(saved.value ?? void 0);
    const merged = { ...incoming };
    for (const key of Object.keys(localInput)) if (localInput[key] !== before[key]) Object.assign(merged, { [key]: localInput[key] });
    Object.assign(form, merged);
    baseline.value = JSON.stringify(incoming);
    notice.value = t("misc.subscription.local.merged");
  }
  onBeforeRouteLeave(() => saving.value ? false : !dirty.value || (void 0).confirm(t("misc.subscription.local.confirmLeave")));
  onScopeDispose(() => {
    alive = false;
  });
  return {
    data,
    ready,
    saving,
    error,
    notice,
    conflict,
    latest,
    editing,
    editingId,
    form,
    dirty,
    saved,
    load,
    edit,
    cancel,
    save,
    remove,
    renew,
    mergeLatest
  };
}
function useSubscriptionEstimate(options) {
  useSubscriptionRepository();
  const settings = ref(null);
  const blogCurrencies = ref(null);
  const blogRecords = ref([]);
  const config = computed(() => rateConfig(settings.value));
  const localCurrencies = computed(() => {
    try {
      return (0, import_subscription_domain.statistics)(options.localItems.value, options.today.value).currencies;
    } catch {
      return null;
    }
  });
  return {
    config,
    estimate: computed(() => {
      const value = config.value;
      const currencies = options.mode.value === "blog" ? blogCurrencies.value : localCurrencies.value;
      if (!value || !currencies) return null;
      let monthly = 0;
      const missing = [];
      for (const item of currencies) {
        if (!item.monthlyAmount) continue;
        const converted = (0, import_subscription_domain.convertAmount)(item.monthlyAmount, item.currency, value);
        if (converted === null) missing.push(item.currency);
        else monthly += converted;
      }
      return {
        base: value.base,
        monthly,
        missing,
        updatedAt: settings.value?.ratesUpdatedAt ?? null
      };
    }),
    allRecords: computed(() => options.mode.value === "blog" ? blogRecords.value : options.localItems.value)
  };
}
function useSubscriptionsPage(feed, options) {
  const { ownerEditor, ownerPanel, localPanel } = options;
  const { t } = useI18n();
  const today = useSubscriptionToday();
  const auth = useCurrentUser();
  const local = useLocalSubscriptions();
  const mode = ref("blog");
  const localQuery = reactive(publicSubscriptionQuery({}));
  const ownerExpanded = ref(false);
  const ownerId = ref(null);
  const searchText = ref("");
  const query = computed(() => mode.value === "blog" ? feed.query.value : localQuery);
  const localFiltered = computed(() => filterSubscriptions(local.data.value.items, localQuery));
  const blogStats = computed(() => {
    const server = feed.stats.value;
    if (!server?.records || server.asOf === today.value) return server;
    try {
      return {
        ...(0, import_subscription_domain.statistics)(server.records, today.value, { rollForward: true }),
        records: server.records
      };
    } catch {
      return server;
    }
  });
  const stats = computed(() => mode.value === "blog" ? blogStats.value : local.ready.value ? (0, import_subscription_domain.statistics)(localFiltered.value, today.value) : null);
  const records = computed(() => mode.value === "blog" ? blogStats.value?.records ?? [] : local.ready.value ? localFiltered.value : []);
  const { config: rates, estimate, allRecords } = useSubscriptionEstimate({
    mode,
    localItems: computed(() => local.ready.value ? local.data.value.items : []),
    today
  });
  const total = computed(() => mode.value === "blog" ? feed.total.value : local.ready.value ? localFiltered.value.length : null);
  const items = computed(() => mode.value === "blog" ? feed.items.value : local.ready.value ? localFiltered.value.slice((localQuery.page - 1) * localQuery.pageSize, localQuery.page * localQuery.pageSize) : []);
  const currency = computed(() => query.value.currency ?? "USD");
  const pending = computed(() => mode.value === "blog" && feed.pending.value);
  const filtered = computed(() => !!(query.value.q || query.value.category || query.value.subscriptionStatus));
  const controlsReady = computed(() => mode.value === "blog" ? feed.ready.value : local.ready.value);
  const sorted = computed(() => query.value.sort !== "manual");
  const filterCount = computed(() => Number(!!query.value.category) + Number(!!query.value.subscriptionStatus) + Number(query.value.sort !== "manual"));
  const selectedStats = computed(() => stats.value?.currencies.find((item) => item.currency === currency.value));
  const nextRenewal = computed(() => selectedStats.value?.upcoming.find((item) => !item.overdue));
  const renewalDayHint = computed(() => {
    const date = nextRenewal.value?.date, base = stats.value?.asOf ?? today.value;
    if (!date || !base) return "";
    const days = Math.round((Date.parse(`${date}T00:00:00Z`) - Date.parse(`${base}T00:00:00Z`)) / 864e5);
    return days === 0 ? t("misc.subscription.page.renewalToday") : days === 1 ? t("misc.subscription.page.renewalTomorrow") : "";
  });
  const overdueCount = computed(() => selectedStats.value?.upcoming.filter((item) => item.overdue).length ?? 0);
  watch([
    () => query.value.q,
    mode,
    currency
  ], () => {
    searchText.value = query.value.q ?? "";
  }, { immediate: true });
  const localPriceChanged = computed(() => {
    const saved = local.saved.value;
    if (!saved) return false;
    try {
      return (0, import_subscription_domain.parseAmount)(local.form.amountInput, local.form.currency) !== saved.amount || local.form.currency !== saved.currency || local.form.billingCycle !== saved.billingCycle;
    } catch {
      return true;
    }
  });
  watch([() => localFiltered.value.length, () => localQuery.pageSize], ([count, size]) => {
    const pages = Math.max(1, Math.ceil(count / size));
    if (localQuery.page > pages) localQuery.page = pages;
  });
  function changeQuery(patch) {
    if (mode.value === "blog") feed.changeQuery(patch);
    else Object.assign(localQuery, publicSubscriptionQuery({
      ...localQuery,
      page: void 0,
      ...patch
    }));
  }
  function clearFilters() {
    changeQuery({
      q: void 0,
      category: void 0,
      subscriptionStatus: void 0,
      sort: void 0
    });
  }
  function switchMode(next) {
    if (next === mode.value || local.saving.value) return;
    if (mode.value === "blog" && ownerEditor.value && !ownerEditor.value.canLeave()) return;
    if (mode.value === "local" && local.dirty.value && !(void 0).confirm(t("misc.subscription.page.confirmSwitchSource"))) return;
    const carried = currency.value;
    mode.value = next;
    if (carried !== (query.value.currency ?? "USD")) changeQuery({ currency: carried });
  }
  async function openOwner(targetId) {
    if (ownerEditor.value && !ownerEditor.value.canLeave()) return;
    ownerId.value = targetId;
    ownerExpanded.value = true;
    await nextTick();
    ownerPanel.value?.scrollIntoView({ block: "start" });
    ownerEditor.value?.focusName();
  }
  async function editItem(item) {
    if (mode.value === "blog") await openOwner(Number(item.id));
    else {
      const record = local.data.value.items.find((row) => row.id === item.id);
      if (record && local.edit(record)) {
        await nextTick();
        localPanel.value?.focusName();
      }
    }
  }
  function renewLocal(item) {
    const record = local.data.value.items.find((row) => row.id === item.id);
    if (record) local.renew(record);
  }
  function removeLocal(item) {
    const record = local.data.value.items.find((row) => row.id === item.id);
    if (record) local.remove(record);
  }
  async function ownerSaved() {
    ownerExpanded.value = false;
    await feed.refresh();
  }
  async function addLocal() {
    if (!local.edit(void 0, currency.value)) return;
    await nextTick();
    localPanel.value?.focusName();
  }
  async function saveLocal() {
    const savedCurrency = local.form.currency;
    await local.save();
    if (!local.editing.value && !local.error.value) changeQuery({
      currency: savedCurrency,
      q: void 0,
      category: void 0,
      subscriptionStatus: void 0
    });
  }
  function search() {
    changeQuery({ q: searchText.value.trim() || void 0 });
  }
  return {
    local,
    auth,
    mode,
    localQuery,
    ownerExpanded,
    ownerId,
    searchText,
    query,
    stats,
    records,
    rates,
    estimate,
    allRecords,
    total,
    items,
    currency,
    pending,
    filtered,
    controlsReady,
    sorted,
    filterCount,
    nextRenewal,
    renewalDayHint,
    overdueCount,
    localPriceChanged,
    today,
    switchMode,
    changeQuery,
    clearFilters,
    openOwner,
    editItem,
    removeLocal,
    renewLocal,
    ownerSaved,
    addLocal,
    saveLocal,
    search
  };
}
var SubscriptionSourceNav_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "SubscriptionSourceNav",
  __ssrInlineRender: true,
  props: {
    mode: {},
    editing: { type: Boolean },
    localReady: { type: Boolean },
    isLoggedIn: { type: Boolean },
    currencyOptions: {},
    currency: {},
    controlsReady: { type: Boolean }
  },
  emits: [
    "switch-mode",
    "add-local",
    "change-currency"
  ],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_NuxtLink = NuxtLink;
      _push(`<!--[--><nav class="subscription-source"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.page.sourceLabel"))} data-v-191007ac><button type="button"${ssrRenderAttr("aria-pressed", __props.mode === "blog")} data-v-191007ac>${ssrInterpolate(_ctx.$t("misc.subscription.page.sourceBlog"))}</button><button type="button"${ssrRenderAttr("aria-pressed", __props.mode === "local")} data-v-191007ac>${ssrInterpolate(_ctx.$t("misc.subscription.page.sourceLocal"))}<span data-v-191007ac> \xB7 ${ssrInterpolate(_ctx.$t("misc.subscription.page.sourceLocalHint"))}</span></button>`);
      if (__props.mode === "local" && !__props.editing) {
        _push(`<button type="button" class="subscription-add-entry"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.page.addLocalLabel"))}${ssrIncludeBooleanAttr(!__props.localReady) ? " disabled" : ""} data-v-191007ac>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:plus",
          size: "18"
        }, null, _parent));
        _push(`<span data-v-191007ac>${ssrInterpolate(_ctx.$t("misc.subscription.page.addLocal"))}</span></button>`);
      } else _push(`<!---->`);
      if (__props.mode === "blog" && __props.isLoggedIn) _push(ssrRenderComponent(_component_NuxtLink, { to: "/admin/subscriptions" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(_ctx.$t("misc.subscription.page.manage"))}`);
          else return [createTextVNode(toDisplayString(_ctx.$t("misc.subscription.page.manage")), 1)];
        }),
        _: 1
      }, _parent));
      else _push(`<!---->`);
      _push(`</nav>`);
      if (__props.mode === "local") _push(`<p class="subscription-note subscription-local-note" data-v-191007ac>${ssrInterpolate(_ctx.$t("misc.subscription.page.localNote"))}</p>`);
      else _push(`<!---->`);
      _push(`<nav class="subscription-currencies"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.page.currencyLabel"))} data-v-191007ac><!--[-->`);
      ssrRenderList$1(__props.currencyOptions, (code) => {
        _push(`<button type="button"${ssrRenderAttr("aria-pressed", __props.currency === code)}${ssrIncludeBooleanAttr(!__props.controlsReady) ? " disabled" : ""} data-v-191007ac>${ssrInterpolate(code)}</button>`);
      });
      _push(`<!--]--></nav><!--]-->`);
    };
  }
});
var _sfc_setup$1 = SubscriptionSourceNav_vue_vue_type_script_setup_true_lang_default.setup;
SubscriptionSourceNav_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/subscription/SubscriptionSourceNav.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var SubscriptionSourceNav_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(SubscriptionSourceNav_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-191007ac"]]), { __name: "SubscriptionSourceNav" });
var subscriptions_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "subscriptions",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const route = useRoute();
    const ownerPanel = ref(null), ownerEditor = ref(null), localPanel = ref(null);
    const feed = ([__temp, __restore] = withAsyncContext(() => useSubscriptions()), __temp = await __temp, __restore(), __temp);
    const { local, auth, mode, ownerExpanded, ownerId, searchText, query, stats, records, rates, estimate, allRecords, total, items, currency, pending, filtered, controlsReady, sorted, filterCount, nextRenewal, renewalDayHint, overdueCount, localPriceChanged, today, switchMode, changeQuery, clearFilters, openOwner, editItem, removeLocal, renewLocal, ownerSaved, addLocal, saveLocal, search } = useSubscriptionsPage(feed, {
      ownerEditor,
      ownerPanel,
      localPanel
    });
    watch(() => route.path, () => {
      ownerExpanded.value = false;
    });
    usePageSeo({
      title: () => t("misc.subscription.page.title"),
      description: () => t("misc.subscription.page.seoDescription")
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonPageFrame = PageFrame_default;
      const _component_CommonPageHeader = PageHeader_default;
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_SubscriptionStats = Stats_default;
      const _component_SubscriptionToolbar = SubscriptionToolbar_default;
      const _component_CommonStateBlock = StateBlock_default;
      const _component_SubscriptionCard = Card_default;
      const _component_SubscriptionFooter = SubscriptionFooter_default;
      const _component_ClientOnly = ClientOnly;
      const _component_SubscriptionLocalPanel = SubscriptionLocalPanel_default;
      const _component_Icon = components_default;
      const _component_SubscriptionEditor = Editor_default;
      _push(ssrRenderComponent(_component_CommonPageFrame, mergeProps({
        class: "main-inner subscriptions-page",
        "header-key": "subscriptions"
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonPageHeader, {
            title: _ctx.$t("misc.subscription.page.title"),
            subtitle: _ctx.$t("misc.subscription.page.subtitle"),
            icon: "lucide:credit-card"
          }, null, _parent2, _scopeId));
          else return [createVNode(_component_CommonPageHeader, {
            title: _ctx.$t("misc.subscription.page.title"),
            subtitle: _ctx.$t("misc.subscription.page.subtitle"),
            icon: "lucide:credit-card"
          }, null, 8, ["title", "subtitle"])];
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonCustomScrollbar, {
            class: "subscriptions-body",
            "viewport-class": "subscriptions-viewport",
            "show-back-to-top": false,
            primary: ""
          }, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<div class="subscription-ui subscription-workspace" data-v-1259d596${_scopeId2}>`);
                _push3(ssrRenderComponent(SubscriptionSourceNav_default, {
                  mode: unref(mode),
                  editing: unref(local).editing.value,
                  "local-ready": unref(local).ready.value,
                  "is-logged-in": unref(auth).isLoggedIn.value,
                  "currency-options": unref(currencyOptions),
                  currency: unref(currency),
                  "controls-ready": unref(controlsReady),
                  onSwitchMode: unref(switchMode),
                  onAddLocal: unref(addLocal),
                  onChangeCurrency: ($event) => unref(changeQuery)({ currency: $event })
                }, null, _parent3, _scopeId2));
                if (unref(mode) === "blog" && (unref(feed).pending.value || unref(feed).error.value)) _push3(ssrRenderComponent(_component_CommonRequestFeedback, {
                  pending: unref(feed).pending.value,
                  title: unref(feed).error.value?.message || _ctx.$t("misc.subscription.page.loading"),
                  onRetry: ($event) => unref(feed).refresh()
                }, null, _parent3, _scopeId2));
                else _push3(`<!---->`);
                if (unref(mode) === "local" && !unref(local).ready.value) _push3(`<p role="status" data-v-1259d596${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.subscription.page.localNotReady"))}</p>`);
                else _push3(`<!---->`);
                if (unref(stats)) _push3(ssrRenderComponent(_component_SubscriptionStats, {
                  stats: unref(stats),
                  currency: unref(currency),
                  rates: unref(rates),
                  estimate: unref(estimate)
                }, null, _parent3, _scopeId2));
                else _push3(`<!---->`);
                _push3(`<section class="subscription-list"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.page.listLabel", { currency: unref(currency) }))}${ssrRenderAttr("aria-busy", unref(pending))} data-v-1259d596${_scopeId2}>`);
                _push3(ssrRenderComponent(_component_SubscriptionToolbar, {
                  "search-text": unref(searchText),
                  "onUpdate:searchText": ($event) => isRef(searchText) ? searchText.value = $event : null,
                  currency: unref(currency),
                  total: unref(total),
                  "controls-ready": unref(controlsReady),
                  query: unref(query),
                  filtered: unref(filtered),
                  sorted: unref(sorted),
                  "filter-count": unref(filterCount),
                  onSearch: unref(search),
                  onChangeQuery: unref(changeQuery),
                  onClearFilters: unref(clearFilters)
                }, null, _parent3, _scopeId2));
                if (unref(total) === 0 && !unref(pending)) _push3(ssrRenderComponent(_component_CommonStateBlock, {
                  icon: "lucide:credit-card",
                  title: unref(filtered) ? _ctx.$t("misc.subscription.page.emptyFilteredTitle") : _ctx.$t("misc.subscription.page.emptyTitle", { currency: unref(currency) }),
                  description: unref(filtered) ? _ctx.$t("misc.subscription.page.emptyFilteredDescription") : unref(mode) === "local" ? _ctx.$t("misc.subscription.page.emptyLocalDescription") : _ctx.$t("misc.subscription.page.emptyBlogDescription"),
                  "action-label": unref(filtered) ? _ctx.$t("misc.subscription.page.clearFilters") : void 0,
                  onAction: unref(clearFilters)
                }, null, _parent3, _scopeId2));
                else _push3(`<!---->`);
                _push3(`<!--[-->`);
                ssrRenderList$1(unref(items), (item) => {
                  _push3(ssrRenderComponent(_component_SubscriptionCard, {
                    key: `${unref(mode)}:${item.id}`,
                    item,
                    today: unref(stats)?.asOf ?? unref(today),
                    "roll-forward": unref(mode) === "blog",
                    editable: unref(mode) === "local" || unref(auth).isLoggedIn.value,
                    local: unref(mode) === "local",
                    busy: unref(local).saving.value,
                    onEdit: ($event) => unref(editItem)(item),
                    onRemove: ($event) => unref(removeLocal)(item),
                    onRenew: ($event) => unref(renewLocal)(item)
                  }, null, _parent3, _scopeId2));
                });
                _push3(`<!--]--></section>`);
                if (unref(total) !== null && (unref(total) > unref(query).pageSize || unref(query).page > 1)) _push3(`<nav class="subscription-row subscription-pagination"${ssrRenderAttr("aria-label", _ctx.$t("misc.subscription.page.pagination"))} data-v-1259d596${_scopeId2}><button type="button"${ssrIncludeBooleanAttr(unref(query).page <= 1 || unref(pending)) ? " disabled" : ""} data-v-1259d596${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.subscription.page.prevPage"))}</button><span data-v-1259d596${_scopeId2}>${ssrInterpolate(unref(query).page)} / ${ssrInterpolate(Math.max(1, Math.ceil(unref(total) / unref(query).pageSize)))}</span><button type="button"${ssrIncludeBooleanAttr(unref(query).page * unref(query).pageSize >= unref(total) || unref(pending)) ? " disabled" : ""} data-v-1259d596${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.subscription.page.nextPage"))}</button></nav>`);
                else _push3(`<!---->`);
                if (unref(stats)) _push3(ssrRenderComponent(_component_SubscriptionFooter, {
                  stats: unref(stats),
                  currency: unref(currency),
                  "next-renewal": unref(nextRenewal),
                  "renewal-day-hint": unref(renewalDayHint),
                  "overdue-count": unref(overdueCount),
                  records: unref(records),
                  "all-records": unref(allRecords),
                  rates: unref(rates),
                  today: unref(stats).asOf
                }, null, _parent3, _scopeId2));
                else _push3(`<!---->`);
                _push3(ssrRenderComponent(_component_ClientOnly, null, {}, _parent3, _scopeId2));
                _push3(ssrRenderComponent(_component_ClientOnly, null, {}, _parent3, _scopeId2));
                _push3(`</div>`);
              } else return [createVNode("div", { class: "subscription-ui subscription-workspace" }, [
                createVNode(SubscriptionSourceNav_default, {
                  mode: unref(mode),
                  editing: unref(local).editing.value,
                  "local-ready": unref(local).ready.value,
                  "is-logged-in": unref(auth).isLoggedIn.value,
                  "currency-options": unref(currencyOptions),
                  currency: unref(currency),
                  "controls-ready": unref(controlsReady),
                  onSwitchMode: unref(switchMode),
                  onAddLocal: unref(addLocal),
                  onChangeCurrency: ($event) => unref(changeQuery)({ currency: $event })
                }, null, 8, [
                  "mode",
                  "editing",
                  "local-ready",
                  "is-logged-in",
                  "currency-options",
                  "currency",
                  "controls-ready",
                  "onSwitchMode",
                  "onAddLocal",
                  "onChangeCurrency"
                ]),
                unref(mode) === "blog" && (unref(feed).pending.value || unref(feed).error.value) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                  key: 0,
                  pending: unref(feed).pending.value,
                  title: unref(feed).error.value?.message || _ctx.$t("misc.subscription.page.loading"),
                  onRetry: ($event) => unref(feed).refresh()
                }, null, 8, [
                  "pending",
                  "title",
                  "onRetry"
                ])) : createCommentVNode("", true),
                unref(mode) === "local" && !unref(local).ready.value ? (openBlock(), createBlock("p", {
                  key: 1,
                  role: "status"
                }, toDisplayString(_ctx.$t("misc.subscription.page.localNotReady")), 1)) : createCommentVNode("", true),
                unref(stats) ? (openBlock(), createBlock(_component_SubscriptionStats, {
                  key: 2,
                  stats: unref(stats),
                  currency: unref(currency),
                  rates: unref(rates),
                  estimate: unref(estimate)
                }, null, 8, [
                  "stats",
                  "currency",
                  "rates",
                  "estimate"
                ])) : createCommentVNode("", true),
                createVNode("section", {
                  class: "subscription-list",
                  "aria-label": _ctx.$t("misc.subscription.page.listLabel", { currency: unref(currency) }),
                  "aria-busy": unref(pending)
                }, [
                  createVNode(_component_SubscriptionToolbar, {
                    "search-text": unref(searchText),
                    "onUpdate:searchText": ($event) => isRef(searchText) ? searchText.value = $event : null,
                    currency: unref(currency),
                    total: unref(total),
                    "controls-ready": unref(controlsReady),
                    query: unref(query),
                    filtered: unref(filtered),
                    sorted: unref(sorted),
                    "filter-count": unref(filterCount),
                    onSearch: unref(search),
                    onChangeQuery: unref(changeQuery),
                    onClearFilters: unref(clearFilters)
                  }, null, 8, [
                    "search-text",
                    "onUpdate:searchText",
                    "currency",
                    "total",
                    "controls-ready",
                    "query",
                    "filtered",
                    "sorted",
                    "filter-count",
                    "onSearch",
                    "onChangeQuery",
                    "onClearFilters"
                  ]),
                  unref(total) === 0 && !unref(pending) ? (openBlock(), createBlock(_component_CommonStateBlock, {
                    key: 0,
                    icon: "lucide:credit-card",
                    title: unref(filtered) ? _ctx.$t("misc.subscription.page.emptyFilteredTitle") : _ctx.$t("misc.subscription.page.emptyTitle", { currency: unref(currency) }),
                    description: unref(filtered) ? _ctx.$t("misc.subscription.page.emptyFilteredDescription") : unref(mode) === "local" ? _ctx.$t("misc.subscription.page.emptyLocalDescription") : _ctx.$t("misc.subscription.page.emptyBlogDescription"),
                    "action-label": unref(filtered) ? _ctx.$t("misc.subscription.page.clearFilters") : void 0,
                    onAction: unref(clearFilters)
                  }, null, 8, [
                    "title",
                    "description",
                    "action-label",
                    "onAction"
                  ])) : createCommentVNode("", true),
                  (openBlock(true), createBlock(Fragment, null, renderList$1(unref(items), (item) => {
                    return openBlock(), createBlock(_component_SubscriptionCard, {
                      key: `${unref(mode)}:${item.id}`,
                      item,
                      today: unref(stats)?.asOf ?? unref(today),
                      "roll-forward": unref(mode) === "blog",
                      editable: unref(mode) === "local" || unref(auth).isLoggedIn.value,
                      local: unref(mode) === "local",
                      busy: unref(local).saving.value,
                      onEdit: ($event) => unref(editItem)(item),
                      onRemove: ($event) => unref(removeLocal)(item),
                      onRenew: ($event) => unref(renewLocal)(item)
                    }, null, 8, [
                      "item",
                      "today",
                      "roll-forward",
                      "editable",
                      "local",
                      "busy",
                      "onEdit",
                      "onRemove",
                      "onRenew"
                    ]);
                  }), 128))
                ], 8, ["aria-label", "aria-busy"]),
                unref(total) !== null && (unref(total) > unref(query).pageSize || unref(query).page > 1) ? (openBlock(), createBlock("nav", {
                  key: 3,
                  class: "subscription-row subscription-pagination",
                  "aria-label": _ctx.$t("misc.subscription.page.pagination")
                }, [
                  createVNode("button", {
                    type: "button",
                    disabled: unref(query).page <= 1 || unref(pending),
                    onClick: ($event) => unref(changeQuery)({ page: unref(query).page - 1 })
                  }, toDisplayString(_ctx.$t("misc.subscription.page.prevPage")), 9, ["disabled", "onClick"]),
                  createVNode("span", null, toDisplayString(unref(query).page) + " / " + toDisplayString(Math.max(1, Math.ceil(unref(total) / unref(query).pageSize))), 1),
                  createVNode("button", {
                    type: "button",
                    disabled: unref(query).page * unref(query).pageSize >= unref(total) || unref(pending),
                    onClick: ($event) => unref(changeQuery)({ page: unref(query).page + 1 })
                  }, toDisplayString(_ctx.$t("misc.subscription.page.nextPage")), 9, ["disabled", "onClick"])
                ], 8, ["aria-label"])) : createCommentVNode("", true),
                unref(stats) ? (openBlock(), createBlock(_component_SubscriptionFooter, {
                  key: 4,
                  stats: unref(stats),
                  currency: unref(currency),
                  "next-renewal": unref(nextRenewal),
                  "renewal-day-hint": unref(renewalDayHint),
                  "overdue-count": unref(overdueCount),
                  records: unref(records),
                  "all-records": unref(allRecords),
                  rates: unref(rates),
                  today: unref(stats).asOf
                }, null, 8, [
                  "stats",
                  "currency",
                  "next-renewal",
                  "renewal-day-hint",
                  "overdue-count",
                  "records",
                  "all-records",
                  "rates",
                  "today"
                ])) : createCommentVNode("", true),
                createVNode(_component_ClientOnly, null, {
                  default: withCtx(() => [withDirectives(createVNode(_component_SubscriptionLocalPanel, {
                    ref_key: "localPanel",
                    ref: localPanel,
                    error: unref(local).error.value,
                    notice: unref(local).notice.value,
                    conflict: unref(local).conflict.value,
                    latest: unref(local).latest.value,
                    "editing-id": unref(local).editingId.value,
                    editing: unref(local).editing.value,
                    form: unref(local).form,
                    ready: unref(local).ready.value,
                    saving: unref(local).saving.value,
                    "price-changed": unref(localPriceChanged),
                    onRetry: ($event) => unref(local).load(),
                    onMerge: unref(local).mergeLatest,
                    onUpdateForm: ($event) => Object.assign(unref(local).form, $event),
                    onSave: unref(saveLocal),
                    onCancel: unref(local).cancel
                  }, null, 8, [
                    "error",
                    "notice",
                    "conflict",
                    "latest",
                    "editing-id",
                    "editing",
                    "form",
                    "ready",
                    "saving",
                    "price-changed",
                    "onRetry",
                    "onMerge",
                    "onUpdateForm",
                    "onSave",
                    "onCancel"
                  ]), [[vShow, unref(mode) === "local"]])]),
                  _: 1
                }),
                createVNode(_component_ClientOnly, null, {
                  default: withCtx(() => [unref(auth).isLoggedIn.value ? withDirectives((openBlock(), createBlock("section", {
                    key: 0,
                    ref_key: "ownerPanel",
                    ref: ownerPanel,
                    class: "subscription-panel"
                  }, [!unref(ownerExpanded) ? (openBlock(), createBlock("button", {
                    key: 0,
                    type: "button",
                    class: "subscription-add",
                    onClick: ($event) => unref(openOwner)(null)
                  }, [createVNode(_component_Icon, { name: "lucide:plus" }), createTextVNode(" " + toDisplayString(_ctx.$t("misc.subscription.page.addOwner")), 1)], 8, ["onClick"])) : createCommentVNode("", true), unref(ownerExpanded) ? (openBlock(), createBlock(_component_SubscriptionEditor, {
                    id: unref(ownerId),
                    key: unref(ownerId) ?? "new",
                    ref_key: "ownerEditor",
                    ref: ownerEditor,
                    inline: "",
                    onCancel: ($event) => ownerExpanded.value = false,
                    onSaved: unref(ownerSaved)
                  }, null, 8, [
                    "id",
                    "onCancel",
                    "onSaved"
                  ])) : createCommentVNode("", true)], 512)), [[vShow, unref(mode) === "blog"]]) : createCommentVNode("", true)]),
                  _: 1
                })
              ])];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonCustomScrollbar, {
            class: "subscriptions-body",
            "viewport-class": "subscriptions-viewport",
            "show-back-to-top": false,
            primary: ""
          }, {
            default: withCtx(() => [createVNode("div", { class: "subscription-ui subscription-workspace" }, [
              createVNode(SubscriptionSourceNav_default, {
                mode: unref(mode),
                editing: unref(local).editing.value,
                "local-ready": unref(local).ready.value,
                "is-logged-in": unref(auth).isLoggedIn.value,
                "currency-options": unref(currencyOptions),
                currency: unref(currency),
                "controls-ready": unref(controlsReady),
                onSwitchMode: unref(switchMode),
                onAddLocal: unref(addLocal),
                onChangeCurrency: ($event) => unref(changeQuery)({ currency: $event })
              }, null, 8, [
                "mode",
                "editing",
                "local-ready",
                "is-logged-in",
                "currency-options",
                "currency",
                "controls-ready",
                "onSwitchMode",
                "onAddLocal",
                "onChangeCurrency"
              ]),
              unref(mode) === "blog" && (unref(feed).pending.value || unref(feed).error.value) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                key: 0,
                pending: unref(feed).pending.value,
                title: unref(feed).error.value?.message || _ctx.$t("misc.subscription.page.loading"),
                onRetry: ($event) => unref(feed).refresh()
              }, null, 8, [
                "pending",
                "title",
                "onRetry"
              ])) : createCommentVNode("", true),
              unref(mode) === "local" && !unref(local).ready.value ? (openBlock(), createBlock("p", {
                key: 1,
                role: "status"
              }, toDisplayString(_ctx.$t("misc.subscription.page.localNotReady")), 1)) : createCommentVNode("", true),
              unref(stats) ? (openBlock(), createBlock(_component_SubscriptionStats, {
                key: 2,
                stats: unref(stats),
                currency: unref(currency),
                rates: unref(rates),
                estimate: unref(estimate)
              }, null, 8, [
                "stats",
                "currency",
                "rates",
                "estimate"
              ])) : createCommentVNode("", true),
              createVNode("section", {
                class: "subscription-list",
                "aria-label": _ctx.$t("misc.subscription.page.listLabel", { currency: unref(currency) }),
                "aria-busy": unref(pending)
              }, [
                createVNode(_component_SubscriptionToolbar, {
                  "search-text": unref(searchText),
                  "onUpdate:searchText": ($event) => isRef(searchText) ? searchText.value = $event : null,
                  currency: unref(currency),
                  total: unref(total),
                  "controls-ready": unref(controlsReady),
                  query: unref(query),
                  filtered: unref(filtered),
                  sorted: unref(sorted),
                  "filter-count": unref(filterCount),
                  onSearch: unref(search),
                  onChangeQuery: unref(changeQuery),
                  onClearFilters: unref(clearFilters)
                }, null, 8, [
                  "search-text",
                  "onUpdate:searchText",
                  "currency",
                  "total",
                  "controls-ready",
                  "query",
                  "filtered",
                  "sorted",
                  "filter-count",
                  "onSearch",
                  "onChangeQuery",
                  "onClearFilters"
                ]),
                unref(total) === 0 && !unref(pending) ? (openBlock(), createBlock(_component_CommonStateBlock, {
                  key: 0,
                  icon: "lucide:credit-card",
                  title: unref(filtered) ? _ctx.$t("misc.subscription.page.emptyFilteredTitle") : _ctx.$t("misc.subscription.page.emptyTitle", { currency: unref(currency) }),
                  description: unref(filtered) ? _ctx.$t("misc.subscription.page.emptyFilteredDescription") : unref(mode) === "local" ? _ctx.$t("misc.subscription.page.emptyLocalDescription") : _ctx.$t("misc.subscription.page.emptyBlogDescription"),
                  "action-label": unref(filtered) ? _ctx.$t("misc.subscription.page.clearFilters") : void 0,
                  onAction: unref(clearFilters)
                }, null, 8, [
                  "title",
                  "description",
                  "action-label",
                  "onAction"
                ])) : createCommentVNode("", true),
                (openBlock(true), createBlock(Fragment, null, renderList$1(unref(items), (item) => {
                  return openBlock(), createBlock(_component_SubscriptionCard, {
                    key: `${unref(mode)}:${item.id}`,
                    item,
                    today: unref(stats)?.asOf ?? unref(today),
                    "roll-forward": unref(mode) === "blog",
                    editable: unref(mode) === "local" || unref(auth).isLoggedIn.value,
                    local: unref(mode) === "local",
                    busy: unref(local).saving.value,
                    onEdit: ($event) => unref(editItem)(item),
                    onRemove: ($event) => unref(removeLocal)(item),
                    onRenew: ($event) => unref(renewLocal)(item)
                  }, null, 8, [
                    "item",
                    "today",
                    "roll-forward",
                    "editable",
                    "local",
                    "busy",
                    "onEdit",
                    "onRemove",
                    "onRenew"
                  ]);
                }), 128))
              ], 8, ["aria-label", "aria-busy"]),
              unref(total) !== null && (unref(total) > unref(query).pageSize || unref(query).page > 1) ? (openBlock(), createBlock("nav", {
                key: 3,
                class: "subscription-row subscription-pagination",
                "aria-label": _ctx.$t("misc.subscription.page.pagination")
              }, [
                createVNode("button", {
                  type: "button",
                  disabled: unref(query).page <= 1 || unref(pending),
                  onClick: ($event) => unref(changeQuery)({ page: unref(query).page - 1 })
                }, toDisplayString(_ctx.$t("misc.subscription.page.prevPage")), 9, ["disabled", "onClick"]),
                createVNode("span", null, toDisplayString(unref(query).page) + " / " + toDisplayString(Math.max(1, Math.ceil(unref(total) / unref(query).pageSize))), 1),
                createVNode("button", {
                  type: "button",
                  disabled: unref(query).page * unref(query).pageSize >= unref(total) || unref(pending),
                  onClick: ($event) => unref(changeQuery)({ page: unref(query).page + 1 })
                }, toDisplayString(_ctx.$t("misc.subscription.page.nextPage")), 9, ["disabled", "onClick"])
              ], 8, ["aria-label"])) : createCommentVNode("", true),
              unref(stats) ? (openBlock(), createBlock(_component_SubscriptionFooter, {
                key: 4,
                stats: unref(stats),
                currency: unref(currency),
                "next-renewal": unref(nextRenewal),
                "renewal-day-hint": unref(renewalDayHint),
                "overdue-count": unref(overdueCount),
                records: unref(records),
                "all-records": unref(allRecords),
                rates: unref(rates),
                today: unref(stats).asOf
              }, null, 8, [
                "stats",
                "currency",
                "next-renewal",
                "renewal-day-hint",
                "overdue-count",
                "records",
                "all-records",
                "rates",
                "today"
              ])) : createCommentVNode("", true),
              createVNode(_component_ClientOnly, null, {
                default: withCtx(() => [withDirectives(createVNode(_component_SubscriptionLocalPanel, {
                  ref_key: "localPanel",
                  ref: localPanel,
                  error: unref(local).error.value,
                  notice: unref(local).notice.value,
                  conflict: unref(local).conflict.value,
                  latest: unref(local).latest.value,
                  "editing-id": unref(local).editingId.value,
                  editing: unref(local).editing.value,
                  form: unref(local).form,
                  ready: unref(local).ready.value,
                  saving: unref(local).saving.value,
                  "price-changed": unref(localPriceChanged),
                  onRetry: ($event) => unref(local).load(),
                  onMerge: unref(local).mergeLatest,
                  onUpdateForm: ($event) => Object.assign(unref(local).form, $event),
                  onSave: unref(saveLocal),
                  onCancel: unref(local).cancel
                }, null, 8, [
                  "error",
                  "notice",
                  "conflict",
                  "latest",
                  "editing-id",
                  "editing",
                  "form",
                  "ready",
                  "saving",
                  "price-changed",
                  "onRetry",
                  "onMerge",
                  "onUpdateForm",
                  "onSave",
                  "onCancel"
                ]), [[vShow, unref(mode) === "local"]])]),
                _: 1
              }),
              createVNode(_component_ClientOnly, null, {
                default: withCtx(() => [unref(auth).isLoggedIn.value ? withDirectives((openBlock(), createBlock("section", {
                  key: 0,
                  ref_key: "ownerPanel",
                  ref: ownerPanel,
                  class: "subscription-panel"
                }, [!unref(ownerExpanded) ? (openBlock(), createBlock("button", {
                  key: 0,
                  type: "button",
                  class: "subscription-add",
                  onClick: ($event) => unref(openOwner)(null)
                }, [createVNode(_component_Icon, { name: "lucide:plus" }), createTextVNode(" " + toDisplayString(_ctx.$t("misc.subscription.page.addOwner")), 1)], 8, ["onClick"])) : createCommentVNode("", true), unref(ownerExpanded) ? (openBlock(), createBlock(_component_SubscriptionEditor, {
                  id: unref(ownerId),
                  key: unref(ownerId) ?? "new",
                  ref_key: "ownerEditor",
                  ref: ownerEditor,
                  inline: "",
                  onCancel: ($event) => ownerExpanded.value = false,
                  onSaved: unref(ownerSaved)
                }, null, 8, [
                  "id",
                  "onCancel",
                  "onSaved"
                ])) : createCommentVNode("", true)], 512)), [[vShow, unref(mode) === "blog"]]) : createCommentVNode("", true)]),
                _: 1
              })
            ])]),
            _: 1
          })];
        }),
        _: 1
      }, _parent));
    };
  }
});
var _sfc_setup = subscriptions_vue_vue_type_script_setup_true_lang_default.setup;
subscriptions_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/subscriptions.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var subscriptions_default = /* @__PURE__ */ _plugin_vue_export_helper_default(subscriptions_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1259d596"]]);

export { subscriptions_default as default };
//# sourceMappingURL=subscriptions-CvPJsziY.mjs.map
