import { _ as _plugin_vue_export_helper_default, u as useI18n, w as usePageSeo, b as useCurrentUser, a_ as useTabSettings, C as ClientOnly, a$ as useTabCommandPalette, d as useNuxtApp, f as useState, j as useToast, aQ as useColorMode, D as formatDate, Z as formatDateTime, x as components_default, s as ssrRenderList$1, L as useMotionPreference, aF as useSiteInfo, h as useRuntimeConfig } from '../virtual/entry.mjs';
import { u as useModalFocus } from './useModalFocus-C_X7mrXZ.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { u as useLoginDrawer } from './useLoginDrawer-D_vXOOgP.mjs';
import { m as mockOwnerUser } from './mock-DIVmYxG-.mjs';
import { S as SearchHighlight_default } from './SearchHighlight-DEAyrB9L.mjs';
import { defineComponent, ref, computed, watch, mergeProps, unref, isRef, watchEffect, nextTick, useModel, mergeModels, reactive, resolveComponent, withCtx, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderClass, ssrRenderStyle, ssrRenderTeleport, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import Fuse from 'fuse.js';
import { useSortable } from '@vueuse/integrations/useSortable';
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
import './splitHighlight-C44qmKKN.mjs';

function buildExportJson(payload) {
  return JSON.stringify(payload, null, 2);
}
function triggerDownload(filename, content) {
}
var u = (id, size = 2400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${size}&q=80`;
var builtinWallpapers = [
  {
    id: "mountain-dawn",
    nameKey: "misc.tab.wallpapers.mountainDawn",
    url: u("photo-1506905925346-21bda4d32df4"),
    thumb: u("photo-1506905925346-21bda4d32df4", 480),
    darkFriendly: true
  },
  {
    id: "forest-fog",
    nameKey: "misc.tab.wallpapers.forestFog",
    url: u("photo-1448375240586-882707db888b"),
    thumb: u("photo-1448375240586-882707db888b", 480),
    darkFriendly: true
  },
  {
    id: "ocean-horizon",
    nameKey: "misc.tab.wallpapers.oceanHorizon",
    url: u("photo-1505142468610-359e7d316be0"),
    thumb: u("photo-1505142468610-359e7d316be0", 480)
  },
  {
    id: "desert-dunes",
    nameKey: "misc.tab.wallpapers.desertDunes",
    url: u("photo-1509316975850-ff9c5deb0cd9"),
    thumb: u("photo-1509316975850-ff9c5deb0cd9", 480)
  },
  {
    id: "city-night",
    nameKey: "misc.tab.wallpapers.cityNight",
    url: u("photo-1519501025264-65ba15a82390"),
    thumb: u("photo-1519501025264-65ba15a82390", 480),
    darkFriendly: true
  },
  {
    id: "aurora",
    nameKey: "misc.tab.wallpapers.aurora",
    url: u("photo-1483347756197-71ef80e95f73"),
    thumb: u("photo-1483347756197-71ef80e95f73", 480),
    darkFriendly: true
  },
  {
    id: "pastel-sky",
    nameKey: "misc.tab.wallpapers.pastelSky",
    url: u("photo-1513151233558-d860c5398176"),
    thumb: u("photo-1513151233558-d860c5398176", 480)
  },
  {
    id: "abstract-gradient",
    nameKey: "misc.tab.wallpapers.abstractGradient",
    url: u("photo-1557672172-298e090bd0f1"),
    thumb: u("photo-1557672172-298e090bd0f1", 480)
  },
  {
    id: "deep-space",
    nameKey: "misc.tab.wallpapers.deepSpace",
    url: u("photo-1419242902214-272b3f66ee7a"),
    thumb: u("photo-1419242902214-272b3f66ee7a", 480),
    darkFriendly: true
  },
  {
    id: "minimal-white",
    nameKey: "misc.tab.wallpapers.minimalWhite",
    url: u("photo-1497864149936-d3163f0c0f4b"),
    thumb: u("photo-1497864149936-d3163f0c0f4b", 480)
  }
];
function findWallpaper(id) {
  if (!id) return null;
  return builtinWallpapers.find((w) => w.id === id) ?? null;
}
function request(mode, op) {
  return Promise.reject(/* @__PURE__ */ new Error("IndexedDB unavailable"));
}
function idbSet(key, blob) {
  return request().then(() => void 0);
}
function idbGet(key) {
  return request().then((v) => v ?? null);
}
function idbDel(key) {
  return request().then(() => void 0);
}
var TabWallpaperLayer_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabWallpaperLayer",
  __ssrInlineRender: true,
  setup(__props) {
    const { settings } = useTabSettings();
    const s = settings;
    const colorMode = useColorMode();
    const active = computed(() => {
      if (s.value.wallpaperIndependent) return colorMode.value === "dark" ? s.value.wallpaperDark : s.value.wallpaperLight;
      return s.value.wallpaperLight;
    });
    computed(() => active.value.kind !== "none");
    watchEffect(() => {
    });
    const objectUrl = ref(null);
    watchEffect(async (onCleanup) => {
      if (active.value.kind !== "upload" || !active.value.uploadKey) {
        if (objectUrl.value) {
          URL.revokeObjectURL(objectUrl.value);
          objectUrl.value = null;
        }
        return;
      }
      try {
        const blob = await idbGet(active.value.uploadKey);
        if (!blob) {
          objectUrl.value = null;
          return;
        }
        const url = URL.createObjectURL(blob);
        objectUrl.value = url;
        onCleanup(() => URL.revokeObjectURL(url));
      } catch {
        objectUrl.value = null;
      }
    });
    computed(() => {
      const a = active.value;
      const blur = s.value.wallpaperBlur;
      const base = {
        filter: blur > 0 ? `blur(${blur}px)` : "",
        transform: blur > 0 ? "scale(1.08)" : ""
      };
      switch (a.kind) {
        case "solid":
          return {
            ...base,
            background: a.solidColor ?? "#0f172a"
          };
        case "gradient": {
          const g = a.gradient;
          if (!g) return {
            ...base,
            background: "#0f172a"
          };
          const stops = [
            g.from,
            g.via,
            g.to
          ].filter(Boolean).join(", ");
          return {
            ...base,
            background: `linear-gradient(${g.angle}deg, ${stops})`
          };
        }
        case "preset": {
          const wp = findWallpaper(a.presetId);
          if (!wp) return { ...base };
          return {
            ...base,
            backgroundImage: `url(${wp.url})`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          };
        }
        case "url":
          return {
            ...base,
            backgroundImage: `url(${a.url ?? ""})`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          };
        case "upload":
          return objectUrl.value ? {
            ...base,
            backgroundImage: `url(${objectUrl.value})`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          } : { ...base };
        default:
          return {};
      }
    });
    const maskOpacity = computed(() => s.value.wallpaperMaskOpacity);
    computed(() => ({
      background: colorMode.value === "dark" ? "rgba(0,0,0,1)" : "rgba(255,255,255,1)",
      opacity: String(maskOpacity.value)
    }));
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(ClientOnly, _attrs, {}, _parent));
    };
  }
});
var _sfc_setup$26 = TabWallpaperLayer_vue_vue_type_script_setup_true_lang_default.setup;
TabWallpaperLayer_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/TabWallpaperLayer.vue");
  return _sfc_setup$26 ? _sfc_setup$26(props, ctx) : void 0;
};
var TabWallpaperLayer_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabWallpaperLayer_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-c8879e62"]]), { __name: "TabWallpaperLayer" });
var TabGreetingHeader_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabGreetingHeader",
  __ssrInlineRender: true,
  props: {
    settings: {},
    currentUser: { default: null },
    isLoggedIn: {
      type: Boolean,
      default: false
    }
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const greeting = computed(() => {
      const h = (/* @__PURE__ */ new Date()).getHours();
      if (h < 6) return t("misc.tab.page.greeting.lateNight");
      if (h < 11) return t("misc.tab.page.greeting.morning");
      if (h < 14) return t("misc.tab.page.greeting.noon");
      if (h < 18) return t("misc.tab.page.greeting.afternoon");
      if (h < 22) return t("misc.tab.page.greeting.evening");
      return t("misc.tab.page.greeting.lateNight");
    });
    const greetingLine = computed(() => {
      if (!props.isLoggedIn) return t("misc.tab.page.guestWelcome", { name: mockOwnerUser.nickname });
      return t("misc.tab.page.greetingLine", {
        greeting: greeting.value,
        name: props.currentUser?.nickname ?? ""
      });
    });
    const today = computed(() => {
      const d = /* @__PURE__ */ new Date();
      let str = t("misc.tab.page.date", {
        year: d.getFullYear(),
        month: d.getMonth() + 1,
        monthName: formatDate(d, { month: "long" }),
        day: d.getDate(),
        weekday: formatDate(d, { weekday: "long" })
      });
      if (props.settings.showSeconds) str += ` \xB7 ${formatDateTime(d, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      })}`;
      return str;
    });
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.settings.showGreeting || __props.settings.showDate) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "tabs-page__greeting" }, _attrs))} data-v-57abf025>`);
        if (__props.settings.showGreeting) _push(`<h1 class="tabs-page__hello" data-v-57abf025>${ssrInterpolate(unref(greetingLine))}</h1>`);
        else _push(`<!---->`);
        if (__props.settings.showDate) _push(`<p class="tabs-page__date" data-v-57abf025>${ssrInterpolate(unref(today))}</p>`);
        else _push(`<!---->`);
        _push(`</div>`);
      } else _push(`<!---->`);
    };
  }
});
var _sfc_setup$25 = TabGreetingHeader_vue_vue_type_script_setup_true_lang_default.setup;
TabGreetingHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/TabGreetingHeader.vue");
  return _sfc_setup$25 ? _sfc_setup$25(props, ctx) : void 0;
};
var TabGreetingHeader_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabGreetingHeader_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-57abf025"]]), { __name: "TabGreetingHeader" });
function useTabRepository() {
  const { $tabRepo } = useNuxtApp();
  if (!$tabRepo) throw new Error("tabRepo \u672A\u6CE8\u5165\uFF0C\u8BF7\u68C0\u67E5 plugins/repositories.ts \u662F\u5426\u542F\u7528");
  return $tabRepo;
}
function createTabBookmarkSession() {
  const repo = useTabRepository();
  const { currentUser, isLoggedIn } = useCurrentUser();
  const contentOwnerId = computed(() => currentUser.value?.role === "owner" ? mockOwnerUser.id : currentUser.value?.id ?? mockOwnerUser.id);
  const { open: openLoginDrawer } = useLoginDrawer();
  const { t } = useNuxtApp().$i18n;
  const categories = useState("tab-categories", () => []);
  const bookmarks = useState("tab-bookmarks", () => []);
  const loaded = useState("tab-loaded", () => false);
  const loading = useState("tab-loading", () => false);
  const error = useState("tab-error", () => null);
  const activeCategoryId = useState("tab-active-category", () => null);
  const viewingScope = useState("tab-viewing-scope", () => "owner");
  const isReadOnly = computed(() => !isLoggedIn.value);
  const canWrite = () => isLoggedIn.value && !!currentUser.value;
  function requireLogin() {
    if (canWrite()) return true;
    openLoginDrawer("login");
    return false;
  }
  return {
    repo,
    currentUser,
    isLoggedIn,
    contentOwnerId,
    t,
    categories,
    bookmarks,
    loaded,
    loading,
    error,
    activeCategoryId,
    viewingScope,
    isReadOnly,
    canWrite,
    requireLogin
  };
}
var mockSeedByUserId = {
  "owner-001": {
    categories: [
      {
        name: "\u4E3B\u9875",
        icon: "lucide:home",
        color: ""
      },
      {
        name: "AI",
        icon: "lucide:sparkles",
        color: ""
      },
      {
        name: "\u7A0B\u5E8F\u5458",
        icon: "lucide:terminal",
        color: ""
      },
      {
        name: "\u8BBE\u8BA1",
        icon: "lucide:palette",
        color: ""
      },
      {
        name: "\u4EA7\u54C1",
        icon: "lucide:box",
        color: ""
      },
      {
        name: "\u5A31\u4E50",
        icon: "lucide:music",
        color: ""
      },
      {
        name: "\u6E38\u620F",
        icon: "lucide:gamepad-2",
        color: ""
      }
    ],
    bookmarks: [
      {
        categoryName: "\u4E3B\u9875",
        name: "Google",
        url: "https://www.google.com",
        icon: "G",
        color: "#4285f4"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "GitHub",
        url: "https://github.com",
        icon: "lucide:github",
        color: "#24292f"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "YouTube",
        url: "https://www.youtube.com",
        icon: "lucide:youtube",
        color: "#ff0000"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Twitter",
        url: "https://twitter.com",
        icon: "lucide:twitter",
        color: "#1da1f2"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Gmail",
        url: "https://mail.google.com",
        icon: "lucide:mail",
        color: "#ea4335"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Reddit",
        url: "https://www.reddit.com",
        icon: "R",
        color: "#ff4500"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Wikipedia",
        url: "https://www.wikipedia.org",
        icon: "W",
        color: "#333333"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Stack Overflow",
        url: "https://stackoverflow.com",
        icon: "S",
        color: "#f48024"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Bilibili",
        url: "https://www.bilibili.com",
        icon: "B",
        color: "#00a1d6"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "\u77E5\u4E4E",
        url: "https://www.zhihu.com",
        icon: "\u77E5",
        color: "#0084ff"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "\u5FAE\u535A",
        url: "https://weibo.com",
        icon: "\u5FAE",
        color: "#e6162d"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "V2EX",
        url: "https://www.v2ex.com",
        icon: "V",
        color: "#333333"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "\u6398\u91D1",
        url: "https://juejin.cn",
        icon: "\u6398",
        color: "#1e80ff"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Notion",
        url: "https://www.notion.so",
        icon: "N",
        color: "#000000"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Figma",
        url: "https://www.figma.com",
        icon: "lucide:figma",
        color: "#a259ff"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Vercel",
        url: "https://vercel.com",
        icon: "\u25B2",
        color: "#000000"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Netlify",
        url: "https://www.netlify.com",
        icon: "N",
        color: "#00c7b7"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Cloudflare",
        url: "https://www.cloudflare.com",
        icon: "C",
        color: "#f38020"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "NPM",
        url: "https://www.npmjs.com",
        icon: "N",
        color: "#cb3837"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "MDN",
        url: "https://developer.mozilla.org",
        icon: "M",
        color: "#000000"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Can I Use",
        url: "https://caniuse.com",
        icon: "C",
        color: "#263238"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Google Maps",
        url: "https://maps.google.com",
        icon: "lucide:map",
        color: "#34a853"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Google Drive",
        url: "https://drive.google.com",
        icon: "lucide:hard-drive",
        color: "#4285f4"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Amazon",
        url: "https://www.amazon.com",
        icon: "A",
        color: "#ff9900"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "LinkedIn",
        url: "https://www.linkedin.com",
        icon: "lucide:linkedin",
        color: "#0a66c2"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Discord",
        url: "https://discord.com",
        icon: "D",
        color: "#5865f2"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Slack",
        url: "https://slack.com",
        icon: "lucide:slack",
        color: "#4a154b"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Medium",
        url: "https://medium.com",
        icon: "M",
        color: "#000000"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Dev.to",
        url: "https://dev.to",
        icon: "D",
        color: "#0a0a0a"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Product Hunt",
        url: "https://www.producthunt.com",
        icon: "P",
        color: "#da552f"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Hacker News",
        url: "https://news.ycombinator.com",
        icon: "Y",
        color: "#ff6600"
      },
      {
        categoryName: "\u4E3B\u9875",
        name: "Twitch",
        url: "https://www.twitch.tv",
        icon: "lucide:twitch",
        color: "#9146ff"
      },
      {
        categoryName: "AI",
        name: "ChatGPT",
        url: "https://chat.openai.com",
        icon: "lucide:bot",
        color: "#10a37f"
      },
      {
        categoryName: "AI",
        name: "Claude",
        url: "https://claude.ai",
        icon: "lucide:sparkles",
        color: "#d4a574"
      },
      {
        categoryName: "AI",
        name: "Midjourney",
        url: "https://www.midjourney.com",
        icon: "M",
        color: "#000000"
      },
      {
        categoryName: "AI",
        name: "Gemini",
        url: "https://gemini.google.com",
        icon: "G",
        color: "#4285f4"
      },
      {
        categoryName: "AI",
        name: "Perplexity",
        url: "https://www.perplexity.ai",
        icon: "P",
        color: "#20808d"
      },
      {
        categoryName: "AI",
        name: "HuggingFace",
        url: "https://huggingface.co",
        icon: "H",
        color: "#ffbd45"
      },
      {
        categoryName: "AI",
        name: "Stable Diffusion",
        url: "https://stability.ai",
        icon: "S",
        color: "#7c3aed"
      },
      {
        categoryName: "AI",
        name: "Poe",
        url: "https://poe.com",
        icon: "P",
        color: "#6c5ce7"
      },
      {
        categoryName: "AI",
        name: "Cursor",
        url: "https://cursor.com",
        icon: "C",
        color: "#000000"
      },
      {
        categoryName: "AI",
        name: "Copilot",
        url: "https://copilot.microsoft.com",
        icon: "C",
        color: "#0078d4"
      },
      {
        categoryName: "\u7A0B\u5E8F\u5458",
        name: "Vue.js",
        url: "https://vuejs.org",
        icon: "V",
        color: "#42b883"
      },
      {
        categoryName: "\u7A0B\u5E8F\u5458",
        name: "Nuxt",
        url: "https://nuxt.com",
        icon: "N",
        color: "#00dc82"
      },
      {
        categoryName: "\u7A0B\u5E8F\u5458",
        name: "React",
        url: "https://react.dev",
        icon: "R",
        color: "#61dafb"
      },
      {
        categoryName: "\u7A0B\u5E8F\u5458",
        name: "Next.js",
        url: "https://nextjs.org",
        icon: "N",
        color: "#000000"
      },
      {
        categoryName: "\u7A0B\u5E8F\u5458",
        name: "TypeScript",
        url: "https://www.typescriptlang.org",
        icon: "T",
        color: "#3178c6"
      },
      {
        categoryName: "\u7A0B\u5E8F\u5458",
        name: "Tailwind CSS",
        url: "https://tailwindcss.com",
        icon: "T",
        color: "#06b6d4"
      },
      {
        categoryName: "\u7A0B\u5E8F\u5458",
        name: "Vite",
        url: "https://vitejs.dev",
        icon: "V",
        color: "#646cff"
      },
      {
        categoryName: "\u7A0B\u5E8F\u5458",
        name: "CodePen",
        url: "https://codepen.io",
        icon: "lucide:codepen",
        color: "#1e1f26"
      },
      {
        categoryName: "\u7A0B\u5E8F\u5458",
        name: "Docker Hub",
        url: "https://hub.docker.com",
        icon: "D",
        color: "#2496ed"
      },
      {
        categoryName: "\u7A0B\u5E8F\u5458",
        name: "Rust",
        url: "https://www.rust-lang.org",
        icon: "R",
        color: "#000000"
      },
      {
        categoryName: "\u7A0B\u5E8F\u5458",
        name: "Go",
        url: "https://go.dev",
        icon: "G",
        color: "#00add8"
      },
      {
        categoryName: "\u7A0B\u5E8F\u5458",
        name: "Python",
        url: "https://python.org",
        icon: "P",
        color: "#3776ab"
      },
      {
        categoryName: "\u8BBE\u8BA1",
        name: "Dribbble",
        url: "https://dribbble.com",
        icon: "lucide:dribbble",
        color: "#ea4c89"
      },
      {
        categoryName: "\u8BBE\u8BA1",
        name: "Behance",
        url: "https://www.behance.net",
        icon: "B",
        color: "#1769ff"
      },
      {
        categoryName: "\u8BBE\u8BA1",
        name: "Unsplash",
        url: "https://unsplash.com",
        icon: "U",
        color: "#000000"
      },
      {
        categoryName: "\u8BBE\u8BA1",
        name: "Pinterest",
        url: "https://www.pinterest.com",
        icon: "P",
        color: "#e60023"
      },
      {
        categoryName: "\u8BBE\u8BA1",
        name: "Coolors",
        url: "https://coolors.co",
        icon: "C",
        color: "#0a84ff"
      },
      {
        categoryName: "\u8BBE\u8BA1",
        name: "Font Awesome",
        url: "https://fontawesome.com",
        icon: "F",
        color: "#228ae6"
      },
      {
        categoryName: "\u8BBE\u8BA1",
        name: "Google Fonts",
        url: "https://fonts.google.com",
        icon: "G",
        color: "#4285f4"
      },
      {
        categoryName: "\u8BBE\u8BA1",
        name: "Lucide Icons",
        url: "https://lucide.dev",
        icon: "L",
        color: "#f56565"
      },
      {
        categoryName: "\u4EA7\u54C1",
        name: "Product Hunt",
        url: "https://www.producthunt.com",
        icon: "P",
        color: "#da552f"
      },
      {
        categoryName: "\u4EA7\u54C1",
        name: "Indie Hackers",
        url: "https://www.indiehackers.com",
        icon: "I",
        color: "#0e4d92"
      },
      {
        categoryName: "\u4EA7\u54C1",
        name: "Stripe",
        url: "https://stripe.com",
        icon: "S",
        color: "#635bff"
      },
      {
        categoryName: "\u4EA7\u54C1",
        name: "Linear",
        url: "https://linear.app",
        icon: "L",
        color: "#5e6ad2"
      },
      {
        categoryName: "\u4EA7\u54C1",
        name: "Jira",
        url: "https://www.atlassian.com/software/jira",
        icon: "J",
        color: "#0052cc"
      },
      {
        categoryName: "\u4EA7\u54C1",
        name: "Analytics",
        url: "https://analytics.google.com",
        icon: "lucide:bar-chart",
        color: "#e37400"
      },
      {
        categoryName: "\u5A31\u4E50",
        name: "Netflix",
        url: "https://www.netflix.com",
        icon: "N",
        color: "#e50914"
      },
      {
        categoryName: "\u5A31\u4E50",
        name: "Spotify",
        url: "https://open.spotify.com",
        icon: "S",
        color: "#1db954"
      },
      {
        categoryName: "\u5A31\u4E50",
        name: "\u7F51\u6613\u4E91\u97F3\u4E50",
        url: "https://music.163.com",
        icon: "\u4E91",
        color: "#c20c0c"
      },
      {
        categoryName: "\u5A31\u4E50",
        name: "\u8C46\u74E3",
        url: "https://www.douban.com",
        icon: "\u8C46",
        color: "#007722"
      },
      {
        categoryName: "\u5A31\u4E50",
        name: "\u4F18\u9177",
        url: "https://www.youku.com",
        icon: "\u4F18",
        color: "#1ebeff"
      },
      {
        categoryName: "\u5A31\u4E50",
        name: "\u6296\u97F3",
        url: "https://www.douyin.com",
        icon: "\u6296",
        color: "#000000"
      },
      {
        categoryName: "\u5A31\u4E50",
        name: "\u5C0F\u7EA2\u4E66",
        url: "https://www.xiaohongshu.com",
        icon: "\u7EA2",
        color: "#fe2c55"
      },
      {
        categoryName: "\u6E38\u620F",
        name: "Steam",
        url: "https://store.steampowered.com",
        icon: "S",
        color: "#1b2838"
      },
      {
        categoryName: "\u6E38\u620F",
        name: "Epic Games",
        url: "https://store.epicgames.com",
        icon: "E",
        color: "#000000"
      },
      {
        categoryName: "\u6E38\u620F",
        name: "IGN",
        url: "https://www.ign.com",
        icon: "I",
        color: "#bf1313"
      },
      {
        categoryName: "\u6E38\u620F",
        name: "3DM",
        url: "https://www.3dmgame.com",
        icon: "3",
        color: "#00a0e9"
      },
      {
        categoryName: "\u6E38\u620F",
        name: "NGA",
        url: "https://bbs.nga.cn",
        icon: "N",
        color: "#7b8d42"
      },
      {
        categoryName: "\u6E38\u620F",
        name: "TapTap",
        url: "https://www.taptap.cn",
        icon: "T",
        color: "#00c4b3"
      }
    ]
  },
  "visitor-001": {
    categories: [
      {
        name: "\u5E38\u7528",
        icon: "lucide:home",
        color: ""
      },
      {
        name: "\u5DE5\u5177",
        icon: "lucide:wrench",
        color: ""
      },
      {
        name: "\u7075\u611F",
        icon: "lucide:lightbulb",
        color: ""
      }
    ],
    bookmarks: [
      {
        categoryName: "\u5E38\u7528",
        name: "Google",
        url: "https://www.google.com",
        icon: "G",
        color: "#4285f4"
      },
      {
        categoryName: "\u5E38\u7528",
        name: "GitHub",
        url: "https://github.com",
        icon: "lucide:github",
        color: "#24292f"
      },
      {
        categoryName: "\u5E38\u7528",
        name: "YouTube",
        url: "https://www.youtube.com",
        icon: "lucide:youtube",
        color: "#ff0000"
      },
      {
        categoryName: "\u5DE5\u5177",
        name: "ChatGPT",
        url: "https://chat.openai.com",
        icon: "lucide:bot",
        color: "#10a37f"
      },
      {
        categoryName: "\u5DE5\u5177",
        name: "Notion",
        url: "https://www.notion.so",
        icon: "N",
        color: "#000000"
      },
      {
        categoryName: "\u5DE5\u5177",
        name: "Figma",
        url: "https://www.figma.com",
        icon: "lucide:figma",
        color: "#a259ff"
      },
      {
        categoryName: "\u7075\u611F",
        name: "Dribbble",
        url: "https://dribbble.com",
        icon: "lucide:dribbble",
        color: "#ea4c89"
      },
      {
        categoryName: "\u7075\u611F",
        name: "Unsplash",
        url: "https://unsplash.com",
        icon: "U",
        color: "#000000"
      },
      {
        categoryName: "\u7075\u611F",
        name: "Product Hunt",
        url: "https://www.producthunt.com",
        icon: "P",
        color: "#da552f"
      },
      {
        categoryName: "\u7075\u611F",
        name: "Medium",
        url: "https://medium.com",
        icon: "M",
        color: "#000000"
      }
    ]
  }
};
var EMPTY_SEED = {
  categories: [],
  bookmarks: []
};
function getSeedForUser(userId) {
  return mockSeedByUserId[userId] ?? EMPTY_SEED;
}
async function seedCategories(s, targetUserId) {
  const seed = getSeedForUser(targetUserId);
  if (seed.categories.length === 0) return null;
  const created = [];
  for (const draft of seed.categories) created.push(await s.repo.createCategory(targetUserId, draft));
  const nameToId = new Map(created.map((c) => [c.name, c.id]));
  for (const bm of seed.bookmarks) {
    const categoryId = nameToId.get(bm.categoryName);
    if (!categoryId) continue;
    await s.repo.createBookmark(targetUserId, {
      name: bm.name,
      url: bm.url,
      icon: bm.icon,
      color: bm.color,
      categoryId
    });
  }
  return {
    cats: created,
    bms: await s.repo.listBookmarks(targetUserId)
  };
}
function pickActiveCategory(s, cats) {
  if (cats.length === 0) {
    s.activeCategoryId.value = null;
    return;
  }
  if (!(s.activeCategoryId.value && cats.some((c) => c.id === s.activeCategoryId.value))) s.activeCategoryId.value = cats[0].id;
}
async function loadTabBookmarks(s, force = false) {
  const targetUserId = s.contentOwnerId.value;
  const nextScope = s.isLoggedIn.value ? "self" : "owner";
  if (s.loaded.value && !force && s.viewingScope.value === nextScope) return;
  s.loading.value = true;
  s.error.value = null;
  try {
    let cats = await s.repo.listCategories(targetUserId);
    let bms = await s.repo.listBookmarks(targetUserId);
    if (cats.length === 0) {
      const seeded = await seedCategories(s, targetUserId);
      if (seeded) ({ cats, bms } = seeded);
    }
    s.categories.value = cats;
    s.bookmarks.value = bms;
    s.viewingScope.value = nextScope;
    s.loaded.value = true;
    pickActiveCategory(s, cats);
  } catch (e) {
    s.error.value = e instanceof Error ? e.message : String(e);
  } finally {
    s.loading.value = false;
  }
}
function fetchFavicon(url, provider = "google") {
  return Promise.resolve(null);
}
var replaceBookmark = (s, id, updated) => {
  s.bookmarks.value = s.bookmarks.value.map((b) => b.id === id ? updated : b);
};
async function saveFavicon(s, bm) {
  const { settings } = useTabSettings();
  const url = await fetchFavicon(bm.url, settings.value.faviconProvider);
  const updated = await s.repo.updateBookmark(bm.id, {
    faviconUrl: url ?? void 0,
    faviconFailed: !url
  });
  replaceBookmark(s, bm.id, updated);
}
async function maybeFetchFavicon(s, bm) {
  const { settings } = useTabSettings();
  if (!settings.value.faviconAutoFetch) return;
  if (bm.icon?.startsWith("lucide:")) return;
  if (bm.faviconUrl || bm.faviconFailed) return;
  const url = await fetchFavicon(bm.url, settings.value.faviconProvider);
  const patch = {
    faviconUrl: url ?? void 0,
    faviconFailed: !url
  };
  try {
    replaceBookmark(s, bm.id, await s.repo.updateBookmark(bm.id, patch));
  } catch {
  }
}
async function addBookmark(s, draft) {
  if (!s.requireLogin()) return null;
  const created = await s.repo.createBookmark(s.contentOwnerId.value, draft);
  s.bookmarks.value = [...s.bookmarks.value, created];
  maybeFetchFavicon(s, created);
  return created;
}
async function refreshFavicon(s, id) {
  if (!s.requireLogin()) return false;
  const bm = s.bookmarks.value.find((b) => b.id === id);
  if (!bm) return false;
  await saveFavicon(s, bm);
  return true;
}
async function updateBookmark(s, id, patch) {
  if (!s.requireLogin()) return null;
  const updated = await s.repo.updateBookmark(id, patch);
  replaceBookmark(s, id, updated);
  return updated;
}
async function removeBookmark(s, id) {
  if (!s.requireLogin()) return false;
  await s.repo.removeBookmark(id);
  s.bookmarks.value = s.bookmarks.value.filter((b) => b.id !== id);
  return true;
}
async function addCategory(s, draft) {
  if (!s.requireLogin()) return null;
  const created = await s.repo.createCategory(s.contentOwnerId.value, draft);
  s.categories.value = [...s.categories.value, created];
  return created;
}
async function removeCategory(s, id) {
  if (!s.requireLogin()) return false;
  await s.repo.removeCategory(id);
  s.categories.value = s.categories.value.filter((c) => c.id !== id);
  s.bookmarks.value = s.bookmarks.value.filter((b) => b.categoryId !== id);
  if (s.activeCategoryId.value === id) s.activeCategoryId.value = s.categories.value[0]?.id ?? null;
  return true;
}
async function reorderBookmarks(s, updates) {
  if (!s.canWrite()) return false;
  try {
    await s.repo.reorderBookmarks(s.contentOwnerId.value, updates);
  } catch {
    s.error.value = s.t("misc.tab.bookmarks.reorderBookmarksFailed");
    return false;
  }
  s.error.value = null;
  const patchMap = new Map(updates.map((u2) => [u2.id, u2]));
  s.bookmarks.value = s.bookmarks.value.map((b) => {
    const p = patchMap.get(b.id);
    return p ? {
      ...b,
      categoryId: p.categoryId,
      sortOrder: p.sortOrder
    } : b;
  }).sort((a, b) => a.sortOrder - b.sortOrder);
  return true;
}
async function reorderCategories(s, updates) {
  if (!s.canWrite()) return false;
  try {
    await s.repo.reorderCategories(s.contentOwnerId.value, updates);
  } catch {
    s.error.value = s.t("misc.tab.bookmarks.reorderCategoriesFailed");
    return false;
  }
  s.error.value = null;
  const patchMap = new Map(updates.map((u2) => [u2.id, u2]));
  s.categories.value = [...s.categories.value].map((c) => patchMap.get(c.id) ? {
    ...c,
    sortOrder: patchMap.get(c.id).sortOrder
  } : c).sort((a, b) => a.sortOrder - b.sortOrder);
  return true;
}
async function importBulk(s, data, mode) {
  if (!s.requireLogin()) return false;
  await s.repo.importBulk(s.contentOwnerId.value, data, mode);
  await loadTabBookmarks(s, true);
  return true;
}
function useTabBookmarks() {
  const s = createTabBookmarkSession();
  const visibleBookmarks = computed(() => {
    if (!s.activeCategoryId.value) return s.bookmarks.value;
    return s.bookmarks.value.filter((b) => b.categoryId === s.activeCategoryId.value);
  });
  const categoryCounts = computed(() => {
    const map = {};
    s.bookmarks.value.forEach((b) => {
      map[b.categoryId] = (map[b.categoryId] ?? 0) + 1;
    });
    return map;
  });
  return {
    categories: s.categories,
    bookmarks: s.bookmarks,
    visibleBookmarks,
    categoryCounts,
    activeCategoryId: s.activeCategoryId,
    loaded: s.loaded,
    loading: s.loading,
    error: s.error,
    viewingScope: s.viewingScope,
    isReadOnly: s.isReadOnly,
    load: (force = false) => loadTabBookmarks(s, force),
    selectCategory: (id) => {
      s.activeCategoryId.value = id;
    },
    addBookmark: (draft) => addBookmark(s, draft),
    updateBookmark: (id, patch) => updateBookmark(s, id, patch),
    removeBookmark: (id) => removeBookmark(s, id),
    addCategory: (draft) => addCategory(s, draft),
    removeCategory: (id) => removeCategory(s, id),
    reorderBookmarks: (updates) => reorderBookmarks(s, updates),
    reorderCategories: (updates) => reorderCategories(s, updates),
    importBulk: (data, mode) => importBulk(s, data, mode),
    /** 导出当前用户全部数据 */
    exportBulk: async () => s.repo.exportBulk(s.contentOwnerId.value),
    refreshFavicon: (id) => refreshFavicon(s, id)
  };
}
function buildLocalHits(bookmarks, categories, t) {
  const bmList = bookmarks.map((b) => ({
    id: `bm-${b.id}`,
    title: b.name,
    sub: b.url,
    icon: b.icon,
    typeLabel: t("misc.tab.common.bookmark"),
    source: "bookmark",
    payload: { url: b.url }
  }));
  const catList = categories.map((c) => ({
    id: `cat-${c.id}`,
    title: c.name,
    sub: t("misc.tab.common.category"),
    icon: c.icon,
    typeLabel: t("misc.tab.common.category"),
    source: "category",
    payload: { id: c.id }
  }));
  return [...bmList, ...catList];
}
function createLocalHitFuse(hits) {
  return new Fuse(hits, {
    keys: ["title", "sub"],
    threshold: 0.4,
    ignoreLocation: true
  });
}
function searchLocalHits(fuse, query) {
  const q = query.trim();
  if (!q) return [];
  return fuse.search(q).slice(0, 5).map((r) => r.item);
}
function searchEngineLabel(engine, t) {
  switch (engine) {
    case "bing":
      return "Bing";
    case "duckduckgo":
      return "DuckDuckGo";
    case "baidu":
      return t("misc.tab.search.engine.baidu");
    case "custom":
      return t("misc.tab.search.engine.custom");
    default:
      return "Google";
  }
}
var TabSearchBar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabSearchBar",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const { settings } = useTabSettings();
    const { bookmarks, categories} = useTabBookmarks();
    const query = ref("");
    const placeholder = computed(() => t("misc.tab.search.placeholder"));
    const focused = ref(false);
    const focusedIdx = ref(-1);
    ref(null);
    ref([]);
    const allHits = computed(() => buildLocalHits(bookmarks.value, categories.value, t));
    const fuse = computed(() => createLocalHitFuse(allHits.value));
    const localHits = computed(() => searchLocalHits(fuse.value, query.value));
    const showDropdown = computed(() => focused.value && localHits.value.length > 0);
    const engineLabel = computed(() => searchEngineLabel(settings.value.searchEngine, t));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "tab-search" }, _attrs))} data-v-89885ba0><form class="tab-search__form" data-v-89885ba0><div class="tab-search__inner" data-v-89885ba0>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:search",
        size: "18",
        class: "tab-search__icon"
      }, null, _parent));
      _push(`<input${ssrRenderAttr("value", unref(query))} type="text" class="tab-search__input"${ssrRenderAttr("aria-label", _ctx.$t("misc.tab.search.inputLabel"))}${ssrRenderAttr("placeholder", unref(placeholder))} autocomplete="off" spellcheck="false" data-v-89885ba0>`);
      if (unref(query)) {
        _push(`<button type="button" class="tab-search__clear"${ssrRenderAttr("aria-label", _ctx.$t("misc.tab.search.clear"))} data-v-89885ba0>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:x",
          size: "14"
        }, null, _parent));
        _push(`</button>`);
      } else _push(`<!---->`);
      _push(`<button type="submit" class="tab-search__submit"${ssrIncludeBooleanAttr(!unref(query).trim()) ? " disabled" : ""}${ssrRenderAttr("aria-label", _ctx.$t("misc.tab.search.submit"))} data-v-89885ba0>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:arrow-right",
        size: "16"
      }, null, _parent));
      _push(`</button></div><div class="tab-search__hint" data-v-89885ba0><span data-v-89885ba0>${ssrInterpolate(_ctx.$t("misc.tab.search.enterHint", { engine: unref(engineLabel) }))}</span>`);
      if (unref(localHits).length > 0) _push(`<span class="tab-search__hint-sep" aria-hidden="true" data-v-89885ba0>\xB7</span>`);
      else _push(`<!---->`);
      if (unref(localHits).length > 0) _push(`<span data-v-89885ba0>${ssrInterpolate(_ctx.$t("misc.tab.search.localHint"))}</span>`);
      else _push(`<!---->`);
      _push(`</div></form>`);
      if (unref(showDropdown)) {
        _push(`<div class="tab-search__dropdown" data-v-89885ba0><!--[-->`);
        ssrRenderList$1(unref(localHits), (hit, idx) => {
          _push(`<button type="button" class="${ssrRenderClass([{ "tab-search__hit--focus": unref(focusedIdx) === idx }, "tab-search__hit"])}" data-v-89885ba0><span class="tab-search__hit-icon" data-v-89885ba0>`);
          if (hit.icon?.startsWith("lucide:")) _push(ssrRenderComponent(_component_Icon, {
            name: hit.icon,
            size: "14"
          }, null, _parent));
          else _push(`<span data-v-89885ba0>${ssrInterpolate(hit.icon || hit.title[0])}</span>`);
          _push(`</span><div class="tab-search__hit-text" data-v-89885ba0><div class="tab-search__hit-title" data-v-89885ba0>${ssrInterpolate(hit.title)}</div>`);
          if (hit.sub) _push(`<div class="tab-search__hit-sub" data-v-89885ba0>${ssrInterpolate(hit.sub)}</div>`);
          else _push(`<!---->`);
          _push(`</div><span class="tab-search__hit-type" data-v-89885ba0>${ssrInterpolate(hit.typeLabel)}</span></button>`);
        });
        _push(`<!--]--></div>`);
      } else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$24 = TabSearchBar_vue_vue_type_script_setup_true_lang_default.setup;
