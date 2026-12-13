import { _ as _plugin_vue_export_helper_default, k as useRoute, t as useMomentOverview, S as StateBlock_default, N as NuxtLink, x as components_default, l as useMomentRepository, e as currentTranslate, a7 as useAsyncData, ag as createError, u as useI18n, K as useSiteUrl, am as useShareCard, an as absoluteUrl, w as usePageSeo, a as useSeoMeta, ao as useJsonLd } from '../virtual/entry.mjs';
import { t as MomentAuthorCard_default } from './MomentAuthorCard-wlthbKyG.mjs';
import { t as MomentCalendarCard_default } from './MomentCalendarCard-COWzp_4f.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { u as useMomentStore } from './useMomentStore-C_TfjYWf.mjs';
import { P as PageFrame_default } from './PageFrame-DQ7VBdN0.mjs';
import { T as ThemeSidebarPortal_default, R as RightSidebar_default } from './RightSidebar-B-N1roQF.mjs';
import { u as usePageRequestScope } from './usePageRequestScope-CR0pXGSn.mjs';
import { u as useMomentInteractions, a as useMomentSidebarPlacement, I as InteractionDialogs_default, M as MomentTopicCard_default, c as MomentCard_default, b as InfoDrawer_default } from './useMomentSidebarPlacement-B_sKNYPu.mjs';
import { u as useMomentFilters } from './useMomentFilters-if1hj3mv.mjs';
import { defineComponent, computed, withAsyncContext, watch, mergeProps, withCtx, unref, openBlock, createBlock, createCommentVNode, createVNode, createTextVNode, toDisplayString, Fragment, isRef, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttrs } from 'vue/server-renderer';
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
import './MarkdownImages-Kj2hnV4c.mjs';
import './useVisitorSubmissionForm-0APDH4Rq.mjs';
import './GuestIdentityModal-CW5hBZuq.mjs';
import './useThemeSidebarVisibility-Dn8dBIuj.mjs';
import './useLazyLightBox-BAbju815.mjs';
import './reactions-CV4E8Prj.mjs';
import 'markdown-it-task-lists';

