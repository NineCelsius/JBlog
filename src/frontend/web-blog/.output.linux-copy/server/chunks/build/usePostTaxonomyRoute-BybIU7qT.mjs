import { k as useRoute, c as useRouter, o as onBeforeRouteLeave, d as useNuxtApp, w as usePageSeo, ay as usePostMetadata, ag as createError, _ as _plugin_vue_export_helper_default, N as NuxtLink } from '../virtual/entry.mjs';
import { P as PageFrame_default } from './PageFrame-DQ7VBdN0.mjs';
import { P as PageHeader_default } from './PageHeader-BBJkjLrt.mjs';
import { r as readPostListQuery, a as resolvePostTaxonomy, P as PostCardList_default } from './usePostList-VM8YIvCB.mjs';
import { computed, shallowRef, ref, defineComponent, mergeProps, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';

var PostTaxonomyPage_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "PostTaxonomyPage",
  __ssrInlineRender: true,
  props: {
    heading: {},
    description: {},
    icon: {},
    posts: {},
    total: {},
    page: {},
    pending: { type: Boolean },
    errorMessage: {}
  },
  emits: ["page", "retry"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonPageFrame = PageFrame_default;
      const _component_CommonPageHeader = PageHeader_default;
      const _component_NuxtLink = NuxtLink;
      const _component_BlogPostCardList = PostCardList_default;
      _push(ssrRenderComponent(_component_CommonPageFrame, mergeProps({
        class: "main-inner taxonomy-page",
        "header-key": __props.heading
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonPageHeader, {
            title: __props.heading,
            subtitle: __props.description,
            icon: __props.icon
          }, {
            action: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) _push3(ssrRenderComponent(_component_NuxtLink, {
                to: "/",
                class: "taxonomy-page__home"
              }, {
                default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                  if (_push4) _push4(`${ssrInterpolate(_ctx.$t("article.tabs.all"))}`);
                  else return [createTextVNode(toDisplayString(_ctx.$t("article.tabs.all")), 1)];
                }),
                _: 1
              }, _parent3, _scopeId2));
              else return [createVNode(_component_NuxtLink, {
                to: "/",
                class: "taxonomy-page__home"
              }, {
                default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("article.tabs.all")), 1)]),
                _: 1
              })];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonPageHeader, {
            title: __props.heading,
            subtitle: __props.description,
            icon: __props.icon
          }, {
            action: withCtx(() => [createVNode(_component_NuxtLink, {
              to: "/",
              class: "taxonomy-page__home"
            }, {
              default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("article.tabs.all")), 1)]),
              _: 1
            })]),
            _: 1
          }, 8, [
            "title",
            "subtitle",
            "icon"
          ])];
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_BlogPostCardList, {
            posts: __props.posts,
            total: __props.total,
            "current-page": __props.page,
            pending: __props.pending,
            "error-message": __props.errorMessage,
            "active-tab": "all",
            "display-mode": "pagination",
            onPage: ($event) => _ctx.$emit("page", $event),
            onRetry: ($event) => _ctx.$emit("retry")
          }, null, _parent2, _scopeId));
          else return [createVNode(_component_BlogPostCardList, {
            posts: __props.posts,
            total: __props.total,
            "current-page": __props.page,
            pending: __props.pending,
            "error-message": __props.errorMessage,
            "active-tab": "all",
            "display-mode": "pagination",
            onPage: ($event) => _ctx.$emit("page", $event),
            onRetry: ($event) => _ctx.$emit("retry")
          }, null, 8, [
            "posts",
            "total",
            "current-page",
            "pending",
            "error-message",
            "onPage",
            "onRetry"
          ])];
        }),
        _: 1
      }, _parent));
    };
  }
});
var _sfc_setup = PostTaxonomyPage_vue_vue_type_script_setup_true_lang_default.setup;
PostTaxonomyPage_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/blog/PostTaxonomyPage.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PostTaxonomyPage_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(PostTaxonomyPage_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-233af173"]]), { __name: "BlogPostTaxonomyPage" });
async function usePostTaxonomyRoute(kind) {
  const route = useRoute();
  const router = useRouter();
  const sourcePath = route.path;
  let leaving = false;
  onBeforeRouteLeave(() => {
    leaving = true;
  });
  router.afterEach(() => {
    if (router.currentRoute.value.path === sourcePath) leaving = false;
  });
  const page = computed(() => readPostListQuery(route.query).page);
  const { t } = useNuxtApp().$i18n;
  const kindKey = kind === "tag" ? "tag" : "folder";
  const taxonomyRef = shallowRef(null);
  const headingOf = (name) => t(`article.taxonomy.${kindKey}Heading`, { name });
  const title = computed(() => taxonomyRef.value ? headingOf(taxonomyRef.value.name) + (page.value > 1 ? t("article.pagination.pageSuffix", { page: page.value }) : "") : null);
  const description = computed(() => taxonomyRef.value ? page.value > 1 ? t(`article.taxonomy.${kindKey}DescriptionPaged`, {
    name: taxonomyRef.value.name,
    page: page.value
  }) : t(`article.taxonomy.${kindKey}Description`, { name: taxonomyRef.value.name }) : "");
  const canonical = computed(() => taxonomyRef.value ? `${taxonomyRef.value.path}${page.value > 1 ? `?page=${page.value}` : ""}` : null);
  usePageSeo({
    title,
    description,
    canonical,
    type: "website"
  });
  const { metadata, error: metadataError } = await usePostMetadata();
  if (metadataError.value || !metadata.value) throw createError({
    statusCode: 503,
    statusMessage: t("article.taxonomy.metadataUnavailable")
  });
  const rawName = route.params[kind === "tag" ? "name" : "slug"];
  const taxonomy = resolvePostTaxonomy(kind, typeof rawName === "string" ? rawName : "", metadata.value);
  if (!taxonomy) throw createError({
    statusCode: 404,
    statusMessage: t(`article.taxonomy.${kindKey}NotFound`)
  });
  taxonomyRef.value = taxonomy;
  const heading = computed(() => headingOf(taxonomy.name));
  function changePage(value, replace = false) {
    if (leaving || router.currentRoute.value.path !== sourcePath || route.path !== sourcePath) return;
    const next = readPostListQuery({ page: String(value) }).page;
    const location = {
      path: sourcePath,
      query: next > 1 ? { page: String(next) } : {}
    };
    return replace ? router.replace(location) : router.push(location);
  }
  return {
    heading,
    description,
    canonical,
    page,
    changePage,
    listOptions: {
      key: `post-list:${kind}:${taxonomy.name}`,
      page,
      selectedTag: ref(taxonomy.tag),
      selectedCategory: ref(taxonomy.folder),
      displayMode: ref("pagination"),
      resetOnScopeChange: false
    }
  };
}

export { PostTaxonomyPage_default as P, usePostTaxonomyRoute as u };
//# sourceMappingURL=usePostTaxonomyRoute-BybIU7qT.mjs.map
