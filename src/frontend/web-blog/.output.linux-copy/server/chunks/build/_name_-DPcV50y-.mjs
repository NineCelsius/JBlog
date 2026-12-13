import { _ as _plugin_vue_export_helper_default, u as useI18n, k as useRoute, t as useMomentOverview, v as findMomentTopic, w as usePageSeo, x as components_default, N as NuxtLink } from '../virtual/entry.mjs';
import { t as MomentAuthorCard_default } from './MomentAuthorCard-wlthbKyG.mjs';
import { t as MomentCalendarCard_default } from './MomentCalendarCard-COWzp_4f.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { P as PageFrame_default } from './PageFrame-DQ7VBdN0.mjs';
import { T as ThemeSidebarPortal_default, R as RightSidebar_default } from './RightSidebar-B-N1roQF.mjs';
import { u as usePageRequestScope } from './usePageRequestScope-CR0pXGSn.mjs';
import { u as useMomentInteractions, a as useMomentSidebarPlacement, I as InteractionDialogs_default, M as MomentTopicCard_default, b as InfoDrawer_default } from './useMomentSidebarPlacement-B_sKNYPu.mjs';
import { u as useMomentFilters } from './useMomentFilters-if1hj3mv.mjs';
import { u as useMomentFeed, M as MomentList_default } from './useMomentFeed-CVBxTwdG.mjs';
import { defineComponent, withAsyncContext, computed, ref, watch, mergeProps, withCtx, unref, openBlock, createBlock, createCommentVNode, createVNode, toDisplayString, isRef, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderStyle, ssrInterpolate } from 'vue/server-renderer';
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

