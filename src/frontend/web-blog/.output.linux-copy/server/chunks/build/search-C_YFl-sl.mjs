import { _ as _plugin_vue_export_helper_default, k as useRoute, c as useRouter, u as useI18n, w as usePageSeo, s as ssrRenderList$1, N as NuxtLink, a4 as renderList$1, d as useNuxtApp, f as useState, l as useMomentRepository, h as useRuntimeConfig, m as fetchPostPage, x as components_default, a9 as articlePath, $ as $fetch } from '../virtual/entry.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { u as useGalleryRepository } from './useGalleryRepository-DPwTjWK_.mjs';
import { u as useLinkRepository } from './useLinkRepository-CDa85Vfc.mjs';
import { u as useProjectRepository } from './useProjectRepository-DtEeXT-v.mjs';
import { P as PageFrame_default } from './PageFrame-DQ7VBdN0.mjs';
import { P as PageHeader_default } from './PageHeader-BBJkjLrt.mjs';
import { u as useFlashRepository } from './useFlashRepository-BuOn7jTu.mjs';
import { S as SearchHighlight_default } from './SearchHighlight-DEAyrB9L.mjs';
import { defineComponent, computed, ref, useId, watch, mergeProps, withCtx, unref, createTextVNode, toDisplayString, createVNode, withModifiers, withDirectives, isRef, vModelText, openBlock, createBlock, Fragment, createCommentVNode, onScopeDispose, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderAttrs } from 'vue/server-renderer';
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
import './editor-SnOybEGj.mjs';
import './types-CCCK7fzJ.mjs';
import './apiError-ow5lDKtu.mjs';
import './splitHighlight-C44qmKKN.mjs';

