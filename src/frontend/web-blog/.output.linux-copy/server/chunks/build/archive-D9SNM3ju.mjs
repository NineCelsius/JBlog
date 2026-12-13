import { _ as _plugin_vue_export_helper_default, u as useI18n, ay as usePostMetadata, w as usePageSeo, S as StateBlock_default, x as components_default, s as ssrRenderList$1, aM as SearchBox_default, a4 as renderList$1, k as useRoute, c as useRouter, d as useNuxtApp, M as usePublicReadData, aN as fetchPostArchive, af as mockPosts, e as currentTranslate, D as formatDate, h as useRuntimeConfig, a9 as articlePath, N as NuxtLink } from '../virtual/entry.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { P as PageFrame_default } from './PageFrame-DQ7VBdN0.mjs';
import { T as ThemeSidebarPortal_default, R as RightSidebar_default } from './RightSidebar-B-N1roQF.mjs';
import { u as usePageRequestScope } from './usePageRequestScope-CR0pXGSn.mjs';
import { defineComponent, withAsyncContext, computed, inject, mergeProps, withCtx, unref, openBlock, createBlock, createCommentVNode, createVNode, toDisplayString, Fragment, ref, shallowRef, watch, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderAttrs, ssrRenderStyle, ssrRenderClass } from 'vue/server-renderer';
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

