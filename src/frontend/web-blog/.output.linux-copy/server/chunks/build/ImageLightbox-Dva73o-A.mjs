import { _ as _plugin_vue_export_helper_default, u as useI18n, x as components_default } from '../virtual/entry.mjs';
import { I as ImageFrame_default } from './ImageFrame-CjeLd5cK.mjs';
import { u as useModalFocus } from './useModalFocus-C_X7mrXZ.mjs';
import { defineComponent, computed, useId, ref, unref, useSSRContext } from 'vue';
import { ssrRenderTeleport, ssrRenderAttr, ssrRenderComponent, ssrInterpolate, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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

var ImageLightbox_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ImageLightbox",
  __ssrInlineRender: true,
  props: {
    images: {},
    index: {}
  },
  emits: ["close", "update:index"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const image = computed(() => props.images[props.index] ?? null);
    const captionId = useId();
    const { t } = useI18n();
    const dialogLabel = computed(() => props.images.length > 1 ? t("article.lightbox.dialogPosition", {
      index: props.index + 1,
      total: props.images.length
    }) : t("article.lightbox.dialog"));
    const dialogRef = ref(null);
    ref(null);
    useModalFocus(() => !!image.value, dialogRef);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonImageFrame = ImageFrame_default;
      ssrRenderTeleport(_push, (_push2) => {
        if (unref(image)) {
          _push2(`<div class="article-lightbox" role="dialog" aria-modal="true"${ssrRenderAttr("aria-label", unref(dialogLabel))}${ssrRenderAttr("aria-describedby", unref(captionId))} tabindex="-1" data-v-33792d9b><button type="button" class="article-lightbox__close"${ssrRenderAttr("aria-label", _ctx.$t("article.lightbox.close"))} data-v-33792d9b>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            size: "22",
            "aria-hidden": "true"
          }, null, _parent));
          _push2(`</button><figure class="article-lightbox__figure" data-v-33792d9b>`);
          _push2(ssrRenderComponent(_component_CommonImageFrame, {
            key: unref(image).src,
            class: "article-lightbox__image",
            src: unref(image).src,
            alt: unref(image).alt,
            loading: "eager",
            fit: "contain",
            "max-height": "calc(100dvh - 11rem)"
          }, null, _parent));
          _push2(`<figcaption${ssrRenderAttr("id", unref(captionId))} class="article-lightbox__caption" aria-live="polite" data-v-33792d9b>`);
          if (unref(image).alt) _push2(`<span data-v-33792d9b>${ssrInterpolate(unref(image).alt)}</span>`);
          else _push2(`<span class="article-lightbox__muted" data-v-33792d9b>${ssrInterpolate(_ctx.$t("article.lightbox.noAlt"))}</span>`);
          if (__props.images.length > 1) _push2(`<span class="article-lightbox__count" data-v-33792d9b>${ssrInterpolate(__props.index + 1)} / ${ssrInterpolate(__props.images.length)}</span>`);
          else _push2(`<!---->`);
          _push2(`</figcaption></figure>`);
          if (__props.images.length > 1) {
            _push2(`<nav class="article-lightbox__nav"${ssrRenderAttr("aria-label", _ctx.$t("article.lightbox.nav"))} data-v-33792d9b><button type="button"${ssrIncludeBooleanAttr(__props.index <= 0) ? " disabled" : ""}${ssrRenderAttr("aria-label", _ctx.$t("article.lightbox.previous"))} data-v-33792d9b>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:chevron-left",
              size: "20",
              "aria-hidden": "true"
            }, null, _parent));
            _push2(`<span data-v-33792d9b>${ssrInterpolate(_ctx.$t("article.lightbox.previous"))}</span></button><button type="button"${ssrIncludeBooleanAttr(__props.index >= __props.images.length - 1) ? " disabled" : ""}${ssrRenderAttr("aria-label", _ctx.$t("article.lightbox.next"))} data-v-33792d9b><span data-v-33792d9b>${ssrInterpolate(_ctx.$t("article.lightbox.next"))}</span>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:chevron-right",
              size: "20",
              "aria-hidden": "true"
            }, null, _parent));
            _push2(`</button></nav>`);
          } else _push2(`<!---->`);
          _push2(`</div>`);
        } else _push2(`<!---->`);
      }, "body", false, _parent);
    };
  }
});
var _sfc_setup = ImageLightbox_vue_vue_type_script_setup_true_lang_default.setup;
ImageLightbox_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/article/ImageLightbox.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ImageLightbox_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ImageLightbox_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-33792d9b"]]), { __name: "ArticleImageLightbox" });

export { ImageLightbox_default as default };
//# sourceMappingURL=ImageLightbox-Dva73o-A.mjs.map
