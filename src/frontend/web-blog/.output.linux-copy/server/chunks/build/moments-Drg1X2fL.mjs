import { _ as _plugin_vue_export_helper_default, t as useMomentOverview, b as useCurrentUser, u as useI18n, w as usePageSeo, aO as mockPostTabs, aM as SearchBox_default, N as NuxtLink, x as components_default, q as navigateTo, s as ssrRenderList$1, z as ContentImage_default, A as useSiteTimeZone, B as siteDayKey } from '../virtual/entry.mjs';
import { t as MomentAuthorCard_default } from './MomentAuthorCard-wlthbKyG.mjs';
import { t as MomentCalendarCard_default } from './MomentCalendarCard-COWzp_4f.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { P as PageFrame_default } from './PageFrame-DQ7VBdN0.mjs';
import { T as ThemeSidebarPortal_default, R as RightSidebar_default } from './RightSidebar-B-N1roQF.mjs';
import { u as usePageRequestScope } from './usePageRequestScope-CR0pXGSn.mjs';
import { m as markdownPlainText } from './markdownPlainText-DkJ2qSCo.mjs';
import { P as PostTabs_default } from './PostTabs-B_zfUhyh.mjs';
import { u as useMomentInteractions, a as useMomentSidebarPlacement, I as InteractionDialogs_default, M as MomentTopicCard_default, b as InfoDrawer_default } from './useMomentSidebarPlacement-B_sKNYPu.mjs';
import { u as useMomentFilters } from './useMomentFilters-if1hj3mv.mjs';
import { u as useMomentFeed, m as momentFeedPages, M as MomentList_default } from './useMomentFeed-CVBxTwdG.mjs';
import { defineComponent, computed, withAsyncContext, ref, watch, mergeProps, withCtx, unref, openBlock, createBlock, createCommentVNode, createVNode, isRef, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttrs, ssrRenderClass, ssrRenderAttr } from 'vue/server-renderer';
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
import './markdownLinks-CCfCTadL.mjs';
import './ImageFrame-CjeLd5cK.mjs';
import './useModalFocus-C_X7mrXZ.mjs';
import './ContextDrawer-CaFXIBxE.mjs';
import './useLoginDrawer-D_vXOOgP.mjs';
import '@vueuse/core';
import './markdownTaskLabels-DNz5b6Nx.mjs';
import './useGuestIdentity-6neTds_8.mjs';
import './visitorAvatar-D8UW6Iy5.mjs';
import './useMomentStore-C_TfjYWf.mjs';
import './MarkdownImages-Kj2hnV4c.mjs';
import './useVisitorSubmissionForm-0APDH4Rq.mjs';
import './GuestIdentityModal-CW5hBZuq.mjs';
import './useThemeSidebarVisibility-Dn8dBIuj.mjs';
import './useLazyLightBox-BAbju815.mjs';
import './reactions-CV4E8Prj.mjs';
import 'markdown-it-task-lists';

var MomentLocationCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MomentLocationCard",
  __ssrInlineRender: true,
  props: {
    locations: {},
    activeLocation: {}
  },
  emits: ["select"],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      if (__props.locations.length) {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "card moment-location-card" }, _attrs))} data-v-56a48697><div class="moment-location-card__header" data-v-56a48697><h2 class="moment-location-card__title" data-v-56a48697>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:map-pin",
          size: "16"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("layout.sidebar.locations.title"))}</h2><button type="button" class="moment-location-card__all"${ssrRenderAttr("aria-pressed", !__props.activeLocation)} data-v-56a48697>${ssrInterpolate(_ctx.$t("layout.sidebar.locations.all"))}</button></div><ul class="moment-location-card__list" data-v-56a48697><!--[-->`);
        ssrRenderList$1(__props.locations, (item) => {
          _push(`<li data-v-56a48697><button type="button" class="moment-location-card__item"${ssrRenderAttr("aria-pressed", __props.activeLocation === item.name)} data-v-56a48697><span class="moment-location-card__name" data-v-56a48697>${ssrInterpolate(item.name)}</span><span class="moment-location-card__count" data-v-56a48697>${ssrInterpolate(_ctx.$t("layout.sidebar.locations.count", { count: item.count }))}</span></button></li>`);
        });
        _push(`<!--]--></ul></section>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$4 = MomentLocationCard_vue_vue_type_script_setup_true_lang_default.setup;
MomentLocationCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sidebar/MomentLocationCard.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var MomentLocationCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MomentLocationCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-56a48697"]]), { __name: "SidebarMomentLocationCard" });
var MomentPhotoWallCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MomentPhotoWallCard",
  __ssrInlineRender: true,
  props: { images: {} },
  emits: ["select-moment"],
  setup(__props, { emit: __emit }) {
    const imageFailures = ref({});
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonContentImage = ContentImage_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "card moment-photo-wall" }, _attrs))} data-v-8cd48f2c><div class="moment-photo-wall__header" data-v-8cd48f2c><h2 class="moment-photo-wall__title" data-v-8cd48f2c>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:image",
        size: "16"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("layout.sidebar.photoWall.title"))}</h2><span class="moment-photo-wall__count" data-v-8cd48f2c>${ssrInterpolate(__props.images.length)}</span></div><div class="moment-photo-wall__grid" data-v-8cd48f2c><!--[-->`);
      ssrRenderList$1(__props.images.slice(0, 9), (img, index) => {
        _push(`<div class="${ssrRenderClass([{ "is-featured": index === 0 }, "moment-photo-wall__item"])}" data-v-8cd48f2c>`);
        _push(ssrRenderComponent(_component_CommonContentImage, {
          src: img.src,
          alt: _ctx.$t("layout.sidebar.photoWall.photo", { index: index + 1 }),
          class: "moment-photo-wall__img",
          format: "webp",
          loading: "lazy",
          width: "200",
          height: "200",
          sizes: index === 0 ? "180px" : "90px",
          onState: ($event) => unref(imageFailures)[img.src + index] = $event === "error"
        }, null, _parent));
        _push(`<button type="button" class="${ssrRenderClass([{ "is-failed": unref(imageFailures)[img.src + index] }, "moment-photo-wall__open"])}"${ssrRenderAttr("aria-label", _ctx.$t("layout.sidebar.photoWall.open", { index: index + 1 }))} data-v-8cd48f2c>`);
        if (!unref(imageFailures)[img.src + index]) {
          _push(`<span class="moment-photo-wall__overlay" aria-hidden="true" data-v-8cd48f2c>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:eye",
            size: "14"
          }, null, _parent));
          _push(`</span>`);
        } else _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:eye",
          size: "12",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`</button></div>`);
      });
      _push(`<!--]--></div></section>`);
    };
  }
});
var _sfc_setup$3 = MomentPhotoWallCard_vue_vue_type_script_setup_true_lang_default.setup;
MomentPhotoWallCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sidebar/MomentPhotoWallCard.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var MomentPhotoWallCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MomentPhotoWallCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-8cd48f2c"]]), { __name: "SidebarMomentPhotoWallCard" });
var MomentTimeCapsuleCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MomentTimeCapsuleCard",
  __ssrInlineRender: true,
  props: { moments: {} },
  setup(__props) {
    const props = __props;
    const timeZone = useSiteTimeZone();
    const throwback = computed(() => {
      const today = siteDayKey(Date.now(), timeZone.value);
      const lastYear = `${Number(today.slice(0, 4)) - 1}${today.slice(4)}`;
      return props.moments.filter((m) => siteDayKey(m.date, timeZone.value) === lastYear).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0] ?? null;
    });
    const randomSeed = ref(0);
    const randomMoment = computed(() => {
      if (props.moments.length === 0) return null;
      const idx = randomSeed.value % props.moments.length;
      return props.moments[idx] ?? null;
    });
    const hasContent = computed(() => !!throwback.value || !!randomMoment.value);
    function truncate(s, n) {
      const t = markdownPlainText(s);
      return t.length > n ? `${t.slice(0, n)}\u2026` : t;
    }
    function formatDate(iso) {
      return siteDayKey(iso, timeZone.value);
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_NuxtLink = NuxtLink;
      if (unref(hasContent)) {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "card moment-capsule-card" }, _attrs))} data-v-afe246da><div class="moment-capsule-card__header" data-v-afe246da><h2 class="moment-capsule-card__title" data-v-afe246da>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:hourglass",
          size: "16"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("layout.sidebar.capsule.title"))}</h2></div>`);
        if (unref(throwback)) {
          _push(`<div class="moment-capsule-card__block" data-v-afe246da><div class="moment-capsule-card__label" data-v-afe246da>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:calendar-clock",
            size: "12"
          }, null, _parent));
          _push(`<span data-v-afe246da>${ssrInterpolate(_ctx.$t("layout.sidebar.capsule.onThisDay"))}</span></div>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/moments/${unref(throwback).id}`,
            class: "moment-capsule-card__item"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(`<p class="moment-capsule-card__excerpt" data-v-afe246da${_scopeId}>${ssrInterpolate(truncate(unref(throwback).content, 60))}</p><span class="moment-capsule-card__meta" data-v-afe246da${_scopeId}>${ssrInterpolate(formatDate(unref(throwback).date))}</span>`);
              else return [createVNode("p", { class: "moment-capsule-card__excerpt" }, toDisplayString(truncate(unref(throwback).content, 60)), 1), createVNode("span", { class: "moment-capsule-card__meta" }, toDisplayString(formatDate(unref(throwback).date)), 1)];
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        } else _push(`<!---->`);
        if (unref(randomMoment)) {
          _push(`<div class="moment-capsule-card__block" data-v-afe246da><div class="moment-capsule-card__label" data-v-afe246da>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:shuffle",
            size: "12"
          }, null, _parent));
          _push(`<span data-v-afe246da>${ssrInterpolate(_ctx.$t("layout.sidebar.capsule.random"))}</span><button type="button" class="moment-capsule-card__refresh"${ssrRenderAttr("aria-label", _ctx.$t("layout.sidebar.capsule.reroll"))} data-v-afe246da>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:refresh-cw",
            size: "11"
          }, null, _parent));
          _push(`</button></div>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/moments/${unref(randomMoment).id}`,
            class: "moment-capsule-card__item"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(`<p class="moment-capsule-card__excerpt" data-v-afe246da${_scopeId}>${ssrInterpolate(truncate(unref(randomMoment).content, 60))}</p><span class="moment-capsule-card__meta" data-v-afe246da${_scopeId}>${ssrInterpolate(formatDate(unref(randomMoment).date))}</span>`);
              else return [createVNode("p", { class: "moment-capsule-card__excerpt" }, toDisplayString(truncate(unref(randomMoment).content, 60)), 1), createVNode("span", { class: "moment-capsule-card__meta" }, toDisplayString(formatDate(unref(randomMoment).date)), 1)];
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        } else _push(`<!---->`);
        _push(`</section>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$2 = MomentTimeCapsuleCard_vue_vue_type_script_setup_true_lang_default.setup;
MomentTimeCapsuleCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sidebar/MomentTimeCapsuleCard.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var MomentTimeCapsuleCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MomentTimeCapsuleCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-afe246da"]]), { __name: "SidebarMomentTimeCapsuleCard" });
var MomentFilterSummary_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MomentFilterSummary",
  __ssrInlineRender: true,
  props: {
    visible: { type: Boolean },
    filterSummary: {}
  },
  emits: ["clear"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      if (__props.visible) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "moments-filter-summary" }, _attrs))} data-v-3d249232><span role="status" class="moments-filter-summary__label" data-v-3d249232>${ssrInterpolate(_ctx.$t("flash-moment.moments.filterCurrent", { summary: __props.filterSummary }))}</span><button type="button" class="filter-clear filter-clear--chip" data-v-3d249232>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:x",
          size: "12",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`${ssrInterpolate(_ctx.$t("flash-moment.moments.clearFilters"))}</button></div>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$1 = MomentFilterSummary_vue_vue_type_script_setup_true_lang_default.setup;
MomentFilterSummary_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/moment/MomentFilterSummary.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var MomentFilterSummary_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MomentFilterSummary_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-3d249232"]]), { __name: "MomentFilterSummary" });
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const pageScope = usePageRequestScope();
    const { searchKeyword, selectedTopic, selectedDate, selectedLocation, page, setPage, filterQuery, clearFilters } = useMomentFilters();
    const hasFilters = computed(() => !!(searchKeyword.value || selectedTopic.value || selectedDate.value || selectedLocation.value));
    const interactions = useMomentInteractions();
    const overviewRequest = useMomentOverview();
    const feedRequest = useMomentFeed({
      page,
      q: searchKeyword,
      topic: selectedTopic,
      date: selectedDate,
      location: selectedLocation
    });
    const [overview, feed] = ([__temp, __restore] = withAsyncContext(() => Promise.all([overviewRequest, feedRequest])), __temp = await __temp, __restore(), __temp);
    pageScope.assertActive();
    const { metadata, authorStats, ownerCard, ownerProfile, momentTopics, momentDates, momentDateCounts, photoWallImages, momentLocations, moments: recollections, error: overviewError, pending: overviewPending, refresh: refreshOverview } = overview;
    const { moments, total, pending: feedPending, error: feedError, refresh: refreshFeed } = feed;
    const { rightInfo, drawerInfo, drawerOpen } = useMomentSidebarPlacement();
    const { isLoggedIn: isOwner } = useCurrentUser();
    const tabs = mockPostTabs;
    const { t } = useI18n();
    const hasMore = computed(() => moments.value.length < total.value);
    const advancing = ref(false);
    watch(moments, interactions.seed, { immediate: true });
    watch([
      total,
      feedPending,
      feedError
    ], () => {
      if (!feedPending.value && !feedError.value && page.value > momentFeedPages(total.value)) setPage(momentFeedPages(total.value), true);
    });
    async function loadMore() {
      if (advancing.value || feedPending.value || feedError.value || !hasMore.value) return;
      advancing.value = true;
      try {
        await setPage(page.value + 1);
      } finally {
        advancing.value = false;
      }
    }
    async function retryFeed() {
      await Promise.all([refreshFeed(), ...overviewError.value ? [refreshOverview()] : []]);
    }
    const filterSummary = computed(() => [
      searchKeyword.value ? t("flash-moment.moments.filterKeyword", { keyword: searchKeyword.value }) : "",
      selectedTopic.value ? "#" + selectedTopic.value : "",
      selectedDate.value,
      selectedLocation.value ? t("flash-moment.moments.filterLocation", { location: selectedLocation.value }) : ""
    ].filter(Boolean).join(" \xB7 "));
    function onTopicSelect(value) {
      selectedTopic.value = value;
    }
    function onDateSelect(value) {
      selectedDate.value = value;
    }
    function onPhotoSelect(id) {
      navigateTo({
        path: "/moments/" + encodeURIComponent(id),
        query: filterQuery.value
      });
    }
    usePageSeo({
      title: () => t("flash-moment.moments.seoTitle"),
      description: () => t("flash-moment.moments.seoDescription"),
      shareTitle: () => t("flash-moment.moments.shareTitle", { name: ownerCard.value.name }),
      type: "website"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonPageFrame = PageFrame_default;
      const _component_BlogPostTabs = PostTabs_default;
      const _component_CommonSearchBox = SearchBox_default;
      const _component_MomentInfoDrawer = InfoDrawer_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_SidebarMomentTopicCard = MomentTopicCard_default;
      const _component_SidebarMomentLocationCard = MomentLocationCard_default;
      const _component_SidebarMomentPhotoWallCard = MomentPhotoWallCard_default;
      const _component_SidebarMomentTimeCapsuleCard = MomentTimeCapsuleCard_default;
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      const _component_MomentFilterSummary = MomentFilterSummary_default;
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_MomentList = MomentList_default;
      const _component_MomentInteractionDialogs = InteractionDialogs_default;
      const _component_CommonThemeSidebarPortal = ThemeSidebarPortal_default;
      const _component_SidebarRightSidebar = RightSidebar_default;
      const _component_SidebarMomentAuthorCard = MomentAuthorCard_default;
      const _component_SidebarMomentCalendarCard = MomentCalendarCard_default;
      _push(ssrRenderComponent(_component_CommonPageFrame, mergeProps({
        class: "main-inner moments-page",
        "header-key": "feed"
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="main-content__header" data-v-d2d73238${_scopeId}><h1 class="sr-only" data-v-d2d73238${_scopeId}>${ssrInterpolate(_ctx.$t("flash-moment.moments.title"))}</h1>`);
            _push2(ssrRenderComponent(_component_BlogPostTabs, {
              tabs: unref(tabs),
              "model-value": "moments"
            }, null, _parent2, _scopeId));
            _push2(`<div class="page-actions" data-v-d2d73238${_scopeId}>`);
            _push2(ssrRenderComponent(_component_CommonSearchBox, {
              modelValue: unref(searchKeyword),
              "onUpdate:modelValue": ($event) => isRef(searchKeyword) ? searchKeyword.value = $event : null,
              placeholder: _ctx.$t("flash-moment.moments.searchPlaceholder"),
              class: "moments-header__search"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_MomentInfoDrawer, {
              open: unref(drawerOpen),
              "onUpdate:open": ($event) => isRef(drawerOpen) ? drawerOpen.value = $event : null,
              "show-info": unref(drawerInfo),
              stats: unref(authorStats),
              profile: unref(ownerCard),
              dates: unref(momentDates),
              "date-counts": unref(momentDateCounts),
              available: !!unref(metadata),
              "selected-date": unref(selectedDate),
              onSelectDate: onDateSelect
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  if (unref(overviewError)) _push3(ssrRenderComponent(_component_CommonRequestFeedback, {
                    compact: "",
                    title: _ctx.$t("flash-moment.moments.statsUnavailable"),
                    description: unref(metadata) ? _ctx.$t("flash-moment.moments.statsStale") : void 0,
                    pending: unref(overviewPending),
                    onRetry: ($event) => unref(refreshOverview)()
                  }, null, _parent3, _scopeId2));
                  else _push3(`<!---->`);
                  _push3(ssrRenderComponent(_component_SidebarMomentTopicCard, {
                    topics: unref(momentTopics),
                    "active-topic": unref(selectedTopic),
                    onSelect: onTopicSelect
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_SidebarMomentLocationCard, {
                    locations: unref(momentLocations),
                    "active-location": unref(selectedLocation),
                    onSelect: ($event) => selectedLocation.value = $event
                  }, null, _parent3, _scopeId2));
                  if (unref(hasFilters)) _push3(`<button type="button" class="filter-clear" data-v-d2d73238${_scopeId2}>${ssrInterpolate(_ctx.$t("flash-moment.moments.clearFilters"))}</button>`);
                  else _push3(`<!---->`);
                  _push3(ssrRenderComponent(_component_SidebarMomentPhotoWallCard, {
                    images: unref(photoWallImages),
                    onSelectMoment: onPhotoSelect
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_SidebarMomentTimeCapsuleCard, { moments: unref(recollections) }, null, _parent3, _scopeId2));
                } else return [
                  unref(overviewError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                    key: 0,
                    compact: "",
                    title: _ctx.$t("flash-moment.moments.statsUnavailable"),
                    description: unref(metadata) ? _ctx.$t("flash-moment.moments.statsStale") : void 0,
                    pending: unref(overviewPending),
                    onRetry: ($event) => unref(refreshOverview)()
                  }, null, 8, [
                    "title",
                    "description",
                    "pending",
                    "onRetry"
                  ])) : createCommentVNode("", true),
                  createVNode(_component_SidebarMomentTopicCard, {
                    topics: unref(momentTopics),
                    "active-topic": unref(selectedTopic),
                    onSelect: onTopicSelect
                  }, null, 8, ["topics", "active-topic"]),
                  createVNode(_component_SidebarMomentLocationCard, {
                    locations: unref(momentLocations),
                    "active-location": unref(selectedLocation),
                    onSelect: ($event) => selectedLocation.value = $event
                  }, null, 8, [
                    "locations",
                    "active-location",
                    "onSelect"
                  ]),
                  unref(hasFilters) ? (openBlock(), createBlock("button", {
                    key: 1,
                    type: "button",
                    class: "filter-clear",
                    onClick: unref(clearFilters)
                  }, toDisplayString(_ctx.$t("flash-moment.moments.clearFilters")), 9, ["onClick"])) : createCommentVNode("", true),
                  createVNode(_component_SidebarMomentPhotoWallCard, {
                    images: unref(photoWallImages),
                    onSelectMoment: onPhotoSelect
                  }, null, 8, ["images"]),
                  createVNode(_component_SidebarMomentTimeCapsuleCard, { moments: unref(recollections) }, null, 8, ["moments"])
                ];
              }),
              _: 1
            }, _parent2, _scopeId));
            if (unref(isOwner)) _push2(ssrRenderComponent(_component_NuxtLink, {
              to: "/admin/moments/new",
              class: "moments-header__publish",
              "aria-label": _ctx.$t("flash-moment.moments.publishAria")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:plus",
                    size: "14"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span data-v-d2d73238${_scopeId2}>${ssrInterpolate(_ctx.$t("flash-moment.moments.publish"))}</span>`);
                } else return [createVNode(_component_Icon, {
                  name: "lucide:plus",
                  size: "14"
                }), createVNode("span", null, toDisplayString(_ctx.$t("flash-moment.moments.publish")), 1)];
              }),
              _: 1
            }, _parent2, _scopeId));
            else _push2(`<!---->`);
            _push2(`</div></div>`);
          } else return [createVNode("div", { class: "main-content__header" }, [
            createVNode("h1", { class: "sr-only" }, toDisplayString(_ctx.$t("flash-moment.moments.title")), 1),
            createVNode(_component_BlogPostTabs, {
              tabs: unref(tabs),
              "model-value": "moments"
            }, null, 8, ["tabs"]),
            createVNode("div", { class: "page-actions" }, [
              createVNode(_component_CommonSearchBox, {
                modelValue: unref(searchKeyword),
                "onUpdate:modelValue": ($event) => isRef(searchKeyword) ? searchKeyword.value = $event : null,
                placeholder: _ctx.$t("flash-moment.moments.searchPlaceholder"),
                class: "moments-header__search"
              }, null, 8, [
                "modelValue",
                "onUpdate:modelValue",
                "placeholder"
              ]),
              createVNode(_component_MomentInfoDrawer, {
                open: unref(drawerOpen),
                "onUpdate:open": ($event) => isRef(drawerOpen) ? drawerOpen.value = $event : null,
                "show-info": unref(drawerInfo),
                stats: unref(authorStats),
                profile: unref(ownerCard),
                dates: unref(momentDates),
                "date-counts": unref(momentDateCounts),
                available: !!unref(metadata),
                "selected-date": unref(selectedDate),
                onSelectDate: onDateSelect
              }, {
                default: withCtx(() => [
                  unref(overviewError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                    key: 0,
                    compact: "",
                    title: _ctx.$t("flash-moment.moments.statsUnavailable"),
                    description: unref(metadata) ? _ctx.$t("flash-moment.moments.statsStale") : void 0,
                    pending: unref(overviewPending),
                    onRetry: ($event) => unref(refreshOverview)()
                  }, null, 8, [
                    "title",
                    "description",
                    "pending",
                    "onRetry"
                  ])) : createCommentVNode("", true),
                  createVNode(_component_SidebarMomentTopicCard, {
                    topics: unref(momentTopics),
                    "active-topic": unref(selectedTopic),
                    onSelect: onTopicSelect
                  }, null, 8, ["topics", "active-topic"]),
                  createVNode(_component_SidebarMomentLocationCard, {
                    locations: unref(momentLocations),
                    "active-location": unref(selectedLocation),
                    onSelect: ($event) => selectedLocation.value = $event
                  }, null, 8, [
                    "locations",
                    "active-location",
                    "onSelect"
                  ]),
                  unref(hasFilters) ? (openBlock(), createBlock("button", {
                    key: 1,
                    type: "button",
                    class: "filter-clear",
                    onClick: unref(clearFilters)
                  }, toDisplayString(_ctx.$t("flash-moment.moments.clearFilters")), 9, ["onClick"])) : createCommentVNode("", true),
                  createVNode(_component_SidebarMomentPhotoWallCard, {
                    images: unref(photoWallImages),
                    onSelectMoment: onPhotoSelect
                  }, null, 8, ["images"]),
                  createVNode(_component_SidebarMomentTimeCapsuleCard, { moments: unref(recollections) }, null, 8, ["moments"])
                ]),
                _: 1
              }, 8, [
                "open",
                "onUpdate:open",
                "show-info",
                "stats",
                "profile",
                "dates",
                "date-counts",
                "available",
                "selected-date"
              ]),
              unref(isOwner) ? (openBlock(), createBlock(_component_NuxtLink, {
                key: 0,
                to: "/admin/moments/new",
                class: "moments-header__publish",
                "aria-label": _ctx.$t("flash-moment.moments.publishAria")
              }, {
                default: withCtx(() => [createVNode(_component_Icon, {
                  name: "lucide:plus",
                  size: "14"
                }), createVNode("span", null, toDisplayString(_ctx.$t("flash-moment.moments.publish")), 1)]),
                _: 1
              }, 8, ["aria-label"])) : createCommentVNode("", true)
            ])
          ])];
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_MomentFilterSummary, {
              visible: unref(hasFilters),
              "filter-summary": unref(filterSummary),
              onClear: unref(clearFilters)
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_CommonCustomScrollbar, {
              class: "moments-body",
              "viewport-class": "moments-viewport",
              primary: ""
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="moments-content" data-v-d2d73238${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_MomentList, {
                    moments: unref(moments),
                    "owner-profile": unref(ownerProfile),
                    states: unref(interactions).states,
                    pending: unref(feedPending),
                    "error-message": unref(feedError)?.message,
                    "has-more": unref(hasMore),
                    filtered: unref(hasFilters),
                    "detail-query": unref(filterQuery),
                    onRetry: retryFeed,
                    onMore: loadMore,
                    onLike: unref(interactions).like,
                    onReact: unref(interactions).react,
                    onDraft: unref(interactions).draft,
                    onComment: unref(interactions).submit,
                    onComments: unref(interactions).comments
                  }, null, _parent3, _scopeId2));
                  _push3(`</div>`);
                } else return [createVNode("div", { class: "moments-content" }, [createVNode(_component_MomentList, {
                  moments: unref(moments),
                  "owner-profile": unref(ownerProfile),
                  states: unref(interactions).states,
                  pending: unref(feedPending),
                  "error-message": unref(feedError)?.message,
                  "has-more": unref(hasMore),
                  filtered: unref(hasFilters),
                  "detail-query": unref(filterQuery),
                  onRetry: retryFeed,
                  onMore: loadMore,
                  onLike: unref(interactions).like,
                  onReact: unref(interactions).react,
                  onDraft: unref(interactions).draft,
                  onComment: unref(interactions).submit,
                  onComments: unref(interactions).comments
                }, null, 8, [
                  "moments",
                  "owner-profile",
                  "states",
                  "pending",
                  "error-message",
                  "has-more",
                  "filtered",
                  "detail-query",
                  "onLike",
                  "onReact",
                  "onDraft",
                  "onComment",
                  "onComments"
                ])])];
              }),
              _: 1
            }, _parent2, _scopeId));
          } else return [createVNode(_component_MomentFilterSummary, {
            visible: unref(hasFilters),
            "filter-summary": unref(filterSummary),
            onClear: unref(clearFilters)
          }, null, 8, [
            "visible",
            "filter-summary",
            "onClear"
          ]), createVNode(_component_CommonCustomScrollbar, {
            class: "moments-body",
            "viewport-class": "moments-viewport",
            primary: ""
          }, {
            default: withCtx(() => [createVNode("div", { class: "moments-content" }, [createVNode(_component_MomentList, {
              moments: unref(moments),
              "owner-profile": unref(ownerProfile),
              states: unref(interactions).states,
              pending: unref(feedPending),
              "error-message": unref(feedError)?.message,
              "has-more": unref(hasMore),
              filtered: unref(hasFilters),
              "detail-query": unref(filterQuery),
              onRetry: retryFeed,
              onMore: loadMore,
              onLike: unref(interactions).like,
              onReact: unref(interactions).react,
              onDraft: unref(interactions).draft,
              onComment: unref(interactions).submit,
              onComments: unref(interactions).comments
            }, null, 8, [
              "moments",
              "owner-profile",
              "states",
              "pending",
              "error-message",
              "has-more",
              "filtered",
              "detail-query",
              "onLike",
              "onReact",
              "onDraft",
              "onComment",
              "onComments"
            ])])]),
            _: 1
          })];
        }),
        overlays: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_MomentInteractionDialogs, {
              visible: unref(interactions).identityVisible.value,
              onConfirm: unref(interactions).confirmIdentity,
              onCancel: unref(interactions).cancelIdentity,
              onLogin: unref(interactions).switchToLogin
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_CommonThemeSidebarPortal, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) _push3(ssrRenderComponent(_component_SidebarRightSidebar, null, {
                  default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                    if (_push4) {
                      if (unref(overviewError)) _push4(ssrRenderComponent(_component_CommonRequestFeedback, {
                        class: "card",
                        compact: "",
                        title: _ctx.$t("flash-moment.moments.statsUnavailable"),
                        description: unref(metadata) ? _ctx.$t("flash-moment.moments.statsStale") : void 0,
                        pending: unref(overviewPending),
                        onRetry: ($event) => unref(refreshOverview)()
                      }, null, _parent4, _scopeId3));
                      else _push4(`<!---->`);
                      if (unref(rightInfo)) _push4(ssrRenderComponent(_component_SidebarMomentAuthorCard, {
                        stats: unref(authorStats),
                        profile: unref(ownerCard)
                      }, null, _parent4, _scopeId3));
                      else _push4(`<!---->`);
                      _push4(ssrRenderComponent(_component_SidebarMomentPhotoWallCard, {
                        images: unref(photoWallImages),
                        onSelectMoment: onPhotoSelect
                      }, null, _parent4, _scopeId3));
                      if (unref(rightInfo)) _push4(ssrRenderComponent(_component_SidebarMomentCalendarCard, {
                        "moment-dates": unref(momentDates),
                        "date-counts": unref(momentDateCounts),
                        available: !!unref(metadata),
                        "selected-date": unref(selectedDate),
                        onSelectDate: onDateSelect
                      }, null, _parent4, _scopeId3));
                      else _push4(`<!---->`);
                      _push4(ssrRenderComponent(_component_SidebarMomentTopicCard, {
                        topics: unref(momentTopics),
                        "active-topic": unref(selectedTopic),
                        onSelect: onTopicSelect
                      }, null, _parent4, _scopeId3));
                      _push4(ssrRenderComponent(_component_SidebarMomentLocationCard, {
                        locations: unref(momentLocations),
                        "active-location": unref(selectedLocation),
                        onSelect: ($event) => selectedLocation.value = $event
                      }, null, _parent4, _scopeId3));
                      _push4(ssrRenderComponent(_component_SidebarMomentTimeCapsuleCard, { moments: unref(recollections) }, null, _parent4, _scopeId3));
                    } else return [
                      unref(overviewError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                        key: 0,
                        class: "card",
                        compact: "",
                        title: _ctx.$t("flash-moment.moments.statsUnavailable"),
                        description: unref(metadata) ? _ctx.$t("flash-moment.moments.statsStale") : void 0,
                        pending: unref(overviewPending),
                        onRetry: ($event) => unref(refreshOverview)()
                      }, null, 8, [
                        "title",
                        "description",
                        "pending",
                        "onRetry"
                      ])) : createCommentVNode("", true),
                      unref(rightInfo) ? (openBlock(), createBlock(_component_SidebarMomentAuthorCard, {
                        key: 1,
                        stats: unref(authorStats),
                        profile: unref(ownerCard)
                      }, null, 8, ["stats", "profile"])) : createCommentVNode("", true),
                      createVNode(_component_SidebarMomentPhotoWallCard, {
                        images: unref(photoWallImages),
                        onSelectMoment: onPhotoSelect
                      }, null, 8, ["images"]),
                      unref(rightInfo) ? (openBlock(), createBlock(_component_SidebarMomentCalendarCard, {
                        key: 2,
                        "moment-dates": unref(momentDates),
                        "date-counts": unref(momentDateCounts),
                        available: !!unref(metadata),
                        "selected-date": unref(selectedDate),
                        onSelectDate: onDateSelect
                      }, null, 8, [
                        "moment-dates",
                        "date-counts",
                        "available",
                        "selected-date"
                      ])) : createCommentVNode("", true),
                      createVNode(_component_SidebarMomentTopicCard, {
                        topics: unref(momentTopics),
                        "active-topic": unref(selectedTopic),
                        onSelect: onTopicSelect
                      }, null, 8, ["topics", "active-topic"]),
                      createVNode(_component_SidebarMomentLocationCard, {
                        locations: unref(momentLocations),
                        "active-location": unref(selectedLocation),
                        onSelect: ($event) => selectedLocation.value = $event
                      }, null, 8, [
                        "locations",
                        "active-location",
                        "onSelect"
                      ]),
                      createVNode(_component_SidebarMomentTimeCapsuleCard, { moments: unref(recollections) }, null, 8, ["moments"])
                    ];
                  }),
                  _: 1
                }, _parent3, _scopeId2));
                else return [createVNode(_component_SidebarRightSidebar, null, {
                  default: withCtx(() => [
                    unref(overviewError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                      key: 0,
                      class: "card",
                      compact: "",
                      title: _ctx.$t("flash-moment.moments.statsUnavailable"),
                      description: unref(metadata) ? _ctx.$t("flash-moment.moments.statsStale") : void 0,
                      pending: unref(overviewPending),
                      onRetry: ($event) => unref(refreshOverview)()
                    }, null, 8, [
                      "title",
                      "description",
                      "pending",
                      "onRetry"
                    ])) : createCommentVNode("", true),
                    unref(rightInfo) ? (openBlock(), createBlock(_component_SidebarMomentAuthorCard, {
                      key: 1,
                      stats: unref(authorStats),
                      profile: unref(ownerCard)
                    }, null, 8, ["stats", "profile"])) : createCommentVNode("", true),
                    createVNode(_component_SidebarMomentPhotoWallCard, {
                      images: unref(photoWallImages),
                      onSelectMoment: onPhotoSelect
                    }, null, 8, ["images"]),
                    unref(rightInfo) ? (openBlock(), createBlock(_component_SidebarMomentCalendarCard, {
                      key: 2,
                      "moment-dates": unref(momentDates),
                      "date-counts": unref(momentDateCounts),
                      available: !!unref(metadata),
                      "selected-date": unref(selectedDate),
                      onSelectDate: onDateSelect
                    }, null, 8, [
                      "moment-dates",
                      "date-counts",
                      "available",
                      "selected-date"
                    ])) : createCommentVNode("", true),
                    createVNode(_component_SidebarMomentTopicCard, {
                      topics: unref(momentTopics),
                      "active-topic": unref(selectedTopic),
                      onSelect: onTopicSelect
                    }, null, 8, ["topics", "active-topic"]),
                    createVNode(_component_SidebarMomentLocationCard, {
                      locations: unref(momentLocations),
                      "active-location": unref(selectedLocation),
                      onSelect: ($event) => selectedLocation.value = $event
                    }, null, 8, [
                      "locations",
                      "active-location",
                      "onSelect"
                    ]),
                    createVNode(_component_SidebarMomentTimeCapsuleCard, { moments: unref(recollections) }, null, 8, ["moments"])
                  ]),
                  _: 1
                })];
              }),
              _: 1
            }, _parent2, _scopeId));
          } else return [createVNode(_component_MomentInteractionDialogs, {
            visible: unref(interactions).identityVisible.value,
            onConfirm: unref(interactions).confirmIdentity,
            onCancel: unref(interactions).cancelIdentity,
            onLogin: unref(interactions).switchToLogin
          }, null, 8, [
            "visible",
            "onConfirm",
            "onCancel",
            "onLogin"
          ]), createVNode(_component_CommonThemeSidebarPortal, null, {
            default: withCtx(() => [createVNode(_component_SidebarRightSidebar, null, {
              default: withCtx(() => [
                unref(overviewError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                  key: 0,
                  class: "card",
                  compact: "",
                  title: _ctx.$t("flash-moment.moments.statsUnavailable"),
                  description: unref(metadata) ? _ctx.$t("flash-moment.moments.statsStale") : void 0,
                  pending: unref(overviewPending),
                  onRetry: ($event) => unref(refreshOverview)()
                }, null, 8, [
                  "title",
                  "description",
                  "pending",
                  "onRetry"
                ])) : createCommentVNode("", true),
                unref(rightInfo) ? (openBlock(), createBlock(_component_SidebarMomentAuthorCard, {
                  key: 1,
                  stats: unref(authorStats),
                  profile: unref(ownerCard)
                }, null, 8, ["stats", "profile"])) : createCommentVNode("", true),
                createVNode(_component_SidebarMomentPhotoWallCard, {
                  images: unref(photoWallImages),
                  onSelectMoment: onPhotoSelect
                }, null, 8, ["images"]),
                unref(rightInfo) ? (openBlock(), createBlock(_component_SidebarMomentCalendarCard, {
                  key: 2,
                  "moment-dates": unref(momentDates),
                  "date-counts": unref(momentDateCounts),
                  available: !!unref(metadata),
                  "selected-date": unref(selectedDate),
                  onSelectDate: onDateSelect
                }, null, 8, [
                  "moment-dates",
                  "date-counts",
                  "available",
                  "selected-date"
                ])) : createCommentVNode("", true),
                createVNode(_component_SidebarMomentTopicCard, {
                  topics: unref(momentTopics),
                  "active-topic": unref(selectedTopic),
                  onSelect: onTopicSelect
                }, null, 8, ["topics", "active-topic"]),
                createVNode(_component_SidebarMomentLocationCard, {
                  locations: unref(momentLocations),
                  "active-location": unref(selectedLocation),
                  onSelect: ($event) => selectedLocation.value = $event
                }, null, 8, [
                  "locations",
                  "active-location",
                  "onSelect"
                ]),
                createVNode(_component_SidebarMomentTimeCapsuleCard, { moments: unref(recollections) }, null, 8, ["moments"])
              ]),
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/moments/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var moments_default = /* @__PURE__ */ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-d2d73238"]]);

export { moments_default as default };
//# sourceMappingURL=moments-Drg1X2fL.mjs.map