var ArchiveItem_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ArchiveItem",
  __ssrInlineRender: true,
  props: {
    post: {},
    isFirst: { type: Boolean }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: ["archive-item", { "archive-item--first": __props.isFirst }] }, _attrs))} data-v-6fe03cb4><span class="archive-item__dot" aria-hidden="true" data-v-6fe03cb4></span><div class="archive-item__body" data-v-6fe03cb4><div class="archive-item__meta" data-v-6fe03cb4><time class="archive-item__date"${ssrRenderAttr("datetime", __props.post.date)} data-v-6fe03cb4>${ssrInterpolate(__props.post.date)}</time><span class="${ssrRenderClass([`archive-item__tag--${__props.post.categoryColor}`, "archive-item__tag"])}" data-v-6fe03cb4>${ssrInterpolate(__props.post.category)}</span></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: __props.post.href,
        class: "archive-item__title"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(__props.post.title)}`);
          else return [createTextVNode(toDisplayString(__props.post.title), 1)];
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
    };
  }
});
var _sfc_setup$3 = ArchiveItem_vue_vue_type_script_setup_true_lang_default.setup;
ArchiveItem_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/article/ArchiveItem.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var ArchiveItem_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ArchiveItem_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-6fe03cb4"]]), { __name: "ArticleArchiveItem" });
var ArchiveTimeline_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ArchiveTimeline",
  __ssrInlineRender: true,
  props: { years: {} },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ArticleArchiveItem = ArchiveItem_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "archive-timeline" }, _attrs))} data-v-ba81cf4e><!--[-->`);
      ssrRenderList$1(__props.years, (y, yearIndex) => {
        _push(`<section class="archive-timeline__year" data-v-ba81cf4e><div class="archive-timeline__head" data-v-ba81cf4e><div class="${ssrRenderClass([{ "archive-timeline__badge--primary": yearIndex === 0 }, "archive-timeline__badge"])}" data-v-ba81cf4e><span class="archive-timeline__badge-text" data-v-ba81cf4e>${ssrInterpolate(y.shortYear)}</span></div><div class="archive-timeline__head-text" data-v-ba81cf4e><h3 class="archive-timeline__title" data-v-ba81cf4e>${ssrInterpolate(_ctx.$t("article.archive.year", { year: y.year }))}</h3><p class="archive-timeline__count" data-v-ba81cf4e>${ssrInterpolate(_ctx.$t("article.archiveTimeline.yearCount", { count: y.count }, y.count))}</p></div></div><div class="archive-timeline__track" data-v-ba81cf4e><!--[-->`);
        ssrRenderList$1(y.posts, (post, postIndex) => {
          _push(ssrRenderComponent(_component_ArticleArchiveItem, {
            key: post.href,
            post,
            "is-first": postIndex === 0
          }, null, _parent));
        });
        _push(`<!--]--></div></section>`);
      });
      _push(`<!--]--></div>`);
    };
  }
});
var _sfc_setup$2 = ArchiveTimeline_vue_vue_type_script_setup_true_lang_default.setup;
ArchiveTimeline_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/article/ArchiveTimeline.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var ArchiveTimeline_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ArchiveTimeline_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ba81cf4e"]]), { __name: "ArticleArchiveTimeline" });
var ArchiveStats_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ArchiveStats",
  __ssrInlineRender: true,
  props: {
    stats: {},
    distribution: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "card archive-stats" }, _attrs))} data-v-32ca3809><h2 class="archive-stats__title" data-v-32ca3809>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:bar-chart-2",
        size: "14"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("article.archiveStats.title"))}</h2><ul class="archive-stats__list" data-v-32ca3809><!--[-->`);
      ssrRenderList$1(__props.stats, (row) => {
        _push(`<li class="archive-stats__row" data-v-32ca3809><span class="archive-stats__label" data-v-32ca3809>${ssrInterpolate(row.label)}</span><span class="archive-stats__value" data-v-32ca3809>${ssrInterpolate(row.value)}</span></li>`);
      });
      _push(`<!--]--></ul><div class="archive-stats__divider" data-v-32ca3809></div><h3 class="archive-stats__section-title" data-v-32ca3809>${ssrInterpolate(_ctx.$t("article.archiveStats.distribution"))}</h3><div class="archive-stats__distribution" data-v-32ca3809><!--[-->`);
      ssrRenderList$1(__props.distribution, (item) => {
        _push(`<div class="archive-stats__dist-item" data-v-32ca3809><div class="archive-stats__dist-meta" data-v-32ca3809><span class="archive-stats__dist-name" data-v-32ca3809>${ssrInterpolate(item.name)}</span><span class="archive-stats__dist-count" data-v-32ca3809>${ssrInterpolate(item.count)} \xB7 ${ssrInterpolate(item.percent)}%</span></div><div class="archive-stats__track" data-v-32ca3809><div class="archive-stats__fill" style="${ssrRenderStyle({ width: `${item.percent}%` })}" data-v-32ca3809></div></div></div>`);
      });
      _push(`<!--]--></div></section>`);
    };
  }
});
var _sfc_setup$1 = ArchiveStats_vue_vue_type_script_setup_true_lang_default.setup;
ArchiveStats_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/article/ArchiveStats.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ArchiveStats_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ArchiveStats_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-32ca3809"]]), { __name: "ArticleArchiveStats" });
function postArchiveQuery(query) {
  const page = Number(query.page);
  const year = typeof query.year === "string" && /^\d{1,4}$/.test(query.year) ? Number(query.year) : 0;
  const month = typeof query.month === "string" && /^\d{1,2}$/.test(query.month) ? Number(query.month) : 0;
  return {
    year: year >= 1 && year <= 9999 ? year : void 0,
    ...year >= 1 && year <= 9999 && month >= 1 && month <= 12 ? { month } : {},
    page: Number.isInteger(page) && page >= 1 && page <= 1e6 ? page : 1,
    pageSize: 50
  };
}
function postArchivePeriod(query, t = currentTranslate()) {
  if (!query.year) return t("article.archive.allYears");
  if (!query.month) return t("article.archive.year", { year: query.year });
  const monthName = formatDate(new Date(Date.UTC(query.year, query.month - 1, 15)), {
    month: "long",
    timeZone: "UTC"
  });
  return t("article.archive.yearMonth", {
    year: query.year,
    month: query.month,
    monthName
  });
}
function postArchiveSeo(query, t = currentTranslate()) {
  const period = postArchivePeriod(query, t);
  const params = new URLSearchParams();
  if (query.year) params.set("year", String(query.year));
  if (query.year && query.month) params.set("month", String(query.month));
  if (query.page > 1) params.set("page", String(query.page));
  const search = params.toString();
  return {
    title: (query.year ? t("article.archive.seoTitlePeriod", { period }) : t("article.archive.seoTitleAll")) + (query.page > 1 ? t("article.pagination.pageSuffix", { page: query.page }) : ""),
    description: query.year ? t("article.archive.seoDescriptionPeriod", { period }) : t("article.archive.seoDescriptionAll"),
    canonical: `/archive${search ? `?${search}` : ""}`
  };
}
function postArchiveYears(page) {
  const groups = /* @__PURE__ */ new Map();
  for (const post of page?.items ?? []) {
    const year = Number(post.date.slice(0, 4));
    const group = groups.get(year) ?? {
      year,
      shortYear: String(year).slice(-2),
      count: page.years.find((item) => item.year === year)?.count ?? 0,
      posts: []
    };
    group.posts.push({
      title: post.title,
      date: post.date.slice(0, 10),
      category: post.folder,
      categoryColor: "sky",
      href: articlePath(post)
    });
    groups.set(year, group);
  }
  return [...groups.values()];
}
async function usePostArchive() {
  const route = useRoute(), router = useRouter(), config = useRuntimeConfig(), app = useNuxtApp();
  const scope = usePageRequestScope();
  const ready = ref(false), hydrating = ref(false);
  let initialQuery = postArchiveQuery(route.query);
  const serverKey = app.payload.data["post-archive"]?.key;
  if (hydrating.value && serverKey) try {
    const serverQuery = JSON.parse(serverKey);
    initialQuery = postArchiveQuery({
      ...serverQuery,
      year: serverQuery.year?.toString(),
      month: serverQuery.month?.toString()
    });
  } catch {
  }
  const query = computed(() => hydrating.value ? initialQuery : postArchiveQuery(route.query));
  const key = computed(() => JSON.stringify(query.value));
  const accepted = shallowRef(null);
  let normalizationTarget = null;
  const result = usePublicReadData("post-archive", async (_app, { signal }) => {
    const requested = key.value, current2 = query.value;
    let page;
    if (config.public.postUseMockRepo === false) page = await fetchPostArchive(config.public.apiBaseUrl, current2, AbortSignal.any([scope.signal, signal]));
    else {
      const all = [...mockPosts].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
      const counts = /* @__PURE__ */ new Map();
      for (const post of all) {
        const year = Number(post.date.slice(0, 4));
        counts.set(year, (counts.get(year) ?? 0) + 1);
      }
      const filtered = all.filter((post) => (!current2.year || Number(post.date.slice(0, 4)) === current2.year) && (!current2.month || Number(post.date.slice(5, 7)) === current2.month));
      page = {
        ...current2,
        total: filtered.length,
        items: filtered.slice((current2.page - 1) * current2.pageSize, current2.page * current2.pageSize).map(({ id, slug, title, folder, date }) => ({
          id,
          slug,
          title,
          folder,
          date
        })),
        years: [...counts].sort(([a], [b]) => b - a).map(([year, count]) => ({
          year,
          count
        }))
      };
    }
    return {
      key: requested,
      page
    };
  }, {
    domain: "archive",
    query: () => query.value
  });
  watch(result.generation, () => {
    accepted.value = null;
  }, { flush: "sync" });
  watch(result.data, (value) => {
    if (value?.key === key.value && !scope.signal.aborted) accepted.value = value;
  }, { immediate: true });
  watch(key, (requested) => {
    const confirmedOutOfRange = requested === normalizationTarget;
    normalizationTarget = null;
    if (confirmedOutOfRange) result.refresh();
    else result.reload();
  });
  const current = computed(() => accepted.value?.key === key.value ? accepted.value.page : null);
  const displayed = computed(() => accepted.value?.page ?? null);
  const displayedQuery = computed(() => accepted.value ? JSON.parse(accepted.value.key) : null);
  const stale = computed(() => !!accepted.value && accepted.value.key !== key.value);
  const pageCount = computed(() => Math.max(1, Math.ceil((current.value?.total ?? 0) / query.value.pageSize)));
  async function changeQuery(patch) {
    const next = {
      ...query.value,
      ...patch
    };
    if ("year" in patch && !("month" in patch) || !next.year) next.month = void 0;
    if ("year" in patch || "month" in patch) next.page = patch.page ?? 1;
    return router.push({
      path: "/archive",
      query: {
        ...route.query,
        year: next.year,
        month: next.month,
        page: next.page === 1 ? void 0 : next.page
      }
    });
  }
  watch([
    ready,
    result.pending,
    result.error,
    current
  ], () => {
    if (!ready.value || result.pending.value || result.error.value || !current.value) return;
    if (query.value.page > pageCount.value) {
      normalizationTarget = JSON.stringify({
        ...query.value,
        page: pageCount.value
      });
      router.replace({ query: {
        ...route.query,
        page: pageCount.value === 1 ? void 0 : pageCount.value
      } });
    }
  });
  await result;
  scope.assertActive();
  if (result.data.value && result.data.value.key !== key.value) await result.reload();
  scope.assertActive();
  if (result.data.value?.key === key.value) accepted.value = result.data.value;
  return {
    query,
    ready,
    current,
    displayed,
    displayedQuery,
    stale,
    pageCount,
    changeQuery,
    years: computed(() => accepted.value?.page.years ?? []),
    archiveYears: computed(() => postArchiveYears(displayed.value)),
    pending: result.pending,
    error: result.error,
    refresh: result.refresh
  };
}
var archive_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "archive",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    function monthLabel(month) {
      const monthName = formatDate(new Date(Date.UTC(2e3, month - 1, 15)), {
        month: "long",
        timeZone: "UTC"
      });
      return t("article.archive.monthOption", {
        month,
        monthName
      });
    }
    const [summary, archive] = ([__temp, __restore] = withAsyncContext(() => Promise.all([usePostMetadata(), usePostArchive()])), __temp = await __temp, __restore(), __temp);
    const { metadata, archiveStats, categoryDistribution, pending: metadataPending, error: metadataError, refresh: refreshMetadata } = summary;
    const { query, ready, current, displayed, displayedQuery, stale, years, archiveYears, pageCount, changeQuery, error: archiveError, pending: archivePending, refresh: refreshArchive } = archive;
    const displayedPageCount = computed(() => Math.max(1, Math.ceil((displayed.value?.total ?? 0) / (displayed.value?.pageSize ?? 50))));
    function selectYear(event) {
      const value = event.target.value;
      changeQuery({
        year: value ? Number(value) : void 0,
        page: 1
      });
    }
    function selectMonth(event) {
      const value = event.target.value;
      changeQuery({ month: value ? Number(value) : void 0 });
    }
    const seo = computed(() => postArchiveSeo(query.value, t));
    usePageSeo({
      title: () => seo.value.title,
      description: () => seo.value.description,
      canonical: () => seo.value.canonical,
      type: "website"
    });
    const searchModal = inject("searchModal", null);
    function openSearch() {
      searchModal?.open();
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonPageFrame = PageFrame_default;
      const _component_Icon = components_default;
      const _component_CommonSearchBox = SearchBox_default;
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_ArticleArchiveTimeline = ArchiveTimeline_default;
      const _component_CommonStateBlock = StateBlock_default;
      const _component_CommonThemeSidebarPortal = ThemeSidebarPortal_default;
      const _component_SidebarRightSidebar = RightSidebar_default;
      const _component_ArticleArchiveStats = ArchiveStats_default;
      _push(ssrRenderComponent(_component_CommonPageFrame, mergeProps({
        class: "main-inner archive-page",
        "header-key": "archive"
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="main-content__header" data-v-e37403e7${_scopeId}><div class="page-title" data-v-e37403e7${_scopeId}><div class="page-title__icon-wrap" aria-hidden="true" data-v-e37403e7${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:archive",
              size: "18"
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="page-title__text" data-v-e37403e7${_scopeId}><h1 class="page-title__heading" data-v-e37403e7${_scopeId}>${ssrInterpolate(_ctx.$t("article.archive.title"))}</h1><p class="page-title__sub" data-v-e37403e7${_scopeId}>${ssrInterpolate(unref(displayed) ? _ctx.$t("article.archive.summary", {
              period: unref(postArchivePeriod)(unref(displayedQuery) ?? unref(query), unref(t)),
              count: unref(displayed).total
            }, unref(displayed).total) : unref(archivePending) ? _ctx.$t("article.archive.loading") : _ctx.$t("article.archive.unavailable"))}</p></div></div><div class="page-actions" data-v-e37403e7${_scopeId}><label class="archive-year-filter" data-v-e37403e7${_scopeId}><span class="archive-year-filter__label" data-v-e37403e7${_scopeId}>${ssrInterpolate(_ctx.$t("article.archive.yearLabel"))}</span><select${ssrRenderAttr("aria-label", _ctx.$t("article.archive.yearSelect"))}${ssrRenderAttr("value", unref(query).year ?? "")}${ssrIncludeBooleanAttr(!unref(ready)) ? " disabled" : ""} data-v-e37403e7${_scopeId}><option value="" data-v-e37403e7${_scopeId}>${ssrInterpolate(_ctx.$t("article.archive.allYears"))}</option><!--[-->`);
            ssrRenderList$1(unref(years), (year) => {
              _push2(`<option${ssrRenderAttr("value", year.year)} data-v-e37403e7${_scopeId}>${ssrInterpolate(_ctx.$t("article.archive.yearOption", {
                year: year.year,
                count: year.count
              }, year.count))}</option>`);
            });
            _push2(`<!--]-->`);
            if (unref(query).year && !unref(years).some((item) => item.year === unref(query).year)) _push2(`<option${ssrRenderAttr("value", unref(query).year)} data-v-e37403e7${_scopeId}>${ssrInterpolate(unref(current) ? _ctx.$t("article.archive.yearOption", {
              year: unref(query).year,
              count: 0
            }, 0) : _ctx.$t("article.archive.year", { year: unref(query).year }))}</option>`);
            else _push2(`<!---->`);
            _push2(`</select></label><label class="archive-year-filter" data-v-e37403e7${_scopeId}><span class="archive-year-filter__label" data-v-e37403e7${_scopeId}>${ssrInterpolate(_ctx.$t("article.archive.monthLabel"))}</span><select${ssrRenderAttr("aria-label", _ctx.$t("article.archive.monthSelect"))}${ssrRenderAttr("value", unref(query).month ?? "")}${ssrIncludeBooleanAttr(!unref(ready) || !unref(query).year) ? " disabled" : ""} data-v-e37403e7${_scopeId}><option value="" data-v-e37403e7${_scopeId}>${ssrInterpolate(unref(query).year ? _ctx.$t("article.archive.allMonths") : _ctx.$t("article.archive.selectYearFirst"))}</option><!--[-->`);
            ssrRenderList$1(12, (month) => {
              _push2(`<option${ssrRenderAttr("value", month)} data-v-e37403e7${_scopeId}>${ssrInterpolate(monthLabel(month))}</option>`);
            });
            _push2(`<!--]--></select></label>`);
            _push2(ssrRenderComponent(_component_CommonSearchBox, {
              placeholder: _ctx.$t("article.archive.searchPlaceholder"),
              readonly: "",
              onClick: openSearch
            }, null, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else return [createVNode("div", { class: "main-content__header" }, [createVNode("div", { class: "page-title" }, [createVNode("div", {
            class: "page-title__icon-wrap",
            "aria-hidden": "true"
          }, [createVNode(_component_Icon, {
            name: "lucide:archive",
            size: "18"
          })]), createVNode("div", { class: "page-title__text" }, [createVNode("h1", { class: "page-title__heading" }, toDisplayString(_ctx.$t("article.archive.title")), 1), createVNode("p", { class: "page-title__sub" }, toDisplayString(unref(displayed) ? _ctx.$t("article.archive.summary", {
            period: unref(postArchivePeriod)(unref(displayedQuery) ?? unref(query), unref(t)),
            count: unref(displayed).total
          }, unref(displayed).total) : unref(archivePending) ? _ctx.$t("article.archive.loading") : _ctx.$t("article.archive.unavailable")), 1)])]), createVNode("div", { class: "page-actions" }, [
            createVNode("label", { class: "archive-year-filter" }, [createVNode("span", { class: "archive-year-filter__label" }, toDisplayString(_ctx.$t("article.archive.yearLabel")), 1), createVNode("select", {
              "aria-label": _ctx.$t("article.archive.yearSelect"),
              value: unref(query).year ?? "",
              disabled: !unref(ready),
              onChange: selectYear
            }, [
              createVNode("option", { value: "" }, toDisplayString(_ctx.$t("article.archive.allYears")), 1),
              (openBlock(true), createBlock(Fragment, null, renderList$1(unref(years), (year) => {
                return openBlock(), createBlock("option", {
                  key: year.year,
                  value: year.year
                }, toDisplayString(_ctx.$t("article.archive.yearOption", {
                  year: year.year,
                  count: year.count
                }, year.count)), 9, ["value"]);
              }), 128)),
              unref(query).year && !unref(years).some((item) => item.year === unref(query).year) ? (openBlock(), createBlock("option", {
                key: 0,
                value: unref(query).year
              }, toDisplayString(unref(current) ? _ctx.$t("article.archive.yearOption", {
                year: unref(query).year,
                count: 0
              }, 0) : _ctx.$t("article.archive.year", { year: unref(query).year })), 9, ["value"])) : createCommentVNode("", true)
            ], 40, [
              "aria-label",
              "value",
              "disabled"
            ])]),
            createVNode("label", { class: "archive-year-filter" }, [createVNode("span", { class: "archive-year-filter__label" }, toDisplayString(_ctx.$t("article.archive.monthLabel")), 1), createVNode("select", {
              "aria-label": _ctx.$t("article.archive.monthSelect"),
              value: unref(query).month ?? "",
              disabled: !unref(ready) || !unref(query).year,
              onChange: selectMonth
            }, [createVNode("option", { value: "" }, toDisplayString(unref(query).year ? _ctx.$t("article.archive.allMonths") : _ctx.$t("article.archive.selectYearFirst")), 1), (openBlock(), createBlock(Fragment, null, renderList$1(12, (month) => {
              return createVNode("option", {
                key: month,
                value: month
              }, toDisplayString(monthLabel(month)), 9, ["value"]);
            }), 64))], 40, [
              "aria-label",
              "value",
              "disabled"
            ])]),
            createVNode(_component_CommonSearchBox, {
              placeholder: _ctx.$t("article.archive.searchPlaceholder"),
              readonly: "",
              onClick: openSearch
            }, null, 8, ["placeholder"])
          ])])];
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonCustomScrollbar, {
            class: "archive-body",
            "viewport-class": "archive-viewport",
            "show-back-to-top": false,
            primary: ""
          }, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                if (unref(archivePending) || unref(archiveError)) _push3(ssrRenderComponent(_component_CommonRequestFeedback, {
                  pending: unref(archivePending),
                  compact: !!unref(displayed),
                  title: _ctx.$t("article.archive.loadFailed"),
                  description: unref(displayed) ? _ctx.$t("article.archive.keptPrevious") : _ctx.$t("article.archive.loadFailedDescription"),
                  onRetry: ($event) => unref(refreshArchive)()
                }, null, _parent3, _scopeId2));
                else _push3(`<!---->`);
                if (unref(stale) && unref(displayedQuery)) _push3(`<p class="archive-stale-notice" role="status" data-v-e37403e7${_scopeId2}>${ssrInterpolate(_ctx.$t("article.archive.staleNotice", {
                  period: unref(postArchivePeriod)(unref(displayedQuery), unref(t)),
                  page: unref(displayedQuery).page
                }))}</p>`);
                else _push3(`<!---->`);
                if (unref(archiveYears).length) _push3(ssrRenderComponent(_component_ArticleArchiveTimeline, { years: unref(archiveYears) }, null, _parent3, _scopeId2));
                else if (!unref(archivePending) && !unref(archiveError)) _push3(ssrRenderComponent(_component_CommonStateBlock, {
                  icon: "lucide:archive",
                  title: _ctx.$t("article.archive.emptyTitle"),
                  description: _ctx.$t("article.archive.emptyDescription")
                }, null, _parent3, _scopeId2));
                else _push3(`<!---->`);
                if (unref(displayed) && unref(displayedPageCount) > 1) _push3(`<nav class="archive-pagination"${ssrRenderAttr("aria-label", _ctx.$t("article.archive.paginationLabel"))} data-v-e37403e7${_scopeId2}><button type="button"${ssrIncludeBooleanAttr(!unref(ready) || unref(archivePending) || !unref(current) || unref(query).page <= 1) ? " disabled" : ""} data-v-e37403e7${_scopeId2}>${ssrInterpolate(_ctx.$t("article.pagination.previous"))}</button><span aria-live="polite" data-v-e37403e7${_scopeId2}>${ssrInterpolate(unref(displayed).page)} / ${ssrInterpolate(unref(displayedPageCount))}</span><button type="button"${ssrIncludeBooleanAttr(!unref(ready) || unref(archivePending) || !unref(current) || unref(query).page >= unref(pageCount)) ? " disabled" : ""} data-v-e37403e7${_scopeId2}>${ssrInterpolate(_ctx.$t("article.pagination.next"))}</button></nav>`);
                else _push3(`<!---->`);
              } else return [
                unref(archivePending) || unref(archiveError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                  key: 0,
                  pending: unref(archivePending),
                  compact: !!unref(displayed),
                  title: _ctx.$t("article.archive.loadFailed"),
                  description: unref(displayed) ? _ctx.$t("article.archive.keptPrevious") : _ctx.$t("article.archive.loadFailedDescription"),
                  onRetry: ($event) => unref(refreshArchive)()
                }, null, 8, [
                  "pending",
                  "compact",
                  "title",
                  "description",
                  "onRetry"
                ])) : createCommentVNode("", true),
                unref(stale) && unref(displayedQuery) ? (openBlock(), createBlock("p", {
                  key: 1,
                  class: "archive-stale-notice",
                  role: "status"
                }, toDisplayString(_ctx.$t("article.archive.staleNotice", {
                  period: unref(postArchivePeriod)(unref(displayedQuery), unref(t)),
                  page: unref(displayedQuery).page
                })), 1)) : createCommentVNode("", true),
                unref(archiveYears).length ? (openBlock(), createBlock(_component_ArticleArchiveTimeline, {
                  key: 2,
                  years: unref(archiveYears)
                }, null, 8, ["years"])) : !unref(archivePending) && !unref(archiveError) ? (openBlock(), createBlock(_component_CommonStateBlock, {
                  key: 3,
                  icon: "lucide:archive",
                  title: _ctx.$t("article.archive.emptyTitle"),
                  description: _ctx.$t("article.archive.emptyDescription")
                }, null, 8, ["title", "description"])) : createCommentVNode("", true),
                unref(displayed) && unref(displayedPageCount) > 1 ? (openBlock(), createBlock("nav", {
                  key: 4,
                  class: "archive-pagination",
                  "aria-label": _ctx.$t("article.archive.paginationLabel")
                }, [
                  createVNode("button", {
                    type: "button",
                    disabled: !unref(ready) || unref(archivePending) || !unref(current) || unref(query).page <= 1,
                    onClick: ($event) => unref(changeQuery)({ page: unref(query).page - 1 })
                  }, toDisplayString(_ctx.$t("article.pagination.previous")), 9, ["disabled", "onClick"]),
                  createVNode("span", { "aria-live": "polite" }, toDisplayString(unref(displayed).page) + " / " + toDisplayString(unref(displayedPageCount)), 1),
                  createVNode("button", {
                    type: "button",
                    disabled: !unref(ready) || unref(archivePending) || !unref(current) || unref(query).page >= unref(pageCount),
                    onClick: ($event) => unref(changeQuery)({ page: unref(query).page + 1 })
                  }, toDisplayString(_ctx.$t("article.pagination.next")), 9, ["disabled", "onClick"])
                ], 8, ["aria-label"])) : createCommentVNode("", true)
              ];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonCustomScrollbar, {
            class: "archive-body",
            "viewport-class": "archive-viewport",
            "show-back-to-top": false,
            primary: ""
          }, {
            default: withCtx(() => [
              unref(archivePending) || unref(archiveError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                key: 0,
                pending: unref(archivePending),
                compact: !!unref(displayed),
                title: _ctx.$t("article.archive.loadFailed"),
                description: unref(displayed) ? _ctx.$t("article.archive.keptPrevious") : _ctx.$t("article.archive.loadFailedDescription"),
                onRetry: ($event) => unref(refreshArchive)()
              }, null, 8, [
                "pending",
                "compact",
                "title",
                "description",
                "onRetry"
              ])) : createCommentVNode("", true),
              unref(stale) && unref(displayedQuery) ? (openBlock(), createBlock("p", {
                key: 1,
                class: "archive-stale-notice",
                role: "status"
              }, toDisplayString(_ctx.$t("article.archive.staleNotice", {
                period: unref(postArchivePeriod)(unref(displayedQuery), unref(t)),
                page: unref(displayedQuery).page
              })), 1)) : createCommentVNode("", true),
              unref(archiveYears).length ? (openBlock(), createBlock(_component_ArticleArchiveTimeline, {
                key: 2,
                years: unref(archiveYears)
              }, null, 8, ["years"])) : !unref(archivePending) && !unref(archiveError) ? (openBlock(), createBlock(_component_CommonStateBlock, {
                key: 3,
                icon: "lucide:archive",
                title: _ctx.$t("article.archive.emptyTitle"),
                description: _ctx.$t("article.archive.emptyDescription")
              }, null, 8, ["title", "description"])) : createCommentVNode("", true),
              unref(displayed) && unref(displayedPageCount) > 1 ? (openBlock(), createBlock("nav", {
                key: 4,
                class: "archive-pagination",
                "aria-label": _ctx.$t("article.archive.paginationLabel")
              }, [
                createVNode("button", {
                  type: "button",
                  disabled: !unref(ready) || unref(archivePending) || !unref(current) || unref(query).page <= 1,
                  onClick: ($event) => unref(changeQuery)({ page: unref(query).page - 1 })
                }, toDisplayString(_ctx.$t("article.pagination.previous")), 9, ["disabled", "onClick"]),
                createVNode("span", { "aria-live": "polite" }, toDisplayString(unref(displayed).page) + " / " + toDisplayString(unref(displayedPageCount)), 1),
                createVNode("button", {
                  type: "button",
                  disabled: !unref(ready) || unref(archivePending) || !unref(current) || unref(query).page >= unref(pageCount),
                  onClick: ($event) => unref(changeQuery)({ page: unref(query).page + 1 })
                }, toDisplayString(_ctx.$t("article.pagination.next")), 9, ["disabled", "onClick"])
              ], 8, ["aria-label"])) : createCommentVNode("", true)
            ]),
            _: 1
          })];
        }),
        overlays: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonThemeSidebarPortal, null, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) _push3(ssrRenderComponent(_component_SidebarRightSidebar, null, {
                default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                  if (_push4) {
                    if (unref(metadata)) _push4(ssrRenderComponent(_component_ArticleArchiveStats, {
                      stats: unref(archiveStats),
                      distribution: unref(categoryDistribution)
                    }, null, _parent4, _scopeId3));
                    else _push4(`<!---->`);
                    if (unref(metadataError) || !unref(metadata)) _push4(ssrRenderComponent(_component_CommonRequestFeedback, {
                      class: "card",
                      compact: "",
                      pending: unref(metadataPending),
                      title: _ctx.$t("article.archive.statsUnavailable"),
                      description: unref(metadata) ? _ctx.$t("article.archive.statsKept") : void 0,
                      onRetry: ($event) => unref(refreshMetadata)()
                    }, null, _parent4, _scopeId3));
                    else _push4(`<!---->`);
                  } else return [unref(metadata) ? (openBlock(), createBlock(_component_ArticleArchiveStats, {
                    key: 0,
                    stats: unref(archiveStats),
                    distribution: unref(categoryDistribution)
                  }, null, 8, ["stats", "distribution"])) : createCommentVNode("", true), unref(metadataError) || !unref(metadata) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                    key: 1,
                    class: "card",
                    compact: "",
                    pending: unref(metadataPending),
                    title: _ctx.$t("article.archive.statsUnavailable"),
                    description: unref(metadata) ? _ctx.$t("article.archive.statsKept") : void 0,
                    onRetry: ($event) => unref(refreshMetadata)()
                  }, null, 8, [
                    "pending",
                    "title",
                    "description",
                    "onRetry"
                  ])) : createCommentVNode("", true)];
                }),
                _: 1
              }, _parent3, _scopeId2));
              else return [createVNode(_component_SidebarRightSidebar, null, {
                default: withCtx(() => [unref(metadata) ? (openBlock(), createBlock(_component_ArticleArchiveStats, {
                  key: 0,
                  stats: unref(archiveStats),
                  distribution: unref(categoryDistribution)
                }, null, 8, ["stats", "distribution"])) : createCommentVNode("", true), unref(metadataError) || !unref(metadata) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                  key: 1,
                  class: "card",
                  compact: "",
                  pending: unref(metadataPending),
                  title: _ctx.$t("article.archive.statsUnavailable"),
                  description: unref(metadata) ? _ctx.$t("article.archive.statsKept") : void 0,
                  onRetry: ($event) => unref(refreshMetadata)()
                }, null, 8, [
                  "pending",
                  "title",
                  "description",
                  "onRetry"
                ])) : createCommentVNode("", true)]),
                _: 1
              })];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonThemeSidebarPortal, null, {
            default: withCtx(() => [createVNode(_component_SidebarRightSidebar, null, {
              default: withCtx(() => [unref(metadata) ? (openBlock(), createBlock(_component_ArticleArchiveStats, {
                key: 0,
                stats: unref(archiveStats),
                distribution: unref(categoryDistribution)
              }, null, 8, ["stats", "distribution"])) : createCommentVNode("", true), unref(metadataError) || !unref(metadata) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                key: 1,
                class: "card",
                compact: "",
                pending: unref(metadataPending),
                title: _ctx.$t("article.archive.statsUnavailable"),
                description: unref(metadata) ? _ctx.$t("article.archive.statsKept") : void 0,
                onRetry: ($event) => unref(refreshMetadata)()
              }, null, 8, [
                "pending",
                "title",
                "description",
                "onRetry"
              ])) : createCommentVNode("", true)]),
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
var _sfc_setup = archive_vue_vue_type_script_setup_true_lang_default.setup;
archive_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/archive.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var archive_default = /* @__PURE__ */ _plugin_vue_export_helper_default(archive_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e37403e7"]]);

export { archive_default as default };
//# sourceMappingURL=archive-D9SNM3ju.mjs.map
