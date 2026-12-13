import { u as useI18n, s as ssrRenderList$1, z as ContentImage_default } from '../virtual/entry.mjs';
import { defineComponent, ref, watch, mergeProps, unref, markRaw, useSSRContext } from 'vue';
import { ssrRenderTeleport, ssrRenderComponent, ssrRenderAttr, ssrRenderAttrs } from 'vue/server-renderer';

var MarkdownImages_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "MarkdownImages",
  __ssrInlineRender: true,
  props: {
    root: {},
    html: {}
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const images = ref([]);
    let generation = 0;
    let lastRoot = null;
    let lastHtml;
    function updateState(item, state) {
      if (state !== "loading") item.failed = state === "error" || state === "empty";
    }
    function splitLink(link, image, target) {
      const before = (void 0).createRange();
      before.selectNodeContents(link);
      before.setEndBefore(image);
      const beforeContent = before.extractContents();
      const after = (void 0).createRange();
      after.selectNodeContents(link);
      after.setStartAfter(image);
      const afterContent = after.extractContents();
      const fragments = [];
      for (const content of [beforeContent, afterContent]) {
        const copy = link.cloneNode(false);
        copy.append(content);
        if (copy.textContent?.trim() || copy.querySelector("img")) fragments.push(copy);
        if (content === beforeContent) fragments.push(target);
      }
      link.replaceWith(...fragments);
    }
    function collectImages() {
      const root = props.root;
      if (!root || lastRoot === root && lastHtml === props.html) return;
      lastRoot = root;
      lastHtml = props.html;
      generation++;
      images.value = [...root.querySelectorAll("img")].map((image, index) => {
        const attrs = Object.fromEntries([
          "src",
          "alt",
          "title",
          "width",
          "height",
          "srcset",
          "sizes",
          "loading",
          "decoding",
          "referrerpolicy"
        ].filter((name) => image.hasAttribute(name)).map((name) => [name, image.getAttribute(name)]));
        if (!attrs.width && !attrs.height && image.naturalWidth && image.naturalHeight) {
          attrs.width = String(image.naturalWidth);
          attrs.height = String(image.naturalHeight);
        }
        const target = (void 0).createElement("span");
        target.className = "markdown-image";
        const preview = image.closest("button[data-article-image]");
        const link = image.closest("a");
        const item = {
          key: `${generation}-${index}`,
          target: markRaw(target),
          attrs,
          failed: false
        };
        if (preview) {
          item.preview = preview.getAttribute("aria-label") || t("layout.markdownImages.preview");
          preview.replaceWith(target);
        } else if (link) {
          item.link = Object.fromEntries([
            "href",
            "target",
            "rel",
            "title"
          ].filter((name) => link.hasAttribute(name)).map((name) => [name, link.getAttribute(name)]));
          splitLink(link, image, target);
        } else image.replaceWith(target);
        return item;
      });
    }
    watch(() => [props.root, props.html], collectImages, { flush: "post" });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonContentImage = ContentImage_default;
      _push(`<!--[-->`);
      ssrRenderList$1(unref(images), (item) => {
        ssrRenderTeleport(_push, (_push2) => {
          _push2(ssrRenderComponent(_component_CommonContentImage, mergeProps({ ref_for: true }, item.attrs, {
            native: "",
            class: "markdown-image__content",
            onState: ($event) => updateState(item, $event)
          }), null, _parent));
          if (item.preview && !item.failed) _push2(`<button type="button" class="markdown-image__action" data-article-image${ssrRenderAttr("aria-label", item.preview)}></button>`);
          else if (item.link && !item.failed) _push2(`<a${ssrRenderAttrs(mergeProps({ ref_for: true }, item.link, {
            class: "markdown-image__action",
            "aria-label": item.attrs.alt || _ctx.$t("layout.markdownImages.openLink")
          }))}></a>`);
          else _push2(`<!---->`);
        }, item.target, false, _parent);
      });
      _push(`<!--]-->`);
    };
  }
});
var _sfc_setup = MarkdownImages_vue_vue_type_script_setup_true_lang_default.setup;
MarkdownImages_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/MarkdownImages.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var MarkdownImages_default = Object.assign(MarkdownImages_vue_vue_type_script_setup_true_lang_default, { __name: "CommonMarkdownImages" });

export { MarkdownImages_default as M };
//# sourceMappingURL=MarkdownImages-Kj2hnV4c.mjs.map
