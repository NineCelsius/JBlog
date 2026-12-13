import { M as usePublicReadData, af as mockPosts, m as fetchPostPage, h as useRuntimeConfig, _ as _plugin_vue_export_helper_default, av as useAppearanceSettings, s as ssrRenderList$1, x as components_default, a4 as renderList$1, k as useRoute, c as useRouter, o as onBeforeRouteLeave, aw as isNavigationFailure, ax as NavigationFailureType, L as useMotionPreference } from '../virtual/entry.mjs';
import { r as resolveScrollRoot } from './scrollRoot-CUX1I2dM.mjs';
import { T as ThemeComponent_default } from './ThemeComponent-B2167uAZ.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { u as useFooterExpand } from './useFooterExpand-MpgqetSj.mjs';
import { p as playElementEntrance, u as useEntranceMotion } from './useEntranceMotion-DKvIW9Cm.mjs';
import { ref, computed, watch, defineComponent, toRef, mergeProps, withCtx, unref, openBlock, createBlock, createCommentVNode, TransitionGroup, Fragment, toDisplayString, createVNode, Transition, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderClass } from 'vue/server-renderer';

var PostPaginationBar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PostPaginationBar",
  __ssrInlineRender: true,
  props: {
    currentPage: {},
    totalPages: {},
    pageList: {},
    visible: {
      type: Boolean,
      default: true
    }
  },
  emits: ["page"],
  setup(__props, { emit: __emit }) {
    const { isFooterExpanded } = useFooterExpand();
    const paginationBounce = ref(false);
    const { reducedMotion } = useMotionPreference();
    let bounceTimer;
    watch(isFooterExpanded, (expanded) => {
      if (expanded) {
        if (bounceTimer) clearTimeout(bounceTimer);
        paginationBounce.value = !reducedMotion.value;
        bounceTimer = setTimeout(() => {
          paginationBounce.value = false;
        }, 500);
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      if (__props.totalPages > 1 && __props.visible) {
        _push(`<nav${ssrRenderAttrs(mergeProps({
          "aria-label": _ctx.$t("article.list.paginationLabel"),
          class: ["pagination-bar", { "is-bounced": unref(paginationBounce) }]
        }, _attrs))} data-v-e2e845b5><button type="button"${ssrRenderAttr("aria-label", _ctx.$t("article.pagination.previous"))} class="pagination__btn"${ssrIncludeBooleanAttr(__props.currentPage <= 1) ? " disabled" : ""} data-v-e2e845b5>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:chevron-left",
          size: "16"
        }, null, _parent));
        _push(`</button><!--[-->`);
        ssrRenderList$1(__props.pageList, (page, index) => {
          _push(`<!--[-->`);
          if (page === "...") _push(`<span class="pagination__ellipsis" data-v-e2e845b5>...</span>`);
          else _push(`<button type="button"${ssrRenderAttr("aria-current", page === __props.currentPage ? "page" : void 0)} class="${ssrRenderClass([{ "pagination__page--active": page === __props.currentPage }, "pagination__btn pagination__page"])}" data-v-e2e845b5>${ssrInterpolate(page)}</button>`);
          _push(`<!--]-->`);
        });
        _push(`<!--]--><button type="button"${ssrRenderAttr("aria-label", _ctx.$t("article.pagination.next"))} class="pagination__btn"${ssrIncludeBooleanAttr(__props.currentPage >= __props.totalPages) ? " disabled" : ""} data-v-e2e845b5>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:chevron-right",
          size: "16"
        }, null, _parent));
        _push(`</button><span class="pagination__info" data-v-e2e845b5>${ssrInterpolate(__props.currentPage)} / ${ssrInterpolate(__props.totalPages)}</span></nav>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$1 = PostPaginationBar_vue_vue_type_script_setup_true_lang_default.setup;
PostPaginationBar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/blog/PostPaginationBar.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var PostPaginationBar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PostPaginationBar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e2e845b5"]]), { __name: "BlogPostPaginationBar" });
function usePostPageMotion(element, posts, displayMode) {
  const { contentTransitionName, contentTransitionDuration } = useAppearanceSettings();
  let stop;
  function cancel() {
    stop?.();
    stop = void 0;
  }
  const contentKey = computed(() => `${displayMode.value}:${posts.value.map((post) => post.id).join(",")}`);
  watch(contentKey, (_next, previous) => {
    cancel();
    if (!previous.startsWith("pagination:") || displayMode.value !== "pagination" || !posts.value.length) return;
    const target = element.value;
    const duration = contentTransitionDuration.value;
    if (!target || !duration || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    stop = playElementEntrance(target, () => {
      stop = void 0;
    }, {
      duration,
      distance: contentTransitionName.value === "content-fade" ? 0 : contentTransitionName.value === "content-soft" ? -6 : -8
    });
  }, { flush: "post" });
  watch([contentTransitionName, contentTransitionDuration], cancel, { flush: "sync" });
}
function usePostListPagination(options) {
  const pageSize = 15;
  const sentinelRef = ref(null);
  const currentPage = options.currentPage;
  const sourcePath = useRoute().path;
  let leavingTo;
  const router = useRouter();
  function onSourcePage() {
    return router.currentRoute.value.path === sourcePath;
  }
  onBeforeRouteLeave((to) => {
    leavingTo = to.fullPath;
    observer?.disconnect();
  });
  router.afterEach((to, from, failure) => {
    if (onSourcePage() && (!failure && to.path === sourcePath || to.fullPath === leavingTo && from.path === sourcePath && isNavigationFailure(failure, NavigationFailureType.aborted))) {
      leavingTo = void 0;
      pageRequested.value = false;
      observe();
    }
  });
  const pageRequested = ref(false);
  watch(options.pending, (pending) => {
    if (!pending) pageRequested.value = false;
  }, { flush: "sync" });
  watch(options.displayMode, () => {
    pageRequested.value = false;
  });
  const totalPages = computed(() => Math.max(1, Math.ceil(options.total.value / pageSize)));
  const hasMore = computed(() => currentPage.value * pageSize < options.total.value);
  const pageList = computed(() => {
    const total = totalPages.value;
    const current = currentPage.value;
    if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1);
    const pages = [1];
    if (current > 3) pages.push("...");
    for (let page = Math.max(2, current - 1); page <= Math.min(total - 1, current + 1); page += 1) pages.push(page);
    if (current < total - 2) pages.push("...");
    pages.push(total);
    return pages;
  });
  function goToPage(page) {
    if (leavingTo || !onSourcePage() || page < 1 || page > totalPages.value || page === currentPage.value) return;
    if (options.displayMode.value === "waterfall") {
      if (pageRequested.value || options.pending.value) return;
      pageRequested.value = true;
    }
    options.requestPage(page);
  }
  let observer = null;
  function observe() {
    observer?.disconnect();
    if (leavingTo || !onSourcePage() || options.displayMode.value !== "waterfall" || !sentinelRef.value || options.error.value) return;
    const viewport = options.scrollbarRef.value?.viewport;
    const root = viewport && viewport.scrollHeight > viewport.clientHeight + 1 ? viewport : null;
    observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting) && hasMore.value) goToPage(currentPage.value + 1);
    }, {
      root,
      rootMargin: "0px 0px 400px 0px"
    });
    observer.observe(sentinelRef.value);
  }
  return {
    filteredPosts: options.posts,
    displayedPosts: options.posts,
    displayCount: computed(() => options.posts.value.length),
    hasMore,
    showSpinner: options.pending,
    sentinelRef,
    currentPage,
    totalPages,
    pageList,
    goToPage
  };
}
function usePostListAnimation(displayCount) {
  const { enter, cancel } = useEntranceMotion();
  let prevCount = displayCount.value;
  watch(displayCount, (_new, old) => {
    prevCount = old;
  });
  function onItemEnter(el, done) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      done();
      return;
    }
    const htmlEl = el;
    const index = Number(htmlEl.dataset.index ?? 0);
    if (index < prevCount) {
      done();
      return;
    }
    const bounds = resolveScrollRoot(htmlEl.parentElement)?.getBoundingClientRect();
    const rect = htmlEl.getBoundingClientRect();
    if (rect.bottom <= Math.max(0, bounds?.top ?? 0) || rect.top >= Math.min(innerHeight, bounds?.bottom ?? innerHeight)) {
      done();
      return;
    }
    enter(el, done, {
      delay: Math.min(Math.max(0, index - prevCount) * 25, 150),
      distance: 8
    });
  }
  return {
    onItemEnter,
    onItemEnterCancelled: cancel
  };
}
var PostCardList_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PostCardList",
  __ssrInlineRender: true,
  props: {
    posts: {},
    activeTab: {},
    total: {},
    currentPage: {},
    pending: { type: Boolean },
    errorMessage: { default: "" },
    displayMode: { default: "waterfall" },
    selectedTag: { default: null },
    selectedCategory: { default: null }
  },
  emits: ["page", "retry"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const scrollbarRef = ref(null);
    const pageListRef = ref(null);
    usePostPageMotion(pageListRef, toRef(props, "posts"), toRef(props, "displayMode"));
    const { filteredPosts, displayedPosts, displayCount, hasMore, showSpinner, sentinelRef, currentPage, totalPages, pageList, goToPage } = usePostListPagination({
      posts: toRef(props, "posts"),
      total: toRef(props, "total"),
      currentPage: toRef(props, "currentPage"),
      pending: toRef(props, "pending"),
      error: toRef(props, "errorMessage"),
      requestPage: (page) => emit("page", page),
      displayMode: toRef(props, "displayMode"),
      scrollbarRef
    });
    const { onItemEnter, onItemEnterCancelled } = usePostListAnimation(displayCount);
    const { paginationAutoHide } = useAppearanceSettings();
    const paginationVisible = ref(true);
    let lastScrollTop = 0;
    function onViewportScroll() {
      if (!paginationAutoHide.value) return;
      const viewport = scrollbarRef.value?.viewport;
      if (!viewport) return;
      const { scrollTop } = viewport;
      if (scrollTop < lastScrollTop || scrollTop <= 10) paginationVisible.value = true;
      else if (scrollTop > lastScrollTop && scrollTop > 50) paginationVisible.value = false;
      lastScrollTop = scrollTop;
    }
    watch(paginationAutoHide, (enabled) => {
      if (!enabled) paginationVisible.value = true;
    });
    watch(() => scrollbarRef.value?.viewport, (viewport, oldViewport) => {
      oldViewport?.removeEventListener("scroll", onViewportScroll);
      viewport?.addEventListener("scroll", onViewportScroll, { passive: true });
    }, { immediate: true });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_ThemeComponent = ThemeComponent_default;
      const _component_Icon = components_default;
      const _component_BlogPostPaginationBar = PostPaginationBar_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "post-card-list-root" }, _attrs))} data-v-76c748be>`);
      if (__props.posts.length && (__props.pending || __props.errorMessage)) {
        _push(`<div class="post-list-feedback" data-v-76c748be>`);
        if (__props.pending) _push(`<p role="status" data-v-76c748be>${ssrInterpolate(_ctx.$t("article.list.loadingEllipsis"))}</p>`);
        else _push(ssrRenderComponent(_component_CommonRequestFeedback, {
          class: "post-list-feedback__error",
          compact: "",
          title: __props.errorMessage,
          description: _ctx.$t("article.list.keptPrevious"),
          onRetry: ($event) => _ctx.$emit("retry")
        }, null, _parent));
        _push(`</div>`);
      } else _push(`<!---->`);
      _push(ssrRenderComponent(_component_CommonCustomScrollbar, {
        ref_key: "scrollbarRef",
        ref: scrollbarRef,
        class: "main-content__body",
        "viewport-class": "post-list-viewport",
        "show-progress": __props.displayMode === "waterfall",
        "show-back-to-top": false,
        "aria-busy": __props.pending,
        primary: ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (!__props.posts.length && (__props.pending || __props.errorMessage)) _push2(ssrRenderComponent(_component_CommonRequestFeedback, {
              pending: __props.pending,
              title: __props.errorMessage || _ctx.$t("article.list.loading"),
              description: _ctx.$t("article.list.loadFailedDescription"),
              onRetry: ($event) => _ctx.$emit("retry")
            }, null, _parent2, _scopeId));
            else _push2(`<!---->`);
            if (__props.displayMode === "waterfall") {
              _push2(`<div${ssrRenderAttrs({
                class: "post-list",
                name: "post-enter",
                css: false
              })} data-v-76c748be>`);
              ssrRenderList$1(unref(displayedPosts), (post, index) => {
                _push2(ssrRenderComponent(_component_ThemeComponent, {
                  key: post.id,
                  name: "PostCard",
                  post,
                  "data-index": index,
                  priority: index < 2
                }, null, _parent2, _scopeId));
              });
              _push2(`</div>`);
            } else {
              _push2(`<div class="post-list" data-v-76c748be${_scopeId}><!--[-->`);
              ssrRenderList$1(unref(displayedPosts), (post, index) => {
                _push2(ssrRenderComponent(_component_ThemeComponent, {
                  key: post.id,
                  name: "PostCard",
                  post,
                  priority: index < 2
                }, null, _parent2, _scopeId));
              });
              _push2(`<!--]--></div>`);
            }
            if (!__props.pending && !__props.errorMessage && unref(filteredPosts).length === 0) _push2(`<p class="post-list__empty" data-v-76c748be${_scopeId}>${ssrInterpolate(_ctx.$t("article.list.empty"))}</p>`);
            else _push2(`<!---->`);
            if (__props.displayMode === "waterfall") {
              _push2(`<!--[-->`);
              if (unref(hasMore)) _push2(`<div class="post-list__sentinel" data-v-76c748be${_scopeId}></div>`);
              else _push2(`<!---->`);
              if (unref(hasMore) && unref(showSpinner)) {
                _push2(`<div class="post-list__loader" data-v-76c748be${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: "lucide:loader-2",
                  size: "20",
                  class: "post-list__spinner"
                }, null, _parent2, _scopeId));
                _push2(`<span class="post-list__loader-text" data-v-76c748be${_scopeId}>${ssrInterpolate(_ctx.$t("article.list.loadingMore"))}</span></div>`);
              } else _push2(`<!---->`);
              if (!unref(hasMore) && !__props.pending && !__props.errorMessage && unref(filteredPosts).length > 0) _push2(`<div class="post-list__end" data-v-76c748be${_scopeId}><span class="post-list__end-line" data-v-76c748be${_scopeId}></span><span class="post-list__end-text" data-v-76c748be${_scopeId}>${ssrInterpolate(_ctx.$t("article.list.end"))}</span><span class="post-list__end-line" data-v-76c748be${_scopeId}></span></div>`);
              else _push2(`<!---->`);
              _push2(`<!--]-->`);
            } else _push2(`<!---->`);
          } else return [
            !__props.posts.length && (__props.pending || __props.errorMessage) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
              key: 0,
              pending: __props.pending,
              title: __props.errorMessage || _ctx.$t("article.list.loading"),
              description: _ctx.$t("article.list.loadFailedDescription"),
              onRetry: ($event) => _ctx.$emit("retry")
            }, null, 8, [
              "pending",
              "title",
              "description",
              "onRetry"
            ])) : createCommentVNode("", true),
            __props.displayMode === "waterfall" ? (openBlock(), createBlock(TransitionGroup, {
              key: 1,
              tag: "div",
              class: "post-list",
              name: "post-enter",
              css: false,
              onEnter: unref(onItemEnter),
              onEnterCancelled: unref(onItemEnterCancelled)
            }, {
              default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList$1(unref(displayedPosts), (post, index) => {
                return openBlock(), createBlock(_component_ThemeComponent, {
                  key: post.id,
                  name: "PostCard",
                  post,
                  "data-index": index,
                  priority: index < 2
                }, null, 8, [
                  "post",
                  "data-index",
                  "priority"
                ]);
              }), 128))]),
              _: 1
            }, 8, ["onEnter", "onEnterCancelled"])) : (openBlock(), createBlock("div", {
              key: 2,
              ref_key: "pageListRef",
              ref: pageListRef,
              class: "post-list"
            }, [(openBlock(true), createBlock(Fragment, null, renderList$1(unref(displayedPosts), (post, index) => {
              return openBlock(), createBlock(_component_ThemeComponent, {
                key: post.id,
                name: "PostCard",
                post,
                priority: index < 2
              }, null, 8, ["post", "priority"]);
            }), 128))], 512)),
            !__props.pending && !__props.errorMessage && unref(filteredPosts).length === 0 ? (openBlock(), createBlock("p", {
              key: 3,
              class: "post-list__empty"
            }, toDisplayString(_ctx.$t("article.list.empty")), 1)) : createCommentVNode("", true),
            __props.displayMode === "waterfall" ? (openBlock(), createBlock(Fragment, { key: 4 }, [
              unref(hasMore) ? (openBlock(), createBlock("div", {
                key: 0,
                ref_key: "sentinelRef",
                ref: sentinelRef,
                class: "post-list__sentinel"
              }, null, 512)) : createCommentVNode("", true),
              createVNode(Transition, { name: "loader-fade" }, {
                default: withCtx(() => [unref(hasMore) && unref(showSpinner) ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "post-list__loader"
                }, [createVNode(_component_Icon, {
                  name: "lucide:loader-2",
                  size: "20",
                  class: "post-list__spinner"
                }), createVNode("span", { class: "post-list__loader-text" }, toDisplayString(_ctx.$t("article.list.loadingMore")), 1)])) : createCommentVNode("", true)]),
                _: 1
              }),
              createVNode(Transition, { name: "loader-fade" }, {
                default: withCtx(() => [!unref(hasMore) && !__props.pending && !__props.errorMessage && unref(filteredPosts).length > 0 ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "post-list__end"
                }, [
                  createVNode("span", { class: "post-list__end-line" }),
                  createVNode("span", { class: "post-list__end-text" }, toDisplayString(_ctx.$t("article.list.end")), 1),
                  createVNode("span", { class: "post-list__end-line" })
                ])) : createCommentVNode("", true)]),
                _: 1
              })
            ], 64)) : createCommentVNode("", true)
          ];
        }),
        _: 1
      }, _parent));
      if (__props.displayMode === "pagination") _push(ssrRenderComponent(_component_BlogPostPaginationBar, {
        "current-page": unref(currentPage),
        "total-pages": unref(totalPages),
        "page-list": unref(pageList),
        visible: unref(paginationVisible),
        onPage: unref(goToPage)
      }, null, _parent));
      else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup = PostCardList_vue_vue_type_script_setup_true_lang_default.setup;
PostCardList_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/blog/PostCardList.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PostCardList_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PostCardList_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-76c748be"]]), { __name: "BlogPostCardList" });
function text(value) {
  const first = Array.isArray(value) ? value[0] : value;
  return typeof first === "string" ? first.trim() : "";
}
function readPostListQuery(query) {
  const page = text(query.page);
  const mode = text(query.mode);
  return {
    page: /^\d+$/.test(page) ? Math.min(1e4, Math.max(1, Number(page))) : 1,
    tag: text(query.tag).slice(0, 80) || null,
    category: text(query.category).slice(0, 80) || null,
    mode: mode === "continuous" || mode === "waterfall" ? "waterfall" : "pagination"
  };
}
function writePostListQuery(state) {
  const query = {};
  if (state.page > 1) query.page = String(state.page);
  if (state.tag) query.tag = state.tag;
  if (state.category) query.category = state.category;
  if (state.mode === "waterfall") query.mode = "continuous";
  return query;
}
function isCanonicalPageParam(raw, page) {
  return page > 1 ? raw === String(page) : raw === void 0;
}
function postTagPath(name) {
  return `/tags/${encodeURIComponent(name)}`;
}
function postCategoryPath(name) {
  return `/categories/${encodeURIComponent(name)}`;
}
function resolvePostTaxonomy(kind, name, summary) {
  if (kind === "tag") {
    const tag = summary.tags.find((item) => item.label === name && item.count > 0);
    return tag ? {
      name: tag.label,
      tag: tag.slug,
      folder: null,
      path: postTagPath(tag.label)
    } : null;
  }
  const category = summary.categories.find((item) => item.name === name && item.count > 0);
  return category ? {
    name: category.name,
    tag: null,
    folder: category.name,
    path: postCategoryPath(category.name)
  } : null;
}
async function usePostList(options) {
  const config = useRuntimeConfig();
  const pageSize = 15;
  const accumulated = ref([]);
  const total = ref(0);
  const filters = computed(() => ({
    tag: options.selectedTag.value || void 0,
    folder: options.selectedCategory.value || void 0
  }));
  const scopeKey = computed(() => JSON.stringify({
    ...filters.value,
    mode: options.displayMode.value
  }));
  const pages = /* @__PURE__ */ new Map();
  let acceptedPage = 0, acceptedScope = "", prefixReadAt = 0;
  watch([filters, options.displayMode], () => {
    if (options.resetOnScopeChange !== false) options.page.value = 1;
    pages.clear();
  }, { flush: "sync" });
  const result = usePublicReadData(options.key ?? "post-list", async (_app, { signal }) => {
    const query = {
      ...filters.value,
      page: options.page.value,
      pageSize
    };
    const requestedScope = scopeKey.value;
    const startedAt = Date.now();
    const continuous = options.displayMode.value === "waterfall";
    const appending = continuous && acceptedScope === requestedScope && query.page === acceptedPage + 1 && acceptedPage > 0 && startedAt - prefixReadAt < 3e4 && Array.from({ length: acceptedPage }, (_, index) => index + 1).every((page) => pages.has(page));
    const chunks = appending ? new Map([...pages.entries()].filter(([page]) => page <= query.page)) : /* @__PURE__ */ new Map();
    let knownTotal = chunks.size ? total.value : null;
    for (let page = continuous ? 1 : query.page; page <= query.page; page++) {
      if (signal.aborted) throw new DOMException("\u8BF7\u6C42\u5DF2\u88AB\u66FF\u6362", "AbortError");
      if (continuous && knownTotal !== null && page > Math.max(1, Math.ceil(knownTotal / pageSize))) break;
      if (chunks.has(page) && page !== query.page) continue;
      let value;
      if (config.public.postUseMockRepo !== false) {
        const filtered = mockPosts.filter((post) => (!query.tag || post.tags.some((tag) => tag.label === query.tag)) && (!query.folder || post.folder === query.folder));
        value = {
          items: filtered.slice((page - 1) * pageSize, page * pageSize),
          total: filtered.length,
          page,
          pageSize
        };
      } else value = await fetchPostPage(config.public.apiBaseUrl, {
        ...query,
        page
      }, signal);
      knownTotal = value.total;
      chunks.set(page, value.items);
    }
    return {
      items: chunks.get(query.page) ?? [],
      total: knownTotal ?? 0,
      page: query.page,
      pageSize,
      scopeKey: requestedScope,
      prefixReadAt: appending ? prefixReadAt : startedAt,
      chunks: [...chunks.entries()].sort(([a], [b]) => a - b).map(([page, items]) => ({
        page,
        items
      }))
    };
  }, {
    domain: "posts",
    query: () => ({
      ...filters.value,
      page: options.page.value,
      pageSize,
      mode: options.displayMode.value
    }),
    readAt: (value) => value.prefixReadAt ?? Date.now()
  });
  watch(result.generation, () => {
    pages.clear();
    acceptedPage = 0;
    acceptedScope = "";
    prefixReadAt = 0;
    accumulated.value = [];
    total.value = 0;
  }, { flush: "sync" });
  watch([
    filters,
    options.page,
    options.displayMode
  ], () => result.reload());
  function acceptPage(value) {
    if (!value || value.scopeKey !== scopeKey.value || value.page !== options.page.value) return;
    total.value = value.total;
    acceptedPage = value.page;
    acceptedScope = value.scopeKey;
    prefixReadAt = value.prefixReadAt ?? Date.now();
    pages.clear();
    for (const chunk of value.chunks) pages.set(chunk.page, chunk.items);
    const ordered = [...pages.entries()].sort(([a], [b]) => a - b).flatMap(([, items]) => items);
    accumulated.value = [...new Map(ordered.map((post) => [post.id, post])).values()];
  }
  watch(result.data, acceptPage, { immediate: true });
  await result;
  if (result.data.value && (result.data.value.scopeKey !== scopeKey.value || result.data.value.page !== options.page.value)) await result.reload();
  acceptPage(result.data.value);
  return {
    posts: computed(() => accumulated.value),
    total: computed(() => total.value),
    pending: result.pending,
    error: result.error,
    refresh: result.refresh,
    pageSize
  };
}

export { PostCardList_default as P, resolvePostTaxonomy as a, postCategoryPath as b, isCanonicalPageParam as i, postTagPath as p, readPostListQuery as r, usePostList as u, writePostListQuery as w };
//# sourceMappingURL=usePostList-VM8YIvCB.mjs.map
