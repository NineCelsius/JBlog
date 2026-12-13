import { y as __exportAll, _ as _plugin_vue_export_helper_default, u as useI18n, x as components_default } from '../virtual/entry.mjs';
import { u as useModalFocus } from './useModalFocus-C_X7mrXZ.mjs';
import { u as useLoginDrawer } from './useLoginDrawer-D_vXOOgP.mjs';
import { A as AuthLoginForm_default } from './AuthLoginForm-BE_62JJR.mjs';
import { defineComponent, ref, computed, shallowRef, watch, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrInterpolate, ssrRenderStyle } from 'vue/server-renderer';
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
import '@vueuse/core';

var AuthRegisterForm_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "AuthRegisterForm",
  __ssrInlineRender: true,
  emits: ["switchView"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "auth-help" }, _attrs))} data-v-97dbb497><p data-v-97dbb497>${ssrInterpolate(_ctx.$t("interaction.auth.registerText"))}</p><button type="button" class="auth-link" data-v-97dbb497>${ssrInterpolate(_ctx.$t("interaction.auth.backToLogin"))}</button></div>`);
    };
  }
});
var _sfc_setup$3 = AuthRegisterForm_vue_vue_type_script_setup_true_lang_default.setup;
AuthRegisterForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/auth/AuthRegisterForm.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var AuthRegisterForm_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(AuthRegisterForm_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-97dbb497"]]), { __name: "AuthRegisterForm" });
var AuthForgotForm_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "AuthForgotForm",
  __ssrInlineRender: true,
  emits: ["switchView"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "auth-help" }, _attrs))} data-v-023d116f><p data-v-023d116f>${ssrInterpolate(_ctx.$t("interaction.auth.forgotText"))}</p><button type="button" class="auth-link" data-v-023d116f>${ssrInterpolate(_ctx.$t("interaction.auth.backToLogin"))}</button></div>`);
    };
  }
});
var _sfc_setup$2 = AuthForgotForm_vue_vue_type_script_setup_true_lang_default.setup;
AuthForgotForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/auth/AuthForgotForm.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var AuthForgotForm_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(AuthForgotForm_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-023d116f"]]), { __name: "AuthForgotForm" });
var AuthPanel_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "AuthPanel",
  __ssrInlineRender: true,
  props: { titleId: {} },
  setup(__props) {
    const { currentView, close, switchView } = useLoginDrawer();
    const { t } = useI18n();
    const viewTitle = computed(() => {
      return t({
        login: "interaction.auth.titleLogin",
        register: "interaction.auth.titleRegister",
        forgot: "interaction.auth.titleForgot"
      }[currentView.value]);
    });
    const transitionName = ref("auth-slide-left");
    const viewOrder = [
      "login",
      "register",
      "forgot"
    ];
    watch(currentView, (newView, oldView) => {
      const newIdx = viewOrder.indexOf(newView);
      const oldIdx = viewOrder.indexOf(oldView);
      transitionName.value = newIdx > oldIdx ? "auth-slide-left" : "auth-slide-right";
    });
    ref(null);
    const bodyHeight = ref("auto");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_AuthLoginForm = AuthLoginForm_default;
      const _component_AuthRegisterForm = AuthRegisterForm_default;
      const _component_AuthForgotForm = AuthForgotForm_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "auth-panel" }, _attrs))} data-v-c99810cc><div class="auth-panel__header" data-v-c99810cc><h2${ssrRenderAttr("id", __props.titleId)} class="auth-panel__title" data-v-c99810cc>${ssrInterpolate(unref(viewTitle))}</h2><div class="auth-panel__actions" data-v-c99810cc><button type="button" class="auth-panel__close"${ssrRenderAttr("aria-label", _ctx.$t("interaction.auth.close"))} data-v-c99810cc>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:x",
        size: "18"
      }, null, _parent));
      _push(`</button></div></div><div class="auth-panel__body" style="${ssrRenderStyle({ height: unref(bodyHeight) })}" data-v-c99810cc>`);
      if (unref(currentView) === "login") _push(ssrRenderComponent(_component_AuthLoginForm, {
        key: "login",
        onSwitchView: unref(switchView)
      }, null, _parent));
      else if (unref(currentView) === "register") _push(ssrRenderComponent(_component_AuthRegisterForm, {
        key: "register",
        onSwitchView: unref(switchView)
      }, null, _parent));
      else _push(ssrRenderComponent(_component_AuthForgotForm, {
        key: "forgot",
        onSwitchView: unref(switchView)
      }, null, _parent));
      _push(`</div></div>`);
    };
  }
});
var _sfc_setup$1 = AuthPanel_vue_vue_type_script_setup_true_lang_default.setup;
AuthPanel_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/auth/AuthPanel.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var AuthPanel_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(AuthPanel_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-c99810cc"]]), { __name: "AuthPanel" });
function createLoginPanelShape({ width, height, avatarX, avatarY, avatarRadius, gap = 8, cornerRadius = 24 }) {
  if (![
    width,
    height,
    avatarX,
    avatarY,
    avatarRadius,
    gap,
    cornerRadius
  ].every(Number.isFinite) || width <= 1 || height <= 1 || avatarRadius <= 0 || gap < 0 || cornerRadius < 0) return null;
  const left = 0.5, top = 0.5, right = width - 0.5, bottom = height - 0.5;
  const corner = Math.min(cornerRadius, (width - 1) / 2, (height - 1) / 2);
  const prefix = `M ${left + corner} ${top} H ${right - corner} A ${corner} ${corner} 0 0 1 ${right} ${top + corner} V ${bottom - corner} A ${corner} ${corner} 0 0 1 ${right - corner} ${bottom}`;
  const suffix = `V ${top + corner} A ${corner} ${corner} 0 0 1 ${left + corner} ${top} Z`;
  const rounded = `${prefix} H ${left + corner} A ${corner} ${corner} 0 0 1 ${left} ${bottom - corner} ${suffix}`;
  const radius = avatarRadius + gap;
  const center = {
    x: avatarX,
    y: avatarY
  };
  const leftRadius = 10, rightRadius = 10;
  const leftY = bottom - leftRadius, rightY = bottom - rightRadius;
  const leftSquared = (radius + leftRadius) ** 2 - (avatarY - leftY) ** 2;
  const rightSquared = (radius + rightRadius) ** 2 - (avatarY - rightY) ** 2;
  const plain = {
    width,
    height,
    path: rounded,
    notch: null
  };
  if (avatarY - radius >= bottom || leftSquared <= 0 || rightSquared <= 0) return plain;
  const leftCenter = {
    x: avatarX - Math.sqrt(leftSquared),
    y: leftY
  };
  const rightCenter = {
    x: avatarX + Math.sqrt(rightSquared),
    y: rightY
  };
  const tangent = (fillet, filletRadius) => ({
    x: avatarX + (fillet.x - avatarX) * radius / (radius + filletRadius),
    y: avatarY + (fillet.y - avatarY) * radius / (radius + filletRadius)
  });
  const leftTangent = tangent(leftCenter, leftRadius);
  const rightTangent = tangent(rightCenter, rightRadius);
  if (avatarX <= leftCenter.x || avatarY <= rightCenter.y || leftCenter.x <= left + corner || avatarY - radius <= top || rightCenter.x >= right - corner || leftTangent.x >= rightTangent.x) return plain;
  return {
    width,
    height,
    path: `${prefix} H ${rightCenter.x} A ${rightRadius} ${rightRadius} 0 0 1 ${rightTangent.x} ${rightTangent.y} A ${radius} ${radius} 0 0 0 ${leftTangent.x} ${leftTangent.y} A ${leftRadius} ${leftRadius} 0 0 1 ${leftCenter.x} ${bottom} H ${left + corner} A ${corner} ${corner} 0 0 1 ${left} ${bottom - corner} ${suffix}`,
    notch: {
      center,
      radius,
      leftCenter,
      leftRadius,
      leftTangent,
      rightCenter,
      rightRadius,
      rightTangent
    }
  };
}
var loginTitleId = "nexus-login-panel-title";
var StatusFooterLoginPanel_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "StatusFooterLoginPanel",
  __ssrInlineRender: true,
  props: {
    isOpen: { type: Boolean },
    preferModal: { type: Boolean },
    barEl: {},
    avatarEl: {}
  },
  emits: ["close"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const loginPanelRef = ref(null);
    useModalFocus(computed(() => props.isOpen && !props.preferModal), loginPanelRef);
    const loginShape = shallowRef(null);
    let shapeObserver;
    let shapeFrame = 0;
    function measureLoginShape() {
      const panel = loginPanelRef.value;
      const avatar = props.avatarEl;
      const bar = props.barEl;
      if (!panel || !avatar || !bar) return;
      const panelBox = panel.getBoundingClientRect();
      const avatarBox = avatar.getBoundingClientRect();
      const drawerGap = Math.max(0, bar.getBoundingClientRect().top - panelBox.bottom);
      loginShape.value = createLoginPanelShape({
        width: panelBox.width,
        height: panelBox.height,
        avatarX: avatarBox.left + avatarBox.width / 2 - panelBox.left,
        avatarY: avatarBox.top + avatarBox.height / 2 - panelBox.top,
        avatarRadius: avatar.offsetWidth / 2,
        gap: drawerGap + 0.5,
        cornerRadius: parseFloat(getComputedStyle(bar).borderTopLeftRadius)
      });
    }
    function scheduleLoginShape() {
      if (shapeFrame) return;
      shapeFrame = requestAnimationFrame(() => {
        shapeFrame = 0;
        measureLoginShape();
      });
    }
    function stopLoginShape() {
      shapeObserver?.disconnect();
      shapeObserver = void 0;
      if (shapeFrame) cancelAnimationFrame(shapeFrame);
      shapeFrame = 0;
      (void 0).removeEventListener("resize", scheduleLoginShape);
    }
    watch([
      loginPanelRef,
      () => props.isOpen,
      () => props.preferModal,
      () => props.barEl,
      () => props.avatarEl
    ], ([panel, open, modal, bar, avatar]) => {
      stopLoginShape();
      if (!panel || !open || modal) return;
      loginShape.value = null;
      measureLoginShape();
      shapeObserver = new ResizeObserver(scheduleLoginShape);
      for (const element of [
        panel,
        bar,
        avatar
      ]) if (element instanceof HTMLElement) shapeObserver.observe(element);
      (void 0).addEventListener("resize", scheduleLoginShape);
    }, { flush: "post" });
    __expose({ panelEl: loginPanelRef });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AuthPanel = AuthPanel_default;
      if (__props.isOpen && !__props.preferModal) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          ref_key: "loginPanelRef",
          ref: loginPanelRef,
          class: ["nexus-bar__login-panel", { "is-shape-ready": unref(loginShape) }],
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": loginTitleId,
          tabindex: "-1"
        }, _attrs))} data-v-5a746286>`);
        if (unref(loginShape)) _push(`<svg class="nexus-bar__login-surface"${ssrRenderAttr("viewBox", `0 0 ${unref(loginShape).width} ${unref(loginShape).height}`)} preserveAspectRatio="none" aria-hidden="true" focusable="false" data-v-5a746286><path${ssrRenderAttr("d", unref(loginShape).path)} data-v-5a746286></path></svg>`);
        else _push(`<!---->`);
        _push(`<div class="nexus-bar__login-content" data-v-5a746286>`);
        _push(ssrRenderComponent(_component_AuthPanel, { "title-id": loginTitleId }, null, _parent));
        _push(`</div></div>`);
      } else _push(`<!---->`);
    };
  }
});
var StatusFooterLoginPanel_exports = /* @__PURE__ */ __exportAll({ default: () => StatusFooterLoginPanel_default });
var _sfc_setup = StatusFooterLoginPanel_vue_vue_type_script_setup_true_lang_default.setup;
StatusFooterLoginPanel_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../themes/nexus/app/components/StatusFooterLoginPanel.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var StatusFooterLoginPanel_default = /* @__PURE__ */ _plugin_vue_export_helper_default(StatusFooterLoginPanel_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-5a746286"]]);

export { StatusFooterLoginPanel_exports as n, StatusFooterLoginPanel_default as t };
//# sourceMappingURL=StatusFooterLoginPanel-BtmJLyNo.mjs.map
