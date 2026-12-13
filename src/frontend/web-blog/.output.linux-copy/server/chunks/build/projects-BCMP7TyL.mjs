import { _ as _plugin_vue_export_helper_default, u as useI18n, k as useRoute, c as useRouter, G as useLayoutTheme, w as usePageSeo, C as ClientOnly, s as ssrRenderList$1, S as StateBlock_default, a4 as renderList$1, aM as SearchBox_default, d as useNuxtApp, M as usePublicReadData, x as components_default } from '../virtual/entry.mjs';
import { I as ImageFrame_default } from './ImageFrame-CjeLd5cK.mjs';
import { R as RequestFeedback_default } from './RequestFeedback-Buj_RRdg.mjs';
import { C as CustomScrollbar_default } from './CustomScrollbar-B6XYqV-0.mjs';
import { u as useProjectRepository } from './useProjectRepository-DtEeXT-v.mjs';
import { d as projectProgressLabel, e as projectProgresses, f as projectLinkLabelKeys, g as projectLinkLabel } from './types-DXMmUvU4.mjs';
import { p as projectQuery } from './query-BqGl3txJ.mjs';
import { P as PageFrame_default } from './PageFrame-DQ7VBdN0.mjs';
import { P as PageHeader_default } from './PageHeader-BBJkjLrt.mjs';
import { T as ThemeSidebarPortal_default, R as RightSidebar_default } from './RightSidebar-B-N1roQF.mjs';
import { u as usePageRequestScope } from './usePageRequestScope-CR0pXGSn.mjs';
import { R as RelatedContent_default } from './RelatedContent-DYYtQZ8_.mjs';
import { defineComponent, computed, withAsyncContext, mergeProps, withCtx, createVNode, unref, openBlock, createBlock, createCommentVNode, createTextVNode, toDisplayString, Fragment, isRef, ref, watch, onScopeDispose, nextTick, resolveDynamicComponent, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderClass, ssrRenderAttrs, ssrRenderStyle, ssrRenderVNode } from 'vue/server-renderer';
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
import './useScrollProgress-DUwQDofy.mjs';
import './types-CCCK7fzJ.mjs';

var ProjectCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ProjectCard",
  __ssrInlineRender: true,
  props: {
    project: {},
    interactive: { type: Boolean },
    showDetails: { type: Boolean },
    headingLevel: {},
    priority: { type: Boolean }
  },
  emits: ["tag", "open"],
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const statusLabel = computed(() => projectProgressLabel(props.project.progress, t));
    function linkLabel(link) {
      return Object.hasOwn(projectLinkLabelKeys, link.kind) ? projectLinkLabel(link.kind, t) : link.label;
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonImageFrame = ImageFrame_default;
      const _component_Icon = components_default;
      _push(`<article${ssrRenderAttrs(mergeProps({
        class: "project-card",
        "data-project-id": __props.project.id,
        tabindex: "-1"
      }, _attrs))} data-v-82e90b76><div class="project-card__cover" data-v-82e90b76>`);
      if (__props.project.cover) _push(ssrRenderComponent(_component_CommonImageFrame, {
        src: __props.project.cover,
        alt: __props.project.title,
        width: __props.project.width ?? void 0,
        height: __props.project.height ?? void 0,
        priority: __props.priority,
        sizes: "(min-width: 768px) 420px, 100vw",
        class: "project-card__image"
      }, null, _parent));
      else {
        _push(`<div class="project-card__no-cover" data-v-82e90b76>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:panels-top-left",
          size: "32"
        }, null, _parent));
        _push(`<span data-v-82e90b76>${ssrInterpolate(_ctx.$t("misc.project.card.noCover"))}</span></div>`);
      }
      if (__props.project.cover) _push(`<div class="project-card__overlay" data-v-82e90b76></div>`);
      else _push(`<!---->`);
      _push(`<div class="project-card__badges" data-v-82e90b76><span class="${ssrRenderClass([`project-card__status--${__props.project.progress}`, "project-card__status"])}" data-v-82e90b76>${ssrInterpolate(unref(statusLabel))}</span></div></div><div class="project-card__body" data-v-82e90b76>`);
      ssrRenderVNode(_push, createVNode(resolveDynamicComponent(`h${__props.headingLevel ?? 3}`), { class: "project-card__title" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(__props.project.title)}`);
          else return [createTextVNode(toDisplayString(__props.project.title), 1)];
        }),
        _: 1
      }), _parent);
      _push(`<p class="project-card__desc" data-v-82e90b76>${ssrInterpolate(__props.project.description)}</p><div class="project-card__tags" data-v-82e90b76><!--[-->`);
      ssrRenderList$1(__props.project.tags, (tag) => {
        _push(`<button class="${ssrRenderClass([`project-card__tag--${tag.color}`, "project-card__tag"])}" type="button"${ssrRenderAttr("aria-label", _ctx.$t("misc.project.card.filterTag", { tag: tag.label }))}${ssrIncludeBooleanAttr(!__props.interactive) ? " disabled" : ""} data-v-82e90b76>${ssrInterpolate(tag.label)}</button>`);
      });
      _push(`<!--]--></div><div class="project-card__links" data-v-82e90b76>`);
      if (__props.showDetails) {
        _push(`<button type="button" class="project-card__link"${ssrIncludeBooleanAttr(!__props.interactive) ? " disabled" : ""} data-v-82e90b76>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "lucide:file-text",
          size: "14"
        }, null, _parent));
        _push(`${ssrInterpolate(_ctx.$t("misc.project.card.details"))}</button>`);
      } else _push(`<!---->`);
      _push(`<!--[-->`);
      ssrRenderList$1(__props.project.links, (link) => {
        _push(`<a${ssrRenderAttr("href", link.href)} class="project-card__link" target="_blank" rel="noopener noreferrer" data-v-82e90b76>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: link.icon,
          size: "14"
        }, null, _parent));
        _push(`${ssrInterpolate(linkLabel(link))}</a>`);
      });
      _push(`<!--]-->`);
      if (!__props.project.links.length) _push(`<p class="project-card__link--unavailable" data-v-82e90b76>${ssrInterpolate(_ctx.$t("misc.project.card.noLinks"))}</p>`);
      else _push(`<!---->`);
      _push(`</div></div></article>`);
    };
  }
});
var _sfc_setup$6 = ProjectCard_vue_vue_type_script_setup_true_lang_default.setup;
ProjectCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/project/ProjectCard.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var ProjectCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ProjectCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-82e90b76"]]), { __name: "ProjectCard" });
var ProjectFocusSection_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ProjectFocusSection",
  __ssrInlineRender: true,
  props: {
    focus: {},
    interactive: { type: Boolean }
  },
  emits: ["tag"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const focusedProject = ref(null);
    watch([props.focus.item, props.focus.error], async () => {
      if (!props.focus.target.value || props.focus.pending.value) return;
      await nextTick();
      focusedProject.value?.focus({ preventScroll: true });
      focusedProject.value?.scrollIntoView({ block: "start" });
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_ProjectCard = ProjectCard_default;
      const _component_CommonRelatedContent = RelatedContent_default;
      _push(`<section${ssrRenderAttrs(mergeProps({
        ref_key: "focusedProject",
        ref: focusedProject,
        class: "projects-focus",
        tabindex: "-1",
        "aria-label": _ctx.$t("misc.project.focus.label")
      }, _attrs))} data-v-80daa5ee><header data-v-80daa5ee><h2 data-v-80daa5ee>${ssrInterpolate(_ctx.$t("misc.project.focus.title"))}</h2><button type="button" data-v-80daa5ee>${ssrInterpolate(_ctx.$t("misc.project.focus.close"))}</button></header>`);
      if (__props.focus.pending.value || __props.focus.error.value) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        pending: __props.focus.pending.value,
        title: __props.focus.error.value || _ctx.$t("misc.project.focus.loading"),
        onRetry: __props.focus.load
      }, null, _parent));
      else _push(`<!---->`);
      if (__props.focus.item.value) _push(ssrRenderComponent(_component_ProjectCard, {
        project: __props.focus.item.value,
        interactive: __props.interactive,
        onTag: ($event) => emit("tag", $event)
      }, null, _parent));
      else _push(`<!---->`);
      _push(ssrRenderComponent(_component_CommonRelatedContent, { items: __props.focus.item.value?.relatedContent }, null, _parent));
      _push(`</section>`);
    };
  }
});
var _sfc_setup$5 = ProjectFocusSection_vue_vue_type_script_setup_true_lang_default.setup;
ProjectFocusSection_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/project/ProjectFocusSection.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var ProjectFocusSection_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ProjectFocusSection_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-80daa5ee"]]), { __name: "ProjectFocusSection" });
var ProjectGrid_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ProjectGrid",
  __ssrInlineRender: true,
  props: {
    projects: {},
    interactive: { type: Boolean }
  },
  emits: ["tag", "open"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ProjectCard = ProjectCard_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "project-grid" }, _attrs))} data-v-e3cb32bf><!--[-->`);
      ssrRenderList$1(__props.projects, (project, index) => {
        _push(ssrRenderComponent(_component_ProjectCard, {
          key: project.id,
          project,
          interactive: __props.interactive,
          priority: index < 2,
          "heading-level": 2,
          "show-details": "",
          onTag: ($event) => _ctx.$emit("tag", $event),
          onOpen: ($event) => _ctx.$emit("open", $event)
        }, null, _parent));
      });
      _push(`<!--]--></div>`);
    };
  }
});
var _sfc_setup$4 = ProjectGrid_vue_vue_type_script_setup_true_lang_default.setup;
ProjectGrid_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/project/ProjectGrid.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var ProjectGrid_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ProjectGrid_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e3cb32bf"]]), { __name: "ProjectGrid" });
var ProjectStats_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ProjectStats",
  __ssrInlineRender: true,
  props: { stats: {} },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "card project-stats" }, _attrs))} data-v-d55d0496><h2 class="project-stats__title" data-v-d55d0496>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:bar-chart-2",
        size: "14"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("misc.project.stats.title"))}</h2><div class="project-stats__list" data-v-d55d0496><!--[-->`);
      ssrRenderList$1(__props.stats, (stat) => {
        _push(`<div class="project-stats__item" data-v-d55d0496><span class="project-stats__label" data-v-d55d0496>${ssrInterpolate(stat.label)}</span><span class="project-stats__value" data-v-d55d0496>${ssrInterpolate(stat.value)}</span></div>`);
      });
      _push(`<!--]--></div></section>`);
    };
  }
});
var _sfc_setup$3 = ProjectStats_vue_vue_type_script_setup_true_lang_default.setup;
ProjectStats_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/project/ProjectStats.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var ProjectStats_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ProjectStats_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-d55d0496"]]), { __name: "ProjectStats" });
var TechStackCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "TechStackCard",
  __ssrInlineRender: true,
  props: {
    stack: {},
    interactive: { type: Boolean }
  },
  emits: ["tag"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "card tech-stack" }, _attrs))} data-v-2f61e40c><h2 class="tech-stack__title" data-v-2f61e40c>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "lucide:code-2",
        size: "14"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("misc.project.techStack.title"))}</h2><p class="tech-stack__description" data-v-2f61e40c>${ssrInterpolate(_ctx.$t("misc.project.techStack.description"))}</p>`);
      if (!__props.stack.length) _push(`<p class="tech-stack__description" data-v-2f61e40c>${ssrInterpolate(_ctx.$t("misc.project.techStack.empty"))}</p>`);
      else _push(`<!---->`);
      _push(`<div class="tech-stack__list" data-v-2f61e40c><!--[-->`);
      ssrRenderList$1(__props.stack, (item) => {
        _push(`<button type="button" class="tech-stack__item"${ssrIncludeBooleanAttr(!__props.interactive) ? " disabled" : ""} data-v-2f61e40c><div class="tech-stack__meta" data-v-2f61e40c><span class="tech-stack__name" data-v-2f61e40c><span class="sr-only" data-v-2f61e40c>${ssrInterpolate(_ctx.$t("misc.project.techStack.filterPrefix"))}</span>${ssrInterpolate(item.label)}</span> ${ssrInterpolate(" ")} <span class="tech-stack__percent" data-v-2f61e40c>${ssrInterpolate(_ctx.$t("misc.project.techStack.share", {
          count: item.count,
          percent: item.percent
        }, item.count))}</span></div><div class="tech-stack__track" data-v-2f61e40c><div class="tech-stack__fill" style="${ssrRenderStyle({ width: `${item.percent}%` })}" data-v-2f61e40c></div></div></button>`);
      });
      _push(`<!--]--></div></section>`);
    };
  }
});
var _sfc_setup$2 = TechStackCard_vue_vue_type_script_setup_true_lang_default.setup;
TechStackCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/project/TechStackCard.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var TechStackCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(TechStackCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-2f61e40c"]]), { __name: "ProjectTechStackCard" });
var ProjectSidebarContent_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ProjectSidebarContent",
  __ssrInlineRender: true,
  props: {
    metadata: {},
    pending: { type: Boolean },
    error: {},
    interactive: { type: Boolean }
  },
  emits: ["retryMetadata", "tag"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { t } = useI18n();
    const metadataFeedbackTitle = computed(() => props.error ? t("misc.project.metadata.unavailable") : t("misc.project.metadata.loading"));
    const metadataFeedbackDescription = computed(() => {
      if (!props.error) return void 0;
      const message = props.error.message;
      return props.metadata ? t("misc.project.metadata.staleDescription", { message }) : message;
    });
    const stats = computed(() => props.metadata ? [
      {
        label: t("misc.project.stats.projects"),
        value: String(props.metadata.stats.projects)
      },
      {
        label: t("misc.project.stats.active"),
        value: String(props.metadata.stats.active)
      },
      {
        label: t("misc.project.stats.dev"),
        value: String(props.metadata.stats.dev)
      },
      {
        label: t("misc.project.stats.archived"),
        value: String(props.metadata.stats.archived)
      },
      {
        label: t("misc.project.stats.tags"),
        value: String(props.metadata.stats.tags)
      }
    ] : []);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_ProjectStats = ProjectStats_default;
      const _component_ProjectTechStackCard = TechStackCard_default;
      _push(`<!--[-->`);
      if (__props.pending || __props.error) _push(ssrRenderComponent(_component_CommonRequestFeedback, {
        pending: __props.pending,
        compact: !!__props.metadata,
        title: unref(metadataFeedbackTitle),
        description: unref(metadataFeedbackDescription),
        onRetry: ($event) => emit("retryMetadata")
      }, null, _parent));
      else _push(`<!---->`);
      if (__props.metadata) _push(ssrRenderComponent(_component_ProjectStats, { stats: unref(stats) }, null, _parent));
      else _push(`<!---->`);
      if (__props.metadata) _push(ssrRenderComponent(_component_ProjectTechStackCard, {
        stack: __props.metadata.tags,
        interactive: __props.interactive,
        onTag: ($event) => emit("tag", $event)
      }, null, _parent));
      else _push(`<!---->`);
      _push(`<!--]-->`);
    };
  }
});
var _sfc_setup$1 = ProjectSidebarContent_vue_vue_type_script_setup_true_lang_default.setup;
ProjectSidebarContent_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/project/ProjectSidebarContent.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ProjectSidebarContent_default = Object.assign(ProjectSidebarContent_vue_vue_type_script_setup_true_lang_default, { __name: "ProjectSidebarContent" });
function useProjectFocus() {
  const route = useRoute(), router = useRouter(), repo = useProjectRepository(), { t } = useI18n();
  const target = computed(() => typeof route.query.project === "string" ? route.query.project : "");
  const item = ref(null), pending = ref(false), error = ref("");
  let generation = 0, controller, alive = true;
  async function load() {
    const current = ++generation;
    controller?.abort();
    item.value = null;
    error.value = "";
    pending.value = false;
    if (!target.value) return;
    const id = Number(target.value);
    if (!/^\d+$/.test(target.value) || !Number.isSafeInteger(id) || id < 1 || id > 2147483647) {
      error.value = t("misc.project.focus.invalidId");
      return;
    }
    controller = new AbortController();
    pending.value = true;
    try {
      const value = await repo.detail(id, controller.signal);
      if (alive && current === generation) item.value = value;
    } catch (cause) {
      if (alive && current === generation) error.value = cause instanceof Error ? cause.message : t("misc.project.focus.loadFailed");
    } finally {
      if (alive && current === generation) pending.value = false;
    }
  }
  function close() {
    return router.replace({
      path: "/projects",
      query: {
        ...route.query,
        project: void 0
      }
    });
  }
  watch(target, load);
  onScopeDispose(() => {
    alive = false;
    generation++;
    controller?.abort();
  });
  return {
    target,
    item,
    pending,
    error,
    load,
    close
  };
}
async function useProjects() {
  const repo = useProjectRepository(), route = useRoute(), router = useRouter(), scope = usePageRequestScope();
  const app = useNuxtApp();
  const ready = ref(false), hydrating = ref(false);
  let initialQuery = projectQuery(route.query);
  const serverKey = app.payload.data["projects-feed"]?.key;
  if (hydrating.value && serverKey) try {
    initialQuery = projectQuery(JSON.parse(serverKey));
  } catch {
  }
  const query = computed(() => hydrating.value ? initialQuery : projectQuery(route.query)), key = computed(() => JSON.stringify(query.value));
  const accepted = ref(null);
  const feed = usePublicReadData("projects-feed", async (_app, { signal }) => {
    return {
      key: key.value,
      page: await repo.list(query.value, AbortSignal.any([scope.signal, signal]))
    };
  }, {
    domain: "projects",
    query: () => query.value
  });
  watch(key, () => {
    feed.reload();
  });
  const metadata = usePublicReadData("projects-metadata", (_app, { signal }) => repo.metadata(AbortSignal.any([scope.signal, signal])), {
    domain: "projects",
    query: () => ({ resource: "metadata" }),
    kind: "metadata",
    lazy: true
  });
  watch(feed.data, (value) => {
    if (value?.key === key.value && !scope.signal.aborted) accepted.value = value;
  }, { immediate: true });
  watch(feed.generation, () => {
    accepted.value = null;
  }, { flush: "sync" });
  function changeQuery(patch) {
    return router.push({
      path: "/projects",
      query: {
        ...route.query,
        page: void 0,
        ...patch
      }
    });
  }
  await feed;
  scope.assertActive();
  if (feed.data.value && feed.data.value.key !== key.value) await feed.reload();
  scope.assertActive();
  if (feed.data.value?.key === key.value) accepted.value = feed.data.value;
  return {
    query,
    ready,
    projects: computed(() => accepted.value?.page.items ?? []),
    total: computed(() => accepted.value?.page.total ?? null),
    stale: computed(() => !!accepted.value && (accepted.value.key !== key.value || feed.stale.value || feed.pending.value || !!feed.error.value)),
    pending: feed.pending,
    error: feed.error,
    refresh: feed.refresh,
    metadata: metadata.data,
    metadataPending: metadata.pending,
    metadataError: metadata.error,
    refreshMetadata: metadata.refresh,
    changeQuery
  };
}
var projects_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "projects",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n();
    const focus = useProjectFocus();
    const route = useRoute(), router = useRouter(), { currentThemeId, activeTheme } = useLayoutTheme();
    const sidebarPlacement = computed(() => activeTheme.value.capabilities.rightSidebar ? currentThemeId.value : "standalone");
    const { query, ready, projects, total, stale, pending, error, refresh, metadata, metadataPending, metadataError, refreshMetadata, changeQuery } = ([__temp, __restore] = withAsyncContext(() => useProjects()), __temp = await __temp, __restore(), __temp);
    const shareProject = computed(() => projects.value.find((project) => project.cover));
    usePageSeo({
      title: () => t("misc.project.page.title"),
      description: () => t("misc.project.page.seoDescription"),
      type: "website",
      image: () => shareProject.value?.cover,
      imageAlt: () => shareProject.value?.title
    });
    const keyword = computed({
      get: () => !ready.value ? query.value.q ?? "" : typeof route.query.q === "string" ? route.query.q : "",
      set: (q) => {
        router.replace({
          path: "/projects",
          query: {
            ...route.query,
            q: q || void 0,
            page: void 0
          }
        });
      }
    });
    const filtered = computed(() => !!query.value.q || !!query.value.progress || !!query.value.tag);
    const knownTag = computed(() => metadata.value?.tags.some((tag) => tag.label.toLocaleLowerCase("zh-CN") === query.value.tag?.toLocaleLowerCase("zh-CN")));
    function filterTag(tag) {
      changeQuery({ tag });
    }
    function openProject(id) {
      router.push({
        path: "/projects",
        query: {
          ...route.query,
          project: String(id)
        }
      });
    }
    function clearFilters() {
      changeQuery({
        q: void 0,
        tag: void 0,
        progress: void 0
      });
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CommonPageFrame = PageFrame_default;
      const _component_CommonPageHeader = PageHeader_default;
      const _component_CommonSearchBox = SearchBox_default;
      const _component_CommonCustomScrollbar = CustomScrollbar_default;
      const _component_ProjectFocusSection = ProjectFocusSection_default;
      const _component_CommonRequestFeedback = RequestFeedback_default;
      const _component_CommonStateBlock = StateBlock_default;
      const _component_ProjectGrid = ProjectGrid_default;
      const _component_ProjectSidebarContent = ProjectSidebarContent_default;
      const _component_ClientOnly = ClientOnly;
      const _component_CommonThemeSidebarPortal = ThemeSidebarPortal_default;
      const _component_SidebarRightSidebar = RightSidebar_default;
      _push(ssrRenderComponent(_component_CommonPageFrame, mergeProps({
        class: "main-inner",
        "header-key": "projects"
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonPageHeader, {
            title: _ctx.$t("misc.project.page.title"),
            subtitle: _ctx.$t("misc.project.page.subtitle"),
            icon: "lucide:layers"
          }, {
            action: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) _push3(ssrRenderComponent(_component_CommonSearchBox, {
                modelValue: unref(keyword),
                "onUpdate:modelValue": ($event) => isRef(keyword) ? keyword.value = $event : null,
                label: _ctx.$t("misc.project.page.searchLabel"),
                placeholder: _ctx.$t("misc.project.page.searchPlaceholder")
              }, null, _parent3, _scopeId2));
              else return [createVNode(_component_CommonSearchBox, {
                modelValue: unref(keyword),
                "onUpdate:modelValue": ($event) => isRef(keyword) ? keyword.value = $event : null,
                label: _ctx.$t("misc.project.page.searchLabel"),
                placeholder: _ctx.$t("misc.project.page.searchPlaceholder")
              }, null, 8, [
                "modelValue",
                "onUpdate:modelValue",
                "label",
                "placeholder"
              ])];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonPageHeader, {
            title: _ctx.$t("misc.project.page.title"),
            subtitle: _ctx.$t("misc.project.page.subtitle"),
            icon: "lucide:layers"
          }, {
            action: withCtx(() => [createVNode(_component_CommonSearchBox, {
              modelValue: unref(keyword),
              "onUpdate:modelValue": ($event) => isRef(keyword) ? keyword.value = $event : null,
              label: _ctx.$t("misc.project.page.searchLabel"),
              placeholder: _ctx.$t("misc.project.page.searchPlaceholder")
            }, null, 8, [
              "modelValue",
              "onUpdate:modelValue",
              "label",
              "placeholder"
            ])]),
            _: 1
          }, 8, ["title", "subtitle"])];
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_CommonCustomScrollbar, {
            class: "projects-body",
            "viewport-class": "projects-viewport",
            "show-back-to-top": false,
            primary: ""
          }, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                if (unref(focus).target.value) _push3(ssrRenderComponent(_component_ProjectFocusSection, {
                  focus: unref(focus),
                  interactive: unref(ready),
                  onTag: filterTag
                }, null, _parent3, _scopeId2));
                else _push3(`<!---->`);
                _push3(`<div class="projects-filters" data-v-7f223195${_scopeId2}><label data-v-7f223195${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.project.filter.progress"))} <select${ssrRenderAttr("value", unref(query).progress ?? "")}${ssrRenderAttr("aria-label", _ctx.$t("misc.project.filter.progressLabel"))}${ssrIncludeBooleanAttr(!unref(ready)) ? " disabled" : ""} data-v-7f223195${_scopeId2}><option value="" data-v-7f223195${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.project.filter.allProgress"))}</option><!--[-->`);
                ssrRenderList$1(unref(projectProgresses), (value) => {
                  _push3(`<option${ssrRenderAttr("value", value)} data-v-7f223195${_scopeId2}>${ssrInterpolate(unref(projectProgressLabel)(value, unref(t)))}</option>`);
                });
                _push3(`<!--]--></select></label><label data-v-7f223195${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.project.filter.tag"))} <select${ssrRenderAttr("value", unref(query).tag?.toLocaleLowerCase("zh-CN") ?? "")}${ssrRenderAttr("aria-label", _ctx.$t("misc.project.filter.tagLabel"))}${ssrIncludeBooleanAttr(!unref(ready)) ? " disabled" : ""} data-v-7f223195${_scopeId2}><option value="" data-v-7f223195${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.project.filter.allTags"))}</option>`);
                if (unref(query).tag && !unref(knownTag)) _push3(`<option${ssrRenderAttr("value", unref(query).tag.toLocaleLowerCase("zh-CN"))} data-v-7f223195${_scopeId2}>${ssrInterpolate(unref(query).tag)}</option>`);
                else _push3(`<!---->`);
                _push3(`<!--[-->`);
                ssrRenderList$1(unref(metadata)?.tags ?? [], (tag) => {
                  _push3(`<option${ssrRenderAttr("value", tag.label.toLocaleLowerCase("zh-CN"))} data-v-7f223195${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.project.filter.tagOption", {
                    label: tag.label,
                    count: tag.count
                  }))}</option>`);
                });
                _push3(`<!--]--></select></label>`);
                if (unref(filtered)) _push3(`<button type="button"${ssrIncludeBooleanAttr(!unref(ready)) ? " disabled" : ""} data-v-7f223195${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.project.page.clearFilters"))}</button>`);
                else _push3(`<!---->`);
                _push3(`</div>`);
                if (unref(pending) || unref(error)) _push3(ssrRenderComponent(_component_CommonRequestFeedback, {
                  pending: unref(pending),
                  compact: unref(projects).length > 0,
                  title: unref(error)?.message || _ctx.$t("misc.project.page.loading"),
                  onRetry: ($event) => unref(refresh)()
                }, null, _parent3, _scopeId2));
                else _push3(`<!---->`);
                if (unref(stale)) _push3(`<p role="status" class="projects-result" data-v-7f223195${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.project.page.stale"))}</p>`);
                else if (unref(total)) _push3(`<p role="status" class="projects-result" data-v-7f223195${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.project.page.summary", {
                  count: unref(total),
                  page: unref(query).page
                }, unref(total)))}</p>`);
                else _push3(`<!---->`);
                if (!unref(pending) && !unref(error) && !unref(projects).length) _push3(ssrRenderComponent(_component_CommonStateBlock, {
                  icon: "lucide:layers",
                  title: unref(filtered) ? _ctx.$t("misc.project.empty.filteredTitle") : _ctx.$t("misc.project.empty.title"),
                  description: unref(filtered) ? _ctx.$t("misc.project.empty.filteredDescription") : _ctx.$t("misc.project.empty.description"),
                  "action-label": unref(filtered) ? _ctx.$t("misc.project.page.clearFilters") : void 0,
                  onAction: clearFilters
                }, null, _parent3, _scopeId2));
                else _push3(ssrRenderComponent(_component_ProjectGrid, {
                  projects: unref(projects),
                  interactive: unref(ready),
                  onTag: filterTag,
                  onOpen: openProject
                }, null, _parent3, _scopeId2));
                if (unref(total) !== null && (unref(total) > 12 || unref(query).page > 1)) _push3(`<nav class="projects-pagination"${ssrRenderAttr("aria-label", _ctx.$t("misc.project.page.pagination"))} data-v-7f223195${_scopeId2}><button type="button"${ssrIncludeBooleanAttr(!unref(ready) || unref(pending) || unref(query).page <= 1) ? " disabled" : ""} data-v-7f223195${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.shared.prevPage"))}</button><span data-v-7f223195${_scopeId2}>${ssrInterpolate(unref(query).page)} / ${ssrInterpolate(Math.max(1, Math.ceil(unref(total) / 12)))}</span><button type="button"${ssrIncludeBooleanAttr(!unref(ready) || unref(pending) || unref(query).page * 12 >= unref(total)) ? " disabled" : ""} data-v-7f223195${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.shared.nextPage"))}</button></nav>`);
                else _push3(`<!---->`);
                _push3(`<details class="${ssrRenderClass([`projects-compact-info--${unref(sidebarPlacement)}`, "projects-compact-info"])}" data-v-7f223195${_scopeId2}><summary data-v-7f223195${_scopeId2}>${ssrInterpolate(_ctx.$t("misc.project.page.compactInfo"))}</summary>`);
                _push3(ssrRenderComponent(_component_ProjectSidebarContent, {
                  metadata: unref(metadata),
                  pending: unref(metadataPending),
                  error: unref(metadataError),
                  interactive: unref(ready),
                  onRetryMetadata: ($event) => unref(refreshMetadata)(),
                  onTag: filterTag
                }, null, _parent3, _scopeId2));
                _push3(`</details>`);
              } else return [
                unref(focus).target.value ? (openBlock(), createBlock(_component_ProjectFocusSection, {
                  key: 0,
                  focus: unref(focus),
                  interactive: unref(ready),
                  onTag: filterTag
                }, null, 8, ["focus", "interactive"])) : createCommentVNode("", true),
                createVNode("div", { class: "projects-filters" }, [
                  createVNode("label", null, [createTextVNode(toDisplayString(_ctx.$t("misc.project.filter.progress")) + " ", 1), createVNode("select", {
                    value: unref(query).progress ?? "",
                    "aria-label": _ctx.$t("misc.project.filter.progressLabel"),
                    disabled: !unref(ready),
                    onChange: ($event) => unref(changeQuery)({ progress: $event.target.value || void 0 })
                  }, [createVNode("option", { value: "" }, toDisplayString(_ctx.$t("misc.project.filter.allProgress")), 1), (openBlock(true), createBlock(Fragment, null, renderList$1(unref(projectProgresses), (value) => {
                    return openBlock(), createBlock("option", {
                      key: value,
                      value
                    }, toDisplayString(unref(projectProgressLabel)(value, unref(t))), 9, ["value"]);
                  }), 128))], 40, [
                    "value",
                    "aria-label",
                    "disabled",
                    "onChange"
                  ])]),
                  createVNode("label", null, [createTextVNode(toDisplayString(_ctx.$t("misc.project.filter.tag")) + " ", 1), createVNode("select", {
                    value: unref(query).tag?.toLocaleLowerCase("zh-CN") ?? "",
                    "aria-label": _ctx.$t("misc.project.filter.tagLabel"),
                    disabled: !unref(ready),
                    onChange: ($event) => unref(changeQuery)({ tag: $event.target.value || void 0 })
                  }, [
                    createVNode("option", { value: "" }, toDisplayString(_ctx.$t("misc.project.filter.allTags")), 1),
                    unref(query).tag && !unref(knownTag) ? (openBlock(), createBlock("option", {
                      key: 0,
                      value: unref(query).tag.toLocaleLowerCase("zh-CN")
                    }, toDisplayString(unref(query).tag), 9, ["value"])) : createCommentVNode("", true),
                    (openBlock(true), createBlock(Fragment, null, renderList$1(unref(metadata)?.tags ?? [], (tag) => {
                      return openBlock(), createBlock("option", {
                        key: tag.label,
                        value: tag.label.toLocaleLowerCase("zh-CN")
                      }, toDisplayString(_ctx.$t("misc.project.filter.tagOption", {
                        label: tag.label,
                        count: tag.count
                      })), 9, ["value"]);
                    }), 128))
                  ], 40, [
                    "value",
                    "aria-label",
                    "disabled",
                    "onChange"
                  ])]),
                  unref(filtered) ? (openBlock(), createBlock("button", {
                    key: 0,
                    type: "button",
                    disabled: !unref(ready),
                    onClick: clearFilters
                  }, toDisplayString(_ctx.$t("misc.project.page.clearFilters")), 9, ["disabled"])) : createCommentVNode("", true)
                ]),
                unref(pending) || unref(error) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                  key: 1,
                  pending: unref(pending),
                  compact: unref(projects).length > 0,
                  title: unref(error)?.message || _ctx.$t("misc.project.page.loading"),
                  onRetry: ($event) => unref(refresh)()
                }, null, 8, [
                  "pending",
                  "compact",
                  "title",
                  "onRetry"
                ])) : createCommentVNode("", true),
                unref(stale) ? (openBlock(), createBlock("p", {
                  key: 2,
                  role: "status",
                  class: "projects-result"
                }, toDisplayString(_ctx.$t("misc.project.page.stale")), 1)) : unref(total) ? (openBlock(), createBlock("p", {
                  key: 3,
                  role: "status",
                  class: "projects-result"
                }, toDisplayString(_ctx.$t("misc.project.page.summary", {
                  count: unref(total),
                  page: unref(query).page
                }, unref(total))), 1)) : createCommentVNode("", true),
                !unref(pending) && !unref(error) && !unref(projects).length ? (openBlock(), createBlock(_component_CommonStateBlock, {
                  key: 4,
                  icon: "lucide:layers",
                  title: unref(filtered) ? _ctx.$t("misc.project.empty.filteredTitle") : _ctx.$t("misc.project.empty.title"),
                  description: unref(filtered) ? _ctx.$t("misc.project.empty.filteredDescription") : _ctx.$t("misc.project.empty.description"),
                  "action-label": unref(filtered) ? _ctx.$t("misc.project.page.clearFilters") : void 0,
                  onAction: clearFilters
                }, null, 8, [
                  "title",
                  "description",
                  "action-label"
                ])) : (openBlock(), createBlock(_component_ProjectGrid, {
                  key: 5,
                  projects: unref(projects),
                  interactive: unref(ready),
                  onTag: filterTag,
                  onOpen: openProject
                }, null, 8, ["projects", "interactive"])),
                unref(total) !== null && (unref(total) > 12 || unref(query).page > 1) ? (openBlock(), createBlock("nav", {
                  key: 6,
                  class: "projects-pagination",
                  "aria-label": _ctx.$t("misc.project.page.pagination")
                }, [
                  createVNode("button", {
                    type: "button",
                    disabled: !unref(ready) || unref(pending) || unref(query).page <= 1,
                    onClick: ($event) => unref(changeQuery)({ page: unref(query).page - 1 })
                  }, toDisplayString(_ctx.$t("misc.shared.prevPage")), 9, ["disabled", "onClick"]),
                  createVNode("span", null, toDisplayString(unref(query).page) + " / " + toDisplayString(Math.max(1, Math.ceil(unref(total) / 12))), 1),
                  createVNode("button", {
                    type: "button",
                    disabled: !unref(ready) || unref(pending) || unref(query).page * 12 >= unref(total),
                    onClick: ($event) => unref(changeQuery)({ page: unref(query).page + 1 })
                  }, toDisplayString(_ctx.$t("misc.shared.nextPage")), 9, ["disabled", "onClick"])
                ], 8, ["aria-label"])) : createCommentVNode("", true),
                createVNode("details", { class: ["projects-compact-info", `projects-compact-info--${unref(sidebarPlacement)}`] }, [createVNode("summary", null, toDisplayString(_ctx.$t("misc.project.page.compactInfo")), 1), createVNode(_component_ProjectSidebarContent, {
                  metadata: unref(metadata),
                  pending: unref(metadataPending),
                  error: unref(metadataError),
                  interactive: unref(ready),
                  onRetryMetadata: ($event) => unref(refreshMetadata)(),
                  onTag: filterTag
                }, null, 8, [
                  "metadata",
                  "pending",
                  "error",
                  "interactive",
                  "onRetryMetadata"
                ])], 2)
              ];
            }),
            _: 1
          }, _parent2, _scopeId));
          else return [createVNode(_component_CommonCustomScrollbar, {
            class: "projects-body",
            "viewport-class": "projects-viewport",
            "show-back-to-top": false,
            primary: ""
          }, {
            default: withCtx(() => [
              unref(focus).target.value ? (openBlock(), createBlock(_component_ProjectFocusSection, {
                key: 0,
                focus: unref(focus),
                interactive: unref(ready),
                onTag: filterTag
              }, null, 8, ["focus", "interactive"])) : createCommentVNode("", true),
              createVNode("div", { class: "projects-filters" }, [
                createVNode("label", null, [createTextVNode(toDisplayString(_ctx.$t("misc.project.filter.progress")) + " ", 1), createVNode("select", {
                  value: unref(query).progress ?? "",
                  "aria-label": _ctx.$t("misc.project.filter.progressLabel"),
                  disabled: !unref(ready),
                  onChange: ($event) => unref(changeQuery)({ progress: $event.target.value || void 0 })
                }, [createVNode("option", { value: "" }, toDisplayString(_ctx.$t("misc.project.filter.allProgress")), 1), (openBlock(true), createBlock(Fragment, null, renderList$1(unref(projectProgresses), (value) => {
                  return openBlock(), createBlock("option", {
                    key: value,
                    value
                  }, toDisplayString(unref(projectProgressLabel)(value, unref(t))), 9, ["value"]);
                }), 128))], 40, [
                  "value",
                  "aria-label",
                  "disabled",
                  "onChange"
                ])]),
                createVNode("label", null, [createTextVNode(toDisplayString(_ctx.$t("misc.project.filter.tag")) + " ", 1), createVNode("select", {
                  value: unref(query).tag?.toLocaleLowerCase("zh-CN") ?? "",
                  "aria-label": _ctx.$t("misc.project.filter.tagLabel"),
                  disabled: !unref(ready),
                  onChange: ($event) => unref(changeQuery)({ tag: $event.target.value || void 0 })
                }, [
                  createVNode("option", { value: "" }, toDisplayString(_ctx.$t("misc.project.filter.allTags")), 1),
                  unref(query).tag && !unref(knownTag) ? (openBlock(), createBlock("option", {
                    key: 0,
                    value: unref(query).tag.toLocaleLowerCase("zh-CN")
                  }, toDisplayString(unref(query).tag), 9, ["value"])) : createCommentVNode("", true),
                  (openBlock(true), createBlock(Fragment, null, renderList$1(unref(metadata)?.tags ?? [], (tag) => {
                    return openBlock(), createBlock("option", {
                      key: tag.label,
                      value: tag.label.toLocaleLowerCase("zh-CN")
                    }, toDisplayString(_ctx.$t("misc.project.filter.tagOption", {
                      label: tag.label,
                      count: tag.count
                    })), 9, ["value"]);
                  }), 128))
                ], 40, [
                  "value",
                  "aria-label",
                  "disabled",
                  "onChange"
                ])]),
                unref(filtered) ? (openBlock(), createBlock("button", {
                  key: 0,
                  type: "button",
                  disabled: !unref(ready),
                  onClick: clearFilters
                }, toDisplayString(_ctx.$t("misc.project.page.clearFilters")), 9, ["disabled"])) : createCommentVNode("", true)
              ]),
              unref(pending) || unref(error) ? (openBlock(), createBlock(_component_CommonRequestFeedback, {
                key: 1,
                pending: unref(pending),
                compact: unref(projects).length > 0,
                title: unref(error)?.message || _ctx.$t("misc.project.page.loading"),
                onRetry: ($event) => unref(refresh)()
              }, null, 8, [
                "pending",
                "compact",
                "title",
                "onRetry"
              ])) : createCommentVNode("", true),
              unref(stale) ? (openBlock(), createBlock("p", {
                key: 2,
                role: "status",
                class: "projects-result"
              }, toDisplayString(_ctx.$t("misc.project.page.stale")), 1)) : unref(total) ? (openBlock(), createBlock("p", {
                key: 3,
                role: "status",
                class: "projects-result"
              }, toDisplayString(_ctx.$t("misc.project.page.summary", {
                count: unref(total),
                page: unref(query).page
              }, unref(total))), 1)) : createCommentVNode("", true),
              !unref(pending) && !unref(error) && !unref(projects).length ? (openBlock(), createBlock(_component_CommonStateBlock, {
                key: 4,
                icon: "lucide:layers",
                title: unref(filtered) ? _ctx.$t("misc.project.empty.filteredTitle") : _ctx.$t("misc.project.empty.title"),
                description: unref(filtered) ? _ctx.$t("misc.project.empty.filteredDescription") : _ctx.$t("misc.project.empty.description"),
                "action-label": unref(filtered) ? _ctx.$t("misc.project.page.clearFilters") : void 0,
                onAction: clearFilters
              }, null, 8, [
                "title",
                "description",
                "action-label"
              ])) : (openBlock(), createBlock(_component_ProjectGrid, {
                key: 5,
                projects: unref(projects),
                interactive: unref(ready),
                onTag: filterTag,
                onOpen: openProject
              }, null, 8, ["projects", "interactive"])),
              unref(total) !== null && (unref(total) > 12 || unref(query).page > 1) ? (openBlock(), createBlock("nav", {
                key: 6,
                class: "projects-pagination",
                "aria-label": _ctx.$t("misc.project.page.pagination")
              }, [
                createVNode("button", {
                  type: "button",
                  disabled: !unref(ready) || unref(pending) || unref(query).page <= 1,
                  onClick: ($event) => unref(changeQuery)({ page: unref(query).page - 1 })
                }, toDisplayString(_ctx.$t("misc.shared.prevPage")), 9, ["disabled", "onClick"]),
                createVNode("span", null, toDisplayString(unref(query).page) + " / " + toDisplayString(Math.max(1, Math.ceil(unref(total) / 12))), 1),
                createVNode("button", {
                  type: "button",
                  disabled: !unref(ready) || unref(pending) || unref(query).page * 12 >= unref(total),
                  onClick: ($event) => unref(changeQuery)({ page: unref(query).page + 1 })
                }, toDisplayString(_ctx.$t("misc.shared.nextPage")), 9, ["disabled", "onClick"])
              ], 8, ["aria-label"])) : createCommentVNode("", true),
              createVNode("details", { class: ["projects-compact-info", `projects-compact-info--${unref(sidebarPlacement)}`] }, [createVNode("summary", null, toDisplayString(_ctx.$t("misc.project.page.compactInfo")), 1), createVNode(_component_ProjectSidebarContent, {
                metadata: unref(metadata),
                pending: unref(metadataPending),
                error: unref(metadataError),
                interactive: unref(ready),
                onRetryMetadata: ($event) => unref(refreshMetadata)(),
                onTag: filterTag
              }, null, 8, [
                "metadata",
                "pending",
                "error",
                "interactive",
                "onRetryMetadata"
              ])], 2)
            ]),
            _: 1
          })];
        }),
        overlays: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(ssrRenderComponent(_component_ClientOnly, null, {}, _parent2, _scopeId));
          else return [createVNode(_component_ClientOnly, null, {
            default: withCtx(() => [createVNode(_component_CommonThemeSidebarPortal, null, {
              default: withCtx(() => [createVNode(_component_SidebarRightSidebar, null, {
                default: withCtx(() => [createVNode(_component_ProjectSidebarContent, {
                  metadata: unref(metadata),
                  pending: unref(metadataPending),
                  error: unref(metadataError),
                  interactive: unref(ready),
                  onRetryMetadata: ($event) => unref(refreshMetadata)(),
                  onTag: filterTag
                }, null, 8, [
                  "metadata",
                  "pending",
                  "error",
                  "interactive",
                  "onRetryMetadata"
                ])]),
                _: 1
              })]),
              _: 1
            })]),
            _: 1
          })];
        }),
        _: 1
      }, _parent));
    };
  }
});
var _sfc_setup = projects_vue_vue_type_script_setup_true_lang_default.setup;
projects_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/projects.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var projects_default = /* @__PURE__ */ _plugin_vue_export_helper_default(projects_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-7f223195"]]);

export { projects_default as default };
//# sourceMappingURL=projects-BCMP7TyL.mjs.map
