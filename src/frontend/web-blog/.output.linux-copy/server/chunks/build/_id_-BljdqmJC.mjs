import { _ as _plugin_vue_export_helper_default, S as StateBlock_default, N as NuxtLink, x as components_default, k as useRoute, u as useI18n, a0 as useSiteSettings, h as useRuntimeConfig, a7 as useAsyncData, K as useSiteUrl, am as useShareCard, an as absoluteUrl, w as usePageSeo, a as useSeoMeta, ao as useJsonLd, ag as createError } from '../virtual/entry.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { P as PageFrame_default } from './PageFrame-DQ7VBdN0.mjs';
import { F as FlashNoteCard_default, u as useFlashNotes } from './useFlashNotes-GkmfYu3t.mjs';
import { defineComponent, withAsyncContext, resolveComponent, mergeProps, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, computed, useSSRContext } from 'vue';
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
import './ImageFrame-CjeLd5cK.mjs';
import './useModalFocus-C_X7mrXZ.mjs';
import './useLoginDrawer-D_vXOOgP.mjs';
import '@vueuse/core';
import './flashMarkdown-BX5DFl7u.mjs';
import './markdownLinks-CCfCTadL.mjs';
import './markdownTaskLabels-DNz5b6Nx.mjs';
import 'markdown-it-task-lists';
import './MarkdownImages-Kj2hnV4c.mjs';
import './useVisitorSubmissionForm-0APDH4Rq.mjs';
import './useLazyLightBox-BAbju815.mjs';
import './mock-DIVmYxG-.mjs';
import './useFlashRepository-BuOn7jTu.mjs';