var MomentDetailNav_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MomentDetailNav",
  __ssrInlineRender: true,
  props: {
    prevMoment: {},
    nextMoment: {},
    filterQuery: {}
  },
  setup(__props) {
    function truncate(value, max) {
      return value.length > max ? value.slice(0, max) + "\u2026" : value;
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      _push(`<nav${ssrRenderAttrs(mergeProps({
        class: "moment-detail-nav",
        "aria-label": _ctx.$t("flash-moment.momentDetail.nav")
      }, _attrs))} data-v-4a6b3fb4>`);
      if (__props.prevMoment) _push(ssrRenderComponent(_component_NuxtLink, {
        to: {
          path: `/moments/${__props.prevMoment.id}`,
          query: __props.filterQuery
        },
        class: "moment-detail-nav__item moment-detail-nav__item--prev"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:chevron-left",
              size: "18",
              class: "moment-detail-nav__arrow"
            }, null, _parent2, _scopeId));
            _push2(`<div class="moment-detail-nav__text" data-v-4a6b3fb4${_scopeId}><span class="moment-detail-nav__label" data-v-4a6b3fb4${_scopeId}>${ssrInterpolate(_ctx.$t("flash-moment.momentDetail.prev"))}</span><span class="moment-detail-nav__title" data-v-4a6b3fb4${_scopeId}>${ssrInterpolate(truncate(__props.prevMoment.content, 40))}</span></div>`);
          } else return [createVNode(_component_Icon, {
            name: "lucide:chevron-left",
            size: "18",
            class: "moment-detail-nav__arrow"
          }), createVNode("div", { class: "moment-detail-nav__text" }, [createVNode("span", { class: "moment-detail-nav__label" }, toDisplayString(_ctx.$t("flash-moment.momentDetail.prev")), 1), createVNode("span", { class: "moment-detail-nav__title" }, toDisplayString(truncate(__props.prevMoment.content, 40)), 1)])];
        }),
        _: 1
      }, _parent));
      else _push(`<span class="moment-detail-nav__placeholder" data-v-4a6b3fb4></span>`);
      if (__props.nextMoment) _push(ssrRenderComponent(_component_NuxtLink, {
        to: {
          path: `/moments/${__props.nextMoment.id}`,
          query: __props.filterQuery
        },
        class: "moment-detail-nav__item moment-detail-nav__item--next"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="moment-detail-nav__text" data-v-4a6b3fb4${_scopeId}><span class="moment-detail-nav__label" data-v-4a6b3fb4${_scopeId}>${ssrInterpolate(_ctx.$t("flash-moment.momentDetail.next"))}</span><span class="moment-detail-nav__title" data-v-4a6b3fb4${_scopeId}>${ssrInterpolate(truncate(__props.nextMoment.content, 40))}</span></div>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:chevron-right",
              size: "18",
              class: "moment-detail-nav__arrow"
            }, null, _parent2, _scopeId));
          } else return [createVNode("div", { class: "moment-detail-nav__text" }, [createVNode("span", { class: "moment-detail-nav__label" }, toDisplayString(_ctx.$t("flash-moment.momentDetail.next")), 1), createVNode("span", { class: "moment-detail-nav__title" }, toDisplayString(truncate(__props.nextMoment.content, 40)), 1)]), createVNode(_component_Icon, {
            name: "lucide:chevron-right",
            size: "18",
            class: "moment-detail-nav__arrow"
          })];
        }),
        _: 1
      }, _parent));
      else _push(`<span class="moment-detail-nav__placeholder" data-v-4a6b3fb4></span>`);
      _push(`</nav>`);
    };
  }
});
var _sfc_setup$1 = MomentDetailNav_vue_vue_type_script_setup_true_lang_default.setup;
MomentDetailNav_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/moment/MomentDetailNav.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var MomentDetailNav_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MomentDetailNav_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-4a6b3fb4"]]), { __name: "MomentDetailNav" });
async function useMomentDetail(id) {
  const repo = useMomentRepository();
  const store = useMomentStore();
  const scope = usePageRequestScope();
  const t = currentTranslate();
  const result = useAsyncData(`moment-detail:${id.value}`, async (_app, { signal }) => {
    const started = store.clock.value;
    const generation = store.generation.value;
    return {
      note: await repo.detail(id.value, AbortSignal.any([signal, scope.signal])),
      started,
      generation,
      personalized: false
    };
  });
  const navigation = useAsyncData(`moment-navigation:${id.value}`, (_app, { signal }) => repo.navigation(id.value, AbortSignal.any([signal, scope.signal])));
  watch(result.data, (value) => {
    if (value && value.note.id === id.value && !scope.signal.aborted) store.accept([value.note], value.started, value.generation);
  }, { immediate: true });
  watch(result.error, (value) => {
    if (value?.statusCode === 404) store.forget(id.value);
  });
  await result;
  if (result.data.value && result.data.value.generation !== store.generation.value) await result.refresh({ dedupe: "cancel" });
  scope.assertActive();
  if (result.data.value) store.accept([result.data.value.note], result.data.value.started, result.data.value.generation);
  if (result.error.value && (result.error.value.statusCode === 404 || !store.entries.value[id.value])) {
    const missing = result.error.value.statusCode === 404;
    throw createError({
      statusCode: missing ? 404 : 502,
      data: { title: missing ? t("flash-moment.momentDetail.notFound") : t("flash-moment.momentDetail.loadFailed") },
      fatal: true
    });
  }
  return {
    moment: computed(() => store.entries.value[id.value]),
    pending: result.pending,
    error: result.error,
    refresh: result.refresh,
    navigation: navigation.data,
    navigationPending: navigation.pending,
    navigationError: navigation.error,
    refreshNavigation: navigation.refresh
  };
}
function useMomentDetailSeo(options) {
  const { id, moment, ownerName } = options;
  const { t } = useI18n();
  const site = useSiteUrl();
  const { contentCard } = useShareCard();
  function truncate(value, max) {
    return value.length > max ? value.slice(0, max) + "\u2026" : value;
  }
  const excerpt = computed(() => moment.value?.content.replace(/\s+/g, " ").slice(0, 120) ?? t("flash-moment.momentDetail.notFound"));
  const pageTitle = computed(() => truncate(excerpt.value, 36));
  const momentUrl = computed(() => `${site}/moments/${encodeURIComponent(id.value)}`);
  const momentImages = computed(() => (moment.value?.images ?? []).map((image) => absoluteUrl(image, site)).filter((image) => image !== void 0));
  usePageSeo({
    title: () => pageTitle.value,
    description: () => excerpt.value,
    shareTitle: () => t("flash-moment.momentDetail.shareTitle", {
      title: pageTitle.value,
      name: ownerName.value
    }),
    type: "article",
    canonical: () => momentUrl.value,
    image: () => momentImages.value[0],
    fallbackImage: () => moment.value ? contentCard("moment", moment.value.id, [moment.value.content, moment.value.date]) : void 0,
    imageAlt: () => moment.value?.imageAlts?.[0] || pageTitle.value
  });
  useSeoMeta({
    articlePublishedTime: () => moment.value?.date,
    articleTag: () => moment.value?.topics?.length ? moment.value.topics : void 0
  });
  useJsonLd("moment", () => moment.value ? {
    "@context": "https://schema.org",
    "@type": "SocialMediaPosting",
    headline: pageTitle.value,
    articleBody: moment.value.content,
    url: momentUrl.value,
    mainEntityOfPage: momentUrl.value,
    datePublished: moment.value.date,
    ...momentImages.value.length ? { image: momentImages.value } : {},
    ...moment.value.topics?.length ? { keywords: moment.value.topics.join(", ") } : {},
    author: {
      "@type": "Person",
      "@id": `${site}/#person`,
      name: ownerName.value,
      url: site + "/about"
    }
  } : null);
  return { pageTitle };
}
var _id__vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const pageScope = usePageRequestScope();
    const route = useRoute();
    const id = computed(() => String(route.params.id ?? ""));
    const { selectedDate, selectedTopic, filterQuery } = useMomentFilters();
    const interactions = useMomentInteractions();
    const [overview, detail] = ([__temp, __restore] = withAsyncContext(() => Promise.all([useMomentOverview(), useMomentDetail(id)])), __temp = await __temp, __restore(), __temp);
    pageScope.assertActive();
    const { metadata, authorStats, ownerCard, ownerProfile, momentTopics, momentDates, momentDateCounts, error: overviewError, pending: overviewPending, refresh: refreshOverview } = overview;
    const { moment, pending: detailPending, error: detailError, refresh: refreshDetail, navigation, navigationPending, navigationError, refreshNavigation } = detail;
    const { rightInfo, drawerInfo, drawerOpen } = useMomentSidebarPlacement();
    watch(moment, (value) => {
      if (value) interactions.seed([value]);
    }, { immediate: true });
    const prevMoment = computed(() => navigation.value?.prev ?? null);
    const nextMoment = computed(() => navigation.value?.next ?? null);
    function onTopicSelect(value) {
      selectedTopic.value = value;
    }
    const { pageTitle } = useMomentDetailSeo({
      id,
      moment,
      ownerName: computed(() => ownerCard.value.name)
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonPageFrame = PageFrame_default;
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      const _component_MomentInfoDrawer = InfoDrawer_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_SidebarMomentTopicCard = MomentTopicCard_default;
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_CommonStateBlock = StateBlock_default;
      const _component_MomentCard = MomentCard_default;
      const _component_MomentDetailNav = MomentDetailNav_default;
      const _component_MomentInteractionDialogs = InteractionDialogs_default;
      const _component_CommonThemeSidebarPortal = ThemeSidebarPortal_default;
      const _component_SidebarRightSidebar = RightSidebar_default;
      const _component_SidebarMomentAuthorCard = MomentAuthorCard_default;
      const _component_SidebarMomentCalendarCard = MomentCalendarCard_default;
      _push(ssrRenderComponent(_component_CommonPageFrame, mergeProps({
        class: "main-inner moment-detail-page",
        "header-key": "moment-return"
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="main-content__header moment-detail-header" data-v-b767cdbc${_scopeId}><h1 class="sr-only" data-v-b767cdbc${_scopeId}>${ssrInterpolate(unref(pageTitle))}</h1>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: {
                path: "/moments",
                query: unref(filterQuery)
              },
              class: "back-btn",
              "aria-label": _ctx.$t("flash-moment.momentDetail.back")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:arrow-left",
                    size: "16"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span data-v-b767cdbc${_scopeId2}>${ssrInterpolate(_ctx.$t("flash-moment.momentDetail.back"))}</span>`);
                } else return [createVNode(_component_Icon, {
                  name: "lucide:arrow-left",
                  size: "16"
                }), createVNode("span", null, toDisplayString(_ctx.$t("flash-moment.momentDetail.back")), 1)];
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_MomentInfoDrawer, {
              open: unref(drawerOpen),
              "onUpdate:open": ($event) => isRef(drawerOpen) ? drawerOpen.value = $event : null,
              label: _ctx.$t("flash-moment.momentDetail.infoLabel"),
              "show-info": unref(drawerInfo),
              stats: unref(authorStats),
              profile: unref(ownerCard),
              dates: unref(momentDates),
              "date-counts": unref(momentDateCounts),
              available: !!unref(metadata),
              "selected-date": unref(selectedDate),
              onSelectDate: ($event) => selectedDate.value = $event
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
                    "active-topic": null,
                    onSelect: onTopicSelect
                  }, null, _parent3, _scopeId2));
                } else return [unref(overviewError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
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
                ])) : createCommentVNode("", true), createVNode(_component_SidebarMomentTopicCard, {
                  topics: unref(momentTopics),
                  "active-topic": null,
                  onSelect: onTopicSelect
                }, null, 8, ["topics"])];
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else return [createVNode("div", { class: "main-content__header moment-detail-header" }, [
            createVNode("h1", { class: "sr-only" }, toDisplayString(unref(pageTitle)), 1),
            createVNode(_component_NuxtLink, {
              to: {
                path: "/moments",
                query: unref(filterQuery)
              },
              class: "back-btn",
              "aria-label": _ctx.$t("flash-moment.momentDetail.back")
            }, {
              default: withCtx(() => [createVNode(_component_Icon, {
                name: "lucide:arrow-left",
                size: "16"
              }), createVNode("span", null, toDisplayString(_ctx.$t("flash-moment.momentDetail.back")), 1)]),
              _: 1
            }, 8, ["to", "aria-label"]),
            createVNode(_component_MomentInfoDrawer, {
              open: unref(drawerOpen),
              "onUpdate:open": ($event) => isRef(drawerOpen) ? drawerOpen.value = $event : null,
              label: _ctx.$t("flash-moment.momentDetail.infoLabel"),
              "show-info": unref(drawerInfo),
              stats: unref(authorStats),
              profile: unref(ownerCard),
              dates: unref(momentDates),
              "date-counts": unref(momentDateCounts),
              available: !!unref(metadata),
              "selected-date": unref(selectedDate),
              onSelectDate: ($event) => selectedDate.value = $event
            }, {
              default: withCtx(() => [unref(overviewError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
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
              ])) : createCommentVNode("", true), createVNode(_component_SidebarMomentTopicCard, {
                topics: unref(momentTopics),
                "active-topic": null,
                onSelect: onTopicSelect
              }, null, 8, ["topics"])]),
              _: 1
            }, 8, [
              "open",
              "onUpdate:open",
              "label",
              "show-info",
              "stats",
              "profile",
              "dates",
              "date-counts",
              "available",
              "selected-date",
              "onSelectDate"
            ])
          ])];
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonCustomScrollbar, {
            class: "moment-detail-body",
            "viewport-class": "moment-detail-viewport",
            primary: ""
          }, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<div class="moment-detail-content" data-v-b767cdbc${_scopeId2}>`);
                if (!unref(moment)) _push3(ssrRenderComponent(_component_CommonStateBlock, {
                  icon: "lucide:search-x",
                  title: _ctx.$t("flash-moment.momentDetail.notFound"),
                  description: _ctx.$t("flash-moment.momentDetail.notFoundDesc")
                }, {
                  default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                    if (_push4) _push4(ssrRenderComponent(_component_NuxtLink, {
                      to: "/moments",
                      class: "back-link"
                    }, {
                      default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                        if (_push5) {
                          _push5(ssrRenderComponent(_component_Icon, {
                            name: "lucide:arrow-left",
                            size: "14"
                          }, null, _parent5, _scopeId4));
                          _push5(` ${ssrInterpolate(_ctx.$t("flash-moment.momentDetail.back"))}`);
                        } else return [createVNode(_component_Icon, {
                          name: "lucide:arrow-left",
                          size: "14"
                        }), createTextVNode(" " + toDisplayString(_ctx.$t("flash-moment.momentDetail.back")), 1)];
                      }),
                      _: 1
                    }, _parent4, _scopeId3));
                    else return [createVNode(_component_NuxtLink, {
                      to: "/moments",
                      class: "back-link"
                    }, {
                      default: withCtx(() => [createVNode(_component_Icon, {
                        name: "lucide:arrow-left",
                        size: "14"
                      }), createTextVNode(" " + toDisplayString(_ctx.$t("flash-moment.momentDetail.back")), 1)]),
                      _: 1
                    })];
                  }),
                  _: 1
                }, _parent3, _scopeId2));
                else {
                  _push3(`<!--[--><article class="moment-detail-card" data-v-b767cdbc${_scopeId2}>`);
                  if (unref(detailError)) _push3(ssrRenderComponent(_component_CommonRequestFeedback, {
                    compact: "",
                    pending: unref(detailPending),
                    title: _ctx.$t("flash-moment.momentDetail.refreshFailed"),
                    onRetry: ($event) => unref(refreshDetail)()
                  }, null, _parent3, _scopeId2));
                  else _push3(`<!---->`);
                  _push3(ssrRenderComponent(_component_MomentCard, {
                    moment: unref(moment),
                    "owner-profile": unref(ownerProfile),
                    state: unref(interactions).states[unref(moment).id],
                    syncing: unref(detailPending),
                    "detail-query": unref(filterQuery),
                    onLike: unref(interactions).like,
                    onReact: unref(interactions).react,
                    onDraft: unref(interactions).draft,
                    onComment: unref(interactions).submit,
                    onComments: unref(interactions).comments
                  }, null, _parent3, _scopeId2));
                  _push3(`</article>`);
                  if (unref(navigationError)) _push3(ssrRenderComponent(_component_CommonRequestFeedback, {
                    compact: "",
                    pending: unref(navigationPending),
                    title: _ctx.$t("flash-moment.momentDetail.navUnavailable"),
                    onRetry: ($event) => unref(refreshNavigation)()
                  }, null, _parent3, _scopeId2));
                  else _push3(`<!---->`);
                  _push3(ssrRenderComponent(_component_MomentDetailNav, {
                    "prev-moment": unref(prevMoment),
                    "next-moment": unref(nextMoment),
                    "filter-query": unref(filterQuery)
                  }, null, _parent3, _scopeId2));
                  _push3(`<!--]-->`);
                }
                _push3(`</div>`);
              } else return [createVNode("div", { class: "moment-detail-content" }, [!unref(moment) ? (openBlock(), createBlock(_component_CommonStateBlock, {
                key: 0,
                icon: "lucide:search-x",
                title: _ctx.$t("flash-moment.momentDetail.notFound"),
                description: _ctx.$t("flash-moment.momentDetail.notFoundDesc")
              }, {
                default: withCtx(() => [createVNode(_component_NuxtLink, {
                  to: "/moments",
                  class: "back-link"
                }, {
                  default: withCtx(() => [createVNode(_component_Icon, {
                    name: "lucide:arrow-left",
                    size: "14"
                  }), createTextVNode(" " + toDisplayString(_ctx.$t("flash-moment.momentDetail.back")), 1)]),
                  _: 1
                })]),
                _: 1
              }, 8, ["title", "description"])) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                createVNode("article", { class: "moment-detail-card" }, [unref(detailError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                  key: 0,
                  compact: "",
                  pending: unref(detailPending),
                  title: _ctx.$t("flash-moment.momentDetail.refreshFailed"),
                  onRetry: ($event) => unref(refreshDetail)()
                }, null, 8, [
                  "pending",
                  "title",
                  "onRetry"
                ])) : createCommentVNode("", true), createVNode(_component_MomentCard, {
                  moment: unref(moment),
                  "owner-profile": unref(ownerProfile),
                  state: unref(interactions).states[unref(moment).id],
                  syncing: unref(detailPending),
                  "detail-query": unref(filterQuery),
                  onLike: unref(interactions).like,
                  onReact: unref(interactions).react,
                  onDraft: unref(interactions).draft,
                  onComment: unref(interactions).submit,
                  onComments: unref(interactions).comments
                }, null, 8, [
                  "moment",
                  "owner-profile",
                  "state",
                  "syncing",
                  "detail-query",
                  "onLike",
                  "onReact",
                  "onDraft",
                  "onComment",
                  "onComments"
                ])]),
                unref(navigationError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                  key: 0,
                  compact: "",
                  pending: unref(navigationPending),
                  title: _ctx.$t("flash-moment.momentDetail.navUnavailable"),
                  onRetry: ($event) => unref(refreshNavigation)()
                }, null, 8, [
                  "pending",
                  "title",
                  "onRetry"
                ])) : createCommentVNode("", true),
                createVNode(_component_MomentDetailNav, {
                  "prev-moment": unref(prevMoment),
                  "next-moment": unref(nextMoment),
                  "filter-query": unref(filterQuery)
                }, null, 8, [
                  "prev-moment",
                  "next-moment",
                  "filter-query"
                ])
              ], 64))])];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonCustomScrollbar, {
            class: "moment-detail-body",
            "viewport-class": "moment-detail-viewport",
            primary: ""
          }, {
            default: withCtx(() => [createVNode("div", { class: "moment-detail-content" }, [!unref(moment) ? (openBlock(), createBlock(_component_CommonStateBlock, {
              key: 0,
              icon: "lucide:search-x",
              title: _ctx.$t("flash-moment.momentDetail.notFound"),
              description: _ctx.$t("flash-moment.momentDetail.notFoundDesc")
            }, {
              default: withCtx(() => [createVNode(_component_NuxtLink, {
                to: "/moments",
                class: "back-link"
              }, {
                default: withCtx(() => [createVNode(_component_Icon, {
                  name: "lucide:arrow-left",
                  size: "14"
                }), createTextVNode(" " + toDisplayString(_ctx.$t("flash-moment.momentDetail.back")), 1)]),
                _: 1
              })]),
              _: 1
            }, 8, ["title", "description"])) : (openBlock(), createBlock(Fragment, { key: 1 }, [
              createVNode("article", { class: "moment-detail-card" }, [unref(detailError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                key: 0,
                compact: "",
                pending: unref(detailPending),
                title: _ctx.$t("flash-moment.momentDetail.refreshFailed"),
                onRetry: ($event) => unref(refreshDetail)()
              }, null, 8, [
                "pending",
                "title",
                "onRetry"
              ])) : createCommentVNode("", true), createVNode(_component_MomentCard, {
                moment: unref(moment),
                "owner-profile": unref(ownerProfile),
                state: unref(interactions).states[unref(moment).id],
                syncing: unref(detailPending),
                "detail-query": unref(filterQuery),
                onLike: unref(interactions).like,
                onReact: unref(interactions).react,
                onDraft: unref(interactions).draft,
                onComment: unref(interactions).submit,
                onComments: unref(interactions).comments
              }, null, 8, [
                "moment",
                "owner-profile",
                "state",
                "syncing",
                "detail-query",
                "onLike",
                "onReact",
                "onDraft",
                "onComment",
                "onComments"
              ])]),
              unref(navigationError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                key: 0,
                compact: "",
                pending: unref(navigationPending),
                title: _ctx.$t("flash-moment.momentDetail.navUnavailable"),
                onRetry: ($event) => unref(refreshNavigation)()
              }, null, 8, [
                "pending",
                "title",
                "onRetry"
              ])) : createCommentVNode("", true),
              createVNode(_component_MomentDetailNav, {
                "prev-moment": unref(prevMoment),
                "next-moment": unref(nextMoment),
                "filter-query": unref(filterQuery)
              }, null, 8, [
                "prev-moment",
                "next-moment",
                "filter-query"
              ])
            ], 64))])]),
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
                      if (unref(rightInfo)) _push4(ssrRenderComponent(_component_SidebarMomentCalendarCard, {
                        "moment-dates": unref(momentDates),
                        "date-counts": unref(momentDateCounts),
                        available: !!unref(metadata),
                        "selected-date": unref(selectedDate),
                        onSelectDate: ($event) => selectedDate.value = $event
                      }, null, _parent4, _scopeId3));
                      else _push4(`<!---->`);
                      _push4(ssrRenderComponent(_component_SidebarMomentTopicCard, {
                        topics: unref(momentTopics),
                        "active-topic": null,
                        onSelect: onTopicSelect
                      }, null, _parent4, _scopeId3));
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
                      unref(rightInfo) ? (openBlock(), createBlock(_component_SidebarMomentCalendarCard, {
                        key: 2,
                        "moment-dates": unref(momentDates),
                        "date-counts": unref(momentDateCounts),
                        available: !!unref(metadata),
                        "selected-date": unref(selectedDate),
                        onSelectDate: ($event) => selectedDate.value = $event
                      }, null, 8, [
                        "moment-dates",
                        "date-counts",
                        "available",
                        "selected-date",
                        "onSelectDate"
                      ])) : createCommentVNode("", true),
                      createVNode(_component_SidebarMomentTopicCard, {
                        topics: unref(momentTopics),
                        "active-topic": null,
                        onSelect: onTopicSelect
                      }, null, 8, ["topics"])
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
                    unref(rightInfo) ? (openBlock(), createBlock(_component_SidebarMomentCalendarCard, {
                      key: 2,
                      "moment-dates": unref(momentDates),
                      "date-counts": unref(momentDateCounts),
                      available: !!unref(metadata),
                      "selected-date": unref(selectedDate),
                      onSelectDate: ($event) => selectedDate.value = $event
                    }, null, 8, [
                      "moment-dates",
                      "date-counts",
                      "available",
                      "selected-date",
                      "onSelectDate"
                    ])) : createCommentVNode("", true),
                    createVNode(_component_SidebarMomentTopicCard, {
                      topics: unref(momentTopics),
                      "active-topic": null,
                      onSelect: onTopicSelect
                    }, null, 8, ["topics"])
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
                unref(rightInfo) ? (openBlock(), createBlock(_component_SidebarMomentCalendarCard, {
                  key: 2,
                  "moment-dates": unref(momentDates),
                  "date-counts": unref(momentDateCounts),
                  available: !!unref(metadata),
                  "selected-date": unref(selectedDate),
                  onSelectDate: ($event) => selectedDate.value = $event
                }, null, 8, [
                  "moment-dates",
                  "date-counts",
                  "available",
                  "selected-date",
                  "onSelectDate"
                ])) : createCommentVNode("", true),
                createVNode(_component_SidebarMomentTopicCard, {
                  topics: unref(momentTopics),
                  "active-topic": null,
                  onSelect: onTopicSelect
                }, null, 8, ["topics"])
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
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/moments/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = /* @__PURE__ */ _plugin_vue_export_helper_default(_id__vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b767cdbc"]]);

export { _id__default as default };
//# sourceMappingURL=_id_-CKpYsRup.mjs.map
