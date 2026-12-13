import { k as useRoute } from '../virtual/entry.mjs';
import { u as usePostList, i as isCanonicalPageParam } from './usePostList-VM8YIvCB.mjs';
import { u as usePostTaxonomyRoute, P as PostTaxonomyPage_default } from './usePostTaxonomyRoute-BybIU7qT.mjs';
import { defineComponent, withAsyncContext, watch, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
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
import './ThemeComponent-B2167uAZ.mjs';
import './LiveOnlineBadge-CFnYOPt_.mjs';
import './useApiLatency-CU5mn2k7.mjs';
import './RequestFeedback-Buj_RRdg.mjs';
import './CustomScrollbar-B6XYqV-0.mjs';
import './useScrollProgress-DUwQDofy.mjs';
import './useFooterExpand-MpgqetSj.mjs';
import './useEntranceMotion-DKvIW9Cm.mjs';
import './PageFrame-DQ7VBdN0.mjs';
import './PageHeader-BBJkjLrt.mjs';

var _slug__vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "[slug]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const { heading, description, page, changePage, listOptions } = ([__temp, __restore] = withAsyncContext(() => usePostTaxonomyRoute("category")), __temp = await __temp, __restore(), __temp);
    const { posts, total, pending, error, refresh, pageSize } = ([__temp, __restore] = withAsyncContext(() => usePostList(listOptions)), __temp = await __temp, __restore(), __temp);
    function correctPage() {
      if (pending.value || error.value) return;
      const lastPage = Math.max(1, Math.ceil(total.value / pageSize));
      if (page.value > lastPage) return changePage(lastPage, true);
      if (!isCanonicalPageParam(route.query.page, page.value)) return changePage(page.value, true);
    }
    watch([
      total,
      pending,
      error
    ], correctPage);
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(PostTaxonomyPage_default, mergeProps({
        heading: unref(heading),
        description: unref(description),
        icon: "lucide:folder",
        posts: unref(posts),
        total: unref(total),
        page: unref(page),
        pending: unref(pending),
        "error-message": unref(error) ? _ctx.$t("article.list.loadFailed") : "",
        onPage: ($event) => unref(changePage)($event),
        onRetry: ($event) => unref(refresh)()
      }, _attrs), null, _parent));
    };
  }
});
var _sfc_setup = _slug__vue_vue_type_script_setup_true_lang_default.setup;
_slug__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/categories/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _slug__default = _slug__vue_vue_type_script_setup_true_lang_default;

export { _slug__default as default };
//# sourceMappingURL=_slug_-xNggtMga.mjs.map
