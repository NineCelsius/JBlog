import { _ as _plugin_vue_export_helper_default, c as useRouter, x as components_default, K as useSiteUrl, d as useNuxtApp, u as useI18n, s as ssrRenderList$1, j as useToast, T as Tooltip_default, O as managedImageSrcset } from '../virtual/entry.mjs';
import { m as markdownLinks, a as markdownLabel } from './markdownLinks-CCfCTadL.mjs';
import { M as MarkdownImages_default } from './MarkdownImages-Kj2hnV4c.mjs';
import { defineComponent, mergeProps, unref, shallowRef, computed, withAsyncContext, watch, ref, isRef, defineAsyncComponent, withCtx, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderTeleport, ssrRenderClass, ssrRenderAttr } from 'vue/server-renderer';
import MarkdownIt from 'markdown-it';
import DOMPurify from 'isomorphic-dompurify';

var CodeCopyButton_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "CodeCopyButton",
  __ssrInlineRender: true,
  props: { code: {} },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const copied = ref(false);
    const { warning: notifyCopyFailure } = useToast();
    let copyTimer;
    async function copy() {
      try {
        await (void 0).clipboard.writeText(props.code);
        copied.value = true;
        if (copyTimer) clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copied.value = false;
        }, 2e3);
      } catch {
        notifyCopyFailure(t("article.codeCopy.failed"));
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonTooltip = Tooltip_default;
      const _component_Icon = components_default;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_component_CommonTooltip, {
        content: unref(copied) ? _ctx.$t("article.codeCopy.copied") : _ctx.$t("article.codeCopy.copy"),
        placement: "top"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="${ssrRenderClass([{ "is-copied": unref(copied) }, "code-copy"])}"${ssrRenderAttr("aria-label", unref(copied) ? _ctx.$t("article.codeCopy.copiedLabel") : _ctx.$t("article.codeCopy.copy"))} data-v-b6359e25${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: unref(copied) ? "lucide:check" : "lucide:copy",
              size: "15",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<span class="code-copy__text" aria-hidden="true" data-v-b6359e25${_scopeId}>${ssrInterpolate(unref(copied) ? _ctx.$t("article.codeCopy.copied") : _ctx.$t("article.codeCopy.short"))}</span></button>`);
          } else return [createVNode("button", {
            type: "button",
            class: ["code-copy", { "is-copied": unref(copied) }],
            "aria-label": unref(copied) ? _ctx.$t("article.codeCopy.copiedLabel") : _ctx.$t("article.codeCopy.copy"),
            onClick: copy
          }, [createVNode(_component_Icon, {
            name: unref(copied) ? "lucide:check" : "lucide:copy",
            size: "15",
            "aria-hidden": "true"
          }, null, 8, ["name"]), createVNode("span", {
            class: "code-copy__text",
            "aria-hidden": "true"
          }, toDisplayString(unref(copied) ? _ctx.$t("article.codeCopy.copied") : _ctx.$t("article.codeCopy.short")), 1)], 10, ["aria-label"])];
        }),
        _: 1
      }, _parent));
      _push(`<span class="sr-only" role="status" data-v-b6359e25>${ssrInterpolate(unref(copied) ? _ctx.$t("article.codeCopy.announced") : "")}</span><!--]-->`);
    };
  }
});
var _sfc_setup$3 = CodeCopyButton_vue_vue_type_script_setup_true_lang_default.setup;
CodeCopyButton_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/article/CodeCopyButton.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var CodeCopyButton_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(CodeCopyButton_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b6359e25"]]), { __name: "ArticleCodeCopyButton" });
var languageLoaders = {
  typescript: () => import('shiki/langs/typescript.mjs'),
  tsx: () => import('shiki/langs/tsx.mjs'),
  javascript: () => import('shiki/langs/javascript.mjs'),
  jsx: () => import('shiki/langs/jsx.mjs'),
  vue: () => import('shiki/langs/vue.mjs'),
  html: () => import('shiki/langs/html.mjs'),
  css: () => import('shiki/langs/css.mjs'),
  scss: () => import('shiki/langs/scss.mjs'),
  json: () => import('shiki/langs/json.mjs'),
  jsonc: () => import('shiki/langs/jsonc.mjs'),
  shellscript: () => import('shiki/langs/shellscript.mjs'),
  powershell: () => import('shiki/langs/powershell.mjs'),
  sql: () => import('shiki/langs/sql.mjs'),
  yaml: () => import('shiki/langs/yaml.mjs'),
  toml: () => import('shiki/langs/toml.mjs'),
  ini: () => import('shiki/langs/ini.mjs'),
  markdown: () => import('shiki/langs/markdown.mjs'),
  diff: () => import('shiki/langs/diff.mjs'),
  python: () => import('shiki/langs/python.mjs'),
  go: () => import('shiki/langs/go.mjs'),
  rust: () => import('shiki/langs/rust.mjs'),
  docker: () => import('shiki/langs/docker.mjs'),
  nginx: () => import('shiki/langs/nginx.mjs'),
  xml: () => import('shiki/langs/xml.mjs'),
  wgsl: () => import('shiki/langs/wgsl.mjs')
};
var aliases = {
  ts: "typescript",
  mts: "typescript",
  cts: "typescript",
  js: "javascript",
  mjs: "javascript",
  cjs: "javascript",
  bash: "shellscript",
  sh: "shellscript",
  shell: "shellscript",
  zsh: "shellscript",
  console: "shellscript",
  ps1: "powershell",
  pwsh: "powershell",
  yml: "yaml",
  md: "markdown",
  py: "python",
  rs: "rust",
  golang: "go",
  dockerfile: "docker",
  json5: "jsonc",
  svg: "xml",
  conf: "nginx",
  patch: "diff"
};
var displayNames = {
  typescript: "TypeScript",
  tsx: "TSX",
  javascript: "JavaScript",
  jsx: "JSX",
  vue: "Vue",
  html: "HTML",
  css: "CSS",
  scss: "SCSS",
  json: "JSON",
  jsonc: "JSONC",
  shellscript: "Shell",
  powershell: "PowerShell",
  sql: "SQL",
  yaml: "YAML",
  toml: "TOML",
  ini: "INI",
  markdown: "Markdown",
  diff: "Diff",
  python: "Python",
  go: "Go",
  rust: "Rust",
  docker: "Dockerfile",
  nginx: "Nginx",
  xml: "XML",
  wgsl: "WGSL"
};
var plainLanguages = /* @__PURE__ */ new Set([
  "",
  "text",
  "txt",
  "plain",
  "plaintext"
]);
function resolveCodeLanguage(language) {
  const key = (language ?? "").trim().toLowerCase();
  if (plainLanguages.has(key)) return "text";
  const name = aliases[key] ?? key;
  return name in languageLoaders ? name : null;
}
function codeLanguageLabel(language, t) {
  const resolved = resolveCodeLanguage(language);
  if (resolved === "text") return markdownLabel(t, "article.markdown.plainText");
  return resolved ? displayNames[resolved] : (language ?? "").trim().slice(0, 24);
}
function collectCodeLanguages(markdown) {
  const found = /* @__PURE__ */ new Set();
  for (const match of markdown.matchAll(/^ {0,3}(?:`{3,}|~{3,})[ \t]*([^\s`{]+)/gm)) {
    const resolved = resolveCodeLanguage(match[1]);
    if (resolved && resolved !== "text") found.add(resolved);
  }
  return [...found];
}
var TOKENIZE_TIME_LIMIT = 5e3;
var corePromise;
var loadedLanguages = /* @__PURE__ */ new Set(["text"]);
function loadCore() {
  corePromise ??= Promise.all([
    import('shiki/core'),
    import('shiki/engine/javascript'),
    import('shiki/themes/github-light.mjs'),
    import('shiki/themes/github-dark-high-contrast.mjs')
  ]).then(([{ createHighlighterCore }, { createJavaScriptRegexEngine }, light, dark]) => createHighlighterCore({
    themes: [light.default, dark.default],
    langs: [],
    engine: createJavaScriptRegexEngine({ forgiving: true })
  })).catch((error) => {
    corePromise = void 0;
    throw error;
  });
  return corePromise;
}
function createFacade(core) {
  return { highlight(code, language) {
    const resolved = resolveCodeLanguage(language);
    if (!resolved || !loadedLanguages.has(resolved)) return null;
    try {
      return core.codeToHtml(code, {
        lang: resolved,
        themes: {
          light: "github-light",
          dark: "github-dark-high-contrast"
        },
        defaultColor: false,
        tokenizeTimeLimit: TOKENIZE_TIME_LIMIT
      }).replace(/(--!?)>/g, "$1&gt;");
    } catch {
      return null;
    }
  } };
}
async function loadCodeHighlighter(languages = []) {
  const core = await loadCore();
  const pending = [...new Set(languages.map(resolveCodeLanguage).filter((name) => !!name))].filter((name) => !loadedLanguages.has(name));
  await Promise.all(pending.map(async (name) => {
    try {
      const module = await languageLoaders[name]();
      await core.loadLanguage(module.default);
      loadedLanguages.add(name);
    } catch {
    }
  }));
  return createFacade(core);
}
async function highlightCode(code, language = "text") {
  try {
    if (!resolveCodeLanguage(language)) return "";
    return (await loadCodeHighlighter([language])).highlight(code, language) ?? "";
  } catch {
    return "";
  }
}
function formatReadTime(readTime, t) {
  const minutes = typeof readTime === "number" ? readTime : Number(/^\s*(\d+)\s*分钟\s*$/.exec(readTime)?.[1]);
  return Number.isFinite(minutes) ? t("article.readTime.minutes", { minutes }) : String(readTime);
}
var StickyHeader_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "StickyHeader",
  __ssrInlineRender: true,
  props: {
    title: {},
    category: {},
    date: {},
    readTime: {}
  },
  setup(__props) {
    useRouter();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "article-sticky-header" }, _attrs))} data-v-fe222dcb><div class="article-sticky-header__inner" data-v-fe222dcb><button type="button" class="article-sticky-header__back" data-v-fe222dcb>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:arrow-left",
        size: "12"
      }, null, _parent));
      _push(`<span data-v-fe222dcb>${ssrInterpolate(_ctx.$t("article.stickyHeader.back"))}</span></button><h1 class="article-sticky-header__title" data-v-fe222dcb>${ssrInterpolate(__props.title)}</h1><div class="article-sticky-header__meta" data-v-fe222dcb><span class="article-sticky-header__meta-item" data-v-fe222dcb>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:calendar",
        size: "12"
      }, null, _parent));
      _push(` ${ssrInterpolate(__props.date)}</span><span class="article-sticky-header__meta-item" data-v-fe222dcb>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:folder",
        size: "12"
      }, null, _parent));
      _push(` ${ssrInterpolate(__props.category)}</span><span class="article-sticky-header__meta-item" data-v-fe222dcb>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:clock",
        size: "12"
      }, null, _parent));
      _push(` ${ssrInterpolate(("formatReadTime" in _ctx ? _ctx.formatReadTime : unref(formatReadTime))(__props.readTime, _ctx.$t))}</span></div></div></header>`);
    };
  }
});
var _sfc_setup$2 = StickyHeader_vue_vue_type_script_setup_true_lang_default.setup;
StickyHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/article/StickyHeader.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var StickyHeader_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(StickyHeader_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-fe222dcb"]]), { __name: "ArticleStickyHeader" });
var HeadingAnchorButton_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "HeadingAnchorButton",
  __ssrInlineRender: true,
  props: {
    headingId: {},
    headingText: {}
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const copied = ref(false);
    const actionLabel = computed(() => copied.value ? t("article.headingAnchor.copied") : t("article.headingAnchor.copy"));
    const copying = ref(false);
    const { success: notifyCopied, warning: notifyCopyFailure } = useToast();
    let copyTimer;
    async function copy() {
      if (copying.value) return;
      copying.value = true;
      copied.value = false;
      if (copyTimer) clearTimeout(copyTimer);
      try {
        const url = new URL((void 0).location.href);
        url.hash = props.headingId;
        await (void 0).clipboard.writeText(url.href);
        copied.value = true;
        notifyCopied(t("article.headingAnchor.toast"));
        copyTimer = setTimeout(() => {
          copied.value = false;
        }, 2e3);
      } catch {
        notifyCopyFailure(t("article.headingAnchor.failed"));
      } finally {
        copying.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonTooltip = Tooltip_default;
      const _component_Icon = components_default;
      _push(ssrRenderComponent(_component_CommonTooltip, mergeProps({
        content: unref(actionLabel),
        placement: "top"
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="${ssrRenderClass([{ "is-copied": unref(copied) }, "heading-anchor"])}"${ssrRenderAttr("aria-label", _ctx.$t("article.headingAnchor.label", {
              action: unref(actionLabel),
              heading: __props.headingText || __props.headingId
            }))}${ssrRenderAttr("aria-busy", unref(copying) || void 0)} data-v-5c9f8686${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: unref(copied) ? "lucide:check" : "lucide:hash",
              size: "16",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`</button>`);
          } else return [createVNode("button", {
            type: "button",
            class: ["heading-anchor", { "is-copied": unref(copied) }],
            "aria-label": _ctx.$t("article.headingAnchor.label", {
              action: unref(actionLabel),
              heading: __props.headingText || __props.headingId
            }),
            "aria-busy": unref(copying) || void 0,
            onClick: copy
          }, [createVNode(_component_Icon, {
            name: unref(copied) ? "lucide:check" : "lucide:hash",
            size: "16",
            "aria-hidden": "true"
          }, null, 8, ["name"])], 10, ["aria-label", "aria-busy"])];
        }),
        _: 1
      }, _parent));
    };
  }
});
var _sfc_setup$1 = HeadingAnchorButton_vue_vue_type_script_setup_true_lang_default.setup;
HeadingAnchorButton_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/article/HeadingAnchorButton.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var HeadingAnchorButton_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(HeadingAnchorButton_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-5c9f8686"]]), { __name: "ArticleHeadingAnchorButton" });
var parser = new MarkdownIt({
  html: false,
  linkify: true
}).use(markdownLinks);
parser.linkify.set({ fuzzyLink: true });
var escapeHtml = parser.utils.escapeHtml;
var normalize = (value) => value.replace(/\s+/g, " ").trim();
function renderEnvironment(environment) {
  return environment;
}
function isDuplicateTitle(tokens, index, title) {
  if (!title || index !== 0 || tokens[index]?.tag !== "h1") return false;
  return normalize(tokens[index + 1]?.content ?? "") === normalize(title);
}
function demotedHeadingTag(tag) {
  const level = Number(tag.slice(1)) || 1;
  return `h${Math.min(level + 1, 6)}`;
}
parser.renderer.rules.heading_open = (tokens, index, options, env, renderer) => {
  const environment = renderEnvironment(env);
  const id = `heading-${++environment.headingIndex}`;
  tokens[index]?.attrSet("id", id);
  if (isDuplicateTitle(tokens, index, environment.title)) {
    tokens[index + 1].children = [];
    tokens[index + 2].hidden = true;
    return "";
  }
  const tag = demotedHeadingTag(tokens[index].tag);
  tokens[index].tag = tag;
  if (tokens[index + 2]?.type === "heading_close") tokens[index + 2].tag = tag;
  tokens[index].attrSet("aria-labelledby", `${id}-text`);
  return `${renderer.renderToken(tokens, index, options)}<span id="${id}-text">`;
};
parser.renderer.rules.heading_close = (tokens, index, options, _environment, renderer) => tokens[index]?.hidden ? "" : `</span><span class="article-heading__anchor"></span>${renderer.renderToken(tokens, index, options)}`;
parser.renderer.rules.fence = (tokens, index, _options, env) => {
  const environment = renderEnvironment(env);
  const token = tokens[index];
  const language = token.info.trim().split(/\s+/)[0] ?? "";
  const code = token.content.replace(/\r?\n$/, "");
  const resolved = resolveCodeLanguage(language);
  const body = (resolved ? environment.highlighter?.highlight(code, resolved) : null) ?? `<pre class="article-code__plain" tabindex="0"><code>${escapeHtml(code)}</code></pre>`;
  const t = environment.markdownLinks?.t;
  const label = codeLanguageLabel(language, t) || markdownLabel(t, "article.markdown.code");
  return `<div class="article-code" data-language="${escapeHtml(resolved ?? "text")}"><div class="article-code__header"><span class="article-code__lang">${escapeHtml(label)}</span><span class="article-code__actions"></span></div>${body}</div>
`;
};
function insideLink(tokens, index) {
  let depth = 0;
  for (let cursor = 0; cursor < index; cursor++) if (tokens[cursor]?.type === "link_open") depth++;
  else if (tokens[cursor]?.type === "link_close") depth--;
  return depth > 0;
}
var defaultImage = parser.renderer.rules.image;
parser.renderer.rules.image = (tokens, index, options, environment, renderer) => {
  const token = tokens[index];
  token.attrSet("loading", "lazy");
  token.attrSet("decoding", "async");
  const src = token.attrGet("src");
  const srcset = managedImageSrcset(typeof src === "string" ? src : null);
  if (srcset) {
    token.attrSet("srcset", srcset);
    token.attrSet("sizes", "(max-width: 768px) 100vw, 800px");
  }
  const image = defaultImage(tokens, index, options, environment, renderer);
  if (insideLink(tokens, index)) return image;
  const alt = normalize(renderer.renderInlineAsText(token.children ?? [], options, environment));
  const t = renderEnvironment(environment).markdownLinks?.t;
  return `<button type="button" class="article-image" data-article-image aria-label="${escapeHtml(alt ? markdownLabel(t, "article.markdown.viewImageWithAlt", { alt }) : markdownLabel(t, "article.markdown.viewImage"))}">${image}</button>`;
};
var allowedStyle = /^\s*(?:(?:--shiki-[a-z-]+\s*:\s*[#\w.%-]+|text-align\s*:\s*(?:left|right|center))\s*(?:;\s*|$))+$/i;
function filterStyle(_node, data) {
  if (data.attrName === "style" && !allowedStyle.test(data.attrValue)) data.keepAttr = false;
}
function renderArticleMarkdown(raw, title, options = {}) {
  const html = parser.render(raw, {
    headingIndex: 0,
    title,
    highlighter: options.highlighter,
    markdownLinks: options
  });
  DOMPurify.addHook("uponSanitizeAttribute", filterStyle);
  try {
    return DOMPurify.sanitize(html, { ADD_ATTR: [
      "loading",
      "decoding",
      "target",
      "rel"
    ] });
  } finally {
    DOMPurify.removeHook("uponSanitizeAttribute", filterStyle);
  }
}
function articleTocItems(items, title) {
  const [first, ...rest] = items;
  return first && first.level === 1 && normalize(first.text) === normalize(title) ? rest : items;
}
var __nuxt_component_3_lazy = defineAsyncComponent(() => import('./ImageLightbox-Dva73o-A.mjs').then((c) => c.default || c));
var Markdown_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  inheritAttrs: false,
  __name: "Markdown",
  __ssrInlineRender: true,
  props: {
    content: {},
    title: {}
  },
  async setup(__props) {
    let __temp, __restore;
    const props = __props;
    const siteUrl = useSiteUrl();
    const highlighter = shallowRef(null);
    const languages = computed(() => collectCodeLanguages(props.content));
    let loading = 0;
    async function ensureHighlighter(names) {
      const ticket = ++loading;
      try {
        const loaded = await loadCodeHighlighter(names);
        if (ticket === loading) highlighter.value = { highlight: (code, language) => loaded.highlight(code, language) };
      } catch {
      }
    }
    useNuxtApp();
    if (languages.value.length && true) [__temp, __restore] = withAsyncContext(() => ensureHighlighter(languages.value)), await __temp, __restore();
    watch(languages, (names, previous) => {
    });
    const { t, locale } = useI18n();
    const html = computed(() => {
      locale.value;
      return renderArticleMarkdown(props.content, props.title, {
        highlighter: highlighter.value,
        siteUrl,
        t
      });
    });
    const rootRef = ref(null);
    const codeBlocks = shallowRef([]);
    const headings = shallowRef([]);
    let generation = 0;
    function collectCopyTargets() {
      const root = rootRef.value;
      if (!root) return;
      generation++;
      codeBlocks.value = [...root.querySelectorAll(".article-code")].flatMap((block, index) => {
        const target = block.querySelector(".article-code__actions");
        const code = block.querySelector("pre code")?.textContent ?? "";
        return target ? [{
          key: `${generation}-${index}`,
          target,
          code
        }] : [];
      });
      headings.value = [...root.querySelectorAll("h2[id], h3[id], h4[id], h5[id], h6[id]")].flatMap((heading, index) => {
        const target = heading.querySelector(".article-heading__anchor");
        const text = (heading.querySelector(`#${heading.id}-text`) ?? heading).textContent?.replace(/\s+/g, " ").trim() ?? "";
        return target ? [{
          key: `${generation}-${index}`,
          target,
          id: heading.id,
          text
        }] : [];
      });
    }
    watch(html, collectCopyTargets, { flush: "post" });
    const lightboxImages = shallowRef([]);
    const lightboxIndex = ref(null);
    watch(html, () => {
      lightboxIndex.value = null;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonMarkdownImages = MarkdownImages_default;
      const _component_ArticleCodeCopyButton = CodeCopyButton_default;
      const _component_ArticleHeadingAnchorButton = HeadingAnchorButton_default;
      const _component_LazyArticleImageLightbox = __nuxt_component_3_lazy;
      _push(`<!--[--><article${ssrRenderAttrs(mergeProps({
        ref_key: "rootRef",
        ref: rootRef
      }, _ctx.$attrs, { class: "article-markdown" }))} data-v-a284fca2>${unref(html) ?? ""}</article>`);
      _push(ssrRenderComponent(_component_CommonMarkdownImages, {
        root: unref(rootRef),
        html: unref(html)
      }, null, _parent));
      _push(`<!--[-->`);
      ssrRenderList$1(unref(codeBlocks), (block) => {
        ssrRenderTeleport(_push, (_push2) => {
          _push2(ssrRenderComponent(_component_ArticleCodeCopyButton, { code: block.code }, null, _parent));
        }, block.target, false, _parent);
      });
      _push(`<!--]--><!--[-->`);
      ssrRenderList$1(unref(headings), (heading) => {
        ssrRenderTeleport(_push, (_push2) => {
          _push2(ssrRenderComponent(_component_ArticleHeadingAnchorButton, {
            "heading-id": heading.id,
            "heading-text": heading.text
          }, null, _parent));
        }, heading.target, false, _parent);
      });
      _push(`<!--]-->`);
      if (unref(lightboxIndex) !== null) _push(ssrRenderComponent(_component_LazyArticleImageLightbox, {
        index: unref(lightboxIndex),
        "onUpdate:index": ($event) => isRef(lightboxIndex) ? lightboxIndex.value = $event : null,
        images: unref(lightboxImages),
        onClose: ($event) => lightboxIndex.value = null
      }, null, _parent));
      else _push(`<!---->`);
      _push(`<!--]-->`);
    };
  }
});
var _sfc_setup = Markdown_vue_vue_type_script_setup_true_lang_default.setup;
Markdown_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/article/Markdown.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Markdown_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Markdown_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-a284fca2"]]), { __name: "ArticleMarkdown" });

export { CodeCopyButton_default as C, Markdown_default as M, StickyHeader_default as S, articleTocItems as a, codeLanguageLabel as c, formatReadTime as f, highlightCode as h };
//# sourceMappingURL=Markdown-DLG0gmKg.mjs.map
