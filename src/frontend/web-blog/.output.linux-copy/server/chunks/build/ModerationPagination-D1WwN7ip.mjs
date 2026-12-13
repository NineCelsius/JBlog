import { defineComponent, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrIncludeBooleanAttr, ssrRenderSlot, ssrInterpolate, ssrRenderClass, ssrRenderAttr } from 'vue/server-renderer';

var ModerationItem_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ModerationItem",
  __ssrInlineRender: true,
  props: {
    selected: {
      type: Boolean,
      default: false
    },
    selectable: {
      type: Boolean,
      default: false
    },
    selectDisabled: {
      type: Boolean,
      default: false
    },
    selectAriaLabel: { default: "" },
    selectClass: { default: "admin-comments__select" },
    actionsClass: { default: "admin-comments__actions" }
  },
  emits: ["toggle-select"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<li${ssrRenderAttrs(mergeProps({ class: { "is-selected": __props.selected } }, _attrs))}>`);
      if (__props.selectable) {
        _push(`<label class="${ssrRenderClass(__props.selectClass)}">`);
        ssrRenderSlot(_ctx.$slots, "select", {}, () => {
          _push(`<input type="checkbox"${ssrIncludeBooleanAttr(__props.selected) ? " checked" : ""}${ssrIncludeBooleanAttr(__props.selectDisabled) ? " disabled" : ""}${ssrRenderAttr("aria-label", __props.selectAriaLabel)}>`);
        }, _push, _parent);
        _push(`</label>`);
      } else _push(`<!---->`);
      ssrRenderSlot(_ctx.$slots, "header", {}, null, _push, _parent);
      ssrRenderSlot(_ctx.$slots, "meta", {}, null, _push, _parent);
      ssrRenderSlot(_ctx.$slots, "content", {}, null, _push, _parent);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      ssrRenderSlot(_ctx.$slots, "extra", {}, null, _push, _parent);
      if (_ctx.$slots.actions) {
        _push(`<div class="${ssrRenderClass(__props.actionsClass)}">`);
        ssrRenderSlot(_ctx.$slots, "actions", {}, null, _push, _parent);
        _push(`</div>`);
      } else _push(`<!---->`);
      _push(`</li>`);
    };
  }
});
var _sfc_setup$1 = ModerationItem_vue_vue_type_script_setup_true_lang_default.setup;
ModerationItem_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/ModerationItem.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ModerationItem_default = Object.assign(ModerationItem_vue_vue_type_script_setup_true_lang_default, { __name: "AdminModerationItem" });
var ModerationPagination_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ModerationPagination",
  __ssrInlineRender: true,
  props: {
    page: {},
    total: {},
    pageSize: { default: 20 },
    disabled: {
      type: Boolean,
      default: false
    },
    ariaLabel: { default: "" },
    prevLabel: { default: "" },
    nextLabel: { default: "" },
    summary: { default: "" }
  },
  emits: ["prev", "next"],
  setup(__props) {
    const props = __props;
    const totalPages = computed(() => Math.max(1, Math.ceil(props.total / props.pageSize)));
    const summaryText = computed(() => props.summary || `${props.page} / ${totalPages.value}`);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<nav${ssrRenderAttrs(mergeProps({ "aria-label": __props.ariaLabel }, _attrs))}><button type="button"${ssrIncludeBooleanAttr(__props.disabled || __props.page <= 1) ? " disabled" : ""}>`);
      ssrRenderSlot(_ctx.$slots, "prev", {}, () => {
        _push(`${ssrInterpolate(__props.prevLabel)}`);
      }, _push, _parent);
      _push(`</button><span>`);
      ssrRenderSlot(_ctx.$slots, "default", {
        page: __props.page,
        pages: unref(totalPages),
        total: __props.total
      }, () => {
        _push(`${ssrInterpolate(unref(summaryText))}`);
      }, _push, _parent);
      _push(`</span><button type="button"${ssrIncludeBooleanAttr(__props.disabled || __props.page * __props.pageSize >= __props.total) ? " disabled" : ""}>`);
      ssrRenderSlot(_ctx.$slots, "next", {}, () => {
        _push(`${ssrInterpolate(__props.nextLabel)}`);
      }, _push, _parent);
      _push(`</button></nav>`);
    };
  }
});
var _sfc_setup = ModerationPagination_vue_vue_type_script_setup_true_lang_default.setup;
ModerationPagination_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/ModerationPagination.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ModerationPagination_default = Object.assign(ModerationPagination_vue_vue_type_script_setup_true_lang_default, { __name: "AdminModerationPagination" });

export { ModerationPagination_default as M, ModerationItem_default as a };
//# sourceMappingURL=ModerationPagination-D1WwN7ip.mjs.map
