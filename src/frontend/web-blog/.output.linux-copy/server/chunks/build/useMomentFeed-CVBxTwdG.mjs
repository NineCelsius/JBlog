import { l as useMomentRepository, M as usePublicReadData, _ as _plugin_vue_export_helper_default, s as ssrRenderList$1, S as StateBlock_default } from '../virtual/entry.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { u as useMomentStore } from './useMomentStore-C_TfjYWf.mjs';
import { u as usePageRequestScope } from './usePageRequestScope-CR0pXGSn.mjs';
import { c as MomentCard_default } from './useMomentSidebarPlacement-B_sKNYPu.mjs';
import { ref, computed, onScopeDispose, watch, defineComponent, nextTick, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { useIntersectionObserver } from '@vueuse/core';

var MomentList_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MomentList",
  __ssrInlineRender: true,
  props: {
    moments: {},
    ownerProfile: {},
    states: {},
    pending: { type: Boolean },
    errorMessage: {},
    hasMore: { type: Boolean },
    filtered: { type: Boolean },
    detailQuery: {}
  },
  emits: [
    "retry",
    "more",
    "comment",
    "comments",
    "draft",
    "like",
    "react"
  ],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const sentinelRef = ref(null), hydrated = ref(false), focusAfter = ref(null);
    watch(() => [
      props.pending,
      props.errorMessage,
      props.moments
    ], async ([pending, errorMessage, moments]) => {
      if (pending || focusAfter.value === null) return;
      const index = moments.findIndex((moment) => moment.id === focusAfter.value);
      const next = index >= 0 ? moments[index + 1] : void 0;
      if (errorMessage || index < 0) focusAfter.value = null;
      if (!next) return;
      focusAfter.value = null;
      await nextTick();
      (void 0).getElementById(`moment-${next.id}`)?.focus();
    });
    useIntersectionObserver(sentinelRef, (entries) => {
      const keyboardFocused = !!sentinelRef.value?.querySelector(":focus-visible");
      if (entries.some((entry) => entry.isIntersecting) && !keyboardFocused && hydrated.value && props.hasMore && !props.pending && !props.errorMessage) emit("more");
    }, { rootMargin: "100px" });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_MomentCard = MomentCard_default;
      const _component_CommonStateBlock = StateBlock_default;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "moment-list",
        "aria-busy": __props.pending
      }, _attrs))} data-v-2e1fc756>`);
      if (!__props.moments.length && (__props.pending || __props.errorMessage)) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        pending: __props.pending,
        compact: __props.moments.length > 0,
        title: __props.errorMessage || _ctx.$t("flash-moment.momentList.loading"),
        description: __props.moments.length ? _ctx.$t("flash-moment.momentList.staleDesc") : void 0,
        onRetry: ($event) => _ctx.$emit("retry")
      }, null, _parent));
      else _push(`<!---->`);
      if (__props.moments.length && (__props.pending || __props.errorMessage)) {
        _push(`<div class="moment-list__feedback" data-v-2e1fc756>`);
        if (__props.pending) _push(`<p role="status" data-v-2e1fc756>${ssrInterpolate(_ctx.$t("flash-moment.momentList.loadingStatus"))}</p>`);
        else _push(ssrRenderComponent(_component_CommonRequestFeedback, {
          compact: "",
          title: __props.errorMessage || _ctx.$t("flash-moment.momentList.failed"),
          description: _ctx.$t("flash-moment.momentList.staleDesc"),
          onRetry: ($event) => _ctx.$emit("retry")
        }, null, _parent));
        _push(`</div>`);
      } else _push(`<!---->`);
      _push(`<!--[-->`);
      ssrRenderList$1(__props.moments, (moment) => {
        _push(ssrRenderComponent(_component_MomentCard, {
          id: `moment-${moment.id}`,
          key: moment.id,
          tabindex: "-1",
          moment,
          "owner-profile": __props.ownerProfile,
          state: __props.states[moment.id],
          syncing: __props.pending,
          "detail-query": __props.detailQuery,
          onLike: ($event) => _ctx.$emit("like", $event),
          onReact: ($event) => _ctx.$emit("react", $event),
          onDraft: ($event) => _ctx.$emit("draft", $event),
          onComment: ($event) => _ctx.$emit("comment", $event),
          onComments: ($event) => _ctx.$emit("comments", $event)
        }, null, _parent));
      });
      _push(`<!--]-->`);
      if (__props.hasMore) _push(`<div class="moment-list__sentinel" data-v-2e1fc756><button${ssrRenderAttr("aria-busy", __props.pending)} type="button" class="moment-list__more"${ssrIncludeBooleanAttr(!!__props.errorMessage || !unref(hydrated)) ? " disabled" : ""}${ssrRenderAttr("aria-disabled", __props.pending)} data-v-2e1fc756>${ssrInterpolate(__props.pending ? _ctx.$t("flash-moment.momentList.morePending") : _ctx.$t("flash-moment.momentList.more"))}</button></div>`);
      else if (__props.moments.length && !__props.pending && !__props.errorMessage) _push(`<div class="moment-list__end" data-v-2e1fc756><span class="moment-list__end-line" data-v-2e1fc756></span><span class="moment-list__end-text" data-v-2e1fc756>${ssrInterpolate(_ctx.$t("flash-moment.momentList.end"))}</span><span class="moment-list__end-line" data-v-2e1fc756></span></div>`);
      else _push(`<!---->`);
      if (!__props.moments.length && !__props.pending && !__props.errorMessage) _push(ssrRenderComponent(_component_CommonStateBlock, {
        icon: "lucide:message-square",
        title: __props.filtered ? _ctx.$t("flash-moment.momentList.emptyFiltered") : _ctx.$t("flash-moment.momentList.empty"),
        description: __props.filtered ? _ctx.$t("flash-moment.momentList.emptyFilteredDesc") : _ctx.$t("flash-moment.momentList.emptyDesc")
      }, null, _parent));
      else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup = MomentList_vue_vue_type_script_setup_true_lang_default.setup;
MomentList_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/moment/MomentList.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var MomentList_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(MomentList_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-2e1fc756"]]), { __name: "MomentList" });
function momentCursor(item) {
  return item ? `${item.isPinned ? 1 : 0}.${item.id}` : void 0;
}
function momentFeedPages(total) {
  return Math.max(1, Math.ceil(total / 15));
}
async function readMomentFeedPages(input) {
  const { list, signal, targetPage, pages } = input;
  const items = [];
  let { cursor, count } = input;
  const appending = input.startPage > 1 && !!cursor;
  for (let next = input.startPage; next <= targetPage; ) {
    if (signal.aborted) throw new DOMException("\u52A8\u6001\u8BFB\u53D6\u5DF2\u53D6\u6D88", "AbortError");
    if (count !== null && next > momentFeedPages(count)) break;
    const span = appending ? 1 : next === 1 ? Math.min(10, targetPage) : 10;
    const data = await list({
      page: (next - 1) / span + 1,
      pageSize: 15 * span,
      ...cursor ? { after: cursor } : {}
    });
    count = data.total;
    const wanted = Math.min(span, targetPage - next + 1) * 15;
    const batch = data.items.slice(0, wanted);
    for (let offset = 0; offset === 0 || offset < batch.length; offset += 15) pages.set(next + offset / 15, batch.slice(offset, offset + 15).map((item) => item.id));
    items.push(...batch);
    cursor = momentCursor(batch.at(-1)) ?? cursor;
    if (batch.length < wanted) break;
    next += span;
  }
  return {
    items,
    count: count ?? 0,
    cursor
  };
}
async function useMomentFeed(options) {
  const repo = useMomentRepository(), store = useMomentStore(), scope = usePageRequestScope();
  const ids = ref([]), total = ref(0);
  const chunks = /* @__PURE__ */ new Map();
  let acceptedPage = 0, acceptedScope = "", acceptedCursor, prefixReadAt = 0;
  const scopeKey = computed(() => JSON.stringify({
    topic: options.topic.value,
    date: options.date.value,
    q: options.q.value,
    ...options.location?.value ? { location: options.location.value } : {}
  }));
  const requestedScope = ref(scopeKey.value), scheduled = ref(false);
  let timer;
  onScopeDispose(() => {
    if (timer) clearTimeout(timer);
  });
  watch(scopeKey, () => chunks.clear(), { flush: "sync" });
  const result = usePublicReadData("moment-feed", async (_app, { signal }) => {
    const query = {
      page: options.page.value,
      pageSize: 15,
      topic: options.topic.value || void 0,
      date: options.date.value || void 0,
      location: options.location?.value || void 0,
      q: options.q.value || void 0
    };
    const currentScope = scopeKey.value, started = store.clock.value, generation = store.generation.value, now = Date.now();
    const ownedSignal = AbortSignal.any([signal, scope.signal]);
    const appending = currentScope === acceptedScope && query.page === acceptedPage + 1 && acceptedPage > 0 && now - prefixReadAt < 3e4 && !!acceptedCursor && Array.from({ length: acceptedPage }, (_, index) => index + 1).every((page) => chunks.has(page));
    const pages = appending ? new Map(chunks) : /* @__PURE__ */ new Map();
    const fresh = [];
    const count = pages.size ? total.value : null;
    requestedScope.value = currentScope;
    const read = await readMomentFeedPages({
      list: (input) => repo.list({
        ...query,
        ...input
      }, ownedSignal),
      signal: ownedSignal,
      targetPage: query.page,
      startPage: appending ? query.page : 1,
      cursor: appending ? acceptedCursor : void 0,
      count,
      pages
    });
    fresh.push(...read.items);
    const cursor = read.cursor;
    if (ownedSignal.aborted || generation !== store.generation.value) throw new DOMException("\u52A8\u6001\u8BFB\u53D6\u5DF2\u5931\u6548", "AbortError");
    store.accept(fresh, started, generation);
    return {
      page: query.page,
      pageSize: 15,
      total: read.count,
      scope: currentScope,
      generation,
      prefixReadAt: appending ? prefixReadAt : now,
      ids: [...pages].sort(([a], [b]) => a - b).flatMap(([, items]) => items),
      chunks: [...pages].map(([page, ids2]) => ({
        page,
        ids: ids2
      })),
      cursor
    };
  }, {
    domain: "moment-feed",
    query: () => ({
      scope: scopeKey.value,
      page: options.page.value
    }),
    readAt: (value) => value.prefixReadAt,
    cache: {
      project: (value) => value,
      restore: (value) => {
        const snapshot = value;
        return snapshot.generation === store.generation.value && snapshot.ids.every((id) => !!store.entries.value[id]) ? snapshot : void 0;
      }
    }
  });
  function accept(value) {
    if (!value || value.scope !== scopeKey.value || value.page !== options.page.value || value.generation !== store.generation.value || scope.signal.aborted) return;
    ids.value = [...new Set(value.ids)];
    total.value = value.total;
    acceptedPage = value.page;
    acceptedScope = value.scope;
    acceptedCursor = value.cursor;
    prefixReadAt = value.prefixReadAt;
    chunks.clear();
    value.chunks.forEach((chunk) => chunks.set(chunk.page, chunk.ids));
  }
  watch(result.data, accept, { immediate: true });
  watch(result.generation, () => {
    chunks.clear();
    ids.value = [];
    total.value = 0;
    acceptedPage = 0;
    acceptedCursor = void 0;
    prefixReadAt = 0;
  }, { flush: "sync" });
  watch([scopeKey, options.page], ([_current, page], [previous, previousPage]) => {
    if (timer) clearTimeout(timer);
    requestedScope.value = scopeKey.value;
    const before = JSON.parse(previous);
    const onlySearch = before.q !== options.q.value && before.topic === options.topic.value && before.date === options.date.value && (before.location ?? null) === (options.location?.value || null) && page === previousPage;
    scheduled.value = onlySearch;
    if (onlySearch) timer = setTimeout(() => {
      scheduled.value = false;
      result.reload();
    }, 250);
    else {
      scheduled.value = false;
      result.reload();
    }
  }, { flush: "sync" });
  await result;
  if (result.data.value && (result.data.value.scope !== scopeKey.value || result.data.value.page !== options.page.value || result.data.value.generation !== store.generation.value)) await result.reload();
  scope.assertActive();
  accept(result.data.value);
  return {
    moments: computed(() => ids.value.map((id) => store.entries.value[id]).filter((item) => !!item)),
    total,
    pending: computed(() => scheduled.value || result.pending.value),
    error: computed(() => requestedScope.value === scopeKey.value ? result.error.value : void 0),
    refresh: () => {
      chunks.clear();
      return result.refresh();
    }
  };
}

export { MomentList_default as M, momentFeedPages as m, useMomentFeed as u };
//# sourceMappingURL=useMomentFeed-CVBxTwdG.mjs.map
