import { _ as _plugin_vue_export_helper_default, k as useRoute, u as useI18n, w as usePageSeo, a5 as useHead, x as components_default, z as ContentImage_default, a6 as postPreviewToken, a7 as useAsyncData, a8 as fetchPostPreview, h as useRuntimeConfig } from '../virtual/entry.mjs';
import { S as StickyHeader_default, M as Markdown_default } from './Markdown-DLG0gmKg.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { u as usePageRequestScope } from './usePageRequestScope-CR0pXGSn.mjs';
import { defineComponent, ref, withAsyncContext, watch, mergeProps, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, createCommentVNode, computed, toValue, useId, onScopeDispose, defineAsyncComponent, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';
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
import './markdownLinks-CCfCTadL.mjs';
import './MarkdownImages-Kj2hnV4c.mjs';
import './scrollRoot-CUX1I2dM.mjs';
import './useScrollProgress-DUwQDofy.mjs';

async function usePostPreview(value) {
  const config = useRuntimeConfig();
  const scope = usePageRequestScope();
  const token = computed(() => postPreviewToken(toValue(value)));
  const result = useAsyncData(`post-preview-${useId()}`, async (_app, { signal }) => {
    const requested = token.value;
    return {
      token: requested,
      article: await fetchPostPreview(config.public.apiBaseUrl, requested, AbortSignal.any([signal, scope.signal]))
    };
  }, {
    deep: false,
    getCachedData: (key, app) => app.isHydrating ? app.payload.data[key] : void 0
  });
  function refresh() {
    result.clear();
    return result.refresh();
  }
  watch(token, () => void refresh(), { flush: "sync" });
  onScopeDispose(() => result.clear());
  await result;
  scope.assertActive();
  if (result.data.value && result.data.value.token !== token.value) await refresh();
  scope.assertActive();
  return {
    article: computed(() => result.data.value?.token === token.value ? result.data.value.article : null),
    pending: result.pending,
    error: result.error,
    refresh
  };
}
var __nuxt_component_6_lazy = defineAsyncComponent(() => import('./ArticleContent-fUYLW2zS.mjs').then((c) => c.default || c));
var preview_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "preview",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const coverError = ref(false);
    const { t } = useI18n();
    usePageSeo({
      title: () => t("article.preview.seoTitle"),
      description: () => t("article.preview.seoDescription"),
      robots: "noindex, nofollow, noarchive"
    });
    useHead({ meta: [{
      name: "referrer",
      content: "no-referrer"
    }] });
    const { article, pending, error, refresh } = ([__temp, __restore] = withAsyncContext(() => usePostPreview(() => route.query.token)), __temp = await __temp, __restore(), __temp);
    watch(article, () => coverError.value = false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_Icon = components_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_ArticleStickyHeader = StickyHeader_default;
      const _component_CommonContentImage = ContentImage_default;
      const _component_ArticleMarkdown = Markdown_default;
      const _component_LazyArticleContent = __nuxt_component_6_lazy;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "main-inner" }, _attrs))} data-v-bd4fe114>`);
      _push(ssrRenderComponent(_component_CommonCustomScrollbar, {
        class: "post-preview",
        "viewport-class": "post-preview__viewport",
        primary: ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<aside class="post-preview__notice"${ssrRenderAttr("aria-label", _ctx.$t("article.preview.noticeLabel"))} data-v-bd4fe114${_scopeId}><strong data-v-bd4fe114${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:file-clock",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`${ssrInterpolate(_ctx.$t("article.preview.badge"))}</strong><p data-v-bd4fe114${_scopeId}>${ssrInterpolate(_ctx.$t("article.preview.noticeSaved"))}</p><p data-v-bd4fe114${_scopeId}>${ssrInterpolate(_ctx.$t("article.preview.noticePrivacy"))}</p></aside>`);
            if (unref(pending) || unref(error) || !unref(article)) _push2(ssrRenderComponent(_component_CommonRequestFeedback, {
              pending: unref(pending),
              title: unref(error)?.message || _ctx.$t("article.preview.invalidLink"),
              onRetry: unref(refresh)
            }, null, _parent2, _scopeId));
            else {
              _push2(`<!--[-->`);
              _push2(ssrRenderComponent(_component_ArticleStickyHeader, {
                title: unref(article).title,
                category: unref(article).category,
                date: unref(article).date,
                "read-time": unref(article).readTime
              }, null, _parent2, _scopeId));
              _push2(`<div class="post-preview__content" data-v-bd4fe114${_scopeId}>`);
              if (unref(article).cover) {
                _push2(`<div class="post-preview__cover-wrap" data-v-bd4fe114${_scopeId}>`);
                if (!unref(coverError)) _push2(ssrRenderComponent(_component_CommonContentImage, {
                  src: unref(article).cover,
                  alt: unref(article).coverAlt || unref(article).title,
                  class: "post-preview__cover",
                  referrerpolicy: "no-referrer",
                  sizes: "(min-width: 640px) 80vw, 100vw",
                  width: "800",
                  height: "320",
                  priority: "",
                  onError: ($event) => coverError.value = true
                }, null, _parent2, _scopeId));
                else {
                  _push2(`<p class="post-preview__cover-error" role="status" data-v-bd4fe114${_scopeId}>`);
                  _push2(ssrRenderComponent(_component_Icon, {
                    name: "lucide:image-off",
                    "aria-hidden": "true"
                  }, null, _parent2, _scopeId));
                  _push2(`${ssrInterpolate(_ctx.$t("article.preview.coverFailed"))}</p>`);
                }
                _push2(`</div>`);
              } else _push2(`<!---->`);
              _push2(`<div class="article-reading-content" data-v-bd4fe114${_scopeId}>`);
              if (unref(article).contentRaw) _push2(ssrRenderComponent(_component_ArticleMarkdown, {
                content: unref(article).contentRaw,
                title: unref(article).title
              }, null, _parent2, _scopeId));
              else _push2(ssrRenderComponent(_component_LazyArticleContent, { sections: unref(article).content ?? [] }, null, _parent2, _scopeId));
              _push2(`</div></div><!--]-->`);
            }
          } else return [createVNode("aside", {
            class: "post-preview__notice",
            "aria-label": _ctx.$t("article.preview.noticeLabel")
          }, [
            createVNode("strong", null, [createVNode(_component_Icon, {
              name: "lucide:file-clock",
              "aria-hidden": "true"
            }), createTextVNode(toDisplayString(_ctx.$t("article.preview.badge")), 1)]),
            createVNode("p", null, toDisplayString(_ctx.$t("article.preview.noticeSaved")), 1),
            createVNode("p", null, toDisplayString(_ctx.$t("article.preview.noticePrivacy")), 1)
          ], 8, ["aria-label"]), unref(pending) || unref(error) || !unref(article) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
            key: 0,
            pending: unref(pending),
            title: unref(error)?.message || _ctx.$t("article.preview.invalidLink"),
            onRetry: unref(refresh)
          }, null, 8, [
            "pending",
            "title",
            "onRetry"
          ])) : (openBlock(), createBlock(Fragment, { key: 1 }, [createVNode(_component_ArticleStickyHeader, {
            title: unref(article).title,
            category: unref(article).category,
            date: unref(article).date,
            "read-time": unref(article).readTime
          }, null, 8, [
            "title",
            "category",
            "date",
            "read-time"
          ]), createVNode("div", { class: "post-preview__content" }, [unref(article).cover ? (openBlock(), createBlock("div", {
            key: 0,
            class: "post-preview__cover-wrap"
          }, [!unref(coverError) ? (openBlock(), createBlock(_component_CommonContentImage, {
            key: 0,
            src: unref(article).cover,
            alt: unref(article).coverAlt || unref(article).title,
            class: "post-preview__cover",
            referrerpolicy: "no-referrer",
            sizes: "(min-width: 640px) 80vw, 100vw",
            width: "800",
            height: "320",
            priority: "",
            onError: ($event) => coverError.value = true
          }, null, 8, [
            "src",
            "alt",
            "onError"
          ])) : (openBlock(), createBlock("p", {
            key: 1,
            class: "post-preview__cover-error",
            role: "status"
          }, [createVNode(_component_Icon, {
            name: "lucide:image-off",
            "aria-hidden": "true"
          }), createTextVNode(toDisplayString(_ctx.$t("article.preview.coverFailed")), 1)]))])) : createCommentVNode("", true), createVNode("div", { class: "article-reading-content" }, [unref(article).contentRaw ? (openBlock(), createBlock(_component_ArticleMarkdown, {
            key: 0,
            content: unref(article).contentRaw,
            title: unref(article).title
          }, null, 8, ["content", "title"])) : (openBlock(), createBlock(_component_LazyArticleContent, {
            key: 1,
            sections: unref(article).content ?? []
          }, null, 8, ["sections"]))])])], 64))];
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
var _sfc_setup = preview_vue_vue_type_script_setup_true_lang_default.setup;
preview_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/posts/preview.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var preview_default = /* @__PURE__ */ _plugin_vue_export_helper_default(preview_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-bd4fe114"]]);

export { preview_default as default };
//# sourceMappingURL=preview-BiuZ1hg_.mjs.map