var _name__vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "[name]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const pageScope = usePageRequestScope();
    const route = useRoute();
    const { selectedDate, selectedTopic, searchKeyword, page, setPage, filterQuery } = useMomentFilters();
    const interactions = useMomentInteractions();
    const [overview, feed] = ([__temp, __restore] = withAsyncContext(() => Promise.all([useMomentOverview(), useMomentFeed({
      page,
      q: searchKeyword,
      topic: selectedTopic,
      date: selectedDate
    })])), __temp = await __temp, __restore(), __temp);
    pageScope.assertActive();
    const { metadata, authorStats, ownerCard, ownerProfile, momentTopics, momentDates, momentDateCounts, error: overviewError, pending: overviewPending, refresh: refreshOverview } = overview;
    const { moments, total, pending: feedPending, error: feedError, refresh: refreshFeed } = feed;
    const { rightInfo, drawerInfo, drawerOpen } = useMomentSidebarPlacement();
    const topicName = computed(() => String(route.params.name ?? ""));
    const topicMeta = computed(() => findMomentTopic(topicName.value, t));
    const heroStyle = computed(() => ({ "--topic-color": topicMeta.value?.color ?? "var(--accent)" }));
    const hasMore = computed(() => moments.value.length < total.value);
    const countLabel = computed(() => {
      const unknown = !!feedError.value && !moments.value.length;
      return t("flash-moment.topic.count", { count: unknown ? "\u2014" : total.value }, unknown ? 2 : total.value);
    });
    const advancing = ref(false);
    watch(moments, interactions.seed, { immediate: true });
    async function loadMore() {
      if (advancing.value || feedPending.value || feedError.value || !hasMore.value) return;
      advancing.value = true;
      try {
        await setPage(page.value + 1);
      } finally {
        advancing.value = false;
      }
    }
    function onTopicSelect(value) {
      selectedTopic.value = value;
    }
    usePageSeo({
      title: () => "#" + topicName.value,
      shareTitle: () => t("flash-moment.topic.shareTitle", {
        topic: topicName.value,
        name: ownerCard.value.name
      }),
      description: () => t("flash-moment.topic.seoDescription", { topic: topicName.value }),
      type: "website"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonPageFrame = PageFrame_default;
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      const _component_MomentInfoDrawer = InfoDrawer_default;
      const _component_SidebarMomentTopicCard = MomentTopicCard_default;
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_MomentList = MomentList_default;
      const _component_MomentInteractionDialogs = InteractionDialogs_default;
      const _component_CommonThemeSidebarPortal = ThemeSidebarPortal_default;
      const _component_SidebarRightSidebar = RightSidebar_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_SidebarMomentAuthorCard = MomentAuthorCard_default;
      const _component_SidebarMomentCalendarCard = MomentCalendarCard_default;
      _push(ssrRenderComponent(_component_CommonPageFrame, mergeProps({
        class: "main-inner moment-topic-page",
        "header-key": "moment-return"
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="main-content__header moment-topic-header" data-v-2302a215${_scopeId}>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: "/moments",
              class: "back-btn",
              "aria-label": _ctx.$t("flash-moment.momentDetail.back")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:arrow-left",
                    size: "16"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span data-v-2302a215${_scopeId2}>${ssrInterpolate(_ctx.$t("flash-moment.momentDetail.back"))}</span>`);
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
                if (_push3) _push3(ssrRenderComponent(_component_SidebarMomentTopicCard, {
                  topics: unref(momentTopics),
                  "active-topic": unref(topicName),
                  onSelect: onTopicSelect
                }, null, _parent3, _scopeId2));
                else return [createVNode(_component_SidebarMomentTopicCard, {
                  topics: unref(momentTopics),
                  "active-topic": unref(topicName),
                  onSelect: onTopicSelect
                }, null, 8, ["topics", "active-topic"])];
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else return [createVNode("div", { class: "main-content__header moment-topic-header" }, [createVNode(_component_NuxtLink, {
            to: "/moments",
            class: "back-btn",
            "aria-label": _ctx.$t("flash-moment.momentDetail.back")
          }, {
            default: withCtx(() => [createVNode(_component_Icon, {
              name: "lucide:arrow-left",
              size: "16"
            }), createVNode("span", null, toDisplayString(_ctx.$t("flash-moment.momentDetail.back")), 1)]),
            _: 1
          }, 8, ["aria-label"]), createVNode(_component_MomentInfoDrawer, {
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
            default: withCtx(() => [createVNode(_component_SidebarMomentTopicCard, {
              topics: unref(momentTopics),
              "active-topic": unref(topicName),
              onSelect: onTopicSelect
            }, null, 8, ["topics", "active-topic"])]),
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
          ])])];
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonCustomScrollbar, {
            class: "moment-topic-body",
            "viewport-class": "moment-topic-viewport",
            primary: ""
          }, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<div class="moment-topic-content" data-v-2302a215${_scopeId2}>`);
                if (unref(topicMeta)) {
                  _push3(`<header class="moment-topic-hero" style="${ssrRenderStyle(unref(heroStyle))}" data-v-2302a215${_scopeId2}><div class="moment-topic-hero__icon" data-v-2302a215${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: unref(topicMeta).icon,
                    size: "24"
                  }, null, _parent3, _scopeId2));
                  _push3(`</div><div class="moment-topic-hero__text" data-v-2302a215${_scopeId2}><h1 class="moment-topic-hero__name" data-v-2302a215${_scopeId2}>#${ssrInterpolate(unref(topicMeta).name)}</h1>`);
                  if (unref(topicMeta).description) _push3(`<p class="moment-topic-hero__desc" data-v-2302a215${_scopeId2}>${ssrInterpolate(unref(topicMeta).description)}</p>`);
                  else _push3(`<!---->`);
                  _push3(`<p class="moment-topic-hero__count" data-v-2302a215${_scopeId2}>${ssrInterpolate(unref(countLabel))}</p></div></header>`);
                } else {
                  _push3(`<header class="moment-topic-hero moment-topic-hero--unknown" data-v-2302a215${_scopeId2}><div class="moment-topic-hero__icon" data-v-2302a215${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:hash",
                    size: "24"
                  }, null, _parent3, _scopeId2));
                  _push3(`</div><div class="moment-topic-hero__text" data-v-2302a215${_scopeId2}><h1 class="moment-topic-hero__name" data-v-2302a215${_scopeId2}>#${ssrInterpolate(unref(topicName))}</h1><p class="moment-topic-hero__count" data-v-2302a215${_scopeId2}>${ssrInterpolate(unref(countLabel))}</p></div></header>`);
                }
                _push3(ssrRenderComponent(_component_MomentList, {
                  moments: unref(moments),
                  "owner-profile": unref(ownerProfile),
                  states: unref(interactions).states,
                  pending: unref(feedPending),
                  "error-message": unref(feedError)?.message,
                  "has-more": unref(hasMore),
                  filtered: "",
                  "detail-query": unref(filterQuery),
                  onRetry: ($event) => unref(refreshFeed)(),
                  onMore: loadMore,
                  onLike: unref(interactions).like,
                  onReact: unref(interactions).react,
                  onDraft: unref(interactions).draft,
                  onComment: unref(interactions).submit,
                  onComments: unref(interactions).comments
                }, null, _parent3, _scopeId2));
                _push3(`</div>`);
              } else return [createVNode("div", { class: "moment-topic-content" }, [unref(topicMeta) ? (openBlock(), createBlock("header", {
                key: 0,
                class: "moment-topic-hero",
                style: unref(heroStyle)
              }, [createVNode("div", { class: "moment-topic-hero__icon" }, [createVNode(_component_Icon, {
                name: unref(topicMeta).icon,
                size: "24"
              }, null, 8, ["name"])]), createVNode("div", { class: "moment-topic-hero__text" }, [
                createVNode("h1", { class: "moment-topic-hero__name" }, "#" + toDisplayString(unref(topicMeta).name), 1),
                unref(topicMeta).description ? (openBlock(), createBlock("p", {
                  key: 0,
                  class: "moment-topic-hero__desc"
                }, toDisplayString(unref(topicMeta).description), 1)) : createCommentVNode("", true),
                createVNode("p", { class: "moment-topic-hero__count" }, toDisplayString(unref(countLabel)), 1)
              ])], 4)) : (openBlock(), createBlock("header", {
                key: 1,
                class: "moment-topic-hero moment-topic-hero--unknown"
              }, [createVNode("div", { class: "moment-topic-hero__icon" }, [createVNode(_component_Icon, {
                name: "lucide:hash",
                size: "24"
              })]), createVNode("div", { class: "moment-topic-hero__text" }, [createVNode("h1", { class: "moment-topic-hero__name" }, "#" + toDisplayString(unref(topicName)), 1), createVNode("p", { class: "moment-topic-hero__count" }, toDisplayString(unref(countLabel)), 1)])])), createVNode(_component_MomentList, {
                moments: unref(moments),
                "owner-profile": unref(ownerProfile),
                states: unref(interactions).states,
                pending: unref(feedPending),
                "error-message": unref(feedError)?.message,
                "has-more": unref(hasMore),
                filtered: "",
                "detail-query": unref(filterQuery),
                onRetry: ($event) => unref(refreshFeed)(),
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
                "detail-query",
                "onRetry",
                "onLike",
                "onReact",
                "onDraft",
                "onComment",
                "onComments"
              ])])];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonCustomScrollbar, {
            class: "moment-topic-body",
            "viewport-class": "moment-topic-viewport",
            primary: ""
          }, {
            default: withCtx(() => [createVNode("div", { class: "moment-topic-content" }, [unref(topicMeta) ? (openBlock(), createBlock("header", {
              key: 0,
              class: "moment-topic-hero",
              style: unref(heroStyle)
            }, [createVNode("div", { class: "moment-topic-hero__icon" }, [createVNode(_component_Icon, {
              name: unref(topicMeta).icon,
              size: "24"
            }, null, 8, ["name"])]), createVNode("div", { class: "moment-topic-hero__text" }, [
              createVNode("h1", { class: "moment-topic-hero__name" }, "#" + toDisplayString(unref(topicMeta).name), 1),
              unref(topicMeta).description ? (openBlock(), createBlock("p", {
                key: 0,
                class: "moment-topic-hero__desc"
              }, toDisplayString(unref(topicMeta).description), 1)) : createCommentVNode("", true),
              createVNode("p", { class: "moment-topic-hero__count" }, toDisplayString(unref(countLabel)), 1)
            ])], 4)) : (openBlock(), createBlock("header", {
              key: 1,
              class: "moment-topic-hero moment-topic-hero--unknown"
            }, [createVNode("div", { class: "moment-topic-hero__icon" }, [createVNode(_component_Icon, {
              name: "lucide:hash",
              size: "24"
            })]), createVNode("div", { class: "moment-topic-hero__text" }, [createVNode("h1", { class: "moment-topic-hero__name" }, "#" + toDisplayString(unref(topicName)), 1), createVNode("p", { class: "moment-topic-hero__count" }, toDisplayString(unref(countLabel)), 1)])])), createVNode(_component_MomentList, {
              moments: unref(moments),
              "owner-profile": unref(ownerProfile),
              states: unref(interactions).states,
              pending: unref(feedPending),
              "error-message": unref(feedError)?.message,
              "has-more": unref(hasMore),
              filtered: "",
              "detail-query": unref(filterQuery),
              onRetry: ($event) => unref(refreshFeed)(),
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
              "detail-query",
              "onRetry",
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
                        "active-topic": unref(topicName),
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
                        "active-topic": unref(topicName),
                        onSelect: onTopicSelect
                      }, null, 8, ["topics", "active-topic"])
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
                      "active-topic": unref(topicName),
                      onSelect: onTopicSelect
                    }, null, 8, ["topics", "active-topic"])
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
                  "active-topic": unref(topicName),
                  onSelect: onTopicSelect
                }, null, 8, ["topics", "active-topic"])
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
var _sfc_setup = _name__vue_vue_type_script_setup_true_lang_default.setup;
_name__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/moments/topic/[name].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _name__default = /* @__PURE__ */ _plugin_vue_export_helper_default(_name__vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-2302a215"]]);

export { _name__default as default };
//# sourceMappingURL=_name_-DPcV50y-.mjs.map