TabSearchBar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/TabSearchBar.vue");
  return _sfc_setup$24 ? _sfc_setup$24(props, ctx) : void 0;
};
var TabSearchBar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabSearchBar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-89885ba0"]]), { __name: "TabSearchBar" });
var TabCompactTools_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabCompactTools",
  __ssrInlineRender: true,
  props: {
    categories: {},
    activeCategoryId: {},
    categoryCounts: {},
    settingsOpen: {
      type: Boolean,
      default: false
    },
    isReadOnly: {
      type: Boolean,
      default: false
    }
  },
  emits: [
    "selectCategory",
    "openSettings",
    "addCategory"
  ],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "tabs-page__compact-tools" }, _attrs))} data-v-a6ecb8f0><label for="bookmark-group" data-v-a6ecb8f0>${ssrInterpolate(_ctx.$t("misc.tab.page.groupLabel"))}</label><select id="bookmark-group"${ssrRenderAttr("value", __props.activeCategoryId ?? "")} data-v-a6ecb8f0><option value="" data-v-a6ecb8f0>${ssrInterpolate(_ctx.$t("misc.tab.page.allBookmarks"))}</option><!--[-->`);
      ssrRenderList$1(__props.categories, (category) => {
        _push(`<option${ssrRenderAttr("value", category.id)} data-v-a6ecb8f0>${ssrInterpolate(_ctx.$t("misc.tab.page.groupOption", {
          name: category.name,
          count: __props.categoryCounts[category.id] || 0
        }))}</option>`);
      });
      _push(`<!--]--></select><button type="button" aria-haspopup="dialog"${ssrRenderAttr("aria-expanded", __props.settingsOpen)} data-v-a6ecb8f0>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:settings",
        size: "18"
      }, null, _parent));
      _push(`${ssrInterpolate(_ctx.$t("misc.tab.page.settings"))}</button>`);
      if (!__props.isReadOnly) {
        _push(`<button type="button" data-v-a6ecb8f0>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:folder-plus",
          size: "18"
        }, null, _parent));
        _push(`${ssrInterpolate(_ctx.$t("misc.tab.page.newCategory"))}</button>`);
      } else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$23 = TabCompactTools_vue_vue_type_script_setup_true_lang_default.setup;
TabCompactTools_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/TabCompactTools.vue");
  return _sfc_setup$23 ? _sfc_setup$23(props, ctx) : void 0;
};
var TabCompactTools_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabCompactTools_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-a6ecb8f0"]]), { __name: "TabCompactTools" });
var TabBookmarkItem_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabBookmarkItem",
  __ssrInlineRender: true,
  props: {
    bookmark: {},
    readOnly: { type: Boolean },
    viewMode: { default: "grid" }
  },
  emits: [
    "remove",
    "move",
    "faviconError",
    "contextMenu"
  ],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const { settings: tabSettings } = useTabSettings();
    const localImgFailed = ref(false);
    watch(() => props.bookmark.icon, () => {
      localImgFailed.value = false;
    });
    watch(() => props.bookmark.faviconUrl, () => {
      localImgFailed.value = false;
    });
    const renderKind = computed(() => {
      const icon = props.bookmark.icon;
      if (icon?.startsWith("lucide:")) return "lucide";
      if (localImgFailed.value) return "text";
      if (icon?.startsWith("data:") || icon?.startsWith("http")) return "image";
      if (props.bookmark.faviconUrl && !props.bookmark.faviconFailed) return "image";
      return "text";
    });
    const imageSrc = computed(() => {
      const icon = props.bookmark.icon;
      if (icon?.startsWith("data:") || icon?.startsWith("http")) return icon;
      return props.bookmark.faviconUrl ?? "";
    });
    const letter = computed(() => {
      const icon = props.bookmark.icon;
      if (icon && !icon.startsWith("lucide:") && !icon.startsWith("data:") && !icon.startsWith("http")) return icon;
      return props.bookmark.name.charAt(0).toUpperCase();
    });
    const showUrl = computed(() => props.viewMode === "list" || props.viewMode === "cards");
    const showDescription = computed(() => props.viewMode === "cards");
    const displayHost = computed(() => {
      try {
        return new URL(props.bookmark.url).hostname.replace(/^www\./, "");
      } catch {
        return props.bookmark.url;
      }
    });
    const effectiveRadius = computed(() => {
      const s = tabSettings.value;
      if (s.iconStyle === "rounded") return Math.floor(s.iconSize / 2);
      if (s.iconStyle === "flat") return Math.min(4, s.iconRadius);
      return s.iconRadius;
    });
    const iconComputedStyle = computed(() => ({
      background: props.bookmark.color || "var(--accent)",
      color: "#fff",
      width: `${tabSettings.value.iconSize}px`,
      height: `${tabSettings.value.iconSize}px`,
      borderRadius: `${effectiveRadius.value}px`,
      opacity: String(tabSettings.value.iconOpacity),
      boxShadow: tabSettings.value.iconStyle === "flat" ? "none" : void 0
    }));
    const nameComputedStyle = computed(() => ({
      fontSize: `${tabSettings.value.nameSize}px`,
      color: tabSettings.value.nameColor || void 0
    }));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<a${ssrRenderAttrs(mergeProps({
        href: __props.bookmark.url,
        title: `${__props.bookmark.name}
${__props.bookmark.url}`,
        target: "_blank",
        rel: "noopener",
        class: ["tab-bm", [`tab-bm--view-${__props.viewMode}`, { "tab-bm--pinned": __props.bookmark.pinned }]],
        "data-focus-key": `bookmark:${__props.bookmark.id}`,
        draggable: "true"
      }, _attrs))} data-v-b9f3a5b5><span class="tab-bm__icon" style="${ssrRenderStyle(unref(iconComputedStyle))}" data-v-b9f3a5b5>`);
      if (unref(renderKind) === "lucide") _push(ssrRenderComponent(_component_Icon, {
        name: __props.bookmark.icon,
        size: Math.round(unref(tabSettings).iconSize * 0.46)
      }, null, _parent));
      else if (unref(renderKind) === "image") _push(`<img${ssrRenderAttr("src", unref(imageSrc))}${ssrRenderAttr("alt", __props.bookmark.name)} class="tab-bm__img" referrerpolicy="no-referrer" data-v-b9f3a5b5>`);
      else _push(`<span class="tab-bm__letter" data-v-b9f3a5b5>${ssrInterpolate(unref(letter))}</span>`);
      _push(`</span>`);
      if (unref(tabSettings).showIconName && __props.viewMode !== "compact") _push(`<span class="tab-bm__name" style="${ssrRenderStyle(unref(nameComputedStyle))}" data-v-b9f3a5b5>${ssrInterpolate(__props.bookmark.name)}</span>`);
      else _push(`<!---->`);
      if (unref(showUrl)) _push(`<span class="tab-bm__url" data-v-b9f3a5b5>${ssrInterpolate(unref(displayHost))}</span>`);
      else _push(`<!---->`);
      if (unref(showDescription) && __props.bookmark.description) _push(`<span class="tab-bm__desc" data-v-b9f3a5b5>${ssrInterpolate(__props.bookmark.description)}</span>`);
      else _push(`<!---->`);
      if (!__props.readOnly) {
        _push(`<button type="button" class="tab-bm__remove"${ssrRenderAttr("aria-label", _ctx.$t("misc.tab.item.remove", { name: __props.bookmark.name }))} data-v-b9f3a5b5>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:x",
          size: "11"
        }, null, _parent));
        _push(`</button>`);
      } else _push(`<!---->`);
      _push(`</a>`);
    };
  }
});
var _sfc_setup$22 = TabBookmarkItem_vue_vue_type_script_setup_true_lang_default.setup;
TabBookmarkItem_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/TabBookmarkItem.vue");
  return _sfc_setup$22 ? _sfc_setup$22(props, ctx) : void 0;
};
var TabBookmarkItem_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabBookmarkItem_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b9f3a5b5"]]), { __name: "TabBookmarkItem" });
var TabBookmarkGrid_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabBookmarkGrid",
  __ssrInlineRender: true,
  props: {
    bookmarks: {},
    readOnly: { type: Boolean }
  },
  emits: [
    "add",
    "remove",
    "reorder",
    "contextMenu",
    "readOnlyBlocked"
  ],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { settings: tabSettings } = useTabSettings();
    const { reducedMotion } = useMotionPreference();
    const listEl = ref(null);
    const localList = ref([]);
    watch(() => props.bookmarks, (val) => {
      localList.value = [...val];
    }, { immediate: true });
    const { start, stop, option } = useSortable(listEl, localList, {
      animation: 150,
      handle: ".tab-bm",
      filter: ".tab-grid__add",
      ghostClass: "tab-bm--ghost",
      chosenClass: "tab-bm--chosen",
      dragClass: "tab-bm--dragging",
      forceFallback: false,
      delay: 300,
      delayOnTouchOnly: true,
      touchStartThreshold: 5,
      onEnd: async (evt) => {
        if (evt.to !== evt.from) return;
        await nextTick();
        if (props.readOnly) {
          localList.value = [...props.bookmarks];
          emit("readOnlyBlocked");
          return;
        }
        const updates = localList.value.map((b, i) => ({
          id: b.id,
          categoryId: b.categoryId,
          sortOrder: (i + 1) * 100
        }));
        emit("reorder", updates);
        await nextTick();
        localList.value = [...props.bookmarks];
      }
    });
    watchEffect(() => {
      if (!tabSettings.value.dragEnabled) stop();
      else start();
      option("animation", reducedMotion.value ? 0 : 150);
    });
    async function moveBookmark(id, direction) {
      if (props.readOnly) {
        emit("readOnlyBlocked");
        return;
      }
      const index = localList.value.findIndex((bookmark2) => bookmark2.id === id);
      const next = index + direction;
      if (index < 0 || next < 0 || next >= localList.value.length) return;
      const reordered = [...localList.value];
      const [bookmark] = reordered.splice(index, 1);
      reordered.splice(next, 0, bookmark);
      emit("reorder", reordered.map((item, i) => ({
        id: item.id,
        categoryId: item.categoryId,
        sortOrder: (i + 1) * 100
      })));
      await nextTick();
      localList.value = [...props.bookmarks];
      await nextTick();
      [...listEl.value?.children ?? []].find((node) => node.dataset.bookmarkId === id)?.focus({ preventScroll: true });
    }
    const gridRootStyle = computed(() => ({ maxWidth: `${tabSettings.value.gridMaxWidth}${tabSettings.value.gridMaxWidthUnit}` }));
    const viewClass = computed(() => `tab-grid--${tabSettings.value.viewMode}`);
    const listStyle = computed(() => {
      const gap = `${tabSettings.value.iconGap}px`;
      const cols = tabSettings.value.gridColumns;
      const mode = tabSettings.value.viewMode;
      if (mode === "list") return { gap };
      if (typeof cols === "number" && (mode === "grid" || mode === "compact")) return {
        gap,
        gridTemplateColumns: `repeat(${cols}, 1fr)`
      };
      return { gap };
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_TabBookmarkItem = TabBookmarkItem_default;
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["tab-grid", unref(viewClass)],
        style: unref(gridRootStyle)
      }, _attrs))} data-v-22748526>`);
      if (!__props.readOnly) _push(`<p class="tab-grid__hint" data-v-22748526>${ssrInterpolate(_ctx.$t("misc.tab.grid.hint"))}</p>`);
      else _push(`<!---->`);
      _push(`<div class="tab-grid__list" style="${ssrRenderStyle(unref(listStyle))}" data-v-22748526><!--[-->`);
      ssrRenderList$1(unref(localList), (bm) => {
        _push(ssrRenderComponent(_component_TabBookmarkItem, {
          key: bm.id,
          bookmark: bm,
          "read-only": __props.readOnly,
          "view-mode": unref(tabSettings).viewMode,
          "data-bookmark-id": bm.id,
          onRemove: ($event) => emit("remove", $event),
          onContextMenu: ($event) => emit("contextMenu", $event),
          onMove: ($event) => moveBookmark(bm.id, $event)
        }, null, _parent));
      });
      _push(`<!--]-->`);
      if (!__props.readOnly) {
        _push(`<button type="button" class="tab-grid__add" data-v-22748526><span class="tab-grid__add-icon" data-v-22748526>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:plus",
          size: "22"
        }, null, _parent));
        _push(`</span><span class="tab-grid__add-name" data-v-22748526>${ssrInterpolate(_ctx.$t("misc.tab.grid.add"))}</span></button>`);
      } else _push(`<!---->`);
      _push(`</div></div>`);
    };
  }
});
var _sfc_setup$21 = TabBookmarkGrid_vue_vue_type_script_setup_true_lang_default.setup;
TabBookmarkGrid_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/TabBookmarkGrid.vue");
  return _sfc_setup$21 ? _sfc_setup$21(props, ctx) : void 0;
};
var TabBookmarkGrid_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabBookmarkGrid_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-22748526"]]), { __name: "TabBookmarkGrid" });
var TabAddBookmarkDialog_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabAddBookmarkDialog",
  __ssrInlineRender: true,
  props: /* @__PURE__ */ mergeModels({
    categories: {},
    defaultCategoryId: {},
    initial: {}
  }, {
    "visible": {
      type: Boolean,
      default: false
    },
    "visibleModifiers": {}
  }),
  emits: /* @__PURE__ */ mergeModels(["submit", "update"], ["update:visible"]),
  setup(__props, { emit: __emit }) {
    const props = __props;
    const visible = useModel(__props, "visible");
    const dialogRef = ref(null);
    useModalFocus(visible, dialogRef);
    const isEdit = computed(() => Boolean(props.initial));
    const name = ref("");
    const url = ref("");
    const categoryId = ref("");
    const color = ref("#3b82f6");
    const canSubmit = computed(() => name.value && url.value && categoryId.value);
    watch(visible, (v) => {
      if (v) {
        if (props.initial) {
          name.value = props.initial.name;
          url.value = props.initial.url;
          color.value = props.initial.color || "#3b82f6";
          categoryId.value = props.initial.categoryId;
        } else {
          name.value = "";
          url.value = "";
          color.value = "#3b82f6";
          categoryId.value = props.defaultCategoryId || props.categories[0]?.id || "";
        }
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      ssrRenderTeleport(_push, (_push2) => {
        if (visible.value) {
          _push2(`<div class="tab-dialog" role="dialog" aria-modal="true"${ssrRenderAttr("aria-label", unref(isEdit) ? _ctx.$t("misc.tab.bookmarkDialog.editTitle") : _ctx.$t("misc.tab.bookmarkDialog.addTitle"))} tabindex="-1" data-v-d7564978><div class="tab-dialog__panel" data-v-d7564978><header class="tab-dialog__header" data-v-d7564978>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: unref(isEdit) ? "lucide:edit-3" : "lucide:bookmark-plus",
            size: "18"
          }, null, _parent));
          _push2(`<h2 class="tab-dialog__title" data-v-d7564978>${ssrInterpolate(unref(isEdit) ? _ctx.$t("misc.tab.bookmarkDialog.editTitle") : _ctx.$t("misc.tab.bookmarkDialog.addTitle"))}</h2><button type="button" class="tab-dialog__close"${ssrRenderAttr("aria-label", _ctx.$t("misc.tab.common.close"))} data-v-d7564978>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            size: "16"
          }, null, _parent));
          _push2(`</button></header><form class="tab-dialog__form" data-v-d7564978><label class="tab-dialog__field" data-v-d7564978><span data-v-d7564978>${ssrInterpolate(_ctx.$t("misc.tab.bookmarkDialog.name"))}</span><input${ssrRenderAttr("value", unref(name))} type="text" required${ssrRenderAttr("placeholder", _ctx.$t("misc.tab.bookmarkDialog.namePlaceholder"))} data-v-d7564978></label><label class="tab-dialog__field" data-v-d7564978><span data-v-d7564978>${ssrInterpolate(_ctx.$t("misc.tab.bookmarkDialog.url"))}</span><input${ssrRenderAttr("value", unref(url))} type="url" required placeholder="https://example.com" data-v-d7564978></label><label class="tab-dialog__field" data-v-d7564978><span data-v-d7564978>${ssrInterpolate(_ctx.$t("misc.tab.bookmarkDialog.category"))}</span><select required data-v-d7564978><!--[-->`);
          ssrRenderList$1(__props.categories, (cat) => {
            _push2(`<option${ssrRenderAttr("value", cat.id)} data-v-d7564978${ssrIncludeBooleanAttr(Array.isArray(unref(categoryId)) ? ssrLooseContain(unref(categoryId), cat.id) : ssrLooseEqual(unref(categoryId), cat.id)) ? " selected" : ""}>${ssrInterpolate(cat.name)}</option>`);
          });
          _push2(`<!--]--></select></label><label class="tab-dialog__field" data-v-d7564978><span data-v-d7564978>${ssrInterpolate(_ctx.$t("misc.tab.bookmarkDialog.color"))}</span><div class="tab-dialog__color" data-v-d7564978><input${ssrRenderAttr("value", unref(color))} type="color" data-v-d7564978><span data-v-d7564978>${ssrInterpolate(unref(color))}</span></div></label><div class="tab-dialog__actions" data-v-d7564978><button type="button" class="tab-dialog__btn tab-dialog__btn--ghost" data-v-d7564978>${ssrInterpolate(_ctx.$t("misc.tab.common.cancel"))}</button><button type="submit" class="tab-dialog__btn tab-dialog__btn--primary"${ssrIncludeBooleanAttr(!unref(canSubmit)) ? " disabled" : ""} data-v-d7564978>${ssrInterpolate(unref(isEdit) ? _ctx.$t("misc.tab.bookmarkDialog.save") : _ctx.$t("misc.tab.bookmarkDialog.add"))}</button></div></form></div></div>`);
        } else _push2(`<!---->`);
      }, "body", false, _parent);
    };
  }
});
var _sfc_setup$20 = TabAddBookmarkDialog_vue_vue_type_script_setup_true_lang_default.setup;
TabAddBookmarkDialog_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/TabAddBookmarkDialog.vue");
  return _sfc_setup$20 ? _sfc_setup$20(props, ctx) : void 0;
};
var TabAddBookmarkDialog_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabAddBookmarkDialog_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-d7564978"]]), { __name: "TabAddBookmarkDialog" });
var TabContextMenu_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabContextMenu",
  __ssrInlineRender: true,
  props: {
    visible: { type: Boolean },
    x: {},
    y: {},
    items: {},
    focusKey: {}
  },
  emits: ["close"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const openSub = ref(-1);
    const menuRef = ref(null);
    const positionStyle = computed(() => {
      return {};
    });
    function focusOrigin() {
      if (!props.focusKey) return;
      [...(void 0).querySelectorAll("[data-focus-key]")].find((node) => node.dataset.focusKey === props.focusKey && !node.closest(".tab-ctx") && !node.closest("[inert]"))?.focus({ preventScroll: true });
    }
    let attachTimer;
    function onGlobalClick() {
      if (props.visible) emit("close");
    }
    function onGlobalKey(e) {
      if (!props.visible) return;
      if (e.key === "Escape") {
        e.preventDefault();
        if (openSub.value >= 0) {
          openSub.value = -1;
          return;
        }
        emit("close");
        nextTick(focusOrigin);
      } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const items = [...menuRef.value?.querySelectorAll("button") ?? []].filter((node) => node.getClientRects().length);
        items[(items.indexOf((void 0).activeElement) + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length]?.focus();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") emit("close");
    }
    watch(() => props.visible, (v) => {
      if (attachTimer) clearTimeout(attachTimer);
      if (v) {
        openSub.value = -1;
        nextTick(() => menuRef.value?.querySelector("button")?.focus({ preventScroll: true }));
        attachTimer = setTimeout(() => {
          if (!props.visible) return;
          (void 0).addEventListener("click", onGlobalClick);
          (void 0).addEventListener("contextmenu", onGlobalClick);
          (void 0).addEventListener("keydown", onGlobalKey);
        }, 0);
      } else {
        (void 0).removeEventListener("click", onGlobalClick);
        (void 0).removeEventListener("contextmenu", onGlobalClick);
        (void 0).removeEventListener("keydown", onGlobalKey);
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      ssrRenderTeleport(_push, (_push2) => {
        if (__props.visible) {
          _push2(`<div class="tab-ctx" style="${ssrRenderStyle(unref(positionStyle))}" role="menu" data-v-570965ee><!--[-->`);
          ssrRenderList$1(__props.items, (item, idx) => {
            _push2(`<!--[-->`);
            if (item.type === "divider") _push2(`<div class="tab-ctx__divider" data-v-570965ee></div>`);
            else if (item.submenu) {
              _push2(`<div class="tab-ctx__sub" data-v-570965ee><button type="button" class="tab-ctx__item"${ssrRenderAttr("data-focus-key", __props.focusKey)}${ssrRenderAttr("aria-expanded", unref(openSub) === idx)} aria-haspopup="menu" data-v-570965ee>`);
              if (item.icon) _push2(ssrRenderComponent(_component_Icon, {
                name: item.icon,
                size: "13"
              }, null, _parent));
              else _push2(`<!---->`);
              _push2(`<span class="tab-ctx__item-label" data-v-570965ee>${ssrInterpolate(item.label)}</span>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "lucide:chevron-right",
                size: "12",
                class: "tab-ctx__item-chev"
              }, null, _parent));
              _push2(`</button>`);
              if (unref(openSub) === idx) {
                _push2(`<div class="tab-ctx__submenu" data-v-570965ee><!--[-->`);
                ssrRenderList$1(item.submenu, (sub) => {
                  _push2(`<button type="button" class="tab-ctx__item"${ssrRenderAttr("data-focus-key", __props.focusKey)} data-v-570965ee>`);
                  if (sub.icon) _push2(ssrRenderComponent(_component_Icon, {
                    name: sub.icon,
                    size: "13"
                  }, null, _parent));
                  else _push2(`<!---->`);
                  _push2(`<span class="tab-ctx__item-label" data-v-570965ee>${ssrInterpolate(sub.label)}</span></button>`);
                });
                _push2(`<!--]--></div>`);
              } else _push2(`<!---->`);
              _push2(`</div>`);
            } else {
              _push2(`<button type="button"${ssrRenderAttr("data-focus-key", __props.focusKey)} class="${ssrRenderClass([{ "tab-ctx__item--danger": item.danger }, "tab-ctx__item"])}" data-v-570965ee>`);
              if (item.icon) _push2(ssrRenderComponent(_component_Icon, {
                name: item.icon,
                size: "13"
              }, null, _parent));
              else _push2(`<!---->`);
              _push2(`<span class="tab-ctx__item-label" data-v-570965ee>${ssrInterpolate(item.label)}</span>`);
              if (item.shortcut) _push2(`<kbd class="tab-ctx__item-kbd" data-v-570965ee>${ssrInterpolate(item.shortcut)}</kbd>`);
              else _push2(`<!---->`);
              _push2(`</button>`);
            }
            _push2(`<!--]-->`);
          });
          _push2(`<!--]--></div>`);
        } else _push2(`<!---->`);
      }, "body", false, _parent);
    };
  }
});
var _sfc_setup$19 = TabContextMenu_vue_vue_type_script_setup_true_lang_default.setup;
TabContextMenu_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/TabContextMenu.vue");
  return _sfc_setup$19 ? _sfc_setup$19(props, ctx) : void 0;
};
var TabContextMenu_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabContextMenu_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-570965ee"]]), { __name: "TabContextMenu" });
var TabIconPickerUpload_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabIconPickerUpload",
  __ssrInlineRender: true,
  props: {
    modelValue: {},
    uploadError: {}
  },
  emits: ["upload", "clear"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const isDataUrl = computed(() => props.modelValue.startsWith("data:"));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "icon-picker__pane icon-picker__upload" }, _attrs))} data-v-59e5bbb9><label class="icon-picker__upload-dropzone" data-v-59e5bbb9><input type="file" accept="image/*" class="icon-picker__upload-input" data-v-59e5bbb9>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:upload",
        size: "24"
      }, null, _parent));
      _push(`<span class="icon-picker__upload-hint" data-v-59e5bbb9><strong data-v-59e5bbb9>${ssrInterpolate(_ctx.$t("misc.tab.iconPicker.uploadClick"))}</strong>${ssrInterpolate(_ctx.$t("misc.tab.iconPicker.uploadDrag"))} <small data-v-59e5bbb9>${ssrInterpolate(_ctx.$t("misc.tab.iconPicker.uploadHint"))}</small></span></label>`);
      if (__props.uploadError) {
        _push(`<p class="icon-picker__upload-error" data-v-59e5bbb9>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:alert-circle",
          size: "12"
        }, null, _parent));
        _push(` ${ssrInterpolate(__props.uploadError)}</p>`);
      } else _push(`<!---->`);
      if (unref(isDataUrl)) {
        _push(`<div class="icon-picker__upload-preview" data-v-59e5bbb9><img${ssrRenderAttr("src", __props.modelValue)}${ssrRenderAttr("alt", _ctx.$t("misc.tab.iconPicker.preview"))} data-v-59e5bbb9><button type="button" class="icon-picker__upload-clear" data-v-59e5bbb9>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:x",
          size: "11"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("misc.tab.iconPicker.clear"))}</button></div>`);
      } else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$18 = TabIconPickerUpload_vue_vue_type_script_setup_true_lang_default.setup;
TabIconPickerUpload_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/TabIconPickerUpload.vue");
  return _sfc_setup$18 ? _sfc_setup$18(props, ctx) : void 0;
};
var TabIconPickerUpload_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabIconPickerUpload_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-59e5bbb9"]]), { __name: "TabIconPickerUpload" });
var TAB_ICON_LIST = [
  {
    name: "lucide:home",
    labelKey: "misc.tab.iconPicker.icons.home",
    keywords: "\u4E3B\u9875 home \u9996\u9875"
  },
  {
    name: "lucide:star",
    labelKey: "misc.tab.iconPicker.icons.star",
    keywords: "\u6536\u85CF star \u5E38\u7528"
  },
  {
    name: "lucide:heart",
    labelKey: "misc.tab.iconPicker.icons.heart",
    keywords: "\u559C\u6B22 heart \u7231\u5FC3"
  },
  {
    name: "lucide:sparkles",
    labelKey: "misc.tab.iconPicker.icons.sparkles",
    keywords: "ai \u667A\u80FD sparkles"
  },
  {
    name: "lucide:bot",
    labelKey: "misc.tab.iconPicker.icons.bot",
    keywords: "\u673A\u5668\u4EBA bot ai"
  },
  {
    name: "lucide:terminal",
    labelKey: "misc.tab.iconPicker.icons.terminal",
    keywords: "\u7EC8\u7AEF terminal \u7A0B\u5E8F\u5458 \u4EE3\u7801"
  },
  {
    name: "lucide:code",
    labelKey: "misc.tab.iconPicker.icons.code",
    keywords: "\u4EE3\u7801 code \u7F16\u7A0B"
  },
  {
    name: "lucide:palette",
    labelKey: "misc.tab.iconPicker.icons.palette",
    keywords: "\u8BBE\u8BA1 palette \u989C\u8272"
  },
  {
    name: "lucide:box",
    labelKey: "misc.tab.iconPicker.icons.box",
    keywords: "\u4EA7\u54C1 box \u76D2\u5B50"
  },
  {
    name: "lucide:server",
    labelKey: "misc.tab.iconPicker.icons.server",
    keywords: "\u670D\u52A1\u5668 server"
  },
  {
    name: "lucide:fish",
    labelKey: "misc.tab.iconPicker.icons.fish",
    keywords: "\u6478\u9C7C fish \u5A31\u4E50"
  },
  {
    name: "lucide:folder",
    labelKey: "misc.tab.iconPicker.icons.folder",
    keywords: "\u6587\u4EF6\u5939 folder"
  },
  {
    name: "lucide:book-open",
    labelKey: "misc.tab.iconPicker.icons.bookOpen",
    keywords: "\u5B66\u4E60 book \u9605\u8BFB"
  },
  {
    name: "lucide:lightbulb",
    labelKey: "misc.tab.iconPicker.icons.lightbulb",
    keywords: "\u7075\u611F lightbulb \u60F3\u6CD5"
  },
  {
    name: "lucide:wrench",
    labelKey: "misc.tab.iconPicker.icons.wrench",
    keywords: "\u5DE5\u5177 wrench"
  },
  {
    name: "lucide:globe",
    labelKey: "misc.tab.iconPicker.icons.globe",
    keywords: "\u7F51\u7AD9 globe \u4E16\u754C"
  },
  {
    name: "lucide:music",
    labelKey: "misc.tab.iconPicker.icons.music",
    keywords: "\u97F3\u4E50 music"
  },
  {
    name: "lucide:gamepad-2",
    labelKey: "misc.tab.iconPicker.icons.gamepad2",
    keywords: "\u6E38\u620F gamepad"
  },
  {
    name: "lucide:camera",
    labelKey: "misc.tab.iconPicker.icons.camera",
    keywords: "\u6444\u5F71 camera \u76F8\u673A"
  },
  {
    name: "lucide:shopping-bag",
    labelKey: "misc.tab.iconPicker.icons.shoppingBag",
    keywords: "\u8D2D\u7269 shopping"
  },
  {
    name: "lucide:newspaper",
    labelKey: "misc.tab.iconPicker.icons.newspaper",
    keywords: "\u65B0\u95FB newspaper \u8D44\u8BAF"
  },
  {
    name: "lucide:rocket",
    labelKey: "misc.tab.iconPicker.icons.rocket",
    keywords: "\u706B\u7BAD rocket \u53D1\u5C04"
  },
  {
    name: "lucide:zap",
    labelKey: "misc.tab.iconPicker.icons.zap",
    keywords: "\u95EA\u7535 zap \u5FEB\u901F"
  },
  {
    name: "lucide:bookmark",
    labelKey: "misc.tab.iconPicker.icons.bookmark",
    keywords: "\u4E66\u7B7E bookmark"
  },
  {
    name: "lucide:compass",
    labelKey: "misc.tab.iconPicker.icons.compass",
    keywords: "\u5BFC\u822A compass \u63A2\u7D22"
  },
  {
    name: "lucide:cpu",
    labelKey: "misc.tab.iconPicker.icons.cpu",
    keywords: "\u786C\u4EF6 cpu \u82AF\u7247"
  },
  {
    name: "lucide:database",
    labelKey: "misc.tab.iconPicker.icons.database",
    keywords: "\u6570\u636E\u5E93 database"
  },
  {
    name: "lucide:shield",
    labelKey: "misc.tab.iconPicker.icons.shield",
    keywords: "\u5B89\u5168 shield \u9632\u62A4"
  },
  {
    name: "lucide:cloud",
    labelKey: "misc.tab.iconPicker.icons.cloud",
    keywords: "\u4E91 cloud"
  },
  {
    name: "lucide:download",
    labelKey: "misc.tab.iconPicker.icons.download",
    keywords: "\u4E0B\u8F7D download"
  },
  {
    name: "lucide:image",
    labelKey: "misc.tab.iconPicker.icons.image",
    keywords: "\u56FE\u7247 image \u7167\u7247"
  },
  {
    name: "lucide:video",
    labelKey: "misc.tab.iconPicker.icons.video",
    keywords: "\u89C6\u9891 video"
  },
  {
    name: "lucide:pen-tool",
    labelKey: "misc.tab.iconPicker.icons.penTool",
    keywords: "\u94A2\u7B14 pen \u7ED8\u753B"
  },
  {
    name: "lucide:layout-grid",
    labelKey: "misc.tab.iconPicker.icons.layoutGrid",
    keywords: "\u7F51\u683C layout grid"
  },
  {
    name: "lucide:users",
    labelKey: "misc.tab.iconPicker.icons.users",
    keywords: "\u793E\u4EA4 users \u7528\u6237"
  },
  {
    name: "lucide:trophy",
    labelKey: "misc.tab.iconPicker.icons.trophy",
    keywords: "\u6210\u5C31 trophy \u5956\u676F"
  },
  {
    name: "lucide:coffee",
    labelKey: "misc.tab.iconPicker.icons.coffee",
    keywords: "\u5496\u5561 coffee \u4F11\u606F"
  },
  {
    name: "lucide:graduation-cap",
    labelKey: "misc.tab.iconPicker.icons.graduationCap",
    keywords: "\u6559\u80B2 graduation \u6BD5\u4E1A"
  },
  {
    name: "lucide:briefcase",
    labelKey: "misc.tab.iconPicker.icons.briefcase",
    keywords: "\u5DE5\u4F5C briefcase \u529E\u516C"
  },
  {
    name: "lucide:map-pin",
    labelKey: "misc.tab.iconPicker.icons.mapPin",
    keywords: "\u4F4D\u7F6E map pin \u5730\u56FE"
  }
];
var TAB_EMOJI_LIST = [
  {
    char: "\u{1F3E0}",
    keywords: "\u5BB6 \u4E3B\u9875 home house"
  },
  {
    char: "\u2B50",
    keywords: "\u661F \u6536\u85CF star"
  },
  {
    char: "\u2764\uFE0F",
    keywords: "\u5FC3 \u559C\u6B22 heart"
  },
  {
    char: "\u{1F525}",
    keywords: "\u706B \u70ED\u95E8 fire"
  },
  {
    char: "\u2728",
    keywords: "\u95EA\u5149 sparkles ai"
  },
  {
    char: "\u{1F916}",
    keywords: "\u673A\u5668\u4EBA ai bot"
  },
  {
    char: "\u{1F4BB}",
    keywords: "\u7535\u8111 \u4EE3\u7801 code"
  },
  {
    char: "\u{1F9D1}\u200D\u{1F4BB}",
    keywords: "\u7A0B\u5E8F\u5458 developer"
  },
  {
    char: "\u{1F3A8}",
    keywords: "\u8C03\u8272 \u8BBE\u8BA1 art"
  },
  {
    char: "\u{1F4E6}",
    keywords: "\u76D2\u5B50 \u4EA7\u54C1 box"
  },
  {
    char: "\u{1F3AE}",
    keywords: "\u6E38\u620F gamepad"
  },
  {
    char: "\u{1F3B5}",
    keywords: "\u97F3\u4E50 music"
  },
  {
    char: "\u{1F4DA}",
    keywords: "\u4E66 \u5B66\u4E60 book"
  },
  {
    char: "\u{1F4A1}",
    keywords: "\u7075\u611F idea lightbulb"
  },
  {
    char: "\u{1F527}",
    keywords: "\u5DE5\u5177 wrench tool"
  },
  {
    char: "\u{1F310}",
    keywords: "\u5730\u7403 \u5168\u7403 \u7F51\u7AD9 globe"
  },
  {
    char: "\u{1F680}",
    keywords: "\u706B\u7BAD rocket \u53D1\u5C04"
  },
  {
    char: "\u26A1",
    keywords: "\u95EA\u7535 \u5FEB\u901F zap"
  },
  {
    char: "\u{1F4CC}",
    keywords: "\u56FE\u9489 \u7F6E\u9876 pin"
  },
  {
    char: "\u{1F516}",
    keywords: "\u4E66\u7B7E bookmark"
  },
  {
    char: "\u{1F9ED}",
    keywords: "\u6307\u5357\u9488 compass"
  },
  {
    char: "\u{1F4F7}",
    keywords: "\u76F8\u673A \u6444\u5F71 camera"
  },
  {
    char: "\u{1F6D2}",
    keywords: "\u8D2D\u7269\u8F66 cart shopping"
  },
  {
    char: "\u{1F4F0}",
    keywords: "\u65B0\u95FB newspaper"
  },
  {
    char: "\u2615",
    keywords: "\u5496\u5561 coffee \u4F11\u606F"
  },
  {
    char: "\u{1F393}",
    keywords: "\u6BD5\u4E1A \u6559\u80B2 graduation"
  },
  {
    char: "\u{1F4BC}",
    keywords: "\u5DE5\u4F5C briefcase \u529E\u516C"
  },
  {
    char: "\u{1F308}",
    keywords: "\u5F69\u8679 rainbow"
  },
  {
    char: "\u{1F37F}",
    keywords: "\u7206\u7C73\u82B1 \u5A31\u4E50 popcorn"
  },
  {
    char: "\u{1F9E0}",
    keywords: "\u5927\u8111 \u601D\u8003 brain"
  },
  {
    char: "\u{1F431}",
    keywords: "\u732B cat \u55B5"
  },
  {
    char: "\u{1F436}",
    keywords: "\u72D7 dog \u6C6A"
  },
  {
    char: "\u{1F338}",
    keywords: "\u82B1 sakura blossom"
  },
  {
    char: "\u{1F340}",
    keywords: "\u56DB\u53F6\u8349 \u5E78\u8FD0 clover"
  },
  {
    char: "\u{1F5FA}\uFE0F",
    keywords: "\u5730\u56FE map"
  },
  {
    char: "\u{1F4C5}",
    keywords: "\u65E5\u5386 calendar \u65E5\u671F"
  },
  {
    char: "\u{1F3AF}",
    keywords: "\u76EE\u6807 target"
  },
  {
    char: "\u{1F512}",
    keywords: "\u9501 \u5B89\u5168 security"
  },
  {
    char: "\u{1F514}",
    keywords: "\u94C3\u94DB \u901A\u77E5 bell"
  },
  {
    char: "\u{1F4AC}",
    keywords: "\u5BF9\u8BDD \u804A\u5929 chat"
  },
  {
    char: "\u{1F465}",
    keywords: "\u7528\u6237 \u793E\u4EA4 users"
  },
  {
    char: "\u{1F6E0}\uFE0F",
    keywords: "\u5DE5\u5177\u7BB1 tools"
  },
  {
    char: "\u{1F4CA}",
    keywords: "\u56FE\u8868 chart \u6570\u636E"
  },
  {
    char: "\u{1F4DD}",
    keywords: "\u7B14\u8BB0 memo note"
  },
  {
    char: "\u{1F3AC}",
    keywords: "\u7535\u5F71 video \u89C6\u9891"
  },
  {
    char: "\u{1F3A7}",
    keywords: "\u8033\u673A \u97F3\u4E50 headphones"
  },
  {
    char: "\u{1F4D6}",
    keywords: "\u7FFB\u5F00\u4E66 \u9605\u8BFB open book"
  },
  {
    char: "\u{1F9E9}",
    keywords: "\u62FC\u56FE puzzle"
  },
  {
    char: "\u{1F381}",
    keywords: "\u793C\u7269 gift"
  },
  {
    char: "\u{1F4B0}",
    keywords: "\u94B1 money \u85AA\u6C34"
  }
];
function filterTabIcons(icons, query) {
  const q = query.toLowerCase().trim();
  if (!q) return icons;
  return icons.filter((i) => i.keywords.includes(q) || i.label.toLowerCase().includes(q) || i.name.includes(q));
}
function filterTabEmojis(query) {
  const q = query.toLowerCase().trim();
  if (!q) return TAB_EMOJI_LIST;
  return TAB_EMOJI_LIST.filter((e) => e.keywords.includes(q) || e.char.includes(q));
}
var TabIconPicker_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabIconPicker",
  __ssrInlineRender: true,
  props: { modelValue: {} },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { t } = useI18n();
    const tabs = computed(() => [
      {
        value: "lucide",
        label: "Lucide",
        icon: "lucide:shapes"
      },
      {
        value: "emoji",
        label: "Emoji",
        icon: "lucide:smile"
      },
      {
        value: "upload",
        label: t("misc.tab.iconPicker.upload"),
        icon: "lucide:upload"
      }
    ]);
    const activeTab = ref(props.modelValue.startsWith("data:") ? "upload" : props.modelValue.startsWith("lucide:") ? "lucide" : "emoji");
    const searchQuery = ref("");
    const emojiQuery = ref("");
    const uploadError = ref("");
    const localizedIcons = computed(() => TAB_ICON_LIST.map((icon) => ({
      ...icon,
      label: t(icon.labelKey)
    })));
    const filteredIcons = computed(() => filterTabIcons(localizedIcons.value, searchQuery.value));
    const filteredEmojis = computed(() => filterTabEmojis(emojiQuery.value));
    function onUpload(e) {
      const input = e.target;
      const file = input.files?.[0];
      if (!file) return;
      uploadError.value = "";
      if (file.size > 32768) {
        uploadError.value = t("misc.tab.iconPicker.tooLarge", { size: Math.round(file.size / 1024) });
        input.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result !== "string") return;
        emit("update:modelValue", reader.result);
      };
      reader.onerror = () => {
        uploadError.value = t("misc.tab.iconPicker.readFailed");
      };
      reader.readAsDataURL(file);
      input.value = "";
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "icon-picker" }, _attrs))} data-v-ceed7c0a><div class="icon-picker__tabs" role="tablist" data-v-ceed7c0a><!--[-->`);
      ssrRenderList$1(unref(tabs), (tab) => {
        _push(`<button type="button" role="tab"${ssrRenderAttr("aria-selected", unref(activeTab) === tab.value)} class="${ssrRenderClass([{ "icon-picker__tab--active": unref(activeTab) === tab.value }, "icon-picker__tab"])}" data-v-ceed7c0a>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: tab.icon,
          size: "12"
        }, null, _parent));
        _push(`<span data-v-ceed7c0a>${ssrInterpolate(tab.label)}</span></button>`);
      });
      _push(`<!--]--></div>`);
      if (unref(activeTab) === "lucide") {
        _push(`<div class="icon-picker__pane" data-v-ceed7c0a><div class="icon-picker__search" data-v-ceed7c0a>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:search",
          size: "12",
          class: "icon-picker__search-icon"
        }, null, _parent));
        _push(`<input${ssrRenderAttr("value", unref(searchQuery))} type="text" class="icon-picker__search-input"${ssrRenderAttr("placeholder", _ctx.$t("misc.tab.iconPicker.searchIcons"))} data-v-ceed7c0a></div><div class="icon-picker__grid" data-v-ceed7c0a><!--[-->`);
        ssrRenderList$1(unref(filteredIcons), (icon) => {
          _push(`<button type="button" class="${ssrRenderClass([{ "icon-picker__item--active": __props.modelValue === icon.name }, "icon-picker__item"])}"${ssrRenderAttr("title", icon.label)} data-v-ceed7c0a>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: icon.name,
            size: "16"
          }, null, _parent));
          _push(`</button>`);
        });
        _push(`<!--]--></div>`);
        if (unref(filteredIcons).length === 0) _push(`<div class="icon-picker__empty" data-v-ceed7c0a>${ssrInterpolate(_ctx.$t("misc.tab.iconPicker.noIcons"))}</div>`);
        else _push(`<!---->`);
        _push(`</div>`);
      } else if (unref(activeTab) === "emoji") {
        _push(`<div class="icon-picker__pane" data-v-ceed7c0a><div class="icon-picker__search" data-v-ceed7c0a>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:search",
          size: "12",
          class: "icon-picker__search-icon"
        }, null, _parent));
        _push(`<input${ssrRenderAttr("value", unref(emojiQuery))} type="text" class="icon-picker__search-input"${ssrRenderAttr("placeholder", _ctx.$t("misc.tab.iconPicker.searchEmoji"))} data-v-ceed7c0a></div><div class="icon-picker__grid icon-picker__grid--emoji" data-v-ceed7c0a><!--[-->`);
        ssrRenderList$1(unref(filteredEmojis), (e) => {
          _push(`<button type="button" class="${ssrRenderClass([{ "icon-picker__item--active": __props.modelValue === e.char }, "icon-picker__item icon-picker__item--emoji"])}"${ssrRenderAttr("title", e.keywords)} data-v-ceed7c0a>${ssrInterpolate(e.char)}</button>`);
        });
        _push(`<!--]--></div>`);
        if (unref(filteredEmojis).length === 0) _push(`<div class="icon-picker__empty" data-v-ceed7c0a>${ssrInterpolate(_ctx.$t("misc.tab.iconPicker.noEmoji"))}</div>`);
        else _push(`<!---->`);
        _push(`</div>`);
      } else if (unref(activeTab) === "upload") _push(ssrRenderComponent(TabIconPickerUpload_default, {
        "model-value": __props.modelValue,
        "upload-error": unref(uploadError),
        onUpload,
        onClear: ($event) => _ctx.$emit("update:modelValue", "")
      }, null, _parent));
      else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$17 = TabIconPicker_vue_vue_type_script_setup_true_lang_default.setup;
