import { _ as _plugin_vue_export_helper_default, b as useCurrentUser, u as useI18n, x as components_default, j as useToast } from '../virtual/entry.mjs';
import { u as useLoginDrawer } from './useLoginDrawer-D_vXOOgP.mjs';
import { defineComponent, toRefs, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderDynamicModel, ssrRenderComponent } from 'vue/server-renderer';

var AuthLoginForm_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "AuthLoginForm",
  __ssrInlineRender: true,
  props: { hideHint: { type: Boolean } },
  emits: ["switchView", "authenticated"],
  setup(__props, { emit: __emit }) {
    const { hideHint } = toRefs(__props);
    const { login } = useCurrentUser();
    const { close } = useLoginDrawer();
    const { success } = useToast();
    const { t } = useI18n();
    const username = ref("");
    const password = ref("");
    const showPassword = ref(false);
    const submitting = ref(false);
    const hydrated = ref(false);
    const errorMessage = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<form${ssrRenderAttrs(mergeProps({ class: "auth-login" }, _attrs))} data-v-bb337baa>`);
      if (!unref(hideHint)) _push(`<p class="auth-login__hint" data-v-bb337baa>${ssrInterpolate(_ctx.$t("interaction.auth.loginHint"))}</p>`);
      else _push(`<!---->`);
      _push(`<div class="auth-field" data-v-bb337baa><label class="auth-field__label" for="login-username" data-v-bb337baa>${ssrInterpolate(_ctx.$t("interaction.auth.username"))}</label><input id="login-username"${ssrRenderAttr("value", unref(username))} class="input-field auth-field__input" autocomplete="username" maxlength="64" required${ssrRenderAttr("aria-invalid", !!unref(errorMessage) || void 0)}${ssrRenderAttr("aria-describedby", unref(errorMessage) ? "login-error" : void 0)}${ssrIncludeBooleanAttr(unref(submitting) || !unref(hydrated)) ? " disabled" : ""} data-v-bb337baa></div><div class="auth-field" data-v-bb337baa><label class="auth-field__label" for="login-password" data-v-bb337baa>${ssrInterpolate(_ctx.$t("interaction.auth.password"))}</label><div class="auth-field__password-wrapper" data-v-bb337baa><input id="login-password"${ssrRenderDynamicModel(unref(showPassword) ? "text" : "password", unref(password), null)}${ssrRenderAttr("type", unref(showPassword) ? "text" : "password")} class="input-field auth-field__input" autocomplete="current-password" maxlength="128" required${ssrRenderAttr("aria-invalid", !!unref(errorMessage) || void 0)}${ssrRenderAttr("aria-describedby", unref(errorMessage) ? "login-error" : void 0)}${ssrIncludeBooleanAttr(unref(submitting) || !unref(hydrated)) ? " disabled" : ""} data-v-bb337baa><button type="button" class="auth-field__password-toggle"${ssrRenderAttr("aria-label", unref(showPassword) ? unref(t)("interaction.auth.hidePassword") : unref(t)("interaction.auth.showPassword"))}${ssrRenderAttr("aria-pressed", unref(showPassword))} aria-controls="login-password" tabindex="-1" data-v-bb337baa>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: unref(showPassword) ? "lucide:eye-off" : "lucide:eye",
        "aria-hidden": "true"
      }, null, _parent));
      _push(`</button></div></div>`);
      if (unref(errorMessage)) _push(`<p id="login-error" role="alert" data-v-bb337baa>${ssrInterpolate(unref(errorMessage))}</p>`);
      else _push(`<!---->`);
      _push(`<button${ssrRenderAttr("aria-busy", unref(submitting))} type="submit" class="btn-primary auth-submit"${ssrIncludeBooleanAttr(unref(submitting) || !unref(hydrated)) ? " disabled" : ""} data-v-bb337baa>${ssrInterpolate(unref(submitting) ? _ctx.$t("interaction.auth.submitting") : _ctx.$t("interaction.auth.submit"))}</button><button type="button" class="auth-link" data-v-bb337baa>${ssrInterpolate(_ctx.$t("interaction.auth.help"))}</button></form>`);
    };
  }
});
var _sfc_setup = AuthLoginForm_vue_vue_type_script_setup_true_lang_default.setup;
AuthLoginForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/auth/AuthLoginForm.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var AuthLoginForm_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(AuthLoginForm_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-bb337baa"]]), { __name: "AuthLoginForm" });

export { AuthLoginForm_default as A };
//# sourceMappingURL=AuthLoginForm-BE_62JJR.mjs.map