var searchTypes = [
  "post",
  "project",
  "link",
  "gallery",
  "flash",
  "moment"
];
var searchTypeLabelKeys = {
  all: "article.search.types.all",
  post: "article.search.types.post",
  project: "article.search.types.project",
  link: "article.search.types.link",
  gallery: "article.search.types.gallery",
  flash: "article.search.types.flash",
  moment: "article.search.types.moment"
};
function searchTypeLabel(type, t) {
  const key = searchTypeLabelKeys[type];
  return key ? t(key) : type;
}
function searchScope(value) {
  return typeof value === "string" && searchTypes.includes(value) ? value : "all";
}
function searchPage(value) {
  const page = typeof value === "string" || typeof value === "number" ? Number(value) : 1;
  return Number.isInteger(page) && page >= 1 ? Math.min(page, 1e4) : 1;
}
function searchLocation(query, type = "all", page = 1) {
  return {
    path: "/search",
    query: {
      ...query.trim() ? { q: query.trim().slice(0, 200) } : {},
      ...type !== "all" ? { type } : {},
      ...type !== "all" && page > 1 ? { page: String(page) } : {}
    }
  };
}
var PageResultItem_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PageResultItem",
  __ssrInlineRender: true,
  props: {
    item: {},
    keyword: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_NuxtLink = NuxtLink;
      _push(`<li${ssrRenderAttrs(_attrs)} data-v-7e45e342>`);
      if (__props.item.type === "link") {
        _push(`<a${ssrRenderAttr("href", __props.item.url)} target="_blank" rel="noopener noreferrer" data-search-result data-v-7e45e342>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: __props.item.icon,
          "aria-hidden": "true"
        }, null, _parent));
        _push(ssrRenderComponent(SearchHighlight_default, {
          text: __props.item.title,
          keyword: __props.keyword
        }, null, _parent));
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:external-link",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`<span class="sr-only" data-v-7e45e342>${ssrInterpolate(_ctx.$t("article.search.newTab"))}</span></a>`);
      } else _push(ssrRenderComponent(_component_NuxtLink, {
        to: __props.item.url,
        "data-search-result": ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: __props.item.icon,
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(SearchHighlight_default, {
              text: __props.item.title,
              keyword: __props.keyword
            }, null, _parent2, _scopeId));
          } else return [createVNode(_component_Icon, {
            name: __props.item.icon,
            "aria-hidden": "true"
          }, null, 8, ["name"]), createVNode(SearchHighlight_default, {
            text: __props.item.title,
            keyword: __props.keyword
          }, null, 8, ["text", "keyword"])];
        }),
        _: 1
      }, _parent));
      _push(`<p data-v-7e45e342>`);
      _push(ssrRenderComponent(SearchHighlight_default, {
        text: __props.item.description,
        keyword: __props.keyword
      }, null, _parent));
      _push(`</p></li>`);
    };
  }
});
var _sfc_setup$3 = PageResultItem_vue_vue_type_script_setup_true_lang_default.setup;
PageResultItem_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/search/PageResultItem.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var PageResultItem_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PageResultItem_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-7e45e342"]]), { __name: "SearchPageResultItem" });
var PageResultGroup_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PageResultGroup",
  __ssrInlineRender: true,
  props: {
    group: {},
    activeType: {},
    keyword: {}
  },
  setup(__props) {
    const { t } = useI18n();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      const _component_SearchPageResultItem = PageResultItem_default;
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "search-page__group",
        "data-search-type": __props.group.type
      }, _attrs))} data-v-1b723a36><header data-v-1b723a36><h2 data-v-1b723a36>${ssrInterpolate(unref(searchTypeLabel)(__props.group.type, unref(t)))}</h2>`);
      if (__props.group.total !== null) _push(`<span data-v-1b723a36>${ssrInterpolate(_ctx.$t("article.search.itemCount", { count: __props.group.total }, __props.group.total))}</span>`);
      else _push(`<!---->`);
      if (__props.activeType === "all" && __props.group.total !== null && __props.group.total > __props.group.items.length) _push(ssrRenderComponent(_component_NuxtLink, { to: unref(searchLocation)(__props.keyword, __props.group.type) }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(_ctx.$t("article.search.viewAll", { type: unref(searchTypeLabel)(__props.group.type, unref(t)) }))}`);
          else return [createTextVNode(toDisplayString(_ctx.$t("article.search.viewAll", { type: unref(searchTypeLabel)(__props.group.type, unref(t)) })), 1)];
        }),
        _: 1
      }, _parent));
      else _push(`<!---->`);
      _push(`</header>`);
      if (__props.group.unavailable) _push(`<p role="status" data-v-1b723a36>${ssrInterpolate(_ctx.$t("article.search.sourceUnavailable"))}</p>`);
      else if (!__props.group.items.length) _push(`<p data-v-1b723a36>${ssrInterpolate(_ctx.$t("article.search.noResults"))}</p>`);
      else {
        _push(`<ul data-v-1b723a36><!--[-->`);
        ssrRenderList$1(__props.group.items, (item) => {
          _push(ssrRenderComponent(_component_SearchPageResultItem, {
            key: item.id,
            item,
            keyword: __props.keyword
          }, null, _parent));
        });
        _push(`<!--]--></ul>`);
      }
      _push(`</section>`);
    };
  }
});
var _sfc_setup$2 = PageResultGroup_vue_vue_type_script_setup_true_lang_default.setup;
PageResultGroup_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/search/PageResultGroup.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var PageResultGroup_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PageResultGroup_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1b723a36"]]), { __name: "SearchPageResultGroup" });
var PagePagination_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PagePagination",
  __ssrInlineRender: true,
  props: {
    keyword: {},
    type: {},
    page: {},
    total: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      _push(`<nav${ssrRenderAttrs(mergeProps({
        class: "search-page__pagination",
        "aria-label": _ctx.$t("article.search.paginationLabel")
      }, _attrs))} data-v-08dbe711>`);
      if (__props.page > 1) _push(ssrRenderComponent(_component_NuxtLink, { to: unref(searchLocation)(__props.keyword, __props.type, __props.page - 1) }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(_ctx.$t("article.pagination.previous"))}`);
          else return [createTextVNode(toDisplayString(_ctx.$t("article.pagination.previous")), 1)];
        }),
        _: 1
      }, _parent));
      else _push(`<!---->`);
      _push(`<span role="status" data-v-08dbe711>${ssrInterpolate(_ctx.$t("article.search.pageStatus", {
        page: __props.page,
        total: __props.total
      }, __props.total))}</span>`);
      if (__props.page * unref(10) < __props.total) _push(ssrRenderComponent(_component_NuxtLink, { to: unref(searchLocation)(__props.keyword, __props.type, __props.page + 1) }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(_ctx.$t("article.pagination.next"))}`);
          else return [createTextVNode(toDisplayString(_ctx.$t("article.pagination.next")), 1)];
        }),
        _: 1
      }, _parent));
      else _push(`<!---->`);
      _push(`</nav>`);
    };
  }
});
var _sfc_setup$1 = PagePagination_vue_vue_type_script_setup_true_lang_default.setup;
PagePagination_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/search/PagePagination.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var PagePagination_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PagePagination_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-08dbe711"]]), { __name: "SearchPagePagination" });
async function fetchFlashSearchPage(base, q, page, pageSize, signal) {
  const result = await $fetch(base.replace(/\/$/, "") + "/flashes/search", {
    query: {
      q,
      page,
      pageSize
    },
    signal,
    timeout: 1e4,
    retry: 0
  });
  if (result.code !== 0) throw new Error("\u95EA\u5FF5\u68C0\u7D22\u5931\u8D25");
  return result.data;
}
function indexOfIgnoreCase(text2, keyword) {
  const needle = keyword.toLowerCase();
  const lower = text2.toLowerCase();
  if (lower.length === text2.length) return lower.indexOf(needle);
  for (let index = 0; index + keyword.length <= text2.length; index++) if (text2.slice(index, index + keyword.length).toLowerCase() === needle) return index;
  return -1;
}
var isLowSurrogate = (code) => code >= 56320 && code <= 57343;
function sliceAround(text2, range) {
  let start = Math.max(0, range.index - range.before);
  let end = Math.min(text2.length, range.index + range.length + range.after);
  if (start > 0 && isLowSurrogate(text2.charCodeAt(start))) start -= 1;
  if (end < text2.length && isLowSurrogate(text2.charCodeAt(end))) end += 1;
  return {
    start,
    end,
    text: text2.slice(start, end)
  };
}
function markdownToPlain(markdown) {
  return markdown.replace(/```[^\n]*/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\]\([^)\s]*\)/g, "").replace(/^[^\s([]*\)/, "").replace(/<\/?[a-z][^>]*>/gi, " ").replace(/^\s{0,3}(?:#{1,6}\s+|>\s?|[-*+]\s+(?:\[[ xX]\]\s+)?|\d+[.)]\s+)/gm, "").replace(/(\*\*|__|~~|`)/g, "").replace(/\s+/g, " ").trim();
}
function buildExcerpt(source, keyword) {
  const term = keyword.trim();
  if (!source || !term) return null;
  const plain = markdownToPlain(source);
  const index = indexOfIgnoreCase(plain, term);
  if (index < 0) return null;
  const window = sliceAround(plain, {
    index,
    length: term.length,
    before: 30,
    after: 70
  });
  return (window.start > 0 ? "\u2026" : "") + window.text.trim() + (window.end < plain.length ? "\u2026" : "");
}
var text = (value) => value.replace(/\s+/g, " ").trim();
function searchItem(value) {
  return {
    ...value,
    id: String(value.id),
    title: text(value.title).slice(0, 100),
    description: text(value.description).slice(0, 200)
  };
}
function postDescription(post, keyword) {
  return post.contentMatch && buildExcerpt(post.contentMatch, keyword) || post.summary;
}
function noteDescription(content, keyword) {
  return buildExcerpt(content, keyword) ?? content;
}
function postResult(post, keyword) {
  return searchItem({
    type: "post",
    id: post.id,
    title: post.title,
    description: postDescription(post, keyword),
    url: articlePath(post),
    icon: "lucide:file-text"
  });
}
async function readPosts(context, request) {
  const { keyword, page, pageSize } = request;
  if (context.postMock) {
    const [{ mockPosts }, { default: Fuse }] = await Promise.all([import('../virtual/entry.mjs').then(function (n) { return n.b0; }).then((n) => n.o), import('fuse.js')]);
    const matches = new Fuse(mockPosts, {
      keys: ["title", "summary"],
      threshold: 0.4
    }).search(keyword);
    return {
      total: matches.length,
      items: matches.slice((page - 1) * pageSize, page * pageSize).map(({ item }) => postResult(item, keyword))
    };
  }
  const value = await fetchPostPage(context.apiBaseUrl, {
    search: keyword,
    page,
    pageSize
  }, request.signal);
  return {
    total: value.total,
    items: value.items.map((post) => postResult(post, keyword))
  };
}
async function readMockFlashes(context, request) {
  const { keyword, page, pageSize } = request;
  const lower = keyword.toLocaleLowerCase();
  const matches = (await (context.flashes.listPublic?.() ?? context.flashes.list("tixxin"))).filter((note) => !note.isDraft && !note.isArchived && (note.content.toLocaleLowerCase().includes(lower) || note.tags.some((tag) => tag.toLocaleLowerCase().includes(lower)))).sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id.localeCompare(a.id));
  return {
    total: matches.length,
    items: matches.slice((page - 1) * pageSize, page * pageSize).map((note) => flashResult(note, keyword))
  };
}
function flashResult(note, keyword) {
  return searchItem({
    type: "flash",
    id: note.id,
    title: note.content,
    description: noteDescription(note.content, keyword),
    url: "/flash/" + encodeURIComponent(note.id),
    icon: "lucide:lightbulb"
  });
}
async function readFlashes(context, request) {
  if (context.mock) return readMockFlashes(context, request);
  const { keyword, page, pageSize, signal } = request;
  const value = await fetchFlashSearchPage(context.apiBaseUrl, keyword, page, pageSize, signal);
  return {
    total: value.total,
    items: value.items.map((note) => flashResult(note, keyword))
  };
}
async function readCollections(context, request) {
  const { source, keyword, page, pageSize, signal } = request;
  const paging = {
    q: keyword,
    page,
    pageSize
  };
  if (source === "project") {
    const value2 = await context.projects.list(paging, signal);
    return {
      total: value2.total,
      items: value2.items.map((project) => searchItem({
        type: source,
        id: project.id,
        title: project.title,
        description: project.description,
        url: "/projects?project=" + project.id,
        icon: "lucide:layers"
      }))
    };
  }
  if (source === "link") {
    const value2 = await context.links.list(paging, signal);
    return {
      total: value2.total,
      items: value2.items.map((link) => searchItem({
        type: source,
        id: link.id,
        title: link.name,
        description: link.description,
        url: link.url,
        icon: "lucide:link"
      }))
    };
  }
  const value = await context.gallery.list(paging, signal);
  return {
    total: value.total,
    items: value.items.map((photo) => searchItem({
      type: "gallery",
      id: photo.id,
      title: photo.title,
      description: photo.description || photo.category,
      url: "/gallery?photo=" + photo.id,
      icon: "lucide:images"
    }))
  };
}
async function readMoments(context, request) {
  const { keyword, page, pageSize, signal } = request;
  const value = await context.moments.list({
    q: keyword,
    page,
    pageSize
  }, signal);
  return {
    total: value.total,
    items: value.items.map((moment) => searchItem({
      type: "moment",
      id: moment.id,
      title: moment.content,
      description: noteDescription(moment.content, keyword),
      url: "/moments/" + encodeURIComponent(moment.id),
      icon: "lucide:messages-square"
    }))
  };
}
function readSearchSource(context, request) {
  if (request.source === "post") return readPosts(context, request);
  if (request.source === "flash") return readFlashes(context, request);
  if (request.source === "moment") return readMoments(context, request);
  return readCollections(context, request);
}
function useSearch(options = {}) {
  const config = useRuntimeConfig();
  const { t } = useNuxtApp().$i18n;
  const selection = options.remember ? useState("search-dialog-selection", () => ({
    query: "",
    type: "all",
    page: 1
  })) : ref({
    query: "",
    type: "all",
    page: 1
  });
  const query = computed({
    get: () => selection.value.query,
    set: (value) => {
      selection.value.query = value;
    }
  });
  const type = computed({
    get: () => selection.value.type,
    set: (value) => {
      selection.value.type = value;
    }
  });
  const page = computed({
    get: () => selection.value.page,
    set: (value) => {
      selection.value.page = value;
    }
  });
  const groups = ref([]);
  const results = computed(() => groups.value.flatMap((group) => group.items));
  const total = computed(() => groups.value.length && groups.value.every((group) => group.total !== null) ? groups.value.reduce((sum, group) => sum + group.total, 0) : null);
  const isSearching = ref(false), error = ref("");
  let version = 0, controller, alive = true;
  const context = {
    apiBaseUrl: config.public.apiBaseUrl,
    postMock: config.public.postUseMockRepo !== false,
    mock: config.public.useMockRepo !== false,
    projects: useProjectRepository(),
    links: useLinkRepository(),
    gallery: useGalleryRepository(),
    moments: useMomentRepository(),
    flashes: useFlashRepository()
  };
  function cancel() {
    version++;
    controller?.abort();
    isSearching.value = false;
  }
  async function search(q, scope = type.value, requestedPage = page.value) {
    const requestVersion = ++version;
    controller?.abort();
    query.value = q;
    type.value = searchScope(scope);
    page.value = type.value === "all" ? 1 : searchPage(requestedPage);
    error.value = "";
    if (!q.trim()) {
      groups.value = [];
      isSearching.value = false;
      return;
    }
    isSearching.value = true;
    controller = new AbortController();
    const keyword = q.trim().slice(0, 200), currentType = type.value, currentPage = page.value;
    const sources = currentType === "all" ? [...searchTypes] : [currentType];
    const pageSize = currentType === "all" ? 3 : 10;
    const owns = () => alive && requestVersion === version && query.value === q && type.value === currentType && page.value === currentPage;
    try {
      const responses = await Promise.allSettled(sources.map((source) => readSearchSource(context, {
        source,
        keyword,
        page: currentPage,
        pageSize,
        signal: controller.signal
      })));
      if (!owns()) return;
      groups.value = responses.map((response, index) => ({
        type: sources[index],
        items: response.status === "fulfilled" ? response.value.items : [],
        total: response.status === "fulfilled" ? response.value.total : null,
        unavailable: response.status === "rejected"
      }));
      const unavailable = groups.value.filter((group) => group.unavailable).map((group) => searchTypeLabel(group.type, t));
      error.value = unavailable.length ? t("article.search.unavailable", { types: unavailable.join(t("article.search.listSeparator")) }) + (results.value.length ? t("article.search.othersAvailable") : "") : "";
    } finally {
      if (owns()) isSearching.value = false;
    }
  }
  onScopeDispose(() => {
    alive = false;
    cancel();
  });
  return {
    query,
    type,
    page,
    groups,
    results,
    total,
    isSearching,
    error,
    search,
    cancel
  };
}
function useSearchPageKeyboard(options) {
  const { inputRef, resultListRef, keyword, activeQuery, isSearching } = options;
  function resultLinks() {
    return Array.from(resultListRef.value?.querySelectorAll("a[data-search-result]") ?? []);
  }
  function isResultArrow(event) {
    return !event.isComposing && event.keyCode !== 229 && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey && (event.key === "ArrowDown" || event.key === "ArrowUp");
  }
  function focusResult(link) {
    if (!link) return;
    link.focus({ preventScroll: true });
    link.scrollIntoView({
      block: "nearest",
      behavior: "instant"
    });
  }
  function onInputKeydown(event) {
    if (!isResultArrow(event) || isSearching.value || keyword.value.trim() !== activeQuery.value.trim()) return;
    const links = resultLinks();
    if (!links.length) return;
    event.preventDefault();
    focusResult(event.key === "ArrowDown" ? links[0] : links.at(-1));
  }
  function onResultKeydown(event) {
    if (!isResultArrow(event) || isSearching.value) return;
    const target = event.target instanceof Element ? event.target.closest("a[data-search-result]") : null;
    const links = resultLinks();
    const index = links.findIndex((link) => link === target);
    if (index < 0) return;
    event.preventDefault();
    focusResult(links[(index + (event.key === "ArrowDown" ? 1 : -1) + links.length) % links.length]);
  }
  function restoreFocusToInput() {
    if (resultListRef.value?.contains((void 0).activeElement)) inputRef.value?.focus({ preventScroll: true });
  }
  return {
    onInputKeydown,
    onResultKeydown,
    restoreFocusToInput
  };
}
var search_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "search",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute(), router = useRouter();
    const activeQuery = computed(() => typeof route.query.q === "string" ? route.query.q.slice(0, 200) : "");
    const activeType = computed(() => searchScope(route.query.type));
    const activePage = computed(() => activeType.value === "all" ? 1 : searchPage(route.query.page));
    const keyword = ref(activeQuery.value), mounted = ref(false);
    const inputRef = ref(null);
    const resultListRef = ref(null);
    const keyboardHintId = useId();
    const { groups, total, isSearching, error, search, cancel } = useSearch();
    const { t } = useI18n();
    const searchScopes = Object.keys(searchTypeLabelKeys);
    usePageSeo({
      title: () => t("article.search.title"),
      robots: "noindex, follow",
      description: () => t("article.search.seoDescription")
    });
    const { onInputKeydown, onResultKeydown, restoreFocusToInput } = useSearchPageKeyboard({
      inputRef,
      resultListRef,
      keyword,
      activeQuery,
      isSearching
    });
    function submit() {
      const location = searchLocation(keyword.value, activeType.value);
      if (router.resolve(location).fullPath === route.fullPath) refresh();
      else router.push(location);
    }
    async function refresh() {
      const path = route.fullPath;
      restoreFocusToInput();
      await search(activeQuery.value, activeType.value, activePage.value);
      if (route.fullPath !== path || error.value || total.value === null || activeType.value === "all") return;
      const lastPage = Math.max(1, Math.ceil(total.value / 10));
      if (activePage.value > lastPage) await router.replace(searchLocation(activeQuery.value, activeType.value, lastPage));
    }
    watch(() => route.fullPath, () => {
      if (route.path !== "/search") {
        cancel();
        return;
      }
      keyword.value = activeQuery.value;
      if (mounted.value) refresh();
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonPageFrame = PageFrame_default;
      const _component_CommonPageHeader = PageHeader_default;
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_NuxtLink = NuxtLink;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_SearchPageResultGroup = PageResultGroup_default;
      const _component_SearchPagePagination = PagePagination_default;
      _push(ssrRenderComponent(_component_CommonPageFrame, mergeProps({
        class: "main-inner",
        "header-key": "search"
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonPageHeader, {
            title: _ctx.$t("article.search.title"),
            subtitle: _ctx.$t("article.search.subtitle"),
            icon: "lucide:search"
          }, null, _parent2, _scopeId));
          else return [createVNode(_component_CommonPageHeader, {
            title: _ctx.$t("article.search.title"),
            subtitle: _ctx.$t("article.search.subtitle"),
            icon: "lucide:search"
          }, null, 8, ["title", "subtitle"])];
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonCustomScrollbar, {
            class: "search-page",
            "viewport-class": "search-page__viewport",
            primary: ""
          }, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<form class="search-page__form" data-v-fde70253${_scopeId2}><input${ssrRenderAttr("value", unref(keyword))} type="search"${ssrRenderAttr("aria-label", _ctx.$t("article.search.inputLabel"))}${ssrRenderAttr("placeholder", _ctx.$t("article.search.placeholder"))} maxlength="200"${ssrRenderAttr("aria-describedby", unref(keyboardHintId))} data-v-fde70253${_scopeId2}><button type="submit" data-v-fde70253${_scopeId2}>${ssrInterpolate(_ctx.$t("article.search.submit"))}</button></form><nav class="search-page__types"${ssrRenderAttr("aria-label", _ctx.$t("article.search.typesLabel"))} data-v-fde70253${_scopeId2}><!--[-->`);
                ssrRenderList$1(unref(searchScopes), (scope) => {
                  _push3(ssrRenderComponent(_component_NuxtLink, {
                    key: scope,
                    to: unref(searchLocation)(unref(activeQuery), scope),
                    "aria-current": unref(activeType) === scope ? "page" : void 0
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) _push4(`${ssrInterpolate(unref(searchTypeLabel)(scope, unref(t)))}`);
                      else return [createTextVNode(toDisplayString(unref(searchTypeLabel)(scope, unref(t))), 1)];
                    }),
                    _: 2
                  }, _parent3, _scopeId2));
                });
                _push3(`<!--]--></nav><p class="search-page__scope" data-v-fde70253${_scopeId2}>${ssrInterpolate(_ctx.$t("article.search.scope"))}</p><p${ssrRenderAttr("id", unref(keyboardHintId))} class="search-page__keyboard" data-v-fde70253${_scopeId2}>${ssrInterpolate(_ctx.$t("article.search.keyboardHint"))}</p>`);
                if (!unref(activeQuery).trim()) _push3(`<p data-v-fde70253${_scopeId2}>${ssrInterpolate(_ctx.$t("article.search.emptyQuery"))}</p>`);
                else {
                  _push3(`<!--[-->`);
                  if (!unref(mounted) || unref(isSearching) || unref(error)) _push3(ssrRenderComponent(_component_CommonRequestFeedback, {
                    pending: !unref(mounted) || unref(isSearching),
                    compact: unref(groups).length > 0,
                    title: _ctx.$t("article.search.loadFailed"),
                    description: unref(error) || void 0,
                    onRetry: refresh
                  }, null, _parent3, _scopeId2));
                  else _push3(`<!---->`);
                  if (unref(mounted) && !unref(isSearching)) {
                    _push3(`<div data-v-fde70253${_scopeId2}>`);
                    if (unref(activeType) === "all") _push3(`<p data-v-fde70253${_scopeId2}>${ssrInterpolate(_ctx.$t("article.search.previewHint", { count: unref(3) }))}</p>`);
                    else _push3(`<!---->`);
                    _push3(`<!--[-->`);
                    ssrRenderList$1(unref(groups), (group) => {
                      _push3(ssrRenderComponent(_component_SearchPageResultGroup, {
                        key: group.type,
                        group,
                        "active-type": unref(activeType),
                        keyword: unref(activeQuery)
                      }, null, _parent3, _scopeId2));
                    });
                    _push3(`<!--]--></div>`);
                  } else _push3(`<!---->`);
                  if (!unref(isSearching) && unref(activeType) !== "all" && unref(total) !== null && (unref(total) > unref(10) || unref(activePage) > 1)) _push3(ssrRenderComponent(_component_SearchPagePagination, {
                    keyword: unref(activeQuery),
                    type: unref(activeType),
                    page: unref(activePage),
                    total: unref(total)
                  }, null, _parent3, _scopeId2));
                  else _push3(`<!---->`);
                  _push3(`<!--]-->`);
                }
              } else return [
                createVNode("form", {
                  class: "search-page__form",
                  onSubmit: withModifiers(submit, ["prevent"])
                }, [withDirectives(createVNode("input", {
                  ref_key: "inputRef",
                  ref: inputRef,
                  "onUpdate:modelValue": ($event) => isRef(keyword) ? keyword.value = $event : null,
                  type: "search",
                  "aria-label": _ctx.$t("article.search.inputLabel"),
                  placeholder: _ctx.$t("article.search.placeholder"),
                  maxlength: "200",
                  "aria-describedby": unref(keyboardHintId),
                  onKeydown: unref(onInputKeydown)
                }, null, 40, [
                  "onUpdate:modelValue",
                  "aria-label",
                  "placeholder",
                  "aria-describedby",
                  "onKeydown"
                ]), [[vModelText, unref(keyword)]]), createVNode("button", { type: "submit" }, toDisplayString(_ctx.$t("article.search.submit")), 1)], 32),
                createVNode("nav", {
                  class: "search-page__types",
                  "aria-label": _ctx.$t("article.search.typesLabel")
                }, [(openBlock(true), createBlock(Fragment, null, renderList$1(unref(searchScopes), (scope) => {
                  return openBlock(), createBlock(_component_NuxtLink, {
                    key: scope,
                    to: unref(searchLocation)(unref(activeQuery), scope),
                    "aria-current": unref(activeType) === scope ? "page" : void 0
                  }, {
                    default: withCtx(() => [createTextVNode(toDisplayString(unref(searchTypeLabel)(scope, unref(t))), 1)]),
                    _: 2
                  }, 1032, ["to", "aria-current"]);
                }), 128))], 8, ["aria-label"]),
                createVNode("p", { class: "search-page__scope" }, toDisplayString(_ctx.$t("article.search.scope")), 1),
                createVNode("p", {
                  id: unref(keyboardHintId),
                  class: "search-page__keyboard"
                }, toDisplayString(_ctx.$t("article.search.keyboardHint")), 9, ["id"]),
                !unref(activeQuery).trim() ? (openBlock(), createBlock("p", { key: 0 }, toDisplayString(_ctx.$t("article.search.emptyQuery")), 1)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                  !unref(mounted) || unref(isSearching) || unref(error) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                    key: 0,
                    pending: !unref(mounted) || unref(isSearching),
                    compact: unref(groups).length > 0,
                    title: _ctx.$t("article.search.loadFailed"),
                    description: unref(error) || void 0,
                    onRetry: refresh
                  }, null, 8, [
                    "pending",
                    "compact",
                    "title",
                    "description"
                  ])) : createCommentVNode("", true),
                  unref(mounted) && !unref(isSearching) ? (openBlock(), createBlock("div", {
                    key: 1,
                    ref_key: "resultListRef",
                    ref: resultListRef,
                    onKeydown: unref(onResultKeydown)
                  }, [unref(activeType) === "all" ? (openBlock(), createBlock("p", { key: 0 }, toDisplayString(_ctx.$t("article.search.previewHint", { count: unref(3) })), 1)) : createCommentVNode("", true), (openBlock(true), createBlock(Fragment, null, renderList$1(unref(groups), (group) => {
                    return openBlock(), createBlock(_component_SearchPageResultGroup, {
                      key: group.type,
                      group,
                      "active-type": unref(activeType),
                      keyword: unref(activeQuery)
                    }, null, 8, [
                      "group",
                      "active-type",
                      "keyword"
                    ]);
                  }), 128))], 40, ["onKeydown"])) : createCommentVNode("", true),
                  !unref(isSearching) && unref(activeType) !== "all" && unref(total) !== null && (unref(total) > unref(10) || unref(activePage) > 1) ? (openBlock(), createBlock(_component_SearchPagePagination, {
                    key: 2,
                    keyword: unref(activeQuery),
                    type: unref(activeType),
                    page: unref(activePage),
                    total: unref(total)
                  }, null, 8, [
                    "keyword",
                    "type",
                    "page",
                    "total"
                  ])) : createCommentVNode("", true)
                ], 64))
              ];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonCustomScrollbar, {
            class: "search-page",
            "viewport-class": "search-page__viewport",
            primary: ""
          }, {
            default: withCtx(() => [
              createVNode("form", {
                class: "search-page__form",
                onSubmit: withModifiers(submit, ["prevent"])
              }, [withDirectives(createVNode("input", {
                ref_key: "inputRef",
                ref: inputRef,
                "onUpdate:modelValue": ($event) => isRef(keyword) ? keyword.value = $event : null,
                type: "search",
                "aria-label": _ctx.$t("article.search.inputLabel"),
                placeholder: _ctx.$t("article.search.placeholder"),
                maxlength: "200",
                "aria-describedby": unref(keyboardHintId),
                onKeydown: unref(onInputKeydown)
              }, null, 40, [
                "onUpdate:modelValue",
                "aria-label",
                "placeholder",
                "aria-describedby",
                "onKeydown"
              ]), [[vModelText, unref(keyword)]]), createVNode("button", { type: "submit" }, toDisplayString(_ctx.$t("article.search.submit")), 1)], 32),
              createVNode("nav", {
                class: "search-page__types",
                "aria-label": _ctx.$t("article.search.typesLabel")
              }, [(openBlock(true), createBlock(Fragment, null, renderList$1(unref(searchScopes), (scope) => {
                return openBlock(), createBlock(_component_NuxtLink, {
                  key: scope,
                  to: unref(searchLocation)(unref(activeQuery), scope),
                  "aria-current": unref(activeType) === scope ? "page" : void 0
                }, {
                  default: withCtx(() => [createTextVNode(toDisplayString(unref(searchTypeLabel)(scope, unref(t))), 1)]),
                  _: 2
                }, 1032, ["to", "aria-current"]);
              }), 128))], 8, ["aria-label"]),
              createVNode("p", { class: "search-page__scope" }, toDisplayString(_ctx.$t("article.search.scope")), 1),
              createVNode("p", {
                id: unref(keyboardHintId),
                class: "search-page__keyboard"
              }, toDisplayString(_ctx.$t("article.search.keyboardHint")), 9, ["id"]),
              !unref(activeQuery).trim() ? (openBlock(), createBlock("p", { key: 0 }, toDisplayString(_ctx.$t("article.search.emptyQuery")), 1)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                !unref(mounted) || unref(isSearching) || unref(error) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                  key: 0,
                  pending: !unref(mounted) || unref(isSearching),
                  compact: unref(groups).length > 0,
                  title: _ctx.$t("article.search.loadFailed"),
                  description: unref(error) || void 0,
                  onRetry: refresh
                }, null, 8, [
                  "pending",
                  "compact",
                  "title",
                  "description"
                ])) : createCommentVNode("", true),
                unref(mounted) && !unref(isSearching) ? (openBlock(), createBlock("div", {
                  key: 1,
                  ref_key: "resultListRef",
                  ref: resultListRef,
                  onKeydown: unref(onResultKeydown)
                }, [unref(activeType) === "all" ? (openBlock(), createBlock("p", { key: 0 }, toDisplayString(_ctx.$t("article.search.previewHint", { count: unref(3) })), 1)) : createCommentVNode("", true), (openBlock(true), createBlock(Fragment, null, renderList$1(unref(groups), (group) => {
                  return openBlock(), createBlock(_component_SearchPageResultGroup, {
                    key: group.type,
                    group,
                    "active-type": unref(activeType),
                    keyword: unref(activeQuery)
                  }, null, 8, [
                    "group",
                    "active-type",
                    "keyword"
                  ]);
                }), 128))], 40, ["onKeydown"])) : createCommentVNode("", true),
                !unref(isSearching) && unref(activeType) !== "all" && unref(total) !== null && (unref(total) > unref(10) || unref(activePage) > 1) ? (openBlock(), createBlock(_component_SearchPagePagination, {
                  key: 2,
                  keyword: unref(activeQuery),
                  type: unref(activeType),
                  page: unref(activePage),
                  total: unref(total)
                }, null, 8, [
                  "keyword",
                  "type",
                  "page",
                  "total"
                ])) : createCommentVNode("", true)
              ], 64))
            ]),
            _: 1
          })];
        }),
        _: 1
      }, _parent));
    };
  }
});
var _sfc_setup = search_vue_vue_type_script_setup_true_lang_default.setup;
search_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/search.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var search_default = /* @__PURE__ */ _plugin_vue_export_helper_default(search_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-fde70253"]]);

export { search_default as default };
//# sourceMappingURL=search-C_YFl-sl.mjs.map
