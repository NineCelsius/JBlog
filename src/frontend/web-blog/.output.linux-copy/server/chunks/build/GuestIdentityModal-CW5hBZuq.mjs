import { _ as _plugin_vue_export_helper_default, x as components_default, u as useI18n } from '../virtual/entry.mjs';
import { u as useModalFocus } from './useModalFocus-C_X7mrXZ.mjs';
import { u as useGuestIdentity, a as useQQAvatarEnabled, r as resolveGuestAvatar, i as isQQEmail } from './useGuestIdentity-6neTds_8.mjs';
import { defineComponent, ref, computed, unref, reactive, watch, useSSRContext } from 'vue';
import { ssrRenderTeleport, ssrRenderAttr, ssrRenderComponent, ssrInterpolate, ssrRenderStyle, ssrIncludeBooleanAttr } from 'vue/server-renderer';

var GuestIdentityForm_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "GuestIdentityForm",
  __ssrInlineRender: true,
  props: { initial: {} },
  emits: ["submit"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const qqAvatarEnabled = useQQAvatarEnabled();
    const { t } = useI18n();
    const form = reactive({
      nickname: "",
      email: "",
      website: "",
      avatarUrl: ""
    });
    const avatarLoadError = ref(false);
    const avatarColors = [
      "#5b7cfa",
      "#10b981",
      "#f59e0b",
      "#ef4444",
      "#8b5cf6",
      "#ec4899",
      "#06b6d4",
      "#f97316"
    ];
    const avatarColor = computed(() => {
      const name = form.nickname || "";
      let hash = 0;
      for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
      return avatarColors[Math.abs(hash) % avatarColors.length];
    });
    const avatarLetter = computed(() => {
      const name = form.nickname;
      return name ? name.charAt(0).toUpperCase() : "?";
    });
    watch([() => form.email, () => form.avatarUrl], () => {
      avatarLoadError.value = false;
    });
    const avatarPreviewUrl = computed(() => {
      if (avatarLoadError.value) return "";
      const mock = {
        nickname: form.nickname,
        email: form.email,
        avatarUrl: form.avatarUrl
      };
      return resolveGuestAvatar(mock, qqAvatarEnabled);
    });
    const avatarHint = computed(() => {
      if (form.avatarUrl) return t("layout.guestIdentity.hintCustom");
      if (qqAvatarEnabled && form.email && isQQEmail(form.email)) return t("layout.guestIdentity.hintQQ");
      if (form.nickname) return t("layout.guestIdentity.hintLetter");
      return t("layout.guestIdentity.hintEmpty");
    });
    function populate(identity) {
      if (identity) {
        form.nickname = identity.nickname;
        form.email = identity.email || "";
        form.website = identity.website || "";
        form.avatarUrl = identity.avatarUrl || "";
      }
    }
    watch(() => props.initial, populate, { immediate: true });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<!--[--><div class="guest-id-avatar-preview" data-v-9626b198>`);
      if (unref(avatarPreviewUrl)) _push(`<img${ssrRenderAttr("src", unref(avatarPreviewUrl))} class="guest-id-avatar-preview__img"${ssrRenderAttr("alt", _ctx.$t("layout.guestIdentity.avatarPreview"))} data-v-9626b198>`);
      else _push(`<span class="guest-id-avatar-preview__letter" style="${ssrRenderStyle({ background: unref(avatarColor) })}" data-v-9626b198>${ssrInterpolate(unref(avatarLetter))}</span>`);
      _push(`<span class="guest-id-avatar-preview__hint" data-v-9626b198>${ssrInterpolate(unref(avatarHint))}</span></div><form class="guest-id-form" data-v-9626b198><div class="guest-id-field" data-v-9626b198><label class="guest-id-field__label" for="gid-nickname" data-v-9626b198>${ssrInterpolate(_ctx.$t("layout.guestIdentity.nickname"))} <span class="guest-id-field__required" data-v-9626b198>*</span></label><div class="guest-id-field__input-wrap" data-v-9626b198>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:user",
        size: "14",
        class: "guest-id-field__icon"
      }, null, _parent));
      _push(`<input id="gid-nickname"${ssrRenderAttr("value", unref(form).nickname)} type="text" class="guest-id-field__input"${ssrRenderAttr("placeholder", _ctx.$t("layout.guestIdentity.nicknamePlaceholder"))} maxlength="20" required data-v-9626b198></div></div><div class="guest-id-field" data-v-9626b198><label class="guest-id-field__label" for="gid-email" data-v-9626b198>${ssrInterpolate(_ctx.$t("layout.guestIdentity.email"))} <span class="guest-id-field__optional" data-v-9626b198>${ssrInterpolate(_ctx.$t("layout.guestIdentity.emailHint"))}</span></label><div class="guest-id-field__input-wrap" data-v-9626b198>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:mail",
        size: "14",
        class: "guest-id-field__icon"
      }, null, _parent));
      _push(`<input id="gid-email"${ssrRenderAttr("value", unref(form).email)} type="email" class="guest-id-field__input" placeholder="your@email.com" data-v-9626b198></div></div><div class="guest-id-field" data-v-9626b198><label class="guest-id-field__label" for="gid-website" data-v-9626b198>${ssrInterpolate(_ctx.$t("layout.guestIdentity.website"))} <span class="guest-id-field__optional" data-v-9626b198>${ssrInterpolate(_ctx.$t("layout.guestIdentity.optional"))}</span></label><div class="guest-id-field__input-wrap" data-v-9626b198>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:globe",
        size: "14",
        class: "guest-id-field__icon"
      }, null, _parent));
      _push(`<input id="gid-website"${ssrRenderAttr("value", unref(form).website)} type="url" class="guest-id-field__input" placeholder="https://your-site.com" data-v-9626b198></div></div><div class="guest-id-field" data-v-9626b198><label class="guest-id-field__label" for="gid-avatar" data-v-9626b198>${ssrInterpolate(_ctx.$t("layout.guestIdentity.avatarUrl"))} <span class="guest-id-field__optional" data-v-9626b198>${ssrInterpolate(_ctx.$t("layout.guestIdentity.avatarUrlHint"))}</span></label><div class="guest-id-field__input-wrap" data-v-9626b198>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:image",
        size: "14",
        class: "guest-id-field__icon"
      }, null, _parent));
      _push(`<input id="gid-avatar"${ssrRenderAttr("value", unref(form).avatarUrl)} type="url" class="guest-id-field__input" placeholder="https://example.com/avatar.png" data-v-9626b198></div></div><button type="submit" class="guest-id-submit"${ssrIncludeBooleanAttr(!unref(form).nickname) ? " disabled" : ""} data-v-9626b198>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:check",
        size: "14"
      }, null, _parent));
      _push(`<span data-v-9626b198>${ssrInterpolate(_ctx.$t("layout.guestIdentity.submit"))}</span></button></form><!--]-->`);
    };
  }
});
var _sfc_setup$1 = GuestIdentityForm_vue_vue_type_script_setup_true_lang_default.setup;
GuestIdentityForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/GuestIdentityForm.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var GuestIdentityForm_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(GuestIdentityForm_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-9626b198"]]), { __name: "CommonGuestIdentityForm" });
var GuestIdentityModal_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "GuestIdentityModal",
  __ssrInlineRender: true,
  props: { visible: { type: Boolean } },
  emits: [
    "confirm",
    "cancel",
    "login"
  ],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const props = __props;
    const { guestIdentity, setIdentity } = useGuestIdentity();
    const dialogRef = ref(null);
    useModalFocus(() => props.visible, dialogRef);
    const formInitial = computed(() => props.visible ? guestIdentity.value : null);
    function onFormSubmit(data) {
      setIdentity(data);
      if (guestIdentity.value) emit("confirm", guestIdentity.value);
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonGuestIdentityForm = GuestIdentityForm_default;
      ssrRenderTeleport(_push, (_push2) => {
        if (__props.visible) {
          _push2(`<div class="guest-id-overlay" data-v-597fb4d4><div class="guest-id-modal" role="dialog" aria-modal="true"${ssrRenderAttr("aria-label", _ctx.$t("layout.guestIdentity.dialogLabel"))} tabindex="-1" data-v-597fb4d4><header class="guest-id-modal__header" data-v-597fb4d4>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:user-round-pen",
            size: "16",
            class: "guest-id-modal__icon"
          }, null, _parent));
          _push2(`<h3 class="guest-id-modal__title" data-v-597fb4d4>${ssrInterpolate(_ctx.$t("layout.guestIdentity.title"))}</h3><button type="button" class="guest-id-modal__close"${ssrRenderAttr("aria-label", _ctx.$t("layout.guestIdentity.close"))} data-v-597fb4d4>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            size: "16"
          }, null, _parent));
          _push2(`</button></header><div class="guest-id-modal__body" data-v-597fb4d4><div class="guest-id-notice" data-v-597fb4d4><p class="guest-id-notice__text" data-v-597fb4d4>${ssrInterpolate(_ctx.$t("layout.guestIdentity.notice"))}</p><button type="button" class="guest-id-notice__login" data-v-597fb4d4>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:log-in",
            size: "12"
          }, null, _parent));
          _push2(` ${ssrInterpolate(_ctx.$t("layout.guestIdentity.login"))}</button></div>`);
          _push2(ssrRenderComponent(_component_CommonGuestIdentityForm, {
            initial: unref(formInitial),
            onSubmit: onFormSubmit
          }, null, _parent));
          _push2(`</div></div></div>`);
        } else _push2(`<!---->`);
      }, "body", false, _parent);
    };
  }
});
var _sfc_setup = GuestIdentityModal_vue_vue_type_script_setup_true_lang_default.setup;
GuestIdentityModal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/GuestIdentityModal.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var GuestIdentityModal_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(GuestIdentityModal_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-597fb4d4"]]), { __name: "CommonGuestIdentityModal" });

export { GuestIdentityModal_default as G };
//# sourceMappingURL=GuestIdentityModal-CW5hBZuq.mjs.map