var FlashDetailNav_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "FlashDetailNav",
  __ssrInlineRender: true,
  props: {
    prevNote: {},
    nextNote: {}
  },
  setup(__props) {
    function truncate(s, n) {
      const t = s.replace(/\s+/g, " ");
      return t.length > n ? `${t.slice(0, n)}\u2026` : t;
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      _push(`<nav${ssrRenderAttrs(mergeProps({
        class: "flash-detail-nav",
        "aria-label": _ctx.$t("flash-moment.flashDetail.nav")
      }, _attrs))} data-v-a1615270>`);
      if (__props.prevNote) _push(ssrRenderComponent(_component_NuxtLink, {
        to: `/flash/${__props.prevNote.id}`,
        class: "flash-detail-nav__item flash-detail-nav__item--prev"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:chevron-left",
              size: "18",
              class: "flash-detail-nav__arrow"
            }, null, _parent2, _scopeId));
            _push2(`<div class="flash-detail-nav__text" data-v-a1615270${_scopeId}><span class="flash-detail-nav__label" data-v-a1615270${_scopeId}>${ssrInterpolate(_ctx.$t("flash-moment.flashDetail.prev"))}</span><span class="flash-detail-nav__title" data-v-a1615270${_scopeId}>${ssrInterpolate(truncate(__props.prevNote.content, 40))}</span></div>`);
          } else return [createVNode(_component_Icon, {
            name: "lucide:chevron-left",
            size: "18",
            class: "flash-detail-nav__arrow"
          }), createVNode("div", { class: "flash-detail-nav__text" }, [createVNode("span", { class: "flash-detail-nav__label" }, toDisplayString(_ctx.$t("flash-moment.flashDetail.prev")), 1), createVNode("span", { class: "flash-detail-nav__title" }, toDisplayString(truncate(__props.prevNote.content, 40)), 1)])];
        }),
        _: 1
      }, _parent));
      else _push(`<span class="flash-detail-nav__placeholder" data-v-a1615270></span>`);
      if (__props.nextNote) _push(ssrRenderComponent(_component_NuxtLink, {
        to: `/flash/${__props.nextNote.id}`,
        class: "flash-detail-nav__item flash-detail-nav__item--next"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flash-detail-nav__text" data-v-a1615270${_scopeId}><span class="flash-detail-nav__label" data-v-a1615270${_scopeId}>${ssrInterpolate(_ctx.$t("flash-moment.flashDetail.next"))}</span><span class="flash-detail-nav__title" data-v-a1615270${_scopeId}>${ssrInterpolate(truncate(__props.nextNote.content, 40))}</span></div>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:chevron-right",
              size: "18",
              class: "flash-detail-nav__arrow"
            }, null, _parent2, _scopeId));
          } else return [createVNode("div", { class: "flash-detail-nav__text" }, [createVNode("span", { class: "flash-detail-nav__label" }, toDisplayString(_ctx.$t("flash-moment.flashDetail.next")), 1), createVNode("span", { class: "flash-detail-nav__title" }, toDisplayString(truncate(__props.nextNote.content, 40)), 1)]), createVNode(_component_Icon, {
            name: "lucide:chevron-right",
            size: "18",
            class: "flash-detail-nav__arrow"
          })];
        }),
        _: 1
      }, _parent));
      else _push(`<span class="flash-detail-nav__placeholder" data-v-a1615270></span>`);
      _push(`</nav>`);
    };
  }
});
var _sfc_setup$1 = FlashDetailNav_vue_vue_type_script_setup_true_lang_default.setup;
FlashDetailNav_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/flash/FlashDetailNav.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var FlashDetailNav_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(FlashDetailNav_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-a1615270"]]), { __name: "FlashDetailNav" });
function useFlashDetail() {
  const route = useRoute();
  const { t } = useI18n();
  const { settings: siteSettings } = useSiteSettings();
  const id = computed(() => String(route.params.id ?? ""));
  const localOnly = useRuntimeConfig().public.useMockRepo !== false;
  const { fetchOwnerNotes } = useFlashNotes();
  const detailResult = useAsyncData(`flash-public-${id.value}`, fetchOwnerNotes, { server: !localOnly });
  const ownerNotes = computed(() => detailResult.data.value ?? []);
  const loadError = detailResult.error;
  const refreshNotes = detailResult.refresh;
  const loadFinished = computed(() => detailResult.status.value === "success" || detailResult.status.value === "error");
  const sortedNotes = computed(() => [...ownerNotes.value].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  const currentIndex = computed(() => sortedNotes.value.findIndex((n) => n.id === id.value));
  const note = computed(() => currentIndex.value >= 0 ? sortedNotes.value[currentIndex.value] ?? null : null);
  const prevNote = computed(() => {
    if (currentIndex.value <= 0) return null;
    return sortedNotes.value[currentIndex.value - 1] ?? null;
  });
  const nextNote = computed(() => {
    if (currentIndex.value < 0 || currentIndex.value >= sortedNotes.value.length - 1) return null;
    return sortedNotes.value[currentIndex.value + 1] ?? null;
  });
  function assertReady() {
    if (!localOnly) {
      if (loadError.value) throw createError({
        statusCode: 502,
        statusMessage: "Bad Gateway",
        data: { title: t("flash-moment.flashDetail.loadFailed") },
        fatal: true
      });
      if (!note.value) throw createError({
        statusCode: 404,
        statusMessage: "Not Found",
        data: { title: t("flash-moment.flashDetail.notFound") },
        fatal: true
      });
    }
  }
  const excerpt = computed(() => {
    if (!note.value) return loadFinished.value && !loadError.value ? t("flash-moment.flashDetail.seoNotFound") : t("flash-moment.flashDetail.seoDescription");
    return note.value.content.replace(/\s+/g, " ").slice(0, 120);
  });
  const pageTitle = computed(() => {
    if (!note.value) return loadFinished.value && !loadError.value ? t("flash-moment.flashDetail.notFound") : t("flash-moment.flashDetail.seoTitle");
    return `${note.value.content.replace(/\s+/g, " ").slice(0, 36)}${note.value.content.length > 36 ? "\u2026" : ""}`;
  });
  const site = useSiteUrl();
  const { contentCard } = useShareCard();
  const flashUrl = computed(() => `${site}/flash/${encodeURIComponent(id.value)}`);
  const flashImage = computed(() => absoluteUrl(note.value?.images?.[0], site));
  usePageSeo({
    title: () => pageTitle.value,
    description: () => excerpt.value,
    shareTitle: () => t("flash-moment.flashDetail.shareTitle", {
      title: pageTitle.value,
      site: siteSettings.value.name
    }),
    type: "article",
    canonical: () => flashUrl.value,
    image: () => flashImage.value,
    fallbackImage: () => note.value ? contentCard("flash", note.value.id, [note.value.content, note.value.createdAt]) : void 0,
    imageAlt: () => note.value?.imageAlts?.[0] || pageTitle.value,
    robots: () => localOnly ? "noindex, follow" : void 0
  });
  useSeoMeta({
    articlePublishedTime: () => note.value?.createdAt,
    articleModifiedTime: () => note.value?.updatedAt,
    articleTag: () => note.value?.tags.length ? note.value.tags : void 0
  });
  useJsonLd("flash", () => note.value ? {
    "@context": "https://schema.org",
    "@type": "SocialMediaPosting",
    headline: pageTitle.value,
    articleBody: note.value.content,
    url: flashUrl.value,
    mainEntityOfPage: flashUrl.value,
    datePublished: note.value.createdAt,
    ...note.value.updatedAt ? { dateModified: note.value.updatedAt } : {},
    ...note.value.tags.length ? { keywords: note.value.tags.join(", ") } : {},
    ...flashImage.value ? { image: [flashImage.value] } : {},
    author: {
      "@type": "Person",
      "@id": `${site}/#person`,
      name: siteSettings.value.ownerName || siteSettings.value.name,
      url: site + "/about"
    }
  } : null);
  return {
    id,
    pageTitle,
    note,
    prevNote,
    nextNote,
    loadError,
    loadFinished,
    detailResult,
    refreshNotes,
    assertReady
  };
}
var _id__vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { pageTitle, note, prevNote, nextNote, loadError, loadFinished, detailResult, refreshNotes, assertReady } = useFlashDetail();
    [__temp, __restore] = withAsyncContext(() => detailResult), await __temp, __restore();
    assertReady();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonPageFrame = PageFrame_default;
      const _component_NuxtLink = NuxtLink;
      const _component_Icon = components_default;
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_CommonStateBlock = StateBlock_default;
      const _component_FlashNoteCard = FlashNoteCard_default;
      const _component_i18n_t = resolveComponent("i18n-t");
      const _component_FlashDetailNav = FlashDetailNav_default;
      _push(ssrRenderComponent(_component_CommonPageFrame, mergeProps({
        class: "main-inner flash-detail-page",
        "header-key": "flash-return"
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="main-content__header flash-detail-header" data-v-1bdbf56a${_scopeId}><h1 class="sr-only" data-v-1bdbf56a${_scopeId}>${ssrInterpolate(unref(pageTitle))}</h1>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: "/flash",
              class: "back-btn",
              "aria-label": _ctx.$t("flash-moment.flashDetail.back")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:arrow-left",
                    size: "16"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span data-v-1bdbf56a${_scopeId2}>${ssrInterpolate(_ctx.$t("flash-moment.flashDetail.back"))}</span>`);
                } else return [createVNode(_component_Icon, {
                  name: "lucide:arrow-left",
                  size: "16"
                }), createVNode("span", null, toDisplayString(_ctx.$t("flash-moment.flashDetail.back")), 1)];
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else return [createVNode("div", { class: "main-content__header flash-detail-header" }, [createVNode("h1", { class: "sr-only" }, toDisplayString(unref(pageTitle)), 1), createVNode(_component_NuxtLink, {
            to: "/flash",
            class: "back-btn",
            "aria-label": _ctx.$t("flash-moment.flashDetail.back")
          }, {
            default: withCtx(() => [createVNode(_component_Icon, {
              name: "lucide:arrow-left",
              size: "16"
            }), createVNode("span", null, toDisplayString(_ctx.$t("flash-moment.flashDetail.back")), 1)]),
            _: 1
          }, 8, ["aria-label"])])];
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonCustomScrollbar, {
            class: "flash-detail-body",
            "viewport-class": "flash-detail-viewport",
            primary: ""
          }, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<div class="flash-detail-content" data-v-1bdbf56a${_scopeId2}>`);
                if (unref(loadError)) _push3(ssrRenderComponent(_component_CommonRequestFeedback, {
                  pending: unref(detailResult).pending.value,
                  title: _ctx.$t("flash-moment.flashDetail.loadFailed"),
                  description: _ctx.$t("flash-moment.flashDetail.loadFailedDesc"),
                  onRetry: ($event) => unref(refreshNotes)()
                }, null, _parent3, _scopeId2));
                else if (unref(loadFinished) && !unref(note)) _push3(ssrRenderComponent(_component_CommonStateBlock, {
                  icon: "lucide:search-x",
                  title: _ctx.$t("flash-moment.flashDetail.notFound"),
                  description: _ctx.$t("flash-moment.flashDetail.notFoundDesc")
                }, {
                  default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                    if (_push4) _push4(ssrRenderComponent(_component_NuxtLink, {
                      to: "/flash",
                      class: "back-link"
                    }, {
                      default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                        if (_push5) {
                          _push5(ssrRenderComponent(_component_Icon, {
                            name: "lucide:arrow-left",
                            size: "14"
                          }, null, _parent5, _scopeId4));
                          _push5(` ${ssrInterpolate(_ctx.$t("flash-moment.flashDetail.back"))}`);
                        } else return [createVNode(_component_Icon, {
                          name: "lucide:arrow-left",
                          size: "14"
                        }), createTextVNode(" " + toDisplayString(_ctx.$t("flash-moment.flashDetail.back")), 1)];
                      }),
                      _: 1
                    }, _parent4, _scopeId3));
                    else return [createVNode(_component_NuxtLink, {
                      to: "/flash",
                      class: "back-link"
                    }, {
                      default: withCtx(() => [createVNode(_component_Icon, {
                        name: "lucide:arrow-left",
                        size: "14"
                      }), createTextVNode(" " + toDisplayString(_ctx.$t("flash-moment.flashDetail.back")), 1)]),
                      _: 1
                    })];
                  }),
                  _: 1
                }, _parent3, _scopeId2));
                else if (unref(note)) {
                  _push3(`<!--[--><article class="flash-detail-card" data-v-1bdbf56a${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_FlashNoteCard, {
                    note: unref(note),
                    "read-only": "",
                    interactive: false
                  }, null, _parent3, _scopeId2));
                  _push3(`</article><p class="flash-detail-hint" data-v-1bdbf56a${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:info",
                    size: "12",
                    class: "flash-detail-hint__icon"
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_i18n_t, {
                    keypath: "flash-moment.flashDetail.readOnlyHint",
                    tag: "span",
                    scope: "global"
                  }, {
                    link: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) _push4(ssrRenderComponent(_component_NuxtLink, {
                        to: "/flash",
                        class: "flash-detail-hint__link"
                      }, {
                        default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                          if (_push5) _push5(`${ssrInterpolate(_ctx.$t("flash-moment.flashDetail.readOnlyHintLink"))}`);
                          else return [createTextVNode(toDisplayString(_ctx.$t("flash-moment.flashDetail.readOnlyHintLink")), 1)];
                        }),
                        _: 1
                      }, _parent4, _scopeId3));
                      else return [createVNode(_component_NuxtLink, {
                        to: "/flash",
                        class: "flash-detail-hint__link"
                      }, {
                        default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("flash-moment.flashDetail.readOnlyHintLink")), 1)]),
                        _: 1
                      })];
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</p>`);
                  _push3(ssrRenderComponent(_component_FlashDetailNav, {
                    "prev-note": unref(prevNote),
                    "next-note": unref(nextNote)
                  }, null, _parent3, _scopeId2));
                  _push3(`<!--]-->`);
                } else {
                  _push3(`<div class="flash-detail-loading" data-v-1bdbf56a${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "lucide:loader-2",
                    size: "20",
                    class: "flash-detail-loading__icon"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span data-v-1bdbf56a${_scopeId2}>${ssrInterpolate(_ctx.$t("flash-moment.flashDetail.loading"))}</span></div>`);
                }
                _push3(`</div>`);
              } else return [createVNode("div", { class: "flash-detail-content" }, [unref(loadError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                key: 0,
                pending: unref(detailResult).pending.value,
                title: _ctx.$t("flash-moment.flashDetail.loadFailed"),
                description: _ctx.$t("flash-moment.flashDetail.loadFailedDesc"),
                onRetry: ($event) => unref(refreshNotes)()
              }, null, 8, [
                "pending",
                "title",
                "description",
                "onRetry"
              ])) : unref(loadFinished) && !unref(note) ? (openBlock(), createBlock(_component_CommonStateBlock, {
                key: 1,
                icon: "lucide:search-x",
                title: _ctx.$t("flash-moment.flashDetail.notFound"),
                description: _ctx.$t("flash-moment.flashDetail.notFoundDesc")
              }, {
                default: withCtx(() => [createVNode(_component_NuxtLink, {
                  to: "/flash",
                  class: "back-link"
                }, {
                  default: withCtx(() => [createVNode(_component_Icon, {
                    name: "lucide:arrow-left",
                    size: "14"
                  }), createTextVNode(" " + toDisplayString(_ctx.$t("flash-moment.flashDetail.back")), 1)]),
                  _: 1
                })]),
                _: 1
              }, 8, ["title", "description"])) : unref(note) ? (openBlock(), createBlock(Fragment, { key: 2 }, [
                createVNode("article", { class: "flash-detail-card" }, [createVNode(_component_FlashNoteCard, {
                  note: unref(note),
                  "read-only": "",
                  interactive: false
                }, null, 8, ["note"])]),
                createVNode("p", { class: "flash-detail-hint" }, [createVNode(_component_Icon, {
                  name: "lucide:info",
                  size: "12",
                  class: "flash-detail-hint__icon"
                }), createVNode(_component_i18n_t, {
                  keypath: "flash-moment.flashDetail.readOnlyHint",
                  tag: "span",
                  scope: "global"
                }, {
                  link: withCtx(() => [createVNode(_component_NuxtLink, {
                    to: "/flash",
                    class: "flash-detail-hint__link"
                  }, {
                    default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("flash-moment.flashDetail.readOnlyHintLink")), 1)]),
                    _: 1
                  })]),
                  _: 1
                })]),
                createVNode(_component_FlashDetailNav, {
                  "prev-note": unref(prevNote),
                  "next-note": unref(nextNote)
                }, null, 8, ["prev-note", "next-note"])
              ], 64)) : (openBlock(), createBlock("div", {
                key: 3,
                class: "flash-detail-loading"
              }, [createVNode(_component_Icon, {
                name: "lucide:loader-2",
                size: "20",
                class: "flash-detail-loading__icon"
              }), createVNode("span", null, toDisplayString(_ctx.$t("flash-moment.flashDetail.loading")), 1)]))])];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonCustomScrollbar, {
            class: "flash-detail-body",
            "viewport-class": "flash-detail-viewport",
            primary: ""
          }, {
            default: withCtx(() => [createVNode("div", { class: "flash-detail-content" }, [unref(loadError) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
              key: 0,
              pending: unref(detailResult).pending.value,
              title: _ctx.$t("flash-moment.flashDetail.loadFailed"),
              description: _ctx.$t("flash-moment.flashDetail.loadFailedDesc"),
              onRetry: ($event) => unref(refreshNotes)()
            }, null, 8, [
              "pending",
              "title",
              "description",
              "onRetry"
            ])) : unref(loadFinished) && !unref(note) ? (openBlock(), createBlock(_component_CommonStateBlock, {
              key: 1,
              icon: "lucide:search-x",
              title: _ctx.$t("flash-moment.flashDetail.notFound"),
              description: _ctx.$t("flash-moment.flashDetail.notFoundDesc")
            }, {
              default: withCtx(() => [createVNode(_component_NuxtLink, {
                to: "/flash",
                class: "back-link"
              }, {
                default: withCtx(() => [createVNode(_component_Icon, {
                  name: "lucide:arrow-left",
                  size: "14"
                }), createTextVNode(" " + toDisplayString(_ctx.$t("flash-moment.flashDetail.back")), 1)]),
                _: 1
              })]),
              _: 1
            }, 8, ["title", "description"])) : unref(note) ? (openBlock(), createBlock(Fragment, { key: 2 }, [
              createVNode("article", { class: "flash-detail-card" }, [createVNode(_component_FlashNoteCard, {
                note: unref(note),
                "read-only": "",
                interactive: false
              }, null, 8, ["note"])]),
              createVNode("p", { class: "flash-detail-hint" }, [createVNode(_component_Icon, {
                name: "lucide:info",
                size: "12",
                class: "flash-detail-hint__icon"
              }), createVNode(_component_i18n_t, {
                keypath: "flash-moment.flashDetail.readOnlyHint",
                tag: "span",
                scope: "global"
              }, {
                link: withCtx(() => [createVNode(_component_NuxtLink, {
                  to: "/flash",
                  class: "flash-detail-hint__link"
                }, {
                  default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("flash-moment.flashDetail.readOnlyHintLink")), 1)]),
                  _: 1
                })]),
                _: 1
              })]),
              createVNode(_component_FlashDetailNav, {
                "prev-note": unref(prevNote),
                "next-note": unref(nextNote)
              }, null, 8, ["prev-note", "next-note"])
            ], 64)) : (openBlock(), createBlock("div", {
              key: 3,
              class: "flash-detail-loading"
            }, [createVNode(_component_Icon, {
              name: "lucide:loader-2",
              size: "20",
              class: "flash-detail-loading__icon"
            }), createVNode("span", null, toDisplayString(_ctx.$t("flash-moment.flashDetail.loading")), 1)]))])]),
            _: 1
          })];
        }),
        overlays: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) ; else return [];
        }),
        _: 1
      }, _parent));
    };
  }
});
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/flash/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = /* @__PURE__ */ _plugin_vue_export_helper_default(_id__vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1bdbf56a"]]);

export { _id__default as default };
//# sourceMappingURL=_id_-BljdqmJC.mjs.map