TabIconPicker_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/TabIconPicker.vue");
  return _sfc_setup$17 ? _sfc_setup$17(props, ctx) : void 0;
};
var TabIconPicker_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabIconPicker_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ceed7c0a"]]), { __name: "TabIconPicker" });
var TabAddCategoryDialog_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabAddCategoryDialog",
  __ssrInlineRender: true,
  props: {
    "visible": {
      type: Boolean,
      default: false
    },
    "visibleModifiers": {}
  },
  emits: /* @__PURE__ */ mergeModels(["submit"], ["update:visible"]),
  setup(__props, { emit: __emit }) {
    const visible = useModel(__props, "visible");
    const dialogRef = ref(null);
    useModalFocus(visible, dialogRef);
    const nameInputRef = ref(null);
    const form = reactive({
      name: "",
      icon: "lucide:folder"
    });
    watch(visible, (v) => {
      if (v) {
        form.name = "";
        form.icon = "lucide:folder";
        nextTick(() => nameInputRef.value?.focus());
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_TabIconPicker = TabIconPicker_default;
      ssrRenderTeleport(_push, (_push2) => {
        if (visible.value) {
          _push2(`<div class="tab-cat-dialog-overlay" data-v-c9a050a0><div class="tab-cat-dialog" role="dialog" aria-modal="true"${ssrRenderAttr("aria-label", _ctx.$t("misc.tab.categoryDialog.title"))} tabindex="-1" data-v-c9a050a0><header class="tab-cat-dialog__header" data-v-c9a050a0>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:folder-plus",
            size: "16"
          }, null, _parent));
          _push2(`<h3 class="tab-cat-dialog__title" data-v-c9a050a0>${ssrInterpolate(_ctx.$t("misc.tab.categoryDialog.title"))}</h3><button type="button" class="tab-cat-dialog__close"${ssrRenderAttr("aria-label", _ctx.$t("misc.tab.common.close"))} data-v-c9a050a0>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            size: "16"
          }, null, _parent));
          _push2(`</button></header><form class="tab-cat-dialog__body" data-v-c9a050a0><div class="tab-cat-dialog__field" data-v-c9a050a0><label class="tab-cat-dialog__label" for="cat-name" data-v-c9a050a0>${ssrInterpolate(_ctx.$t("misc.tab.categoryDialog.name"))} <span class="tab-cat-dialog__required" data-v-c9a050a0>*</span></label><input id="cat-name"${ssrRenderAttr("value", unref(form).name)} type="text" class="tab-cat-dialog__input"${ssrRenderAttr("placeholder", _ctx.$t("misc.tab.categoryDialog.namePlaceholder"))} maxlength="20" required data-v-c9a050a0></div><div class="tab-cat-dialog__field" data-v-c9a050a0><label class="tab-cat-dialog__label" data-v-c9a050a0>${ssrInterpolate(_ctx.$t("misc.tab.categoryDialog.icon"))}</label>`);
          _push2(ssrRenderComponent(_component_TabIconPicker, {
            modelValue: unref(form).icon,
            "onUpdate:modelValue": ($event) => unref(form).icon = $event
          }, null, _parent));
          _push2(`</div><button type="submit" class="tab-cat-dialog__submit"${ssrIncludeBooleanAttr(!unref(form).name) ? " disabled" : ""} data-v-c9a050a0>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:check",
            size: "14"
          }, null, _parent));
          _push2(`<span data-v-c9a050a0>${ssrInterpolate(_ctx.$t("misc.tab.categoryDialog.submit"))}</span></button></form></div></div>`);
        } else _push2(`<!---->`);
      }, "body", false, _parent);
    };
  }
});
var _sfc_setup$16 = TabAddCategoryDialog_vue_vue_type_script_setup_true_lang_default.setup;
TabAddCategoryDialog_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/TabAddCategoryDialog.vue");
  return _sfc_setup$16 ? _sfc_setup$16(props, ctx) : void 0;
};
var TabAddCategoryDialog_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabAddCategoryDialog_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-c9a050a0"]]), { __name: "TabAddCategoryDialog" });
var TabSettingsAbout_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabSettingsAbout",
  __ssrInlineRender: true,
  setup(__props) {
    const { ownerCard } = useSiteInfo();
    const appVersion = useRuntimeConfig().public.appVersion;
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "tsd-section" }, _attrs))} data-v-cd43fa12><h3 class="tsd-section__title" data-v-cd43fa12>${ssrInterpolate(_ctx.$t("misc.tab.settings.about.title"))}</h3><div class="tsd-row" data-v-cd43fa12><span class="tsd-row__label" data-v-cd43fa12>${ssrInterpolate(_ctx.$t("misc.tab.settings.about.version"))}</span><span class="tsd-row__value tsd-row__value--mono" data-v-cd43fa12>v${ssrInterpolate(unref(appVersion))}</span></div><div class="tsd-row" data-v-cd43fa12><span class="tsd-row__label" data-v-cd43fa12>${ssrInterpolate(_ctx.$t("misc.tab.settings.about.author"))}</span><span class="tsd-row__value" data-v-cd43fa12>${ssrInterpolate(unref(ownerCard).name)}</span></div><p class="tsd-about-text" data-v-cd43fa12>${ssrInterpolate(_ctx.$t("misc.tab.settings.about.text"))}</p></section>`);
    };
  }
});
var _sfc_setup$15 = TabSettingsAbout_vue_vue_type_script_setup_true_lang_default.setup;
TabSettingsAbout_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/settings/TabSettingsAbout.vue");
  return _sfc_setup$15 ? _sfc_setup$15(props, ctx) : void 0;
};
var TabSettingsAbout_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabSettingsAbout_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-cd43fa12"]]), { __name: "TabSettingsAbout" });
function useTabDataActions() {
  const { t } = useI18n();
  const { settings } = useTabSettings();
  const { exportBulk, categories: allCategories, bookmarks: allBookmarks } = useTabBookmarks();
  const { success, error: toastError } = useToast();
  async function onExport() {
    try {
      const data = await exportBulk();
      const { buildExportJson: buildExportJson2, triggerDownload: triggerDownload2 } = await Promise.resolve().then(function () { return exportC3mR1Vc4; });
      const payload = {
        version: 1,
        exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
        categories: data?.categories ?? allCategories.value,
        bookmarks: data?.bookmarks ?? allBookmarks.value,
        settings: settings.value
      };
      triggerDownload2(`tabs-${(/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, 19)}.json`, buildExportJson2(payload));
      success(t("misc.tab.settings.data.exported"));
    } catch (err) {
      toastError(err instanceof Error ? err.message : t("misc.tab.settings.data.exportFailed"));
    }
  }
  function onClearBookmarks() {
    if (!(void 0).confirm(t("misc.tab.settings.data.clearConfirm"))) return;
  }
  function onResetSettings() {
    if (!(void 0).confirm(t("misc.tab.settings.data.resetConfirm"))) return;
  }
  return {
    onExport,
    onClearBookmarks,
    onResetSettings
  };
}
var TabSettingsData_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabSettingsData",
  __ssrInlineRender: true,
  emits: ["openImport"],
  setup(__props, { emit: __emit }) {
    useTabDataActions();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "tsd-section" }, _attrs))} data-v-925d731b><h3 class="tsd-section__title" data-v-925d731b>${ssrInterpolate(_ctx.$t("misc.tab.settings.data.title"))}</h3><p class="tsd-hint" data-v-925d731b>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:info",
        size: "11"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("misc.tab.settings.data.hint"))}</p><div class="tsd-data-actions" data-v-925d731b><button type="button" class="tsd-data-btn" data-v-925d731b>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:download",
        size: "14"
      }, null, _parent));
      _push(`<div data-v-925d731b><div class="tsd-data-btn__title" data-v-925d731b>${ssrInterpolate(_ctx.$t("misc.tab.settings.data.export"))}</div><div class="tsd-data-btn__desc" data-v-925d731b>${ssrInterpolate(_ctx.$t("misc.tab.settings.data.exportDesc"))}</div></div></button><button type="button" class="tsd-data-btn" data-v-925d731b>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:upload",
        size: "14"
      }, null, _parent));
      _push(`<div data-v-925d731b><div class="tsd-data-btn__title" data-v-925d731b>${ssrInterpolate(_ctx.$t("misc.tab.settings.data.import"))}</div><div class="tsd-data-btn__desc" data-v-925d731b>${ssrInterpolate(_ctx.$t("misc.tab.settings.data.importDesc"))}</div></div></button><button type="button" class="tsd-data-btn tsd-data-btn--danger" data-v-925d731b>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:trash-2",
        size: "14"
      }, null, _parent));
      _push(`<div data-v-925d731b><div class="tsd-data-btn__title" data-v-925d731b>${ssrInterpolate(_ctx.$t("misc.tab.settings.data.clear"))}</div><div class="tsd-data-btn__desc" data-v-925d731b>${ssrInterpolate(_ctx.$t("misc.tab.settings.data.clearDesc"))}</div></div></button><button type="button" class="tsd-data-btn tsd-data-btn--danger" data-v-925d731b>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:rotate-ccw",
        size: "14"
      }, null, _parent));
      _push(`<div data-v-925d731b><div class="tsd-data-btn__title" data-v-925d731b>${ssrInterpolate(_ctx.$t("misc.tab.settings.data.reset"))}</div><div class="tsd-data-btn__desc" data-v-925d731b>${ssrInterpolate(_ctx.$t("misc.tab.settings.data.resetDesc"))}</div></div></button></div></section>`);
    };
  }
});
var _sfc_setup$14 = TabSettingsData_vue_vue_type_script_setup_true_lang_default.setup;
TabSettingsData_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/settings/TabSettingsData.vue");
  return _sfc_setup$14 ? _sfc_setup$14(props, ctx) : void 0;
};
var TabSettingsData_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabSettingsData_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-925d731b"]]), { __name: "TabSettingsData" });
var TabSettingsIcon_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabSettingsIcon",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const { settings} = useTabSettings();
    const s = settings;
    const effectiveIconRadius = computed(() => s.value.iconStyle === "rounded" ? Math.floor(s.value.iconSize / 2) : s.value.iconRadius);
    const iconStyleOptions = computed(() => [
      {
        value: "default",
        label: t("misc.tab.settings.icon.styles.default"),
        icon: "lucide:square"
      },
      {
        value: "rounded",
        label: t("misc.tab.settings.icon.styles.rounded"),
        icon: "lucide:circle"
      },
      {
        value: "flat",
        label: t("misc.tab.settings.icon.styles.flat"),
        icon: "lucide:minus"
      }
    ]);
    const faviconProviderOptions = [
      {
        value: "google",
        label: "Google"
      },
      {
        value: "duckduckgo",
        label: "DuckDuckGo"
      },
      {
        value: "icon-horse",
        label: "Icon Horse"
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "tsd-section" }, _attrs))} data-v-fee9ece1><h3 class="tsd-section__title" data-v-fee9ece1>${ssrInterpolate(_ctx.$t("misc.tab.settings.icon.title"))}</h3><div class="tsd-row" data-v-fee9ece1><span class="tsd-row__label" data-v-fee9ece1>${ssrInterpolate(_ctx.$t("misc.tab.settings.icon.style"))}</span><div class="tsd-options" data-v-fee9ece1><!--[-->`);
      ssrRenderList$1(iconStyleOptions.value, (opt) => {
        _push(`<button type="button" class="${ssrRenderClass([{ "tsd-opt--active": unref(s).iconStyle === opt.value }, "tsd-opt"])}" data-v-fee9ece1>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: opt.icon,
          size: "14"
        }, null, _parent));
        _push(`<span data-v-fee9ece1>${ssrInterpolate(opt.label)}</span></button>`);
      });
      _push(`<!--]--></div></div><div class="tsd-row tsd-row--col" data-v-fee9ece1><div class="tsd-row__head" data-v-fee9ece1><span class="tsd-row__label" data-v-fee9ece1>${ssrInterpolate(_ctx.$t("misc.tab.settings.icon.size"))}</span><span class="tsd-row__val-badge" data-v-fee9ece1>${ssrInterpolate(unref(s).iconSize)}px</span></div><input type="range" class="tsd-range"${ssrRenderAttr("value", unref(s).iconSize)} min="32" max="80" step="2" data-v-fee9ece1></div><div class="tsd-row tsd-row--col" data-v-fee9ece1><div class="tsd-row__head" data-v-fee9ece1><span class="tsd-row__label" data-v-fee9ece1>${ssrInterpolate(_ctx.$t("misc.tab.settings.icon.radius"))}</span><span class="tsd-row__val-badge" data-v-fee9ece1>${ssrInterpolate(effectiveIconRadius.value)}px</span></div><input type="range" class="tsd-range"${ssrRenderAttr("value", unref(s).iconRadius)} min="0"${ssrRenderAttr("max", Math.floor(unref(s).iconSize / 2))} step="1"${ssrIncludeBooleanAttr(unref(s).iconStyle === "rounded") ? " disabled" : ""} data-v-fee9ece1></div><div class="tsd-row tsd-row--col" data-v-fee9ece1><div class="tsd-row__head" data-v-fee9ece1><span class="tsd-row__label" data-v-fee9ece1>${ssrInterpolate(_ctx.$t("misc.tab.settings.icon.opacity"))}</span><span class="tsd-row__val-badge" data-v-fee9ece1>${ssrInterpolate(Math.round(unref(s).iconOpacity * 100))}%</span></div><input type="range" class="tsd-range"${ssrRenderAttr("value", unref(s).iconOpacity)} min="0.2" max="1" step="0.05" data-v-fee9ece1></div><div class="tsd-row tsd-row--col" data-v-fee9ece1><div class="tsd-row__head" data-v-fee9ece1><span class="tsd-row__label" data-v-fee9ece1>${ssrInterpolate(_ctx.$t("misc.tab.settings.icon.gap"))}</span><span class="tsd-row__val-badge" data-v-fee9ece1>${ssrInterpolate(unref(s).iconGap)}px</span></div><input type="range" class="tsd-range"${ssrRenderAttr("value", unref(s).iconGap)} min="0" max="32" step="2" data-v-fee9ece1></div><div class="tsd-row" data-v-fee9ece1><span class="tsd-row__label" data-v-fee9ece1>${ssrInterpolate(_ctx.$t("misc.tab.settings.icon.showName"))}</span><button type="button" class="${ssrRenderClass([{ "is-on": unref(s).showIconName }, "tsd-toggle"])}" data-v-fee9ece1><span class="tsd-toggle__thumb" data-v-fee9ece1></span></button></div><div class="${ssrRenderClass([{ "tsd-row--disabled": !unref(s).showIconName }, "tsd-row tsd-row--col"])}" data-v-fee9ece1><div class="tsd-row__head" data-v-fee9ece1><span class="tsd-row__label" data-v-fee9ece1>${ssrInterpolate(_ctx.$t("misc.tab.settings.icon.nameSize"))}</span><span class="tsd-row__val-badge" data-v-fee9ece1>${ssrInterpolate(unref(s).nameSize)}px</span></div><input type="range" class="tsd-range"${ssrRenderAttr("value", unref(s).nameSize)} min="10" max="18" step="1"${ssrIncludeBooleanAttr(!unref(s).showIconName) ? " disabled" : ""} data-v-fee9ece1></div><div class="${ssrRenderClass([{ "tsd-row--disabled": !unref(s).showIconName }, "tsd-row"])}" data-v-fee9ece1><span class="tsd-row__label" data-v-fee9ece1>${ssrInterpolate(_ctx.$t("misc.tab.settings.icon.nameColor"))}</span><div class="tsd-color-pick" data-v-fee9ece1><input type="color" class="tsd-color-pick__input"${ssrRenderAttr("value", unref(s).nameColor || "#888888")}${ssrIncludeBooleanAttr(!unref(s).showIconName) ? " disabled" : ""} data-v-fee9ece1>`);
      if (unref(s).nameColor) {
        _push(`<button type="button" class="tsd-color-pick__clear"${ssrRenderAttr("title", _ctx.$t("misc.tab.settings.icon.resetColor"))} data-v-fee9ece1>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:x",
          size: "10"
        }, null, _parent));
        _push(`</button>`);
      } else _push(`<!---->`);
      _push(`</div></div><div class="tsd-row tsd-row--col" data-v-fee9ece1><div class="tsd-row__head" data-v-fee9ece1><span class="tsd-row__label" data-v-fee9ece1>${ssrInterpolate(_ctx.$t("misc.tab.settings.icon.maxWidth"))}</span><span class="tsd-row__val-badge" data-v-fee9ece1>${ssrInterpolate(unref(s).gridMaxWidth)}${ssrInterpolate(unref(s).gridMaxWidthUnit)} <button type="button" class="tsd-unit-toggle" data-v-fee9ece1>${ssrInterpolate(_ctx.$t("misc.tab.settings.icon.switchUnit", { unit: unref(s).gridMaxWidthUnit === "px" ? "%" : "px" }))}</button></span></div><input type="range" class="tsd-range"${ssrRenderAttr("value", unref(s).gridMaxWidth)}${ssrRenderAttr("min", unref(s).gridMaxWidthUnit === "px" ? 400 : 40)}${ssrRenderAttr("max", unref(s).gridMaxWidthUnit === "px" ? 2400 : 100)}${ssrRenderAttr("step", unref(s).gridMaxWidthUnit === "px" ? 10 : 5)} data-v-fee9ece1></div><div class="tsd-row" data-v-fee9ece1><span class="tsd-row__label" data-v-fee9ece1>${ssrInterpolate(_ctx.$t("misc.tab.settings.icon.faviconAutoFetch"))}</span><button type="button" class="${ssrRenderClass([{ "is-on": unref(s).faviconAutoFetch }, "tsd-toggle"])}" data-v-fee9ece1><span class="tsd-toggle__thumb" data-v-fee9ece1></span></button></div><div class="${ssrRenderClass([{ "tsd-row--disabled": !unref(s).faviconAutoFetch }, "tsd-row"])}" data-v-fee9ece1><span class="tsd-row__label" data-v-fee9ece1>${ssrInterpolate(_ctx.$t("misc.tab.settings.icon.faviconProvider"))}</span><div class="tsd-options" data-v-fee9ece1><!--[-->`);
      ssrRenderList$1(faviconProviderOptions, (opt) => {
        _push(`<button type="button" class="${ssrRenderClass([{ "tsd-opt--active": unref(s).faviconProvider === opt.value }, "tsd-opt"])}"${ssrIncludeBooleanAttr(!unref(s).faviconAutoFetch) ? " disabled" : ""} data-v-fee9ece1>${ssrInterpolate(opt.label)}</button>`);
      });
      _push(`<!--]--></div></div><button type="button" class="tsd-reset" data-v-fee9ece1>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:rotate-ccw",
        size: "12"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("misc.tab.settings.resetSection"))}</button></section>`);
    };
  }
});
var _sfc_setup$13 = TabSettingsIcon_vue_vue_type_script_setup_true_lang_default.setup;
TabSettingsIcon_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/settings/TabSettingsIcon.vue");
  return _sfc_setup$13 ? _sfc_setup$13(props, ctx) : void 0;
};
var TabSettingsIcon_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabSettingsIcon_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-fee9ece1"]]), { __name: "TabSettingsIcon" });
var TabSettingsLayout_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabSettingsLayout",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const { settings} = useTabSettings();
    const s = settings;
    const viewModeOptions = computed(() => [
      {
        value: "grid",
        icon: "lucide:layout-grid"
      },
      {
        value: "compact",
        icon: "lucide:grid-2x2"
      },
      {
        value: "list",
        icon: "lucide:list"
      },
      {
        value: "cards",
        icon: "lucide:square-stack"
      }
    ].map((opt) => ({
      ...opt,
      label: t(`misc.tab.viewMode.${opt.value}`),
      desc: t(`misc.tab.settings.layout.viewModeDesc.${opt.value}`)
    })));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "tsd-section" }, _attrs))} data-v-575be996><h3 class="tsd-section__title" data-v-575be996>${ssrInterpolate(_ctx.$t("misc.tab.settings.layout.title"))}</h3><div class="tsd-row tsd-row--col" data-v-575be996><div class="tsd-row__head" data-v-575be996><span class="tsd-row__label" data-v-575be996>${ssrInterpolate(_ctx.$t("misc.tab.settings.layout.viewMode"))}</span></div><div class="tsd-view-grid" data-v-575be996><!--[-->`);
      ssrRenderList$1(viewModeOptions.value, (opt) => {
        _push(`<button type="button" class="${ssrRenderClass([{ "tsd-view-card--active": unref(s).viewMode === opt.value }, "tsd-view-card"])}"${ssrRenderAttr("title", opt.desc)} data-v-575be996>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: opt.icon,
          size: "20"
        }, null, _parent));
        _push(`<span class="tsd-view-card__label" data-v-575be996>${ssrInterpolate(opt.label)}</span></button>`);
      });
      _push(`<!--]--></div></div><div class="${ssrRenderClass([{ "tsd-row--disabled": unref(s).viewMode !== "grid" && unref(s).viewMode !== "compact" }, "tsd-row tsd-row--col"])}" data-v-575be996><div class="tsd-row__head" data-v-575be996><span class="tsd-row__label" data-v-575be996>${ssrInterpolate(_ctx.$t("misc.tab.settings.layout.columns"))}</span><span class="tsd-row__val-badge" data-v-575be996>${ssrInterpolate(unref(s).gridColumns === "auto" ? _ctx.$t("misc.tab.settings.layout.columnsAuto") : _ctx.$t("misc.tab.settings.layout.columnsCount", { count: unref(s).gridColumns }, unref(s).gridColumns))}</span></div><input type="range" class="tsd-range"${ssrRenderAttr("value", unref(s).gridColumns === "auto" ? 0 : unref(s).gridColumns)} min="0" max="10" step="1"${ssrIncludeBooleanAttr(unref(s).viewMode !== "grid" && unref(s).viewMode !== "compact") ? " disabled" : ""} data-v-575be996></div><div class="tsd-row tsd-row--col" data-v-575be996><div class="tsd-row__head" data-v-575be996><span class="tsd-row__label" data-v-575be996>${ssrInterpolate(_ctx.$t("misc.tab.settings.icon.gap"))}</span><span class="tsd-row__val-badge" data-v-575be996>${ssrInterpolate(unref(s).iconGap)}px</span></div><input type="range" class="tsd-range"${ssrRenderAttr("value", unref(s).iconGap)} min="0" max="32" step="2" data-v-575be996></div><div class="tsd-row" data-v-575be996><span class="tsd-row__label" data-v-575be996>${ssrInterpolate(_ctx.$t("misc.tab.settings.layout.dragEnabled"))}</span><button type="button" class="${ssrRenderClass([{ "is-on": unref(s).dragEnabled }, "tsd-toggle"])}" data-v-575be996><span class="tsd-toggle__thumb" data-v-575be996></span></button></div><p class="tsd-hint" data-v-575be996>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:info",
        size: "11"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("misc.tab.settings.layout.dragHint"))}</p><button type="button" class="tsd-reset" data-v-575be996>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:rotate-ccw",
        size: "12"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("misc.tab.settings.resetSection"))}</button></section>`);
    };
  }
});
var _sfc_setup$12 = TabSettingsLayout_vue_vue_type_script_setup_true_lang_default.setup;
TabSettingsLayout_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/settings/TabSettingsLayout.vue");
  return _sfc_setup$12 ? _sfc_setup$12(props, ctx) : void 0;
};
var TabSettingsLayout_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabSettingsLayout_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-575be996"]]), { __name: "TabSettingsLayout" });
var TabSettingsProfile_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabSettingsProfile",
  __ssrInlineRender: true,
  props: { user: {} },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "tsd-section" }, _attrs))} data-v-721b380e><h3 class="tsd-section__title" data-v-721b380e>${ssrInterpolate(_ctx.$t("misc.tab.settings.profile.title"))}</h3><div class="tsd-row" data-v-721b380e><span class="tsd-row__label" data-v-721b380e>${ssrInterpolate(_ctx.$t("misc.tab.settings.profile.username"))}</span><span class="tsd-row__value" data-v-721b380e>${ssrInterpolate(__props.user?.nickname || _ctx.$t("misc.tab.sidebar.notLoggedIn"))}</span></div><div class="tsd-row" data-v-721b380e><span class="tsd-row__label" data-v-721b380e>${ssrInterpolate(_ctx.$t("misc.tab.settings.profile.role"))}</span><span class="tsd-row__value tsd-chip" data-v-721b380e>${ssrInterpolate(__props.user?.role === "owner" ? _ctx.$t("misc.tab.settings.profile.owner") : _ctx.$t("misc.tab.settings.profile.guest"))}</span></div><div class="tsd-row" data-v-721b380e><span class="tsd-row__label" data-v-721b380e>${ssrInterpolate(_ctx.$t("misc.tab.settings.profile.email"))}</span><span class="tsd-row__value" data-v-721b380e>${ssrInterpolate(__props.user?.email || "\u2014")}</span></div></section>`);
    };
  }
});
var _sfc_setup$11 = TabSettingsProfile_vue_vue_type_script_setup_true_lang_default.setup;
TabSettingsProfile_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/settings/TabSettingsProfile.vue");
  return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
var TabSettingsProfile_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabSettingsProfile_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-721b380e"]]), { __name: "TabSettingsProfile" });
var TabSettingsSearch_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabSettingsSearch",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const { settings} = useTabSettings();
    const s = settings;
    const searchEngineOptions = computed(() => [
      {
        value: "google",
        label: "Google"
      },
      {
        value: "bing",
        label: "Bing"
      },
      {
        value: "duckduckgo",
        label: "DuckDuckGo"
      },
      {
        value: "baidu",
        label: t("misc.tab.search.engine.baidu")
      },
      {
        value: "custom",
        label: t("misc.tab.settings.search.custom")
      }
    ]);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_i18n_t = resolveComponent("i18n-t");
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "tsd-section" }, _attrs))} data-v-f0b743b0><h3 class="tsd-section__title" data-v-f0b743b0>${ssrInterpolate(_ctx.$t("misc.tab.settings.search.title"))}</h3><div class="tsd-row tsd-row--col" data-v-f0b743b0><div class="tsd-row__head" data-v-f0b743b0><span class="tsd-row__label" data-v-f0b743b0>${ssrInterpolate(_ctx.$t("misc.tab.settings.search.engine"))}</span></div><div class="tsd-wp-kinds" data-v-f0b743b0><!--[-->`);
      ssrRenderList$1(searchEngineOptions.value, (opt) => {
        _push(`<button type="button" class="${ssrRenderClass([{ "tsd-opt--active": unref(s).searchEngine === opt.value }, "tsd-opt tsd-wp-kind"])}" data-v-f0b743b0>${ssrInterpolate(opt.label)}</button>`);
      });
      _push(`<!--]--></div></div>`);
      if (unref(s).searchEngine === "custom") {
        _push(`<div class="tsd-row tsd-row--col" data-v-f0b743b0><div class="tsd-row__head" data-v-f0b743b0><span class="tsd-row__label" data-v-f0b743b0>${ssrInterpolate(_ctx.$t("misc.tab.settings.search.customUrl"))}</span></div><input type="text" class="tsd-text-input" placeholder="https://example.com/search?q=%s"${ssrRenderAttr("value", unref(s).searchEngineCustomUrl)} data-v-f0b743b0><p class="tsd-hint" data-v-f0b743b0>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:info",
          size: "11"
        }, null, _parent));
        _push(ssrRenderComponent(_component_i18n_t, {
          keypath: "misc.tab.settings.search.customUrlHint",
          scope: "global"
        }, {
          placeholder: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`<code data-v-f0b743b0${_scopeId}>%s</code>`);
            else return [createVNode("code", null, "%s")];
          }),
          _: 1
        }, _parent));
        _push(`</p></div>`);
      } else _push(`<!---->`);
      _push(`<div class="tsd-row" data-v-f0b743b0><span class="tsd-row__label" data-v-f0b743b0>${ssrInterpolate(_ctx.$t("misc.tab.settings.search.palette"))}</span><button type="button" class="${ssrRenderClass([{ "is-on": unref(s).commandPaletteEnabled }, "tsd-toggle"])}" data-v-f0b743b0><span class="tsd-toggle__thumb" data-v-f0b743b0></span></button></div><p class="tsd-hint" data-v-f0b743b0>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:keyboard",
        size: "11"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("misc.tab.settings.search.paletteHint"))}</p><button type="button" class="tsd-reset" data-v-f0b743b0>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:rotate-ccw",
        size: "12"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("misc.tab.settings.resetSection"))}</button></section>`);
    };
  }
});
var _sfc_setup$10 = TabSettingsSearch_vue_vue_type_script_setup_true_lang_default.setup;
TabSettingsSearch_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/settings/TabSettingsSearch.vue");
  return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
var TabSettingsSearch_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabSettingsSearch_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-f0b743b0"]]), { __name: "TabSettingsSearch" });
var TabSettingsSidebar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabSettingsSidebar",
  __ssrInlineRender: true,
  setup(__props) {
    const { settings} = useTabSettings();
    const s = settings;
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "tsd-section" }, _attrs))} data-v-55216ed0><h3 class="tsd-section__title" data-v-55216ed0>${ssrInterpolate(_ctx.$t("misc.tab.settings.sidebar.title"))}</h3><div class="tsd-row" data-v-55216ed0><span class="tsd-row__label" data-v-55216ed0>${ssrInterpolate(_ctx.$t("misc.tab.settings.sidebar.defaultCollapsed"))}</span><button type="button" class="${ssrRenderClass([{ "is-on": unref(s).defaultCollapsed }, "tsd-toggle"])}" data-v-55216ed0><span class="tsd-toggle__thumb" data-v-55216ed0></span></button></div><div class="tsd-row" data-v-55216ed0><span class="tsd-row__label" data-v-55216ed0>${ssrInterpolate(_ctx.$t("misc.tab.settings.sidebar.showCounts"))}</span><button type="button" class="${ssrRenderClass([{ "is-on": unref(s).showCounts }, "tsd-toggle"])}" data-v-55216ed0><span class="tsd-toggle__thumb" data-v-55216ed0></span></button></div><div class="tsd-row tsd-row--col" data-v-55216ed0><div class="tsd-row__head" data-v-55216ed0><span class="tsd-row__label" data-v-55216ed0>${ssrInterpolate(_ctx.$t("misc.tab.settings.sidebar.radius"))}</span><span class="tsd-row__val-badge" data-v-55216ed0>${ssrInterpolate(unref(s).sidebarRadius)}px</span></div><input type="range" class="tsd-range"${ssrRenderAttr("value", unref(s).sidebarRadius)} min="0" max="24" step="1" data-v-55216ed0></div><div class="tsd-row tsd-row--col" data-v-55216ed0><div class="tsd-row__head" data-v-55216ed0><span class="tsd-row__label" data-v-55216ed0>${ssrInterpolate(_ctx.$t("misc.tab.settings.sidebar.opacity"))}</span><span class="tsd-row__val-badge" data-v-55216ed0>${ssrInterpolate(Math.round(unref(s).sidebarOpacity * 100))}%</span></div><input type="range" class="tsd-range"${ssrRenderAttr("value", unref(s).sidebarOpacity)} min="0.3" max="1" step="0.05" data-v-55216ed0></div><div class="tsd-row" data-v-55216ed0><span class="tsd-row__label" data-v-55216ed0>${ssrInterpolate(_ctx.$t("misc.tab.settings.sidebar.blur"))}</span><button type="button" class="${ssrRenderClass([{ "is-on": unref(s).sidebarBlur }, "tsd-toggle"])}" data-v-55216ed0><span class="tsd-toggle__thumb" data-v-55216ed0></span></button></div><button type="button" class="tsd-reset" data-v-55216ed0>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:rotate-ccw",
        size: "12"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("misc.tab.settings.resetSection"))}</button></section>`);
    };
  }
});
var _sfc_setup$9 = TabSettingsSidebar_vue_vue_type_script_setup_true_lang_default.setup;
TabSettingsSidebar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/settings/TabSettingsSidebar.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var TabSettingsSidebar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabSettingsSidebar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-55216ed0"]]), { __name: "TabSettingsSidebar" });
function useTabWallpaperSettings() {
  const { t } = useI18n();
  const { settings, update } = useTabSettings();
  const wallpaperEditing = ref("light");
  const uploadError = ref("");
  const colorModeOptions = computed(() => [
    {
      value: "light",
      label: t("misc.tab.settings.theme.light"),
      icon: "lucide:sun"
    },
    {
      value: "dark",
      label: t("misc.tab.settings.theme.dark"),
      icon: "lucide:moon"
    },
    {
      value: "system",
      label: t("misc.tab.settings.theme.system"),
      icon: "lucide:monitor"
    }
  ]);
  const wallpaperKinds = computed(() => [
    {
      value: "none",
      label: t("misc.tab.settings.theme.kinds.none"),
      icon: "lucide:ban"
    },
    {
      value: "solid",
      label: t("misc.tab.settings.theme.kinds.solid"),
      icon: "lucide:square"
    },
    {
      value: "gradient",
      label: t("misc.tab.settings.theme.kinds.gradient"),
      icon: "lucide:paintbrush"
    },
    {
      value: "preset",
      label: t("misc.tab.settings.theme.kinds.preset"),
      icon: "lucide:image"
    },
    {
      value: "url",
      label: "URL",
      icon: "lucide:link"
    },
    {
      value: "upload",
      label: t("misc.tab.settings.theme.kinds.upload"),
      icon: "lucide:upload"
    }
  ]);
  const currentWallpaper = computed(() => {
    if (settings.value.wallpaperIndependent) return wallpaperEditing.value === "dark" ? settings.value.wallpaperDark : settings.value.wallpaperLight;
    return settings.value.wallpaperLight;
  });
  function writeWallpaper(next) {
    if (settings.value.wallpaperIndependent && wallpaperEditing.value === "dark") update("wallpaperDark", next);
    else update("wallpaperLight", next);
  }
  function patchWallpaper(patch) {
    writeWallpaper({
      ...currentWallpaper.value,
      ...patch
    });
  }
  function patchGradient(patch) {
    patchWallpaper({ gradient: {
      ...currentWallpaper.value.gradient ?? {
        from: "#1e3a8a",
        to: "#7c3aed",
        angle: 135
      },
      ...patch
    } });
  }
  function onKindChange(kind) {
    const next = {
      ...currentWallpaper.value,
      kind
    };
    if (kind === "solid" && !next.solidColor) next.solidColor = "#0f172a";
    if (kind === "gradient" && !next.gradient) next.gradient = {
      from: "#1e3a8a",
      to: "#7c3aed",
      angle: 135
    };
    if (kind === "preset" && !next.presetId) next.presetId = builtinWallpapers[0].id;
    writeWallpaper(next);
  }
  async function onWallpaperUpload(e) {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    uploadError.value = "";
    if (file.size > 5242880) {
      uploadError.value = t("misc.tab.settings.theme.tooLarge", { size: (file.size / 1024 / 1024).toFixed(1) });
      input.value = "";
      return;
    }
    try {
      const prev = currentWallpaper.value.uploadKey;
      if (prev) await idbDel(prev);
      const key = `wp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      await idbSet(key, file);
      writeWallpaper({
        ...currentWallpaper.value,
        kind: "upload",
        uploadKey: key
      });
    } catch (err) {
      uploadError.value = err instanceof Error ? err.message : t("misc.tab.settings.theme.uploadFailed");
    }
    input.value = "";
  }
  return {
    wallpaperEditing,
    uploadError,
    colorModeOptions,
    wallpaperKinds,
    currentWallpaper,
    writeWallpaper,
    patchWallpaper,
    patchGradient,
    onKindChange,
    onWallpaperUpload
  };
}
var TabSettingsTheme_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabSettingsTheme",
  __ssrInlineRender: true,
  setup(__props) {
    const colorMode = useColorMode();
    const { settings} = useTabSettings();
    const s = settings;
    const { wallpaperEditing, uploadError, colorModeOptions, wallpaperKinds, currentWallpaper} = useTabWallpaperSettings();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "tsd-section" }, _attrs))} data-v-a462ffcc><h3 class="tsd-section__title" data-v-a462ffcc>${ssrInterpolate(_ctx.$t("misc.tab.settings.theme.title"))}</h3><div class="tsd-row" data-v-a462ffcc><span class="tsd-row__label" data-v-a462ffcc>${ssrInterpolate(_ctx.$t("misc.tab.settings.theme.colorMode"))}</span><div class="tsd-options" data-v-a462ffcc><!--[-->`);
      ssrRenderList$1(unref(colorModeOptions), (opt) => {
        _push(`<button type="button" class="${ssrRenderClass([{ "tsd-opt--active": unref(colorMode).preference === opt.value }, "tsd-opt"])}" data-v-a462ffcc>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: opt.icon,
          size: "14"
        }, null, _parent));
        _push(`<span data-v-a462ffcc>${ssrInterpolate(opt.label)}</span></button>`);
      });
      _push(`<!--]--></div></div><div class="tsd-row" data-v-a462ffcc><span class="tsd-row__label" data-v-a462ffcc>${ssrInterpolate(_ctx.$t("misc.tab.settings.theme.independent"))}</span><button type="button" class="${ssrRenderClass([{ "is-on": unref(s).wallpaperIndependent }, "tsd-toggle"])}" data-v-a462ffcc><span class="tsd-toggle__thumb" data-v-a462ffcc></span></button></div>`);
      if (unref(s).wallpaperIndependent) {
        _push(`<div class="tsd-row" data-v-a462ffcc><span class="tsd-row__label" data-v-a462ffcc>${ssrInterpolate(_ctx.$t("misc.tab.settings.theme.editing"))}</span><div class="tsd-options" data-v-a462ffcc><button type="button" class="${ssrRenderClass([{ "tsd-opt--active": unref(wallpaperEditing) === "light" }, "tsd-opt"])}" data-v-a462ffcc>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:sun",
          size: "12"
        }, null, _parent));
        _push(`<span data-v-a462ffcc>${ssrInterpolate(_ctx.$t("misc.tab.settings.theme.light"))}</span></button><button type="button" class="${ssrRenderClass([{ "tsd-opt--active": unref(wallpaperEditing) === "dark" }, "tsd-opt"])}" data-v-a462ffcc>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:moon",
          size: "12"
        }, null, _parent));
        _push(`<span data-v-a462ffcc>${ssrInterpolate(_ctx.$t("misc.tab.settings.theme.dark"))}</span></button></div></div>`);
      } else _push(`<!---->`);
      _push(`<div class="tsd-row tsd-row--col" data-v-a462ffcc><div class="tsd-row__head" data-v-a462ffcc><span class="tsd-row__label" data-v-a462ffcc>${ssrInterpolate(_ctx.$t("misc.tab.settings.theme.kind"))}</span></div><div class="tsd-wp-kinds" data-v-a462ffcc><!--[-->`);
      ssrRenderList$1(unref(wallpaperKinds), (kind) => {
        _push(`<button type="button" class="${ssrRenderClass([{ "tsd-opt--active": unref(currentWallpaper).kind === kind.value }, "tsd-opt tsd-wp-kind"])}" data-v-a462ffcc>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: kind.icon,
          size: "12"
        }, null, _parent));
        _push(`<span data-v-a462ffcc>${ssrInterpolate(kind.label)}</span></button>`);
      });
      _push(`<!--]--></div></div>`);
      if (unref(currentWallpaper).kind === "solid") _push(`<div class="tsd-row" data-v-a462ffcc><span class="tsd-row__label" data-v-a462ffcc>${ssrInterpolate(_ctx.$t("misc.tab.settings.theme.solidColor"))}</span><input type="color" class="tsd-color-pick__input"${ssrRenderAttr("value", unref(currentWallpaper).solidColor || "#0f172a")} data-v-a462ffcc></div>`);
      else _push(`<!---->`);
      if (unref(currentWallpaper).kind === "gradient") _push(`<!--[--><div class="tsd-row" data-v-a462ffcc><span class="tsd-row__label" data-v-a462ffcc>${ssrInterpolate(_ctx.$t("misc.tab.settings.theme.gradientFrom"))}</span><input type="color" class="tsd-color-pick__input"${ssrRenderAttr("value", unref(currentWallpaper).gradient?.from || "#1e3a8a")} data-v-a462ffcc></div><div class="tsd-row" data-v-a462ffcc><span class="tsd-row__label" data-v-a462ffcc>${ssrInterpolate(_ctx.$t("misc.tab.settings.theme.gradientTo"))}</span><input type="color" class="tsd-color-pick__input"${ssrRenderAttr("value", unref(currentWallpaper).gradient?.to || "#7c3aed")} data-v-a462ffcc></div><div class="tsd-row tsd-row--col" data-v-a462ffcc><div class="tsd-row__head" data-v-a462ffcc><span class="tsd-row__label" data-v-a462ffcc>${ssrInterpolate(_ctx.$t("misc.tab.settings.theme.gradientAngle"))}</span><span class="tsd-row__val-badge" data-v-a462ffcc>${ssrInterpolate(unref(currentWallpaper).gradient?.angle ?? 135)}\xB0</span></div><input type="range" class="tsd-range"${ssrRenderAttr("value", unref(currentWallpaper).gradient?.angle ?? 135)} min="0" max="360" step="5" data-v-a462ffcc></div><!--]-->`);
      else _push(`<!---->`);
      if (unref(currentWallpaper).kind === "preset") {
        _push(`<div class="tsd-row tsd-row--col" data-v-a462ffcc><div class="tsd-wp-gallery" data-v-a462ffcc><!--[-->`);
        ssrRenderList$1(unref(builtinWallpapers), (wp) => {
          _push(`<button type="button" class="${ssrRenderClass([{ "tsd-wp-thumb--active": unref(currentWallpaper).presetId === wp.id }, "tsd-wp-thumb"])}"${ssrRenderAttr("title", _ctx.$t(wp.nameKey))} style="${ssrRenderStyle({ backgroundImage: `url(${wp.thumb})` })}" data-v-a462ffcc><span class="tsd-wp-thumb__label" data-v-a462ffcc>${ssrInterpolate(_ctx.$t(wp.nameKey))}</span></button>`);
        });
        _push(`<!--]--></div></div>`);
      } else _push(`<!---->`);
      if (unref(currentWallpaper).kind === "url") _push(`<div class="tsd-row tsd-row--col" data-v-a462ffcc><div class="tsd-row__head" data-v-a462ffcc><span class="tsd-row__label" data-v-a462ffcc>${ssrInterpolate(_ctx.$t("misc.tab.settings.theme.imageUrl"))}</span></div><input type="text" class="tsd-text-input" placeholder="https://..."${ssrRenderAttr("value", unref(currentWallpaper).url || "")} data-v-a462ffcc></div>`);
      else _push(`<!---->`);
      if (unref(currentWallpaper).kind === "upload") {
        _push(`<div class="tsd-row tsd-row--col" data-v-a462ffcc><label class="tsd-wp-upload" data-v-a462ffcc><input type="file" accept="image/*" data-v-a462ffcc>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:upload",
          size: "18"
        }, null, _parent));
        _push(`<span data-v-a462ffcc>${ssrInterpolate(_ctx.$t("misc.tab.settings.theme.uploadHint"))}</span></label>`);
        if (unref(uploadError)) {
          _push(`<p class="tsd-upload-error" data-v-a462ffcc>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: "lucide:alert-circle",
            size: "11"
          }, null, _parent));
          _push(` ${ssrInterpolate(unref(uploadError))}</p>`);
        } else _push(`<!---->`);
        _push(`</div>`);
      } else _push(`<!---->`);
      _push(`<div class="tsd-row tsd-row--col" data-v-a462ffcc><div class="tsd-row__head" data-v-a462ffcc><span class="tsd-row__label" data-v-a462ffcc>${ssrInterpolate(_ctx.$t("misc.tab.settings.theme.maskOpacity"))}</span><span class="tsd-row__val-badge" data-v-a462ffcc>${ssrInterpolate(Math.round(unref(s).wallpaperMaskOpacity * 100))}%</span></div><input type="range" class="tsd-range"${ssrRenderAttr("value", unref(s).wallpaperMaskOpacity)} min="0" max="0.8" step="0.05" data-v-a462ffcc></div><div class="tsd-row tsd-row--col" data-v-a462ffcc><div class="tsd-row__head" data-v-a462ffcc><span class="tsd-row__label" data-v-a462ffcc>${ssrInterpolate(_ctx.$t("misc.tab.settings.theme.blur"))}</span><span class="tsd-row__val-badge" data-v-a462ffcc>${ssrInterpolate(unref(s).wallpaperBlur)}px</span></div><input type="range" class="tsd-range"${ssrRenderAttr("value", unref(s).wallpaperBlur)} min="0" max="24" step="1" data-v-a462ffcc></div><div class="tsd-row" data-v-a462ffcc><span class="tsd-row__label" data-v-a462ffcc>${ssrInterpolate(_ctx.$t("misc.tab.settings.theme.noise"))}</span><button type="button" class="${ssrRenderClass([{ "is-on": unref(s).wallpaperNoise }, "tsd-toggle"])}" data-v-a462ffcc><span class="tsd-toggle__thumb" data-v-a462ffcc></span></button></div><div class="tsd-row" data-v-a462ffcc><span class="tsd-row__label" data-v-a462ffcc>${ssrInterpolate(_ctx.$t("misc.tab.settings.theme.vignette"))}</span><button type="button" class="${ssrRenderClass([{ "is-on": unref(s).wallpaperVignette }, "tsd-toggle"])}" data-v-a462ffcc><span class="tsd-toggle__thumb" data-v-a462ffcc></span></button></div><button type="button" class="tsd-reset" data-v-a462ffcc>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:rotate-ccw",
        size: "12"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("misc.tab.settings.resetSection"))}</button></section>`);
    };
  }
});
var _sfc_setup$8 = TabSettingsTheme_vue_vue_type_script_setup_true_lang_default.setup;
TabSettingsTheme_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/settings/TabSettingsTheme.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var TabSettingsTheme_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabSettingsTheme_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-a462ffcc"]]), { __name: "TabSettingsTheme" });
var TabSettingsTime_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabSettingsTime",
  __ssrInlineRender: true,
  setup(__props) {
    const { settings} = useTabSettings();
    const s = settings;
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "tsd-section" }, _attrs))} data-v-c8500014><h3 class="tsd-section__title" data-v-c8500014>${ssrInterpolate(_ctx.$t("misc.tab.settings.time.title"))}</h3><div class="tsd-row" data-v-c8500014><span class="tsd-row__label" data-v-c8500014>${ssrInterpolate(_ctx.$t("misc.tab.settings.time.showGreeting"))}</span><button type="button" class="${ssrRenderClass([{ "is-on": unref(s).showGreeting }, "tsd-toggle"])}" data-v-c8500014><span class="tsd-toggle__thumb" data-v-c8500014></span></button></div><div class="tsd-row" data-v-c8500014><span class="tsd-row__label" data-v-c8500014>${ssrInterpolate(_ctx.$t("misc.tab.settings.time.showDate"))}</span><button type="button" class="${ssrRenderClass([{ "is-on": unref(s).showDate }, "tsd-toggle"])}" data-v-c8500014><span class="tsd-toggle__thumb" data-v-c8500014></span></button></div><div class="${ssrRenderClass([{ "tsd-row--disabled": !unref(s).showDate }, "tsd-row"])}" data-v-c8500014><span class="tsd-row__label" data-v-c8500014>${ssrInterpolate(_ctx.$t("misc.tab.settings.time.showSeconds"))}</span><button type="button" class="${ssrRenderClass([{ "is-on": unref(s).showSeconds }, "tsd-toggle"])}"${ssrIncludeBooleanAttr(!unref(s).showDate) ? " disabled" : ""} data-v-c8500014><span class="tsd-toggle__thumb" data-v-c8500014></span></button></div><button type="button" class="tsd-reset" data-v-c8500014>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:rotate-ccw",
        size: "12"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("misc.tab.settings.resetSection"))}</button></section>`);
    };
  }
});
var _sfc_setup$7 = TabSettingsTime_vue_vue_type_script_setup_true_lang_default.setup;
TabSettingsTime_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/settings/TabSettingsTime.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var TabSettingsTime_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabSettingsTime_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-c8500014"]]), { __name: "TabSettingsTime" });
var TabSettingsDrawer_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabSettingsDrawer",
  __ssrInlineRender: true,
  props: /* @__PURE__ */ mergeModels({ user: {} }, {
    "visible": {
      type: Boolean,
      default: false
    },
    "visibleModifiers": {}
  }),
  emits: /* @__PURE__ */ mergeModels(["openImport"], ["update:visible"]),
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const { t } = useI18n();
    const visible = useModel(__props, "visible");
    const dialogRef = ref(null);
    ref(null);
    useModalFocus(visible, dialogRef);
    const activeSection = ref("profile");
    const sections = computed(() => [
      {
        id: "profile",
        icon: "lucide:user"
      },
      {
        id: "layout",
        icon: "lucide:layout-grid"
      },
      {
        id: "icon",
        icon: "lucide:image"
      },
      {
        id: "time",
        icon: "lucide:clock"
      },
      {
        id: "theme",
        icon: "lucide:paintbrush"
      },
      {
        id: "search",
        icon: "lucide:search"
      },
      {
        id: "sidebar",
        icon: "lucide:panel-left"
      },
      {
        id: "data",
        icon: "lucide:database"
      },
      {
        id: "about",
        icon: "lucide:info"
      }
    ].map((sec) => ({
      ...sec,
      label: t(`misc.tab.settings.nav.${sec.id}`)
    })));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      ssrRenderTeleport(_push, (_push2) => {
        if (visible.value) _push2(`<div class="tab-settings-backdrop" data-v-7b5ee290></div>`);
        else _push2(`<!---->`);
        if (visible.value) {
          _push2(`<aside class="tab-settings-drawer" role="dialog" aria-modal="true"${ssrRenderAttr("aria-label", _ctx.$t("misc.tab.settings.dialogLabel"))} tabindex="-1" data-v-7b5ee290><header class="tsd-header" data-v-7b5ee290>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:settings",
            size: "16"
          }, null, _parent));
          _push2(`<h2 class="tsd-header__title" data-v-7b5ee290>${ssrInterpolate(_ctx.$t("misc.tab.settings.title"))}</h2><button type="button" class="tsd-header__close"${ssrRenderAttr("aria-label", _ctx.$t("misc.tab.common.close"))} data-v-7b5ee290>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            size: "16"
          }, null, _parent));
          _push2(`</button></header><div class="tsd-body" data-v-7b5ee290><nav class="tsd-nav" data-v-7b5ee290><!--[-->`);
          ssrRenderList$1(sections.value, (sec) => {
            _push2(`<button type="button" class="${ssrRenderClass([{ "tsd-nav__item--active": activeSection.value === sec.id }, "tsd-nav__item"])}"${ssrRenderAttr("aria-pressed", activeSection.value === sec.id)} data-v-7b5ee290>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: sec.icon,
              size: "14"
            }, null, _parent));
            _push2(`<span data-v-7b5ee290>${ssrInterpolate(sec.label)}</span></button>`);
          });
          _push2(`<!--]--></nav><div class="tsd-content" data-v-7b5ee290>`);
          if (activeSection.value === "profile") _push2(ssrRenderComponent(TabSettingsProfile_default, { user: __props.user }, null, _parent));
          else if (activeSection.value === "layout") _push2(ssrRenderComponent(TabSettingsLayout_default, null, null, _parent));
          else if (activeSection.value === "icon") _push2(ssrRenderComponent(TabSettingsIcon_default, null, null, _parent));
          else if (activeSection.value === "time") _push2(ssrRenderComponent(TabSettingsTime_default, null, null, _parent));
          else if (activeSection.value === "theme") _push2(ssrRenderComponent(TabSettingsTheme_default, null, null, _parent));
          else if (activeSection.value === "search") _push2(ssrRenderComponent(TabSettingsSearch_default, null, null, _parent));
          else if (activeSection.value === "sidebar") _push2(ssrRenderComponent(TabSettingsSidebar_default, null, null, _parent));
          else if (activeSection.value === "data") _push2(ssrRenderComponent(TabSettingsData_default, { onOpenImport: ($event) => emit("openImport") }, null, _parent));
          else if (activeSection.value === "about") _push2(ssrRenderComponent(TabSettingsAbout_default, null, null, _parent));
          else _push2(`<!---->`);
          _push2(`</div></div></aside>`);
        } else _push2(`<!---->`);
      }, "body", false, _parent);
    };
  }
});
var _sfc_setup$6 = TabSettingsDrawer_vue_vue_type_script_setup_true_lang_default.setup;
TabSettingsDrawer_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/TabSettingsDrawer.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var TabSettingsDrawer_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabSettingsDrawer_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-7b5ee290"]]), { __name: "TabSettingsDrawer" });
var TabImportModeOptions_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabImportModeOptions",
  __ssrInlineRender: true,
  props: {
    "modelValue": { required: true },
    "modelModifiers": {}
  },
  emits: ["update:modelValue"],
  setup(__props) {
    const mode = useModel(__props, "modelValue");
    const modeOptions = [
      "merge",
      "append",
      "replace"
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "tid-mode" }, _attrs))} data-v-1bd39712><span class="tid-mode__label" data-v-1bd39712>${ssrInterpolate(_ctx.$t("misc.tab.import.mode"))}</span><div class="tid-mode__options" data-v-1bd39712><!--[-->`);
      ssrRenderList$1(modeOptions, (opt) => {
        _push(`<label class="tid-mode__opt" data-v-1bd39712><input${ssrIncludeBooleanAttr(ssrLooseEqual(mode.value, opt)) ? " checked" : ""} type="radio"${ssrRenderAttr("value", opt)} data-v-1bd39712><div data-v-1bd39712><div class="tid-mode__opt-title" data-v-1bd39712>${ssrInterpolate(_ctx.$t(`misc.tab.import.modes.${opt}.label`))}</div><div class="tid-mode__opt-desc" data-v-1bd39712>${ssrInterpolate(_ctx.$t(`misc.tab.import.modes.${opt}.desc`))}</div></div></label>`);
      });
      _push(`<!--]--></div></div>`);
    };
  }
});
var _sfc_setup$5 = TabImportModeOptions_vue_vue_type_script_setup_true_lang_default.setup;
TabImportModeOptions_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/TabImportModeOptions.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var TabImportModeOptions_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabImportModeOptions_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1bd39712"]]), { __name: "TabImportModeOptions" });
var TabImportDialog_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabImportDialog",
  __ssrInlineRender: true,
  props: {
    "visible": {
      type: Boolean,
      default: false
    },
    "visibleModifiers": {}
  },
  emits: ["update:visible"],
  setup(__props) {
    const visible = useModel(__props, "visible");
    const dialogRef = ref(null);
    ref(null);
    useModalFocus(visible, dialogRef);
    useTabBookmarks();
    const { success, error: toastError } = useToast();
    const payload = ref(null);
    const mode = ref("merge");
    const error = ref("");
    const importing = ref(false);
    const { t } = useI18n();
    watch(visible, (v) => {
      if (!v) {
        payload.value = null;
        error.value = "";
        mode.value = "merge";
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      ssrRenderTeleport(_push, (_push2) => {
        if (visible.value) _push2(`<div class="tid-backdrop" data-v-fb3c7aa6></div>`);
        else _push2(`<!---->`);
        if (visible.value) {
          _push2(`<div class="tid-dialog" role="dialog" aria-modal="true"${ssrRenderAttr("aria-label", _ctx.$t("misc.tab.import.title"))} tabindex="-1" data-v-fb3c7aa6><header class="tid-header" data-v-fb3c7aa6>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:download",
            size: "16"
          }, null, _parent));
          _push2(`<h2 data-v-fb3c7aa6>${ssrInterpolate(_ctx.$t("misc.tab.import.title"))}</h2><button type="button" class="tid-close"${ssrRenderAttr("aria-label", _ctx.$t("misc.tab.common.close"))} data-v-fb3c7aa6>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            size: "16"
          }, null, _parent));
          _push2(`</button></header><div class="tid-body" data-v-fb3c7aa6><label class="tid-dropzone" data-v-fb3c7aa6><input type="file" accept=".json,.html,.htm" data-v-fb3c7aa6>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:upload-cloud",
            size: "28"
          }, null, _parent));
          _push2(`<span class="tid-dropzone__hint" data-v-fb3c7aa6><strong data-v-fb3c7aa6>${ssrInterpolate(_ctx.$t("misc.tab.import.chooseFile"))}</strong><small data-v-fb3c7aa6>${ssrInterpolate(_ctx.$t("misc.tab.import.fileHint"))}</small></span></label>`);
          if (unref(error)) {
            _push2(`<p class="tid-error" data-v-fb3c7aa6>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:alert-circle",
              size: "12"
            }, null, _parent));
            _push2(` ${ssrInterpolate(unref(error))}</p>`);
          } else _push2(`<!---->`);
          if (unref(payload)) _push2(`<div class="tid-preview" data-v-fb3c7aa6><div class="tid-preview__stat" data-v-fb3c7aa6><span class="tid-preview__num" data-v-fb3c7aa6>${ssrInterpolate(unref(payload).categories.length)}</span><span class="tid-preview__label" data-v-fb3c7aa6>${ssrInterpolate(_ctx.$t("misc.tab.import.categoryUnit", unref(payload).categories.length))}</span></div><div class="tid-preview__stat" data-v-fb3c7aa6><span class="tid-preview__num" data-v-fb3c7aa6>${ssrInterpolate(unref(payload).bookmarks.length)}</span><span class="tid-preview__label" data-v-fb3c7aa6>${ssrInterpolate(_ctx.$t("misc.tab.import.bookmarkUnit", unref(payload).bookmarks.length))}</span></div></div>`);
          else _push2(`<!---->`);
          if (unref(payload)) _push2(ssrRenderComponent(TabImportModeOptions_default, {
            modelValue: unref(mode),
            "onUpdate:modelValue": ($event) => isRef(mode) ? mode.value = $event : null
          }, null, _parent));
          else _push2(`<!---->`);
          _push2(`</div><footer class="tid-footer" data-v-fb3c7aa6><button type="button" class="tid-btn" data-v-fb3c7aa6>${ssrInterpolate(_ctx.$t("misc.tab.common.cancel"))}</button><button type="button" class="tid-btn tid-btn--primary"${ssrIncludeBooleanAttr(!unref(payload) || unref(importing)) ? " disabled" : ""} data-v-fb3c7aa6>`);
          if (unref(importing)) _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:loader-2",
            size: "12",
            class: "tid-spin"
          }, null, _parent));
          else _push2(`<!---->`);
          _push2(` ${ssrInterpolate(_ctx.$t("misc.tab.import.confirm"))}</button></footer></div>`);
        } else _push2(`<!---->`);
      }, "body", false, _parent);
    };
  }
});
var _sfc_setup$4 = TabImportDialog_vue_vue_type_script_setup_true_lang_default.setup;
TabImportDialog_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/TabImportDialog.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var TabImportDialog_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabImportDialog_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-fb3c7aa6"]]), { __name: "TabImportDialog" });
var TabCommandPaletteItem_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabCommandPaletteItem",
  __ssrInlineRender: true,
  props: {
    item: {},
    query: {},
    focused: { type: Boolean }
  },
  emits: ["hover", "run"],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<button${ssrRenderAttrs(mergeProps({
        type: "button",
        class: ["tab-palette__item", { "tab-palette__item--focus": __props.focused }],
        "aria-current": __props.focused ? "true" : void 0,
        "data-id": __props.item.id
      }, _attrs))} data-v-7c96765e><span class="tab-palette__item-icon" data-v-7c96765e>`);
      if (__props.item.icon.startsWith("lucide:")) _push(ssrRenderComponent(_component_Icon, {
        name: __props.item.icon,
        size: "14"
      }, null, _parent));
      else _push(`<span data-v-7c96765e>${ssrInterpolate(__props.item.icon)}</span>`);
      _push(`</span><div class="tab-palette__item-text" data-v-7c96765e><div class="tab-palette__item-title" data-v-7c96765e>`);
      _push(ssrRenderComponent(SearchHighlight_default, {
        text: __props.item.title,
        keyword: __props.query
      }, null, _parent));
      _push(`</div>`);
      if (__props.item.subtitle) {
        _push(`<div class="tab-palette__item-sub" data-v-7c96765e>`);
        _push(ssrRenderComponent(SearchHighlight_default, {
          text: __props.item.subtitle,
          keyword: __props.query
        }, null, _parent));
        _push(`</div>`);
      } else _push(`<!---->`);
      _push(`</div>`);
      if (__props.item.shortcut) _push(`<kbd class="tab-palette__kbd" data-v-7c96765e>${ssrInterpolate(__props.item.shortcut)}</kbd>`);
      else _push(`<!---->`);
      _push(`</button>`);
    };
  }
});
var _sfc_setup$3 = TabCommandPaletteItem_vue_vue_type_script_setup_true_lang_default.setup;
TabCommandPaletteItem_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/TabCommandPaletteItem.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var TabCommandPaletteItem_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabCommandPaletteItem_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-7c96765e"]]), { __name: "TabCommandPaletteItem" });
var PALETTE_LIMIT = 30;
function buildPaletteItems(bookmarks, categories, actions, t) {
  const bmItems = bookmarks.map((b) => ({
    id: `bm-${b.id}`,
    title: b.name,
    subtitle: b.url,
    icon: b.icon?.startsWith("lucide:") ? b.icon : "lucide:bookmark",
    source: "bookmark",
    payload: b
  }));
  const catItems = categories.map((c) => ({
    id: `cat-${c.id}`,
    title: c.name,
    subtitle: t("misc.tab.common.category"),
    icon: c.icon || "lucide:folder",
    source: "category",
    payload: c
  }));
  return [
    ...actions.map((a) => ({
      id: `act-${a.id}`,
      title: a.title,
      subtitle: a.subtitle,
      icon: a.icon,
      shortcut: a.shortcut,
      source: "action",
      payload: a
    })),
    ...bmItems,
    ...catItems
  ];
}
function createPaletteFuse(items) {
  return new Fuse(items, {
    keys: ["title", "subtitle"],
    threshold: 0.4,
    ignoreLocation: true
  });
}
function filterPaletteItems(items, fuse, query) {
  const q = query.trim();
  if (!q) return items.slice(0, PALETTE_LIMIT);
  return fuse.search(q).slice(0, PALETTE_LIMIT).map((r) => r.item);
}
function groupPaletteSections(items, t) {
  const actions = [];
  const bmList = [];
  const catList = [];
  for (const it of items) if (it.source === "action") actions.push(it);
  else if (it.source === "bookmark") bmList.push(it);
  else catList.push(it);
  const sections = [];
  if (actions.length > 0) sections.push({
    id: "actions",
    label: t("misc.tab.palette.sectionActions"),
    items: actions
  });
  if (bmList.length > 0) sections.push({
    id: "bookmarks",
    label: t("misc.tab.common.bookmark"),
    items: bmList
  });
  if (catList.length > 0) sections.push({
    id: "categories",
    label: t("misc.tab.common.category"),
    items: catList
  });
  return sections;
}
function paletteSelectionStatus(items, focusedId, t) {
  const index = items.findIndex((item2) => item2.id === focusedId);
  const item = items[index];
  return item ? t("misc.tab.palette.selectionStatus", {
    index: index + 1,
    total: items.length,
    title: item.title
  }) : t("misc.tab.palette.empty");
}
var TabCommandPalette_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabCommandPalette",
  __ssrInlineRender: true,
  props: { actions: {} },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const { paletteOpen, close } = useTabCommandPalette();
    const open = paletteOpen;
    const { bookmarks, categories, selectCategory } = useTabBookmarks();
    const query = ref("");
    const focusedId = ref(null);
    const inputRef = ref(null);
    const dialogRef = ref(null);
    useModalFocus(open, dialogRef);
    ref(null);
    const allItems = computed(() => buildPaletteItems(bookmarks.value, categories.value, props.actions, t));
    const fuse = computed(() => createPaletteFuse(allItems.value));
    const filteredItems = computed(() => filterPaletteItems(allItems.value, fuse.value, query.value));
    const sectionList = computed(() => groupPaletteSections(filteredItems.value, t));
    const flattenedItems = computed(() => sectionList.value.flatMap((s) => s.items));
    const selectionStatus = computed(() => paletteSelectionStatus(flattenedItems.value, focusedId.value, t));
    watch(open, (v) => {
      if (!v) return;
      query.value = "";
      focusedId.value = flattenedItems.value[0]?.id ?? null;
    }, { immediate: true });
    watch(inputRef, (input) => {
      if (open.value && input?.isConnected) input.focus({ preventScroll: true });
    }, { flush: "post" });
    watch(flattenedItems, (list) => {
      focusedId.value = list[0]?.id ?? null;
    }, { immediate: true });
    async function runItem(item) {
      if (item.source === "action") await item.payload.run();
      else if (item.source === "bookmark") {
        const b = item.payload;
        (void 0).open(b.url, "_blank", "noopener");
      } else if (item.source === "category") {
        const c = item.payload;
        selectCategory(c.id);
      }
      close();
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      ssrRenderTeleport(_push, (_push2) => {
        if (unref(open)) {
          _push2(`<div class="tab-palette" data-v-8ff51ff7><div class="tab-palette__panel" role="dialog" aria-modal="true"${ssrRenderAttr("aria-label", _ctx.$t("misc.tab.palette.dialogLabel"))} tabindex="-1" data-v-8ff51ff7><div class="tab-palette__search" data-v-8ff51ff7>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:search",
            size: "16",
            class: "tab-palette__icon"
          }, null, _parent));
          _push2(`<input${ssrRenderAttr("value", unref(query))} type="text"${ssrRenderAttr("aria-label", _ctx.$t("misc.tab.palette.inputLabel"))} class="tab-palette__input"${ssrRenderAttr("placeholder", _ctx.$t("misc.tab.palette.placeholder"))} autocomplete="off" spellcheck="false" data-v-8ff51ff7><button type="button" class="tab-palette__close"${ssrRenderAttr("aria-label", _ctx.$t("misc.tab.palette.close"))} data-v-8ff51ff7>`);
          _push2(ssrRenderComponent(_component_Icon, {
            name: "lucide:x",
            size: "18"
          }, null, _parent));
          _push2(`</button></div>`);
          if (unref(sectionList).length === 0) {
            _push2(`<div class="tab-palette__empty" data-v-8ff51ff7>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:search-x",
              size: "20"
            }, null, _parent));
            _push2(`<span data-v-8ff51ff7>${ssrInterpolate(_ctx.$t("misc.tab.palette.empty"))}</span></div>`);
          } else {
            _push2(`<div class="tab-palette__list" data-v-8ff51ff7><!--[-->`);
            ssrRenderList$1(unref(sectionList), (section) => {
              _push2(`<!--[--><div class="tab-palette__section" data-v-8ff51ff7>${ssrInterpolate(section.label)}</div><!--[-->`);
              ssrRenderList$1(section.items, (item) => {
                _push2(ssrRenderComponent(TabCommandPaletteItem_default, {
                  key: `${section.id}-${item.id}`,
                  item,
                  query: unref(query),
                  focused: unref(focusedId) === item.id,
                  onHover: ($event) => focusedId.value = item.id,
                  onRun: ($event) => runItem(item)
                }, null, _parent));
              });
              _push2(`<!--]--><!--]-->`);
            });
            _push2(`<!--]--></div>`);
          }
          _push2(`<p class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-v-8ff51ff7>${ssrInterpolate(unref(selectionStatus))}</p><div class="tab-palette__footer" data-v-8ff51ff7><span data-v-8ff51ff7><kbd data-v-8ff51ff7>\u2191</kbd><kbd data-v-8ff51ff7>\u2193</kbd> ${ssrInterpolate(_ctx.$t("misc.tab.palette.navigate"))}</span><span data-v-8ff51ff7><kbd data-v-8ff51ff7>Enter</kbd> ${ssrInterpolate(_ctx.$t("misc.tab.palette.run"))}</span><span data-v-8ff51ff7><kbd data-v-8ff51ff7>Esc</kbd> ${ssrInterpolate(_ctx.$t("misc.tab.palette.dismiss"))}</span></div></div></div>`);
        } else _push2(`<!---->`);
      }, "body", false, _parent);
    };
  }
});
var _sfc_setup$2 = TabCommandPalette_vue_vue_type_script_setup_true_lang_default.setup;
TabCommandPalette_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/TabCommandPalette.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var TabCommandPalette_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabCommandPalette_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-8ff51ff7"]]), { __name: "TabCommandPalette" });
var TabGuestNotice_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TabGuestNotice",
  __ssrInlineRender: true,
  props: { isReadOnly: {
    type: Boolean,
    default: false
  } },
  emits: ["login"],
  setup(__props) {
    ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(ClientOnly, _attrs, {}, _parent));
    };
  }
});
var _sfc_setup$1 = TabGuestNotice_vue_vue_type_script_setup_true_lang_default.setup;
TabGuestNotice_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/tab/TabGuestNotice.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var TabGuestNotice_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TabGuestNotice_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-573dfa4d"]]), { __name: "TabGuestNotice" });
function createDialogs(options) {
  const addBookmarkVisible = ref(false);
  const addCategoryVisible = ref(false);
  const settingsOpen = ref(false);
  const importOpen = ref(false);
  const openIfLoggedIn = (visible) => {
    if (!options.isLoggedIn.value) {
      options.openLoginDrawer("login");
      return;
    }
    visible.value = true;
  };
  return {
    addBookmarkVisible,
    addCategoryVisible,
    settingsOpen,
    importOpen,
    onAddBookmarkClick: () => openIfLoggedIn(addBookmarkVisible),
    onAddCategoryClick: () => openIfLoggedIn(addCategoryVisible)
  };
}
function createBookmarkSubmit(options, addBookmarkVisible, t, showError) {
  const saveFailed = (cause) => showError(cause instanceof Error ? cause.message : t("misc.tab.page.saveFailed"));
  async function onSubmitBookmark(draft) {
    try {
      if (await options.addBookmark(draft)) addBookmarkVisible.value = false;
    } catch (cause) {
      saveFailed(cause);
    }
  }
  async function onUpdateBookmarkFromDialog(payload) {
    try {
      if (await options.updateBookmark(payload.id, payload.patch)) addBookmarkVisible.value = false;
    } catch (cause) {
      saveFailed(cause);
    }
  }
  return {
    onSubmitBookmark,
    onUpdateBookmarkFromDialog
  };
}
function createListHandlers(options, t) {
  return {
    onRemoveBookmark: async (id) => {
      await options.removeBookmark(id);
    },
    onSubmitCategory: async (draft) => {
      await options.addCategory(draft);
    },
    onRemoveCategory: async (id) => {
      if (!(void 0).confirm(t("misc.tab.page.removeCategoryConfirm"))) return;
      await options.removeCategory(id);
    },
    onReorder: async (updates) => {
      await options.reorderBookmarks(updates);
    },
    onReorderCategories: async (updates) => {
      await options.reorderCategories(updates);
    },
    onBookmarkDropped: async (payload) => {
      const current = options.bookmarks.value.find((b) => b.id === payload.bookmarkId);
      if (!current || current.categoryId === payload.targetCategoryId) return;
      await options.updateBookmark(payload.bookmarkId, { categoryId: payload.targetCategoryId });
    }
  };
}
function useTabBookmarkOperations(options) {
  const { t } = useI18n();
  const { error: showError, info } = useToast();
  const dialogs = createDialogs(options);
  const submit = createBookmarkSubmit(options, dialogs.addBookmarkVisible, t, showError);
  const list = createListHandlers(options, t);
  return {
    addBookmarkVisible: dialogs.addBookmarkVisible,
    addCategoryVisible: dialogs.addCategoryVisible,
    settingsOpen: dialogs.settingsOpen,
    importOpen: dialogs.importOpen,
    onAddBookmarkClick: dialogs.onAddBookmarkClick,
    onAddCategoryClick: dialogs.onAddCategoryClick,
    onSubmitBookmark: submit.onSubmitBookmark,
    onUpdateBookmarkFromDialog: submit.onUpdateBookmarkFromDialog,
    onRemoveBookmark: list.onRemoveBookmark,
    onSubmitCategory: list.onSubmitCategory,
    onRemoveCategory: list.onRemoveCategory,
    onReorder: list.onReorder,
    onReorderCategories: list.onReorderCategories,
    onReadOnlyBlocked: () => {
      info(t("misc.tab.page.readOnlyBlocked"));
    },
    onDonate: () => {
    },
    onBookmarkDropped: list.onBookmarkDropped
  };
}
function getTabViewModeLabel(mode, t) {
  return t(`misc.tab.viewMode.${mode}`);
}
function getTabViewModeIcon(mode) {
  switch (mode) {
    case "grid":
      return "lucide:layout-grid";
    case "compact":
      return "lucide:grid-2x2";
    case "list":
      return "lucide:list";
    case "cards":
      return "lucide:square-stack";
  }
}
function switchViewAction({ t, settings, update }, mode) {
  return {
    id: `view-${mode}`,
    title: t("misc.tab.palette.switchView", { view: getTabViewModeLabel(mode, t) }),
    subtitle: settings.value.viewMode === mode ? t("misc.tab.palette.currentView") : "",
    icon: getTabViewModeIcon(mode),
    section: "actions",
    run: () => update("viewMode", mode)
  };
}
function buildPaletteActions(context) {
  const { t, settings, update, options } = context;
  return [
    {
      id: "add-bookmark",
      title: t("misc.tab.palette.addBookmark"),
      subtitle: t("misc.tab.palette.addBookmarkSubtitle"),
      icon: "lucide:plus",
      shortcut: "N",
      section: "actions",
      run: () => options.onAddBookmark()
    },
    {
      id: "add-category",
      title: t("misc.tab.palette.addCategory"),
      icon: "lucide:folder-plus",
      section: "actions",
      run: () => options.onAddCategory()
    },
    switchViewAction(context, "grid"),
    switchViewAction(context, "compact"),
    switchViewAction(context, "list"),
    switchViewAction(context, "cards"),
    {
      id: "open-settings",
      title: t("misc.tab.palette.openSettings"),
      icon: "lucide:settings",
      section: "actions",
      run: () => options.onOpenSettings()
    },
    {
      id: "toggle-drag",
      title: settings.value.dragEnabled ? t("misc.tab.palette.disableDrag") : t("misc.tab.palette.enableDrag"),
      icon: "lucide:move",
      section: "actions",
      run: () => update("dragEnabled", !settings.value.dragEnabled)
    },
    {
      id: "import",
      title: t("misc.tab.palette.import"),
      subtitle: t("misc.tab.palette.importSubtitle"),
      icon: "lucide:upload",
      section: "actions",
      run: () => options.onOpenImport()
    }
  ];
}
function useTabPaletteActions(options) {
  const { t } = useI18n();
  const { settings: tabSettings, update: updateSetting } = useTabSettings();
  return { paletteActions: computed(() => buildPaletteActions({
    t,
    settings: tabSettings,
    update: updateSetting,
    options
  })) };
}
function useTabContextMenu(options) {
  const { t } = useI18n();
  const { success } = useToast();
  const tabPalette = useTabCommandPalette();
  const tabRepo = useTabRepository();
  const { update: updateSetting } = useTabSettings();
  const ctxVisible = ref(false);
  const ctxX = ref(0);
  const ctxY = ref(0);
  const ctxItems = ref([]);
  const ctxFocusKey = ref();
  const editingBookmark = ref(null);
  const copyToClipboard = async (text, msg = t("misc.tab.menu.urlCopied")) => {
    try {
      await (void 0).clipboard.writeText(text);
      success(msg);
    } catch {
    }
  };
  async function updateCategoryMeta(id, patch) {
    const updated = await tabRepo.updateCategory(id, patch);
    const idx = options.categories.value.findIndex((c) => c.id === id);
    if (idx !== -1) {
      const next = [...options.categories.value];
      next[idx] = updated;
      options.categories.value = next;
    }
  }
  function onBookmarkContextMenu(payload) {
    const bm = payload.bookmark;
    ctxFocusKey.value = `bookmark:${bm.id}`;
    ctxX.value = payload.x;
    ctxY.value = payload.y;
    if (options.isReadOnly.value) {
      ctxItems.value = [
        {
          label: t("misc.tab.menu.openNewTab"),
          icon: "lucide:external-link",
          run: () => (void 0).open(bm.url, "_blank", "noopener")
        },
        {
          label: t("misc.tab.menu.copyUrl"),
          icon: "lucide:clipboard",
          run: () => copyToClipboard(bm.url)
        },
        { type: "divider" },
        {
          label: t("misc.tab.menu.loginToEdit"),
          icon: "lucide:log-in",
          run: () => options.onOpenLogin("login")
        }
      ];
      ctxVisible.value = true;
      return;
    }
    ctxItems.value = [
      {
        label: t("misc.tab.menu.openNewTab"),
        icon: "lucide:external-link",
        run: () => (void 0).open(bm.url, "_blank", "noopener")
      },
      {
        label: t("misc.tab.menu.edit"),
        icon: "lucide:edit-3",
        run: () => {
          editingBookmark.value = bm;
          options.onEditBookmark(bm);
        }
      },
      {
        label: t("misc.tab.menu.copyUrl"),
        icon: "lucide:clipboard",
        run: () => copyToClipboard(bm.url)
      },
      {
        label: bm.pinned ? t("misc.tab.menu.unpin") : t("misc.tab.menu.pin"),
        icon: bm.pinned ? "lucide:pin-off" : "lucide:pin",
        run: () => options.onUpdateBookmark(bm.id, { pinned: !bm.pinned })
      },
      {
        label: t("misc.tab.menu.refreshFavicon"),
        icon: "lucide:refresh-cw",
        run: () => options.onRefreshFavicon(bm.id)
      },
      {
        label: t("misc.tab.menu.moveTo"),
        icon: "lucide:folder-symlink",
        submenu: options.categories.value.filter((c) => c.id !== bm.categoryId).map((c) => ({
          label: c.name,
          icon: c.icon,
          run: () => options.onUpdateBookmark(bm.id, { categoryId: c.id })
        }))
      },
      { type: "divider" },
      {
        label: t("misc.tab.menu.remove"),
        icon: "lucide:trash-2",
        danger: true,
        run: () => options.onRemoveBookmark(bm.id)
      }
    ];
    ctxVisible.value = true;
  }
  function onCategoryContextMenu(payload) {
    const cat = options.categories.value.find((c) => c.id === payload.categoryId);
    if (!cat) return;
    ctxFocusKey.value = `category:${cat.id}`;
    ctxX.value = payload.x;
    ctxY.value = payload.y;
    if (options.isReadOnly.value) {
      ctxItems.value = [
        {
          label: t("misc.tab.menu.viewCategory"),
          icon: "lucide:eye",
          run: () => options.onSelectCategory(cat.id)
        },
        { type: "divider" },
        {
          label: t("misc.tab.menu.loginToEditCategory"),
          icon: "lucide:log-in",
          run: () => options.onOpenLogin("login")
        }
      ];
      ctxVisible.value = true;
      return;
    }
    ctxItems.value = [
      {
        label: t("misc.tab.menu.openCategory"),
        icon: "lucide:eye",
        run: () => options.onSelectCategory(cat.id)
      },
      {
        label: t("misc.tab.menu.rename"),
        icon: "lucide:edit-3",
        run: async () => {
          const next = (void 0).prompt(t("misc.tab.menu.renamePrompt"), cat.name)?.trim();
          if (next && next !== cat.name) await updateCategoryMeta(cat.id, { name: next });
        }
      },
      {
        label: t("misc.tab.menu.changeIcon"),
        icon: "lucide:shapes",
        run: async () => {
          const next = (void 0).prompt(t("misc.tab.menu.iconPrompt"), cat.icon || "")?.trim();
          if (next) await updateCategoryMeta(cat.id, { icon: next });
        }
      },
      { type: "divider" },
      {
        label: t("misc.tab.menu.removeCategory"),
        icon: "lucide:trash-2",
        danger: true,
        run: () => options.onRemoveCategory(cat.id)
      }
    ];
    ctxVisible.value = true;
  }
  function onBlankContextMenu(e) {
    ctxFocusKey.value = void 0;
    ctxX.value = e.clientX;
    ctxY.value = e.clientY;
    const common = [
      {
        label: t("misc.tab.menu.openPalette"),
        icon: "lucide:command",
        shortcut: "Ctrl+K",
        run: () => tabPalette.open()
      },
      {
        label: t("misc.tab.menu.openSettings"),
        icon: "lucide:settings",
        run: () => {
          options.onOpenSettings();
        }
      },
      {
        label: t("misc.tab.menu.switchView"),
        icon: "lucide:layout-grid",
        submenu: [
          "grid",
          "compact",
          "list",
          "cards"
        ].map((m) => ({
          label: getTabViewModeLabel(m, t),
          icon: getTabViewModeIcon(m),
          run: () => updateSetting("viewMode", m)
        }))
      }
    ];
    if (options.isReadOnly.value) ctxItems.value = [
      ...common,
      { type: "divider" },
      {
        label: t("misc.tab.menu.loginToAdd"),
        icon: "lucide:log-in",
        run: () => options.onOpenLogin("login")
      }
    ];
    else ctxItems.value = [
      {
        label: t("misc.tab.menu.addBookmark"),
        icon: "lucide:plus",
        run: () => options.onAddBookmark()
      },
      {
        label: t("misc.tab.menu.addCategory"),
        icon: "lucide:folder-plus",
        run: () => {
          options.onAddCategory();
        }
      },
      { type: "divider" },
      ...common
    ];
    ctxVisible.value = true;
  }
  return {
    ctxVisible,
    ctxX,
    ctxY,
    ctxItems,
    ctxFocusKey,
    editingBookmark,
    onBookmarkContextMenu,
    onCategoryContextMenu,
    onBlankContextMenu
  };
}
var tabs_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "tabs",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    usePageSeo({
      title: () => t("misc.tab.page.seoTitle"),
      description: () => t("misc.tab.page.seoDescription")
    });
    const { currentUser, isLoggedIn } = useCurrentUser();
    const { open: openLoginDrawer } = useLoginDrawer();
    const { error: storageError, loaded: bookmarksLoaded, loading: bookmarkLoading, categories, bookmarks, visibleBookmarks, categoryCounts, activeCategoryId, isReadOnly, load, selectCategory, addBookmark: addBookmark2, updateBookmark: updateBookmark2, removeBookmark: removeBookmark2, addCategory: addCategory2, removeCategory: removeCategory2, reorderBookmarks: reorderBookmarks2, reorderCategories: reorderCategories2, refreshFavicon: refreshFavicon2 } = useTabBookmarks();
    const bookmarkRetrying = ref(false);
    const bookmarkLoadFailed = computed(() => bookmarkRetrying.value || !bookmarksLoaded.value && !!storageError.value);
    async function retryBookmarks() {
      if (bookmarkLoading.value) return;
      bookmarkRetrying.value = true;
      try {
        await load(true);
      } finally {
        bookmarkRetrying.value = false;
      }
    }
    const { settings: tabSettings } = useTabSettings();
    const sidebarCollapsed = ref(tabSettings.value.defaultCollapsed);
    const displayUser = computed(() => currentUser.value ?? mockOwnerUser);
    watch(() => tabSettings.value.defaultCollapsed, (v) => {
      sidebarCollapsed.value = v;
    });
    watch(isLoggedIn, () => {
      load(true);
    });
    const { addBookmarkVisible, addCategoryVisible, settingsOpen, importOpen, onAddBookmarkClick, onAddCategoryClick, onSubmitBookmark, onUpdateBookmarkFromDialog, onRemoveBookmark, onSubmitCategory, onRemoveCategory, onReorder, onReadOnlyBlocked} = useTabBookmarkOperations({
      isLoggedIn,
      openLoginDrawer,
      bookmarks,
      addBookmark: addBookmark2,
      updateBookmark: updateBookmark2,
      removeBookmark: removeBookmark2,
      addCategory: addCategory2,
      removeCategory: removeCategory2,
      reorderBookmarks: reorderBookmarks2,
      reorderCategories: reorderCategories2
    });
    const { paletteActions } = useTabPaletteActions({
      onAddBookmark: onAddBookmarkClick,
      onAddCategory: onAddCategoryClick,
      onOpenSettings: () => {
        settingsOpen.value = true;
      },
      onOpenImport: () => {
        importOpen.value = true;
      }
    });
    const { ctxVisible, ctxX, ctxY, ctxItems, ctxFocusKey, editingBookmark, onBookmarkContextMenu} = useTabContextMenu({
      categories,
      isReadOnly,
      onAddBookmark: onAddBookmarkClick,
      onAddCategory: onAddCategoryClick,
      onEditBookmark: (bm) => {
        editingBookmark.value = bm;
        addBookmarkVisible.value = true;
      },
      onOpenSettings: () => {
        settingsOpen.value = true;
      },
      onOpenLogin: (view) => openLoginDrawer(view ?? "login"),
      onRemoveCategory,
      onRemoveBookmark,
      onUpdateBookmark: (id, patch) => updateBookmark2(id, patch),
      onRefreshFavicon: (id) => refreshFavicon2(id),
      onSelectCategory: (id) => selectCategory(id)
    });
    watch(addBookmarkVisible, (v) => {
      if (!v) editingBookmark.value = null;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_TabWallpaperLayer = TabWallpaperLayer_default;
      const _component_ClientOnly = ClientOnly;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_TabGreetingHeader = TabGreetingHeader_default;
      const _component_TabSearchBar = TabSearchBar_default;
      const _component_TabCompactTools = TabCompactTools_default;
      const _component_TabBookmarkGrid = TabBookmarkGrid_default;
      const _component_TabAddBookmarkDialog = TabAddBookmarkDialog_default;
      const _component_TabContextMenu = TabContextMenu_default;
      const _component_TabAddCategoryDialog = TabAddCategoryDialog_default;
      const _component_TabSettingsDrawer = TabSettingsDrawer_default;
      const _component_TabImportDialog = TabImportDialog_default;
      const _component_TabCommandPalette = TabCommandPalette_default;
      const _component_TabGuestNotice = TabGuestNotice_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "tabs-page" }, _attrs))} data-v-6fd9dfcb>`);
      _push(ssrRenderComponent(_component_TabWallpaperLayer, null, null, _parent));
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`<div class="tabs-page__center" data-v-6fd9dfcb>`);
      if (unref(bookmarkLoadFailed)) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        compact: "",
        pending: unref(bookmarkLoading),
        title: _ctx.$t("misc.tab.page.loadFailed"),
        description: unref(storageError) || _ctx.$t("misc.tab.page.loadFailedDescription"),
        onRetry: retryBookmarks
      }, null, _parent));
      else if (unref(storageError)) _push(`<p role="alert" data-v-6fd9dfcb>${ssrInterpolate(unref(storageError))}</p>`);
      else _push(`<!---->`);
      _push(ssrRenderComponent(_component_TabGreetingHeader, {
        settings: unref(tabSettings),
        "current-user": unref(currentUser),
        "is-logged-in": unref(isLoggedIn)
      }, null, _parent));
      _push(ssrRenderComponent(_component_TabSearchBar, null, null, _parent));
      _push(ssrRenderComponent(_component_TabCompactTools, {
        categories: unref(categories),
        "active-category-id": unref(activeCategoryId),
        "category-counts": unref(categoryCounts),
        "is-read-only": unref(isReadOnly),
        "settings-open": unref(settingsOpen),
        onSelectCategory: unref(selectCategory),
        onOpenSettings: ($event) => settingsOpen.value = true,
        onAddCategory: unref(onAddCategoryClick)
      }, null, _parent));
      _push(`<p class="tabs-page__storage-note" data-v-6fd9dfcb>${ssrInterpolate(_ctx.$t("misc.tab.page.storageNote"))}</p><div class="tabs-page__panel" data-v-6fd9dfcb>`);
      _push(ssrRenderComponent(_component_TabBookmarkGrid, {
        bookmarks: unref(visibleBookmarks),
        "read-only": unref(isReadOnly),
        onAdd: unref(onAddBookmarkClick),
        onRemove: unref(onRemoveBookmark),
        onReorder: unref(onReorder),
        onContextMenu: unref(onBookmarkContextMenu),
        onReadOnlyBlocked: unref(onReadOnlyBlocked)
      }, null, _parent));
      _push(`</div></div>`);
      _push(ssrRenderComponent(_component_TabAddBookmarkDialog, {
        visible: unref(addBookmarkVisible),
        "onUpdate:visible": ($event) => isRef(addBookmarkVisible) ? addBookmarkVisible.value = $event : null,
        categories: unref(categories),
        "default-category-id": unref(activeCategoryId),
        initial: unref(editingBookmark),
        onSubmit: unref(onSubmitBookmark),
        onUpdate: unref(onUpdateBookmarkFromDialog)
      }, null, _parent));
      _push(ssrRenderComponent(_component_TabContextMenu, {
        visible: unref(ctxVisible),
        x: unref(ctxX),
        y: unref(ctxY),
        items: unref(ctxItems),
        "focus-key": unref(ctxFocusKey),
        onClose: ($event) => ctxVisible.value = false
      }, null, _parent));
      _push(ssrRenderComponent(_component_TabAddCategoryDialog, {
        visible: unref(addCategoryVisible),
        "onUpdate:visible": ($event) => isRef(addCategoryVisible) ? addCategoryVisible.value = $event : null,
        onSubmit: unref(onSubmitCategory)
      }, null, _parent));
      _push(ssrRenderComponent(_component_TabSettingsDrawer, {
        visible: unref(settingsOpen),
        "onUpdate:visible": ($event) => isRef(settingsOpen) ? settingsOpen.value = $event : null,
        user: unref(displayUser),
        onOpenImport: ($event) => importOpen.value = true
      }, null, _parent));
      _push(ssrRenderComponent(_component_TabImportDialog, {
        visible: unref(importOpen),
        "onUpdate:visible": ($event) => isRef(importOpen) ? importOpen.value = $event : null
      }, null, _parent));
      _push(ssrRenderComponent(_component_TabCommandPalette, { actions: unref(paletteActions) }, null, _parent));
      _push(ssrRenderComponent(_component_TabGuestNotice, {
        "is-read-only": unref(isReadOnly),
        onLogin: ($event) => unref(openLoginDrawer)("login", true)
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
var _sfc_setup = tabs_vue_vue_type_script_setup_true_lang_default.setup;
tabs_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/tabs.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var tabs_default = /* @__PURE__ */ _plugin_vue_export_helper_default(tabs_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-6fd9dfcb"]]);

const exportC3mR1Vc4 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	buildExportJson: buildExportJson,
	triggerDownload: triggerDownload
}, Symbol.toStringTag, { value: 'Module' }));

export { tabs_default as default, triggerDownload as n, buildExportJson as t };
//# sourceMappingURL=tabs-C5CWLrf2.mjs.map
