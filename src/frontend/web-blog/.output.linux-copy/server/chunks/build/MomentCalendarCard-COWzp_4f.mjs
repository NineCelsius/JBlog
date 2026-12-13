import { y as __exportAll, _ as _plugin_vue_export_helper_default, x as components_default, s as ssrRenderList$1, u as useI18n, A as useSiteTimeZone, B as siteDayKey, D as formatDate, E as dayStreak, F as siteYearMonth } from '../virtual/entry.mjs';
import { defineComponent, mergeProps, unref, computed, ref, watch, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderClass } from 'vue/server-renderer';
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

function useMomentCalendar(props, emit) {
  const { t } = useI18n();
  const weekdays = computed(() => [
    "mon",
    "tue",
    "wed",
    "thu",
    "fri",
    "sat",
    "sun"
  ].map((day) => t(`layout.sidebar.calendar.weekdays.${day}`)));
  function dayLabel(dateStr) {
    const [year = 0, month = 1, day = 1] = dateStr.split("-").map(Number);
    return formatDate(Date.UTC(year, month - 1, day), {
      timeZone: "UTC",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }
  const zone = useSiteTimeZone();
  const current = () => siteYearMonth(Date.now(), zone.value);
  const today = computed(() => siteDayKey(Date.now(), zone.value));
  const viewYear = ref(current().year);
  const viewMonth = ref(current().month);
  watch(() => props.selectedDate, (value) => {
    if (!value) return;
    const date = /* @__PURE__ */ new Date(`${value}T12:00:00Z`);
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) return;
    viewYear.value = date.getUTCFullYear();
    viewMonth.value = date.getUTCMonth();
  }, { immediate: true });
  const monthLabel = computed(() => formatDate(Date.UTC(viewYear.value, viewMonth.value, 1), {
    timeZone: "UTC",
    year: "numeric",
    month: "short"
  }));
  const isCurrentMonth = computed(() => {
    const now = current();
    return viewYear.value === now.year && viewMonth.value === now.month;
  });
  function prevMonth() {
    if (viewMonth.value === 0) {
      viewMonth.value = 11;
      viewYear.value--;
    } else viewMonth.value--;
  }
  function nextMonth() {
    if (isCurrentMonth.value) return;
    if (viewMonth.value === 11) {
      viewMonth.value = 0;
      viewYear.value++;
    } else viewMonth.value++;
  }
  function goToday() {
    const now = current();
    viewYear.value = now.year;
    viewMonth.value = now.month;
  }
  const momentDateMap = computed(() => {
    if (props.dateCounts) return new Map(Object.entries(props.dateCounts));
    const map = /* @__PURE__ */ new Map();
    (props.momentDates ?? []).forEach((d) => {
      const key = d.slice(0, 10);
      map.set(key, (map.get(key) || 0) + 1);
    });
    return map;
  });
  const calendarDays = computed(() => {
    const y = viewYear.value;
    const m = viewMonth.value;
    const firstDay = new Date(Date.UTC(y, m, 1));
    const daysInMonth = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    const startOffset = (firstDay.getUTCDay() + 6) % 7;
    const todayStr = today.value;
    const result = [];
    for (let i = 0; i < startOffset; i++) result.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const isFuture = dateStr > todayStr;
      const momentCount = momentDateMap.value.get(dateStr) || 0;
      result.push({
        num: d,
        dateStr,
        isToday: dateStr === todayStr,
        hasMoment: momentCount > 0,
        isFuture,
        momentCount
      });
    }
    return result;
  });
  const monthMomentCount = computed(() => {
    const prefix = `${viewYear.value}-${String(viewMonth.value + 1).padStart(2, "0")}`;
    return [...momentDateMap.value].filter(([date]) => date.startsWith(prefix)).reduce((sum, [, count]) => sum + count, 0);
  });
  const streak = computed(() => dayStreak(momentDateMap.value.keys(), today.value));
  function monthDay(num) {
    return formatDate(Date.UTC(viewYear.value, viewMonth.value, num), {
      timeZone: "UTC",
      month: "short",
      day: "numeric"
    });
  }
  function dayTooltip(day) {
    return t("layout.sidebar.calendar.momentTooltip", {
      date: monthDay(day.num),
      count: day.momentCount
    });
  }
  function onDayClick(day) {
    if (props.selectedDate === day.dateStr) emit("select-date", null);
    else emit("select-date", day.dateStr);
  }
  return {
    weekdays,
    monthLabel,
    isCurrentMonth,
    calendarDays,
    monthMomentCount,
    streak,
    prevMonth,
    nextMonth,
    goToday,
    dayLabel,
    dayTooltip,
    onDayClick
  };
}
var MomentCalendarCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MomentCalendarCard",
  __ssrInlineRender: true,
  props: {
    momentDates: { default: () => [] },
    dateCounts: { default: void 0 },
    available: {
      type: Boolean,
      default: true
    },
    selectedDate: { default: null }
  },
  emits: ["select-date"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { weekdays, monthLabel, isCurrentMonth, calendarDays, monthMomentCount, streak, dayLabel, dayTooltip} = useMomentCalendar(props, (event, date) => emit(event, date));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "card moment-calendar-card" }, _attrs))} data-v-4d4722f0><div class="moment-calendar-card__header" data-v-4d4722f0><h2 class="moment-calendar-card__title" data-v-4d4722f0>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:calendar-days",
        size: "16"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("layout.sidebar.calendar.momentTitle"))}</h2><div class="moment-calendar-card__nav" data-v-4d4722f0><button type="button" class="moment-calendar-card__nav-btn"${ssrRenderAttr("aria-label", _ctx.$t("layout.sidebar.calendar.prevMonth"))} data-v-4d4722f0>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:chevron-left",
        size: "14"
      }, null, _parent));
      _push(`</button><span class="moment-calendar-card__month" data-v-4d4722f0>${ssrInterpolate(unref(monthLabel))}</span><button type="button" class="moment-calendar-card__nav-btn"${ssrIncludeBooleanAttr(unref(isCurrentMonth)) ? " disabled" : ""}${ssrRenderAttr("aria-label", _ctx.$t("layout.sidebar.calendar.nextMonth"))} data-v-4d4722f0>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:chevron-right",
        size: "14"
      }, null, _parent));
      _push(`</button></div></div><div class="moment-calendar-card__weekdays" data-v-4d4722f0><!--[-->`);
      ssrRenderList$1(unref(weekdays), (wd, index) => {
        _push(`<span class="moment-calendar-card__wd" data-v-4d4722f0>${ssrInterpolate(wd)}</span>`);
      });
      _push(`<!--]--></div><div class="moment-calendar-card__grid" data-v-4d4722f0><!--[-->`);
      ssrRenderList$1(unref(calendarDays), (day, idx) => {
        _push(`<button type="button"${ssrIncludeBooleanAttr(!day?.hasMoment) ? " disabled" : ""}${ssrRenderAttr("aria-hidden", !day || void 0)}${ssrRenderAttr("aria-label", day ? _ctx.$t("layout.sidebar.calendar.momentDayLabel", {
          date: unref(dayLabel)(day.dateStr),
          count: day.momentCount
        }) : void 0)}${ssrRenderAttr("aria-pressed", day?.dateStr === __props.selectedDate)} class="${ssrRenderClass([{
          "is-empty": !day,
          "is-today": day?.isToday,
          "has-moment": day?.hasMoment,
          "is-future": day?.isFuture,
          "is-selected": day?.dateStr === __props.selectedDate
        }, "moment-calendar-card__day"])}"${ssrRenderAttr("data-tooltip", day?.hasMoment ? unref(dayTooltip)(day) : void 0)} data-v-4d4722f0>`);
        if (day) {
          _push(`<!--[-->${ssrInterpolate(day.num)} `);
          if (day.hasMoment) _push(`<span class="moment-calendar-card__dot" data-v-4d4722f0></span>`);
          else _push(`<!---->`);
          _push(`<!--]-->`);
        } else _push(`<!---->`);
        _push(`</button>`);
      });
      _push(`<!--]--></div><div class="moment-calendar-card__footer" data-v-4d4722f0>`);
      if (!unref(isCurrentMonth)) {
        _push(`<button type="button" class="moment-calendar-card__today-btn" data-v-4d4722f0>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:calendar-check",
          size: "12"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("layout.sidebar.calendar.today"))}</button>`);
      } else _push(`<!---->`);
      _push(`<div class="moment-calendar-card__footer-right" data-v-4d4722f0>`);
      if (unref(streak) > 0) {
        _push(`<span class="moment-calendar-card__streak" data-v-4d4722f0>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:flame",
          size: "12",
          class: "moment-calendar-card__streak-icon"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("layout.sidebar.calendar.streak", { count: unref(streak) }))}</span>`);
      } else _push(`<!---->`);
      _push(`<span class="moment-calendar-card__legend" data-v-4d4722f0><span class="moment-calendar-card__legend-dot" data-v-4d4722f0></span> ${ssrInterpolate(_ctx.$t("layout.sidebar.calendar.momentMonthCount", { count: __props.available ? unref(monthMomentCount) : "\u2014" }, __props.available ? unref(monthMomentCount) : 2))}</span></div></div></section>`);
    };
  }
});
var MomentCalendarCard_exports = /* @__PURE__ */ __exportAll({ default: () => MomentCalendarCard_default });
var _sfc_setup = MomentCalendarCard_vue_vue_type_script_setup_true_lang_default.setup;
MomentCalendarCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sidebar/MomentCalendarCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var MomentCalendarCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MomentCalendarCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-4d4722f0"]]), { __name: "SidebarMomentCalendarCard" });

export { MomentCalendarCard_exports as n, MomentCalendarCard_default as t };
//# sourceMappingURL=MomentCalendarCard-COWzp_4f.mjs.map
