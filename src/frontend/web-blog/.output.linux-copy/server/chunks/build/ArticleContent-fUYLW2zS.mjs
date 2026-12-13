import { _ as _plugin_vue_export_helper_default, s as ssrRenderList$1, u as useI18n, a7 as useAsyncData } from '../virtual/entry.mjs';
import { c as codeLanguageLabel, h as highlightCode, C as CodeCopyButton_default } from './Markdown-DLG0gmKg.mjs';
import { defineComponent, mergeProps, createVNode, resolveDynamicComponent, withCtx, createTextVNode, toDisplayString, computed, withAsyncContext, useId, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderVNode, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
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

var CodeBlock_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "CodeBlock",
  __ssrInlineRender: true,
  props: {
    code: {},
    language: {}
  },
  async setup(__props) {
    let __temp, __restore;
    const props = __props;
    const { t } = useI18n();
    const label = computed(() => codeLanguageLabel(props.language, t) || t("layout.codeBlock.fallbackLabel"));
    const { data: highlightedHtml } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(`shiki-${useId()}`, () => highlightCode(props.code, props.language), { watch: [() => props.code, () => props.language] })), __temp = await __temp, __restore(), __temp);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ArticleCodeCopyButton = CodeCopyButton_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "article-content__code-wrap" }, _attrs))} data-v-8129a5c4><div class="article-content__code-header" data-v-8129a5c4><span class="article-content__code-lang" data-v-8129a5c4>${ssrInterpolate(unref(label))}</span>`);
      _push(ssrRenderComponent(_component_ArticleCodeCopyButton, { code: __props.code }, null, _parent));
      _push(`</div>`);
      if (unref(highlightedHtml)) _push(`<div class="article-content__pre" data-v-8129a5c4>${unref(highlightedHtml) ?? ""}</div>`);
      else _push(`<div class="article-content__pre" data-v-8129a5c4><pre tabindex="0" data-v-8129a5c4><code data-v-8129a5c4>${ssrInterpolate(__props.code)}</code></pre></div>`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$1 = CodeBlock_vue_vue_type_script_setup_true_lang_default.setup;
CodeBlock_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/CodeBlock.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var CodeBlock_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(CodeBlock_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-8129a5c4"]]), { __name: "CommonCodeBlock" });
var ArticleContent_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ArticleContent",
  __ssrInlineRender: true,
  props: { sections: {} },
  setup(__props) {
    function headingTag(section) {
      return section.level === 3 ? "h3" : "h2";
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonCodeBlock = CodeBlock_default;
      _push(`<article${ssrRenderAttrs(mergeProps({ class: "article-content" }, _attrs))} data-v-9c0897cb><!--[-->`);
      ssrRenderList$1(__props.sections, (section, index) => {
        _push(`<!--[-->`);
        if (section.type === "heading") ssrRenderVNode(_push, createVNode(resolveDynamicComponent(headingTag(section)), {
          id: section.id,
          class: "article-content__heading"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`${ssrInterpolate(section.text)}`);
            else return [createTextVNode(toDisplayString(section.text), 1)];
          }),
          _: 2
        }), _parent);
        else if (section.type === "paragraph") _push(`<p class="article-content__paragraph" data-v-9c0897cb>${ssrInterpolate(section.text)}</p>`);
        else if (section.type === "code") _push(ssrRenderComponent(_component_CommonCodeBlock, {
          code: section.text ?? "",
          language: section.language
        }, null, _parent));
        else if (section.type === "quote") _push(`<blockquote class="article-content__quote" data-v-9c0897cb><p data-v-9c0897cb>${ssrInterpolate(section.text)}</p></blockquote>`);
        else if (section.type === "list") {
          _push(`<ul class="article-content__list" data-v-9c0897cb><!--[-->`);
          ssrRenderList$1(section.items, (item, i) => {
            _push(`<li class="article-content__list-item" data-v-9c0897cb><span class="article-content__bullet" data-v-9c0897cb></span><span data-v-9c0897cb>${ssrInterpolate(item)}</span></li>`);
          });
          _push(`<!--]--></ul>`);
        } else _push(`<!---->`);
        _push(`<!--]-->`);
      });
      _push(`<!--]--></article>`);
    };
  }
});
var _sfc_setup = ArticleContent_vue_vue_type_script_setup_true_lang_default.setup;
ArticleContent_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/article/ArticleContent.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ArticleContent_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ArticleContent_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-9c0897cb"]]), { __name: "ArticleContent" });

export { ArticleContent_default as default };
//# sourceMappingURL=ArticleContent-fUYLW2zS.mjs.map
