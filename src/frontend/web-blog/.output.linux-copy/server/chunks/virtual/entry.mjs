import process from 'node:process';globalThis._importMeta_=globalThis._importMeta_||{url:"file:///_entry.js",env:process.env};import { shallowReactive, reactive, effectScope, getCurrentScope, hasInjectionContext, getCurrentInstance, defineComponent, createElementBlock, shallowRef, provide, cloneVNode, h, inject, ref, watchEffect, onScopeDispose, isRef, toValue, toRef, computed, onServerPrefetch, nextTick, unref, queuePostFlushCb, customRef, resolveComponent, watch, readonly, createVNode, Text, Fragment, useSlots, useId, useSSRContext, mergeProps, withCtx, withModifiers, createApp, onErrorCaptured, resolveDynamicComponent, defineAsyncComponent, renderList, useAttrs, useTemplateRef, isReadonly, Suspense, isShallow, isReactive, toRaw, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode } from 'vue';
import { createRequire } from 'node:module';
import { Buffer as Buffer$1 } from 'node:buffer';
import Bt from 'node:http';
import zs from 'node:https';
import st from 'node:zlib';
import me, { PassThrough, pipeline } from 'node:stream';
import { promisify, deprecate, types } from 'node:util';
import { format as format$2 } from 'node:url';
import { isIP } from 'node:net';
import { promises, statSync, createReadStream } from 'node:fs';
import { basename } from 'node:path';
import { a2 as baseURL } from '../nitro/nitro.mjs';
import { createHash } from 'node:crypto';
import { ssrRenderSlot, ssrRenderTeleport, ssrRenderAttr, ssrRenderClass, ssrRenderStyle, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent, ssrRenderSuspense, ssrRenderVNode, ssrRenderList, ssrIncludeBooleanAttr } from 'vue/server-renderer';

var captureStackTrace = Error.captureStackTrace;
var Diagnostic = class Diagnostic2 extends Error {
  name;
  /**
  * The diagnostic code, e.g. `MATH_E001`.
  * Also appears as the `name` property.
  */
  code;
  /**
  * URL to extended documentation for this diagnostic code.
  * Auto-generated from {@link DefineDiagnosticsOptions.docsBase}.
  */
  docs;
  /**
  * Optional actionable instructions on how to resolve the problem.
  */
  fix;
  /**
  * Locations in user code that contributed to this diagnostic, in
  * `file:line:column` format. Relevant when the stack trace doesn't reflect
  * the user's source (e.g. compilers, bundlers), otherwise redundant with the
  * stack and should be omitted.
  */
  sources;
  /**
  * Structured information associated with this diagnostic code.
  */
  data;
  /**
  * Alias for {@link Error.message}: the reason this diagnostic was raised.
  */
  get why() {
    return this.message;
  }
  /**
  * @param init        structured initializer; `why` is required
  * @param captureFrom V8 stack-cutoff frame. Defaults to {@link Diagnostic}
  * so the top of the trace is the `new Diagnostic(...)` call site.
  * `defineDiagnostics` passes its action method to strip its own frames too.
  * Ignored on engines without `Error.captureStackTrace`.
  */
  constructor(init, captureFrom = Diagnostic2) {
    super(init.why, { cause: init.cause });
    this.code = this.name = init.code;
    this.fix = init.fix;
    this.docs = init.docs;
    this.sources = init.sources;
    this.data = init.data;
    captureStackTrace?.(this, captureFrom);
  }
  /**
  * Converts the diagnostic into a serializable structured object.
  */
  toJSON() {
    return {
      name: this.name,
      why: this.why,
      fix: this.fix,
      docs: this.docs,
      sources: this.sources,
      cause: this.cause,
      data: this.data,
      stack: this.stack
    };
  }
};
function deriveDocs(docsBase2, code) {
  return typeof docsBase2 === "string" ? `${docsBase2}/${code.toLowerCase()}` : docsBase2?.(code);
}
// @__NO_SIDE_EFFECTS__
function defineProdDiagnostics(options = {}) {
  const { docsBase: docsBase2, reporters = [] } = options;
  return new Proxy({}, { get(_target, code) {
    if (typeof code !== "string") return void 0;
    const handle = (params = {}, reporterOptions = {}) => {
      const docs = deriveDocs(docsBase2, code);
      const diagnostic = new Diagnostic({
        code,
        why: docs ?? "",
        docs,
        cause: params.cause,
        sources: params.sources
      }, handle);
      for (const reporter of reporters) reporter(diagnostic, reporterOptions);
      return diagnostic;
    };
    return handle;
  } });
}
function docsBase(code) {
  return `https://nuxt.com/docs/4.x/errors/${code.replace("NUXT_", "").toLowerCase()}`;
}
var prodReporter = (diagnostic) => {
  console.error(`[${diagnostic.name}]`);
};
var prodReporters = [prodReporter];
var appDiagnostics = /* @__PURE__ */ defineProdDiagnostics({
  docsBase,
  reporters: prodReporters
});
function _getAsyncLocalStorage() {
  return globalThis.AsyncLocalStorage || globalThis.process?.getBuiltinModule?.("node:async_hooks")?.AsyncLocalStorage;
}
var _WeakRef = globalThis.WeakRef || class StrongRef {
  #value;
  constructor(value) {
    this.#value = value;
  }
  deref() {
    return this.#value;
  }
};
function createContext(opts = {}) {
  let currentInstance;
  let isSingleton = false;
  const checkConflict = (instance) => {
    if (currentInstance && currentInstance !== instance) throw new Error("Context conflict");
  };
  let als;
  if (opts.asyncContext) {
    const _AsyncLocalStorage = opts.AsyncLocalStorage || _getAsyncLocalStorage();
    if (_AsyncLocalStorage) als = new _AsyncLocalStorage();
    else console.warn("[unctx] `AsyncLocalStorage` is not provided.");
  }
  const _wrapInstance = (instance) => als && instance !== null && typeof instance === "object" ? { __unctx_weak: new _WeakRef(instance) } : instance;
  const _unwrapInstance = (store) => store && store.__unctx_weak ? store.__unctx_weak.deref() : store;
  const _getCurrentInstance = () => {
    if (als) {
      const store = als.getStore();
      if (store !== void 0) return _unwrapInstance(store);
    }
    return currentInstance;
  };
  return {
    use: () => {
      const _instance = _getCurrentInstance();
      if (_instance === void 0) throw new Error("Context is not available");
      return _instance;
    },
    tryUse: () => {
      return _getCurrentInstance() ?? null;
    },
    set: (instance, replace) => {
      if (!replace) checkConflict(instance);
      currentInstance = instance;
      isSingleton = true;
    },
    unset: () => {
      currentInstance = void 0;
      isSingleton = false;
    },
    call: (instance, callback) => {
      checkConflict(instance);
      currentInstance = instance;
      try {
        return als ? als.run(_wrapInstance(instance), callback) : callback();
      } finally {
        if (!isSingleton) currentInstance = void 0;
      }
    },
    async callAsync(instance, callback) {
      currentInstance = instance;
      const onRestore = () => {
        currentInstance = instance;
      };
      const onLeave = () => currentInstance === instance ? onRestore : void 0;
      asyncHandlers.add(onLeave);
      try {
        const r = als ? als.run(_wrapInstance(instance), callback) : callback();
        if (!isSingleton) currentInstance = void 0;
        return await r;
      } finally {
        asyncHandlers.delete(onLeave);
      }
    }
  };
}
function createNamespace(defaultOpts = {}) {
  const contexts = {};
  return { get(key, opts = {}) {
    if (!contexts[key]) contexts[key] = createContext({
      ...defaultOpts,
      ...opts
    });
    return contexts[key];
  } };
}
var _globalThis$1 = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof global !== "undefined" ? global : {};
var globalKey = "__unctx__";
var defaultNamespace = _globalThis$1[globalKey] || (_globalThis$1[globalKey] = createNamespace());
var getContext$1 = (key, opts = {}) => defaultNamespace.get(key, opts);
var asyncHandlersKey = "__unctx_async_handlers__";
var asyncHandlers = _globalThis$1[asyncHandlersKey] || (_globalThis$1[asyncHandlersKey] = /* @__PURE__ */ new Set());
function executeAsync(function_) {
  const restores = [];
  for (const leaveHandler of asyncHandlers) {
    const restore2 = leaveHandler();
    if (restore2) restores.push(restore2);
  }
  const restore = () => {
    for (const restore2 of restores) restore2();
  };
  let awaitable = function_();
  if (awaitable && typeof awaitable === "object" && "catch" in awaitable) awaitable = awaitable.catch((error) => {
    restore();
    throw error;
  });
  return [awaitable, restore];
}
globalThis.__nuxt_app_ctx__ ||= {};
function getContext(key, opts) {
  return getContext$1(key, opts);
}
function flatHooks(configHooks, hooks = {}, parentName) {
  for (const key in configHooks) {
    const subHook = configHooks[key];
    const name = parentName ? `${parentName}:${key}` : key;
    if (typeof subHook === "object" && subHook !== null) flatHooks(subHook, hooks, name);
    else if (typeof subHook === "function") hooks[name] = subHook;
  }
  return hooks;
}
var createTask = /* @__PURE__ */ (() => {
  if (console.createTask) return console.createTask;
  const defaultTask = { run: (fn) => fn() };
  return () => defaultTask;
})();
function callHooks$1(hooks, args, startIndex, task) {
  for (let i = startIndex; i < hooks.length; i += 1) try {
    const result = task ? task.run(() => hooks[i](...args)) : hooks[i](...args);
    if (result && typeof result.then === "function") return Promise.resolve(result).then(() => callHooks$1(hooks, args, i + 1, task));
  } catch (error) {
    return Promise.reject(error);
  }
}
function serialTaskCaller(hooks, args, name) {
  if (hooks.length > 0) return callHooks$1(hooks, args, 0, createTask(name));
}
function parallelTaskCaller(hooks, args, name) {
  if (hooks.length > 0) {
    const task = createTask(name);
    return Promise.all(hooks.map((hook) => task.run(() => hook(...args))));
  }
}
function callEachWith(callbacks, arg0) {
  for (const callback of [...callbacks]) callback(arg0);
}
var Hookable = class {
  _hooks;
  _before;
  _after;
  _deprecatedHooks;
  _deprecatedMessages;
  constructor() {
    this._hooks = {};
    this._before = void 0;
    this._after = void 0;
    this._deprecatedMessages = void 0;
    this._deprecatedHooks = {};
    this.hook = this.hook.bind(this);
    this.callHook = this.callHook.bind(this);
    this.callHookWith = this.callHookWith.bind(this);
  }
  hook(name, function_, options = {}) {
    if (!name || typeof function_ !== "function") return () => {
    };
    const originalName = name;
    let dep;
    while (this._deprecatedHooks[name]) {
      dep = this._deprecatedHooks[name];
      name = dep.to;
    }
    if (dep && !options.allowDeprecated) {
      let message = dep.message;
      if (!message) message = `${originalName} hook has been deprecated` + (dep.to ? `, please use ${dep.to}` : "");
      if (!this._deprecatedMessages) this._deprecatedMessages = /* @__PURE__ */ new Set();
      if (!this._deprecatedMessages.has(message)) {
        console.warn(message);
        this._deprecatedMessages.add(message);
      }
    }
    if (!function_.name) try {
      Object.defineProperty(function_, "name", {
        get: () => "_" + name.replace(/\W+/g, "_") + "_hook_cb",
        configurable: true
      });
    } catch {
    }
    this._hooks[name] = this._hooks[name] || [];
    this._hooks[name].push(function_);
    return () => {
      if (function_) {
        this.removeHook(name, function_);
        function_ = void 0;
      }
    };
  }
  hookOnce(name, function_) {
    let _unreg;
    let _function = (...arguments_) => {
      if (typeof _unreg === "function") _unreg();
      _unreg = void 0;
      _function = void 0;
      return function_(...arguments_);
    };
    _unreg = this.hook(name, _function);
    return _unreg;
  }
  removeHook(name, function_) {
    const hooks = this._hooks[name];
    if (hooks) {
      const index = hooks.indexOf(function_);
      if (index !== -1) hooks.splice(index, 1);
      if (hooks.length === 0) this._hooks[name] = void 0;
    }
  }
  clearHook(name) {
    this._hooks[name] = void 0;
  }
  deprecateHook(name, deprecated) {
    this._deprecatedHooks[name] = typeof deprecated === "string" ? { to: deprecated } : deprecated;
    const _hooks = this._hooks[name] || [];
    this._hooks[name] = void 0;
    for (const hook of _hooks) this.hook(name, hook);
  }
  deprecateHooks(deprecatedHooks) {
    for (const name in deprecatedHooks) this.deprecateHook(name, deprecatedHooks[name]);
  }
  addHooks(configHooks) {
    const hooks = flatHooks(configHooks);
    const removeFns = Object.keys(hooks).map((key) => this.hook(key, hooks[key]));
    return () => {
      for (const unreg of removeFns) unreg();
      removeFns.length = 0;
    };
  }
  removeHooks(configHooks) {
    const hooks = flatHooks(configHooks);
    for (const key in hooks) this.removeHook(key, hooks[key]);
  }
  removeAllHooks() {
    this._hooks = {};
  }
  callHook(name, ...args) {
    return this.callHookWith(serialTaskCaller, name, args);
  }
  callHookParallel(name, ...args) {
    return this.callHookWith(parallelTaskCaller, name, args);
  }
  callHookWith(caller, name, args) {
    const event = this._before || this._after ? {
      name,
      args,
      context: {}
    } : void 0;
    if (this._before) callEachWith(this._before, event);
    const result = caller(this._hooks[name] ? [...this._hooks[name]] : [], args, name);
    if (result instanceof Promise) return result.finally(() => {
      if (this._after && event) callEachWith(this._after, event);
    });
    if (this._after && event) callEachWith(this._after, event);
    return result;
  }
  beforeEach(function_) {
    this._before = this._before || [];
    this._before.push(function_);
    return () => {
      if (this._before !== void 0) {
        const index = this._before.indexOf(function_);
        if (index !== -1) this._before.splice(index, 1);
      }
    };
  }
  afterEach(function_) {
    this._after = this._after || [];
    this._after.push(function_);
    return () => {
      if (this._after !== void 0) {
        const index = this._after.indexOf(function_);
        if (index !== -1) this._after.splice(index, 1);
      }
    };
  }
};
function createHooks() {
  return new Hookable();
}
var nuxtLinkDefaults = {
  "componentName": "NuxtLink"};
var asyncDataDefaults = { "deep": false };
function getNuxtAppCtx(id = "nuxt-app") {
  return getContext(id, { asyncContext: false });
}
var NuxtPluginIndicator = "__nuxt_plugin";
function createNuxtApp(options) {
  let hydratingCount = 0;
  const nuxtApp = {
    _id: options.id || "nuxt-app",
    _scope: effectScope(),
    provide: void 0,
    versions: {
      get nuxt() {
        return "4.6.4";
      },
      get vue() {
        return nuxtApp.vueApp.version;
      }
    },
    payload: shallowReactive({
      ...options.ssrContext?.payload || {},
      data: shallowReactive({}),
      state: reactive({}),
      once: /* @__PURE__ */ new Set(),
      _errors: shallowReactive({})
    }),
    static: { data: {} },
    runWithContext(fn) {
      if (nuxtApp._scope.active && !getCurrentScope()) return nuxtApp._scope.run(() => callWithNuxt(nuxtApp, fn));
      return callWithNuxt(nuxtApp, fn);
    },
    isHydrating: false,
    deferHydration() {
      if (!nuxtApp.isHydrating) return () => {
      };
      hydratingCount++;
      let called = false;
      return () => {
        if (called) return;
        called = true;
        hydratingCount--;
        if (hydratingCount === 0) {
          nuxtApp.isHydrating = false;
          return nuxtApp.callHook("app:suspense:resolve");
        }
      };
    },
    _asyncDataPromises: {},
    _asyncData: shallowReactive({}),
    _state: shallowReactive({}),
    _payloadRevivers: {},
    ...options
  };
  nuxtApp.payload.serverRendered = true;
  if (nuxtApp.ssrContext) {
    nuxtApp.payload.path = nuxtApp.ssrContext.url;
    nuxtApp.ssrContext.nuxt = nuxtApp;
    nuxtApp.ssrContext.payload = nuxtApp.payload;
    nuxtApp.ssrContext.config = {
      public: nuxtApp.ssrContext.runtimeConfig.public,
      app: nuxtApp.ssrContext.runtimeConfig.app
    };
  }
  nuxtApp.hooks = createHooks();
  nuxtApp.hook = nuxtApp.hooks.hook;
  {
    const runHooks = async (hooks, args) => {
      for (const hook of hooks) await nuxtApp.runWithContext(() => hook(...args));
    };
    const contextCaller = runHooks;
    nuxtApp.hooks.callHook = (name, ...args) => nuxtApp.hooks.callHookWith(contextCaller, name, args);
  }
  nuxtApp.callHook = nuxtApp.hooks.callHook;
  nuxtApp.provide = (name, value) => {
    const $name = "$" + name;
    defineGetter(nuxtApp, $name, value);
    defineGetter(nuxtApp.vueApp.config.globalProperties, $name, value);
  };
  defineGetter(nuxtApp.vueApp, "$nuxt", nuxtApp);
  defineGetter(nuxtApp.vueApp.config.globalProperties, "$nuxt", nuxtApp);
  const runtimeConfig = options.ssrContext.runtimeConfig;
  nuxtApp.provide("config", runtimeConfig);
  return nuxtApp;
}
async function applyPlugin(nuxtApp, plugin) {
  if (typeof plugin === "function") {
    const run = () => nuxtApp.runWithContext(() => plugin(nuxtApp));
    const { provide: provide2 } = await run() || {};
    if (provide2 && typeof provide2 === "object") for (const key in provide2) nuxtApp.provide(key, provide2[key]);
  }
}
async function applyPlugins(nuxtApp, plugins) {
  return applyPluginsWithDependencies(nuxtApp, plugins);
}
async function applyPluginsWithDependencies(nuxtApp, plugins) {
  const resolvedPlugins = /* @__PURE__ */ new Set();
  const unresolvedPlugins = [];
  const parallels = [];
  let error;
  let promiseDepth = 0;
  async function executePlugin(plugin) {
    const unresolvedPluginsForThisPlugin = plugin.dependsOn?.filter((name) => plugins.some((p) => p._name === name) && !resolvedPlugins.has(name)) ?? [];
    if (unresolvedPluginsForThisPlugin.length > 0) unresolvedPlugins.push([new Set(unresolvedPluginsForThisPlugin), plugin]);
    else {
      const promise = applyPlugin(nuxtApp, plugin).then(async () => {
        if (plugin._name) {
          resolvedPlugins.add(plugin._name);
          await Promise.all(unresolvedPlugins.map(async ([dependsOn, unexecutedPlugin]) => {
            if (dependsOn.has(plugin._name)) {
              dependsOn.delete(plugin._name);
              if (dependsOn.size === 0) {
                promiseDepth++;
                await executePlugin(unexecutedPlugin);
              }
            }
          }));
        }
      }).catch((e) => {
        if (!plugin.parallel && !nuxtApp.payload.error) throw e;
        error ||= e;
      });
      if (plugin.parallel) parallels.push(promise);
      else await promise;
    }
  }
  for (const plugin of plugins) await executePlugin(plugin);
  await Promise.all(parallels);
  if (promiseDepth) for (let i = 0; i < promiseDepth; i++) await Promise.all(parallels);
  if (error) throw nuxtApp.payload.error || error;
}
// @__NO_SIDE_EFFECTS__
function defineNuxtPlugin(plugin) {
  if (typeof plugin === "function") return plugin;
  const _name = plugin._name || plugin.name;
  delete plugin.name;
  return Object.assign(plugin.setup || (() => {
  }), plugin, {
    [NuxtPluginIndicator]: true,
    _name
  });
}
function callWithNuxt(nuxt, setup, args) {
  const fn = () => setup();
  const nuxtAppCtx = getNuxtAppCtx(nuxt._id);
  return nuxt.vueApp.runWithContext(() => nuxtAppCtx.callAsync(nuxt, fn));
}
function tryUseNuxtApp(id) {
  let nuxtAppInstance;
  if (hasInjectionContext()) nuxtAppInstance = getCurrentInstance()?.appContext.app.$nuxt;
  nuxtAppInstance ||= getNuxtAppCtx(id).tryUse();
  return nuxtAppInstance || null;
}
function useNuxtApp(id) {
  const nuxtAppInstance = tryUseNuxtApp(id);
  if (!nuxtAppInstance) throw appDiagnostics.NUXT_E1001();
  return nuxtAppInstance;
}
// @__NO_SIDE_EFFECTS__
function useRuntimeConfig(_event) {
  return useNuxtApp().$config;
}
function defineGetter(obj, key, val) {
  Object.defineProperty(obj, key, { get: () => val });
}
function isPlainObject$1(value) {
  if (value === null || typeof value !== "object") return false;
  const prototype = Object.getPrototypeOf(value);
  if (prototype !== null && prototype !== Object.prototype && Object.getPrototypeOf(prototype) !== null) return false;
  if (Symbol.iterator in value) return false;
  if (Symbol.toStringTag in value) return Object.prototype.toString.call(value) === "[object Module]";
  return true;
}
function _defu(baseObject, defaults, namespace = ".", merger) {
  if (!isPlainObject$1(defaults)) return _defu(baseObject, {}, namespace, merger);
  const object = { ...defaults };
  for (const key of Object.keys(baseObject)) {
    if (key === "__proto__" || key === "constructor") continue;
    const value = baseObject[key];
    if (value === null || value === void 0) continue;
    if (merger && merger(object, key, value, namespace)) continue;
    if (Array.isArray(value) && Array.isArray(object[key])) object[key] = [...value, ...object[key]];
    else if (isPlainObject$1(value) && isPlainObject$1(object[key])) object[key] = _defu(value, object[key], (namespace ? `${namespace}.` : "") + key.toString(), merger);
    else object[key] = value;
  }
  return object;
}
function createDefu(merger) {
  return (...arguments_) => arguments_.reduce((p, c) => _defu(p, c, "", merger), {});
}
var defu = createDefu();
/*!
* vue-router v5.4.0
* (c) 2026 Eduardo San Martin Morote
* @license MIT
*/
var isAbsolutePath = (path) => path.startsWith("/");
function isRouteComponent(component) {
  return typeof component === "object" || "displayName" in component || "props" in component || "__vccOpts" in component;
}
function isESModule(obj) {
  return obj.__esModule || obj[Symbol.toStringTag] === "Module" || obj.default && isRouteComponent(obj.default);
}
var assign$1 = Object.assign;
function applyToParams(fn, params) {
  const newParams = {};
  for (const key in params) {
    const value = params[key];
    newParams[key] = isArray$1(value) ? value.map(fn) : fn(value);
  }
  return newParams;
}
var noop = () => {
};
var isArray$1 = Array.isArray;
function mergeOptions(defaults, partialOptions) {
  const options = {};
  for (const key in defaults) options[key] = key in partialOptions ? partialOptions[key] : defaults[key];
  return options;
}
var NavigationFailureSymbol = /* @__PURE__ */ Symbol("");
var NavigationFailureType = /* @__PURE__ */ (function(NavigationFailureType2) {
  NavigationFailureType2[NavigationFailureType2["aborted"] = 4] = "aborted";
  NavigationFailureType2[NavigationFailureType2["cancelled"] = 8] = "cancelled";
  NavigationFailureType2[NavigationFailureType2["duplicated"] = 16] = "duplicated";
  return NavigationFailureType2;
})({});
function createRouterError(type, params) {
  return assign$1(/* @__PURE__ */ new Error(), {
    type,
    [NavigationFailureSymbol]: true
  }, params);
}
function isNavigationFailure(error, type) {
  return error instanceof Error && NavigationFailureSymbol in error && (type == null || !!(error.type & type));
}
var matchedRouteKey = /* @__PURE__ */ Symbol("");
var viewDepthKey = /* @__PURE__ */ Symbol("");
var routerKey = /* @__PURE__ */ Symbol("");
var routeLocationKey = /* @__PURE__ */ Symbol("");
var routerViewLocationKey = /* @__PURE__ */ Symbol("");
var routerViewOnRouteRenderedKey = /* @__PURE__ */ Symbol("");
function useRoute$1(_name) {
  return inject(routeLocationKey);
}
/*!
* vue-router v5.4.0
* (c) 2026 Eduardo San Martin Morote
* @license MIT
*/
var HASH_RE$2 = /#/g;
var AMPERSAND_RE$1 = /&/g;
var SLASH_RE$1 = /\//g;
var EQUAL_RE$1 = /=/g;
var IM_RE$1 = /\?/g;
var PLUS_RE$1 = /\+/g;
var ENC_BRACKET_OPEN_RE$1 = /%5B/g;
var ENC_BRACKET_CLOSE_RE$1 = /%5D/g;
var ENC_CARET_RE$1 = /%5E/g;
var ENC_BACKTICK_RE$1 = /%60/g;
var ENC_CURLY_OPEN_RE = /%7B/g;
var ENC_PIPE_RE$2 = /%7C/g;
var ENC_CURLY_CLOSE_RE = /%7D/g;
var ENC_SPACE_RE$1 = /%20/g;
function commonEncode(text) {
  return text == null ? "" : encodeURI("" + text).replace(ENC_PIPE_RE$2, "|").replace(ENC_BRACKET_OPEN_RE$1, "[").replace(ENC_BRACKET_CLOSE_RE$1, "]");
}
function encodeHash(text) {
  return commonEncode(text).replace(ENC_CURLY_OPEN_RE, "{").replace(ENC_CURLY_CLOSE_RE, "}").replace(ENC_CARET_RE$1, "^");
}
function encodeQueryValue$1(text) {
  return commonEncode(text).replace(PLUS_RE$1, "%2B").replace(ENC_SPACE_RE$1, "+").replace(HASH_RE$2, "%23").replace(AMPERSAND_RE$1, "%26").replace(ENC_BACKTICK_RE$1, "`").replace(ENC_CURLY_OPEN_RE, "{").replace(ENC_CURLY_CLOSE_RE, "}").replace(ENC_CARET_RE$1, "^");
}
function encodeQueryKey$1(text) {
  return encodeQueryValue$1(text).replace(EQUAL_RE$1, "%3D");
}
function encodePath$1(text) {
  return commonEncode(text).replace(HASH_RE$2, "%23").replace(IM_RE$1, "%3F");
}
function encodeParam$1(text) {
  return encodePath$1(text).replace(SLASH_RE$1, "%2F");
}
function decode$3(text) {
  if (text == null) return null;
  try {
    return decodeURIComponent("" + text);
  } catch {
  }
  return "" + text;
}
var TRAILING_SLASH_RE$1 = /\/$/;
var removeTrailingSlash = (path) => path.replace(TRAILING_SLASH_RE$1, "");
function parseURL$1(parseQuery2, location, currentLocation = "/") {
  let path, query = {}, searchString = "", hash = "";
  const hashPos = location.indexOf("#");
  let searchPos = location.indexOf("?");
  searchPos = hashPos >= 0 && searchPos > hashPos ? -1 : searchPos;
  if (searchPos >= 0) {
    path = location.slice(0, searchPos);
    searchString = location.slice(searchPos, hashPos > 0 ? hashPos : location.length);
    query = parseQuery2(searchString.slice(1));
  }
  if (hashPos >= 0) {
    path = path || location.slice(0, hashPos);
    hash = location.slice(hashPos, location.length);
  }
  path = resolveRelativePath(path != null ? path : location, currentLocation);
  return {
    fullPath: path + searchString + hash,
    path,
    query,
    hash: decode$3(hash)
  };
}
function stringifyURL(stringifyQuery2, location) {
  const query = location.query ? stringifyQuery2(location.query) : "";
  return location.path + (query && "?") + query + (location.hash || "");
}
function isSameRouteLocation(stringifyQuery2, a, b) {
  const aLastIndex = a.matched.length - 1;
  const bLastIndex = b.matched.length - 1;
  return aLastIndex > -1 && aLastIndex === bLastIndex && isSameRouteRecord$1(a.matched[aLastIndex], b.matched[bLastIndex]) && isSameRouteLocationParams$1(a.params, b.params) && stringifyQuery2(a.query) === stringifyQuery2(b.query) && a.hash === b.hash;
}
function isSameRouteRecord$1(a, b) {
  return (a.aliasOf || a) === (b.aliasOf || b);
}
function isSameRouteLocationParams$1(a, b) {
  if (Object.keys(a).length !== Object.keys(b).length) return false;
  for (var key in a) if (!isSameRouteLocationParamsValue(a[key], b[key])) return false;
  return true;
}
function isSameRouteLocationParamsValue(a, b) {
  return isArray$1(a) ? isEquivalentArray$1(a, b) : isArray$1(b) ? isEquivalentArray$1(b, a) : (a && a.valueOf()) === (b && b.valueOf());
}
function isEquivalentArray$1(a, b) {
  return isArray$1(b) ? a.length === b.length && a.every((value, i) => value === b[i]) : a.length === 1 && a[0] === b;
}
function resolveRelativePath(to, from) {
  if (isAbsolutePath(to)) return to;
  if (!to) return from;
  const fromSegments = from.split("/");
  const toSegments = to.split("/");
  const lastToSegment = toSegments[toSegments.length - 1];
  if (lastToSegment === ".." || lastToSegment === ".") toSegments.push("");
  let position = fromSegments.length - 1;
  let toPosition;
  let segment;
  for (toPosition = 0; toPosition < toSegments.length; toPosition++) {
    segment = toSegments[toPosition];
    if (segment === ".") continue;
    if (segment === "..") {
      if (position > 1) position--;
    } else break;
  }
  return fromSegments.slice(0, position).join("/") + "/" + toSegments.slice(toPosition).join("/");
}
var START_LOCATION_NORMALIZED = {
  path: "/",
  name: void 0,
  params: {},
  query: {},
  hash: "",
  fullPath: "/",
  matched: [],
  meta: {},
  redirectedFrom: void 0
};
function normalizeBase(base) {
  if (!base) base = "/";
  if (base[0] !== "/" && base[0] !== "#") base = "/" + base;
  return removeTrailingSlash(base);
}
var BEFORE_HASH_RE = /^[^#]+#/;
function createHref(base, location) {
  return base.replace(BEFORE_HASH_RE, "#") + location;
}
function isRouteLocation(route) {
  return typeof route === "string" || route && typeof route === "object";
}
function isRouteName(name) {
  return typeof name === "string" || typeof name === "symbol";
}
function parseQuery$1(search) {
  const query = {};
  if (search === "" || search === "?") return query;
  const searchParams = (search[0] === "?" ? search.slice(1) : search).split("&");
  for (let i = 0; i < searchParams.length; ++i) {
    const searchParam = searchParams[i].replace(PLUS_RE$1, " ");
    const eqPos = searchParam.indexOf("=");
    const key = decode$3(eqPos < 0 ? searchParam : searchParam.slice(0, eqPos));
    const value = eqPos < 0 ? null : decode$3(searchParam.slice(eqPos + 1));
    if (key in query) {
      let currentValue = query[key];
      if (!isArray$1(currentValue)) currentValue = query[key] = [currentValue];
      currentValue.push(value);
    } else query[key] = value;
  }
  return query;
}
function stringifyQuery$1(query) {
  let search = "";
  for (let key in query) {
    const value = query[key];
    key = encodeQueryKey$1(key);
    if (value == null) {
      if (value !== void 0) search += (search.length ? "&" : "") + key;
      continue;
    }
    (isArray$1(value) ? value.map((v) => v && encodeQueryValue$1(v)) : [value && encodeQueryValue$1(value)]).forEach((value2) => {
      if (value2 !== void 0) {
        search += (search.length ? "&" : "") + key;
        if (value2 != null) search += "=" + value2;
      }
    });
  }
  return search;
}
function normalizeQuery(query) {
  const normalizedQuery = {};
  for (const key in query) {
    const value = query[key];
    if (value !== void 0) normalizedQuery[key] = isArray$1(value) ? value.map((v) => v == null ? null : "" + v) : value == null ? value : "" + value;
  }
  return normalizedQuery;
}
function useCallbacks() {
  let handlers = [];
  function add(handler) {
    handlers.push(handler);
    return () => {
      const i = handlers.indexOf(handler);
      if (i > -1) handlers.splice(i, 1);
    };
  }
  function reset() {
    handlers = [];
  }
  return {
    add,
    list: () => handlers.slice(),
    reset
  };
}
function registerGuard(activeRecordRef, name, guard) {
  const record = activeRecordRef.value;
  if (!record) return;
  record[name].add(guard);
}
function onBeforeRouteLeave(leaveGuard) {
  registerGuard(inject(matchedRouteKey, {}), "leaveGuards", leaveGuard);
}
function onBeforeRouteUpdate(updateGuard) {
  registerGuard(inject(matchedRouteKey, {}), "updateGuards", updateGuard);
}
function guardToPromiseFn(guard, to, from, record, name, runWithContext = (fn) => fn()) {
  const enterCallbackArray = record && (record.enterCallbacks[name] = record.enterCallbacks[name] || []);
  return () => new Promise((resolve, reject) => {
    const next = (valid) => {
      if (valid === false) reject(createRouterError(4, {
        from,
        to
      }));
      else if (valid instanceof Error) reject(valid);
      else if (isRouteLocation(valid)) reject(createRouterError(2, {
        from: to,
        to: valid
      }));
      else {
        if (enterCallbackArray && record.enterCallbacks[name] === enterCallbackArray && typeof valid === "function") enterCallbackArray.push(valid);
        resolve();
      }
    };
    const guardReturn = runWithContext(() => guard.call(record && record.instances[name], to, from, next));
    let guardCall = Promise.resolve(guardReturn);
    if (guard.length < 3) guardCall = guardCall.then(next);
    guardCall.catch((err) => reject(err));
  });
}
function extractComponentsGuards(matched, guardType, to, from, runWithContext = (fn) => fn()) {
  const guards = [];
  for (const record of matched) for (const name in record.components) {
    let rawComponent = record.components[name];
    if (guardType !== "beforeRouteEnter" && !record.instances[name]) continue;
    if (isRouteComponent(rawComponent)) {
      const guard = (rawComponent.__vccOpts || rawComponent)[guardType];
      guard && guards.push(guardToPromiseFn(guard, to, from, record, name, runWithContext));
    } else {
      let componentPromise = rawComponent();
      guards.push(() => componentPromise.then((resolved) => {
        if (!resolved) throw new Error(`Couldn't resolve component "${name}" at "${record.path}"`);
        const resolvedComponent = isESModule(resolved) ? resolved.default : resolved;
        record.mods[name] = resolved;
        record.components[name] = resolvedComponent;
        const guard = (resolvedComponent.__vccOpts || resolvedComponent)[guardType];
        return guard && guardToPromiseFn(guard, to, from, record, name, runWithContext)();
      }));
    }
  }
  return guards;
}
function extractChangingRecords(to, from) {
  const leavingRecords = [];
  const updatingRecords = [];
  const enteringRecords = [];
  const len = Math.max(from.matched.length, to.matched.length);
  for (let i = 0; i < len; i++) {
    const recordFrom = from.matched[i];
    if (recordFrom) {
      if (to.matched.find((record) => isSameRouteRecord$1(record, recordFrom))) updatingRecords.push(recordFrom);
      else leavingRecords.push(recordFrom);
    }
    const recordTo = to.matched[i];
    if (recordTo) {
      if (!from.matched.find((record) => isSameRouteRecord$1(record, recordTo))) enteringRecords.push(recordTo);
    }
  }
  return [
    leavingRecords,
    updatingRecords,
    enteringRecords
  ];
}
var MAX_VFOR_LENGTH = 1e4;
function vforBound(source) {
  if (typeof source !== "number" || source <= 1e4) return source;
  return MAX_VFOR_LENGTH;
}
var _wrapInTransition = (props, children) => {
  return { default: () => children.default?.() };
};
var ROUTE_KEY_PARENTHESES_RE$1 = /(:\w+)\([^)]+\)/g;
var ROUTE_KEY_SYMBOLS_RE$1 = /(:\w+)[?+*]/g;
var ROUTE_KEY_NORMAL_RE$1 = /:\w+/g;
function generateRouteKey$1(route) {
  const source = route?.meta.key ?? route.path.replace(ROUTE_KEY_PARENTHESES_RE$1, "$1").replace(ROUTE_KEY_SYMBOLS_RE$1, "$1").replace(ROUTE_KEY_NORMAL_RE$1, (r) => route.params[r.slice(1)]?.toString() || "");
  return typeof source === "function" ? source(route) : source;
}
function isChangingPage(to, from) {
  if (to === from || from === START_LOCATION_NORMALIZED) return false;
  if (generateRouteKey$1(to) !== generateRouteKey$1(from)) return true;
  if (to.matched.every((comp, index) => comp.components && comp.components.default === from.matched[index]?.components?.default)) return false;
  return true;
}
var VALID_TAG_RE = /^[a-z][a-z0-9-]*$/i;
function sanitizeTag(tag, fallback) {
  return tag && VALID_TAG_RE.test(tag) ? tag : fallback;
}
function toArray$3(value) {
  return Array.isArray(value) ? value : [value];
}
function _mergeTransitionProps(routeProps) {
  const _props = [];
  for (const prop of routeProps) {
    if (!prop) continue;
    _props.push({
      ...prop,
      onAfterLeave: prop.onAfterLeave ? toArray$3(prop.onAfterLeave) : void 0,
      onBeforeLeave: prop.onBeforeLeave ? toArray$3(prop.onBeforeLeave) : void 0
    });
  }
  return defu(..._props);
}
function _startTransition(nuxtApp) {
  nuxtApp["~transitionPromise"] ||= new Promise((resolve) => {
    nuxtApp["~transitionFinish"] = resolve;
  });
}
function _finishTransition(nuxtApp) {
  nuxtApp["~transitionFinish"]?.();
  delete nuxtApp["~transitionFinish"];
  delete nuxtApp["~transitionPromise"];
}
var unheadDiagnostics = /* @__PURE__ */ defineProdDiagnostics({
  docsBase,
  reporters: prodReporters
});
function defineHeadPlugin(plugin, key) {
  return plugin;
}
var MetaTagsArrayable = /* @__PURE__ */ new Set([
  "theme-color",
  "google-site-verification",
  "author",
  "og:locale:alternate",
  "og:image",
  "og:video",
  "og:audio",
  "article:author",
  "article:tag",
  "book:author",
  "book:tag",
  "twitter:image"
]);
// @__NO_SIDE_EFFECTS__
function isUnsafeKey(key) {
  return key === "__proto__" || key === "constructor" || key === "prototype";
}
var META_NAMESPACES = ["twitter", "fediverse"];
var PROPERTY_NAMESPACES = [
  "og",
  "book",
  "article",
  "profile",
  "fb",
  "payment"
];
var MEDIA_KEYS = [
  "ogImage",
  "ogVideo",
  "ogAudio",
  "twitterImage"
];
var HTTP_EQUIV_KEYS = [
  "contentType",
  "defaultStyle",
  "xUaCompatible"
];
var META_ALIASES = {
  articleExpirationTime: "article:expiration_time",
  articleModifiedTime: "article:modified_time",
  articlePublishedTime: "article:published_time",
  bookReleaseDate: "book:release_date",
  fbAppId: "fb:app_id",
  ogAudioSecureUrl: "og:audio:secure_url",
  ogAudioUrl: "og:audio",
  ogImageSecureUrl: "og:image:secure_url",
  ogImageUrl: "og:image",
  ogSiteName: "og:site_name",
  ogVideoSecureUrl: "og:video:secure_url",
  ogVideoUrl: "og:video",
  paymentExpiresAt: "payment:expires_at",
  paymentSuccessUrl: "payment:success_url",
  profileFirstName: "profile:first_name",
  profileLastName: "profile:last_name",
  profileUsername: "profile:username",
  msapplicationConfig: "msapplication-Config",
  msapplicationTileColor: "msapplication-TileColor",
  msapplicationTileImage: "msapplication-TileImage"
};
var CAPS_RE = /([A-Z])/g;
var OG_TWITTER_RE = /^(?:og|twitter)/;
var MetaPackingSchema = {
  appleItunesApp: { unpack: {
    entrySeparator: ", ",
    resolve: ({ key, value }) => `${fixKeyCase(key)}=${value}`
  } },
  refresh: {
    metaKey: "http-equiv",
    unpack: {
      entrySeparator: ";",
      resolve: ({ key, value }) => key === "seconds" ? `${value}` : void 0
    }
  },
  robots: { unpack: {
    entrySeparator: ", ",
    resolve: ({ key, value }) => typeof value === "boolean" ? fixKeyCase(key) : `${fixKeyCase(key)}:${value}`
  } },
  contentSecurityPolicy: {
    metaKey: "http-equiv",
    unpack: {
      entrySeparator: "; ",
      resolve: ({ key, value }) => `${fixKeyCase(key)} ${value}`
    }
  },
  charset: {}
};
function fixKeyCase(key) {
  const updated = key.replace(CAPS_RE, "-$1").toLowerCase();
  const prefixIndex = updated.indexOf("-");
  return prefixIndex === -1 ? updated : META_NAMESPACES.includes(updated.slice(0, prefixIndex)) || PROPERTY_NAMESPACES.includes(updated.slice(0, prefixIndex)) ? key.replace(CAPS_RE, ":$1").toLowerCase() : updated;
}
function sanitizeObject(input) {
  return Object.fromEntries(Object.entries(input).filter(([k, v]) => String(v) !== "false" && k));
}
function normalizeRobotsDirectives(input) {
  if (input.index !== false && input.follow !== false) return input;
  const value = { ...input };
  if (value.index === false) {
    delete value.index;
    if (value.noindex === void 0) value.noindex = true;
  }
  if (value.follow === false) {
    delete value.follow;
    if (value.nofollow === void 0) value.nofollow = true;
  }
  return value;
}
function transformObject(obj) {
  return Array.isArray(obj) ? obj.map(transformObject) : !obj || typeof obj !== "object" ? obj : Object.fromEntries(Object.entries(obj).map(([k, v]) => [fixKeyCase(k), transformObject(v)]));
}
function unpackToString(value, options = {}) {
  const { entrySeparator = "", keyValueSeparator = "", wrapValue, resolve } = options;
  return Object.entries(value).map(([key, val]) => {
    if (resolve) {
      const resolved = resolve({
        key,
        value: val
      });
      if (resolved !== void 0) return resolved;
    }
    const processedVal = typeof val === "object" ? unpackToString(val, options) : typeof val === "number" ? val.toString() : typeof val === "string" && wrapValue ? `${wrapValue}${val.replace(new RegExp(wrapValue, "g"), `\\${wrapValue}`)}${wrapValue}` : val;
    return `${key}${keyValueSeparator}${processedVal}`;
  }).join(entrySeparator);
}
function handleObjectEntry(key, value) {
  const sanitizedValue = sanitizeObject(value);
  const fixedKey = fixKeyCase(key);
  const attr = resolveMetaKeyType(fixedKey);
  if (!MetaTagsArrayable.has(fixedKey)) return [{
    [attr]: fixedKey,
    ...sanitizedValue
  }];
  return unpackMeta(Object.fromEntries(Object.entries(sanitizedValue).map(([k, v]) => [`${key}${k === "url" ? "" : `${k[0].toUpperCase()}${k.slice(1)}`}`, v])) || {}).sort((a, b) => (a[attr]?.length || 0) - (b[attr]?.length || 0));
}
function resolveMetaKeyType(key) {
  if (MetaPackingSchema[key]?.metaKey === "http-equiv" || HTTP_EQUIV_KEYS.includes(key)) return "http-equiv";
  const fixed = fixKeyCase(key);
  const colonIndex = fixed.indexOf(":");
  return colonIndex === -1 ? "name" : PROPERTY_NAMESPACES.includes(fixed.slice(0, colonIndex)) ? "property" : "name";
}
function resolveMetaKeyValue(key) {
  return META_ALIASES[key] || fixKeyCase(key);
}
function resolvePackedMetaObjectValue(value, key) {
  if (key === "refresh") return `${value.seconds};url=${value.url}`;
  return unpackToString(transformObject(value), {
    keyValueSeparator: "=",
    entrySeparator: ", ",
    resolve: ({ value: value2, key: key2 }) => value2 === null ? "" : typeof value2 === "boolean" ? key2 : void 0,
    ...MetaPackingSchema[key]?.unpack
  });
}
function unpackMeta(input) {
  const extras = [];
  const primitives = {};
  for (const [key, value] of Object.entries(input)) {
    if (Array.isArray(value)) {
      if (key === "themeColor") {
        value.forEach((v) => {
          if (typeof v === "object" && v !== null) extras.push({
            name: "theme-color",
            ...v
          });
        });
        continue;
      }
      for (const v of value) if (typeof v === "object" && v !== null) {
        const urlProps = [];
        const otherProps = [];
        for (const [propKey, propValue] of Object.entries(v)) {
          const meta2 = unpackMeta({ [`${key}${propKey === "url" ? "" : `:${propKey}`}`]: propValue });
          (propKey === "url" ? urlProps : otherProps).push(...meta2);
        }
        extras.push(...urlProps, ...otherProps);
      } else extras.push(...typeof v === "string" ? unpackMeta({ [key]: v }) : handleObjectEntry(key, v));
      continue;
    }
    if (typeof value === "object" && value) {
      if (MEDIA_KEYS.includes(key)) {
        const prefix = key.startsWith("twitter") ? "twitter" : "og";
        const type = key.replace(OG_TWITTER_RE, "").toLowerCase();
        const metaKey = prefix === "twitter" ? "name" : "property";
        if (value.url) extras.push({
          [metaKey]: `${prefix}:${type}`,
          content: value.url
        });
        if (value.secureUrl) extras.push({
          [metaKey]: `${prefix}:${type}:secure_url`,
          content: value.secureUrl
        });
        for (const [propKey, propValue] of Object.entries(value)) if (propKey !== "url" && propKey !== "secureUrl") extras.push({
          [metaKey]: `${prefix}:${type}:${propKey}`,
          content: propValue
        });
      } else if (MetaTagsArrayable.has(fixKeyCase(key))) extras.push(...handleObjectEntry(key, value));
      else primitives[key] = sanitizeObject(key === "robots" ? normalizeRobotsDirectives(value) : value);
    } else primitives[key] = value;
  }
  const meta = Object.entries(primitives).map(([key, value]) => {
    if (key === "charset") return { charset: value === null ? "_null" : value };
    const metaKey = resolveMetaKeyType(key);
    const keyValue = resolveMetaKeyValue(key);
    const processedValue = value === null ? "_null" : typeof value === "object" ? resolvePackedMetaObjectValue(value, key) : typeof value === "number" ? value.toString() : value;
    return metaKey === "http-equiv" ? {
      "http-equiv": keyValue,
      "content": processedValue
    } : {
      [metaKey]: keyValue,
      content: processedValue
    };
  });
  return [...extras, ...meta].map((m) => !("content" in m) ? m : m.content === "_null" ? {
    ...m,
    content: null
  } : m);
}
var FlatMetaPlugin = /* @__PURE__ */ defineHeadPlugin({
  key: "flatMeta",
  hooks: { "entries:normalize": (ctx) => {
    let hasFlatMeta = false;
    const tags = [];
    const tagsToAdd = [];
    for (const t of ctx.tags) {
      if (t.tag !== "_flatMeta") {
        tags.push(t);
        continue;
      }
      hasFlatMeta = true;
      for (const props of unpackMeta(t.props)) tagsToAdd.push({
        ...t,
        tag: "meta",
        props
      });
    }
    if (!hasFlatMeta) return;
    for (const tag of tagsToAdd) tags.push(tag);
    ctx.tags = tags;
  } }
});
function walkResolver(val, resolve, key) {
  if (key === "_resolver") return val;
  if (typeof val === "function" && (!key || key !== "titleTemplate" && !key.startsWith("on"))) val = val();
  const v = resolve ? resolve(key, val) : val;
  if (Array.isArray(v)) {
    let out;
    for (let i = 0; i < v.length; i++) {
      const r = walkResolver(v[i], resolve);
      if (out) out[i] = r;
      else if (r !== v[i]) {
        out = v.slice(0, i);
        out[i] = r;
      }
    }
    return out || v;
  }
  if (v?.constructor === Object) {
    let next;
    for (const k in v) {
      const unsafe = /* @__PURE__ */ isUnsafeKey(k);
      const r = unsafe ? void 0 : walkResolver(v[k], resolve, k);
      if (!next && (unsafe || r !== v[k])) {
        next = {};
        for (const pk in v) {
          if (pk === k) break;
          next[pk] = v[pk];
        }
      }
      if (next && !unsafe) next[k] = r;
    }
    return next || v;
  }
  return v;
}
var hasOwnProperty$1 = Object.prototype.hasOwnProperty;
function hasOwn$1(object, key) {
  return hasOwnProperty$1.call(object, key);
}
var headSymbol = "usehead";
// @__NO_SIDE_EFFECTS__
function injectHead$1() {
  if (hasInjectionContext()) {
    const instance = inject(headSymbol);
    if (instance) return instance;
  }
  throw new Error("useHead() was called without provide context, ensure you call it through the setup() function.");
}
var VueResolver = /* @__PURE__ */ Object.assign((_, value) => isRef(value) ? toValue(value) : value, { _static: true });
function useHead$1(input, options = {}) {
  const head = options.head || /* @__PURE__ */ injectHead$1();
  return head.ssr ? head.push(input || {}, options) : clientUseHead(head, input, options);
}
function clientUseHead(head, input, options = {}) {
  const scope = getCurrentScope();
  if (scope && !scope.active) return {
    patch() {
    },
    dispose() {
    },
    _i: -1
  };
  const deactivated = ref(false);
  if (options.onRendered && scope) {
    const _onRendered = options.onRendered;
    options = {
      ...options,
      onRendered: (ctx) => scope.run(() => _onRendered(ctx))
    };
  }
  let entry;
  watchEffect(() => {
    const i = deactivated.value ? {} : walkResolver(input, VueResolver);
    if (entry) entry.patch(i);
    else entry = head.push(i, options);
  });
  if (getCurrentInstance()) ; else if (scope) onScopeDispose(() => entry.dispose());
  return entry;
}
function normalizeSeoMetaInput(input) {
  if (input._flatMeta) return input;
  const meta = {};
  for (const key in input) {
    if (!hasOwn$1(input, key) || key === "title" || key === "titleTemplate") continue;
    meta[key] = input[key];
  }
  return {
    title: input.title,
    titleTemplate: input.titleTemplate,
    _flatMeta: meta
  };
}
function useSeoMeta$1(input = {}, options = {}) {
  (options.head || /* @__PURE__ */ injectHead$1()).use(FlatMetaPlugin);
  const entry = useHead$1(normalizeSeoMetaInput(input), options);
  const corePatch = entry.patch;
  if (!entry.__patched) {
    entry.patch = (input2) => corePatch(normalizeSeoMetaInput(input2));
    entry.__patched = true;
  }
  return entry;
}
function injectHead(nuxtApp) {
  const nuxt = nuxtApp || useNuxtApp();
  return nuxt.ssrContext?.head || nuxt.runWithContext(() => {
    if (hasInjectionContext()) {
      const head = inject("usehead");
      if (!head) throw unheadDiagnostics.NUXT_E6001();
      return head;
    }
  });
}
function useHead(input, options = {}) {
  return useHead$1(input, {
    head: options.head || injectHead(options.nuxt),
    ...options
  });
}
function useSeoMeta(input, options = {}) {
  return useSeoMeta$1(input, {
    head: options.head || injectHead(options.nuxt),
    ...options
  });
}
var ServerPlaceholder = defineComponent({
  name: "ServerPlaceholder",
  render() {
    return createElementBlock("div");
  }
});
var clientOnlySymbol = /* @__PURE__ */ Symbol.for("nuxt:client-only");
var ClientOnly = defineComponent({
  name: "ClientOnly",
  inheritAttrs: false,
  props: [
    "fallback",
    "placeholder",
    "placeholderTag",
    "fallbackTag"
  ],
  setup(props, { slots, attrs }) {
    const mounted = shallowRef(false);
    const vm = getCurrentInstance();
    if (vm) vm._nuxtClientOnly = true;
    provide(clientOnlySymbol, true);
    return () => {
      if (mounted.value) {
        const vnodes = slots.default?.();
        if (vnodes && vnodes.length === 1 && true) return [cloneVNode(vnodes[0], attrs)];
        return vnodes;
      }
      const slot = slots.fallback || slots.placeholder;
      if (slot) return h(slot);
      const fallbackStr = props.fallback || props.placeholder || "";
      const fallbackTag = sanitizeTag(props.fallbackTag || props.placeholderTag, "span");
      return createElementBlock(fallbackTag, attrs, fallbackStr);
    };
  }
});

var HASH_RE$1 = /#/g;
var AMPERSAND_RE = /&/g;
var SLASH_RE = /\//g;
var EQUAL_RE = /=/g;
var IM_RE = /\?/g;
var PLUS_RE = /\+/g;
var ENC_CARET_RE = /%5e/gi;
var ENC_BACKTICK_RE = /%60/gi;
var ENC_PIPE_RE$1 = /%7c/gi;
var ENC_SPACE_RE = /%20/gi;
var ENC_SLASH_RE = /%2f/gi;
var ENC_ENC_SLASH_RE$1 = /%252f/gi;
function encode(text) {
  return encodeURI("" + text).replace(ENC_PIPE_RE$1, "|");
}
function encodeQueryValue(input) {
  return encode(typeof input === "string" ? input : JSON.stringify(input)).replace(PLUS_RE, "%2B").replace(ENC_SPACE_RE, "+").replace(HASH_RE$1, "%23").replace(AMPERSAND_RE, "%26").replace(ENC_BACKTICK_RE, "`").replace(ENC_CARET_RE, "^").replace(SLASH_RE, "%2F");
}
function encodeQueryKey(text) {
  return encodeQueryValue(text).replace(EQUAL_RE, "%3D");
}
function encodePath(text) {
  return encode(text).replace(HASH_RE$1, "%23").replace(IM_RE, "%3F").replace(ENC_ENC_SLASH_RE$1, "%2F").replace(AMPERSAND_RE, "%26").replace(PLUS_RE, "%2B");
}
function encodeParam(text) {
  return encodePath(text).replace(SLASH_RE, "%2F");
}
function decode$1(text = "") {
  try {
    return decodeURIComponent("" + text);
  } catch {
    return "" + text;
  }
}
function decodePath(text) {
  return decode$1(text.replace(ENC_SLASH_RE, "%252F"));
}
function decodeQueryKey(text) {
  return decode$1(text.replace(PLUS_RE, " "));
}
function decodeQueryValue(text) {
  return decode$1(text.replace(PLUS_RE, " "));
}
function parseQuery(parametersString = "") {
  const object = /* @__PURE__ */ Object.create(null);
  if (parametersString[0] === "?") parametersString = parametersString.slice(1);
  for (const parameter of parametersString.split("&")) {
    const s = parameter.match(/([^=]+)=?(.*)/) || [];
    if (s.length < 2) continue;
    const key = decodeQueryKey(s[1]);
    if (key === "__proto__" || key === "constructor") continue;
    const value = decodeQueryValue(s[2] || "");
    if (object[key] === void 0) object[key] = value;
    else if (Array.isArray(object[key])) object[key].push(value);
    else object[key] = [object[key], value];
  }
  return object;
}
function encodeQueryItem(key, value) {
  if (typeof value === "number" || typeof value === "boolean") value = String(value);
  if (!value) return encodeQueryKey(key);
  if (Array.isArray(value)) return value.map((_value) => `${encodeQueryKey(key)}=${encodeQueryValue(_value)}`).join("&");
  return `${encodeQueryKey(key)}=${encodeQueryValue(value)}`;
}
function stringifyQuery(query) {
  return Object.keys(query).filter((k) => query[k] !== void 0).map((k) => encodeQueryItem(k, query[k])).filter(Boolean).join("&");
}
var PROTOCOL_STRICT_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{1,2})/;
var PROTOCOL_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{2})?/;
var PROTOCOL_RELATIVE_REGEX = /^([/\\]\s*){2,}[^/\\]/;
var PROTOCOL_SCRIPT_RE = /^[\s\0]*(blob|data|javascript|vbscript):$/i;
var TRAILING_SLASH_RE = /\/$|\/\?|\/#/;
var JOIN_LEADING_SLASH_RE = /^\.?\//;
function hasProtocol(inputString, opts = {}) {
  if (typeof opts === "boolean") opts = { acceptRelative: opts };
  if (opts.strict) return PROTOCOL_STRICT_REGEX.test(inputString);
  return PROTOCOL_REGEX.test(inputString) || (opts.acceptRelative ? PROTOCOL_RELATIVE_REGEX.test(inputString) : false);
}
function isScriptProtocol(protocol) {
  return !!protocol && PROTOCOL_SCRIPT_RE.test(protocol);
}
function hasTrailingSlash(input = "", respectQueryAndFragment) {
  if (!respectQueryAndFragment) return input.endsWith("/");
  return TRAILING_SLASH_RE.test(input);
}
function withoutTrailingSlash(input = "", respectQueryAndFragment) {
  if (!respectQueryAndFragment) return (hasTrailingSlash(input) ? input.slice(0, -1) : input) || "/";
  if (!hasTrailingSlash(input, true)) return input || "/";
  let path = input;
  let fragment = "";
  const fragmentIndex = input.indexOf("#");
  if (fragmentIndex !== -1) {
    path = input.slice(0, fragmentIndex);
    fragment = input.slice(fragmentIndex);
  }
  const [s0, ...s] = path.split("?");
  return ((s0.endsWith("/") ? s0.slice(0, -1) : s0) || "/") + (s.length > 0 ? `?${s.join("?")}` : "") + fragment;
}
function withTrailingSlash(input = "", respectQueryAndFragment) {
  if (!respectQueryAndFragment) return input.endsWith("/") ? input : input + "/";
  if (hasTrailingSlash(input, true)) return input || "/";
  let path = input;
  let fragment = "";
  const fragmentIndex = input.indexOf("#");
  if (fragmentIndex !== -1) {
    path = input.slice(0, fragmentIndex);
    fragment = input.slice(fragmentIndex);
    if (!path) return fragment;
  }
  const [s0, ...s] = path.split("?");
  return s0 + "/" + (s.length > 0 ? `?${s.join("?")}` : "") + fragment;
}
function hasLeadingSlash(input = "") {
  return input.startsWith("/");
}
function withLeadingSlash(input = "") {
  return hasLeadingSlash(input) ? input : "/" + input;
}
function withBase(input, base) {
  if (isEmptyURL(base) || hasProtocol(input)) return input;
  const _base = withoutTrailingSlash(base);
  if (input.startsWith(_base)) {
    const nextChar = input[_base.length];
    if (!nextChar || nextChar === "/" || nextChar === "?") return input;
  }
  return joinURL(_base, input);
}
function withQuery(input, query) {
  const parsed = parseURL(input);
  parsed.search = stringifyQuery({
    ...parseQuery(parsed.search),
    ...query
  });
  return stringifyParsedURL(parsed);
}
function isEmptyURL(url) {
  return !url || url === "/";
}
function isNonEmptyURL(url) {
  return url && url !== "/";
}
function joinURL(base, ...input) {
  let url = base || "";
  for (const segment of input.filter((url2) => isNonEmptyURL(url2))) if (url) {
    const _segment = segment.replace(JOIN_LEADING_SLASH_RE, "");
    url = withTrailingSlash(url) + _segment;
  } else url = segment;
  return url;
}
var protocolRelative = /* @__PURE__ */ Symbol.for("ufo:protocolRelative");
function parseURL(input = "", defaultProto) {
  const _specialProtoMatch = input.match(/^[\s\0]*(blob:|data:|javascript:|vbscript:)(.*)/i);
  if (_specialProtoMatch) {
    const [, _proto, _pathname = ""] = _specialProtoMatch;
    return {
      protocol: _proto.toLowerCase(),
      pathname: _pathname,
      href: _proto + _pathname,
      auth: "",
      host: "",
      search: "",
      hash: ""
    };
  }
  if (!hasProtocol(input, { acceptRelative: true })) return defaultProto ? parseURL(defaultProto + input) : parsePath(input);
  const [, protocol = "", auth, hostAndPath = ""] = input.replace(/\\/g, "/").match(/^[\s\0]*([\w+.-]{2,}:)?\/\/([^/@]+@)?(.*)/) || [];
  let [, host = "", path = ""] = hostAndPath.match(/([^#/?]*)(.*)?/) || [];
  if (protocol === "file:") path = path.replace(/\/(?=[A-Za-z]:)/, "");
  const { pathname, search, hash } = parsePath(path);
  return {
    protocol: protocol.toLowerCase(),
    auth: auth ? auth.slice(0, Math.max(0, auth.length - 1)) : "",
    host,
    pathname,
    search,
    hash,
    [protocolRelative]: !protocol
  };
}
function parsePath(input = "") {
  const [pathname = "", search = "", hash = ""] = (input.match(/([^#?]*)(\?[^#]*)?(#.*)?/) || []).splice(1);
  return {
    pathname,
    search,
    hash
  };
}
function stringifyParsedURL(parsed) {
  const pathname = parsed.pathname || "";
  const search = parsed.search ? (parsed.search.startsWith("?") ? "" : "?") + parsed.search : "";
  const hash = parsed.hash || "";
  const auth = parsed.auth ? parsed.auth + "@" : "";
  const host = parsed.host || "";
  return (parsed.protocol || parsed[protocolRelative] ? (parsed.protocol || "") + "//" : "") + auth + host + pathname + search + hash;
}
var NullObject$1 = /* @__PURE__ */ (() => {
  const C = function() {
  };
  C.prototype = /* @__PURE__ */ Object.create(null);
  return C;
})();
function parse$2(str, options) {
  if (typeof str !== "string") throw new TypeError("argument str must be a string");
  const obj = new NullObject$1();
  const opt = {};
  const dec = opt.decode || decode$2;
  let index = 0;
  while (index < str.length) {
    const eqIdx = str.indexOf("=", index);
    if (eqIdx === -1) break;
    let endIdx = str.indexOf(";", index);
    if (endIdx === -1) endIdx = str.length;
    else if (endIdx < eqIdx) {
      index = str.lastIndexOf(";", eqIdx - 1) + 1;
      continue;
    }
    const key = str.slice(index, eqIdx).trim();
    if (opt?.filter && !opt?.filter(key)) {
      index = endIdx + 1;
      continue;
    }
    if (void 0 === obj[key]) {
      let val = str.slice(eqIdx + 1, endIdx).trim();
      if (val.codePointAt(0) === 34) val = val.slice(1, -1);
      obj[key] = tryDecode(val, dec);
    }
    index = endIdx + 1;
  }
  return obj;
}
function decode$2(str) {
  return str.includes("%") ? decodeURIComponent(str) : str;
}
function tryDecode(str, decode2) {
  try {
    return decode2(str);
  } catch {
    return str;
  }
}
var fieldContentRegExp = /^[\u0009\u0020-\u007E\u0080-\u00FF]+$/;
function serialize$1(name, value, options) {
  const opt = options || {};
  const enc = opt.encode || encodeURIComponent;
  if (typeof enc !== "function") throw new TypeError("option encode is invalid");
  if (!fieldContentRegExp.test(name)) throw new TypeError("argument name is invalid");
  const encodedValue = enc(value);
  if (encodedValue && !fieldContentRegExp.test(encodedValue)) throw new TypeError("argument val is invalid");
  let str = name + "=" + encodedValue;
  if (void 0 !== opt.maxAge && opt.maxAge !== null) {
    const maxAge = opt.maxAge - 0;
    if (Number.isNaN(maxAge) || !Number.isFinite(maxAge)) throw new TypeError("option maxAge is invalid");
    str += "; Max-Age=" + Math.floor(maxAge);
  }
  if (opt.domain) {
    if (!fieldContentRegExp.test(opt.domain)) throw new TypeError("option domain is invalid");
    str += "; Domain=" + opt.domain;
  }
  if (opt.path) {
    if (!fieldContentRegExp.test(opt.path)) throw new TypeError("option path is invalid");
    str += "; Path=" + opt.path;
  }
  if (opt.expires) {
    if (!isDate$1(opt.expires) || Number.isNaN(opt.expires.valueOf())) throw new TypeError("option expires is invalid");
    str += "; Expires=" + opt.expires.toUTCString();
  }
  if (opt.httpOnly) str += "; HttpOnly";
  if (opt.secure) str += "; Secure";
  if (opt.priority) switch (typeof opt.priority === "string" ? opt.priority.toLowerCase() : opt.priority) {
    case "low":
      str += "; Priority=Low";
      break;
    case "medium":
      str += "; Priority=Medium";
      break;
    case "high":
      str += "; Priority=High";
      break;
    default:
      throw new TypeError("option priority is invalid");
  }
  if (opt.sameSite) switch (typeof opt.sameSite === "string" ? opt.sameSite.toLowerCase() : opt.sameSite) {
    case true:
      str += "; SameSite=Strict";
      break;
    case "lax":
      str += "; SameSite=Lax";
      break;
    case "strict":
      str += "; SameSite=Strict";
      break;
    case "none":
      str += "; SameSite=None";
      break;
    default:
      throw new TypeError("option sameSite is invalid");
  }
  if (opt.partitioned) str += "; Partitioned";
  return str;
}
function isDate$1(val) {
  return Object.prototype.toString.call(val) === "[object Date]" || val instanceof Date;
}
function parseSetCookie$1(setCookieValue, options) {
  const parts = (setCookieValue || "").split(";").filter((str) => typeof str === "string" && !!str.trim());
  const parsed = _parseNameValuePair(parts.shift() || "");
  const name = parsed.name;
  let value = parsed.value;
  try {
    value = options?.decode === false ? value : (options?.decode || decodeURIComponent)(value);
  } catch {
  }
  const cookie = {
    name,
    value
  };
  for (const part of parts) {
    const sides = part.split("=");
    const partKey = (sides.shift() || "").trimStart().toLowerCase();
    const partValue = sides.join("=");
    switch (partKey) {
      case "expires":
        cookie.expires = new Date(partValue);
        break;
      case "max-age":
        cookie.maxAge = Number.parseInt(partValue, 10);
        break;
      case "secure":
        cookie.secure = true;
        break;
      case "httponly":
        cookie.httpOnly = true;
        break;
      case "samesite":
        cookie.sameSite = partValue;
        break;
      default:
        cookie[partKey] = partValue;
    }
  }
  return cookie;
}
function _parseNameValuePair(nameValuePairStr) {
  let name = "";
  let value = "";
  const nameValueArr = nameValuePairStr.split("=");
  if (nameValueArr.length > 1) {
    name = nameValueArr.shift();
    value = nameValueArr.join("=");
  } else value = nameValuePairStr;
  return {
    name,
    value
  };
}
function hasProp(obj, prop) {
  try {
    return prop in obj;
  } catch {
    return false;
  }
}
var H3Error = class extends Error {
  static __h3_error__ = true;
  statusCode = 500;
  fatal = false;
  unhandled = false;
  statusMessage;
  data;
  cause;
  constructor(message, opts = {}) {
    super(message, opts);
    if (opts.cause && !this.cause) this.cause = opts.cause;
  }
  toJSON() {
    const obj = {
      message: this.message,
      statusCode: sanitizeStatusCode(this.statusCode, 500)
    };
    if (this.statusMessage) obj.statusMessage = sanitizeStatusMessage(this.statusMessage);
    if (this.data !== void 0) obj.data = this.data;
    return obj;
  }
};
function createError$1(input) {
  if (typeof input === "string") return new H3Error(input);
  if (isError(input)) return input;
  const err = new H3Error(input.message ?? input.statusMessage ?? "", { cause: input.cause || input });
  if (hasProp(input, "stack")) try {
    Object.defineProperty(err, "stack", { get() {
      return input.stack;
    } });
  } catch {
    try {
      err.stack = input.stack;
    } catch {
    }
  }
  if (input.data) err.data = input.data;
  if (input.statusCode) err.statusCode = sanitizeStatusCode(input.statusCode, err.statusCode);
  else if (input.status) err.statusCode = sanitizeStatusCode(input.status, err.statusCode);
  if (input.statusMessage) err.statusMessage = input.statusMessage;
  else if (input.statusText) err.statusMessage = input.statusText;
  if (err.statusMessage) {
    const originalMessage = err.statusMessage;
    if (sanitizeStatusMessage(err.statusMessage) !== originalMessage) console.warn("[h3] Please prefer using `message` for longer error messages instead of `statusMessage`. In the future, `statusMessage` will be sanitized by default.");
  }
  if (input.fatal !== void 0) err.fatal = input.fatal;
  if (input.unhandled !== void 0) err.unhandled = input.unhandled;
  return err;
}
function isError(input) {
  return input?.constructor?.__h3_error__ === true;
}
function getRequestHeaders(event) {
  const _headers = {};
  for (const key in event.node.req.headers) {
    const val = event.node.req.headers[key];
    _headers[key] = Array.isArray(val) ? val.filter(Boolean).join(", ") : val;
  }
  return _headers;
}
function getRequestHeader(event, name) {
  return getRequestHeaders(event)[name.toLowerCase()];
}
function getRequestHost$1(event, opts = {}) {
  if (opts.xForwardedHost) {
    const xForwardedHost = (event.node.req.headers["x-forwarded-host"] || "").split(",").shift()?.trim();
    if (xForwardedHost) return xForwardedHost;
  }
  return event.node.req.headers.host || "localhost";
}
function getRequestProtocol(event, opts = {}) {
  if (opts.xForwardedProto !== false && event.node.req.headers["x-forwarded-proto"] === "https") return "https";
  return event.node.req.connection?.encrypted ? "https" : "http";
}
function getRequestURL(event, opts = {}) {
  const host = getRequestHost$1(event, opts);
  const protocol = getRequestProtocol(event, opts);
  const path = (event.node.req.originalUrl || event.path).replace(/^[/\\]+/g, "/");
  return new URL(path, `${protocol}://${host}`);
}
var DISALLOWED_STATUS_CHARS = /[^\u0009\u0020-\u007E]/g;
function sanitizeStatusMessage(statusMessage = "") {
  return statusMessage.replace(DISALLOWED_STATUS_CHARS, "");
}
function sanitizeStatusCode(statusCode, defaultStatusCode = 200) {
  if (!statusCode) return defaultStatusCode;
  if (typeof statusCode === "string") statusCode = Number.parseInt(statusCode, 10);
  if (statusCode < 100 || statusCode > 999) return defaultStatusCode;
  return statusCode;
}
function getDistinctCookieKey(name, opts) {
  return [
    name,
    opts.domain || "",
    opts.path || "/"
  ].join(";");
}
function parseCookies(event) {
  return parse$2(event.node.req.headers.cookie || "");
}
function getCookie(event, name) {
  return parseCookies(event)[name];
}
function setCookie(event, name, value, serializeOptions = {}) {
  if (!serializeOptions.path) serializeOptions = {
    path: "/",
    ...serializeOptions
  };
  const newCookie = serialize$1(name, value, serializeOptions);
  const currentCookies = splitCookiesString(event.node.res.getHeader("set-cookie"));
  if (currentCookies.length === 0) {
    event.node.res.setHeader("set-cookie", newCookie);
    return;
  }
  const newCookieKey = getDistinctCookieKey(name, serializeOptions);
  event.node.res.removeHeader("set-cookie");
  for (const cookie of currentCookies) {
    const parsed = parseSetCookie$1(cookie);
    if (getDistinctCookieKey(parsed.name, parsed) === newCookieKey) continue;
    event.node.res.appendHeader("set-cookie", cookie);
  }
  event.node.res.appendHeader("set-cookie", newCookie);
}
function deleteCookie(event, name, serializeOptions) {
  setCookie(event, name, "", {
    ...serializeOptions,
    maxAge: 0
  });
}
function splitCookiesString(cookiesString) {
  if (Array.isArray(cookiesString)) return cookiesString.flatMap((c) => splitCookiesString(c));
  if (typeof cookiesString !== "string") return [];
  const cookiesStrings = [];
  let pos = 0;
  let start;
  let ch;
  let lastComma;
  let nextStart;
  let cookiesSeparatorFound;
  const skipWhitespace = () => {
    while (pos < cookiesString.length && /\s/.test(cookiesString.charAt(pos))) pos += 1;
    return pos < cookiesString.length;
  };
  const notSpecialChar = () => {
    ch = cookiesString.charAt(pos);
    return ch !== "=" && ch !== ";" && ch !== ",";
  };
  while (pos < cookiesString.length) {
    start = pos;
    cookiesSeparatorFound = false;
    while (skipWhitespace()) {
      ch = cookiesString.charAt(pos);
      if (ch === ",") {
        lastComma = pos;
        pos += 1;
        skipWhitespace();
        nextStart = pos;
        while (pos < cookiesString.length && notSpecialChar()) pos += 1;
        if (pos < cookiesString.length && cookiesString.charAt(pos) === "=") {
          cookiesSeparatorFound = true;
          pos = nextStart;
          cookiesStrings.push(cookiesString.slice(start, lastComma));
          start = pos;
        } else pos = lastComma + 1;
      } else pos += 1;
    }
    if (!cookiesSeparatorFound || pos >= cookiesString.length) cookiesStrings.push(cookiesString.slice(start));
  }
  return cookiesStrings;
}
function setResponseStatus(event, code, text) {
  if (code) event.node.res.statusCode = sanitizeStatusCode(code, event.node.res.statusCode);
}
function getResponseHeader(event, name) {
  return event.node.res.getHeader(name);
}
function setResponseHeader(event, name, value) {
  event.node.res.setHeader(name, value);
}
var NUXT_ERROR_SIGNATURE = "__nuxt_error";
var isNuxtError = (error) => !!error && typeof error === "object" && "__nuxt_error" in error;
var createError = (error) => {
  if (isNuxtError(error)) return error;
  if (typeof error !== "string" && error?.statusText) error.message ??= error.statusText;
  const nuxtError = createError$1(error ?? {});
  Object.defineProperty(nuxtError, NUXT_ERROR_SIGNATURE, {
    value: true,
    configurable: false,
    writable: false
  });
  Object.defineProperty(nuxtError, "status", {
    get: () => nuxtError.statusCode,
    configurable: true
  });
  Object.defineProperty(nuxtError, "statusText", {
    get: () => nuxtError.statusMessage,
    configurable: true
  });
  return nuxtError;
};
function isHTTPError(value) {
  return value instanceof Error && value.constructor?.__h3_error__ === true;
}
function createErrorFromThrown(thrown, context) {
  const error = createError(thrown);
  if (error !== thrown && !isHTTPError(thrown)) error.unhandled = true;
  return error;
}
var PROBE_BASE_A = "https://a.invalid/probe/";
var PROBE_BASE_B = "https://b.invalid/probe/";
function parseAnchorURL(value, base = PROBE_BASE_A) {
  try {
    return new URL(value, base);
  } catch {
    return null;
  }
}
function resolvesWithoutBase(value) {
  const resolved = parseAnchorURL(value);
  return !!resolved && resolved.href === parseAnchorURL(value, PROBE_BASE_B)?.href;
}
function isRootedPath(value) {
  if (value[0] !== "/" || value[1] === "/" || value[1] === "\\") return false;
  return value[1] !== "	" && value[1] !== "\n" && value[1] !== "\r" || !resolvesWithoutBase(value);
}
function isAbsoluteHref(value) {
  return !!value && !isRootedPath(value) && resolvesWithoutBase(value);
}
function getScriptProtocol(value) {
  if (!value || isRootedPath(value)) return null;
  let resolved = parseAnchorURL(value.replace(/[\u0000-\u001F\u007F\s]+/g, ""));
  while (resolved?.protocol === "view-source:") resolved = parseAnchorURL(resolved.pathname);
  if (!resolved) return "";
  return isScriptProtocol(resolved.protocol) ? resolved.protocol : null;
}
function sanitizeAnchorHref(value) {
  return getScriptProtocol(value) === null ? value : null;
}
function toArray$2(value) {
  return Array.isArray(value) ? value : [value];
}
var LayoutMetaSymbol = /* @__PURE__ */ Symbol("layout-meta");
var LayoutSymbol = /* @__PURE__ */ Symbol("layout");
var PageRouteSymbol = /* @__PURE__ */ Symbol("route");
var navigationDiagnostics = /* @__PURE__ */ defineProdDiagnostics({
  docsBase,
  reporters: prodReporters
});
var useRouter = (() => {
  return useNuxtApp()?.$router;
});
function getParentScope(scope) {
  const internal = scope;
  return internal.parent ?? internal.subs?.sub;
}
function isScopeWithinInstance(instance) {
  const instanceScope = instance.scope;
  let scope = getCurrentScope();
  while (scope) {
    if (scope === instanceScope) return true;
    scope = getParentScope(scope);
  }
  return false;
}
var useRoute = (() => {
  if (hasInjectionContext()) {
    const instance = getCurrentInstance();
    if (!instance || isScopeWithinInstance(instance)) return inject(PageRouteSymbol, useNuxtApp()._route);
  }
  return useNuxtApp()._route;
});
// @__NO_SIDE_EFFECTS__
function defineNuxtRouteMiddleware(middleware) {
  return middleware;
}
var isProcessingMiddleware = () => {
  try {
    if (useNuxtApp()._processingMiddleware) return true;
  } catch {
    return false;
  }
  return false;
};
var HTML_ATTR_UNSAFE_RE = /[&"'<>]/g;
var HTML_ATTR_ENCODE_MAP = {
  "&": "&amp;",
  '"': "&quot;",
  "'": "&#x27;",
  "<": "&lt;",
  ">": "&gt;"
};
function encodeForHtmlAttr(value) {
  return value.replace(HTML_ATTR_UNSAFE_RE, (c) => HTML_ATTR_ENCODE_MAP[c]);
}
function navigateTo(to, options) {
  to ||= "/";
  const toPath = typeof to === "string" ? to : "path" in to ? resolveRouteObject(to) : useRouter().resolve(to).href;
  const isExternalHost = isAbsoluteHref(toPath);
  const isExternal = options?.external || isExternalHost;
  if (isExternal) {
    if (!options?.external) throw navigationDiagnostics.NUXT_E2001({ toPath });
    const protocol = getScriptProtocol(toPath);
    if (protocol !== null) throw navigationDiagnostics.NUXT_E2002({
      toPath,
      protocol
    });
  }
  const inMiddleware = isProcessingMiddleware();
  const router = useRouter();
  const nuxtApp = useNuxtApp();
  if (nuxtApp.ssrContext) {
    const fullPath = typeof to === "string" || isExternal ? toPath : router.resolve(to).fullPath || "/";
    const location = isExternal ? toPath : joinURL((/* @__PURE__ */ useRuntimeConfig()).app.baseURL, fullPath);
    const redirect = async function(response) {
      await nuxtApp.callHook("app:redirected");
      const encodedHeader = encodeURL(location, isExternalHost);
      const encodedLoc = encodeForHtmlAttr(encodedHeader);
      nuxtApp.ssrContext["~renderResponse"] = {
        statusCode: sanitizeStatusCode(options?.redirectCode || 302, 302),
        body: `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${encodedLoc}"></head></html>`,
        headers: { location: encodedHeader }
      };
      return response;
    };
    if (!isExternal && inMiddleware) {
      let expectedPath = fullPath;
      if (typeof to === "string" && toPath.includes("?")) {
        const target = router.resolve(to);
        expectedPath = router.resolve({
          path: target.path,
          query: target.query,
          hash: target.hash
        }).fullPath || "/";
      }
      router.afterEach((final) => final.fullPath === expectedPath ? redirect(false) : void 0);
      return to;
    }
    return redirect(!inMiddleware ? void 0 : false);
  }
  if (isExternal) {
    nuxtApp._cookieWriters?.forEach((write) => write());
    (void 0).addEventListener("pagehide", (event) => {
      if (!event.persisted) nuxtApp._scope.stop();
    }, { once: true });
    if (options?.replace) (void 0).replace(toPath);
    else (void 0).href = toPath;
    if (inMiddleware) {
      if (!nuxtApp.isHydrating) return false;
      return new Promise(() => {
      });
    }
    return Promise.resolve();
  }
  const encodedTo = typeof to === "string" ? encodeRoutePath(to) : to;
  return options?.replace ? router.replace(encodedTo) : router.push(encodedTo);
}
function resolveRouteObject(to) {
  return withQuery(to.path || "", to.query || {}) + (to.hash || "");
}
function encodeURL(location, isExternalHost = false) {
  const url = new URL(location, "http://localhost");
  if (!isExternalHost) return url.pathname.replace(/^\/{2,}/, "/") + url.search + url.hash;
  if (location.startsWith("//")) return url.toString().replace(url.protocol, "");
  return url.toString();
}
function encodeRoutePath(url) {
  const parsed = parseURL(url);
  return encodeVueRouterPath(decodePath(parsed.pathname)) + parsed.search + parsed.hash;
}
var ENC_PIPE_RE = /%7C/g;
var ENC_BRACKET_OPEN_RE = /%5B/g;
var ENC_BRACKET_CLOSE_RE = /%5D/g;
var ENC_ENC_SLASH_RE = /%252F/gi;
var HASH_RE = /#/g;
var QUESTION_MARK_RE = /\?/g;
function encodeVueRouterPath(value) {
  return encodeURI(value).replace(ENC_PIPE_RE, "|").replace(ENC_BRACKET_OPEN_RE, "[").replace(ENC_BRACKET_CLOSE_RE, "]").replace(HASH_RE, "%23").replace(QUESTION_MARK_RE, "%3F").replace(ENC_ENC_SLASH_RE, "%2F");
}
var useError = /* @__NO_SIDE_EFFECTS__ */ () => toRef(useNuxtApp().payload, "error");
var showError = (error) => {
  const nuxtError = createError(error);
  try {
    const error2 = /* @__PURE__ */ useError();
    error2.value ||= nuxtError;
  } catch {
    throw nuxtError;
  }
  return nuxtError;
};
var _showErrorUnlessCrawler = async (nuxtApp, error) => {
  await nuxtApp.runWithContext(() => showError(createErrorFromThrown(error)));
};
var clearError = async (options = {}) => {
  const nuxtApp = useNuxtApp();
  const error = /* @__PURE__ */ useError();
  nuxtApp.callHook("app:error:cleared", options);
  if (options.redirect) await useRouter().replace(options.redirect);
  error.value = void 0;
};

var __defProp = Object.defineProperty;
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod), cb = null), mod.exports);
var __exportAll = (all, no_symbols) => {
  let target = {};
  for (var name in all) __defProp(target, name, {
    get: all[name],
    enumerable: true
  });
  __defProp(target, Symbol.toStringTag, { value: "Module" });
  return target;
};
var __require = /* @__PURE__ */ (() => createRequire(globalThis._importMeta_.url))();
var t = Object.defineProperty;
var o$1 = (e, l) => t(e, "name", {
  value: l,
  configurable: true
});
var n$1 = typeof globalThis < "u" ? globalThis : typeof global < "u" ? global : typeof self < "u" ? self : {};
function f(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
o$1(f, "getDefaultExportFromCjs");
var Os = Object.defineProperty;
var fi = (i) => {
  throw TypeError(i);
};
var n$2 = (i, o2) => Os(i, "name", {
  value: o2,
  configurable: true
});
var ci = (i, o2, a) => o2.has(i) || fi("Cannot " + a);
var O = (i, o2, a) => (ci(i, o2, "read from private field"), a ? a.call(i) : o2.get(i));
var be = (i, o2, a) => o2.has(i) ? fi("Cannot add the same private member more than once") : o2 instanceof WeakSet ? o2.add(i) : o2.set(i, a);
var X = (i, o2, a, f2) => (ci(i, o2, "write to private field"), o2.set(i, a), a);
var ve;
var zt;
var bt;
var Cr;
var ze;
var It;
var Ft;
var mt;
var ee;
var yt;
var He;
var Ve;
var gt;
function Us(i) {
  if (!/^data:/i.test(i)) throw new TypeError('`uri` does not appear to be a Data URI (must begin with "data:")');
  i = i.replace(/\r?\n/g, "");
  const o2 = i.indexOf(",");
  if (o2 === -1 || o2 <= 4) throw new TypeError("malformed data: URI");
  const a = i.substring(5, o2).split(";");
  let f2 = "", l = false;
  const p = a[0] || "text/plain";
  let h = p;
  for (let A = 1; A < a.length; A++) a[A] === "base64" ? l = true : a[A] && (h += `;${a[A]}`, a[A].indexOf("charset=") === 0 && (f2 = a[A].substring(8)));
  !a[0] && !f2.length && (h += ";charset=US-ASCII", f2 = "US-ASCII");
  const S = l ? "base64" : "ascii", v = unescape(i.substring(o2 + 1)), w = Buffer.from(v, S);
  return w.type = p, w.typeFull = h, w.charset = f2, w;
}
n$2(Us, "dataUriToBuffer");
var pi = {};
var kt = { exports: {} };
/**
* @license
* web-streams-polyfill v3.3.3
* Copyright 2024 Mattias Buelens, Diwank Singh Tomer and other contributors.
* This code is released under the MIT license.
* SPDX-License-Identifier: MIT
*/
var xs = kt.exports;
var bi;
function Ns() {
  return bi || (bi = 1, (function(i, o2) {
    (function(a, f2) {
      f2(o2);
    })(xs, function(a) {
      function f2() {
      }
      n$2(f2, "noop");
      function l(e) {
        return typeof e == "object" && e !== null || typeof e == "function";
      }
      n$2(l, "typeIsObject");
      const p = f2;
      function h(e, t2) {
        try {
          Object.defineProperty(e, "name", {
            value: t2,
            configurable: true
          });
        } catch {
        }
      }
      n$2(h, "setFunctionName");
      const S = Promise, v = Promise.prototype.then, w = Promise.reject.bind(S);
      function A(e) {
        return new S(e);
      }
      n$2(A, "newPromise");
      function T(e) {
        return A((t2) => t2(e));
      }
      n$2(T, "promiseResolvedWith");
      function b(e) {
        return w(e);
      }
      n$2(b, "promiseRejectedWith");
      function q(e, t2, r) {
        return v.call(e, t2, r);
      }
      n$2(q, "PerformPromiseThen");
      function g(e, t2, r) {
        q(q(e, t2, r), void 0, p);
      }
      n$2(g, "uponPromise");
      function V(e, t2) {
        g(e, t2);
      }
      n$2(V, "uponFulfillment");
      function I(e, t2) {
        g(e, void 0, t2);
      }
      n$2(I, "uponRejection");
      function F(e, t2, r) {
        return q(e, t2, r);
      }
      n$2(F, "transformPromiseWith");
      function Q(e) {
        q(e, void 0, p);
      }
      n$2(Q, "setPromiseIsHandledToTrue");
      let ge = n$2((e) => {
        if (typeof queueMicrotask == "function") ge = queueMicrotask;
        else {
          const t2 = T(void 0);
          ge = n$2((r) => q(t2, r), "_queueMicrotask");
        }
        return ge(e);
      }, "_queueMicrotask");
      function z(e, t2, r) {
        if (typeof e != "function") throw new TypeError("Argument is not a function");
        return Function.prototype.apply.call(e, t2, r);
      }
      n$2(z, "reflectCall");
      function j(e, t2, r) {
        try {
          return T(z(e, t2, r));
        } catch (s) {
          return b(s);
        }
      }
      n$2(j, "promiseCall");
      const U = 16384, bn = class bn {
        constructor() {
          this._cursor = 0, this._size = 0, this._front = {
            _elements: [],
            _next: void 0
          }, this._back = this._front, this._cursor = 0, this._size = 0;
        }
        get length() {
          return this._size;
        }
        push(t2) {
          const r = this._back;
          let s = r;
          r._elements.length === 16383 && (s = {
            _elements: [],
            _next: void 0
          }), r._elements.push(t2), s !== r && (this._back = s, r._next = s), ++this._size;
        }
        shift() {
          const t2 = this._front;
          let r = t2;
          const s = this._cursor;
          let u = s + 1;
          const c = t2._elements, d = c[s];
          return u === U && (r = t2._next, u = 0), --this._size, this._cursor = u, t2 !== r && (this._front = r), c[s] = void 0, d;
        }
        forEach(t2) {
          let r = this._cursor, s = this._front, u = s._elements;
          for (; (r !== u.length || s._next !== void 0) && !(r === u.length && (s = s._next, u = s._elements, r = 0, u.length === 0)); ) t2(u[r]), ++r;
        }
        peek() {
          const t2 = this._front, r = this._cursor;
          return t2._elements[r];
        }
      };
      n$2(bn, "SimpleQueue");
      let D = bn;
      const jt = /* @__PURE__ */ Symbol("[[AbortSteps]]"), Qn = /* @__PURE__ */ Symbol("[[ErrorSteps]]"), Ar = /* @__PURE__ */ Symbol("[[CancelSteps]]"), Br = /* @__PURE__ */ Symbol("[[PullSteps]]"), kr = /* @__PURE__ */ Symbol("[[ReleaseSteps]]");
      function Yn(e, t2) {
        e._ownerReadableStream = t2, t2._reader = e, t2._state === "readable" ? qr(e) : t2._state === "closed" ? xi(e) : Gn(e, t2._storedError);
      }
      n$2(Yn, "ReadableStreamReaderGenericInitialize");
      function Wr(e, t2) {
        const r = e._ownerReadableStream;
        return ie(r, t2);
      }
      n$2(Wr, "ReadableStreamReaderGenericCancel");
      function _e(e) {
        const t2 = e._ownerReadableStream;
        t2._state === "readable" ? Or(e, /* @__PURE__ */ new TypeError("Reader was released and can no longer be used to monitor the stream's closedness")) : Ni(e, /* @__PURE__ */ new TypeError("Reader was released and can no longer be used to monitor the stream's closedness")), t2._readableStreamController[kr](), t2._reader = void 0, e._ownerReadableStream = void 0;
      }
      n$2(_e, "ReadableStreamReaderGenericRelease");
      function Lt(e) {
        return /* @__PURE__ */ new TypeError("Cannot " + e + " a stream using a released reader");
      }
      n$2(Lt, "readerLockException");
      function qr(e) {
        e._closedPromise = A((t2, r) => {
          e._closedPromise_resolve = t2, e._closedPromise_reject = r;
        });
      }
      n$2(qr, "defaultReaderClosedPromiseInitialize");
      function Gn(e, t2) {
        qr(e), Or(e, t2);
      }
      n$2(Gn, "defaultReaderClosedPromiseInitializeAsRejected");
      function xi(e) {
        qr(e), Zn(e);
      }
      n$2(xi, "defaultReaderClosedPromiseInitializeAsResolved");
      function Or(e, t2) {
        e._closedPromise_reject !== void 0 && (Q(e._closedPromise), e._closedPromise_reject(t2), e._closedPromise_resolve = void 0, e._closedPromise_reject = void 0);
      }
      n$2(Or, "defaultReaderClosedPromiseReject");
      function Ni(e, t2) {
        Gn(e, t2);
      }
      n$2(Ni, "defaultReaderClosedPromiseResetToRejected");
      function Zn(e) {
        e._closedPromise_resolve !== void 0 && (e._closedPromise_resolve(void 0), e._closedPromise_resolve = void 0, e._closedPromise_reject = void 0);
      }
      n$2(Zn, "defaultReaderClosedPromiseResolve");
      const Kn = Number.isFinite || function(e) {
        return typeof e == "number" && isFinite(e);
      }, Hi = Math.trunc || function(e) {
        return e < 0 ? Math.ceil(e) : Math.floor(e);
      };
      function Vi(e) {
        return typeof e == "object" || typeof e == "function";
      }
      n$2(Vi, "isDictionary");
      function ue(e, t2) {
        if (e !== void 0 && !Vi(e)) throw new TypeError(`${t2} is not an object.`);
      }
      n$2(ue, "assertDictionary");
      function Z(e, t2) {
        if (typeof e != "function") throw new TypeError(`${t2} is not a function.`);
      }
      n$2(Z, "assertFunction");
      function Qi(e) {
        return typeof e == "object" && e !== null || typeof e == "function";
      }
      n$2(Qi, "isObject");
      function Jn(e, t2) {
        if (!Qi(e)) throw new TypeError(`${t2} is not an object.`);
      }
      n$2(Jn, "assertObject");
      function Se(e, t2, r) {
        if (e === void 0) throw new TypeError(`Parameter ${t2} is required in '${r}'.`);
      }
      n$2(Se, "assertRequiredArgument");
      function zr(e, t2, r) {
        if (e === void 0) throw new TypeError(`${t2} is required in '${r}'.`);
      }
      n$2(zr, "assertRequiredField");
      function Ir(e) {
        return Number(e);
      }
      n$2(Ir, "convertUnrestrictedDouble");
      function Xn(e) {
        return e === 0 ? 0 : e;
      }
      n$2(Xn, "censorNegativeZero");
      function Yi(e) {
        return Xn(Hi(e));
      }
      n$2(Yi, "integerPart");
      function Fr(e, t2) {
        const s = Number.MAX_SAFE_INTEGER;
        let u = Number(e);
        if (u = Xn(u), !Kn(u)) throw new TypeError(`${t2} is not a finite number`);
        if (u = Yi(u), u < 0 || u > s) throw new TypeError(`${t2} is outside the accepted range of 0 to ${s}, inclusive`);
        return !Kn(u) || u === 0 ? 0 : u;
      }
      n$2(Fr, "convertUnsignedLongLongWithEnforceRange");
      function jr(e, t2) {
        if (!We(e)) throw new TypeError(`${t2} is not a ReadableStream.`);
      }
      n$2(jr, "assertReadableStream");
      function Qe(e) {
        return new fe(e);
      }
      n$2(Qe, "AcquireReadableStreamDefaultReader");
      function eo(e, t2) {
        e._reader._readRequests.push(t2);
      }
      n$2(eo, "ReadableStreamAddReadRequest");
      function Lr(e, t2, r) {
        const u = e._reader._readRequests.shift();
        r ? u._closeSteps() : u._chunkSteps(t2);
      }
      n$2(Lr, "ReadableStreamFulfillReadRequest");
      function $t(e) {
        return e._reader._readRequests.length;
      }
      n$2($t, "ReadableStreamGetNumReadRequests");
      function to(e) {
        const t2 = e._reader;
        return !(t2 === void 0 || !Ee(t2));
      }
      n$2(to, "ReadableStreamHasDefaultReader");
      const mn = class mn {
        constructor(t2) {
          if (Se(t2, 1, "ReadableStreamDefaultReader"), jr(t2, "First parameter"), qe(t2)) throw new TypeError("This stream has already been locked for exclusive reading by another reader");
          Yn(this, t2), this._readRequests = new D();
        }
        get closed() {
          return Ee(this) ? this._closedPromise : b(Dt("closed"));
        }
        cancel(t2 = void 0) {
          return Ee(this) ? this._ownerReadableStream === void 0 ? b(Lt("cancel")) : Wr(this, t2) : b(Dt("cancel"));
        }
        read() {
          if (!Ee(this)) return b(Dt("read"));
          if (this._ownerReadableStream === void 0) return b(Lt("read from"));
          let t2, r;
          const s = A((c, d) => {
            t2 = c, r = d;
          });
          return _t(this, {
            _chunkSteps: n$2((c) => t2({
              value: c,
              done: false
            }), "_chunkSteps"),
            _closeSteps: n$2(() => t2({
              value: void 0,
              done: true
            }), "_closeSteps"),
            _errorSteps: n$2((c) => r(c), "_errorSteps")
          }), s;
        }
        releaseLock() {
          if (!Ee(this)) throw Dt("releaseLock");
          this._ownerReadableStream !== void 0 && Gi(this);
        }
      };
      n$2(mn, "ReadableStreamDefaultReader");
      let fe = mn;
      Object.defineProperties(fe.prototype, {
        cancel: { enumerable: true },
        read: { enumerable: true },
        releaseLock: { enumerable: true },
        closed: { enumerable: true }
      }), h(fe.prototype.cancel, "cancel"), h(fe.prototype.read, "read"), h(fe.prototype.releaseLock, "releaseLock"), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(fe.prototype, Symbol.toStringTag, {
        value: "ReadableStreamDefaultReader",
        configurable: true
      });
      function Ee(e) {
        return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_readRequests") ? false : e instanceof fe;
      }
      n$2(Ee, "IsReadableStreamDefaultReader");
      function _t(e, t2) {
        const r = e._ownerReadableStream;
        r._disturbed = true, r._state === "closed" ? t2._closeSteps() : r._state === "errored" ? t2._errorSteps(r._storedError) : r._readableStreamController[Br](t2);
      }
      n$2(_t, "ReadableStreamDefaultReaderRead");
      function Gi(e) {
        _e(e);
        ro(e, /* @__PURE__ */ new TypeError("Reader was released"));
      }
      n$2(Gi, "ReadableStreamDefaultReaderRelease");
      function ro(e, t2) {
        const r = e._readRequests;
        e._readRequests = new D(), r.forEach((s) => {
          s._errorSteps(t2);
        });
      }
      n$2(ro, "ReadableStreamDefaultReaderErrorReadRequests");
      function Dt(e) {
        return /* @__PURE__ */ new TypeError(`ReadableStreamDefaultReader.prototype.${e} can only be used on a ReadableStreamDefaultReader`);
      }
      n$2(Dt, "defaultReaderBrandCheckException");
      const Zi = Object.getPrototypeOf(Object.getPrototypeOf(async function* () {
      }).prototype), yn = class yn {
        constructor(t2, r) {
          this._ongoingPromise = void 0, this._isFinished = false, this._reader = t2, this._preventCancel = r;
        }
        next() {
          const t2 = n$2(() => this._nextSteps(), "nextSteps");
          return this._ongoingPromise = this._ongoingPromise ? F(this._ongoingPromise, t2, t2) : t2(), this._ongoingPromise;
        }
        return(t2) {
          const r = n$2(() => this._returnSteps(t2), "returnSteps");
          return this._ongoingPromise ? F(this._ongoingPromise, r, r) : r();
        }
        _nextSteps() {
          if (this._isFinished) return Promise.resolve({
            value: void 0,
            done: true
          });
          const t2 = this._reader;
          let r, s;
          const u = A((d, m) => {
            r = d, s = m;
          });
          return _t(t2, {
            _chunkSteps: n$2((d) => {
              this._ongoingPromise = void 0, ge(() => r({
                value: d,
                done: false
              }));
            }, "_chunkSteps"),
            _closeSteps: n$2(() => {
              this._ongoingPromise = void 0, this._isFinished = true, _e(t2), r({
                value: void 0,
                done: true
              });
            }, "_closeSteps"),
            _errorSteps: n$2((d) => {
              this._ongoingPromise = void 0, this._isFinished = true, _e(t2), s(d);
            }, "_errorSteps")
          }), u;
        }
        _returnSteps(t2) {
          if (this._isFinished) return Promise.resolve({
            value: t2,
            done: true
          });
          this._isFinished = true;
          const r = this._reader;
          if (!this._preventCancel) {
            const s = Wr(r, t2);
            return _e(r), F(s, () => ({
              value: t2,
              done: true
            }));
          }
          return _e(r), T({
            value: t2,
            done: true
          });
        }
      };
      n$2(yn, "ReadableStreamAsyncIteratorImpl");
      let Mt = yn;
      const no = {
        next() {
          return oo(this) ? this._asyncIteratorImpl.next() : b(io("next"));
        },
        return(e) {
          return oo(this) ? this._asyncIteratorImpl.return(e) : b(io("return"));
        }
      };
      Object.setPrototypeOf(no, Zi);
      function Ki(e, t2) {
        const r = Qe(e), s = new Mt(r, t2), u = Object.create(no);
        return u._asyncIteratorImpl = s, u;
      }
      n$2(Ki, "AcquireReadableStreamAsyncIterator");
      function oo(e) {
        if (!l(e) || !Object.prototype.hasOwnProperty.call(e, "_asyncIteratorImpl")) return false;
        try {
          return e._asyncIteratorImpl instanceof Mt;
        } catch {
          return false;
        }
      }
      n$2(oo, "IsReadableStreamAsyncIterator");
      function io(e) {
        return /* @__PURE__ */ new TypeError(`ReadableStreamAsyncIterator.${e} can only be used on a ReadableSteamAsyncIterator`);
      }
      n$2(io, "streamAsyncIteratorBrandCheckException");
      const ao = Number.isNaN || function(e) {
        return e !== e;
      };
      var $r, Dr, Mr;
      function St(e) {
        return e.slice();
      }
      n$2(St, "CreateArrayFromList");
      function so(e, t2, r, s, u) {
        new Uint8Array(e).set(new Uint8Array(r, s, u), t2);
      }
      n$2(so, "CopyDataBlockBytes");
      let we = n$2((e) => (typeof e.transfer == "function" ? we = n$2((t2) => t2.transfer(), "TransferArrayBuffer") : typeof structuredClone == "function" ? we = n$2((t2) => structuredClone(t2, { transfer: [t2] }), "TransferArrayBuffer") : we = n$2((t2) => t2, "TransferArrayBuffer"), we(e)), "TransferArrayBuffer"), Ae = n$2((e) => (typeof e.detached == "boolean" ? Ae = n$2((t2) => t2.detached, "IsDetachedBuffer") : Ae = n$2((t2) => t2.byteLength === 0, "IsDetachedBuffer"), Ae(e)), "IsDetachedBuffer");
      function lo(e, t2, r) {
        if (e.slice) return e.slice(t2, r);
        const s = r - t2, u = new ArrayBuffer(s);
        return so(u, 0, e, t2, s), u;
      }
      n$2(lo, "ArrayBufferSlice");
      function Ut(e, t2) {
        const r = e[t2];
        if (r != null) {
          if (typeof r != "function") throw new TypeError(`${String(t2)} is not a function`);
          return r;
        }
      }
      n$2(Ut, "GetMethod");
      function Ji(e) {
        const t2 = { [Symbol.iterator]: () => e.iterator }, r = (async function* () {
          return yield* t2;
        })();
        return {
          iterator: r,
          nextMethod: r.next,
          done: false
        };
      }
      n$2(Ji, "CreateAsyncFromSyncIterator");
      const Ur = (Mr = ($r = Symbol.asyncIterator) !== null && $r !== void 0 ? $r : (Dr = Symbol.for) === null || Dr === void 0 ? void 0 : Dr.call(Symbol, "Symbol.asyncIterator")) !== null && Mr !== void 0 ? Mr : "@@asyncIterator";
      function uo(e, t2 = "sync", r) {
        if (r === void 0) if (t2 === "async") {
          if (r = Ut(e, Ur), r === void 0) return Ji(uo(e, "sync", Ut(e, Symbol.iterator)));
        } else r = Ut(e, Symbol.iterator);
        if (r === void 0) throw new TypeError("The object is not iterable");
        const s = z(r, e, []);
        if (!l(s)) throw new TypeError("The iterator method must return an object");
        return {
          iterator: s,
          nextMethod: s.next,
          done: false
        };
      }
      n$2(uo, "GetIterator");
      function Xi(e) {
        const t2 = z(e.nextMethod, e.iterator, []);
        if (!l(t2)) throw new TypeError("The iterator.next() method must return an object");
        return t2;
      }
      n$2(Xi, "IteratorNext");
      function ea(e) {
        return !!e.done;
      }
      n$2(ea, "IteratorComplete");
      function ta(e) {
        return e.value;
      }
      n$2(ta, "IteratorValue");
      function ra(e) {
        return !(typeof e != "number" || ao(e) || e < 0);
      }
      n$2(ra, "IsNonNegativeNumber");
      function fo(e) {
        const t2 = lo(e.buffer, e.byteOffset, e.byteOffset + e.byteLength);
        return new Uint8Array(t2);
      }
      n$2(fo, "CloneAsUint8Array");
      function xr(e) {
        const t2 = e._queue.shift();
        return e._queueTotalSize -= t2.size, e._queueTotalSize < 0 && (e._queueTotalSize = 0), t2.value;
      }
      n$2(xr, "DequeueValue");
      function Nr(e, t2, r) {
        if (!ra(r) || r === 1 / 0) throw new RangeError("Size must be a finite, non-NaN, non-negative number.");
        e._queue.push({
          value: t2,
          size: r
        }), e._queueTotalSize += r;
      }
      n$2(Nr, "EnqueueValueWithSize");
      function na(e) {
        return e._queue.peek().value;
      }
      n$2(na, "PeekQueueValue");
      function Be(e) {
        e._queue = new D(), e._queueTotalSize = 0;
      }
      n$2(Be, "ResetQueue");
      function co(e) {
        return e === DataView;
      }
      n$2(co, "isDataViewConstructor");
      function oa(e) {
        return co(e.constructor);
      }
      n$2(oa, "isDataView");
      function ia(e) {
        return co(e) ? 1 : e.BYTES_PER_ELEMENT;
      }
      n$2(ia, "arrayBufferViewElementSize");
      const gn = class gn {
        constructor() {
          throw new TypeError("Illegal constructor");
        }
        get view() {
          if (!Hr(this)) throw Zr("view");
          return this._view;
        }
        respond(t2) {
          if (!Hr(this)) throw Zr("respond");
          if (Se(t2, 1, "respond"), t2 = Fr(t2, "First parameter"), this._associatedReadableByteStreamController === void 0) throw new TypeError("This BYOB request has been invalidated");
          if (Ae(this._view.buffer)) throw new TypeError("The BYOB request's buffer has been detached and so cannot be used as a response");
          Vt(this._associatedReadableByteStreamController, t2);
        }
        respondWithNewView(t2) {
          if (!Hr(this)) throw Zr("respondWithNewView");
          if (Se(t2, 1, "respondWithNewView"), !ArrayBuffer.isView(t2)) throw new TypeError("You can only respond with array buffer views");
          if (this._associatedReadableByteStreamController === void 0) throw new TypeError("This BYOB request has been invalidated");
          if (Ae(t2.buffer)) throw new TypeError("The given view's buffer has been detached and so cannot be used as a response");
          Qt(this._associatedReadableByteStreamController, t2);
        }
      };
      n$2(gn, "ReadableStreamBYOBRequest");
      let Re = gn;
      Object.defineProperties(Re.prototype, {
        respond: { enumerable: true },
        respondWithNewView: { enumerable: true },
        view: { enumerable: true }
      }), h(Re.prototype.respond, "respond"), h(Re.prototype.respondWithNewView, "respondWithNewView"), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(Re.prototype, Symbol.toStringTag, {
        value: "ReadableStreamBYOBRequest",
        configurable: true
      });
      const _n = class _n {
        constructor() {
          throw new TypeError("Illegal constructor");
        }
        get byobRequest() {
          if (!Ie(this)) throw Rt("byobRequest");
          return Gr(this);
        }
        get desiredSize() {
          if (!Ie(this)) throw Rt("desiredSize");
          return Ro(this);
        }
        close() {
          if (!Ie(this)) throw Rt("close");
          if (this._closeRequested) throw new TypeError("The stream has already been closed; do not close it again!");
          const t2 = this._controlledReadableByteStream._state;
          if (t2 !== "readable") throw new TypeError(`The stream (in ${t2} state) is not in the readable state and cannot be closed`);
          wt(this);
        }
        enqueue(t2) {
          if (!Ie(this)) throw Rt("enqueue");
          if (Se(t2, 1, "enqueue"), !ArrayBuffer.isView(t2)) throw new TypeError("chunk must be an array buffer view");
          if (t2.byteLength === 0) throw new TypeError("chunk must have non-zero byteLength");
          if (t2.buffer.byteLength === 0) throw new TypeError("chunk's buffer must have non-zero byteLength");
          if (this._closeRequested) throw new TypeError("stream is closed or draining");
          const r = this._controlledReadableByteStream._state;
          if (r !== "readable") throw new TypeError(`The stream (in ${r} state) is not in the readable state and cannot be enqueued to`);
          Ht(this, t2);
        }
        error(t2 = void 0) {
          if (!Ie(this)) throw Rt("error");
          K(this, t2);
        }
        [Ar](t2) {
          ho(this), Be(this);
          const r = this._cancelAlgorithm(t2);
          return Nt(this), r;
        }
        [Br](t2) {
          const r = this._controlledReadableByteStream;
          if (this._queueTotalSize > 0) {
            wo(this, t2);
            return;
          }
          const s = this._autoAllocateChunkSize;
          if (s !== void 0) {
            let u;
            try {
              u = new ArrayBuffer(s);
            } catch (d) {
              t2._errorSteps(d);
              return;
            }
            const c = {
              buffer: u,
              bufferByteLength: s,
              byteOffset: 0,
              byteLength: s,
              bytesFilled: 0,
              minimumFill: 1,
              elementSize: 1,
              viewConstructor: Uint8Array,
              readerType: "default"
            };
            this._pendingPullIntos.push(c);
          }
          eo(r, t2), Fe(this);
        }
        [kr]() {
          if (this._pendingPullIntos.length > 0) {
            const t2 = this._pendingPullIntos.peek();
            t2.readerType = "none", this._pendingPullIntos = new D(), this._pendingPullIntos.push(t2);
          }
        }
      };
      n$2(_n, "ReadableByteStreamController");
      let te = _n;
      Object.defineProperties(te.prototype, {
        close: { enumerable: true },
        enqueue: { enumerable: true },
        error: { enumerable: true },
        byobRequest: { enumerable: true },
        desiredSize: { enumerable: true }
      }), h(te.prototype.close, "close"), h(te.prototype.enqueue, "enqueue"), h(te.prototype.error, "error"), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(te.prototype, Symbol.toStringTag, {
        value: "ReadableByteStreamController",
        configurable: true
      });
      function Ie(e) {
        return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_controlledReadableByteStream") ? false : e instanceof te;
      }
      n$2(Ie, "IsReadableByteStreamController");
      function Hr(e) {
        return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_associatedReadableByteStreamController") ? false : e instanceof Re;
      }
      n$2(Hr, "IsReadableStreamBYOBRequest");
      function Fe(e) {
        if (!fa(e)) return;
        if (e._pulling) {
          e._pullAgain = true;
          return;
        }
        e._pulling = true;
        g(e._pullAlgorithm(), () => (e._pulling = false, e._pullAgain && (e._pullAgain = false, Fe(e)), null), (s) => (K(e, s), null));
      }
      n$2(Fe, "ReadableByteStreamControllerCallPullIfNeeded");
      function ho(e) {
        Qr(e), e._pendingPullIntos = new D();
      }
      n$2(ho, "ReadableByteStreamControllerClearPendingPullIntos");
      function Vr(e, t2) {
        let r = false;
        e._state === "closed" && (r = true);
        const s = po(t2);
        t2.readerType === "default" ? Lr(e, s, r) : ma(e, s, r);
      }
      n$2(Vr, "ReadableByteStreamControllerCommitPullIntoDescriptor");
      function po(e) {
        const t2 = e.bytesFilled, r = e.elementSize;
        return new e.viewConstructor(e.buffer, e.byteOffset, t2 / r);
      }
      n$2(po, "ReadableByteStreamControllerConvertPullIntoDescriptor");
      function xt(e, t2, r, s) {
        e._queue.push({
          buffer: t2,
          byteOffset: r,
          byteLength: s
        }), e._queueTotalSize += s;
      }
      n$2(xt, "ReadableByteStreamControllerEnqueueChunkToQueue");
      function bo(e, t2, r, s) {
        let u;
        try {
          u = lo(t2, r, r + s);
        } catch (c) {
          throw K(e, c), c;
        }
        xt(e, u, 0, s);
      }
      n$2(bo, "ReadableByteStreamControllerEnqueueClonedChunkToQueue");
      function mo(e, t2) {
        t2.bytesFilled > 0 && bo(e, t2.buffer, t2.byteOffset, t2.bytesFilled), Ye(e);
      }
      n$2(mo, "ReadableByteStreamControllerEnqueueDetachedPullIntoToQueue");
      function yo(e, t2) {
        const r = Math.min(e._queueTotalSize, t2.byteLength - t2.bytesFilled), s = t2.bytesFilled + r;
        let u = r, c = false;
        const m = s - s % t2.elementSize;
        m >= t2.minimumFill && (u = m - t2.bytesFilled, c = true);
        const R = e._queue;
        for (; u > 0; ) {
          const y = R.peek(), C = Math.min(u, y.byteLength), P = t2.byteOffset + t2.bytesFilled;
          so(t2.buffer, P, y.buffer, y.byteOffset, C), y.byteLength === C ? R.shift() : (y.byteOffset += C, y.byteLength -= C), e._queueTotalSize -= C, go(e, C, t2), u -= C;
        }
        return c;
      }
      n$2(yo, "ReadableByteStreamControllerFillPullIntoDescriptorFromQueue");
      function go(e, t2, r) {
        r.bytesFilled += t2;
      }
      n$2(go, "ReadableByteStreamControllerFillHeadPullIntoDescriptor");
      function _o(e) {
        e._queueTotalSize === 0 && e._closeRequested ? (Nt(e), At(e._controlledReadableByteStream)) : Fe(e);
      }
      n$2(_o, "ReadableByteStreamControllerHandleQueueDrain");
      function Qr(e) {
        e._byobRequest !== null && (e._byobRequest._associatedReadableByteStreamController = void 0, e._byobRequest._view = null, e._byobRequest = null);
      }
      n$2(Qr, "ReadableByteStreamControllerInvalidateBYOBRequest");
      function Yr(e) {
        for (; e._pendingPullIntos.length > 0; ) {
          if (e._queueTotalSize === 0) return;
          const t2 = e._pendingPullIntos.peek();
          yo(e, t2) && (Ye(e), Vr(e._controlledReadableByteStream, t2));
        }
      }
      n$2(Yr, "ReadableByteStreamControllerProcessPullIntoDescriptorsUsingQueue");
      function aa(e) {
        const t2 = e._controlledReadableByteStream._reader;
        for (; t2._readRequests.length > 0; ) {
          if (e._queueTotalSize === 0) return;
          wo(e, t2._readRequests.shift());
        }
      }
      n$2(aa, "ReadableByteStreamControllerProcessReadRequestsUsingQueue");
      function sa(e, t2, r, s) {
        const u = e._controlledReadableByteStream, c = t2.constructor, d = ia(c), { byteOffset: m, byteLength: R } = t2, y = r * d;
        let C;
        try {
          C = we(t2.buffer);
        } catch (B) {
          s._errorSteps(B);
          return;
        }
        const P = {
          buffer: C,
          bufferByteLength: C.byteLength,
          byteOffset: m,
          byteLength: R,
          bytesFilled: 0,
          minimumFill: y,
          elementSize: d,
          viewConstructor: c,
          readerType: "byob"
        };
        if (e._pendingPullIntos.length > 0) {
          e._pendingPullIntos.push(P), Po(u, s);
          return;
        }
        if (u._state === "closed") {
          const B = new c(P.buffer, P.byteOffset, 0);
          s._closeSteps(B);
          return;
        }
        if (e._queueTotalSize > 0) {
          if (yo(e, P)) {
            const B = po(P);
            _o(e), s._chunkSteps(B);
            return;
          }
          if (e._closeRequested) {
            const B = /* @__PURE__ */ new TypeError("Insufficient bytes to fill elements in the given buffer");
            K(e, B), s._errorSteps(B);
            return;
          }
        }
        e._pendingPullIntos.push(P), Po(u, s), Fe(e);
      }
      n$2(sa, "ReadableByteStreamControllerPullInto");
      function la(e, t2) {
        t2.readerType === "none" && Ye(e);
        const r = e._controlledReadableByteStream;
        if (Kr(r)) for (; vo(r) > 0; ) Vr(r, Ye(e));
      }
      n$2(la, "ReadableByteStreamControllerRespondInClosedState");
      function ua(e, t2, r) {
        if (go(e, t2, r), r.readerType === "none") {
          mo(e, r), Yr(e);
          return;
        }
        if (r.bytesFilled < r.minimumFill) return;
        Ye(e);
        const s = r.bytesFilled % r.elementSize;
        if (s > 0) {
          const u = r.byteOffset + r.bytesFilled;
          bo(e, r.buffer, u - s, s);
        }
        r.bytesFilled -= s, Vr(e._controlledReadableByteStream, r), Yr(e);
      }
      n$2(ua, "ReadableByteStreamControllerRespondInReadableState");
      function So(e, t2) {
        const r = e._pendingPullIntos.peek();
        Qr(e), e._controlledReadableByteStream._state === "closed" ? la(e, r) : ua(e, t2, r), Fe(e);
      }
      n$2(So, "ReadableByteStreamControllerRespondInternal");
      function Ye(e) {
        return e._pendingPullIntos.shift();
      }
      n$2(Ye, "ReadableByteStreamControllerShiftPendingPullInto");
      function fa(e) {
        const t2 = e._controlledReadableByteStream;
        return t2._state !== "readable" || e._closeRequested || !e._started ? false : !!(to(t2) && $t(t2) > 0 || Kr(t2) && vo(t2) > 0 || Ro(e) > 0);
      }
      n$2(fa, "ReadableByteStreamControllerShouldCallPull");
      function Nt(e) {
        e._pullAlgorithm = void 0, e._cancelAlgorithm = void 0;
      }
      n$2(Nt, "ReadableByteStreamControllerClearAlgorithms");
      function wt(e) {
        const t2 = e._controlledReadableByteStream;
        if (!(e._closeRequested || t2._state !== "readable")) {
          if (e._queueTotalSize > 0) {
            e._closeRequested = true;
            return;
          }
          if (e._pendingPullIntos.length > 0) {
            const r = e._pendingPullIntos.peek();
            if (r.bytesFilled % r.elementSize !== 0) {
              const s = /* @__PURE__ */ new TypeError("Insufficient bytes to fill elements in the given buffer");
              throw K(e, s), s;
            }
          }
          Nt(e), At(t2);
        }
      }
      n$2(wt, "ReadableByteStreamControllerClose");
      function Ht(e, t2) {
        const r = e._controlledReadableByteStream;
        if (e._closeRequested || r._state !== "readable") return;
        const { buffer: s, byteOffset: u, byteLength: c } = t2;
        if (Ae(s)) throw new TypeError("chunk's buffer is detached and so cannot be enqueued");
        const d = we(s);
        if (e._pendingPullIntos.length > 0) {
          const m = e._pendingPullIntos.peek();
          if (Ae(m.buffer)) throw new TypeError("The BYOB request's buffer has been detached and so cannot be filled with an enqueued chunk");
          Qr(e), m.buffer = we(m.buffer), m.readerType === "none" && mo(e, m);
        }
        if (to(r)) if (aa(e), $t(r) === 0) xt(e, d, u, c);
        else {
          e._pendingPullIntos.length > 0 && Ye(e);
          Lr(r, new Uint8Array(d, u, c), false);
        }
        else Kr(r) ? (xt(e, d, u, c), Yr(e)) : xt(e, d, u, c);
        Fe(e);
      }
      n$2(Ht, "ReadableByteStreamControllerEnqueue");
      function K(e, t2) {
        const r = e._controlledReadableByteStream;
        r._state === "readable" && (ho(e), Be(e), Nt(e), Zo(r, t2));
      }
      n$2(K, "ReadableByteStreamControllerError");
      function wo(e, t2) {
        const r = e._queue.shift();
        e._queueTotalSize -= r.byteLength, _o(e);
        const s = new Uint8Array(r.buffer, r.byteOffset, r.byteLength);
        t2._chunkSteps(s);
      }
      n$2(wo, "ReadableByteStreamControllerFillReadRequestFromQueue");
      function Gr(e) {
        if (e._byobRequest === null && e._pendingPullIntos.length > 0) {
          const t2 = e._pendingPullIntos.peek(), r = new Uint8Array(t2.buffer, t2.byteOffset + t2.bytesFilled, t2.byteLength - t2.bytesFilled), s = Object.create(Re.prototype);
          da(s, e, r), e._byobRequest = s;
        }
        return e._byobRequest;
      }
      n$2(Gr, "ReadableByteStreamControllerGetBYOBRequest");
      function Ro(e) {
        const t2 = e._controlledReadableByteStream._state;
        return t2 === "errored" ? null : t2 === "closed" ? 0 : e._strategyHWM - e._queueTotalSize;
      }
      n$2(Ro, "ReadableByteStreamControllerGetDesiredSize");
      function Vt(e, t2) {
        const r = e._pendingPullIntos.peek();
        if (e._controlledReadableByteStream._state === "closed") {
          if (t2 !== 0) throw new TypeError("bytesWritten must be 0 when calling respond() on a closed stream");
        } else {
          if (t2 === 0) throw new TypeError("bytesWritten must be greater than 0 when calling respond() on a readable stream");
          if (r.bytesFilled + t2 > r.byteLength) throw new RangeError("bytesWritten out of range");
        }
        r.buffer = we(r.buffer), So(e, t2);
      }
      n$2(Vt, "ReadableByteStreamControllerRespond");
      function Qt(e, t2) {
        const r = e._pendingPullIntos.peek();
        if (e._controlledReadableByteStream._state === "closed") {
          if (t2.byteLength !== 0) throw new TypeError("The view's length must be 0 when calling respondWithNewView() on a closed stream");
        } else if (t2.byteLength === 0) throw new TypeError("The view's length must be greater than 0 when calling respondWithNewView() on a readable stream");
        if (r.byteOffset + r.bytesFilled !== t2.byteOffset) throw new RangeError("The region specified by view does not match byobRequest");
        if (r.bufferByteLength !== t2.buffer.byteLength) throw new RangeError("The buffer of view has different capacity than byobRequest");
        if (r.bytesFilled + t2.byteLength > r.byteLength) throw new RangeError("The region specified by view is larger than byobRequest");
        const u = t2.byteLength;
        r.buffer = we(t2.buffer), So(e, u);
      }
      n$2(Qt, "ReadableByteStreamControllerRespondWithNewView");
      function To(e, t2, r, s, u, c, d) {
        t2._controlledReadableByteStream = e, t2._pullAgain = false, t2._pulling = false, t2._byobRequest = null, t2._queue = t2._queueTotalSize = void 0, Be(t2), t2._closeRequested = false, t2._started = false, t2._strategyHWM = c, t2._pullAlgorithm = s, t2._cancelAlgorithm = u, t2._autoAllocateChunkSize = d, t2._pendingPullIntos = new D(), e._readableStreamController = t2;
        g(T(r()), () => (t2._started = true, Fe(t2), null), (R) => (K(t2, R), null));
      }
      n$2(To, "SetUpReadableByteStreamController");
      function ca(e, t2, r) {
        const s = Object.create(te.prototype);
        let u, c, d;
        t2.start !== void 0 ? u = n$2(() => t2.start(s), "startAlgorithm") : u = n$2(() => {
        }, "startAlgorithm"), t2.pull !== void 0 ? c = n$2(() => t2.pull(s), "pullAlgorithm") : c = n$2(() => T(void 0), "pullAlgorithm"), t2.cancel !== void 0 ? d = n$2((R) => t2.cancel(R), "cancelAlgorithm") : d = n$2(() => T(void 0), "cancelAlgorithm");
        const m = t2.autoAllocateChunkSize;
        if (m === 0) throw new TypeError("autoAllocateChunkSize must be greater than 0");
        To(e, s, u, c, d, r, m);
      }
      n$2(ca, "SetUpReadableByteStreamControllerFromUnderlyingSource");
      function da(e, t2, r) {
        e._associatedReadableByteStreamController = t2, e._view = r;
      }
      n$2(da, "SetUpReadableStreamBYOBRequest");
      function Zr(e) {
        return /* @__PURE__ */ new TypeError(`ReadableStreamBYOBRequest.prototype.${e} can only be used on a ReadableStreamBYOBRequest`);
      }
      n$2(Zr, "byobRequestBrandCheckException");
      function Rt(e) {
        return /* @__PURE__ */ new TypeError(`ReadableByteStreamController.prototype.${e} can only be used on a ReadableByteStreamController`);
      }
      n$2(Rt, "byteStreamControllerBrandCheckException");
      function ha(e, t2) {
        ue(e, t2);
        const r = e?.mode;
        return { mode: r === void 0 ? void 0 : pa(r, `${t2} has member 'mode' that`) };
      }
      n$2(ha, "convertReaderOptions");
      function pa(e, t2) {
        if (e = `${e}`, e !== "byob") throw new TypeError(`${t2} '${e}' is not a valid enumeration value for ReadableStreamReaderMode`);
        return e;
      }
      n$2(pa, "convertReadableStreamReaderMode");
      function ba(e, t2) {
        var r;
        ue(e, t2);
        return { min: Fr((r = e?.min) !== null && r !== void 0 ? r : 1, `${t2} has member 'min' that`) };
      }
      n$2(ba, "convertByobReadOptions");
      function Co(e) {
        return new ce(e);
      }
      n$2(Co, "AcquireReadableStreamBYOBReader");
      function Po(e, t2) {
        e._reader._readIntoRequests.push(t2);
      }
      n$2(Po, "ReadableStreamAddReadIntoRequest");
      function ma(e, t2, r) {
        const u = e._reader._readIntoRequests.shift();
        r ? u._closeSteps(t2) : u._chunkSteps(t2);
      }
      n$2(ma, "ReadableStreamFulfillReadIntoRequest");
      function vo(e) {
        return e._reader._readIntoRequests.length;
      }
      n$2(vo, "ReadableStreamGetNumReadIntoRequests");
      function Kr(e) {
        const t2 = e._reader;
        return !(t2 === void 0 || !je(t2));
      }
      n$2(Kr, "ReadableStreamHasBYOBReader");
      const Sn = class Sn {
        constructor(t2) {
          if (Se(t2, 1, "ReadableStreamBYOBReader"), jr(t2, "First parameter"), qe(t2)) throw new TypeError("This stream has already been locked for exclusive reading by another reader");
          if (!Ie(t2._readableStreamController)) throw new TypeError("Cannot construct a ReadableStreamBYOBReader for a stream not constructed with a byte source");
          Yn(this, t2), this._readIntoRequests = new D();
        }
        get closed() {
          return je(this) ? this._closedPromise : b(Yt("closed"));
        }
        cancel(t2 = void 0) {
          return je(this) ? this._ownerReadableStream === void 0 ? b(Lt("cancel")) : Wr(this, t2) : b(Yt("cancel"));
        }
        read(t2, r = {}) {
          if (!je(this)) return b(Yt("read"));
          if (!ArrayBuffer.isView(t2)) return b(/* @__PURE__ */ new TypeError("view must be an array buffer view"));
          if (t2.byteLength === 0) return b(/* @__PURE__ */ new TypeError("view must have non-zero byteLength"));
          if (t2.buffer.byteLength === 0) return b(/* @__PURE__ */ new TypeError("view's buffer must have non-zero byteLength"));
          if (Ae(t2.buffer)) return b(/* @__PURE__ */ new TypeError("view's buffer has been detached"));
          let s;
          try {
            s = ba(r, "options");
          } catch (y) {
            return b(y);
          }
          const u = s.min;
          if (u === 0) return b(/* @__PURE__ */ new TypeError("options.min must be greater than 0"));
          if (oa(t2)) {
            if (u > t2.byteLength) return b(/* @__PURE__ */ new RangeError("options.min must be less than or equal to view's byteLength"));
          } else if (u > t2.length) return b(/* @__PURE__ */ new RangeError("options.min must be less than or equal to view's length"));
          if (this._ownerReadableStream === void 0) return b(Lt("read from"));
          let c, d;
          const m = A((y, C) => {
            c = y, d = C;
          });
          return Eo(this, t2, u, {
            _chunkSteps: n$2((y) => c({
              value: y,
              done: false
            }), "_chunkSteps"),
            _closeSteps: n$2((y) => c({
              value: y,
              done: true
            }), "_closeSteps"),
            _errorSteps: n$2((y) => d(y), "_errorSteps")
          }), m;
        }
        releaseLock() {
          if (!je(this)) throw Yt("releaseLock");
          this._ownerReadableStream !== void 0 && ya(this);
        }
      };
      n$2(Sn, "ReadableStreamBYOBReader");
      let ce = Sn;
      Object.defineProperties(ce.prototype, {
        cancel: { enumerable: true },
        read: { enumerable: true },
        releaseLock: { enumerable: true },
        closed: { enumerable: true }
      }), h(ce.prototype.cancel, "cancel"), h(ce.prototype.read, "read"), h(ce.prototype.releaseLock, "releaseLock"), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(ce.prototype, Symbol.toStringTag, {
        value: "ReadableStreamBYOBReader",
        configurable: true
      });
      function je(e) {
        return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_readIntoRequests") ? false : e instanceof ce;
      }
      n$2(je, "IsReadableStreamBYOBReader");
      function Eo(e, t2, r, s) {
        const u = e._ownerReadableStream;
        u._disturbed = true, u._state === "errored" ? s._errorSteps(u._storedError) : sa(u._readableStreamController, t2, r, s);
      }
      n$2(Eo, "ReadableStreamBYOBReaderRead");
      function ya(e) {
        _e(e);
        Ao(e, /* @__PURE__ */ new TypeError("Reader was released"));
      }
      n$2(ya, "ReadableStreamBYOBReaderRelease");
      function Ao(e, t2) {
        const r = e._readIntoRequests;
        e._readIntoRequests = new D(), r.forEach((s) => {
          s._errorSteps(t2);
        });
      }
      n$2(Ao, "ReadableStreamBYOBReaderErrorReadIntoRequests");
      function Yt(e) {
        return /* @__PURE__ */ new TypeError(`ReadableStreamBYOBReader.prototype.${e} can only be used on a ReadableStreamBYOBReader`);
      }
      n$2(Yt, "byobReaderBrandCheckException");
      function Tt(e, t2) {
        const { highWaterMark: r } = e;
        if (r === void 0) return t2;
        if (ao(r) || r < 0) throw new RangeError("Invalid highWaterMark");
        return r;
      }
      n$2(Tt, "ExtractHighWaterMark");
      function Gt(e) {
        const { size: t2 } = e;
        return t2 || (() => 1);
      }
      n$2(Gt, "ExtractSizeAlgorithm");
      function Zt(e, t2) {
        ue(e, t2);
        const r = e?.highWaterMark, s = e?.size;
        return {
          highWaterMark: r === void 0 ? void 0 : Ir(r),
          size: s === void 0 ? void 0 : ga(s, `${t2} has member 'size' that`)
        };
      }
      n$2(Zt, "convertQueuingStrategy");
      function ga(e, t2) {
        return Z(e, t2), (r) => Ir(e(r));
      }
      n$2(ga, "convertQueuingStrategySize");
      function _a(e, t2) {
        ue(e, t2);
        const r = e?.abort, s = e?.close, u = e?.start, c = e?.type, d = e?.write;
        return {
          abort: r === void 0 ? void 0 : Sa(r, e, `${t2} has member 'abort' that`),
          close: s === void 0 ? void 0 : wa(s, e, `${t2} has member 'close' that`),
          start: u === void 0 ? void 0 : Ra(u, e, `${t2} has member 'start' that`),
          write: d === void 0 ? void 0 : Ta(d, e, `${t2} has member 'write' that`),
          type: c
        };
      }
      n$2(_a, "convertUnderlyingSink");
      function Sa(e, t2, r) {
        return Z(e, r), (s) => j(e, t2, [s]);
      }
      n$2(Sa, "convertUnderlyingSinkAbortCallback");
      function wa(e, t2, r) {
        return Z(e, r), () => j(e, t2, []);
      }
      n$2(wa, "convertUnderlyingSinkCloseCallback");
      function Ra(e, t2, r) {
        return Z(e, r), (s) => z(e, t2, [s]);
      }
      n$2(Ra, "convertUnderlyingSinkStartCallback");
      function Ta(e, t2, r) {
        return Z(e, r), (s, u) => j(e, t2, [s, u]);
      }
      n$2(Ta, "convertUnderlyingSinkWriteCallback");
      function Bo(e, t2) {
        if (!Ge(e)) throw new TypeError(`${t2} is not a WritableStream.`);
      }
      n$2(Bo, "assertWritableStream");
      function Ca(e) {
        if (typeof e != "object" || e === null) return false;
        try {
          return typeof e.aborted == "boolean";
        } catch {
          return false;
        }
      }
      n$2(Ca, "isAbortSignal");
      const Pa = typeof AbortController == "function";
      function va() {
        if (Pa) return new AbortController();
      }
      n$2(va, "createAbortController");
      const wn = class wn {
        constructor(t2 = {}, r = {}) {
          t2 === void 0 ? t2 = null : Jn(t2, "First parameter");
          const s = Zt(r, "Second parameter"), u = _a(t2, "First parameter");
          if (Wo(this), u.type !== void 0) throw new RangeError("Invalid type is specified");
          const d = Gt(s), m = Tt(s, 1);
          Da(this, u, m, d);
        }
        get locked() {
          if (!Ge(this)) throw tr("locked");
          return Ze(this);
        }
        abort(t2 = void 0) {
          return Ge(this) ? Ze(this) ? b(/* @__PURE__ */ new TypeError("Cannot abort a stream that already has a writer")) : Kt(this, t2) : b(tr("abort"));
        }
        close() {
          return Ge(this) ? Ze(this) ? b(/* @__PURE__ */ new TypeError("Cannot close a stream that already has a writer")) : he(this) ? b(/* @__PURE__ */ new TypeError("Cannot close an already-closing stream")) : qo(this) : b(tr("close"));
        }
        getWriter() {
          if (!Ge(this)) throw tr("getWriter");
          return ko(this);
        }
      };
      n$2(wn, "WritableStream");
      let de = wn;
      Object.defineProperties(de.prototype, {
        abort: { enumerable: true },
        close: { enumerable: true },
        getWriter: { enumerable: true },
        locked: { enumerable: true }
      }), h(de.prototype.abort, "abort"), h(de.prototype.close, "close"), h(de.prototype.getWriter, "getWriter"), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(de.prototype, Symbol.toStringTag, {
        value: "WritableStream",
        configurable: true
      });
      function ko(e) {
        return new re(e);
      }
      n$2(ko, "AcquireWritableStreamDefaultWriter");
      function Ea(e, t2, r, s, u = 1, c = () => 1) {
        const d = Object.create(de.prototype);
        Wo(d);
        return Lo(d, Object.create(ke.prototype), e, t2, r, s, u, c), d;
      }
      n$2(Ea, "CreateWritableStream");
      function Wo(e) {
        e._state = "writable", e._storedError = void 0, e._writer = void 0, e._writableStreamController = void 0, e._writeRequests = new D(), e._inFlightWriteRequest = void 0, e._closeRequest = void 0, e._inFlightCloseRequest = void 0, e._pendingAbortRequest = void 0, e._backpressure = false;
      }
      n$2(Wo, "InitializeWritableStream");
      function Ge(e) {
        return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_writableStreamController") ? false : e instanceof de;
      }
      n$2(Ge, "IsWritableStream");
      function Ze(e) {
        return e._writer !== void 0;
      }
      n$2(Ze, "IsWritableStreamLocked");
      function Kt(e, t2) {
        var r;
        if (e._state === "closed" || e._state === "errored") return T(void 0);
        e._writableStreamController._abortReason = t2, (r = e._writableStreamController._abortController) === null || r === void 0 || r.abort(t2);
        const s = e._state;
        if (s === "closed" || s === "errored") return T(void 0);
        if (e._pendingAbortRequest !== void 0) return e._pendingAbortRequest._promise;
        let u = false;
        s === "erroring" && (u = true, t2 = void 0);
        const c = A((d, m) => {
          e._pendingAbortRequest = {
            _promise: void 0,
            _resolve: d,
            _reject: m,
            _reason: t2,
            _wasAlreadyErroring: u
          };
        });
        return e._pendingAbortRequest._promise = c, u || Xr(e, t2), c;
      }
      n$2(Kt, "WritableStreamAbort");
      function qo(e) {
        const t2 = e._state;
        if (t2 === "closed" || t2 === "errored") return b(/* @__PURE__ */ new TypeError(`The stream (in ${t2} state) is not in the writable state and cannot be closed`));
        const r = A((u, c) => {
          e._closeRequest = {
            _resolve: u,
            _reject: c
          };
        }), s = e._writer;
        return s !== void 0 && e._backpressure && t2 === "writable" && ln(s), Ma(e._writableStreamController), r;
      }
      n$2(qo, "WritableStreamClose");
      function Aa(e) {
        return A((r, s) => {
          const u = {
            _resolve: r,
            _reject: s
          };
          e._writeRequests.push(u);
        });
      }
      n$2(Aa, "WritableStreamAddWriteRequest");
      function Jr(e, t2) {
        if (e._state === "writable") {
          Xr(e, t2);
          return;
        }
        en(e);
      }
      n$2(Jr, "WritableStreamDealWithRejection");
      function Xr(e, t2) {
        const r = e._writableStreamController;
        e._state = "erroring", e._storedError = t2;
        const s = e._writer;
        s !== void 0 && zo(s, t2), !Oa(e) && r._started && en(e);
      }
      n$2(Xr, "WritableStreamStartErroring");
      function en(e) {
        e._state = "errored", e._writableStreamController[Qn]();
        const t2 = e._storedError;
        if (e._writeRequests.forEach((u) => {
          u._reject(t2);
        }), e._writeRequests = new D(), e._pendingAbortRequest === void 0) {
          Jt(e);
          return;
        }
        const r = e._pendingAbortRequest;
        if (e._pendingAbortRequest = void 0, r._wasAlreadyErroring) {
          r._reject(t2), Jt(e);
          return;
        }
        g(e._writableStreamController[jt](r._reason), () => (r._resolve(), Jt(e), null), (u) => (r._reject(u), Jt(e), null));
      }
      n$2(en, "WritableStreamFinishErroring");
      function Ba(e) {
        e._inFlightWriteRequest._resolve(void 0), e._inFlightWriteRequest = void 0;
      }
      n$2(Ba, "WritableStreamFinishInFlightWrite");
      function ka(e, t2) {
        e._inFlightWriteRequest._reject(t2), e._inFlightWriteRequest = void 0, Jr(e, t2);
      }
      n$2(ka, "WritableStreamFinishInFlightWriteWithError");
      function Wa(e) {
        e._inFlightCloseRequest._resolve(void 0), e._inFlightCloseRequest = void 0, e._state === "erroring" && (e._storedError = void 0, e._pendingAbortRequest !== void 0 && (e._pendingAbortRequest._resolve(), e._pendingAbortRequest = void 0)), e._state = "closed";
        const r = e._writer;
        r !== void 0 && Uo(r);
      }
      n$2(Wa, "WritableStreamFinishInFlightClose");
      function qa(e, t2) {
        e._inFlightCloseRequest._reject(t2), e._inFlightCloseRequest = void 0, e._pendingAbortRequest !== void 0 && (e._pendingAbortRequest._reject(t2), e._pendingAbortRequest = void 0), Jr(e, t2);
      }
      n$2(qa, "WritableStreamFinishInFlightCloseWithError");
      function he(e) {
        return !(e._closeRequest === void 0 && e._inFlightCloseRequest === void 0);
      }
      n$2(he, "WritableStreamCloseQueuedOrInFlight");
      function Oa(e) {
        return !(e._inFlightWriteRequest === void 0 && e._inFlightCloseRequest === void 0);
      }
      n$2(Oa, "WritableStreamHasOperationMarkedInFlight");
      function za(e) {
        e._inFlightCloseRequest = e._closeRequest, e._closeRequest = void 0;
      }
      n$2(za, "WritableStreamMarkCloseRequestInFlight");
      function Ia(e) {
        e._inFlightWriteRequest = e._writeRequests.shift();
      }
      n$2(Ia, "WritableStreamMarkFirstWriteRequestInFlight");
      function Jt(e) {
        e._closeRequest !== void 0 && (e._closeRequest._reject(e._storedError), e._closeRequest = void 0);
        const t2 = e._writer;
        t2 !== void 0 && an(t2, e._storedError);
      }
      n$2(Jt, "WritableStreamRejectCloseAndClosedPromiseIfNeeded");
      function tn(e, t2) {
        const r = e._writer;
        r !== void 0 && t2 !== e._backpressure && (t2 ? Ya(r) : ln(r)), e._backpressure = t2;
      }
      n$2(tn, "WritableStreamUpdateBackpressure");
      const Rn = class Rn {
        constructor(t2) {
          if (Se(t2, 1, "WritableStreamDefaultWriter"), Bo(t2, "First parameter"), Ze(t2)) throw new TypeError("This stream has already been locked for exclusive writing by another writer");
          this._ownerWritableStream = t2, t2._writer = this;
          const r = t2._state;
          if (r === "writable") !he(t2) && t2._backpressure ? nr(this) : xo(this), rr(this);
          else if (r === "erroring") sn(this, t2._storedError), rr(this);
          else if (r === "closed") xo(this), Va(this);
          else {
            const s = t2._storedError;
            sn(this, s), Mo(this, s);
          }
        }
        get closed() {
          return Le(this) ? this._closedPromise : b($e("closed"));
        }
        get desiredSize() {
          if (!Le(this)) throw $e("desiredSize");
          if (this._ownerWritableStream === void 0) throw Pt("desiredSize");
          return $a(this);
        }
        get ready() {
          return Le(this) ? this._readyPromise : b($e("ready"));
        }
        abort(t2 = void 0) {
          return Le(this) ? this._ownerWritableStream === void 0 ? b(Pt("abort")) : Fa(this, t2) : b($e("abort"));
        }
        close() {
          if (!Le(this)) return b($e("close"));
          const t2 = this._ownerWritableStream;
          return t2 === void 0 ? b(Pt("close")) : he(t2) ? b(/* @__PURE__ */ new TypeError("Cannot close an already-closing stream")) : Oo(this);
        }
        releaseLock() {
          if (!Le(this)) throw $e("releaseLock");
          this._ownerWritableStream !== void 0 && Io(this);
        }
        write(t2 = void 0) {
          return Le(this) ? this._ownerWritableStream === void 0 ? b(Pt("write to")) : Fo(this, t2) : b($e("write"));
        }
      };
      n$2(Rn, "WritableStreamDefaultWriter");
      let re = Rn;
      Object.defineProperties(re.prototype, {
        abort: { enumerable: true },
        close: { enumerable: true },
        releaseLock: { enumerable: true },
        write: { enumerable: true },
        closed: { enumerable: true },
        desiredSize: { enumerable: true },
        ready: { enumerable: true }
      }), h(re.prototype.abort, "abort"), h(re.prototype.close, "close"), h(re.prototype.releaseLock, "releaseLock"), h(re.prototype.write, "write"), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(re.prototype, Symbol.toStringTag, {
        value: "WritableStreamDefaultWriter",
        configurable: true
      });
      function Le(e) {
        return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_ownerWritableStream") ? false : e instanceof re;
      }
      n$2(Le, "IsWritableStreamDefaultWriter");
      function Fa(e, t2) {
        const r = e._ownerWritableStream;
        return Kt(r, t2);
      }
      n$2(Fa, "WritableStreamDefaultWriterAbort");
      function Oo(e) {
        const t2 = e._ownerWritableStream;
        return qo(t2);
      }
      n$2(Oo, "WritableStreamDefaultWriterClose");
      function ja(e) {
        const t2 = e._ownerWritableStream, r = t2._state;
        return he(t2) || r === "closed" ? T(void 0) : r === "errored" ? b(t2._storedError) : Oo(e);
      }
      n$2(ja, "WritableStreamDefaultWriterCloseWithErrorPropagation");
      function La(e, t2) {
        e._closedPromiseState === "pending" ? an(e, t2) : Qa(e, t2);
      }
      n$2(La, "WritableStreamDefaultWriterEnsureClosedPromiseRejected");
      function zo(e, t2) {
        e._readyPromiseState === "pending" ? No(e, t2) : Ga(e, t2);
      }
      n$2(zo, "WritableStreamDefaultWriterEnsureReadyPromiseRejected");
      function $a(e) {
        const t2 = e._ownerWritableStream, r = t2._state;
        return r === "errored" || r === "erroring" ? null : r === "closed" ? 0 : $o(t2._writableStreamController);
      }
      n$2($a, "WritableStreamDefaultWriterGetDesiredSize");
      function Io(e) {
        const t2 = e._ownerWritableStream, r = /* @__PURE__ */ new TypeError("Writer was released and can no longer be used to monitor the stream's closedness");
        zo(e, r), La(e, r), t2._writer = void 0, e._ownerWritableStream = void 0;
      }
      n$2(Io, "WritableStreamDefaultWriterRelease");
      function Fo(e, t2) {
        const r = e._ownerWritableStream, s = r._writableStreamController, u = Ua(s, t2);
        if (r !== e._ownerWritableStream) return b(Pt("write to"));
        const c = r._state;
        if (c === "errored") return b(r._storedError);
        if (he(r) || c === "closed") return b(/* @__PURE__ */ new TypeError("The stream is closing or closed and cannot be written to"));
        if (c === "erroring") return b(r._storedError);
        const d = Aa(r);
        return xa(s, t2, u), d;
      }
      n$2(Fo, "WritableStreamDefaultWriterWrite");
      const jo = {}, Tn = class Tn {
        constructor() {
          throw new TypeError("Illegal constructor");
        }
        get abortReason() {
          if (!rn(this)) throw on("abortReason");
          return this._abortReason;
        }
        get signal() {
          if (!rn(this)) throw on("signal");
          if (this._abortController === void 0) throw new TypeError("WritableStreamDefaultController.prototype.signal is not supported");
          return this._abortController.signal;
        }
        error(t2 = void 0) {
          if (!rn(this)) throw on("error");
          this._controlledWritableStream._state === "writable" && Do(this, t2);
        }
        [jt](t2) {
          const r = this._abortAlgorithm(t2);
          return Xt(this), r;
        }
        [Qn]() {
          Be(this);
        }
      };
      n$2(Tn, "WritableStreamDefaultController");
      let ke = Tn;
      Object.defineProperties(ke.prototype, {
        abortReason: { enumerable: true },
        signal: { enumerable: true },
        error: { enumerable: true }
      }), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(ke.prototype, Symbol.toStringTag, {
        value: "WritableStreamDefaultController",
        configurable: true
      });
      function rn(e) {
        return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_controlledWritableStream") ? false : e instanceof ke;
      }
      n$2(rn, "IsWritableStreamDefaultController");
      function Lo(e, t2, r, s, u, c, d, m) {
        t2._controlledWritableStream = e, e._writableStreamController = t2, t2._queue = void 0, t2._queueTotalSize = void 0, Be(t2), t2._abortReason = void 0, t2._abortController = va(), t2._started = false, t2._strategySizeAlgorithm = m, t2._strategyHWM = d, t2._writeAlgorithm = s, t2._closeAlgorithm = u, t2._abortAlgorithm = c;
        tn(e, nn(t2));
        g(T(r()), () => (t2._started = true, er(t2), null), (P) => (t2._started = true, Jr(e, P), null));
      }
      n$2(Lo, "SetUpWritableStreamDefaultController");
      function Da(e, t2, r, s) {
        const u = Object.create(ke.prototype);
        let c, d, m, R;
        t2.start !== void 0 ? c = n$2(() => t2.start(u), "startAlgorithm") : c = n$2(() => {
        }, "startAlgorithm"), t2.write !== void 0 ? d = n$2((y) => t2.write(y, u), "writeAlgorithm") : d = n$2(() => T(void 0), "writeAlgorithm"), t2.close !== void 0 ? m = n$2(() => t2.close(), "closeAlgorithm") : m = n$2(() => T(void 0), "closeAlgorithm"), t2.abort !== void 0 ? R = n$2((y) => t2.abort(y), "abortAlgorithm") : R = n$2(() => T(void 0), "abortAlgorithm"), Lo(e, u, c, d, m, R, r, s);
      }
      n$2(Da, "SetUpWritableStreamDefaultControllerFromUnderlyingSink");
      function Xt(e) {
        e._writeAlgorithm = void 0, e._closeAlgorithm = void 0, e._abortAlgorithm = void 0, e._strategySizeAlgorithm = void 0;
      }
      n$2(Xt, "WritableStreamDefaultControllerClearAlgorithms");
      function Ma(e) {
        Nr(e, jo, 0), er(e);
      }
      n$2(Ma, "WritableStreamDefaultControllerClose");
      function Ua(e, t2) {
        try {
          return e._strategySizeAlgorithm(t2);
        } catch (r) {
          return Ct(e, r), 1;
        }
      }
      n$2(Ua, "WritableStreamDefaultControllerGetChunkSize");
      function $o(e) {
        return e._strategyHWM - e._queueTotalSize;
      }
      n$2($o, "WritableStreamDefaultControllerGetDesiredSize");
      function xa(e, t2, r) {
        try {
          Nr(e, t2, r);
        } catch (u) {
          Ct(e, u);
          return;
        }
        const s = e._controlledWritableStream;
        if (!he(s) && s._state === "writable") tn(s, nn(e));
        er(e);
      }
      n$2(xa, "WritableStreamDefaultControllerWrite");
      function er(e) {
        const t2 = e._controlledWritableStream;
        if (!e._started || t2._inFlightWriteRequest !== void 0) return;
        if (t2._state === "erroring") {
          en(t2);
          return;
        }
        if (e._queue.length === 0) return;
        const s = na(e);
        s === jo ? Na(e) : Ha(e, s);
      }
      n$2(er, "WritableStreamDefaultControllerAdvanceQueueIfNeeded");
      function Ct(e, t2) {
        e._controlledWritableStream._state === "writable" && Do(e, t2);
      }
      n$2(Ct, "WritableStreamDefaultControllerErrorIfNeeded");
      function Na(e) {
        const t2 = e._controlledWritableStream;
        za(t2), xr(e);
        const r = e._closeAlgorithm();
        Xt(e), g(r, () => (Wa(t2), null), (s) => (qa(t2, s), null));
      }
      n$2(Na, "WritableStreamDefaultControllerProcessClose");
      function Ha(e, t2) {
        const r = e._controlledWritableStream;
        Ia(r);
        g(e._writeAlgorithm(t2), () => {
          Ba(r);
          const u = r._state;
          if (xr(e), !he(r) && u === "writable") {
            const c = nn(e);
            tn(r, c);
          }
          return er(e), null;
        }, (u) => (r._state === "writable" && Xt(e), ka(r, u), null));
      }
      n$2(Ha, "WritableStreamDefaultControllerProcessWrite");
      function nn(e) {
        return $o(e) <= 0;
      }
      n$2(nn, "WritableStreamDefaultControllerGetBackpressure");
      function Do(e, t2) {
        const r = e._controlledWritableStream;
        Xt(e), Xr(r, t2);
      }
      n$2(Do, "WritableStreamDefaultControllerError");
      function tr(e) {
        return /* @__PURE__ */ new TypeError(`WritableStream.prototype.${e} can only be used on a WritableStream`);
      }
      n$2(tr, "streamBrandCheckException$2");
      function on(e) {
        return /* @__PURE__ */ new TypeError(`WritableStreamDefaultController.prototype.${e} can only be used on a WritableStreamDefaultController`);
      }
      n$2(on, "defaultControllerBrandCheckException$2");
      function $e(e) {
        return /* @__PURE__ */ new TypeError(`WritableStreamDefaultWriter.prototype.${e} can only be used on a WritableStreamDefaultWriter`);
      }
      n$2($e, "defaultWriterBrandCheckException");
      function Pt(e) {
        return /* @__PURE__ */ new TypeError("Cannot " + e + " a stream using a released writer");
      }
      n$2(Pt, "defaultWriterLockException");
      function rr(e) {
        e._closedPromise = A((t2, r) => {
          e._closedPromise_resolve = t2, e._closedPromise_reject = r, e._closedPromiseState = "pending";
        });
      }
      n$2(rr, "defaultWriterClosedPromiseInitialize");
      function Mo(e, t2) {
        rr(e), an(e, t2);
      }
      n$2(Mo, "defaultWriterClosedPromiseInitializeAsRejected");
      function Va(e) {
        rr(e), Uo(e);
      }
      n$2(Va, "defaultWriterClosedPromiseInitializeAsResolved");
      function an(e, t2) {
        e._closedPromise_reject !== void 0 && (Q(e._closedPromise), e._closedPromise_reject(t2), e._closedPromise_resolve = void 0, e._closedPromise_reject = void 0, e._closedPromiseState = "rejected");
      }
      n$2(an, "defaultWriterClosedPromiseReject");
      function Qa(e, t2) {
        Mo(e, t2);
      }
      n$2(Qa, "defaultWriterClosedPromiseResetToRejected");
      function Uo(e) {
        e._closedPromise_resolve !== void 0 && (e._closedPromise_resolve(void 0), e._closedPromise_resolve = void 0, e._closedPromise_reject = void 0, e._closedPromiseState = "resolved");
      }
      n$2(Uo, "defaultWriterClosedPromiseResolve");
      function nr(e) {
        e._readyPromise = A((t2, r) => {
          e._readyPromise_resolve = t2, e._readyPromise_reject = r;
        }), e._readyPromiseState = "pending";
      }
      n$2(nr, "defaultWriterReadyPromiseInitialize");
      function sn(e, t2) {
        nr(e), No(e, t2);
      }
      n$2(sn, "defaultWriterReadyPromiseInitializeAsRejected");
      function xo(e) {
        nr(e), ln(e);
      }
      n$2(xo, "defaultWriterReadyPromiseInitializeAsResolved");
      function No(e, t2) {
        e._readyPromise_reject !== void 0 && (Q(e._readyPromise), e._readyPromise_reject(t2), e._readyPromise_resolve = void 0, e._readyPromise_reject = void 0, e._readyPromiseState = "rejected");
      }
      n$2(No, "defaultWriterReadyPromiseReject");
      function Ya(e) {
        nr(e);
      }
      n$2(Ya, "defaultWriterReadyPromiseReset");
      function Ga(e, t2) {
        sn(e, t2);
      }
      n$2(Ga, "defaultWriterReadyPromiseResetToRejected");
      function ln(e) {
        e._readyPromise_resolve !== void 0 && (e._readyPromise_resolve(void 0), e._readyPromise_resolve = void 0, e._readyPromise_reject = void 0, e._readyPromiseState = "fulfilled");
      }
      n$2(ln, "defaultWriterReadyPromiseResolve");
      function Za() {
        if (typeof globalThis < "u") return globalThis;
        if (typeof self < "u") return self;
        if (typeof n$1 < "u") return n$1;
      }
      n$2(Za, "getGlobals");
      const un = Za();
      function Ka(e) {
        if (!(typeof e == "function" || typeof e == "object") || e.name !== "DOMException") return false;
        try {
          return new e(), true;
        } catch {
          return false;
        }
      }
      n$2(Ka, "isDOMExceptionConstructor");
      function Ja() {
        const e = un?.DOMException;
        return Ka(e) ? e : void 0;
      }
      n$2(Ja, "getFromGlobal");
      function Xa() {
        const e = n$2(function(r, s) {
          this.message = r || "", this.name = s || "Error", Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
        }, "DOMException");
        return h(e, "DOMException"), e.prototype = Object.create(Error.prototype), Object.defineProperty(e.prototype, "constructor", {
          value: e,
          writable: true,
          configurable: true
        }), e;
      }
      n$2(Xa, "createPolyfill");
      const es = Ja() || Xa();
      function Ho(e, t2, r, s, u, c) {
        const d = Qe(e), m = ko(t2);
        e._disturbed = true;
        let R = false, y = T(void 0);
        return A((C, P) => {
          let B;
          if (c !== void 0) {
            if (B = n$2(() => {
              const _ = c.reason !== void 0 ? c.reason : new es("Aborted", "AbortError"), E = [];
              s || E.push(() => t2._state === "writable" ? Kt(t2, _) : T(void 0)), u || E.push(() => e._state === "readable" ? ie(e, _) : T(void 0)), N(() => Promise.all(E.map((k) => k())), true, _);
            }, "abortAlgorithm"), c.aborted) {
              B();
              return;
            }
            c.addEventListener("abort", B);
          }
          function ae() {
            return A((_, E) => {
              function k(Y) {
                Y ? _() : q(nt(), k, E);
              }
              n$2(k, "next"), k(false);
            });
          }
          n$2(ae, "pipeLoop");
          function nt() {
            return R ? T(true) : q(m._readyPromise, () => A((_, E) => {
              _t(d, {
                _chunkSteps: n$2((k) => {
                  y = q(Fo(m, k), void 0, f2), _(false);
                }, "_chunkSteps"),
                _closeSteps: n$2(() => _(true), "_closeSteps"),
                _errorSteps: E
              });
            }));
          }
          if (n$2(nt, "pipeStep"), Te(e, d._closedPromise, (_) => (s ? J(true, _) : N(() => Kt(t2, _), true, _), null)), Te(t2, m._closedPromise, (_) => (u ? J(true, _) : N(() => ie(e, _), true, _), null)), x(e, d._closedPromise, () => (r ? J() : N(() => ja(m)), null)), he(t2) || t2._state === "closed") {
            const _ = /* @__PURE__ */ new TypeError("the destination writable stream closed before all data could be piped to it");
            u ? J(true, _) : N(() => ie(e, _), true, _);
          }
          Q(ae());
          function Oe() {
            const _ = y;
            return q(y, () => _ !== y ? Oe() : void 0);
          }
          n$2(Oe, "waitForWritesToFinish");
          function Te(_, E, k) {
            _._state === "errored" ? k(_._storedError) : I(E, k);
          }
          n$2(Te, "isOrBecomesErrored");
          function x(_, E, k) {
            _._state === "closed" ? k() : V(E, k);
          }
          n$2(x, "isOrBecomesClosed");
          function N(_, E, k) {
            if (R) return;
            R = true, t2._state === "writable" && !he(t2) ? V(Oe(), Y) : Y();
            function Y() {
              return g(_(), () => Ce(E, k), (ot) => Ce(true, ot)), null;
            }
            n$2(Y, "doTheRest");
          }
          n$2(N, "shutdownWithAction");
          function J(_, E) {
            R || (R = true, t2._state === "writable" && !he(t2) ? V(Oe(), () => Ce(_, E)) : Ce(_, E));
          }
          n$2(J, "shutdown");
          function Ce(_, E) {
            return Io(m), _e(d), c !== void 0 && c.removeEventListener("abort", B), _ ? P(E) : C(void 0), null;
          }
          n$2(Ce, "finalize");
        });
      }
      n$2(Ho, "ReadableStreamPipeTo");
      const Cn = class Cn {
        constructor() {
          throw new TypeError("Illegal constructor");
        }
        get desiredSize() {
          if (!or(this)) throw ar("desiredSize");
          return fn(this);
        }
        close() {
          if (!or(this)) throw ar("close");
          if (!Je(this)) throw new TypeError("The stream is not in a state that permits close");
          De(this);
        }
        enqueue(t2 = void 0) {
          if (!or(this)) throw ar("enqueue");
          if (!Je(this)) throw new TypeError("The stream is not in a state that permits enqueue");
          return Ke(this, t2);
        }
        error(t2 = void 0) {
          if (!or(this)) throw ar("error");
          oe(this, t2);
        }
        [Ar](t2) {
          Be(this);
          const r = this._cancelAlgorithm(t2);
          return ir(this), r;
        }
        [Br](t2) {
          const r = this._controlledReadableStream;
          if (this._queue.length > 0) {
            const s = xr(this);
            this._closeRequested && this._queue.length === 0 ? (ir(this), At(r)) : vt(this), t2._chunkSteps(s);
          } else eo(r, t2), vt(this);
        }
        [kr]() {
        }
      };
      n$2(Cn, "ReadableStreamDefaultController");
      let ne = Cn;
      Object.defineProperties(ne.prototype, {
        close: { enumerable: true },
        enqueue: { enumerable: true },
        error: { enumerable: true },
        desiredSize: { enumerable: true }
      }), h(ne.prototype.close, "close"), h(ne.prototype.enqueue, "enqueue"), h(ne.prototype.error, "error"), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(ne.prototype, Symbol.toStringTag, {
        value: "ReadableStreamDefaultController",
        configurable: true
      });
      function or(e) {
        return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_controlledReadableStream") ? false : e instanceof ne;
      }
      n$2(or, "IsReadableStreamDefaultController");
      function vt(e) {
        if (!Vo(e)) return;
        if (e._pulling) {
          e._pullAgain = true;
          return;
        }
        e._pulling = true;
        g(e._pullAlgorithm(), () => (e._pulling = false, e._pullAgain && (e._pullAgain = false, vt(e)), null), (s) => (oe(e, s), null));
      }
      n$2(vt, "ReadableStreamDefaultControllerCallPullIfNeeded");
      function Vo(e) {
        const t2 = e._controlledReadableStream;
        return !Je(e) || !e._started ? false : !!(qe(t2) && $t(t2) > 0 || fn(e) > 0);
      }
      n$2(Vo, "ReadableStreamDefaultControllerShouldCallPull");
      function ir(e) {
        e._pullAlgorithm = void 0, e._cancelAlgorithm = void 0, e._strategySizeAlgorithm = void 0;
      }
      n$2(ir, "ReadableStreamDefaultControllerClearAlgorithms");
      function De(e) {
        if (!Je(e)) return;
        const t2 = e._controlledReadableStream;
        e._closeRequested = true, e._queue.length === 0 && (ir(e), At(t2));
      }
      n$2(De, "ReadableStreamDefaultControllerClose");
      function Ke(e, t2) {
        if (!Je(e)) return;
        const r = e._controlledReadableStream;
        if (qe(r) && $t(r) > 0) Lr(r, t2, false);
        else {
          let s;
          try {
            s = e._strategySizeAlgorithm(t2);
          } catch (u) {
            throw oe(e, u), u;
          }
          try {
            Nr(e, t2, s);
          } catch (u) {
            throw oe(e, u), u;
          }
        }
        vt(e);
      }
      n$2(Ke, "ReadableStreamDefaultControllerEnqueue");
      function oe(e, t2) {
        const r = e._controlledReadableStream;
        r._state === "readable" && (Be(e), ir(e), Zo(r, t2));
      }
      n$2(oe, "ReadableStreamDefaultControllerError");
      function fn(e) {
        const t2 = e._controlledReadableStream._state;
        return t2 === "errored" ? null : t2 === "closed" ? 0 : e._strategyHWM - e._queueTotalSize;
      }
      n$2(fn, "ReadableStreamDefaultControllerGetDesiredSize");
      function ts(e) {
        return !Vo(e);
      }
      n$2(ts, "ReadableStreamDefaultControllerHasBackpressure");
      function Je(e) {
        const t2 = e._controlledReadableStream._state;
        return !e._closeRequested && t2 === "readable";
      }
      n$2(Je, "ReadableStreamDefaultControllerCanCloseOrEnqueue");
      function Qo(e, t2, r, s, u, c, d) {
        t2._controlledReadableStream = e, t2._queue = void 0, t2._queueTotalSize = void 0, Be(t2), t2._started = false, t2._closeRequested = false, t2._pullAgain = false, t2._pulling = false, t2._strategySizeAlgorithm = d, t2._strategyHWM = c, t2._pullAlgorithm = s, t2._cancelAlgorithm = u, e._readableStreamController = t2;
        g(T(r()), () => (t2._started = true, vt(t2), null), (R) => (oe(t2, R), null));
      }
      n$2(Qo, "SetUpReadableStreamDefaultController");
      function rs(e, t2, r, s) {
        const u = Object.create(ne.prototype);
        let c, d, m;
        t2.start !== void 0 ? c = n$2(() => t2.start(u), "startAlgorithm") : c = n$2(() => {
        }, "startAlgorithm"), t2.pull !== void 0 ? d = n$2(() => t2.pull(u), "pullAlgorithm") : d = n$2(() => T(void 0), "pullAlgorithm"), t2.cancel !== void 0 ? m = n$2((R) => t2.cancel(R), "cancelAlgorithm") : m = n$2(() => T(void 0), "cancelAlgorithm"), Qo(e, u, c, d, m, r, s);
      }
      n$2(rs, "SetUpReadableStreamDefaultControllerFromUnderlyingSource");
      function ar(e) {
        return /* @__PURE__ */ new TypeError(`ReadableStreamDefaultController.prototype.${e} can only be used on a ReadableStreamDefaultController`);
      }
      n$2(ar, "defaultControllerBrandCheckException$1");
      function ns(e, t2) {
        return Ie(e._readableStreamController) ? is(e) : os(e);
      }
      n$2(ns, "ReadableStreamTee");
      function os(e, t2) {
        const r = Qe(e);
        let s = false, u = false, c = false, d = false, m, R, y, C, P;
        const B = A((x) => {
          P = x;
        });
        function ae() {
          return s ? (u = true, T(void 0)) : (s = true, _t(r, {
            _chunkSteps: n$2((N) => {
              ge(() => {
                u = false;
                const J = N, Ce = N;
                c || Ke(y._readableStreamController, J), d || Ke(C._readableStreamController, Ce), s = false, u && ae();
              });
            }, "_chunkSteps"),
            _closeSteps: n$2(() => {
              s = false, c || De(y._readableStreamController), d || De(C._readableStreamController), (!c || !d) && P(void 0);
            }, "_closeSteps"),
            _errorSteps: n$2(() => {
              s = false;
            }, "_errorSteps")
          }), T(void 0));
        }
        n$2(ae, "pullAlgorithm");
        function nt(x) {
          if (c = true, m = x, d) {
            const J = ie(e, St([m, R]));
            P(J);
          }
          return B;
        }
        n$2(nt, "cancel1Algorithm");
        function Oe(x) {
          if (d = true, R = x, c) {
            const J = ie(e, St([m, R]));
            P(J);
          }
          return B;
        }
        n$2(Oe, "cancel2Algorithm");
        function Te() {
        }
        return n$2(Te, "startAlgorithm"), y = Et(Te, ae, nt), C = Et(Te, ae, Oe), I(r._closedPromise, (x) => (oe(y._readableStreamController, x), oe(C._readableStreamController, x), (!c || !d) && P(void 0), null)), [y, C];
      }
      n$2(os, "ReadableStreamDefaultTee");
      function is(e) {
        let t2 = Qe(e), r = false, s = false, u = false, c = false, d = false, m, R, y, C, P;
        const B = A((_) => {
          P = _;
        });
        function ae(_) {
          I(_._closedPromise, (E) => (_ !== t2 || (K(y._readableStreamController, E), K(C._readableStreamController, E), (!c || !d) && P(void 0)), null));
        }
        n$2(ae, "forwardReaderError");
        function nt() {
          je(t2) && (_e(t2), t2 = Qe(e), ae(t2)), _t(t2, {
            _chunkSteps: n$2((E) => {
              ge(() => {
                s = false, u = false;
                const k = E;
                let Y = E;
                if (!c && !d) try {
                  Y = fo(E);
                } catch (ot) {
                  K(y._readableStreamController, ot), K(C._readableStreamController, ot), P(ie(e, ot));
                  return;
                }
                c || Ht(y._readableStreamController, k), d || Ht(C._readableStreamController, Y), r = false, s ? Te() : u && x();
              });
            }, "_chunkSteps"),
            _closeSteps: n$2(() => {
              r = false, c || wt(y._readableStreamController), d || wt(C._readableStreamController), y._readableStreamController._pendingPullIntos.length > 0 && Vt(y._readableStreamController, 0), C._readableStreamController._pendingPullIntos.length > 0 && Vt(C._readableStreamController, 0), (!c || !d) && P(void 0);
            }, "_closeSteps"),
            _errorSteps: n$2(() => {
              r = false;
            }, "_errorSteps")
          });
        }
        n$2(nt, "pullWithDefaultReader");
        function Oe(_, E) {
          Ee(t2) && (_e(t2), t2 = Co(e), ae(t2));
          const k = E ? C : y, Y = E ? y : C;
          Eo(t2, _, 1, {
            _chunkSteps: n$2((it) => {
              ge(() => {
                s = false, u = false;
                const at = E ? d : c;
                if (E ? c : d) at || Qt(k._readableStreamController, it);
                else {
                  let ui;
                  try {
                    ui = fo(it);
                  } catch (kn) {
                    K(k._readableStreamController, kn), K(Y._readableStreamController, kn), P(ie(e, kn));
                    return;
                  }
                  at || Qt(k._readableStreamController, it), Ht(Y._readableStreamController, ui);
                }
                r = false, s ? Te() : u && x();
              });
            }, "_chunkSteps"),
            _closeSteps: n$2((it) => {
              r = false;
              const at = E ? d : c, cr = E ? c : d;
              at || wt(k._readableStreamController), cr || wt(Y._readableStreamController), it !== void 0 && (at || Qt(k._readableStreamController, it), !cr && Y._readableStreamController._pendingPullIntos.length > 0 && Vt(Y._readableStreamController, 0)), (!at || !cr) && P(void 0);
            }, "_closeSteps"),
            _errorSteps: n$2(() => {
              r = false;
            }, "_errorSteps")
          });
        }
        n$2(Oe, "pullWithBYOBReader");
        function Te() {
          if (r) return s = true, T(void 0);
          r = true;
          const _ = Gr(y._readableStreamController);
          return _ === null ? nt() : Oe(_._view, false), T(void 0);
        }
        n$2(Te, "pull1Algorithm");
        function x() {
          if (r) return u = true, T(void 0);
          r = true;
          const _ = Gr(C._readableStreamController);
          return _ === null ? nt() : Oe(_._view, true), T(void 0);
        }
        n$2(x, "pull2Algorithm");
        function N(_) {
          if (c = true, m = _, d) {
            const k = ie(e, St([m, R]));
            P(k);
          }
          return B;
        }
        n$2(N, "cancel1Algorithm");
        function J(_) {
          if (d = true, R = _, c) {
            const k = ie(e, St([m, R]));
            P(k);
          }
          return B;
        }
        n$2(J, "cancel2Algorithm");
        function Ce() {
        }
        return n$2(Ce, "startAlgorithm"), y = Go(Ce, Te, N), C = Go(Ce, x, J), ae(t2), [y, C];
      }
      n$2(is, "ReadableByteStreamTee");
      function as(e) {
        return l(e) && typeof e.getReader < "u";
      }
      n$2(as, "isReadableStreamLike");
      function ss(e) {
        return as(e) ? us(e.getReader()) : ls(e);
      }
      n$2(ss, "ReadableStreamFrom");
      function ls(e) {
        let t2;
        const r = uo(e, "async"), s = f2;
        function u() {
          let d;
          try {
            d = Xi(r);
          } catch (R) {
            return b(R);
          }
          return F(T(d), (R) => {
            if (!l(R)) throw new TypeError("The promise returned by the iterator.next() method must fulfill with an object");
            if (ea(R)) De(t2._readableStreamController);
            else {
              const C = ta(R);
              Ke(t2._readableStreamController, C);
            }
          });
        }
        n$2(u, "pullAlgorithm");
        function c(d) {
          const m = r.iterator;
          let R;
          try {
            R = Ut(m, "return");
          } catch (P) {
            return b(P);
          }
          if (R === void 0) return T(void 0);
          let y;
          try {
            y = z(R, m, [d]);
          } catch (P) {
            return b(P);
          }
          return F(T(y), (P) => {
            if (!l(P)) throw new TypeError("The promise returned by the iterator.return() method must fulfill with an object");
          });
        }
        return n$2(c, "cancelAlgorithm"), t2 = Et(s, u, c, 0), t2;
      }
      n$2(ls, "ReadableStreamFromIterable");
      function us(e) {
        let t2;
        const r = f2;
        function s() {
          let c;
          try {
            c = e.read();
          } catch (d) {
            return b(d);
          }
          return F(c, (d) => {
            if (!l(d)) throw new TypeError("The promise returned by the reader.read() method must fulfill with an object");
            if (d.done) De(t2._readableStreamController);
            else {
              const m = d.value;
              Ke(t2._readableStreamController, m);
            }
          });
        }
        n$2(s, "pullAlgorithm");
        function u(c) {
          try {
            return T(e.cancel(c));
          } catch (d) {
            return b(d);
          }
        }
        return n$2(u, "cancelAlgorithm"), t2 = Et(r, s, u, 0), t2;
      }
      n$2(us, "ReadableStreamFromDefaultReader");
      function fs(e, t2) {
        ue(e, t2);
        const r = e, s = r?.autoAllocateChunkSize, u = r?.cancel, c = r?.pull, d = r?.start, m = r?.type;
        return {
          autoAllocateChunkSize: s === void 0 ? void 0 : Fr(s, `${t2} has member 'autoAllocateChunkSize' that`),
          cancel: u === void 0 ? void 0 : cs(u, r, `${t2} has member 'cancel' that`),
          pull: c === void 0 ? void 0 : ds(c, r, `${t2} has member 'pull' that`),
          start: d === void 0 ? void 0 : hs(d, r, `${t2} has member 'start' that`),
          type: m === void 0 ? void 0 : ps(m, `${t2} has member 'type' that`)
        };
      }
      n$2(fs, "convertUnderlyingDefaultOrByteSource");
      function cs(e, t2, r) {
        return Z(e, r), (s) => j(e, t2, [s]);
      }
      n$2(cs, "convertUnderlyingSourceCancelCallback");
      function ds(e, t2, r) {
        return Z(e, r), (s) => j(e, t2, [s]);
      }
      n$2(ds, "convertUnderlyingSourcePullCallback");
      function hs(e, t2, r) {
        return Z(e, r), (s) => z(e, t2, [s]);
      }
      n$2(hs, "convertUnderlyingSourceStartCallback");
      function ps(e, t2) {
        if (e = `${e}`, e !== "bytes") throw new TypeError(`${t2} '${e}' is not a valid enumeration value for ReadableStreamType`);
        return e;
      }
      n$2(ps, "convertReadableStreamType");
      function bs(e, t2) {
        return ue(e, t2), { preventCancel: !!e?.preventCancel };
      }
      n$2(bs, "convertIteratorOptions");
      function Yo(e, t2) {
        ue(e, t2);
        const r = e?.preventAbort, s = e?.preventCancel, u = e?.preventClose, c = e?.signal;
        return c !== void 0 && ms(c, `${t2} has member 'signal' that`), {
          preventAbort: !!r,
          preventCancel: !!s,
          preventClose: !!u,
          signal: c
        };
      }
      n$2(Yo, "convertPipeOptions");
      function ms(e, t2) {
        if (!Ca(e)) throw new TypeError(`${t2} is not an AbortSignal.`);
      }
      n$2(ms, "assertAbortSignal");
      function ys(e, t2) {
        ue(e, t2);
        const r = e?.readable;
        zr(r, "readable", "ReadableWritablePair"), jr(r, `${t2} has member 'readable' that`);
        const s = e?.writable;
        return zr(s, "writable", "ReadableWritablePair"), Bo(s, `${t2} has member 'writable' that`), {
          readable: r,
          writable: s
        };
      }
      n$2(ys, "convertReadableWritablePair");
      const Pn = class Pn {
        constructor(t2 = {}, r = {}) {
          t2 === void 0 ? t2 = null : Jn(t2, "First parameter");
          const s = Zt(r, "Second parameter"), u = fs(t2, "First parameter");
          if (cn(this), u.type === "bytes") {
            if (s.size !== void 0) throw new RangeError("The strategy for a byte stream cannot have a size function");
            const c = Tt(s, 0);
            ca(this, u, c);
          } else {
            const c = Gt(s), d = Tt(s, 1);
            rs(this, u, d, c);
          }
        }
        get locked() {
          if (!We(this)) throw Me("locked");
          return qe(this);
        }
        cancel(t2 = void 0) {
          return We(this) ? qe(this) ? b(/* @__PURE__ */ new TypeError("Cannot cancel a stream that already has a reader")) : ie(this, t2) : b(Me("cancel"));
        }
        getReader(t2 = void 0) {
          if (!We(this)) throw Me("getReader");
          return ha(t2, "First parameter").mode === void 0 ? Qe(this) : Co(this);
        }
        pipeThrough(t2, r = {}) {
          if (!We(this)) throw Me("pipeThrough");
          Se(t2, 1, "pipeThrough");
          const s = ys(t2, "First parameter"), u = Yo(r, "Second parameter");
          if (qe(this)) throw new TypeError("ReadableStream.prototype.pipeThrough cannot be used on a locked ReadableStream");
          if (Ze(s.writable)) throw new TypeError("ReadableStream.prototype.pipeThrough cannot be used on a locked WritableStream");
          return Q(Ho(this, s.writable, u.preventClose, u.preventAbort, u.preventCancel, u.signal)), s.readable;
        }
        pipeTo(t2, r = {}) {
          if (!We(this)) return b(Me("pipeTo"));
          if (t2 === void 0) return b("Parameter 1 is required in 'pipeTo'.");
          if (!Ge(t2)) return b(/* @__PURE__ */ new TypeError("ReadableStream.prototype.pipeTo's first argument must be a WritableStream"));
          let s;
          try {
            s = Yo(r, "Second parameter");
          } catch (u) {
            return b(u);
          }
          return qe(this) ? b(/* @__PURE__ */ new TypeError("ReadableStream.prototype.pipeTo cannot be used on a locked ReadableStream")) : Ze(t2) ? b(/* @__PURE__ */ new TypeError("ReadableStream.prototype.pipeTo cannot be used on a locked WritableStream")) : Ho(this, t2, s.preventClose, s.preventAbort, s.preventCancel, s.signal);
        }
        tee() {
          if (!We(this)) throw Me("tee");
          return St(ns(this));
        }
        values(t2 = void 0) {
          if (!We(this)) throw Me("values");
          const r = bs(t2, "First parameter");
          return Ki(this, r.preventCancel);
        }
        [Ur](t2) {
          return this.values(t2);
        }
        static from(t2) {
          return ss(t2);
        }
      };
      n$2(Pn, "ReadableStream");
      let L = Pn;
      Object.defineProperties(L, { from: { enumerable: true } }), Object.defineProperties(L.prototype, {
        cancel: { enumerable: true },
        getReader: { enumerable: true },
        pipeThrough: { enumerable: true },
        pipeTo: { enumerable: true },
        tee: { enumerable: true },
        values: { enumerable: true },
        locked: { enumerable: true }
      }), h(L.from, "from"), h(L.prototype.cancel, "cancel"), h(L.prototype.getReader, "getReader"), h(L.prototype.pipeThrough, "pipeThrough"), h(L.prototype.pipeTo, "pipeTo"), h(L.prototype.tee, "tee"), h(L.prototype.values, "values"), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(L.prototype, Symbol.toStringTag, {
        value: "ReadableStream",
        configurable: true
      }), Object.defineProperty(L.prototype, Ur, {
        value: L.prototype.values,
        writable: true,
        configurable: true
      });
      function Et(e, t2, r, s = 1, u = () => 1) {
        const c = Object.create(L.prototype);
        cn(c);
        return Qo(c, Object.create(ne.prototype), e, t2, r, s, u), c;
      }
      n$2(Et, "CreateReadableStream");
      function Go(e, t2, r) {
        const s = Object.create(L.prototype);
        cn(s);
        return To(s, Object.create(te.prototype), e, t2, r, 0, void 0), s;
      }
      n$2(Go, "CreateReadableByteStream");
      function cn(e) {
        e._state = "readable", e._reader = void 0, e._storedError = void 0, e._disturbed = false;
      }
      n$2(cn, "InitializeReadableStream");
      function We(e) {
        return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_readableStreamController") ? false : e instanceof L;
      }
      n$2(We, "IsReadableStream");
      function qe(e) {
        return e._reader !== void 0;
      }
      n$2(qe, "IsReadableStreamLocked");
      function ie(e, t2) {
        if (e._disturbed = true, e._state === "closed") return T(void 0);
        if (e._state === "errored") return b(e._storedError);
        At(e);
        const r = e._reader;
        if (r !== void 0 && je(r)) {
          const u = r._readIntoRequests;
          r._readIntoRequests = new D(), u.forEach((c) => {
            c._closeSteps(void 0);
          });
        }
        return F(e._readableStreamController[Ar](t2), f2);
      }
      n$2(ie, "ReadableStreamCancel");
      function At(e) {
        e._state = "closed";
        const t2 = e._reader;
        if (t2 !== void 0 && (Zn(t2), Ee(t2))) {
          const r = t2._readRequests;
          t2._readRequests = new D(), r.forEach((s) => {
            s._closeSteps();
          });
        }
      }
      n$2(At, "ReadableStreamClose");
      function Zo(e, t2) {
        e._state = "errored", e._storedError = t2;
        const r = e._reader;
        r !== void 0 && (Or(r, t2), Ee(r) ? ro(r, t2) : Ao(r, t2));
      }
      n$2(Zo, "ReadableStreamError");
      function Me(e) {
        return /* @__PURE__ */ new TypeError(`ReadableStream.prototype.${e} can only be used on a ReadableStream`);
      }
      n$2(Me, "streamBrandCheckException$1");
      function Ko(e, t2) {
        ue(e, t2);
        const r = e?.highWaterMark;
        return zr(r, "highWaterMark", "QueuingStrategyInit"), { highWaterMark: Ir(r) };
      }
      n$2(Ko, "convertQueuingStrategyInit");
      const Jo = n$2((e) => e.byteLength, "byteLengthSizeFunction");
      h(Jo, "size");
      const vn = class vn {
        constructor(t2) {
          Se(t2, 1, "ByteLengthQueuingStrategy"), t2 = Ko(t2, "First parameter"), this._byteLengthQueuingStrategyHighWaterMark = t2.highWaterMark;
        }
        get highWaterMark() {
          if (!ei(this)) throw Xo("highWaterMark");
          return this._byteLengthQueuingStrategyHighWaterMark;
        }
        get size() {
          if (!ei(this)) throw Xo("size");
          return Jo;
        }
      };
      n$2(vn, "ByteLengthQueuingStrategy");
      let Xe = vn;
      Object.defineProperties(Xe.prototype, {
        highWaterMark: { enumerable: true },
        size: { enumerable: true }
      }), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(Xe.prototype, Symbol.toStringTag, {
        value: "ByteLengthQueuingStrategy",
        configurable: true
      });
      function Xo(e) {
        return /* @__PURE__ */ new TypeError(`ByteLengthQueuingStrategy.prototype.${e} can only be used on a ByteLengthQueuingStrategy`);
      }
      n$2(Xo, "byteLengthBrandCheckException");
      function ei(e) {
        return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_byteLengthQueuingStrategyHighWaterMark") ? false : e instanceof Xe;
      }
      n$2(ei, "IsByteLengthQueuingStrategy");
      const ti = n$2(() => 1, "countSizeFunction");
      h(ti, "size");
      const En = class En {
        constructor(t2) {
          Se(t2, 1, "CountQueuingStrategy"), t2 = Ko(t2, "First parameter"), this._countQueuingStrategyHighWaterMark = t2.highWaterMark;
        }
        get highWaterMark() {
          if (!ni(this)) throw ri("highWaterMark");
          return this._countQueuingStrategyHighWaterMark;
        }
        get size() {
          if (!ni(this)) throw ri("size");
          return ti;
        }
      };
      n$2(En, "CountQueuingStrategy");
      let et = En;
      Object.defineProperties(et.prototype, {
        highWaterMark: { enumerable: true },
        size: { enumerable: true }
      }), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(et.prototype, Symbol.toStringTag, {
        value: "CountQueuingStrategy",
        configurable: true
      });
      function ri(e) {
        return /* @__PURE__ */ new TypeError(`CountQueuingStrategy.prototype.${e} can only be used on a CountQueuingStrategy`);
      }
      n$2(ri, "countBrandCheckException");
      function ni(e) {
        return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_countQueuingStrategyHighWaterMark") ? false : e instanceof et;
      }
      n$2(ni, "IsCountQueuingStrategy");
      function gs(e, t2) {
        ue(e, t2);
        const r = e?.cancel, s = e?.flush, u = e?.readableType, c = e?.start, d = e?.transform, m = e?.writableType;
        return {
          cancel: r === void 0 ? void 0 : Rs(r, e, `${t2} has member 'cancel' that`),
          flush: s === void 0 ? void 0 : _s(s, e, `${t2} has member 'flush' that`),
          readableType: u,
          start: c === void 0 ? void 0 : Ss(c, e, `${t2} has member 'start' that`),
          transform: d === void 0 ? void 0 : ws(d, e, `${t2} has member 'transform' that`),
          writableType: m
        };
      }
      n$2(gs, "convertTransformer");
      function _s(e, t2, r) {
        return Z(e, r), (s) => j(e, t2, [s]);
      }
      n$2(_s, "convertTransformerFlushCallback");
      function Ss(e, t2, r) {
        return Z(e, r), (s) => z(e, t2, [s]);
      }
      n$2(Ss, "convertTransformerStartCallback");
      function ws(e, t2, r) {
        return Z(e, r), (s, u) => j(e, t2, [s, u]);
      }
      n$2(ws, "convertTransformerTransformCallback");
      function Rs(e, t2, r) {
        return Z(e, r), (s) => j(e, t2, [s]);
      }
      n$2(Rs, "convertTransformerCancelCallback");
      const An = class An {
        constructor(t2 = {}, r = {}, s = {}) {
          t2 === void 0 && (t2 = null);
          const u = Zt(r, "Second parameter"), c = Zt(s, "Third parameter"), d = gs(t2, "First parameter");
          if (d.readableType !== void 0) throw new RangeError("Invalid readableType specified");
          if (d.writableType !== void 0) throw new RangeError("Invalid writableType specified");
          const m = Tt(c, 0), R = Gt(c), y = Tt(u, 1), C = Gt(u);
          let P;
          const B = A((ae) => {
            P = ae;
          });
          Ts(this, B, y, C, m, R), Ps(this, d), d.start !== void 0 ? P(d.start(this._transformStreamController)) : P(void 0);
        }
        get readable() {
          if (!oi(this)) throw li("readable");
          return this._readable;
        }
        get writable() {
          if (!oi(this)) throw li("writable");
          return this._writable;
        }
      };
      n$2(An, "TransformStream");
      let tt = An;
      Object.defineProperties(tt.prototype, {
        readable: { enumerable: true },
        writable: { enumerable: true }
      }), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(tt.prototype, Symbol.toStringTag, {
        value: "TransformStream",
        configurable: true
      });
      function Ts(e, t2, r, s, u, c) {
        function d() {
          return t2;
        }
        n$2(d, "startAlgorithm");
        function m(B) {
          return As(e, B);
        }
        n$2(m, "writeAlgorithm");
        function R(B) {
          return Bs(e, B);
        }
        n$2(R, "abortAlgorithm");
        function y() {
          return ks(e);
        }
        n$2(y, "closeAlgorithm"), e._writable = Ea(d, m, y, R, r, s);
        function C() {
          return Ws(e);
        }
        n$2(C, "pullAlgorithm");
        function P(B) {
          return qs(e, B);
        }
        n$2(P, "cancelAlgorithm"), e._readable = Et(d, C, P, u, c), e._backpressure = void 0, e._backpressureChangePromise = void 0, e._backpressureChangePromise_resolve = void 0, sr(e, true), e._transformStreamController = void 0;
      }
      n$2(Ts, "InitializeTransformStream");
      function oi(e) {
        return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_transformStreamController") ? false : e instanceof tt;
      }
      n$2(oi, "IsTransformStream");
      function ii(e, t2) {
        oe(e._readable._readableStreamController, t2), dn(e, t2);
      }
      n$2(ii, "TransformStreamError");
      function dn(e, t2) {
        ur(e._transformStreamController), Ct(e._writable._writableStreamController, t2), hn(e);
      }
      n$2(dn, "TransformStreamErrorWritableAndUnblockWrite");
      function hn(e) {
        e._backpressure && sr(e, false);
      }
      n$2(hn, "TransformStreamUnblockWrite");
      function sr(e, t2) {
        e._backpressureChangePromise !== void 0 && e._backpressureChangePromise_resolve(), e._backpressureChangePromise = A((r) => {
          e._backpressureChangePromise_resolve = r;
        }), e._backpressure = t2;
      }
      n$2(sr, "TransformStreamSetBackpressure");
      const Bn = class Bn {
        constructor() {
          throw new TypeError("Illegal constructor");
        }
        get desiredSize() {
          if (!lr(this)) throw fr("desiredSize");
          const t2 = this._controlledTransformStream._readable._readableStreamController;
          return fn(t2);
        }
        enqueue(t2 = void 0) {
          if (!lr(this)) throw fr("enqueue");
          ai(this, t2);
        }
        error(t2 = void 0) {
          if (!lr(this)) throw fr("error");
          vs(this, t2);
        }
        terminate() {
          if (!lr(this)) throw fr("terminate");
          Es(this);
        }
      };
      n$2(Bn, "TransformStreamDefaultController");
      let pe = Bn;
      Object.defineProperties(pe.prototype, {
        enqueue: { enumerable: true },
        error: { enumerable: true },
        terminate: { enumerable: true },
        desiredSize: { enumerable: true }
      }), h(pe.prototype.enqueue, "enqueue"), h(pe.prototype.error, "error"), h(pe.prototype.terminate, "terminate"), typeof Symbol.toStringTag == "symbol" && Object.defineProperty(pe.prototype, Symbol.toStringTag, {
        value: "TransformStreamDefaultController",
        configurable: true
      });
      function lr(e) {
        return !l(e) || !Object.prototype.hasOwnProperty.call(e, "_controlledTransformStream") ? false : e instanceof pe;
      }
      n$2(lr, "IsTransformStreamDefaultController");
      function Cs(e, t2, r, s, u) {
        t2._controlledTransformStream = e, e._transformStreamController = t2, t2._transformAlgorithm = r, t2._flushAlgorithm = s, t2._cancelAlgorithm = u, t2._finishPromise = void 0, t2._finishPromise_resolve = void 0, t2._finishPromise_reject = void 0;
      }
      n$2(Cs, "SetUpTransformStreamDefaultController");
      function Ps(e, t2) {
        const r = Object.create(pe.prototype);
        let s, u, c;
        t2.transform !== void 0 ? s = n$2((d) => t2.transform(d, r), "transformAlgorithm") : s = n$2((d) => {
          try {
            return ai(r, d), T(void 0);
          } catch (m) {
            return b(m);
          }
        }, "transformAlgorithm"), t2.flush !== void 0 ? u = n$2(() => t2.flush(r), "flushAlgorithm") : u = n$2(() => T(void 0), "flushAlgorithm"), t2.cancel !== void 0 ? c = n$2((d) => t2.cancel(d), "cancelAlgorithm") : c = n$2(() => T(void 0), "cancelAlgorithm"), Cs(e, r, s, u, c);
      }
      n$2(Ps, "SetUpTransformStreamDefaultControllerFromTransformer");
      function ur(e) {
        e._transformAlgorithm = void 0, e._flushAlgorithm = void 0, e._cancelAlgorithm = void 0;
      }
      n$2(ur, "TransformStreamDefaultControllerClearAlgorithms");
      function ai(e, t2) {
        const r = e._controlledTransformStream, s = r._readable._readableStreamController;
        if (!Je(s)) throw new TypeError("Readable side is not in a state that permits enqueue");
        try {
          Ke(s, t2);
        } catch (c) {
          throw dn(r, c), r._readable._storedError;
        }
        ts(s) !== r._backpressure && sr(r, true);
      }
      n$2(ai, "TransformStreamDefaultControllerEnqueue");
      function vs(e, t2) {
        ii(e._controlledTransformStream, t2);
      }
      n$2(vs, "TransformStreamDefaultControllerError");
      function si(e, t2) {
        return F(e._transformAlgorithm(t2), void 0, (s) => {
          throw ii(e._controlledTransformStream, s), s;
        });
      }
      n$2(si, "TransformStreamDefaultControllerPerformTransform");
      function Es(e) {
        const t2 = e._controlledTransformStream, r = t2._readable._readableStreamController;
        De(r);
        dn(t2, /* @__PURE__ */ new TypeError("TransformStream terminated"));
      }
      n$2(Es, "TransformStreamDefaultControllerTerminate");
      function As(e, t2) {
        const r = e._transformStreamController;
        if (e._backpressure) {
          const s = e._backpressureChangePromise;
          return F(s, () => {
            const u = e._writable;
            if (u._state === "erroring") throw u._storedError;
            return si(r, t2);
          });
        }
        return si(r, t2);
      }
      n$2(As, "TransformStreamDefaultSinkWriteAlgorithm");
      function Bs(e, t2) {
        const r = e._transformStreamController;
        if (r._finishPromise !== void 0) return r._finishPromise;
        const s = e._readable;
        r._finishPromise = A((c, d) => {
          r._finishPromise_resolve = c, r._finishPromise_reject = d;
        });
        const u = r._cancelAlgorithm(t2);
        return ur(r), g(u, () => (s._state === "errored" ? rt(r, s._storedError) : (oe(s._readableStreamController, t2), pn(r)), null), (c) => (oe(s._readableStreamController, c), rt(r, c), null)), r._finishPromise;
      }
      n$2(Bs, "TransformStreamDefaultSinkAbortAlgorithm");
      function ks(e) {
        const t2 = e._transformStreamController;
        if (t2._finishPromise !== void 0) return t2._finishPromise;
        const r = e._readable;
        t2._finishPromise = A((u, c) => {
          t2._finishPromise_resolve = u, t2._finishPromise_reject = c;
        });
        const s = t2._flushAlgorithm();
        return ur(t2), g(s, () => (r._state === "errored" ? rt(t2, r._storedError) : (De(r._readableStreamController), pn(t2)), null), (u) => (oe(r._readableStreamController, u), rt(t2, u), null)), t2._finishPromise;
      }
      n$2(ks, "TransformStreamDefaultSinkCloseAlgorithm");
      function Ws(e) {
        return sr(e, false), e._backpressureChangePromise;
      }
      n$2(Ws, "TransformStreamDefaultSourcePullAlgorithm");
      function qs(e, t2) {
        const r = e._transformStreamController;
        if (r._finishPromise !== void 0) return r._finishPromise;
        const s = e._writable;
        r._finishPromise = A((c, d) => {
          r._finishPromise_resolve = c, r._finishPromise_reject = d;
        });
        const u = r._cancelAlgorithm(t2);
        return ur(r), g(u, () => (s._state === "errored" ? rt(r, s._storedError) : (Ct(s._writableStreamController, t2), hn(e), pn(r)), null), (c) => (Ct(s._writableStreamController, c), hn(e), rt(r, c), null)), r._finishPromise;
      }
      n$2(qs, "TransformStreamDefaultSourceCancelAlgorithm");
      function fr(e) {
        return /* @__PURE__ */ new TypeError(`TransformStreamDefaultController.prototype.${e} can only be used on a TransformStreamDefaultController`);
      }
      n$2(fr, "defaultControllerBrandCheckException");
      function pn(e) {
        e._finishPromise_resolve !== void 0 && (e._finishPromise_resolve(), e._finishPromise_resolve = void 0, e._finishPromise_reject = void 0);
      }
      n$2(pn, "defaultControllerFinishPromiseResolve");
      function rt(e, t2) {
        e._finishPromise_reject !== void 0 && (Q(e._finishPromise), e._finishPromise_reject(t2), e._finishPromise_resolve = void 0, e._finishPromise_reject = void 0);
      }
      n$2(rt, "defaultControllerFinishPromiseReject");
      function li(e) {
        return /* @__PURE__ */ new TypeError(`TransformStream.prototype.${e} can only be used on a TransformStream`);
      }
      n$2(li, "streamBrandCheckException"), a.ByteLengthQueuingStrategy = Xe, a.CountQueuingStrategy = et, a.ReadableByteStreamController = te, a.ReadableStream = L, a.ReadableStreamBYOBReader = ce, a.ReadableStreamBYOBRequest = Re, a.ReadableStreamDefaultController = ne, a.ReadableStreamDefaultReader = fe, a.TransformStream = tt, a.TransformStreamDefaultController = pe, a.WritableStream = de, a.WritableStreamDefaultController = ke, a.WritableStreamDefaultWriter = re;
    });
  })(kt, kt.exports)), kt.exports;
}
n$2(Ns, "requirePonyfill_es2018");
var mi;
function Hs() {
  if (mi) return pi;
  mi = 1;
  const i = 65536;
  if (!globalThis.ReadableStream) try {
    const o2 = __require("node:process"), { emitWarning: a } = o2;
    try {
      o2.emitWarning = () => {
      }, Object.assign(globalThis, __require("node:stream/web")), o2.emitWarning = a;
    } catch (f2) {
      throw o2.emitWarning = a, f2;
    }
  } catch {
    Object.assign(globalThis, Ns());
  }
  try {
    const { Blob: o2 } = __require("buffer");
    o2 && !o2.prototype.stream && (o2.prototype.stream = n$2(function(f2) {
      let l = 0;
      const p = this;
      return new ReadableStream({
        type: "bytes",
        async pull(h) {
          const v = await p.slice(l, Math.min(p.size, l + i)).arrayBuffer();
          l += v.byteLength, h.enqueue(new Uint8Array(v)), l === p.size && h.close();
        }
      });
    }, "name"));
  } catch {
  }
  return pi;
}
n$2(Hs, "requireStreams"), Hs();
/*! fetch-blob. MIT License. Jimmy Wärting <https://jimmy.warting.se/opensource> */
var yi = 65536;
async function* Wn(i, o2 = true) {
  for (const a of i) if ("stream" in a) yield* a.stream();
  else if (ArrayBuffer.isView(a)) if (o2) {
    let f2 = a.byteOffset;
    const l = a.byteOffset + a.byteLength;
    for (; f2 !== l; ) {
      const p = Math.min(l - f2, yi), h = a.buffer.slice(f2, f2 + p);
      f2 += h.byteLength, yield new Uint8Array(h);
    }
  } else yield a;
  else {
    let f2 = 0, l = a;
    for (; f2 !== l.size; ) {
      const h = await l.slice(f2, Math.min(l.size, f2 + yi)).arrayBuffer();
      f2 += h.byteLength, yield new Uint8Array(h);
    }
  }
}
n$2(Wn, "toIterator");
var gi = (ze = class {
  constructor(o2 = [], a = {}) {
    be(this, ve, []);
    be(this, zt, "");
    be(this, bt, 0);
    be(this, Cr, "transparent");
    if (typeof o2 != "object" || o2 === null) throw new TypeError("Failed to construct 'Blob': The provided value cannot be converted to a sequence.");
    if (typeof o2[Symbol.iterator] != "function") throw new TypeError("Failed to construct 'Blob': The object must have a callable @@iterator property.");
    if (typeof a != "object" && typeof a != "function") throw new TypeError("Failed to construct 'Blob': parameter 2 cannot convert to dictionary.");
    a === null && (a = {});
    const f2 = new TextEncoder();
    for (const p of o2) {
      let h;
      ArrayBuffer.isView(p) ? h = new Uint8Array(p.buffer.slice(p.byteOffset, p.byteOffset + p.byteLength)) : p instanceof ArrayBuffer ? h = new Uint8Array(p.slice(0)) : p instanceof ze ? h = p : h = f2.encode(`${p}`), X(this, bt, O(this, bt) + (ArrayBuffer.isView(h) ? h.byteLength : h.size)), O(this, ve).push(h);
    }
    X(this, Cr, `${a.endings === void 0 ? "transparent" : a.endings}`);
    const l = a.type === void 0 ? "" : String(a.type);
    X(this, zt, /^[\x20-\x7E]*$/.test(l) ? l : "");
  }
  get size() {
    return O(this, bt);
  }
  get type() {
    return O(this, zt);
  }
  async text() {
    const o2 = new TextDecoder();
    let a = "";
    for await (const f2 of Wn(O(this, ve), false)) a += o2.decode(f2, { stream: true });
    return a += o2.decode(), a;
  }
  async arrayBuffer() {
    const o2 = new Uint8Array(this.size);
    let a = 0;
    for await (const f2 of Wn(O(this, ve), false)) o2.set(f2, a), a += f2.length;
    return o2.buffer;
  }
  stream() {
    const o2 = Wn(O(this, ve), true);
    return new globalThis.ReadableStream({
      type: "bytes",
      async pull(a) {
        const f2 = await o2.next();
        f2.done ? a.close() : a.enqueue(f2.value);
      },
      async cancel() {
        await o2.return();
      }
    });
  }
  slice(o2 = 0, a = this.size, f2 = "") {
    const { size: l } = this;
    let p = o2 < 0 ? Math.max(l + o2, 0) : Math.min(o2, l), h = a < 0 ? Math.max(l + a, 0) : Math.min(a, l);
    const S = Math.max(h - p, 0), v = O(this, ve), w = [];
    let A = 0;
    for (const b of v) {
      if (A >= S) break;
      const q = ArrayBuffer.isView(b) ? b.byteLength : b.size;
      if (p && q <= p) p -= q, h -= q;
      else {
        let g;
        ArrayBuffer.isView(b) ? (g = b.subarray(p, Math.min(q, h)), A += g.byteLength) : (g = b.slice(p, Math.min(q, h)), A += g.size), h -= q, w.push(g), p = 0;
      }
    }
    const T = new ze([], { type: String(f2).toLowerCase() });
    return X(T, bt, S), X(T, ve, w), T;
  }
  get [Symbol.toStringTag]() {
    return "Blob";
  }
  static [Symbol.hasInstance](o2) {
    return o2 && typeof o2 == "object" && typeof o2.constructor == "function" && (typeof o2.stream == "function" || typeof o2.arrayBuffer == "function") && /^(Blob|File)$/.test(o2[Symbol.toStringTag]);
  }
}, ve = /* @__PURE__ */ new WeakMap(), zt = /* @__PURE__ */ new WeakMap(), bt = /* @__PURE__ */ new WeakMap(), Cr = /* @__PURE__ */ new WeakMap(), n$2(ze, "Blob"), ze);
Object.defineProperties(gi.prototype, {
  size: { enumerable: true },
  type: { enumerable: true },
  slice: { enumerable: true }
});
var ut = gi;
var qn = (mt = class extends ut {
  constructor(a, f2, l = {}) {
    if (arguments.length < 2) throw new TypeError(`Failed to construct 'File': 2 arguments required, but only ${arguments.length} present.`);
    super(a, l);
    be(this, It, 0);
    be(this, Ft, "");
    l === null && (l = {});
    const p = l.lastModified === void 0 ? Date.now() : Number(l.lastModified);
    Number.isNaN(p) || X(this, It, p), X(this, Ft, String(f2));
  }
  get name() {
    return O(this, Ft);
  }
  get lastModified() {
    return O(this, It);
  }
  get [Symbol.toStringTag]() {
    return "File";
  }
  static [Symbol.hasInstance](a) {
    return !!a && a instanceof ut && /^(File)$/.test(a[Symbol.toStringTag]);
  }
}, It = /* @__PURE__ */ new WeakMap(), Ft = /* @__PURE__ */ new WeakMap(), n$2(mt, "File"), mt);
/*! formdata-polyfill. MIT License. Jimmy Wärting <https://jimmy.warting.se/opensource> */
var { toStringTag: Wt, iterator: Qs, hasInstance: Ys } = Symbol, _i = Math.random, Gs = "append,set,get,getAll,delete,keys,values,entries,forEach,constructor".split(","), Si = n$2((i, o2, a) => (i += "", /^(Blob|File)$/.test(o2 && o2[Wt]) ? [(a = a !== void 0 ? a + "" : o2[Wt] == "File" ? o2.name : "blob", i), o2.name !== a || o2[Wt] == "blob" ? new qn([o2], a, o2) : o2] : [i, o2 + ""]), "f"), On = n$2((i, o2) => (o2 ? i : i.replace(/\r?\n|\r/g, `\r
`)).replace(/\n/g, "%0A").replace(/\r/g, "%0D").replace(/"/g, "%22"), "e$1"), Ue = n$2((i, o2, a) => {
  if (o2.length < a) throw new TypeError(`Failed to execute '${i}' on 'FormData': ${a} arguments required, but only ${o2.length} present.`);
}, "x");
var br = (yt = class {
  constructor(...o2) {
    be(this, ee, []);
    if (o2.length) throw new TypeError("Failed to construct 'FormData': parameter 1 is not of type 'HTMLFormElement'.");
  }
  get [Wt]() {
    return "FormData";
  }
  [Qs]() {
    return this.entries();
  }
  static [Ys](o2) {
    return o2 && typeof o2 == "object" && o2[Wt] === "FormData" && !Gs.some((a) => typeof o2[a] != "function");
  }
  append(...o2) {
    Ue("append", arguments, 2), O(this, ee).push(Si(...o2));
  }
  delete(o2) {
    Ue("delete", arguments, 1), o2 += "", X(this, ee, O(this, ee).filter(([a]) => a !== o2));
  }
  get(o2) {
    Ue("get", arguments, 1), o2 += "";
    for (var a = O(this, ee), f2 = a.length, l = 0; l < f2; l++) if (a[l][0] === o2) return a[l][1];
    return null;
  }
  getAll(o2, a) {
    return Ue("getAll", arguments, 1), a = [], o2 += "", O(this, ee).forEach((f2) => f2[0] === o2 && a.push(f2[1])), a;
  }
  has(o2) {
    return Ue("has", arguments, 1), o2 += "", O(this, ee).some((a) => a[0] === o2);
  }
  forEach(o2, a) {
    Ue("forEach", arguments, 1);
    for (var [f2, l] of this) o2.call(a, l, f2, this);
  }
  set(...o2) {
    Ue("set", arguments, 2);
    var a = [], f2 = true;
    o2 = Si(...o2), O(this, ee).forEach((l) => {
      l[0] === o2[0] ? f2 && (f2 = !a.push(o2)) : a.push(l);
    }), f2 && a.push(o2), X(this, ee, a);
  }
  *entries() {
    yield* O(this, ee);
  }
  *keys() {
    for (var [o2] of this) yield o2;
  }
  *values() {
    for (var [, o2] of this) yield o2;
  }
}, ee = /* @__PURE__ */ new WeakMap(), n$2(yt, "FormData"), yt);
function Zs(i, o2 = ut) {
  var a = `${_i()}${_i()}`.replace(/\./g, "").slice(-28).padStart(32, "-"), f2 = [], l = `--${a}\r
Content-Disposition: form-data; name="`;
  return i.forEach((p, h) => typeof p == "string" ? f2.push(l + On(h) + `"\r
\r
${p.replace(/\r(?!\n)|(?<!\r)\n/g, `\r
`)}\r
`) : f2.push(l + On(h) + `"; filename="${On(p.name, 1)}"\r
Content-Type: ${p.type || "application/octet-stream"}\r
\r
`, p, `\r
`)), f2.push(`--${a}--`), new o2(f2, { type: "multipart/form-data; boundary=" + a });
}
n$2(Zs, "formDataToBlob");
var Un = class Un2 extends Error {
  constructor(o2, a) {
    super(o2), Error.captureStackTrace(this, this.constructor), this.type = a;
  }
  get name() {
    return this.constructor.name;
  }
  get [Symbol.toStringTag]() {
    return this.constructor.name;
  }
};
n$2(Un, "FetchBaseError");
var ft = Un;
var xn = class xn2 extends ft {
  constructor(o2, a, f2) {
    super(o2, a), f2 && (this.code = this.errno = f2.code, this.erroredSysCall = f2.syscall);
  }
};
n$2(xn, "FetchError");
var G = xn;
var mr = Symbol.toStringTag;
var wi = n$2((i) => typeof i == "object" && typeof i.append == "function" && typeof i.delete == "function" && typeof i.get == "function" && typeof i.getAll == "function" && typeof i.has == "function" && typeof i.set == "function" && typeof i.sort == "function" && i[mr] === "URLSearchParams", "isURLSearchParameters");
var yr = n$2((i) => i && typeof i == "object" && typeof i.arrayBuffer == "function" && typeof i.type == "string" && typeof i.stream == "function" && typeof i.constructor == "function" && /^(Blob|File)$/.test(i[mr]), "isBlob");
var Ks = n$2((i) => typeof i == "object" && (i[mr] === "AbortSignal" || i[mr] === "EventTarget"), "isAbortSignal");
var Js = n$2((i, o2) => {
  const a = new URL(o2).hostname, f2 = new URL(i).hostname;
  return a === f2 || a.endsWith(`.${f2}`);
}, "isDomainOrSubdomain");
var Xs = n$2((i, o2) => {
  return new URL(o2).protocol === new URL(i).protocol;
}, "isSameProtocol");
var el = promisify(me.pipeline);
var H = /* @__PURE__ */ Symbol("Body internals");
var Nn = class Nn2 {
  constructor(o2, { size: a = 0 } = {}) {
    let f2 = null;
    o2 === null ? o2 = null : wi(o2) ? o2 = Buffer$1.from(o2.toString()) : yr(o2) || Buffer$1.isBuffer(o2) || (types.isAnyArrayBuffer(o2) ? o2 = Buffer$1.from(o2) : ArrayBuffer.isView(o2) ? o2 = Buffer$1.from(o2.buffer, o2.byteOffset, o2.byteLength) : o2 instanceof me || (o2 instanceof br ? (o2 = Zs(o2), f2 = o2.type.split("=")[1]) : o2 = Buffer$1.from(String(o2))));
    let l = o2;
    Buffer$1.isBuffer(o2) ? l = me.Readable.from(o2) : yr(o2) && (l = me.Readable.from(o2.stream())), this[H] = {
      body: o2,
      stream: l,
      boundary: f2,
      disturbed: false,
      error: null
    }, this.size = a, o2 instanceof me && o2.on("error", (p) => {
      const h = p instanceof ft ? p : new G(`Invalid response body while trying to fetch ${this.url}: ${p.message}`, "system", p);
      this[H].error = h;
    });
  }
  get body() {
    return this[H].stream;
  }
  get bodyUsed() {
    return this[H].disturbed;
  }
  async arrayBuffer() {
    const { buffer: o2, byteOffset: a, byteLength: f2 } = await zn(this);
    return o2.slice(a, a + f2);
  }
  async formData() {
    const o2 = this.headers.get("content-type");
    if (o2.startsWith("application/x-www-form-urlencoded")) {
      const f2 = new br(), l = new URLSearchParams(await this.text());
      for (const [p, h] of l) f2.append(p, h);
      return f2;
    }
    const { toFormData: a } = await import('../build/multipart-parser-DrBLtnhH.mjs');
    return a(this.body, o2);
  }
  async blob() {
    const o2 = this.headers && this.headers.get("content-type") || this[H].body && this[H].body.type || "";
    return new ut([await this.arrayBuffer()], { type: o2 });
  }
  async json() {
    const o2 = await this.text();
    return JSON.parse(o2);
  }
  async text() {
    const o2 = await zn(this);
    return new TextDecoder().decode(o2);
  }
  buffer() {
    return zn(this);
  }
};
n$2(Nn, "Body");
var xe = Nn;
xe.prototype.buffer = deprecate(xe.prototype.buffer, "Please use 'response.arrayBuffer()' instead of 'response.buffer()'", "node-fetch#buffer"), Object.defineProperties(xe.prototype, {
  body: { enumerable: true },
  bodyUsed: { enumerable: true },
  arrayBuffer: { enumerable: true },
  blob: { enumerable: true },
  json: { enumerable: true },
  text: { enumerable: true },
  data: { get: deprecate(() => {
  }, "data doesn't exist, use json(), text(), arrayBuffer(), or body instead", "https://github.com/node-fetch/node-fetch/issues/1000 (response)") }
});
async function zn(i) {
  if (i[H].disturbed) throw new TypeError(`body used already for: ${i.url}`);
  if (i[H].disturbed = true, i[H].error) throw i[H].error;
  const { body: o2 } = i;
  if (o2 === null) return Buffer$1.alloc(0);
  if (!(o2 instanceof me)) return Buffer$1.alloc(0);
  const a = [];
  let f2 = 0;
  try {
    for await (const l of o2) {
      if (i.size > 0 && f2 + l.length > i.size) {
        const p = new G(`content size at ${i.url} over limit: ${i.size}`, "max-size");
        throw o2.destroy(p), p;
      }
      f2 += l.length, a.push(l);
    }
  } catch (l) {
    throw l instanceof ft ? l : new G(`Invalid response body while trying to fetch ${i.url}: ${l.message}`, "system", l);
  }
  if (o2.readableEnded === true || o2._readableState.ended === true) try {
    return a.every((l) => typeof l == "string") ? Buffer$1.from(a.join("")) : Buffer$1.concat(a, f2);
  } catch (l) {
    throw new G(`Could not create Buffer from response body for ${i.url}: ${l.message}`, "system", l);
  }
  else throw new G(`Premature close of server response while trying to fetch ${i.url}`);
}
n$2(zn, "consumeBody");
var In = n$2((i, o2) => {
  let a, f2, { body: l } = i[H];
  if (i.bodyUsed) throw new Error("cannot clone body after it is used");
  return l instanceof me && typeof l.getBoundary != "function" && (a = new PassThrough({ highWaterMark: o2 }), f2 = new PassThrough({ highWaterMark: o2 }), l.pipe(a), l.pipe(f2), i[H].stream = a, l = f2), l;
}, "clone");
var tl = deprecate((i) => i.getBoundary(), "form-data doesn't follow the spec and requires special treatment. Use alternative package", "https://github.com/node-fetch/node-fetch/issues/1167");
var Ri = n$2((i, o2) => i === null ? null : typeof i == "string" ? "text/plain;charset=UTF-8" : wi(i) ? "application/x-www-form-urlencoded;charset=UTF-8" : yr(i) ? i.type || null : Buffer$1.isBuffer(i) || types.isAnyArrayBuffer(i) || ArrayBuffer.isView(i) ? null : i instanceof br ? `multipart/form-data; boundary=${o2[H].boundary}` : i && typeof i.getBoundary == "function" ? `multipart/form-data;boundary=${tl(i)}` : i instanceof me ? null : "text/plain;charset=UTF-8", "extractContentType");
var rl = n$2((i) => {
  const { body: o2 } = i[H];
  return o2 === null ? 0 : yr(o2) ? o2.size : Buffer$1.isBuffer(o2) ? o2.length : o2 && typeof o2.getLengthSync == "function" && o2.hasKnownLength && o2.hasKnownLength() ? o2.getLengthSync() : null;
}, "getTotalBytes");
var nl = n$2(async (i, { body: o2 }) => {
  o2 === null ? i.end() : await el(o2, i);
}, "writeToStream");
var gr = typeof Bt.validateHeaderName == "function" ? Bt.validateHeaderName : (i) => {
  if (!/^[\^`\-\w!#$%&'*+.|~]+$/.test(i)) {
    const o2 = /* @__PURE__ */ new TypeError(`Header name must be a valid HTTP token [${i}]`);
    throw Object.defineProperty(o2, "code", { value: "ERR_INVALID_HTTP_TOKEN" }), o2;
  }
};
var Fn = typeof Bt.validateHeaderValue == "function" ? Bt.validateHeaderValue : (i, o2) => {
  if (/[^\t\u0020-\u007E\u0080-\u00FF]/.test(o2)) {
    const a = /* @__PURE__ */ new TypeError(`Invalid character in header content ["${i}"]`);
    throw Object.defineProperty(a, "code", { value: "ERR_INVALID_CHAR" }), a;
  }
};
var Pr = class Pr2 extends URLSearchParams {
  constructor(o2) {
    let a = [];
    if (o2 instanceof Pr2) {
      const f2 = o2.raw();
      for (const [l, p] of Object.entries(f2)) a.push(...p.map((h) => [l, h]));
    } else if (o2 != null) if (typeof o2 == "object" && !types.isBoxedPrimitive(o2)) {
      const f2 = o2[Symbol.iterator];
      if (f2 == null) a.push(...Object.entries(o2));
      else {
        if (typeof f2 != "function") throw new TypeError("Header pairs must be iterable");
        a = [...o2].map((l) => {
          if (typeof l != "object" || types.isBoxedPrimitive(l)) throw new TypeError("Each header pair must be an iterable object");
          return [...l];
        }).map((l) => {
          if (l.length !== 2) throw new TypeError("Each header pair must be a name/value tuple");
          return [...l];
        });
      }
    } else throw new TypeError("Failed to construct 'Headers': The provided value is not of type '(sequence<sequence<ByteString>> or record<ByteString, ByteString>)");
    return a = a.length > 0 ? a.map(([f2, l]) => (gr(f2), Fn(f2, String(l)), [String(f2).toLowerCase(), String(l)])) : void 0, super(a), new Proxy(this, { get(f2, l, p) {
      switch (l) {
        case "append":
        case "set":
          return (h, S) => (gr(h), Fn(h, String(S)), URLSearchParams.prototype[l].call(f2, String(h).toLowerCase(), String(S)));
        case "delete":
        case "has":
        case "getAll":
          return (h) => (gr(h), URLSearchParams.prototype[l].call(f2, String(h).toLowerCase()));
        case "keys":
          return () => (f2.sort(), new Set(URLSearchParams.prototype.keys.call(f2)).keys());
        default:
          return Reflect.get(f2, l, p);
      }
    } });
  }
  get [Symbol.toStringTag]() {
    return this.constructor.name;
  }
  toString() {
    return Object.prototype.toString.call(this);
  }
  get(o2) {
    const a = this.getAll(o2);
    if (a.length === 0) return null;
    let f2 = a.join(", ");
    return /^content-encoding$/i.test(o2) && (f2 = f2.toLowerCase()), f2;
  }
  forEach(o2, a = void 0) {
    for (const f2 of this.keys()) Reflect.apply(o2, a, [
      this.get(f2),
      f2,
      this
    ]);
  }
  *values() {
    for (const o2 of this.keys()) yield this.get(o2);
  }
  *entries() {
    for (const o2 of this.keys()) yield [o2, this.get(o2)];
  }
  [Symbol.iterator]() {
    return this.entries();
  }
  raw() {
    return [...this.keys()].reduce((o2, a) => (o2[a] = this.getAll(a), o2), {});
  }
  [/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")]() {
    return [...this.keys()].reduce((o2, a) => {
      const f2 = this.getAll(a);
      return a === "host" ? o2[a] = f2[0] : o2[a] = f2.length > 1 ? f2 : f2[0], o2;
    }, {});
  }
};
n$2(Pr, "Headers");
var ye = Pr;
Object.defineProperties(ye.prototype, [
  "get",
  "entries",
  "forEach",
  "values"
].reduce((i, o2) => (i[o2] = { enumerable: true }, i), {}));
function ol(i = []) {
  return new ye(i.reduce((o2, a, f2, l) => (f2 % 2 === 0 && o2.push(l.slice(f2, f2 + 2)), o2), []).filter(([o2, a]) => {
    try {
      return gr(o2), Fn(o2, String(a)), true;
    } catch {
      return false;
    }
  }));
}
n$2(ol, "fromRawHeaders");
var il = /* @__PURE__ */ new Set([
  301,
  302,
  303,
  307,
  308
]);
var jn = n$2((i) => il.has(i), "isRedirect");
var se = /* @__PURE__ */ Symbol("Response internals");
var Ne = class Ne2 extends xe {
  constructor(o2 = null, a = {}) {
    super(o2, a);
    const f2 = a.status != null ? a.status : 200, l = new ye(a.headers);
    if (o2 !== null && !l.has("Content-Type")) {
      const p = Ri(o2, this);
      p && l.append("Content-Type", p);
    }
    this[se] = {
      type: "default",
      url: a.url,
      status: f2,
      statusText: a.statusText || "",
      headers: l,
      counter: a.counter,
      highWaterMark: a.highWaterMark
    };
  }
  get type() {
    return this[se].type;
  }
  get url() {
    return this[se].url || "";
  }
  get status() {
    return this[se].status;
  }
  get ok() {
    return this[se].status >= 200 && this[se].status < 300;
  }
  get redirected() {
    return this[se].counter > 0;
  }
  get statusText() {
    return this[se].statusText;
  }
  get headers() {
    return this[se].headers;
  }
  get highWaterMark() {
    return this[se].highWaterMark;
  }
  clone() {
    return new Ne2(In(this, this.highWaterMark), {
      type: this.type,
      url: this.url,
      status: this.status,
      statusText: this.statusText,
      headers: this.headers,
      ok: this.ok,
      redirected: this.redirected,
      size: this.size,
      highWaterMark: this.highWaterMark
    });
  }
  static redirect(o2, a = 302) {
    if (!jn(a)) throw new RangeError('Failed to execute "redirect" on "response": Invalid status code');
    return new Ne2(null, {
      headers: { location: new URL(o2).toString() },
      status: a
    });
  }
  static error() {
    const o2 = new Ne2(null, {
      status: 0,
      statusText: ""
    });
    return o2[se].type = "error", o2;
  }
  static json(o2 = void 0, a = {}) {
    const f2 = JSON.stringify(o2);
    if (f2 === void 0) throw new TypeError("data is not JSON serializable");
    const l = new ye(a && a.headers);
    return l.has("content-type") || l.set("content-type", "application/json"), new Ne2(f2, {
      ...a,
      headers: l
    });
  }
  get [Symbol.toStringTag]() {
    return "Response";
  }
};
n$2(Ne, "Response");
var le = Ne;
Object.defineProperties(le.prototype, {
  type: { enumerable: true },
  url: { enumerable: true },
  status: { enumerable: true },
  ok: { enumerable: true },
  redirected: { enumerable: true },
  statusText: { enumerable: true },
  headers: { enumerable: true },
  clone: { enumerable: true }
});
var al = n$2((i) => {
  if (i.search) return i.search;
  const o2 = i.href.length - 1, a = i.hash || (i.href[o2] === "#" ? "#" : "");
  return i.href[o2 - a.length] === "?" ? "?" : "";
}, "getSearch");
function Ti(i, o2 = false) {
  return i == null || (i = new URL(i), /^(about|blob|data):$/.test(i.protocol)) ? "no-referrer" : (i.username = "", i.password = "", i.hash = "", o2 && (i.pathname = "", i.search = ""), i);
}
n$2(Ti, "stripURLForUseAsAReferrer");
var Ci = /* @__PURE__ */ new Set([
  "",
  "no-referrer",
  "no-referrer-when-downgrade",
  "same-origin",
  "origin",
  "strict-origin",
  "origin-when-cross-origin",
  "strict-origin-when-cross-origin",
  "unsafe-url"
]);
var sl = "strict-origin-when-cross-origin";
function ll(i) {
  if (!Ci.has(i)) throw new TypeError(`Invalid referrerPolicy: ${i}`);
  return i;
}
n$2(ll, "validateReferrerPolicy");
function ul(i) {
  if (/^(http|ws)s:$/.test(i.protocol)) return true;
  const o2 = i.host.replace(/(^\[)|(]$)/g, ""), a = isIP(o2);
  return a === 4 && /^127\./.test(o2) || a === 6 && /^(((0+:){7})|(::(0+:){0,6}))0*1$/.test(o2) ? true : i.host === "localhost" || i.host.endsWith(".localhost") ? false : i.protocol === "file:";
}
n$2(ul, "isOriginPotentiallyTrustworthy");
function ct(i) {
  return /^about:(blank|srcdoc)$/.test(i) || i.protocol === "data:" || /^(blob|filesystem):$/.test(i.protocol) ? true : ul(i);
}
n$2(ct, "isUrlPotentiallyTrustworthy");
function fl(i, { referrerURLCallback: o2, referrerOriginCallback: a } = {}) {
  if (i.referrer === "no-referrer" || i.referrerPolicy === "") return null;
  const f2 = i.referrerPolicy;
  if (i.referrer === "about:client") return "no-referrer";
  const l = i.referrer;
  let p = Ti(l), h = Ti(l, true);
  p.toString().length > 4096 && (p = h), o2 && (p = o2(p)), a && (h = a(h));
  const S = new URL(i.url);
  switch (f2) {
    case "no-referrer":
      return "no-referrer";
    case "origin":
      return h;
    case "unsafe-url":
      return p;
    case "strict-origin":
      return ct(p) && !ct(S) ? "no-referrer" : h.toString();
    case "strict-origin-when-cross-origin":
      return p.origin === S.origin ? p : ct(p) && !ct(S) ? "no-referrer" : h;
    case "same-origin":
      return p.origin === S.origin ? p : "no-referrer";
    case "origin-when-cross-origin":
      return p.origin === S.origin ? p : h;
    case "no-referrer-when-downgrade":
      return ct(p) && !ct(S) ? "no-referrer" : p;
    default:
      throw new TypeError(`Invalid referrerPolicy: ${f2}`);
  }
}
n$2(fl, "determineRequestsReferrer");
function cl(i) {
  const o2 = (i.get("referrer-policy") || "").split(/[,\s]+/);
  let a = "";
  for (const f2 of o2) f2 && Ci.has(f2) && (a = f2);
  return a;
}
n$2(cl, "parseReferrerPolicyFromHeader");
var $ = /* @__PURE__ */ Symbol("Request internals");
var qt = n$2((i) => typeof i == "object" && typeof i[$] == "object", "isRequest");
var dl = deprecate(() => {
}, ".data is not a valid RequestInit property, use .body instead", "https://github.com/node-fetch/node-fetch/issues/1000 (request)");
var vr = class vr2 extends xe {
  constructor(o2, a = {}) {
    let f2;
    if (qt(o2) ? f2 = new URL(o2.url) : (f2 = new URL(o2), o2 = {}), f2.username !== "" || f2.password !== "") throw new TypeError(`${f2} is an url with embedded credentials.`);
    let l = a.method || o2.method || "GET";
    if (/^(delete|get|head|options|post|put)$/i.test(l) && (l = l.toUpperCase()), !qt(a) && "data" in a && dl(), (a.body != null || qt(o2) && o2.body !== null) && (l === "GET" || l === "HEAD")) throw new TypeError("Request with GET/HEAD method cannot have body");
    const p = a.body ? a.body : qt(o2) && o2.body !== null ? In(o2) : null;
    super(p, { size: a.size || o2.size || 0 });
    const h = new ye(a.headers || o2.headers || {});
    if (p !== null && !h.has("Content-Type")) {
      const w = Ri(p, this);
      w && h.set("Content-Type", w);
    }
    let S = qt(o2) ? o2.signal : null;
    if ("signal" in a && (S = a.signal), S != null && !Ks(S)) throw new TypeError("Expected signal to be an instanceof AbortSignal or EventTarget");
    let v = a.referrer == null ? o2.referrer : a.referrer;
    if (v === "") v = "no-referrer";
    else if (v) {
      const w = new URL(v);
      v = /^about:(\/\/)?client$/.test(w) ? "client" : w;
    } else v = void 0;
    this[$] = {
      method: l,
      redirect: a.redirect || o2.redirect || "follow",
      headers: h,
      parsedURL: f2,
      signal: S,
      referrer: v
    }, this.follow = a.follow === void 0 ? o2.follow === void 0 ? 20 : o2.follow : a.follow, this.compress = a.compress === void 0 ? o2.compress === void 0 ? true : o2.compress : a.compress, this.counter = a.counter || o2.counter || 0, this.agent = a.agent || o2.agent, this.highWaterMark = a.highWaterMark || o2.highWaterMark || 16384, this.insecureHTTPParser = a.insecureHTTPParser || o2.insecureHTTPParser || false, this.referrerPolicy = a.referrerPolicy || o2.referrerPolicy || "";
  }
  get method() {
    return this[$].method;
  }
  get url() {
    return format$2(this[$].parsedURL);
  }
  get headers() {
    return this[$].headers;
  }
  get redirect() {
    return this[$].redirect;
  }
  get signal() {
    return this[$].signal;
  }
  get referrer() {
    if (this[$].referrer === "no-referrer") return "";
    if (this[$].referrer === "client") return "about:client";
    if (this[$].referrer) return this[$].referrer.toString();
  }
  get referrerPolicy() {
    return this[$].referrerPolicy;
  }
  set referrerPolicy(o2) {
    this[$].referrerPolicy = ll(o2);
  }
  clone() {
    return new vr2(this);
  }
  get [Symbol.toStringTag]() {
    return "Request";
  }
};
n$2(vr, "Request");
var dt = vr;
Object.defineProperties(dt.prototype, {
  method: { enumerable: true },
  url: { enumerable: true },
  headers: { enumerable: true },
  redirect: { enumerable: true },
  clone: { enumerable: true },
  signal: { enumerable: true },
  referrer: { enumerable: true },
  referrerPolicy: { enumerable: true }
});
var hl = n$2((i) => {
  const { parsedURL: o2 } = i[$], a = new ye(i[$].headers);
  a.has("Accept") || a.set("Accept", "*/*");
  let f2 = null;
  if (i.body === null && /^(post|put)$/i.test(i.method) && (f2 = "0"), i.body !== null) {
    const S = rl(i);
    typeof S == "number" && !Number.isNaN(S) && (f2 = String(S));
  }
  f2 && a.set("Content-Length", f2), i.referrerPolicy === "" && (i.referrerPolicy = sl), i.referrer && i.referrer !== "no-referrer" ? i[$].referrer = fl(i) : i[$].referrer = "no-referrer", i[$].referrer instanceof URL && a.set("Referer", i.referrer), a.has("User-Agent") || a.set("User-Agent", "node-fetch"), i.compress && !a.has("Accept-Encoding") && a.set("Accept-Encoding", "gzip, deflate, br");
  let { agent: l } = i;
  typeof l == "function" && (l = l(o2));
  const p = al(o2);
  return {
    parsedURL: o2,
    options: {
      path: o2.pathname + p,
      method: i.method,
      headers: a[/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")](),
      insecureHTTPParser: i.insecureHTTPParser,
      agent: l
    }
  };
}, "getNodeRequestOptions");
var Hn = class Hn2 extends ft {
  constructor(o2, a = "aborted") {
    super(o2, a);
  }
};
n$2(Hn, "AbortError");
var _r = Hn;
/*! node-domexception. MIT License. Jimmy Wärting <https://jimmy.warting.se/opensource> */
var Ln;
var Pi;
function pl() {
  if (Pi) return Ln;
  if (Pi = 1, !globalThis.DOMException) try {
    const { MessageChannel: i } = __require("worker_threads"), o2 = new i().port1, a = /* @__PURE__ */ new ArrayBuffer();
    o2.postMessage(a, [a, a]);
  } catch (i) {
    i.constructor.name === "DOMException" && (globalThis.DOMException = i.constructor);
  }
  return Ln = globalThis.DOMException, Ln;
}
n$2(pl, "requireNodeDomexception");
var ml = f(pl()), { stat: $n } = promises;
n$2((i, o2) => vi(statSync(i), i, o2), "blobFromSync");
n$2((i, o2) => $n(i).then((a) => vi(a, i, o2)), "blobFrom");
n$2((i, o2) => $n(i).then((a) => Ei(a, i, o2)), "fileFrom");
n$2((i, o2) => Ei(statSync(i), i, o2), "fileFromSync");
var vi = n$2((i, o2, a = "") => new ut([new Sr({
  path: o2,
  size: i.size,
  lastModified: i.mtimeMs,
  start: 0
})], { type: a }), "fromBlob"), Ei = n$2((i, o2, a = "") => new qn([new Sr({
  path: o2,
  size: i.size,
  lastModified: i.mtimeMs,
  start: 0
})], basename(o2), {
  type: a,
  lastModified: i.mtimeMs
}), "fromFile"), Er = class Er2 {
  constructor(o2) {
    be(this, He);
    be(this, Ve);
    X(this, He, o2.path), X(this, Ve, o2.start), this.size = o2.size, this.lastModified = o2.lastModified;
  }
  slice(o2, a) {
    return new Er2({
      path: O(this, He),
      lastModified: this.lastModified,
      size: a - o2,
      start: O(this, Ve) + o2
    });
  }
  async *stream() {
    const { mtimeMs: o2 } = await $n(O(this, He));
    if (o2 > this.lastModified) throw new ml("The requested file could not be read, typically due to permission problems that have occurred after a reference to a file was acquired.", "NotReadableError");
    yield* createReadStream(O(this, He), {
      start: O(this, Ve),
      end: O(this, Ve) + this.size - 1
    });
  }
  get [Symbol.toStringTag]() {
    return "Blob";
  }
};
He = /* @__PURE__ */ new WeakMap(), Ve = /* @__PURE__ */ new WeakMap(), n$2(Er, "BlobDataItem");
var Sr = Er;
var wl = /* @__PURE__ */ new Set([
  "data:",
  "http:",
  "https:"
]);
async function Ai(i, o2) {
  return new Promise((a, f2) => {
    const l = new dt(i, o2), { parsedURL: p, options: h } = hl(l);
    if (!wl.has(p.protocol)) throw new TypeError(`node-fetch cannot load ${i}. URL scheme "${p.protocol.replace(/:$/, "")}" is not supported.`);
    if (p.protocol === "data:") {
      const g = Us(l.url);
      a(new le(g, { headers: { "Content-Type": g.typeFull } }));
      return;
    }
    const S = (p.protocol === "https:" ? zs : Bt).request, { signal: v } = l;
    let w = null;
    const A = n$2(() => {
      const g = new _r("The operation was aborted.");
      f2(g), l.body && l.body instanceof me.Readable && l.body.destroy(g), w && w.body && w.body.emit("error", g);
    }, "abort");
    if (v && v.aborted) {
      A();
      return;
    }
    const T = n$2(() => {
      A(), q();
    }, "abortAndFinalize"), b = S(p.toString(), h);
    v && v.addEventListener("abort", T);
    const q = n$2(() => {
      b.abort(), v && v.removeEventListener("abort", T);
    }, "finalize");
    b.on("error", (g) => {
      f2(new G(`request to ${l.url} failed, reason: ${g.message}`, "system", g)), q();
    }), Rl(b, (g) => {
      w && w.body && w.body.destroy(g);
    }), process.version < "v14" && b.on("socket", (g) => {
      let V;
      g.prependListener("end", () => {
        V = g._eventsCount;
      }), g.prependListener("close", (I) => {
        if (w && V < g._eventsCount && !I) {
          const F = /* @__PURE__ */ new Error("Premature close");
          F.code = "ERR_STREAM_PREMATURE_CLOSE", w.body.emit("error", F);
        }
      });
    }), b.on("response", (g) => {
      b.setTimeout(0);
      const V = ol(g.rawHeaders);
      if (jn(g.statusCode)) {
        const z = V.get("Location");
        let j = null;
        try {
          j = z === null ? null : new URL(z, l.url);
        } catch {
          if (l.redirect !== "manual") {
            f2(new G(`uri requested responds with an invalid redirect URL: ${z}`, "invalid-redirect")), q();
            return;
          }
        }
        switch (l.redirect) {
          case "error":
            f2(new G(`uri requested responds with a redirect, redirect mode is set to error: ${l.url}`, "no-redirect")), q();
            return;
          case "manual":
            break;
          case "follow": {
            if (j === null) break;
            if (l.counter >= l.follow) {
              f2(new G(`maximum redirect reached at: ${l.url}`, "max-redirect")), q();
              return;
            }
            const U = {
              headers: new ye(l.headers),
              follow: l.follow,
              counter: l.counter + 1,
              agent: l.agent,
              compress: l.compress,
              method: l.method,
              body: In(l),
              signal: l.signal,
              size: l.size,
              referrer: l.referrer,
              referrerPolicy: l.referrerPolicy
            };
            if (!Js(l.url, j) || !Xs(l.url, j)) for (const jt of [
              "authorization",
              "www-authenticate",
              "cookie",
              "cookie2"
            ]) U.headers.delete(jt);
            if (g.statusCode !== 303 && l.body && o2.body instanceof me.Readable) {
              f2(new G("Cannot follow redirect with body being a readable stream", "unsupported-redirect")), q();
              return;
            }
            (g.statusCode === 303 || (g.statusCode === 301 || g.statusCode === 302) && l.method === "POST") && (U.method = "GET", U.body = void 0, U.headers.delete("content-length"));
            const D = cl(V);
            D && (U.referrerPolicy = D), a(Ai(new dt(j, U))), q();
            return;
          }
          default:
            return f2(/* @__PURE__ */ new TypeError(`Redirect option '${l.redirect}' is not a valid value of RequestRedirect`));
        }
      }
      v && g.once("end", () => {
        v.removeEventListener("abort", T);
      });
      let I = pipeline(g, new PassThrough(), (z) => {
        z && f2(z);
      });
      process.version < "v12.10" && g.on("aborted", T);
      const F = {
        url: l.url,
        status: g.statusCode,
        statusText: g.statusMessage,
        headers: V,
        size: l.size,
        counter: l.counter,
        highWaterMark: l.highWaterMark
      }, Q = V.get("Content-Encoding");
      if (!l.compress || l.method === "HEAD" || Q === null || g.statusCode === 204 || g.statusCode === 304) {
        w = new le(I, F), a(w);
        return;
      }
      const ge = {
        flush: st.Z_SYNC_FLUSH,
        finishFlush: st.Z_SYNC_FLUSH
      };
      if (Q === "gzip" || Q === "x-gzip") {
        I = pipeline(I, st.createGunzip(ge), (z) => {
          z && f2(z);
        }), w = new le(I, F), a(w);
        return;
      }
      if (Q === "deflate" || Q === "x-deflate") {
        const z = pipeline(g, new PassThrough(), (j) => {
          j && f2(j);
        });
        z.once("data", (j) => {
          (j[0] & 15) === 8 ? I = pipeline(I, st.createInflate(), (U) => {
            U && f2(U);
          }) : I = pipeline(I, st.createInflateRaw(), (U) => {
            U && f2(U);
          }), w = new le(I, F), a(w);
        }), z.once("end", () => {
          w || (w = new le(I, F), a(w));
        });
        return;
      }
      if (Q === "br") {
        I = pipeline(I, st.createBrotliDecompress(), (z) => {
          z && f2(z);
        }), w = new le(I, F), a(w);
        return;
      }
      w = new le(I, F), a(w);
    }), nl(b, l).catch(f2);
  });
}
n$2(Ai, "fetch$1");
function Rl(i, o2) {
  const a = Buffer$1.from(`0\r
\r
`);
  let f2 = false, l = false, p;
  i.on("response", (h) => {
    const { headers: S } = h;
    f2 = S["transfer-encoding"] === "chunked" && !S["content-length"];
  }), i.on("socket", (h) => {
    const S = n$2(() => {
      if (f2 && !l) {
        const w = /* @__PURE__ */ new Error("Premature close");
        w.code = "ERR_STREAM_PREMATURE_CLOSE", o2(w);
      }
    }, "onSocketClose"), v = n$2((w) => {
      l = Buffer$1.compare(w.slice(-5), a) === 0, !l && p && (l = Buffer$1.compare(p.slice(-3), a.slice(0, 3)) === 0 && Buffer$1.compare(w.slice(-2), a.slice(3)) === 0), p = w;
    }, "onData");
    h.prependListener("close", S), h.on("data", v), i.on("close", () => {
      h.removeListener("close", S), h.removeListener("data", v);
    });
  });
}
n$2(Rl, "fixResponseChunkedTransferBadEnding");
var Bi = /* @__PURE__ */ new WeakMap();
var Dn = /* @__PURE__ */ new WeakMap();
function W(i) {
  const o2 = Bi.get(i);
  return console.assert(o2 != null, "'this' is expected an Event object, but got", i), o2;
}
n$2(W, "pd");
function ki(i) {
  if (i.passiveListener != null) {
    typeof console < "u" && typeof console.error == "function" && console.error("Unable to preventDefault inside passive event listener invocation.", i.passiveListener);
    return;
  }
  i.event.cancelable && (i.canceled = true, typeof i.event.preventDefault == "function" && i.event.preventDefault());
}
n$2(ki, "setCancelFlag");
function ht(i, o2) {
  Bi.set(this, {
    eventTarget: i,
    event: o2,
    eventPhase: 2,
    currentTarget: i,
    canceled: false,
    stopped: false,
    immediateStopped: false,
    passiveListener: null,
    timeStamp: o2.timeStamp || Date.now()
  }), Object.defineProperty(this, "isTrusted", {
    value: false,
    enumerable: true
  });
  const a = Object.keys(o2);
  for (let f2 = 0; f2 < a.length; ++f2) {
    const l = a[f2];
    l in this || Object.defineProperty(this, l, Wi(l));
  }
}
n$2(ht, "Event"), ht.prototype = {
  get type() {
    return W(this).event.type;
  },
  get target() {
    return W(this).eventTarget;
  },
  get currentTarget() {
    return W(this).currentTarget;
  },
  composedPath() {
    const i = W(this).currentTarget;
    return i == null ? [] : [i];
  },
  get NONE() {
    return 0;
  },
  get CAPTURING_PHASE() {
    return 1;
  },
  get AT_TARGET() {
    return 2;
  },
  get BUBBLING_PHASE() {
    return 3;
  },
  get eventPhase() {
    return W(this).eventPhase;
  },
  stopPropagation() {
    const i = W(this);
    i.stopped = true, typeof i.event.stopPropagation == "function" && i.event.stopPropagation();
  },
  stopImmediatePropagation() {
    const i = W(this);
    i.stopped = true, i.immediateStopped = true, typeof i.event.stopImmediatePropagation == "function" && i.event.stopImmediatePropagation();
  },
  get bubbles() {
    return !!W(this).event.bubbles;
  },
  get cancelable() {
    return !!W(this).event.cancelable;
  },
  preventDefault() {
    ki(W(this));
  },
  get defaultPrevented() {
    return W(this).canceled;
  },
  get composed() {
    return !!W(this).event.composed;
  },
  get timeStamp() {
    return W(this).timeStamp;
  },
  get srcElement() {
    return W(this).eventTarget;
  },
  get cancelBubble() {
    return W(this).stopped;
  },
  set cancelBubble(i) {
    if (!i) return;
    const o2 = W(this);
    o2.stopped = true, typeof o2.event.cancelBubble == "boolean" && (o2.event.cancelBubble = true);
  },
  get returnValue() {
    return !W(this).canceled;
  },
  set returnValue(i) {
    i || ki(W(this));
  },
  initEvent() {
  }
}, Object.defineProperty(ht.prototype, "constructor", {
  value: ht,
  configurable: true,
  writable: true
});
function Wi(i) {
  return {
    get() {
      return W(this).event[i];
    },
    set(o2) {
      W(this).event[i] = o2;
    },
    configurable: true,
    enumerable: true
  };
}
n$2(Wi, "defineRedirectDescriptor");
function Tl(i) {
  return {
    value() {
      const o2 = W(this).event;
      return o2[i].apply(o2, arguments);
    },
    configurable: true,
    enumerable: true
  };
}
n$2(Tl, "defineCallDescriptor");
function Cl(i, o2) {
  const a = Object.keys(o2);
  if (a.length === 0) return i;
  function f2(l, p) {
    i.call(this, l, p);
  }
  n$2(f2, "CustomEvent"), f2.prototype = Object.create(i.prototype, { constructor: {
    value: f2,
    configurable: true,
    writable: true
  } });
  for (let l = 0; l < a.length; ++l) {
    const p = a[l];
    if (!(p in i.prototype)) {
      const S = typeof Object.getOwnPropertyDescriptor(o2, p).value == "function";
      Object.defineProperty(f2.prototype, p, S ? Tl(p) : Wi(p));
    }
  }
  return f2;
}
n$2(Cl, "defineWrapper");
function qi(i) {
  if (i == null || i === Object.prototype) return ht;
  let o2 = Dn.get(i);
  return o2 ?? (o2 = Cl(qi(Object.getPrototypeOf(i)), i), Dn.set(i, o2)), o2;
}
n$2(qi, "getWrapper");
function Pl(i, o2) {
  return new (qi(Object.getPrototypeOf(o2)))(i, o2);
}
n$2(Pl, "wrapEvent");
function vl(i) {
  return W(i).immediateStopped;
}
n$2(vl, "isStopped");
function El(i, o2) {
  W(i).eventPhase = o2;
}
n$2(El, "setEventPhase");
function Al(i, o2) {
  W(i).currentTarget = o2;
}
n$2(Al, "setCurrentTarget");
function Oi(i, o2) {
  W(i).passiveListener = o2;
}
n$2(Oi, "setPassiveListener");
var zi = /* @__PURE__ */ new WeakMap();
var Ii = 1;
var Fi = 2;
var wr = 3;
function Rr(i) {
  return i !== null && typeof i == "object";
}
n$2(Rr, "isObject");
function Ot(i) {
  const o2 = zi.get(i);
  if (o2 == null) throw new TypeError("'this' is expected an EventTarget object, but got another value.");
  return o2;
}
n$2(Ot, "getListeners");
function Bl(i) {
  return {
    get() {
      let a = Ot(this).get(i);
      for (; a != null; ) {
        if (a.listenerType === wr) return a.listener;
        a = a.next;
      }
      return null;
    },
    set(o2) {
      typeof o2 != "function" && !Rr(o2) && (o2 = null);
      const a = Ot(this);
      let f2 = null, l = a.get(i);
      for (; l != null; ) l.listenerType === wr ? f2 !== null ? f2.next = l.next : l.next !== null ? a.set(i, l.next) : a.delete(i) : f2 = l, l = l.next;
      if (o2 !== null) {
        const p = {
          listener: o2,
          listenerType: wr,
          passive: false,
          once: false,
          next: null
        };
        f2 === null ? a.set(i, p) : f2.next = p;
      }
    },
    configurable: true,
    enumerable: true
  };
}
n$2(Bl, "defineEventAttributeDescriptor");
function ji(i, o2) {
  Object.defineProperty(i, `on${o2}`, Bl(o2));
}
n$2(ji, "defineEventAttribute");
function Li(i) {
  function o2() {
    Pe.call(this);
  }
  n$2(o2, "CustomEventTarget"), o2.prototype = Object.create(Pe.prototype, { constructor: {
    value: o2,
    configurable: true,
    writable: true
  } });
  for (let a = 0; a < i.length; ++a) ji(o2.prototype, i[a]);
  return o2;
}
n$2(Li, "defineCustomEventTarget");
function Pe() {
  if (this instanceof Pe) {
    zi.set(this, /* @__PURE__ */ new Map());
    return;
  }
  if (arguments.length === 1 && Array.isArray(arguments[0])) return Li(arguments[0]);
  if (arguments.length > 0) {
    const i = new Array(arguments.length);
    for (let o2 = 0; o2 < arguments.length; ++o2) i[o2] = arguments[o2];
    return Li(i);
  }
  throw new TypeError("Cannot call a class as a function");
}
n$2(Pe, "EventTarget"), Pe.prototype = {
  addEventListener(i, o2, a) {
    if (o2 == null) return;
    if (typeof o2 != "function" && !Rr(o2)) throw new TypeError("'listener' should be a function or an object.");
    const f2 = Ot(this), l = Rr(a), h = (l ? !!a.capture : !!a) ? Ii : Fi, S = {
      listener: o2,
      listenerType: h,
      passive: l && !!a.passive,
      once: l && !!a.once,
      next: null
    };
    let v = f2.get(i);
    if (v === void 0) {
      f2.set(i, S);
      return;
    }
    let w = null;
    for (; v != null; ) {
      if (v.listener === o2 && v.listenerType === h) return;
      w = v, v = v.next;
    }
    w.next = S;
  },
  removeEventListener(i, o2, a) {
    if (o2 == null) return;
    const f2 = Ot(this), p = (Rr(a) ? !!a.capture : !!a) ? Ii : Fi;
    let h = null, S = f2.get(i);
    for (; S != null; ) {
      if (S.listener === o2 && S.listenerType === p) {
        h !== null ? h.next = S.next : S.next !== null ? f2.set(i, S.next) : f2.delete(i);
        return;
      }
      h = S, S = S.next;
    }
  },
  dispatchEvent(i) {
    if (i == null || typeof i.type != "string") throw new TypeError('"event.type" should be a string.');
    const o2 = Ot(this), a = i.type;
    let f2 = o2.get(a);
    if (f2 == null) return true;
    const l = Pl(this, i);
    let p = null;
    for (; f2 != null; ) {
      if (f2.once ? p !== null ? p.next = f2.next : f2.next !== null ? o2.set(a, f2.next) : o2.delete(a) : p = f2, Oi(l, f2.passive ? f2.listener : null), typeof f2.listener == "function") try {
        f2.listener.call(this, l);
      } catch (h) {
        typeof console < "u" && typeof console.error == "function" && console.error(h);
      }
      else f2.listenerType !== wr && typeof f2.listener.handleEvent == "function" && f2.listener.handleEvent(l);
      if (vl(l)) break;
      f2 = f2.next;
    }
    return Oi(l, null), El(l, 0), Al(l, null), !l.defaultPrevented;
  }
}, Object.defineProperty(Pe.prototype, "constructor", {
  value: Pe,
  configurable: true,
  writable: true
});
var Vn = class Vn2 extends Pe {
  constructor() {
    throw super(), /* @__PURE__ */ new TypeError("AbortSignal cannot be constructed directly");
  }
  get aborted() {
    const o2 = Tr.get(this);
    if (typeof o2 != "boolean") throw new TypeError(`Expected 'this' to be an 'AbortSignal' object, but got ${this === null ? "null" : typeof this}`);
    return o2;
  }
};
n$2(Vn, "AbortSignal");
var pt = Vn;
ji(pt.prototype, "abort");
function kl() {
  const i = Object.create(pt.prototype);
  return Pe.call(i), Tr.set(i, false), i;
}
n$2(kl, "createAbortSignal");
function Wl(i) {
  Tr.get(i) === false && (Tr.set(i, true), i.dispatchEvent({ type: "abort" }));
}
n$2(Wl, "abortSignal");
var Tr = /* @__PURE__ */ new WeakMap();
Object.defineProperties(pt.prototype, { aborted: { enumerable: true } }), typeof Symbol == "function" && typeof Symbol.toStringTag == "symbol" && Object.defineProperty(pt.prototype, Symbol.toStringTag, {
  configurable: true,
  value: "AbortSignal"
});
var Mn = (gt = class {
  constructor() {
    $i.set(this, kl());
  }
  get signal() {
    return Di(this);
  }
  abort() {
    Wl(Di(this));
  }
}, n$2(gt, "AbortController"), gt);
var $i = /* @__PURE__ */ new WeakMap();
function Di(i) {
  const o2 = $i.get(i);
  if (o2 == null) throw new TypeError(`Expected 'this' to be an 'AbortController' object, but got ${i === null ? "null" : typeof i}`);
  return o2;
}
n$2(Di, "getSignal"), Object.defineProperties(Mn.prototype, {
  signal: { enumerable: true },
  abort: { enumerable: true }
}), typeof Symbol == "function" && typeof Symbol.toStringTag == "symbol" && Object.defineProperty(Mn.prototype, Symbol.toStringTag, {
  configurable: true,
  value: "AbortController"
});
var ql = Object.defineProperty;
var Ol = n$2((i, o2) => ql(i, "name", {
  value: o2,
  configurable: true
}), "e");
var Mi = Ai;
Ui();
function Ui() {
  !globalThis.process?.versions?.node && !globalThis.process?.env?.DISABLE_NODE_FETCH_NATIVE_WARN && console.warn("[node-fetch-native] Node.js compatible build of `node-fetch-native` is being used in a non-Node.js environment. Please make sure you are using proper export conditions or report this issue to https://github.com/unjs/node-fetch-native. You can set `process.env.DISABLE_NODE_FETCH_NATIVE_WARN` to disable this warning.");
}
n$2(Ui, "s"), Ol(Ui, "checkNodeEnvironment");

var suspectProtoRx = /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/;
var suspectConstructorRx = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
var JsonSigRx = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;
function jsonParseTransform(key, value) {
  if (key === "__proto__" || key === "constructor" && value && typeof value === "object" && "prototype" in value) {
    warnKeyDropped(key);
    return;
  }
  return value;
}
function warnKeyDropped(key) {
  console.warn(`[destr] Dropping "${key}" key to prevent prototype pollution.`);
}
function destr(value, options = {}) {
  if (typeof value !== "string") return value;
  if (value[0] === '"' && value[value.length - 1] === '"' && value.indexOf("\\") === -1) return value.slice(1, -1);
  const _value = value.trim();
  if (_value.length <= 9) switch (_value.toLowerCase()) {
    case "true":
      return true;
    case "false":
      return false;
    case "undefined":
      return;
    case "null":
      return null;
    case "nan":
      return NaN;
    case "infinity":
      return Number.POSITIVE_INFINITY;
    case "-infinity":
      return Number.NEGATIVE_INFINITY;
  }
  if (!JsonSigRx.test(value)) {
    if (options.strict) throw new SyntaxError("[destr] Invalid JSON");
    return value;
  }
  try {
    if (suspectProtoRx.test(value) || suspectConstructorRx.test(value)) {
      if (options.strict) throw new Error("[destr] Possible prototype pollution");
      return JSON.parse(value, jsonParseTransform);
    }
    return JSON.parse(value);
  } catch (error) {
    if (options.strict) throw error;
    return value;
  }
}
var o = !!globalThis.process?.env?.FORCE_NODE_FETCH;
var r = !o && globalThis.fetch || Mi;
var n = !o && globalThis.Headers || ye;
var T = !o && globalThis.AbortController || Mn;
var FetchError = class extends Error {
  constructor(message, opts) {
    super(message, opts);
    this.name = "FetchError";
    if (opts?.cause && !this.cause) this.cause = opts.cause;
  }
};
function createFetchError(ctx) {
  const errorMessage = ctx.error?.message || ctx.error?.toString() || "";
  const method = ctx.request?.method || ctx.options?.method || "GET";
  const url = ctx.request?.url || String(ctx.request) || "/";
  const fetchError = new FetchError(`${`[${method}] ${JSON.stringify(url)}`}: ${ctx.response ? `${ctx.response.status} ${ctx.response.statusText}` : "<no response>"}${errorMessage ? ` ${errorMessage}` : ""}`, ctx.error ? { cause: ctx.error } : void 0);
  for (const key of [
    "request",
    "options",
    "response"
  ]) Object.defineProperty(fetchError, key, { get() {
    return ctx[key];
  } });
  for (const [key, refKey] of [
    ["data", "_data"],
    ["status", "status"],
    ["statusCode", "status"],
    ["statusText", "statusText"],
    ["statusMessage", "statusText"]
  ]) Object.defineProperty(fetchError, key, { get() {
    return ctx.response && ctx.response[refKey];
  } });
  return fetchError;
}
var payloadMethods = new Set(Object.freeze([
  "PATCH",
  "POST",
  "PUT",
  "DELETE"
]));
function isPayloadMethod(method = "GET") {
  return payloadMethods.has(method.toUpperCase());
}
function isJSONSerializable(value) {
  if (value === void 0) return false;
  const t = typeof value;
  if (t === "string" || t === "number" || t === "boolean" || t === null) return true;
  if (t !== "object") return false;
  if (Array.isArray(value)) return true;
  if (value.buffer) return false;
  if (value instanceof FormData || value instanceof URLSearchParams) return false;
  return value.constructor && value.constructor.name === "Object" || typeof value.toJSON === "function";
}
var textTypes = /* @__PURE__ */ new Set([
  "image/svg",
  "application/xml",
  "application/xhtml",
  "application/html"
]);
var JSON_RE = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i;
function detectResponseType(_contentType = "") {
  if (!_contentType) return "json";
  const contentType = _contentType.split(";").shift() || "";
  if (JSON_RE.test(contentType)) return "json";
  if (contentType === "text/event-stream") return "stream";
  if (textTypes.has(contentType) || contentType.startsWith("text/")) return "text";
  return "blob";
}
function resolveFetchOptions(request, input, defaults, Headers) {
  const headers = mergeHeaders(input?.headers ?? request?.headers, defaults?.headers, Headers);
  let query;
  if (defaults?.query || defaults?.params || input?.params || input?.query) query = {
    ...defaults?.params,
    ...defaults?.query,
    ...input?.params,
    ...input?.query
  };
  return {
    ...defaults,
    ...input,
    query,
    params: query,
    headers
  };
}
function mergeHeaders(input, defaults, Headers) {
  if (!defaults) return new Headers(input);
  const headers = new Headers(defaults);
  if (input) for (const [key, value] of Symbol.iterator in input || Array.isArray(input) ? input : new Headers(input)) headers.set(key, value);
  return headers;
}
async function callHooks(context, hooks) {
  if (hooks) {
    if (Array.isArray(hooks)) for (const hook of hooks) await hook(context);
    else await hooks(context);
  }
}
var retryStatusCodes = /* @__PURE__ */ new Set([
  408,
  409,
  425,
  429,
  500,
  502,
  503,
  504
]);
var nullBodyResponses = /* @__PURE__ */ new Set([
  101,
  204,
  205,
  304
]);
function createFetch(globalOptions = {}) {
  const { fetch = globalThis.fetch, Headers = globalThis.Headers, AbortController = globalThis.AbortController } = globalOptions;
  async function onError(context) {
    const isAbort = context.error && context.error.name === "AbortError" && !context.options.timeout || false;
    if (context.options.retry !== false && !isAbort) {
      let retries;
      if (typeof context.options.retry === "number") retries = context.options.retry;
      else retries = isPayloadMethod(context.options.method) ? 0 : 1;
      const responseCode = context.response && context.response.status || 500;
      if (retries > 0 && (Array.isArray(context.options.retryStatusCodes) ? context.options.retryStatusCodes.includes(responseCode) : retryStatusCodes.has(responseCode))) {
        const retryDelay = typeof context.options.retryDelay === "function" ? context.options.retryDelay(context) : context.options.retryDelay || 0;
        if (retryDelay > 0) await new Promise((resolve) => setTimeout(resolve, retryDelay));
        return $fetchRaw(context.request, {
          ...context.options,
          retry: retries - 1
        });
      }
    }
    const error = createFetchError(context);
    if (Error.captureStackTrace) Error.captureStackTrace(error, $fetchRaw);
    throw error;
  }
  const $fetchRaw = async function $fetchRaw2(_request, _options = {}) {
    const context = {
      request: _request,
      options: resolveFetchOptions(_request, _options, globalOptions.defaults, Headers),
      response: void 0,
      error: void 0
    };
    if (context.options.method) context.options.method = context.options.method.toUpperCase();
    if (context.options.onRequest) {
      await callHooks(context, context.options.onRequest);
      if (!(context.options.headers instanceof Headers)) context.options.headers = new Headers(context.options.headers || {});
    }
    if (typeof context.request === "string") {
      if (context.options.baseURL) context.request = withBase(context.request, context.options.baseURL);
      if (context.options.query) {
        context.request = withQuery(context.request, context.options.query);
        delete context.options.query;
      }
      if ("query" in context.options) delete context.options.query;
      if ("params" in context.options) delete context.options.params;
    }
    if (context.options.body && isPayloadMethod(context.options.method)) {
      if (isJSONSerializable(context.options.body)) {
        const contentType = context.options.headers.get("content-type");
        if (typeof context.options.body !== "string") context.options.body = contentType === "application/x-www-form-urlencoded" ? new URLSearchParams(context.options.body).toString() : JSON.stringify(context.options.body);
        if (!contentType) context.options.headers.set("content-type", "application/json");
        if (!context.options.headers.has("accept")) context.options.headers.set("accept", "application/json");
      } else if ("pipeTo" in context.options.body && typeof context.options.body.pipeTo === "function" || typeof context.options.body.pipe === "function") {
        if (!("duplex" in context.options)) context.options.duplex = "half";
      }
    }
    let abortTimeout;
    if (!context.options.signal && context.options.timeout) {
      const controller = new AbortController();
      abortTimeout = setTimeout(() => {
        const error = /* @__PURE__ */ new Error("[TimeoutError]: The operation was aborted due to timeout");
        error.name = "TimeoutError";
        error.code = 23;
        controller.abort(error);
      }, context.options.timeout);
      context.options.signal = controller.signal;
    }
    try {
      context.response = await fetch(context.request, context.options);
    } catch (error) {
      context.error = error;
      if (context.options.onRequestError) await callHooks(context, context.options.onRequestError);
      return await onError(context);
    } finally {
      if (abortTimeout) clearTimeout(abortTimeout);
    }
    if ((context.response.body || context.response._bodyInit) && !nullBodyResponses.has(context.response.status) && context.options.method !== "HEAD") {
      const responseType = (context.options.parseResponse ? "json" : context.options.responseType) || detectResponseType(context.response.headers.get("content-type") || "");
      switch (responseType) {
        case "json": {
          const data = await context.response.text();
          const parseFunction = context.options.parseResponse || destr;
          context.response._data = parseFunction(data);
          break;
        }
        case "stream":
          context.response._data = context.response.body || context.response._bodyInit;
          break;
        default:
          context.response._data = await context.response[responseType]();
      }
    }
    if (context.options.onResponse) await callHooks(context, context.options.onResponse);
    if (!context.options.ignoreResponseError && context.response.status >= 400 && context.response.status < 600) {
      if (context.options.onResponseError) await callHooks(context, context.options.onResponseError);
      return await onError(context);
    }
    return context.response;
  };
  const $fetch2 = async function $fetch22(request, options) {
    return (await $fetchRaw(request, options))._data;
  };
  $fetch2.raw = $fetchRaw;
  $fetch2.native = (...args) => fetch(...args);
  $fetch2.create = (defaultOptions = {}, customGlobalOptions = {}) => createFetch({
    ...globalOptions,
    ...customGlobalOptions,
    defaults: {
      ...globalOptions.defaults,
      ...customGlobalOptions.defaults,
      ...defaultOptions
    }
  });
  return $fetch2;
}
function createNodeFetch() {
  if (!JSON.parse(process.env.FETCH_KEEP_ALIVE || "false")) return r;
  const agentOptions = { keepAlive: true };
  const httpAgent = new Bt.Agent(agentOptions);
  const httpsAgent = new zs.Agent(agentOptions);
  const nodeFetchOptions = { agent(parsedURL) {
    return parsedURL.protocol === "http:" ? httpAgent : httpsAgent;
  } };
  return function nodeFetchWithKeepAlive(input, init) {
    return r(input, {
      ...nodeFetchOptions,
      ...init
    });
  };
}
var $fetch$2 = createFetch({
  fetch: globalThis.fetch ? (...args) => globalThis.fetch(...args) : createNodeFetch(),
  Headers: globalThis.Headers || n,
  AbortController: globalThis.AbortController || T
});
if (!globalThis.$fetch) globalThis.$fetch = $fetch$2.create({ baseURL: baseURL() });
var $fetch$1 = globalThis.$fetch;
var $fetch$1$1 = $fetch$1;
function useRequestEvent(nuxtApp) {
  nuxtApp ||= useNuxtApp();
  return nuxtApp.ssrContext?.event;
}
function useRequestFetch() {
  return useRequestEvent()?.$fetch || $fetch$1$1;
}
function prerenderRoutes(path) {
  return;
}

function klona(x) {
  if (typeof x !== "object") return x;
  var k, tmp, str = Object.prototype.toString.call(x);
  if (str === "[object Object]") {
    if (x.constructor !== Object && typeof x.constructor === "function") {
      tmp = new x.constructor();
      for (k in x) if (x.hasOwnProperty(k) && tmp[k] !== x[k]) tmp[k] = klona(x[k]);
    } else {
      tmp = {};
      for (k in x) if (k === "__proto__") Object.defineProperty(tmp, k, {
        value: klona(x[k]),
        configurable: true,
        enumerable: true,
        writable: true
      });
      else tmp[k] = klona(x[k]);
    }
    return tmp;
  }
  if (str === "[object Array]") {
    k = x.length;
    for (tmp = Array(k); k--; ) tmp[k] = klona(x[k]);
    return tmp;
  }
  if (str === "[object Set]") {
    tmp = /* @__PURE__ */ new Set();
    x.forEach(function(val) {
      tmp.add(klona(val));
    });
    return tmp;
  }
  if (str === "[object Map]") {
    tmp = /* @__PURE__ */ new Map();
    x.forEach(function(val, key) {
      tmp.set(klona(key), klona(val));
    });
    return tmp;
  }
  if (str === "[object Date]") return /* @__PURE__ */ new Date(+x);
  if (str === "[object RegExp]") {
    tmp = new RegExp(x.source, x.flags);
    tmp.lastIndex = x.lastIndex;
    return tmp;
  }
  if (str === "[object DataView]") return new x.constructor(klona(x.buffer));
  if (str === "[object ArrayBuffer]") return x.slice(0);
  if (str.slice(-6) === "Array]") return new x.constructor(x);
  return x;
}
var inlineConfig = {
  "nuxt": {},
  "icon": {
    "provider": "server",
    "class": "",
    "aliases": {},
    "iconifyApiEndpoint": "https://api.iconify.design",
    "localApiEndpoint": "/api/_nuxt_icon",
    "fallbackToApi": true,
    "cssSelectorPrefix": "i-",
    "cssWherePseudo": true,
    "mode": "css",
    "attrs": { "aria-hidden": true },
    "collections": [
      "academicons",
      "akar-icons",
      "ant-design",
      "arcticons",
      "basil",
      "bi",
      "bitcoin-icons",
      "bpmn",
      "brandico",
      "bx",
      "bxl",
      "bxs",
      "bytesize",
      "carbon",
      "catppuccin",
      "cbi",
      "charm",
      "ci",
      "cib",
      "cif",
      "cil",
      "circle-flags",
      "circum",
      "clarity",
      "codex",
      "codicon",
      "covid",
      "cryptocurrency",
      "cryptocurrency-color",
      "cuida",
      "dashicons",
      "devicon",
      "devicon-plain",
      "dinkie-icons",
      "duo-icons",
      "ei",
      "el",
      "emojione",
      "emojione-monotone",
      "emojione-v1",
      "entypo",
      "entypo-social",
      "eos-icons",
      "ep",
      "et",
      "eva",
      "f7",
      "fa",
      "fa-brands",
      "fa-regular",
      "fa-solid",
      "fa6-brands",
      "fa6-regular",
      "fa6-solid",
      "fa7-brands",
      "fa7-regular",
      "fa7-solid",
      "fad",
      "famicons",
      "fe",
      "feather",
      "file-icons",
      "flag",
      "flagpack",
      "flat-color-icons",
      "flat-ui",
      "flowbite",
      "fluent",
      "fluent-color",
      "fluent-emoji",
      "fluent-emoji-flat",
      "fluent-emoji-high-contrast",
      "fluent-mdl2",
      "fontelico",
      "fontisto",
      "formkit",
      "foundation",
      "fxemoji",
      "gala",
      "game-icons",
      "garden",
      "geo",
      "gg",
      "gis",
      "gravity-ui",
      "gridicons",
      "grommet-icons",
      "guidance",
      "healthicons",
      "heroicons",
      "heroicons-outline",
      "heroicons-solid",
      "hugeicons",
      "humbleicons",
      "ic",
      "icomoon-free",
      "icon-park",
      "icon-park-outline",
      "icon-park-solid",
      "icon-park-twotone",
      "iconamoon",
      "iconoir",
      "icons8",
      "il",
      "ion",
      "iwwa",
      "ix",
      "jam",
      "la",
      "lets-icons",
      "line-md",
      "lineicons",
      "logos",
      "ls",
      "lsicon",
      "lucide",
      "lucide-lab",
      "mage",
      "majesticons",
      "maki",
      "map",
      "marketeq",
      "material-icon-theme",
      "material-symbols",
      "material-symbols-light",
      "mdi",
      "mdi-light",
      "medical-icon",
      "memory",
      "meteocons",
      "meteor-icons",
      "mi",
      "mingcute",
      "mono-icons",
      "mynaui",
      "nimbus",
      "nonicons",
      "noto",
      "noto-v1",
      "nrk",
      "octicon",
      "oi",
      "ooui",
      "openmoji",
      "oui",
      "pajamas",
      "pepicons",
      "pepicons-pencil",
      "pepicons-pop",
      "pepicons-print",
      "ph",
      "picon",
      "pixel",
      "pixelarticons",
      "prime",
      "proicons",
      "ps",
      "qlementine-icons",
      "quill",
      "radix-icons",
      "raphael",
      "ri",
      "rivet-icons",
      "roentgen",
      "si",
      "si-glyph",
      "sidekickicons",
      "simple-icons",
      "simple-line-icons",
      "skill-icons",
      "solar",
      "stash",
      "streamline",
      "streamline-block",
      "streamline-color",
      "streamline-cyber",
      "streamline-cyber-color",
      "streamline-emojis",
      "streamline-flex",
      "streamline-flex-color",
      "streamline-freehand",
      "streamline-freehand-color",
      "streamline-kameleon-color",
      "streamline-logos",
      "streamline-pixel",
      "streamline-plump",
      "streamline-plump-color",
      "streamline-sharp",
      "streamline-sharp-color",
      "streamline-stickies-color",
      "streamline-ultimate",
      "streamline-ultimate-color",
      "subway",
      "svg-spinners",
      "system-uicons",
      "tabler",
      "tdesign",
      "teenyicons",
      "temaki",
      "token",
      "token-branded",
      "topcoat",
      "twemoji",
      "typcn",
      "uil",
      "uim",
      "uis",
      "uit",
      "uiw",
      "unjs",
      "vaadin",
      "vs",
      "vscode-icons",
      "websymbol",
      "weui",
      "whh",
      "wi",
      "wpf",
      "zmdi",
      "zondicons"
    ],
    "fetchTimeout": 1500
  }
};
function useAppConfig() {
  const nuxtApp = useNuxtApp();
  nuxtApp._appConfig ||= klona(inlineConfig);
  return nuxtApp._appConfig;
}
function debounceTick(fn, options = {}) {
  let leadingValue;
  let active = false;
  let resolveList = [];
  let currentPromise;
  let trailingArgs;
  const applyFn = (_this, args) => {
    const promise = _applyPromised(fn, _this, args);
    currentPromise = promise;
    promise.finally(() => {
      currentPromise = void 0;
      if (trailingArgs && !active) {
        const args2 = trailingArgs;
        trailingArgs = void 0;
        applyFn(_this, args2);
      }
    });
    return promise;
  };
  return function(...args) {
    trailingArgs = args;
    if (currentPromise) return currentPromise;
    return new Promise((resolve) => {
      const shouldCallNow = options.leading && !active;
      if (!active) {
        active = true;
        queuePostFlushCb(() => {
          active = false;
          const flushArgs = trailingArgs ?? args;
          trailingArgs = void 0;
          const promise = options.leading ? leadingValue : applyFn(this, flushArgs);
          for (const _resolve of resolveList) _resolve(promise);
          resolveList = [];
        });
      }
      if (shouldCallNow) {
        leadingValue = applyFn(this, args);
        resolve(leadingValue);
      } else resolveList.push(resolve);
    });
  };
}
async function _applyPromised(fn, _this, args) {
  return await fn.apply(_this, args);
}
var dataDiagnostics = /* @__PURE__ */ defineProdDiagnostics({
  docsBase,
  reporters: prodReporters
});
function _createUseAsyncData(options = {}) {
  {
    let useAsyncData2 = function(...args) {
      const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
      if (_isAutoKeyNeeded(args[0], args[1])) args.unshift(autoKey);
      let [_key, _handler, opts = {}] = args;
      const key = isRef(_key) || typeof _key === "function" ? computed(() => toValue(_key)) : { value: _key };
      if (!key.value || typeof key.value !== "string") throw dataDiagnostics.NUXT_E3008();
      if (typeof _handler !== "function") throw dataDiagnostics.NUXT_E3009();
      const shouldFactoryOptionsOverride = typeof options === "function";
      const nuxtApp = useNuxtApp();
      const factoryOptions = shouldFactoryOptionsOverride ? options(opts) : options;
      if (!shouldFactoryOptionsOverride) for (const key2 in factoryOptions) {
        if (factoryOptions[key2] === void 0) continue;
        if (opts[key2] !== void 0) continue;
        opts[key2] = factoryOptions[key2];
      }
      opts.server ??= true;
      opts.default ??= getDefault;
      opts.getCachedData ??= getDefaultCachedData;
      opts.lazy ??= false;
      opts.immediate ??= true;
      opts.deep ??= asyncDataDefaults.deep;
      opts.dedupe ??= "cancel";
      opts.enabled ??= true;
      if (shouldFactoryOptionsOverride) for (const key2 in factoryOptions) {
        if (factoryOptions[key2] === void 0) continue;
        opts[key2] = factoryOptions[key2];
      }
      nuxtApp._asyncData[key.value];
      let lastEntry;
      const getEntry = () => nuxtApp._asyncData[key.value] ?? lastEntry;
      function createInitialFetch() {
        const initialFetchOptions = {
          cause: "initial",
          dedupe: opts.dedupe
        };
        const existing = nuxtApp._asyncData[key.value];
        if (!existing?._init) {
          initialFetchOptions.cachedData = opts.getCachedData(key.value, nuxtApp, { cause: "initial" });
          nuxtApp._asyncData[key.value] = buildAsyncData(nuxtApp, key.value, _handler, opts, initialFetchOptions.cachedData);
          nuxtApp._asyncData[key.value]._initialCachedData = initialFetchOptions.cachedData;
        } else if (nuxtApp._asyncDataPromises[key.value]) initialFetchOptions.cachedData = existing._initialCachedData;
        lastEntry = nuxtApp._asyncData[key.value];
        return () => nuxtApp._asyncData[key.value].execute(initialFetchOptions);
      }
      const initialFetch = createInitialFetch();
      const asyncData = nuxtApp._asyncData[key.value];
      asyncData._deps++;
      const fetchOnServer = opts.server !== false && nuxtApp.payload.serverRendered;
      const isWithinVaporComponent = () => {
        return false;
      };
      if (fetchOnServer && opts.immediate) {
        const promise = initialFetch();
        if (getCurrentInstance() || isWithinVaporComponent()) onServerPrefetch(() => promise);
        else nuxtApp.hook("app:created", async () => {
          await promise;
        });
      }
      const asyncReturn = {
        data: writableComputedRef(() => getEntry()?.data, !opts.deep),
        pending: writableComputedRef(() => getEntry()?.pending),
        status: writableComputedRef(() => getEntry()?.status),
        error: writableComputedRef(() => getEntry()?.error),
        refresh: (...args2) => {
          if (!nuxtApp._asyncData[key.value]?._init) return createInitialFetch()();
          return nuxtApp._asyncData[key.value].execute(...args2);
        },
        execute: (...args2) => asyncReturn.refresh(...args2),
        clear: () => {
          const entry = nuxtApp._asyncData[key.value];
          if (entry?._abortController) try {
            entry._abortController.abort(new DOMException("AsyncData aborted by user.", "AbortError"));
          } finally {
            entry._abortController = void 0;
          }
          clearNuxtDataByKey(nuxtApp, key.value);
        }
      };
      const asyncDataPromise = Promise.resolve(nuxtApp._asyncDataPromises[key.value]).then(() => asyncReturn);
      Object.assign(asyncDataPromise, asyncReturn);
      Object.defineProperties(asyncDataPromise, {
        then: {
          enumerable: true,
          value: asyncDataPromise.then.bind(asyncDataPromise)
        },
        catch: {
          enumerable: true,
          value: asyncDataPromise.catch.bind(asyncDataPromise)
        },
        finally: {
          enumerable: true,
          value: asyncDataPromise.finally.bind(asyncDataPromise)
        }
      });
      return asyncDataPromise;
    };
    return useAsyncData2;
  }
}
var useAsyncData = _createUseAsyncData();
function writableComputedRef(getter, shallow = false) {
  const forwardedRef = computed({
    get() {
      return getter()?.value;
    },
    set(value) {
      const ref2 = getter();
      if (ref2) ref2.value = value;
    }
  });
  if (shallow) forwardedRef.__v_isShallow = true;
  return forwardedRef;
}
function _isAutoKeyNeeded(keyOrFetcher, fetcher) {
  if (typeof keyOrFetcher === "string") return false;
  if (typeof keyOrFetcher === "object" && keyOrFetcher !== null) return false;
  if (typeof keyOrFetcher === "function" && typeof fetcher === "function") return false;
  return true;
}
async function refreshNuxtData(keys) {
  return Promise.resolve();
}
function clearNuxtData(keys) {
  const nuxtApp = useNuxtApp();
  const _allKeys = Object.keys(nuxtApp.payload.data);
  const _keys = !keys ? _allKeys : typeof keys === "function" ? _allKeys.filter(keys) : toArray$2(keys);
  for (const key of _keys) clearNuxtDataByKey(nuxtApp, key);
}
function clearNuxtDataByKey(nuxtApp, key) {
  delete nuxtApp.payload.data[key];
  delete nuxtApp.payload._errors[key];
  if (nuxtApp._asyncData[key]) {
    nuxtApp._asyncData[key].data.value = unref(nuxtApp._asyncData[key]._default());
    nuxtApp._asyncData[key].error.value = void 0;
    nuxtApp._asyncData[key].status.value = "idle";
    nuxtApp._asyncData[key]._initialCachedData = void 0;
  }
  delete nuxtApp._asyncDataPromises[key];
}
function pick(obj, keys) {
  const newObj = {};
  for (const key of keys) newObj[key] = obj[key];
  return newObj;
}
function buildAsyncData(nuxtApp, key, _handler, options, initialCachedData) {
  nuxtApp.payload._errors[key] ??= void 0;
  const hasCustomGetCachedData = options.getCachedData !== getDefaultCachedData;
  const handler = _handler ;
  const _ref = options.deep ? ref : shallowRef;
  const hasCachedData = initialCachedData !== void 0;
  const unsubRefreshAsyncData = nuxtApp.hook("app:data:refresh", async (keys) => {
    if (!keys || keys.includes(key)) await asyncData.execute({ cause: "refresh:hook" });
  });
  const asyncData = {
    data: _ref(hasCachedData ? initialCachedData : options.default()),
    pending: computed(() => asyncData.status.value === "pending"),
    error: toRef(nuxtApp.payload._errors, key),
    status: shallowRef("idle"),
    execute: (...args) => {
      const [_opts, newValue = void 0] = args;
      const opts = _opts && newValue === void 0 && typeof _opts === "object" ? _opts : {};
      if (nuxtApp._asyncDataPromises[key]) {
        if ((opts.dedupe ?? options.dedupe) === "defer") return nuxtApp._asyncDataPromises[key];
      }
      {
        const cachedData = "cachedData" in opts ? opts.cachedData : options.getCachedData(key, nuxtApp, { cause: opts.cause ?? "refresh:manual" });
        if (cachedData !== void 0) {
          if (options.serialize !== false) nuxtApp.payload.data[key] = cachedData;
          asyncData.data.value = cachedData;
          asyncData.error.value = void 0;
          asyncData.status.value = "success";
          return Promise.resolve(cachedData);
        }
      }
      if (toValue(options.enabled) === false) return Promise.resolve(asyncData.data.value);
      if (asyncData._abortController) asyncData._abortController.abort(new DOMException("AsyncData request cancelled by deduplication", "AbortError"));
      asyncData._abortController = new AbortController();
      asyncData.status.value = "pending";
      const cleanupController = new AbortController();
      const promise = new Promise((resolve, reject) => {
        try {
          const timeout = opts.timeout ?? options.timeout;
          const mergedSignal = mergeAbortSignals([asyncData._abortController?.signal, opts?.signal], cleanupController.signal, timeout);
          if (mergedSignal.aborted) {
            const reason = mergedSignal.reason;
            reject(reason instanceof Error ? reason : new DOMException(String(reason ?? "Aborted"), "AbortError"));
            return;
          }
          mergedSignal.addEventListener("abort", () => {
            const reason = mergedSignal.reason;
            reject(reason instanceof Error ? reason : new DOMException(String(reason ?? "Aborted"), "AbortError"));
          }, {
            once: true,
            signal: cleanupController.signal
          });
          const ctx = { signal: mergedSignal };
          let run = () => Promise.resolve(handler(nuxtApp, ctx));
          if (options.middleware?.length) for (let i = options.middleware.length - 1; i >= 0; i--) {
            const middleware = options.middleware[i];
            const next = run;
            run = () => Promise.resolve(middleware(next, ctx));
          }
          return run().then(resolve, reject);
        } catch (err) {
          reject(err);
        }
      }).then(async (_result) => {
        if (nuxtApp._asyncDataPromises[key] !== promise) return;
        let result = _result;
        if (options.transform) result = await options.transform(_result);
        if (options.pick) result = pick(result, options.pick);
        if (options.serialize !== false) nuxtApp.payload.data[key] = result;
        asyncData.data.value = result;
        asyncData.error.value = void 0;
        asyncData.status.value = "success";
      }).catch((error) => {
        if (nuxtApp._asyncDataPromises[key] !== promise) return nuxtApp._asyncDataPromises[key];
        if (asyncData._abortController?.signal.aborted) return nuxtApp._asyncDataPromises[key];
        if (typeof DOMException !== "undefined" && error instanceof DOMException && error.name === "AbortError") {
          asyncData.status.value = "idle";
          return nuxtApp._asyncDataPromises[key];
        }
        asyncData.error.value = createError(error);
        asyncData.data.value = unref(options.default());
        asyncData.status.value = "error";
      }).finally(() => {
        cleanupController.abort();
        if (nuxtApp._asyncDataPromises[key] === promise) delete nuxtApp._asyncDataPromises[key];
      });
      nuxtApp._asyncDataPromises[key] = promise;
      return nuxtApp._asyncDataPromises[key];
    },
    _execute: debounceTick((...args) => asyncData.execute(...args)),
    _default: options.default,
    _deps: 0,
    _init: true,
    _hash: void 0,
    _off: () => {
      unsubRefreshAsyncData();
      if (nuxtApp._asyncData[key] !== asyncData) return;
      if (nuxtApp._asyncData[key]?._init) nuxtApp._asyncData[key]._init = false;
      if (nuxtApp._asyncDataPromises[key]) {
        asyncData._abortController?.abort(new DOMException("AsyncData request cancelled by unmount", "AbortError"));
        delete nuxtApp._asyncDataPromises[key];
        if (asyncData.status.value === "pending") asyncData.status.value = "idle";
      }
      if (!hasCustomGetCachedData) nextTick(() => {
        if (asyncData._deps > 0) return;
        asyncData.execute = () => Promise.resolve();
        if (nuxtApp._asyncData[key] === asyncData) {
          clearNuxtDataByKey(nuxtApp, key);
          delete nuxtApp._asyncData[key];
        }
      });
    }
  };
  return asyncData;
}
var getDefault = () => void 0;
var getDefaultCachedData = (key, nuxtApp, ctx) => {
  if (nuxtApp.isHydrating) return nuxtApp.payload.data[key];
  if (ctx.cause !== "refresh:manual" && ctx.cause !== "refresh:hook") return nuxtApp.static.data[key];
};
function mergeAbortSignals(signals, cleanupSignal, timeout) {
  const list = signals.filter((s) => !!s);
  if (typeof timeout === "number" && timeout >= 0) {
    const timeoutSignal = AbortSignal.timeout?.(timeout);
    if (timeoutSignal) list.push(timeoutSignal);
  }
  if (AbortSignal.any) return AbortSignal.any(list);
  const controller = new AbortController();
  for (const sig of list) if (sig.aborted) {
    const reason = sig.reason ?? new DOMException("Aborted", "AbortError");
    try {
      controller.abort(reason);
    } catch {
      controller.abort();
    }
    return controller.signal;
  }
  const onAbort = () => {
    const reason = list.find((s) => s.aborted)?.reason ?? new DOMException("Aborted", "AbortError");
    try {
      controller.abort(reason);
    } catch {
      controller.abort();
    }
  };
  for (const sig of list) sig.addEventListener?.("abort", onAbort, {
    once: true,
    signal: cleanupSignal
  });
  return controller.signal;
}
function serialize(input) {
  if (typeof input === "string") return `'${input}'`;
  return new Serializer().serialize(input);
}
var asciiOrder = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz";
var asciiWeights = /* @__PURE__ */ (function() {
  const weights = /* @__PURE__ */ new Uint8Array(128);
  for (let i = 0; i < 69; i++) weights[asciiOrder.charCodeAt(i)] = i + 1;
  for (let code = 65; code <= 90; code++) weights[code] = weights[code + 32];
  return weights;
})();
function compareStrings(a, b) {
  if (a === b) return 0;
  const length = Math.min(a.length, b.length);
  let tieBreaker = 0;
  for (let i = 0; i < length; i++) {
    const codeA = a.charCodeAt(i);
    const codeB = b.charCodeAt(i);
    if (codeA === codeB) continue;
    const weightA = codeA < 128 && asciiWeights[codeA] ? asciiWeights[codeA] : codeA + 128;
    const weightB = codeB < 128 && asciiWeights[codeB] ? asciiWeights[codeB] : codeB + 128;
    if (weightA !== weightB) return weightA < weightB ? -1 : 1;
    if (tieBreaker === 0) tieBreaker = codeA > codeB ? -1 : 1;
  }
  if (a.length !== b.length) return a.length < b.length ? -1 : 1;
  return tieBreaker;
}
var Serializer = /* @__PURE__ */ (function() {
  class Serializer2 {
    #context = /* @__PURE__ */ new Map();
    compare(a, b) {
      const typeA = typeof a;
      const typeB = typeof b;
      if (typeA === "string" && typeB === "string") return compareStrings(a, b);
      if (typeA === "number" && typeB === "number") return a - b;
      return compareStrings(this.serialize(a, true), this.serialize(b, true));
    }
    serialize(value, noQuotes) {
      if (value === null) return "null";
      switch (typeof value) {
        case "string":
          return noQuotes ? value : `'${value}'`;
        case "bigint":
          return `${value}n`;
        case "object":
          return this.$object(value);
        case "function":
          return this.$function(value);
      }
      return String(value);
    }
    serializeObject(object) {
      const objString = Object.prototype.toString.call(object);
      if (objString !== "[object Object]") return this.serializeBuiltInType(objString.length < 10 ? `unknown:${objString}` : objString.slice(8, -1), object);
      const constructor = object.constructor;
      const objName = constructor === Object || constructor === void 0 ? "" : constructor.name;
      if (objName !== "" && globalThis[objName] === constructor) return this.serializeBuiltInType(objName, object);
      if ("toJSON" in object && typeof object.toJSON === "function") {
        const json = object.toJSON();
        return objName + (json !== null && typeof json === "object" ? this.$object(json) : `(${this.serialize(json)})`);
      }
      const keys = Object.keys(object).sort(compareStrings);
      let content = `${objName}{`;
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        content += `${key}:${this.serialize(object[key])}`;
        if (i < keys.length - 1) content += ",";
      }
      return content + "}";
    }
    serializeBuiltInType(type, object) {
      const handler = this["$" + type];
      if (handler) return handler.call(this, object);
      if (typeof object.entries === "function") return this.serializeObjectEntries(type, object.entries());
      throw new Error(`Cannot serialize ${type}`);
    }
    serializeObjectEntries(type, entries) {
      const sortedEntries = Array.from(entries).sort((a, b) => this.compare(a[0], b[0]));
      let content = `${type}{`;
      for (let i = 0; i < sortedEntries.length; i++) {
        const [key, value] = sortedEntries[i];
        content += `${this.serialize(key, true)}:${this.serialize(value)}`;
        if (i < sortedEntries.length - 1) content += ",";
      }
      return content + "}";
    }
    $object(object) {
      let content = this.#context.get(object);
      if (content === void 0) {
        this.#context.set(object, `#${this.#context.size}`);
        content = this.serializeObject(object);
        this.#context.set(object, content);
      }
      return content;
    }
    $function(fn) {
      const fnStr = Function.prototype.toString.call(fn);
      if (fnStr.slice(-15) === "[native code] }") return `${fn.name || ""}()[native]`;
      return `${fn.name}(${fn.length})${fnStr.replace(/\s*\n\s*/g, "")}`;
    }
    $Array(arr) {
      let content = "[";
      for (let i = 0; i < arr.length; i++) {
        content += this.serialize(arr[i]);
        if (i < arr.length - 1) content += ",";
      }
      return content + "]";
    }
    $Date(date) {
      try {
        return `Date(${date.toISOString()})`;
      } catch {
        return `Date(null)`;
      }
    }
    $ArrayBuffer(arr) {
      return `ArrayBuffer[${new Uint8Array(arr).join(",")}]`;
    }
    $Set(set) {
      return `Set${this.$Array(Array.from(set).sort((a, b) => this.compare(a, b)))}`;
    }
    $Map(map) {
      return this.serializeObjectEntries("Map", map.entries());
    }
  }
  for (const type of [
    "Error",
    "RegExp",
    "URL"
  ]) Serializer2.prototype["$" + type] = function(val) {
    return `${type}(${val})`;
  };
  for (const type of [
    "Int8Array",
    "Uint8Array",
    "Uint8ClampedArray",
    "Int16Array",
    "Uint16Array",
    "Int32Array",
    "Uint32Array",
    "Float32Array",
    "Float64Array"
  ]) Serializer2.prototype["$" + type] = function(arr) {
    return `${type}[${arr.join(",")}]`;
  };
  for (const type of ["BigInt64Array", "BigUint64Array"]) Serializer2.prototype["$" + type] = function(arr) {
    return `${type}[${arr.join("n,")}${arr.length > 0 ? "n" : ""}]`;
  };
  return Serializer2;
})();
function isEqual(object1, object2) {
  if (object1 === object2) return true;
  if (serialize(object1) === serialize(object2)) return true;
  return false;
}

var foldedMatcher = /* @__PURE__ */ (() => {
  const $0 = { redirect: "/" }, $1 = {
    payload: false,
    prerender: false
  }, $2 = {
    ssr: false,
    payload: false,
    prerender: false
  }, $3 = { payload: true }, $4 = {
    __proto__: null,
    "/articles": {
      __proto__: null,
      "": [$0]
    },
    "/posts/preview": {
      __proto__: null,
      "": [$1]
    },
    "/api/v1/posts/preview": {
      __proto__: null,
      "": [$1]
    },
    "/setup": {
      __proto__: null,
      "": [$2]
    },
    "": {
      __proto__: null,
      "": [$3]
    },
    "/archive": {
      __proto__: null,
      "": [$3]
    },
    "/moments": {
      __proto__: null,
      "": [$3]
    },
    "/projects": {
      __proto__: null,
      "": [$3]
    },
    "/gallery": {
      __proto__: null,
      "": [$3]
    },
    "/flash": {
      __proto__: null,
      "": [$3]
    },
    "/links": {
      __proto__: null,
      "": [$3]
    },
    "/guestbook": {
      __proto__: null,
      "": [$3]
    },
    "/about": {
      __proto__: null,
      "": [$3]
    },
    "/prompts": {
      __proto__: null,
      "": [$3]
    },
    "/subscriptions": {
      __proto__: null,
      "": [$3]
    },
    "/tabs": {
      __proto__: null,
      "": [$3]
    }
  };
  return (m, p) => {
    let r = [];
    if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1);
    let _n = $4[p];
    if (_n === void 0 && p.charCodeAt(p.length - 1) === 47) _n = $4[p.slice(0, -1)];
    if (_n !== void 0) {
      let _a = _n[m];
      if (_a === void 0) _a = _n[""];
      if (_a !== void 0) for (let _i = _a.length - 1; _i >= 0; _i--) r.push({ data: _a[_i] });
    }
    let s = p.split("/");
    if (s.length > 1 && s[s.length - 1] === "") {
      s.pop();
      p = p.slice(0, -1);
    }
    let l = s.length;
    if (l > 1) {
      if (s[1] === "articles") r.push({
        data: $3,
        params: { "_": p.slice(10) }
      });
      else if (s[1] === "api") {
        if (l > 2) {
          if (s[2] === "v1") {
            if (l > 3) {
              if (s[3] === "admin") {
                if (l > 4) {
                  if (s[4] === "posts") {
                    if (l > 6) {
                      if (s[6] === "preview-link") {
                        if (l === 7) r.push({
                          data: $1,
                          params: { "0": s[5] }
                        });
                      }
                    }
                  }
                }
              }
            }
          }
        }
      } else if (s[1] === "moments") r.push({
        data: $3,
        params: { "_": p.slice(9) }
      });
      else if (s[1] === "flash") r.push({
        data: $3,
        params: { "_": p.slice(7) }
      });
      else if (s[1] === "tags") r.push({
        data: $3,
        params: { "_": p.slice(6) }
      });
      else if (s[1] === "categories") r.push({
        data: $3,
        params: { "_": p.slice(12) }
      });
    }
    return r.reverse();
  };
})();
var decodeRoutePath = function decodeRoutePath2(path) {
  if (!path.includes("%")) return path;
  const queryIndex = path.indexOf("?");
  const pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
  try {
    return queryIndex === -1 ? decodeURI(pathname) : decodeURI(pathname) + path.slice(queryIndex);
  } catch {
    return path;
  }
};
var resolveRoutePathDotSegments = function resolveRoutePathDotSegments2(path) {
  const queryIndex = path.indexOf("?");
  const pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
  if (!/(?:^|\/)(?:\.|%2e)/i.test(pathname)) return path;
  const input = pathname.split("/");
  const output = [];
  const root = pathname.startsWith("/") ? 1 : 0;
  for (const [i, segment] of input.entries()) {
    const dots = /^(?:\.|%2e)(\.|%2e)?$/i.exec(segment);
    if (!dots) {
      output.push(segment);
      continue;
    }
    if (dots[1] && output.length > root) output.pop();
    if (i === input.length - 1) output.push("");
  }
  const resolved = output.join("/");
  return queryIndex === -1 ? resolved : resolved + path.slice(queryIndex);
};
var foldRouteCase = function foldRouteCase2(path) {
  return path.replace(/[A-Z]+|[^\0-\x7F]/g, (char) => {
    if (char.charCodeAt(0) < 128) return char.toLowerCase();
    const upper = char.toUpperCase();
    if (upper.length !== 1 || upper.charCodeAt(0) < 128) return char;
    const lower = upper.toLowerCase();
    return lower.length === 1 && lower.toUpperCase() === upper ? lower : upper;
  });
};
var matchAllRouteRules = function matchAllRouteRules2(match, path) {
  const matches = match(path);
  if (typeof path !== "string") return matches;
  const split = path.replace(/^[^?]*/, (pathname) => pathname.replace(/%2f/gi, "/"));
  if (split === path) return matches;
  for (const rules of match(split)) if (!matches.includes(rules)) matches.push(rules);
  return matches;
};
var normalizePath = (path, fold) => {
  if (typeof path !== "string") return path;
  const decoded = decodeRoutePath(resolveRoutePathDotSegments(path));
  return fold ? foldRouteCase(decoded) : decoded;
};
var virtual_nuxt__nuxt_production_2Froute_rules_default = (path) => defu({}, ...matchAllRouteRules((path2) => foldedMatcher("", normalizePath(path2, true)).map((r) => r.data), path).reverse());
/**
* @vue/shared v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
(/* @__PURE__ */ __commonJSMin(((exports) => {
  Object.defineProperty(exports, "__esModule", { value: true });
  var objectToString = Object.prototype.toString;
  var toTypeString = (value) => objectToString.call(value);
  var isPlainObject = (val) => toTypeString(val) === "[object Object]";
  exports.isPlainObject = isPlainObject;
})))();
var router_options_default = { scrollBehavior(to, from, savedPosition) {
  const nuxtApp = useNuxtApp();
  const router = useRouter();
  const hashScrollBehaviour = router.options?.scrollBehaviorType ?? "auto";
  if (to.path.replace(/\/$/, "") === from.path.replace(/\/$/, "")) {
    if (from.hash && !to.hash) return savedPosition ?? {
      left: 0,
      top: 0
    };
    if (to.hash) return {
      el: to.hash,
      top: _getHashElementScrollMarginTop(to.hash),
      behavior: hashScrollBehaviour
    };
    return false;
  }
  if ((typeof to.meta.scrollToTop === "function" ? to.meta.scrollToTop(to, from) : to.meta.scrollToTop) === false) return false;
  if (from === START_LOCATION_NORMALIZED) return _calculatePosition(to, from, savedPosition, hashScrollBehaviour);
  return new Promise((resolve) => {
    const doScroll = () => {
      requestAnimationFrame(() => {
        if (router.currentRoute.value.fullPath !== to.fullPath) {
          resolve(false);
          return;
        }
        resolve(_calculatePosition(to, from, savedPosition, hashScrollBehaviour));
      });
    };
    nuxtApp.hooks.hookOnce("page:loading:end", () => {
      const transitionPromise = nuxtApp["~transitionPromise"];
      if (transitionPromise) transitionPromise.then(doScroll);
      else doScroll();
    });
  });
} };
function _getHashElementScrollMarginTop(hash) {
  const elem = (void 0).getElementById(hash.slice(1));
  if (!elem) return 0;
  return (Number.parseFloat(getComputedStyle(elem).scrollMarginTop) || 0) + (Number.parseFloat(getComputedStyle((void 0).documentElement).scrollPaddingTop) || 0);
}
function _calculatePosition(to, from, savedPosition, defaultHashScrollBehaviour) {
  if (savedPosition) return savedPosition;
  if (to.hash) return {
    el: to.hash,
    top: _getHashElementScrollMarginTop(to.hash),
    behavior: isChangingPage(to, from) ? defaultHashScrollBehaviour : "instant"
  };
  return {
    left: 0,
    top: 0
  };
}
var virtual_nuxt__nuxt_production_2Frouter_options_default = {
  hashMode: false,
  scrollBehaviorType: "auto",
  sensitive: false,
  ...router_options_default
};
var manifestDiagnostics = /* @__PURE__ */ defineProdDiagnostics({
  docsBase,
  reporters: prodReporters
});
function routeRulesMatcher$1(path) {
  return virtual_nuxt__nuxt_production_2Froute_rules_default(path);
}
function getRouteRules(arg) {
  const path = typeof arg === "string" ? arg : arg.path;
  try {
    return routeRulesMatcher$1(path);
  } catch (e) {
    manifestDiagnostics.NUXT_E5003({
      path,
      cause: e
    });
    return {};
  }
}
var hexDigits = "0123456789abcdef";
Array.from({ length: 256 }, (_, i) => hexDigits.charAt(i >> 4) + hexDigits.charAt(i & 15));
var stateDiagnostics = /* @__PURE__ */ defineProdDiagnostics({
  docsBase,
  reporters: prodReporters
});
var useStateKeyPrefix = "$s";
function useState(...args) {
  const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
  if (typeof args[0] !== "string") args.unshift(autoKey);
  const [_key, init] = args;
  if (!_key || typeof _key !== "string") throw stateDiagnostics.NUXT_E7009({ key: _key });
  if (init !== void 0 && typeof init !== "function") throw stateDiagnostics.NUXT_E7007({ type: typeof init });
  const key = useStateKeyPrefix + _key;
  const nuxtApp = useNuxtApp();
  const state = toRef(nuxtApp.payload.state, key);
  if (init) nuxtApp._state[key] ??= { _default: init };
  if (state.value === void 0 && init) {
    const initialValue = init();
    if (isRef(initialValue)) {
      nuxtApp.payload.state[key] = initialValue;
      return state;
    }
    state.value = initialValue;
  }
  return state;
}
var COOKIE_MAX_AGE_LIMIT = 3456e4;
function endIndex(str, min, len) {
  const index = str.indexOf(";", min);
  return index === -1 ? len : index;
}
function eqIndex(str, min, max) {
  const index = str.indexOf("=", min);
  return index < max ? index : -1;
}
function valueSlice(str, min, max) {
  if (min === max) return "";
  let start = min;
  let end = max;
  do {
    const code = str.charCodeAt(start);
    if (code !== 32 && code !== 9) break;
  } while (++start < end);
  while (end > start) {
    const code = str.charCodeAt(end - 1);
    if (code !== 32 && code !== 9) break;
    end--;
  }
  return str.slice(start, end);
}
var NullObject = /* @__PURE__ */ (() => {
  const C = function() {
  };
  C.prototype = /* @__PURE__ */ Object.create(null);
  return C;
})();
function parse$1(str, options) {
  const obj = new NullObject();
  const len = str.length;
  if (len < 2) return obj;
  const dec = options?.decode || decode;
  const allowMultiple = options?.allowMultiple || false;
  let index = 0;
  do {
    const eqIdx = eqIndex(str, index, len);
    if (eqIdx === -1) break;
    const endIdx = endIndex(str, index, len);
    if (eqIdx > endIdx) {
      index = str.lastIndexOf(";", eqIdx - 1) + 1;
      continue;
    }
    const key = valueSlice(str, index, eqIdx);
    if (options?.filter && !options.filter(key)) {
      index = endIdx + 1;
      continue;
    }
    const val = dec(valueSlice(str, eqIdx + 1, endIdx));
    if (allowMultiple) {
      const existing = obj[key];
      if (existing === void 0) obj[key] = val;
      else if (Array.isArray(existing)) existing.push(val);
      else obj[key] = [existing, val];
    } else if (obj[key] === void 0) obj[key] = val;
    index = endIdx + 1;
  } while (index < len);
  return obj;
}
function decode(str) {
  if (!str.includes("%")) return str;
  try {
    return decodeURIComponent(str);
  } catch {
    return str;
  }
}
var maxAgeRegExp = /^-?\d+$/;
var _nullProto = /* @__PURE__ */ Object.getPrototypeOf({});
function parseSetCookie(str, options) {
  const len = str.length;
  let _endIdx = len;
  let eqIdx = -1;
  for (let i = 0; i < len; i++) {
    const c = str.charCodeAt(i);
    if (c === 59) {
      _endIdx = i;
      break;
    }
    if (c === 61 && eqIdx === -1) eqIdx = i;
  }
  if (eqIdx >= _endIdx) eqIdx = -1;
  const name = eqIdx === -1 ? "" : _trim(str, 0, eqIdx);
  if (name && name in _nullProto) return void 0;
  let value = eqIdx === -1 ? _trim(str, 0, _endIdx) : _trim(str, eqIdx + 1, _endIdx);
  if (!name && !value) return void 0;
  if (name.length + value.length > 4096) return void 0;
  if (options?.decode !== false) value = _decode(value, options?.decode);
  const setCookie2 = {
    name,
    value
  };
  let index = _endIdx + 1;
  while (index < len) {
    let endIdx = len;
    let attrEqIdx = -1;
    for (let i = index; i < len; i++) {
      const c = str.charCodeAt(i);
      if (c === 59) {
        endIdx = i;
        break;
      }
      if (c === 61 && attrEqIdx === -1) attrEqIdx = i;
    }
    if (attrEqIdx >= endIdx) attrEqIdx = -1;
    const attr = attrEqIdx === -1 ? _trim(str, index, endIdx) : _trim(str, index, attrEqIdx);
    const val = attrEqIdx === -1 ? void 0 : _trim(str, attrEqIdx + 1, endIdx);
    if (val === void 0 || val.length <= 1024) switch (attr.toLowerCase()) {
      case "httponly":
        setCookie2.httpOnly = true;
        break;
      case "secure":
        setCookie2.secure = true;
        break;
      case "partitioned":
        setCookie2.partitioned = true;
        break;
      case "domain":
        if (val) setCookie2.domain = (val.charCodeAt(0) === 46 ? val.slice(1) : val).toLowerCase();
        break;
      case "path":
        setCookie2.path = val;
        break;
      case "max-age":
        if (val && maxAgeRegExp.test(val)) setCookie2.maxAge = Math.min(Number(val), COOKIE_MAX_AGE_LIMIT);
        break;
      case "expires": {
        if (!val) break;
        const date = new Date(val);
        if (Number.isFinite(date.valueOf())) {
          const maxDate = new Date(Date.now() + COOKIE_MAX_AGE_LIMIT * 1e3);
          setCookie2.expires = date > maxDate ? maxDate : date;
        }
        break;
      }
      case "priority": {
        if (!val) break;
        const priority = val.toLowerCase();
        if (priority === "low" || priority === "medium" || priority === "high") setCookie2.priority = priority;
        break;
      }
      case "samesite": {
        if (!val) break;
        const sameSite = val.toLowerCase();
        if (sameSite === "lax" || sameSite === "strict" || sameSite === "none") setCookie2.sameSite = sameSite;
        else setCookie2.sameSite = "lax";
        break;
      }
      default: {
        const attrLower = attr.toLowerCase();
        if (attrLower && !(attrLower in _nullProto)) setCookie2[attrLower] = val;
      }
    }
    index = endIdx + 1;
  }
  return setCookie2;
}
function _trim(str, start, end) {
  if (start === end) return "";
  let s = start;
  let e = end;
  while (s < e && (str.charCodeAt(s) === 32 || str.charCodeAt(s) === 9)) s++;
  while (e > s && (str.charCodeAt(e - 1) === 32 || str.charCodeAt(e - 1) === 9)) e--;
  return str.slice(s, e);
}
function _decode(value, decode2) {
  if (!decode2 && !value.includes("%")) return value;
  try {
    return (decode2 || decodeURIComponent)(value);
  } catch {
    return value;
  }
}
function parseCookieValue(value) {
  if (value === "undefined") return;
  try {
    const parsed = JSON.parse(value);
    if (typeof parsed === "number" && String(parsed) !== value) return value;
    return parsed;
  } catch {
    return value;
  }
}
function resolveExpires(expires) {
  return typeof expires === "function" ? expires() : expires;
}
var CookieDefaults = {
  path: "/",
  watch: true,
  decode: (val) => val ? parseCookieValue(decodeURIComponent(val)) : val,
  encode: (val) => {
    if (typeof val !== "string" || val === "undefined") return encodeURIComponent(JSON.stringify(val));
    try {
      if (typeof JSON.parse(val) !== "string") return encodeURIComponent(JSON.stringify(val));
    } catch {
    }
    return encodeURIComponent(val);
  },
  refresh: false
};
function useCookie(name, _opts) {
  const opts = {
    ...CookieDefaults,
    ..._opts
  };
  opts.filter ??= (key) => key === name;
  const nuxtApp = useNuxtApp();
  const jar = readServerCookieJar(nuxtApp);
  const rawValue = opts.filter(name) ? jar[name] : void 0;
  const cookies = { [name]: rawValue === void 0 ? void 0 : opts.decode(rawValue) };
  let delay;
  if (opts.maxAge !== void 0) delay = opts.maxAge * 1e3;
  else if (opts.expires) {
    const expires = resolveExpires(opts.expires);
    if (expires) delay = expires.getTime() - Date.now();
  }
  const hasExpired = delay !== void 0 && delay <= 0;
  cookies[name] === void 0 || cookies[name];
  const cookie = cookieServerRef(name, klona(hasExpired ? void 0 : cookies[name] ?? opts.default?.()), opts, nuxtApp);
  if (!opts.readonly && rawValue === void 0) {
    const initialValue = cookie.value;
    if (initialValue !== void 0 && initialValue !== null) updateServerCookieJar(nuxtApp, name, opts.encode(initialValue));
  }
  {
    const writeFinalCookieValue = () => {
      const valueIsSame = isEqual(cookie.value, cookies[name]);
      if (opts.readonly || valueIsSame && !opts.refresh) return;
      nuxtApp._cookiesChanged ||= {};
      if (valueIsSame && opts.refresh && !nuxtApp._cookiesChanged[name]) return;
      nuxtApp._cookies ||= {};
      if (name in nuxtApp._cookies) {
        if (isEqual(cookie.value, nuxtApp._cookies[name])) return;
      }
      nuxtApp._cookies[name] = cookie.value;
      const encoded = cookie.value === null || cookie.value === void 0 ? void 0 : opts.encode(cookie.value);
      writeServerCookie(useRequestEvent(nuxtApp), name, encoded, opts);
    };
    const unhook = nuxtApp.hooks.hookOnce("app:rendered", writeFinalCookieValue);
    nuxtApp.hooks.hookOnce("app:error", () => {
      unhook();
      return writeFinalCookieValue();
    });
  }
  return cookie;
}
function readServerCookieJar(nuxtApp) {
  const event = useRequestEvent(nuxtApp);
  const jar = nuxtApp._cookieJar ??= parse$1(getRequestHeader(event, "cookie") || "", { decode: identity });
  const setCookies = readResponseSetCookies(event);
  for (let i = nuxtApp._appliedSetCookies || 0; i < setCookies.length; i++) {
    const cookie = parseSetCookie(setCookies[i], { decode: false });
    if (!cookie) continue;
    if (cookie.maxAge !== void 0 && cookie.maxAge <= 0 || cookie.expires && cookie.expires.getTime() <= Date.now()) delete jar[cookie.name];
    else jar[cookie.name] = cookie.value;
  }
  nuxtApp._appliedSetCookies = setCookies.length;
  return jar;
}
function updateServerCookieJar(nuxtApp, name, value) {
  const jar = readServerCookieJar(nuxtApp);
  if (value === void 0) delete jar[name];
  else jar[name] = value;
}
function readResponseSetCookies(event) {
  return splitCookiesString(getResponseHeader(event, "set-cookie") ?? []);
}
var identity = (val) => val;
function toSerializeOptions(opts) {
  const { encode: _encode, decode: _decode2, expires, ...rest } = opts;
  return {
    ...rest,
    expires: resolveExpires(expires),
    encode: identity
  };
}
function writeServerCookie(event, name, value, opts = {}) {
  if (event) {
    const serializeOpts = toSerializeOptions(opts);
    if (value !== void 0) return setCookie(event, name, value, serializeOpts);
    if (getCookie(event, name) !== void 0 || responseSetsCookie(event, name)) return deleteCookie(event, name, serializeOpts);
  }
}
function responseSetsCookie(event, name) {
  for (const raw of readResponseSetCookies(event)) if (parseSetCookie(raw, { decode: false })?.name === name) return true;
  return false;
}
function cookieServerRef(name, value, opts, nuxtApp) {
  const internalRef = ref(value);
  return customRef((track, trigger) => {
    return {
      get() {
        track();
        return internalRef.value;
      },
      set(newValue) {
        nuxtApp._cookiesChanged ||= {};
        nuxtApp._cookiesChanged[name] = true;
        if (!opts.readonly) updateServerCookieJar(nuxtApp, name, newValue === null || newValue === void 0 ? void 0 : opts.encode(newValue));
        internalRef.value = newValue;
        trigger();
      }
    };
  });
}
function definePayloadReducer(name, reduce) {
  useNuxtApp().ssrContext["~payloadReducers"][name] = reduce;
}
function useRequestURL(opts) {
  return getRequestURL(useRequestEvent(), opts);
}
function routeRulesMatcher(path) {
  return virtual_nuxt__nuxt_production_2Froute_rules_default(path);
}
function resolveLayoutName(route, name) {
  return unref(name) ?? route?.meta.layout ?? routeRulesMatcher(route?.path ?? "/").appLayout ?? "default";
}
var firstNonUndefined = (...args) => args.find((arg) => arg !== void 0);
// @__NO_SIDE_EFFECTS__
function defineNuxtLink(options) {
  const componentName = options.componentName || "NuxtLink";
  function isHashLinkWithoutHashMode(link) {
    return typeof link === "string" && link.startsWith("#");
  }
  function resolveTrailingSlashBehavior(to, resolve, trailingSlash) {
    const effectiveTrailingSlash = trailingSlash ?? options.trailingSlash;
    if (!to || effectiveTrailingSlash !== "append" && effectiveTrailingSlash !== "remove") return to;
    if (typeof to === "string") return applyTrailingSlashBehavior(to, effectiveTrailingSlash);
    const path = "path" in to && to.path !== void 0 ? to.path : resolve(to).path;
    return {
      ...to,
      name: void 0,
      path: applyTrailingSlashBehavior(path, effectiveTrailingSlash)
    };
  }
  function useLinkTarget(props) {
    const router = useRouter();
    const config = /* @__PURE__ */ useRuntimeConfig();
    const rootedHref = router.options?.history?.createHref ?? ((path) => joinURL(config.app.baseURL, path));
    const hasTarget = computed(() => !!unref(props.target) && unref(props.target) !== "_self");
    const isAbsoluteUrl = computed(() => {
      const path = unref(props.to) || unref(props.href) || "";
      return typeof path === "string" && isAbsoluteHref(path);
    });
    const isExternal = computed(() => {
      if (unref(props.external)) return true;
      const path = unref(props.to) || unref(props.href) || "";
      if (typeof path === "object") return false;
      return path === "" || isAbsoluteUrl.value;
    });
    const to = computed(() => {
      const path = unref(props.to) || unref(props.href) || "";
      if (isExternal.value) return path;
      return resolveTrailingSlashBehavior(path, router.resolve, unref(props.trailingSlash));
    });
    const href = computed(() => {
      const effectiveTrailingSlash = unref(props.trailingSlash) ?? options.trailingSlash;
      if (!to.value || isAbsoluteUrl.value || isHashLinkWithoutHashMode(to.value)) {
        const raw = to.value;
        return typeof raw === "string" ? sanitizeAnchorHref(raw) : raw;
      }
      if (isExternal.value) {
        const path = typeof to.value === "object" && "path" in to.value ? resolveRouteObject(to.value) : to.value;
        const href2 = typeof path === "object" ? router.resolve(path).href : path;
        const safe = typeof href2 === "string" ? sanitizeAnchorHref(href2) : href2;
        return safe === null ? null : applyTrailingSlashBehavior(safe, effectiveTrailingSlash);
      }
      if (typeof to.value === "object") return router.resolve(to.value)?.href ?? null;
      return applyTrailingSlashBehavior(isRootedPath(to.value) ? rootedHref(to.value) : router.resolve(to.value).href, effectiveTrailingSlash);
    });
    return {
      to,
      hasTarget,
      isAbsoluteUrl,
      isExternal,
      href,
      async navigate(_e) {
        if (href.value === null) return;
        await navigateTo(href.value, {
          replace: unref(props.replace),
          external: isExternal.value || hasTarget.value
        });
      }
    };
  }
  function useNuxtLink(props) {
    const router = useRouter();
    const target = useLinkTarget(props);
    const builtinRouterLink = resolveComponent("RouterLink");
    const useBuiltinLink = builtinRouterLink && typeof builtinRouterLink !== "string" ? builtinRouterLink.useLink : void 0;
    const link = target.isExternal.value ? void 0 : useBuiltinLink?.({
      ...props,
      to: target.to,
      viewTransition: unref(props.viewTransition)
    });
    return {
      ...target,
      isActive: link?.isActive ?? computed(() => target.to.value === router.currentRoute.value.path),
      isExactActive: link?.isExactActive ?? computed(() => target.to.value === router.currentRoute.value.path),
      route: link?.route ?? computed(() => router.resolve(target.to.value))
    };
  }
  function resolveStaticLink(props, router, rawTo) {
    const route = router.resolve(resolveTrailingSlashBehavior(rawTo, router.resolve, props.trailingSlash));
    const currentRoute = router.currentRoute.value;
    const index = activeRecordIndex(route, currentRoute);
    return {
      route,
      href: sanitizeAnchorHref(route.href),
      isActive: index > -1 && includesParams$1(currentRoute.params, route.params),
      isExactActive: index > -1 && index === currentRoute.matched.length - 1 && isSameRouteLocationParams(currentRoute.params, route.params),
      navigate: async () => {
        await navigateTo(route.href, { replace: props.replace });
      }
    };
  }
  function renderStaticInternalLink(props, slots, router, rawTo) {
    const link = resolveStaticLink(props, router, rawTo);
    let dataInternal;
    const routerOptions = router.options;
    return h("a", {
      "aria-current": link.isExactActive ? props.ariaCurrentValue ?? "page" : null,
      "href": link.href,
      "class": {
        [getLinkClass$1(props.activeClass || options.activeClass, routerOptions.linkActiveClass, "router-link-active")]: link.isActive,
        [getLinkClass$1(props.exactActiveClass || options.exactActiveClass, routerOptions.linkExactActiveClass, "router-link-exact-active")]: link.isExactActive
      },
      "rel": props.rel || void 0,
      "data-internal": dataInternal
    }, slots.default?.(link));
  }
  function renderStaticCustomLink(props, slots, router, rawTo) {
    const link = resolveStaticLink(props, router, rawTo);
    const vnodes = slots.default?.({
      ...link,
      rel: firstNonUndefined(props.noRel ? "" : props.rel, options.externalRelAttribute, "") || null,
      target: props.target || null,
      isExternal: false,
      prefetch: async () => {
      },
      prefetched: false,
      shouldPrefetch: () => false
    });
    return vnodes?.length === 1 ? vnodes[0] : vnodes;
  }
  return defineComponent({
    name: componentName,
    props: {
      to: {
        type: [String, Object],
        required: false
      },
      href: {
        type: [String, Object],
        required: false
      },
      target: {
        type: String,
        required: false
      },
      rel: {
        type: String,
        required: false
      },
      noRel: {
        type: Boolean,
        default: void 0,
        required: false
      },
      prefetch: {
        type: Boolean,
        default: void 0,
        required: false
      },
      prefetchOn: {
        type: [String, Object],
        required: false
      },
      noPrefetch: {
        type: Boolean,
        default: void 0,
        required: false
      },
      activeClass: {
        type: String,
        required: false
      },
      exactActiveClass: {
        type: String,
        required: false
      },
      prefetchedClass: {
        type: String,
        required: false
      },
      replace: {
        type: Boolean,
        default: void 0,
        required: false
      },
      ariaCurrentValue: {
        type: String,
        required: false
      },
      external: {
        type: Boolean,
        default: void 0,
        required: false
      },
      custom: {
        type: Boolean,
        default: void 0,
        required: false
      },
      trailingSlash: {
        type: String,
        required: false
      }
    },
    useLink: useNuxtLink,
    setup(props, { slots }) {
      const router = useRouter();
      {
        const rawTo = props.to || props.href || "";
        if (!(props.external || typeof rawTo === "string" && (rawTo === "" || isAbsoluteHref(rawTo))) && !isHashLinkWithoutHashMode(rawTo) && (!props.target || props.target === "_self")) {
          if (props.custom) return () => renderStaticCustomLink(props, slots, router, rawTo);
          return () => renderStaticInternalLink(props, slots, router, rawTo);
        }
      }
      const routerLinkComponent = resolveComponent("RouterLink");
      const { to, href, navigate, isExternal, hasTarget, isAbsoluteUrl } = useLinkTarget(props);
      const prefetched = shallowRef(false);
      const el = void 0;
      const elRef = void 0;
      function shouldPrefetch(mode) {
        return false;
      }
      async function prefetch(nuxtApp = useNuxtApp()) {
      }
      return () => {
        const target = props.target || null;
        const rel = firstNonUndefined(props.noRel ? "" : props.rel, options.externalRelAttribute, isAbsoluteUrl.value || hasTarget.value ? "noopener noreferrer" : "") || null;
        const getCustomSlotProps = (routerLinkSlotProps) => ({
          navigate,
          get route() {
            if (!href.value) return;
            const url = new URL(href.value, "http://localhost");
            return {
              path: url.pathname,
              fullPath: url.pathname,
              get query() {
                return parseQuery(url.search);
              },
              hash: url.hash,
              params: {},
              name: void 0,
              matched: [],
              redirectedFrom: void 0,
              meta: {},
              href: href.value
            };
          },
          rel,
          target,
          isExternal: isExternal.value || hasTarget.value,
          isActive: false,
          isExactActive: false,
          ...routerLinkSlotProps,
          href: typeof routerLinkSlotProps?.href === "string" ? sanitizeAnchorHref(routerLinkSlotProps.href) : href.value,
          prefetch,
          prefetched: prefetched.value,
          shouldPrefetch
        });
        if (!isExternal.value && !hasTarget.value && !isHashLinkWithoutHashMode(to.value)) {
          const routerLinkProps = {
            ref: elRef,
            to: to.value,
            activeClass: props.activeClass || options.activeClass,
            exactActiveClass: props.exactActiveClass || options.exactActiveClass,
            replace: props.replace,
            ariaCurrentValue: props.ariaCurrentValue,
            custom: props.custom
          };
          if (!props.custom) routerLinkProps.rel = props.rel || void 0;
          return h(routerLinkComponent, routerLinkProps, props.custom && slots.default ? { default: (slotProps) => slots.default(getCustomSlotProps(slotProps)) } : slots.default);
        }
        if (props.custom) {
          if (!slots.default) return null;
          return slots.default(getCustomSlotProps());
        }
        return h("a", {
          ref: el,
          href: href.value || null,
          rel,
          target,
          onClick: async (event) => {
            if (isExternal.value || hasTarget.value) return;
            event.preventDefault();
            try {
              const encodedHref = encodeRoutePath(href.value ?? "");
              return await (props.replace ? router.replace(encodedHref) : router.push(encodedHref));
            } finally {
            }
          }
        }, slots.default?.());
      };
    }
  });
}
var NuxtLink = /* @__PURE__ */ defineNuxtLink(nuxtLinkDefaults);
function isSameRouteRecord(a, b) {
  return (a.aliasOf || a) === (b.aliasOf || b);
}
function getOriginalPath$1(record) {
  return record ? record.aliasOf ? record.aliasOf.path : record.path : "";
}
function isEquivalentArray(a, b) {
  return Array.isArray(b) ? a.length === b.length && a.every((value, i) => value === b[i]) : a.length === 1 && a[0] === b;
}
function isSameParamValue(a, b) {
  return Array.isArray(a) ? isEquivalentArray(a, b) : Array.isArray(b) ? isEquivalentArray(b, a) : (a && a.valueOf()) === (b && b.valueOf());
}
function isSameRouteLocationParams(a, b) {
  if (Object.keys(a).length !== Object.keys(b).length) return false;
  for (const key in a) if (!isSameParamValue(a[key], b[key])) return false;
  return true;
}
function includesParams$1(outer, inner) {
  for (const key in inner) {
    const innerValue = inner[key];
    const outerValue = outer[key];
    if (typeof innerValue === "string") {
      if (innerValue !== outerValue) return false;
    } else if (!Array.isArray(outerValue) || outerValue.length !== innerValue.length || innerValue.some((value, i) => value.valueOf() !== outerValue[i].valueOf())) return false;
  }
  return true;
}
function activeRecordIndex(route, currentRoute) {
  const { matched } = route;
  const { length } = matched;
  const routeMatched = matched[length - 1];
  const currentMatched = currentRoute.matched;
  if (!routeMatched || !currentMatched.length) return -1;
  const index = currentMatched.findIndex(isSameRouteRecord.bind(null, routeMatched));
  if (index > -1) return index;
  const parentRecordPath = getOriginalPath$1(matched[length - 2]);
  return length > 1 && getOriginalPath$1(routeMatched) === parentRecordPath && currentMatched[currentMatched.length - 1].path !== parentRecordPath ? currentMatched.findIndex(isSameRouteRecord.bind(null, matched[length - 2])) : index;
}
function getLinkClass$1(propClass, globalClass, defaultClass) {
  return propClass ?? globalClass ?? defaultClass;
}
function applyTrailingSlashBehavior(to, trailingSlash) {
  if (trailingSlash !== "append" && trailingSlash !== "remove") return to;
  const normalizeFn = trailingSlash === "append" ? withTrailingSlash : withoutTrailingSlash;
  if (hasProtocol(to) && !to.startsWith("http")) return to;
  return normalizeFn(to, true);
}
var SUPPORTED_LOCALES = ["zh-CN", "en"];
var LOCALE_COOKIE_KEY = "blog-locale";
var OG_LOCALES = {
  "zh-CN": "zh_CN",
  en: "en_US"
};
function isSupportedLocale$1(value) {
  return typeof value === "string" && SUPPORTED_LOCALES.includes(value);
}
function nuxtI18n() {
  return tryUseNuxtApp()?.$i18n;
}
function currentLocale() {
  const locale = nuxtI18n()?.locale;
  return (typeof locale === "string" ? locale : locale?.value) || "zh-CN";
}
function currentTranslate() {
  const i18n = nuxtI18n();
  return i18n ? (key, params) => params ? i18n.t(key, params) : i18n.t(key) : (key) => key;
}
function toDate(value) {
  if (value === null || value === void 0 || value === "") return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isFinite(date.getTime()) ? date : null;
}
function formatDateTime(value, options) {
  const date = toDate(value);
  return date ? date.toLocaleString(currentLocale(), options) : "";
}
function formatDate(value, options) {
  const date = toDate(value);
  return date ? date.toLocaleDateString(currentLocale(), options) : "";
}
function formatNumber(value, options) {
  if (typeof value !== "bigint" && !(typeof value === "number" && Number.isFinite(value))) return "";
  return new Intl.NumberFormat(currentLocale(), options).format(value);
}

var fastHash = /* @__PURE__ */ (() => globalThis.process?.getBuiltinModule?.("crypto")?.hash)();
var algorithm = "sha256";
var encoding = "base64url";
function digest(data) {
  if (fastHash) return fastHash(algorithm, data, encoding);
  const h2 = createHash(algorithm).update(data);
  return globalThis.process?.versions?.webcontainer ? h2.digest().toString(encoding) : h2.digest(encoding);
}
function hash(input) {
  return digest(serialize(input));
}
var matchIconName = /^[a-z0-9]+(-[a-z0-9]+)*$/;
var stringToIcon = (value, validate, allowSimpleName, provider = "") => {
  const colonSeparated = value.split(":");
  if (value.slice(0, 1) === "@") {
    if (colonSeparated.length < 2 || colonSeparated.length > 3) return null;
    provider = colonSeparated.shift().slice(1);
  }
  if (colonSeparated.length > 3 || !colonSeparated.length) return null;
  if (colonSeparated.length > 1) {
    const name2 = colonSeparated.pop();
    const prefix = colonSeparated.pop();
    const result = {
      provider: colonSeparated.length > 0 ? colonSeparated[0] : provider,
      prefix,
      name: name2
    };
    return validate && !validateIconName(result) ? null : result;
  }
  const name = colonSeparated[0];
  const dashSeparated = name.split("-");
  if (dashSeparated.length > 1) {
    const result = {
      provider,
      prefix: dashSeparated.shift(),
      name: dashSeparated.join("-")
    };
    return validate && !validateIconName(result) ? null : result;
  }
  if (allowSimpleName && provider === "") {
    const result = {
      provider,
      prefix: "",
      name
    };
    return validate && !validateIconName(result, allowSimpleName) ? null : result;
  }
  return null;
};
var validateIconName = (icon, allowSimpleName) => {
  if (!icon) return false;
  return !!((allowSimpleName && icon.prefix === "" || !!icon.prefix) && !!icon.name);
};
function getIconsTree(data, names) {
  const icons = data.icons;
  const aliases = data.aliases || /* @__PURE__ */ Object.create(null);
  const resolved = /* @__PURE__ */ Object.create(null);
  function resolve(name) {
    if (icons[name]) return resolved[name] = [];
    if (!(name in resolved)) {
      resolved[name] = null;
      const parent = aliases[name] && aliases[name].parent;
      const value = parent && resolve(parent);
      if (value) resolved[name] = [parent].concat(value);
    }
    return resolved[name];
  }
  Object.keys(icons).concat(Object.keys(aliases)).forEach(resolve);
  return resolved;
}
var defaultIconDimensions$1 = Object.freeze({
  left: 0,
  top: 0,
  width: 16,
  height: 16
});
var defaultIconTransformations$1 = Object.freeze({
  rotate: 0,
  vFlip: false,
  hFlip: false
});
var defaultIconProps$1 = Object.freeze({
  ...defaultIconDimensions$1,
  ...defaultIconTransformations$1
});
var defaultExtendedIconProps$1 = Object.freeze({
  ...defaultIconProps$1,
  body: "",
  hidden: false
});
function mergeIconTransformations(obj1, obj2) {
  const result = {};
  if (!obj1.hFlip !== !obj2.hFlip) result.hFlip = true;
  if (!obj1.vFlip !== !obj2.vFlip) result.vFlip = true;
  const rotate = ((obj1.rotate || 0) + (obj2.rotate || 0)) % 4;
  if (rotate) result.rotate = rotate;
  return result;
}
function mergeIconData(parent, child) {
  const result = mergeIconTransformations(parent, child);
  for (const key in defaultExtendedIconProps$1) if (key in defaultIconTransformations$1) {
    if (key in parent && !(key in result)) result[key] = defaultIconTransformations$1[key];
  } else if (key in child) result[key] = child[key];
  else if (key in parent) result[key] = parent[key];
  return result;
}
function internalGetIconData(data, name, tree) {
  const icons = data.icons;
  const aliases = data.aliases || /* @__PURE__ */ Object.create(null);
  let currentProps = {};
  function parse(name2) {
    currentProps = mergeIconData(icons[name2] || aliases[name2], currentProps);
  }
  parse(name);
  tree.forEach(parse);
  return mergeIconData(data, currentProps);
}
function parseIconSet(data, callback) {
  const names = [];
  if (typeof data !== "object" || typeof data.icons !== "object") return names;
  if (data.not_found instanceof Array) data.not_found.forEach((name) => {
    callback(name, null);
    names.push(name);
  });
  const tree = getIconsTree(data);
  for (const name in tree) {
    const item = tree[name];
    if (item) {
      callback(name, internalGetIconData(data, name, item));
      names.push(name);
    }
  }
  return names;
}
var optionalPropertyDefaults = {
  provider: "",
  aliases: {},
  not_found: {},
  ...defaultIconDimensions$1
};
function checkOptionalProps(item, defaults) {
  for (const prop in defaults) if (prop in item && typeof item[prop] !== typeof defaults[prop]) return false;
  return true;
}
function quicklyValidateIconSet(obj) {
  if (typeof obj !== "object" || obj === null) return null;
  const data = obj;
  if (typeof data.prefix !== "string" || !obj.icons || typeof obj.icons !== "object") return null;
  if (!checkOptionalProps(obj, optionalPropertyDefaults)) return null;
  const icons = data.icons;
  for (const name in icons) {
    const icon = icons[name];
    if (!name || typeof icon.body !== "string" || !checkOptionalProps(icon, defaultExtendedIconProps$1)) return null;
  }
  const aliases = data.aliases || /* @__PURE__ */ Object.create(null);
  for (const name in aliases) {
    const icon = aliases[name];
    const parent = icon.parent;
    if (!name || typeof parent !== "string" || !icons[parent] && !aliases[parent] || !checkOptionalProps(icon, defaultExtendedIconProps$1)) return null;
  }
  return data;
}
var dataStorage = /* @__PURE__ */ Object.create(null);
function newStorage(provider, prefix) {
  return {
    provider,
    prefix,
    icons: /* @__PURE__ */ Object.create(null),
    missing: /* @__PURE__ */ new Set()
  };
}
function getStorage(provider, prefix) {
  const providerStorage = dataStorage[provider] || (dataStorage[provider] = /* @__PURE__ */ Object.create(null));
  return providerStorage[prefix] || (providerStorage[prefix] = newStorage(provider, prefix));
}
function addIconSet(storage2, data) {
  if (!quicklyValidateIconSet(data)) return [];
  return parseIconSet(data, (name, icon) => {
    if (icon) storage2.icons[name] = icon;
    else storage2.missing.add(name);
  });
}
function addIconToStorage(storage2, name, icon) {
  try {
    if (typeof icon.body === "string") {
      storage2.icons[name] = { ...icon };
      return true;
    }
  } catch (err) {
  }
  return false;
}
var simpleNames = false;
function allowSimpleNames(allow) {
  if (typeof allow === "boolean") simpleNames = allow;
  return simpleNames;
}
function getIconData(name) {
  const icon = typeof name === "string" ? stringToIcon(name, true, simpleNames) : name;
  if (icon) {
    const storage2 = getStorage(icon.provider, icon.prefix);
    const iconName = icon.name;
    return storage2.icons[iconName] || (storage2.missing.has(iconName) ? null : void 0);
  }
}
function addIcon(name, data) {
  const icon = stringToIcon(name, true, simpleNames);
  if (!icon) return false;
  const storage2 = getStorage(icon.provider, icon.prefix);
  if (data) return addIconToStorage(storage2, icon.name, data);
  else {
    storage2.missing.add(icon.name);
    return true;
  }
}
function getIcon(name) {
  const result = getIconData(name);
  return result ? {
    ...defaultIconProps$1,
    ...result
  } : result;
}
var defaultIconSizeCustomisations$1 = Object.freeze({
  width: null,
  height: null
});
var defaultIconCustomisations$1 = Object.freeze({
  ...defaultIconSizeCustomisations$1,
  ...defaultIconTransformations$1
});
var unitsSplit$1 = /(-?[0-9.]*[0-9]+[0-9.]*)/g;
var unitsTest$1 = /^-?[0-9.]*[0-9]+[0-9.]*$/g;
function calculateSize$1(size, ratio, precision) {
  if (ratio === 1) return size;
  precision = precision || 100;
  if (typeof size === "number") return Math.ceil(size * ratio * precision) / precision;
  if (typeof size !== "string") return size;
  const oldParts = size.split(unitsSplit$1);
  if (oldParts === null || !oldParts.length) return size;
  const newParts = [];
  let code = oldParts.shift();
  let isNumber = unitsTest$1.test(code);
  while (true) {
    if (isNumber) {
      const num = parseFloat(code);
      if (isNaN(num)) newParts.push(code);
      else newParts.push(Math.ceil(num * ratio * precision) / precision);
    } else newParts.push(code);
    code = oldParts.shift();
    if (code === void 0) return newParts.join("");
    isNumber = !isNumber;
  }
}
function splitSVGDefs$1(content, tag = "defs") {
  let defs = "";
  const index = content.indexOf("<" + tag);
  while (index >= 0) {
    const start = content.indexOf(">", index);
    const end = content.indexOf("</" + tag);
    if (start === -1 || end === -1) break;
    const endEnd = content.indexOf(">", end);
    if (endEnd === -1) break;
    defs += content.slice(start + 1, end).trim();
    content = content.slice(0, index).trim() + content.slice(endEnd + 1);
  }
  return {
    defs,
    content
  };
}
function mergeDefsAndContent$1(defs, content) {
  return defs ? "<defs>" + defs + "</defs>" + content : content;
}
function wrapSVGContent$1(body, start, end) {
  const split = splitSVGDefs$1(body);
  return mergeDefsAndContent$1(split.defs, start + split.content + end);
}
var isUnsetKeyword$1 = (value) => value === "unset" || value === "undefined" || value === "none";
function iconToSVG$1(icon, customisations) {
  const fullIcon = {
    ...defaultIconProps$1,
    ...icon
  };
  const fullCustomisations = {
    ...defaultIconCustomisations$1,
    ...customisations
  };
  const box = {
    left: fullIcon.left,
    top: fullIcon.top,
    width: fullIcon.width,
    height: fullIcon.height
  };
  let body = fullIcon.body;
  [fullIcon, fullCustomisations].forEach((props) => {
    const transformations = [];
    const hFlip = props.hFlip;
    const vFlip = props.vFlip;
    let rotation = props.rotate;
    if (hFlip) if (vFlip) rotation += 2;
    else {
      transformations.push("translate(" + (box.width + box.left).toString() + " " + (0 - box.top).toString() + ")");
      transformations.push("scale(-1 1)");
      box.top = box.left = 0;
    }
    else if (vFlip) {
      transformations.push("translate(" + (0 - box.left).toString() + " " + (box.height + box.top).toString() + ")");
      transformations.push("scale(1 -1)");
      box.top = box.left = 0;
    }
    let tempValue;
    if (rotation < 0) rotation -= Math.floor(rotation / 4) * 4;
    rotation = rotation % 4;
    switch (rotation) {
      case 1:
        tempValue = box.height / 2 + box.top;
        transformations.unshift("rotate(90 " + tempValue.toString() + " " + tempValue.toString() + ")");
        break;
      case 2:
        transformations.unshift("rotate(180 " + (box.width / 2 + box.left).toString() + " " + (box.height / 2 + box.top).toString() + ")");
        break;
      case 3:
        tempValue = box.width / 2 + box.left;
        transformations.unshift("rotate(-90 " + tempValue.toString() + " " + tempValue.toString() + ")");
    }
    if (rotation % 2 === 1) {
      if (box.left !== box.top) {
        tempValue = box.left;
        box.left = box.top;
        box.top = tempValue;
      }
      if (box.width !== box.height) {
        tempValue = box.width;
        box.width = box.height;
        box.height = tempValue;
      }
    }
    if (transformations.length) body = wrapSVGContent$1(body, '<g transform="' + transformations.join(" ") + '">', "</g>");
  });
  const customisationsWidth = fullCustomisations.width;
  const customisationsHeight = fullCustomisations.height;
  const boxWidth = box.width;
  const boxHeight = box.height;
  let width;
  let height;
  if (customisationsWidth === null) {
    height = customisationsHeight === null ? "1em" : customisationsHeight === "auto" ? boxHeight : customisationsHeight;
    width = calculateSize$1(height, boxWidth / boxHeight);
  } else {
    width = customisationsWidth === "auto" ? boxWidth : customisationsWidth;
    height = customisationsHeight === null ? calculateSize$1(width, boxHeight / boxWidth) : customisationsHeight === "auto" ? boxHeight : customisationsHeight;
  }
  const attributes = {};
  const setAttr = (prop, value) => {
    if (!isUnsetKeyword$1(value)) attributes[prop] = value.toString();
  };
  setAttr("width", width);
  setAttr("height", height);
  const viewBox = [
    box.left,
    box.top,
    boxWidth,
    boxHeight
  ];
  attributes.viewBox = viewBox.join(" ");
  return {
    attributes,
    viewBox,
    body
  };
}
var regex = /\sid="(\S+)"/g;
var counters = /* @__PURE__ */ new Map();
function nextID(id) {
  id = id.replace(/[0-9]+$/, "") || "a";
  const count = counters.get(id) || 0;
  counters.set(id, count + 1);
  return count ? `${id}${count}` : id;
}
function replaceIDs(body) {
  const ids = [];
  let match;
  while (match = regex.exec(body)) ids.push(match[1]);
  if (!ids.length) return body;
  const suffix = "suffix" + (Math.random() * 16777216 | Date.now()).toString(16);
  ids.forEach((id) => {
    const newID = nextID(id);
    const escapedID = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    body = body.replace(new RegExp('([#;"])(' + escapedID + ')([")]|\\.[a-z])', "g"), "$1" + newID + suffix + "$3");
  });
  body = body.replace(new RegExp(suffix, "g"), "");
  return body;
}
var storage = /* @__PURE__ */ Object.create(null);
function setAPIModule(provider, item) {
  storage[provider] = item;
}
function getAPIModule(provider) {
  return storage[provider] || storage[""];
}
function createAPIConfig(source) {
  let resources;
  if (typeof source.resources === "string") resources = [source.resources];
  else {
    resources = source.resources;
    if (!(resources instanceof Array) || !resources.length) return null;
  }
  return {
    resources,
    path: source.path || "/",
    maxURL: source.maxURL || 500,
    rotate: source.rotate || 750,
    timeout: source.timeout || 5e3,
    random: source.random === true,
    index: source.index || 0,
    dataAfterTimeout: source.dataAfterTimeout !== false
  };
}
var configStorage = /* @__PURE__ */ Object.create(null);
var fallBackAPISources = ["https://api.simplesvg.com", "https://api.unisvg.com"];
var fallBackAPI = [];
while (fallBackAPISources.length > 0) if (fallBackAPISources.length === 1) fallBackAPI.push(fallBackAPISources.shift());
else if (Math.random() > 0.5) fallBackAPI.push(fallBackAPISources.shift());
else fallBackAPI.push(fallBackAPISources.pop());
configStorage[""] = createAPIConfig({ resources: ["https://api.iconify.design"].concat(fallBackAPI) });
function addAPIProvider(provider, customConfig) {
  const config = createAPIConfig(customConfig);
  if (config === null) return false;
  configStorage[provider] = config;
  return true;
}
function getAPIConfig(provider) {
  return configStorage[provider];
}
function listAPIProviders() {
  return Object.keys(configStorage);
}
var detectFetch = () => {
  let callback;
  try {
    callback = fetch;
    if (typeof callback === "function") return callback;
  } catch (err) {
  }
};
var fetchModule = detectFetch();
function setFetch(fetch2) {
  fetchModule = fetch2;
}
function getFetch() {
  return fetchModule;
}
function calculateMaxLength(provider, prefix) {
  const config = getAPIConfig(provider);
  if (!config) return 0;
  let result;
  if (!config.maxURL) result = 0;
  else {
    let maxHostLength = 0;
    config.resources.forEach((item) => {
      maxHostLength = Math.max(maxHostLength, item.length);
    });
    const url = prefix + ".json?icons=";
    result = config.maxURL - maxHostLength - config.path.length - url.length;
  }
  return result;
}
function shouldAbort(status) {
  return status === 404;
}
var prepare = (provider, prefix, icons) => {
  const results = [];
  const maxLength = calculateMaxLength(provider, prefix);
  const type = "icons";
  let item = {
    type,
    provider,
    prefix,
    icons: []
  };
  let length = 0;
  icons.forEach((name, index) => {
    length += name.length + 1;
    if (length >= maxLength && index > 0) {
      results.push(item);
      item = {
        type,
        provider,
        prefix,
        icons: []
      };
      length = name.length;
    }
    item.icons.push(name);
  });
  results.push(item);
  return results;
};
function getPath(provider) {
  if (typeof provider === "string") {
    const config = getAPIConfig(provider);
    if (config) return config.path;
  }
  return "/";
}
var send = (host, params, callback) => {
  if (!fetchModule) {
    callback("abort", 424);
    return;
  }
  let path = getPath(params.provider);
  switch (params.type) {
    case "icons": {
      const prefix = params.prefix;
      const iconsList = params.icons.join(",");
      const urlParams = new URLSearchParams({ icons: iconsList });
      path += prefix + ".json?" + urlParams.toString();
      break;
    }
    case "custom": {
      const uri = params.uri;
      path += uri.slice(0, 1) === "/" ? uri.slice(1) : uri;
      break;
    }
    default:
      callback("abort", 400);
      return;
  }
  let defaultError = 503;
  fetchModule(host + path).then((response) => {
    const status = response.status;
    if (status !== 200) {
      setTimeout(() => {
        callback(shouldAbort(status) ? "abort" : "next", status);
      });
      return;
    }
    defaultError = 501;
    return response.json();
  }).then((data) => {
    if (typeof data !== "object" || data === null) {
      setTimeout(() => {
        if (data === 404) callback("abort", data);
        else callback("next", defaultError);
      });
      return;
    }
    setTimeout(() => {
      callback("success", data);
    });
  }).catch(() => {
    callback("next", defaultError);
  });
};
var fetchAPIModule = {
  prepare,
  send
};
function removeCallback(storages, id) {
  storages.forEach((storage2) => {
    const items = storage2.loaderCallbacks;
    if (items) storage2.loaderCallbacks = items.filter((row) => row.id !== id);
  });
}
function updateCallbacks(storage2) {
  if (!storage2.pendingCallbacksFlag) {
    storage2.pendingCallbacksFlag = true;
    setTimeout(() => {
      storage2.pendingCallbacksFlag = false;
      const items = storage2.loaderCallbacks ? storage2.loaderCallbacks.slice(0) : [];
      if (!items.length) return;
      let hasPending = false;
      const provider = storage2.provider;
      const prefix = storage2.prefix;
      items.forEach((item) => {
        const icons = item.icons;
        const oldLength = icons.pending.length;
        icons.pending = icons.pending.filter((icon) => {
          if (icon.prefix !== prefix) return true;
          const name = icon.name;
          if (storage2.icons[name]) icons.loaded.push({
            provider,
            prefix,
            name
          });
          else if (storage2.missing.has(name)) icons.missing.push({
            provider,
            prefix,
            name
          });
          else {
            hasPending = true;
            return true;
          }
          return false;
        });
        if (icons.pending.length !== oldLength) {
          if (!hasPending) removeCallback([storage2], item.id);
          item.callback(icons.loaded.slice(0), icons.missing.slice(0), icons.pending.slice(0), item.abort);
        }
      });
    });
  }
}
var idCounter = 0;
function storeCallback(callback, icons, pendingSources) {
  const id = idCounter++;
  const abort = removeCallback.bind(null, pendingSources, id);
  if (!icons.pending.length) return abort;
  const item = {
    id,
    icons,
    callback,
    abort
  };
  pendingSources.forEach((storage2) => {
    (storage2.loaderCallbacks || (storage2.loaderCallbacks = [])).push(item);
  });
  return abort;
}
function sortIcons(icons) {
  const result = {
    loaded: [],
    missing: [],
    pending: []
  };
  const storage2 = /* @__PURE__ */ Object.create(null);
  icons.sort((a, b) => {
    if (a.provider !== b.provider) return a.provider.localeCompare(b.provider);
    if (a.prefix !== b.prefix) return a.prefix.localeCompare(b.prefix);
    return a.name.localeCompare(b.name);
  });
  let lastIcon = {
    provider: "",
    prefix: "",
    name: ""
  };
  icons.forEach((icon) => {
    if (lastIcon.name === icon.name && lastIcon.prefix === icon.prefix && lastIcon.provider === icon.provider) return;
    lastIcon = icon;
    const provider = icon.provider;
    const prefix = icon.prefix;
    const name = icon.name;
    const providerStorage = storage2[provider] || (storage2[provider] = /* @__PURE__ */ Object.create(null));
    const localStorage = providerStorage[prefix] || (providerStorage[prefix] = getStorage(provider, prefix));
    let list;
    if (name in localStorage.icons) list = result.loaded;
    else if (prefix === "" || localStorage.missing.has(name)) list = result.missing;
    else list = result.pending;
    const item = {
      provider,
      prefix,
      name
    };
    list.push(item);
  });
  return result;
}
function listToIcons(list, validate = true, simpleNames2 = false) {
  const result = [];
  list.forEach((item) => {
    const icon = typeof item === "string" ? stringToIcon(item, validate, simpleNames2) : item;
    if (icon) result.push(icon);
  });
  return result;
}
var defaultConfig = {
  resources: [],
  index: 0,
  timeout: 2e3,
  rotate: 750,
  random: false,
  dataAfterTimeout: false
};
function sendQuery(config, payload, query, done) {
  const resourcesCount = config.resources.length;
  const startIndex = config.random ? Math.floor(Math.random() * resourcesCount) : config.index;
  let resources;
  if (config.random) {
    let list = config.resources.slice(0);
    resources = [];
    while (list.length > 1) {
      const nextIndex = Math.floor(Math.random() * list.length);
      resources.push(list[nextIndex]);
      list = list.slice(0, nextIndex).concat(list.slice(nextIndex + 1));
    }
    resources = resources.concat(list);
  } else resources = config.resources.slice(startIndex).concat(config.resources.slice(0, startIndex));
  const startTime = Date.now();
  let status = "pending";
  let queriesSent = 0;
  let lastError;
  let timer = null;
  let queue = [];
  let doneCallbacks = [];
  if (typeof done === "function") doneCallbacks.push(done);
  function resetTimer() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  }
  function abort() {
    if (status === "pending") status = "aborted";
    resetTimer();
    queue.forEach((item) => {
      if (item.status === "pending") item.status = "aborted";
    });
    queue = [];
  }
  function subscribe(callback, overwrite) {
    if (overwrite) doneCallbacks = [];
    if (typeof callback === "function") doneCallbacks.push(callback);
  }
  function getQueryStatus() {
    return {
      startTime,
      payload,
      status,
      queriesSent,
      queriesPending: queue.length,
      subscribe,
      abort
    };
  }
  function failQuery() {
    status = "failed";
    doneCallbacks.forEach((callback) => {
      callback(void 0, lastError);
    });
  }
  function clearQueue() {
    queue.forEach((item) => {
      if (item.status === "pending") item.status = "aborted";
    });
    queue = [];
  }
  function moduleResponse(item, response, data) {
    const isError = response !== "success";
    queue = queue.filter((queued) => queued !== item);
    switch (status) {
      case "pending":
        break;
      case "failed":
        if (isError || !config.dataAfterTimeout) return;
        break;
      default:
        return;
    }
    if (response === "abort") {
      lastError = data;
      failQuery();
      return;
    }
    if (isError) {
      lastError = data;
      if (!queue.length) if (!resources.length) failQuery();
      else execNext();
      return;
    }
    resetTimer();
    clearQueue();
    if (!config.random) {
      const index = config.resources.indexOf(item.resource);
      if (index !== -1 && index !== config.index) config.index = index;
    }
    status = "completed";
    doneCallbacks.forEach((callback) => {
      callback(data);
    });
  }
  function execNext() {
    if (status !== "pending") return;
    resetTimer();
    const resource = resources.shift();
    if (resource === void 0) {
      if (queue.length) {
        timer = setTimeout(() => {
          resetTimer();
          if (status === "pending") {
            clearQueue();
            failQuery();
          }
        }, config.timeout);
        return;
      }
      failQuery();
      return;
    }
    const item = {
      status: "pending",
      resource,
      callback: (status2, data) => {
        moduleResponse(item, status2, data);
      }
    };
    queue.push(item);
    queriesSent++;
    timer = setTimeout(execNext, config.rotate);
    query(resource, payload, item.callback);
  }
  setTimeout(execNext);
  return getQueryStatus;
}
function initRedundancy(cfg) {
  const config = {
    ...defaultConfig,
    ...cfg
  };
  let queries = [];
  function cleanup() {
    queries = queries.filter((item) => item().status === "pending");
  }
  function query(payload, queryCallback, doneCallback) {
    const query2 = sendQuery(config, payload, queryCallback, (data, error) => {
      cleanup();
      if (doneCallback) doneCallback(data, error);
    });
    queries.push(query2);
    return query2;
  }
  function find(callback) {
    return queries.find((value) => {
      return callback(value);
    }) || null;
  }
  return {
    query,
    find,
    setIndex: (index) => {
      config.index = index;
    },
    getIndex: () => config.index,
    cleanup
  };
}
function emptyCallback$1() {
}
var redundancyCache = /* @__PURE__ */ Object.create(null);
function getRedundancyCache(provider) {
  if (!redundancyCache[provider]) {
    const config = getAPIConfig(provider);
    if (!config) return;
    redundancyCache[provider] = {
      config,
      redundancy: initRedundancy(config)
    };
  }
  return redundancyCache[provider];
}
function sendAPIQuery(target, query, callback) {
  let redundancy;
  let send2;
  if (typeof target === "string") {
    const api = getAPIModule(target);
    if (!api) {
      callback(void 0, 424);
      return emptyCallback$1;
    }
    send2 = api.send;
    const cached = getRedundancyCache(target);
    if (cached) redundancy = cached.redundancy;
  } else {
    const config = createAPIConfig(target);
    if (config) {
      redundancy = initRedundancy(config);
      const api = getAPIModule(target.resources ? target.resources[0] : "");
      if (api) send2 = api.send;
    }
  }
  if (!redundancy || !send2) {
    callback(void 0, 424);
    return emptyCallback$1;
  }
  return redundancy.query(query, send2, callback)().abort;
}
function emptyCallback() {
}
function loadedNewIcons(storage2) {
  if (!storage2.iconsLoaderFlag) {
    storage2.iconsLoaderFlag = true;
    setTimeout(() => {
      storage2.iconsLoaderFlag = false;
      updateCallbacks(storage2);
    });
  }
}
function checkIconNamesForAPI(icons) {
  const valid = [];
  const invalid = [];
  icons.forEach((name) => {
    (name.match(matchIconName) ? valid : invalid).push(name);
  });
  return {
    valid,
    invalid
  };
}
function parseLoaderResponse(storage2, icons, data) {
  function checkMissing() {
    const pending = storage2.pendingIcons;
    icons.forEach((name) => {
      if (pending) pending.delete(name);
      if (!storage2.icons[name]) storage2.missing.add(name);
    });
  }
  if (data && typeof data === "object") try {
    if (!addIconSet(storage2, data).length) {
      checkMissing();
      return;
    }
  } catch (err) {
    console.error(err);
  }
  checkMissing();
  loadedNewIcons(storage2);
}
function parsePossiblyAsyncResponse(response, callback) {
  if (response instanceof Promise) response.then((data) => {
    callback(data);
  }).catch(() => {
    callback(null);
  });
  else callback(response);
}
function loadNewIcons(storage2, icons) {
  if (!storage2.iconsToLoad) storage2.iconsToLoad = icons;
  else storage2.iconsToLoad = storage2.iconsToLoad.concat(icons).sort();
  if (!storage2.iconsQueueFlag) {
    storage2.iconsQueueFlag = true;
    setTimeout(() => {
      storage2.iconsQueueFlag = false;
      const { provider, prefix } = storage2;
      const icons2 = storage2.iconsToLoad;
      delete storage2.iconsToLoad;
      if (!icons2 || !icons2.length) return;
      const customIconLoader = storage2.loadIcon;
      if (storage2.loadIcons && (icons2.length > 1 || !customIconLoader)) {
        parsePossiblyAsyncResponse(storage2.loadIcons(icons2, prefix, provider), (data) => {
          parseLoaderResponse(storage2, icons2, data);
        });
        return;
      }
      if (customIconLoader) {
        icons2.forEach((name) => {
          parsePossiblyAsyncResponse(customIconLoader(name, prefix, provider), (data) => {
            parseLoaderResponse(storage2, [name], data ? {
              prefix,
              icons: { [name]: data }
            } : null);
          });
        });
        return;
      }
      const { valid, invalid } = checkIconNamesForAPI(icons2);
      if (invalid.length) parseLoaderResponse(storage2, invalid, null);
      if (!valid.length) return;
      const api = prefix.match(matchIconName) ? getAPIModule(provider) : null;
      if (!api) {
        parseLoaderResponse(storage2, valid, null);
        return;
      }
      api.prepare(provider, prefix, valid).forEach((item) => {
        sendAPIQuery(provider, item, (data) => {
          parseLoaderResponse(storage2, item.icons, data);
        });
      });
    });
  }
}
var loadIcons = (icons, callback) => {
  const sortedIcons = sortIcons(listToIcons(icons, true, allowSimpleNames()));
  if (!sortedIcons.pending.length) {
    let callCallback = true;
    if (callback) setTimeout(() => {
      if (callCallback) callback(sortedIcons.loaded, sortedIcons.missing, sortedIcons.pending, emptyCallback);
    });
    return () => {
      callCallback = false;
    };
  }
  const newIcons = /* @__PURE__ */ Object.create(null);
  const sources = [];
  let lastProvider, lastPrefix;
  sortedIcons.pending.forEach((icon) => {
    const { provider, prefix } = icon;
    if (prefix === lastPrefix && provider === lastProvider) return;
    lastProvider = provider;
    lastPrefix = prefix;
    sources.push(getStorage(provider, prefix));
    const providerNewIcons = newIcons[provider] || (newIcons[provider] = /* @__PURE__ */ Object.create(null));
    if (!providerNewIcons[prefix]) providerNewIcons[prefix] = [];
  });
  sortedIcons.pending.forEach((icon) => {
    const { provider, prefix, name } = icon;
    const storage2 = getStorage(provider, prefix);
    const pendingQueue = storage2.pendingIcons || (storage2.pendingIcons = /* @__PURE__ */ new Set());
    if (!pendingQueue.has(name)) {
      pendingQueue.add(name);
      newIcons[provider][prefix].push(name);
    }
  });
  sources.forEach((storage2) => {
    const list = newIcons[storage2.provider][storage2.prefix];
    if (list.length) loadNewIcons(storage2, list);
  });
  return callback ? storeCallback(callback, sortedIcons, sources) : emptyCallback;
};
var loadIcon$1 = (icon) => {
  return new Promise((fulfill, reject) => {
    const iconObj = typeof icon === "string" ? stringToIcon(icon, true) : icon;
    if (!iconObj) {
      reject(icon);
      return;
    }
    loadIcons([iconObj || icon], (loaded) => {
      if (loaded.length && iconObj) {
        const data = getIconData(iconObj);
        if (data) {
          fulfill({
            ...defaultIconProps$1,
            ...data
          });
          return;
        }
      }
      reject(icon);
    });
  });
};
function setCustomIconsLoader(loader, prefix, provider) {
  getStorage("", prefix).loadIcons = loader;
}
function mergeCustomisations(defaults, item) {
  const result = { ...defaults };
  for (const key in item) {
    const value = item[key];
    const valueType = typeof value;
    if (key in defaultIconSizeCustomisations$1) {
      if (value === null || value && (valueType === "string" || valueType === "number")) result[key] = value;
    } else if (valueType === typeof result[key]) result[key] = key === "rotate" ? value % 4 : value;
  }
  return result;
}
var separator$1 = /[\s,]+/;
function flipFromString(custom, flip) {
  flip.split(separator$1).forEach((str) => {
    switch (str.trim()) {
      case "horizontal":
        custom.hFlip = true;
        break;
      case "vertical":
        custom.vFlip = true;
    }
  });
}
function rotateFromString(value, defaultValue = 0) {
  const units = value.replace(/^-?[0-9.]*/, "");
  function cleanup(value2) {
    while (value2 < 0) value2 += 4;
    return value2 % 4;
  }
  if (units === "") {
    const num = parseInt(value);
    return isNaN(num) ? 0 : cleanup(num);
  } else if (units !== value) {
    let split = 0;
    switch (units) {
      case "%":
        split = 25;
        break;
      case "deg":
        split = 90;
    }
    if (split) {
      let num = parseFloat(value.slice(0, value.length - units.length));
      if (isNaN(num)) return 0;
      num = num / split;
      return num % 1 === 0 ? cleanup(num) : 0;
    }
  }
  return defaultValue;
}
function iconToHTML$1(body, attributes) {
  let renderAttribsHTML = body.indexOf("xlink:") === -1 ? "" : ' xmlns:xlink="http://www.w3.org/1999/xlink"';
  for (const attr in attributes) renderAttribsHTML += " " + attr + '="' + attributes[attr] + '"';
  return '<svg xmlns="http://www.w3.org/2000/svg"' + renderAttribsHTML + ">" + body + "</svg>";
}
function encodeSVGforURL$1(svg) {
  return svg.replace(/"/g, "'").replace(/%/g, "%25").replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E").replace(/\s+/g, " ");
}
function svgToData$1(svg) {
  return "data:image/svg+xml," + encodeSVGforURL$1(svg);
}
function svgToURL$1(svg) {
  return 'url("' + svgToData$1(svg) + '")';
}
var defaultExtendedIconCustomisations = {
  ...defaultIconCustomisations$1,
  inline: false
};
var svgDefaults = {
  "xmlns": "http://www.w3.org/2000/svg",
  "xmlns:xlink": "http://www.w3.org/1999/xlink",
  "aria-hidden": true,
  "role": "img"
};
var commonProps = { display: "inline-block" };
var monotoneProps = { backgroundColor: "currentColor" };
var coloredProps = { backgroundColor: "transparent" };
var propsToAdd = {
  Image: "var(--svg)",
  Repeat: "no-repeat",
  Size: "100% 100%"
};
var propsToAddTo = {
  webkitMask: monotoneProps,
  mask: monotoneProps,
  background: coloredProps
};
for (const prefix in propsToAddTo) {
  const list = propsToAddTo[prefix];
  for (const prop in propsToAdd) list[prefix + prop] = propsToAdd[prop];
}
var customisationAliases = {};
["horizontal", "vertical"].forEach((prefix) => {
  const attr = prefix.slice(0, 1) + "Flip";
  customisationAliases[prefix + "-flip"] = attr;
  customisationAliases[prefix.slice(0, 1) + "-flip"] = attr;
  customisationAliases[prefix + "Flip"] = attr;
});
function fixSize(value) {
  return value + (value.match(/^[-0-9.]+$/) ? "px" : "");
}
var render = (icon, props) => {
  const customisations = mergeCustomisations(defaultExtendedIconCustomisations, props);
  const componentProps = { ...svgDefaults };
  const mode = props.mode || "svg";
  const style = {};
  const propsStyle = props.style;
  const customStyle = typeof propsStyle === "object" && !(propsStyle instanceof Array) ? propsStyle : {};
  for (let key in props) {
    const value = props[key];
    if (value === void 0) continue;
    switch (key) {
      case "icon":
      case "style":
      case "onLoad":
      case "mode":
      case "ssr":
      case "customise":
        break;
      case "inline":
      case "hFlip":
      case "vFlip":
        customisations[key] = value === true || value === "true" || value === 1;
        break;
      case "flip":
        if (typeof value === "string") flipFromString(customisations, value);
        break;
      case "color":
        style.color = value;
        break;
      case "rotate":
        if (typeof value === "string") customisations[key] = rotateFromString(value);
        else if (typeof value === "number") customisations[key] = value;
        break;
      case "ariaHidden":
      case "aria-hidden":
        if (value !== true && value !== "true") delete componentProps["aria-hidden"];
        break;
      default: {
        const alias = customisationAliases[key];
        if (alias) {
          if (value === true || value === "true" || value === 1) customisations[alias] = true;
        } else if (defaultExtendedIconCustomisations[key] === void 0) componentProps[key] = value;
      }
    }
  }
  const item = iconToSVG$1(icon, customisations);
  const renderAttribs = item.attributes;
  if (customisations.inline) style.verticalAlign = "-0.125em";
  if (mode === "svg") {
    componentProps.style = {
      ...style,
      ...customStyle
    };
    Object.assign(componentProps, renderAttribs);
    componentProps["innerHTML"] = replaceIDs(item.body);
    return h("svg", componentProps);
  }
  const { body, width, height } = icon;
  const useMask = mode === "mask" || (mode === "bg" ? false : body.indexOf("currentColor") !== -1);
  const html = iconToHTML$1(body, {
    ...renderAttribs,
    width: width + "",
    height: height + ""
  });
  componentProps.style = {
    ...style,
    "--svg": svgToURL$1(html),
    "width": fixSize(renderAttribs.width),
    "height": fixSize(renderAttribs.height),
    ...commonProps,
    ...useMask ? monotoneProps : coloredProps,
    ...customStyle
  };
  return h("span", componentProps);
};
allowSimpleNames(true);
setAPIModule("", fetchAPIModule);
var emptyIcon = {
  ...defaultIconProps$1,
  body: ""
};
var Icon = defineComponent((props, { emit }) => {
  const loader = ref(null);
  function abortLoading() {
    if (loader.value) {
      loader.value.abort?.();
      loader.value = null;
    }
  }
  const rendering = ref(!!props.ssr);
  const lastRenderedIconName = ref("");
  const iconData = shallowRef(null);
  function getIcon2() {
    const icon = props.icon;
    if (typeof icon === "object" && icon !== null && typeof icon.body === "string") {
      lastRenderedIconName.value = "";
      return { data: icon };
    }
    let iconName;
    if (typeof icon !== "string" || (iconName = stringToIcon(icon, false, true)) === null) return null;
    let data = getIconData(iconName);
    if (!data) {
      const oldState = loader.value;
      if (!oldState || oldState.name !== icon) {
        if (data === null) loader.value = { name: icon };
        else loader.value = {
          name: icon,
          abort: loadIcons([iconName], updateIconData)
        };
      }
      return null;
    }
    abortLoading();
    if (lastRenderedIconName.value !== icon) {
      lastRenderedIconName.value = icon;
      nextTick(() => {
        emit("load", icon);
      });
    }
    const customise = props.customise;
    if (customise) {
      data = Object.assign({}, data);
      const customised = customise(data.body, iconName.name, iconName.prefix, iconName.provider);
      if (typeof customised === "string") data.body = customised;
    }
    const classes = ["iconify"];
    if (iconName.prefix !== "") classes.push("iconify--" + iconName.prefix);
    if (iconName.provider !== "") classes.push("iconify--" + iconName.provider);
    return {
      data,
      classes
    };
  }
  function updateIconData() {
    const icon = getIcon2();
    if (!icon) iconData.value = null;
    else if (icon.data !== iconData.value?.data) iconData.value = icon;
  }
  if (rendering.value) updateIconData();
  watch(() => props.icon, updateIconData);
  return () => {
    const icon = iconData.value;
    if (!icon) return render(emptyIcon, props);
    let newProps = props;
    if (icon.classes) newProps = {
      ...props,
      class: icon.classes.join(" ")
    };
    return render({
      ...defaultIconProps$1,
      ...icon.data
    }, newProps);
  };
}, {
  props: [
    "icon",
    "mode",
    "ssr",
    "width",
    "height",
    "style",
    "color",
    "inline",
    "rotate",
    "hFlip",
    "horizontalFlip",
    "vFlip",
    "verticalFlip",
    "flip",
    "id",
    "ariaHidden",
    "customise",
    "title"
  ],
  emits: ["load"]
});
var _api = {
  getAPIConfig,
  setAPIModule,
  sendAPIQuery,
  setFetch,
  getFetch,
  listAPIProviders
};
var defaultIconDimensions = Object.freeze({
  left: 0,
  top: 0,
  width: 16,
  height: 16
});
var defaultIconTransformations = Object.freeze({
  rotate: 0,
  vFlip: false,
  hFlip: false
});
var defaultIconProps = Object.freeze({
  ...defaultIconDimensions,
  ...defaultIconTransformations
});
Object.freeze({
  ...defaultIconProps,
  body: "",
  hidden: false
});
function makeViewBoxSquare(viewBox) {
  const [left, top, width, height] = viewBox;
  if (width !== height) {
    const max = Math.max(width, height);
    return [
      left - (max - width) / 2,
      top - (max - height) / 2,
      max,
      max
    ];
  }
  return viewBox;
}
var unitsSplit = /(-?[0-9.]*[0-9]+[0-9.]*)/g;
var unitsTest = /^-?[0-9.]*[0-9]+[0-9.]*$/g;
function calculateSize(size, ratio, precision) {
  if (ratio === 1) return size;
  precision = precision || 100;
  if (typeof size === "number") return Math.ceil(size * ratio * precision) / precision;
  if (typeof size !== "string") return size;
  const oldParts = size.split(unitsSplit);
  if (oldParts === null || !oldParts.length) return size;
  const newParts = [];
  let code = oldParts.shift();
  let isNumber = unitsTest.test(code);
  while (true) {
    if (isNumber) {
      const num = parseFloat(code);
      if (isNaN(num)) newParts.push(code);
      else newParts.push(Math.ceil(num * ratio * precision) / precision);
    } else newParts.push(code);
    code = oldParts.shift();
    if (code === void 0) return newParts.join("");
    isNumber = !isNumber;
  }
}
var defaultIconSizeCustomisations = Object.freeze({
  width: null,
  height: null
});
var defaultIconCustomisations = Object.freeze({
  ...defaultIconSizeCustomisations,
  ...defaultIconTransformations
});
function splitSVGDefs(content, tag = "defs") {
  let defs = "";
  const index = content.indexOf("<" + tag);
  while (index >= 0) {
    const start = content.indexOf(">", index);
    const end = content.indexOf("</" + tag);
    if (start === -1 || end === -1) break;
    const endEnd = content.indexOf(">", end);
    if (endEnd === -1) break;
    defs += content.slice(start + 1, end).trim();
    content = content.slice(0, index).trim() + content.slice(endEnd + 1);
  }
  return {
    defs,
    content
  };
}
function mergeDefsAndContent(defs, content) {
  return defs ? "<defs>" + defs + "</defs>" + content : content;
}
function wrapSVGContent(body, start, end) {
  const split = splitSVGDefs(body);
  return mergeDefsAndContent(split.defs, start + split.content + end);
}
var isUnsetKeyword = (value) => value === "unset" || value === "undefined" || value === "none";
function iconToSVG(icon, customisations) {
  const fullIcon = {
    ...defaultIconProps,
    ...icon
  };
  const fullCustomisations = {
    ...defaultIconCustomisations,
    ...customisations
  };
  const box = {
    left: fullIcon.left,
    top: fullIcon.top,
    width: fullIcon.width,
    height: fullIcon.height
  };
  let body = fullIcon.body;
  [fullIcon, fullCustomisations].forEach((props) => {
    const transformations = [];
    const hFlip = props.hFlip;
    const vFlip = props.vFlip;
    let rotation = props.rotate;
    if (hFlip) {
      if (vFlip) rotation += 2;
      else {
        transformations.push("translate(" + (box.width + box.left).toString() + " " + (0 - box.top).toString() + ")");
        transformations.push("scale(-1 1)");
        box.top = box.left = 0;
      }
    } else if (vFlip) {
      transformations.push("translate(" + (0 - box.left).toString() + " " + (box.height + box.top).toString() + ")");
      transformations.push("scale(1 -1)");
      box.top = box.left = 0;
    }
    let tempValue;
    if (rotation < 0) rotation -= Math.floor(rotation / 4) * 4;
    rotation = rotation % 4;
    switch (rotation) {
      case 1:
        tempValue = box.height / 2 + box.top;
        transformations.unshift("rotate(90 " + tempValue.toString() + " " + tempValue.toString() + ")");
        break;
      case 2:
        transformations.unshift("rotate(180 " + (box.width / 2 + box.left).toString() + " " + (box.height / 2 + box.top).toString() + ")");
        break;
      case 3:
        tempValue = box.width / 2 + box.left;
        transformations.unshift("rotate(-90 " + tempValue.toString() + " " + tempValue.toString() + ")");
    }
    if (rotation % 2 === 1) {
      if (box.left !== box.top) {
        tempValue = box.left;
        box.left = box.top;
        box.top = tempValue;
      }
      if (box.width !== box.height) {
        tempValue = box.width;
        box.width = box.height;
        box.height = tempValue;
      }
    }
    if (transformations.length) body = wrapSVGContent(body, '<g transform="' + transformations.join(" ") + '">', "</g>");
  });
  const customisationsWidth = fullCustomisations.width;
  const customisationsHeight = fullCustomisations.height;
  const boxWidth = box.width;
  const boxHeight = box.height;
  let width;
  let height;
  if (customisationsWidth === null) {
    height = customisationsHeight === null ? "1em" : customisationsHeight === "auto" ? boxHeight : customisationsHeight;
    width = calculateSize(height, boxWidth / boxHeight);
  } else {
    width = customisationsWidth === "auto" ? boxWidth : customisationsWidth;
    height = customisationsHeight === null ? calculateSize(width, boxHeight / boxWidth) : customisationsHeight === "auto" ? boxHeight : customisationsHeight;
  }
  const attributes = {};
  const setAttr = (prop, value) => {
    if (!isUnsetKeyword(value)) attributes[prop] = value.toString();
  };
  setAttr("width", width);
  setAttr("height", height);
  const viewBox = [
    box.left,
    box.top,
    boxWidth,
    boxHeight
  ];
  attributes.viewBox = viewBox.join(" ");
  return {
    attributes,
    viewBox,
    body
  };
}
function encodeSVGforURL(svg) {
  return svg.replace(/"/g, "'").replace(/%/g, "%25").replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E").replace(/\s+/g, " ");
}
function svgToData(svg) {
  return "data:image/svg+xml," + encodeSVGforURL(svg);
}
function svgToURL(svg) {
  return 'url("' + svgToData(svg) + '")';
}
function iconToHTML(body, attributes) {
  let renderAttribsHTML = body.indexOf("xlink:") === -1 ? "" : ' xmlns:xlink="http://www.w3.org/1999/xlink"';
  for (const attr in attributes) renderAttribsHTML += " " + attr + '="' + attributes[attr] + '"';
  return '<svg xmlns="http://www.w3.org/2000/svg"' + renderAttribsHTML + ">" + body + "</svg>";
}
function getCommonCSSRules(options) {
  const result = /* @__PURE__ */ Object.create(null);
  Object.assign(result, {
    display: "inline-block",
    width: "1em",
    height: "1em"
  });
  const varName = options.varName;
  if (options.pseudoSelector) result["content"] = "''";
  switch (options.mode) {
    case "background":
      if (varName) result["background-image"] = "var(--" + varName + ")";
      result["background-repeat"] = "no-repeat";
      result["background-size"] = "100% 100%";
      break;
    case "mask":
      result["background-color"] = "currentColor";
      if (varName) result["mask-image"] = result["-webkit-mask-image"] = "var(--" + varName + ")";
      result["mask-repeat"] = result["-webkit-mask-repeat"] = "no-repeat";
      result["mask-size"] = result["-webkit-mask-size"] = "100% 100%";
  }
  return result;
}
function generateItemCSSRules(icon, options) {
  const result = /* @__PURE__ */ Object.create(null);
  const varName = options.varName;
  const buildResult = iconToSVG(icon);
  let viewBox = buildResult.viewBox;
  if (viewBox[2] !== viewBox[3]) {
    if (options.forceSquare) viewBox = makeViewBoxSquare(viewBox);
    else result["width"] = calculateSize("1em", viewBox[2] / viewBox[3]);
  }
  const url = svgToURL(iconToHTML(buildResult.body.replace(/currentColor/g, options.color || "black"), {
    viewBox: `${viewBox[0]} ${viewBox[1]} ${viewBox[2]} ${viewBox[3]}`,
    width: `${viewBox[2]}`,
    height: `${viewBox[3]}`
  }));
  if (varName) result["--" + varName] = url;
  else switch (options.mode) {
    case "background":
      result["background-image"] = url;
      break;
    case "mask":
      result["mask-image"] = result["-webkit-mask-image"] = url;
  }
  return result;
}
var format$1 = {
  selectorStart: {
    compressed: "{",
    compact: " {",
    expanded: " {"
  },
  selectorEnd: {
    compressed: "}",
    compact: "; }\n",
    expanded: ";\n}\n"
  },
  rule: {
    compressed: "{key}:",
    compact: " {key}: ",
    expanded: "\n  {key}: "
  }
};
function formatCSS(data, mode = "expanded") {
  const results = [];
  for (let i = 0; i < data.length; i++) {
    const { selector, rules } = data[i];
    let entry = (selector instanceof Array ? selector.join(mode === "compressed" ? "," : ", ") : selector) + format$1.selectorStart[mode];
    let firstRule = true;
    for (const key in rules) {
      if (!firstRule) entry += ";";
      entry += format$1.rule[mode].replace("{key}", key) + rules[key];
      firstRule = false;
    }
    entry += format$1.selectorEnd[mode];
    results.push(entry);
  }
  return results.join(mode === "compressed" ? "" : "\n");
}
function getIconCSS(icon, options = {}) {
  const body = options.customise ? options.customise(icon.body) : icon.body;
  const mode = options.mode || (options.color || !body.includes("currentColor") ? "background" : "mask");
  let varName = options.varName;
  if (varName === void 0 && mode === "mask") varName = "svg";
  const newOptions = {
    ...options,
    mode,
    varName
  };
  if (mode === "background") delete newOptions.varName;
  const rules = /* @__PURE__ */ Object.create(null);
  Object.assign(rules, options.rules, getCommonCSSRules(newOptions), generateItemCSSRules({
    ...defaultIconProps,
    ...icon,
    body
  }, newOptions));
  return formatCSS([{
    selector: options.iconSelector || ".icon",
    rules
  }], newOptions.format);
}
var _initialized = false;
function init(addIcon2) {
  if (_initialized) return;
  const collections = JSON.parse('[{"prefix":"lucide","icons":{"activity":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\\"/>"},"alert-circle":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\"/><path d=\\"M12 8v4m0 4h.01\\"/></g>"},"alert-triangle":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m21.73 18l-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3M12 9v4m0 4h.01\\"/>"},"aperture":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\"/><path d=\\"m14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83m13.79-4l-5.74 9.94\\"/></g>"},"app-window":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><rect width=\\"20\\" height=\\"16\\" x=\\"2\\" y=\\"4\\" rx=\\"2\\"/><path d=\\"M10 4v4M2 8h20M6 4v4\\"/></g>"},"archive":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><rect width=\\"20\\" height=\\"5\\" x=\\"2\\" y=\\"3\\" rx=\\"1\\"/><path d=\\"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8m-10 4h4\\"/></g>"},"archive-restore":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><rect width=\\"20\\" height=\\"5\\" x=\\"2\\" y=\\"3\\" rx=\\"1\\"/><path d=\\"M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2m-7-6l3-3l3 3m-3-3v9\\"/></g>"},"arrow-down":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M12 5v14m7-7l-7 7l-7-7\\"/>"},"arrow-down-to-line":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M12 17V3m-6 8l6 6l6-6m1 10H5\\"/>"},"arrow-left":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m12 19l-7-7l7-7m7 7H5\\"/>"},"arrow-right":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M5 12h14m-7-7l7 7l-7 7\\"/>"},"arrow-up":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m5 12l7-7l7 7m-7 7V5\\"/>"},"arrow-up-right":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M7 7h10v10M7 17L17 7\\"/>"},"at-sign":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"4\\"/><path d=\\"M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8\\"/></g>"},"bar-chart-2":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M5 21v-6m7 6V3m7 18V9\\"/>"},"bold":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8\\"/>"},"book-open":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M12 5v16m8.001-2A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2a5 5 0 0 1 4-2z\\"/>"},"bookmark":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\\"/>"},"bookmark-check":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\\"/><path d=\\"m9 10l2 2l4-4\\"/></g>"},"bookmark-plus":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M12 7v6m3-3H9m8-7a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\\"/>"},"briefcase":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\\"/><rect width=\\"20\\" height=\\"14\\" x=\\"2\\" y=\\"6\\" rx=\\"2\\"/></g>"},"calendar":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M8 2v3m8-3v3\\"/><rect width=\\"18\\" height=\\"18\\" x=\\"3\\" y=\\"3\\" rx=\\"2\\"/><path d=\\"M3 9h18\\"/></g>"},"calendar-check":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M8 2v3m8-3v3\\"/><rect width=\\"18\\" height=\\"18\\" x=\\"3\\" y=\\"3\\" rx=\\"2\\"/><path d=\\"M3 9h18M9 15l2 2l4-4\\"/></g>"},"calendar-clock":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M16 14v2.2l1.6 1M16 2v3m5 2.338V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h2.338M3 9h5.859M8 2v3\\"/><circle cx=\\"16\\" cy=\\"16\\" r=\\"6\\"/></g>"},"calendar-days":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M8 2v3m8-3v3\\"/><rect width=\\"18\\" height=\\"18\\" x=\\"3\\" y=\\"3\\" rx=\\"2\\"/><path d=\\"M3 9h18M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01\\"/></g>"},"camera":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\\"/><circle cx=\\"12\\" cy=\\"13\\" r=\\"3\\"/></g>"},"chart-no-axes-column":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M5 21v-6m7 6V3m7 18V9\\"/>"},"check":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M20 6L9 17l-5-5\\"/>"},"check-check":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M18 6L7 17l-5-5m20-2l-7.5 7.5L13 16\\"/>"},"check-circle":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M21.801 10A10 10 0 1 1 17 3.335\\"/><path d=\\"m9 11l3 3L22 4\\"/></g>"},"check-square":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344\\"/><path d=\\"m9 11l3 3L22 4\\"/></g>"},"chevron-down":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m6 9l6 6l6-6\\"/>"},"chevron-left":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m15 18l-6-6l6-6\\"/>"},"chevron-right":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m9 18l6-6l-6-6\\"/>"},"chevron-up":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m18 15l-6-6l-6 6\\"/>"},"chevrons-down":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m7 6l5 5l5-5M7 13l5 5l5-5\\"/>"},"circle":{"width":24,"height":24,"body":"<circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"/>"},"circle-alert":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\"/><path d=\\"M12 8v4m0 4h.01\\"/></g>"},"circle-check":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\"/><path d=\\"m16 9l-5.5 5.5L8 12\\"/></g>"},"circle-dashed":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M10.1 2.182a10 10 0 0 1 3.8 0m0 19.636a10 10 0 0 1-3.8 0m7.509-18.097a10 10 0 0 1 2.69 2.7M2.182 13.9a10 10 0 0 1 0-3.8m18.097 7.509a10 10 0 0 1-2.7 2.69M21.818 10.1a10 10 0 0 1 0 3.8M3.721 6.391a10 10 0 0 1 2.7-2.69m-.03 16.578a10 10 0 0 1-2.69-2.7\\"/>"},"circle-dot":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"1\\"/><circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\"/></g>"},"circle-user":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\"/><circle cx=\\"12\\" cy=\\"10\\" r=\\"3\\"/><path d=\\"M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662\\"/></g>"},"clipboard":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><rect width=\\"8\\" height=\\"4\\" x=\\"8\\" y=\\"2\\" rx=\\"1\\" ry=\\"1\\"/><path d=\\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\\"/></g>"},"clipboard-pen":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M16 4h2a2 2 0 0 1 2 2v2m1.34 7.664a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506zM8 22H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\\"/><rect width=\\"8\\" height=\\"4\\" x=\\"8\\" y=\\"2\\" rx=\\"1\\"/></g>"},"clock":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\"/><path d=\\"M12 6v6l4 2\\"/></g>"},"clock-3":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\"/><path d=\\"M12 6v6h4\\"/></g>"},"cloud-off":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057m-2.926 2.753A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78M2 2l20 20\\"/>"},"code":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m16 18l6-6l-6-6M8 6l-6 6l6 6\\"/>"},"code-2":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m18 16l4-4l-4-4M6 8l-4 4l4 4m8.5-12l-5 16\\"/>"},"coffee":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M10 2v2m4-2v2m2 4a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1M6 2v2\\"/>"},"compass":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\"/><path d=\\"m16.24 7.76l-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\\"/></g>"},"copy":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><rect width=\\"14\\" height=\\"14\\" x=\\"8\\" y=\\"8\\" rx=\\"2\\" ry=\\"2\\"/><path d=\\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\\"/></g>"},"corner-down-left":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M20 4v7a4 4 0 0 1-4 4H4\\"/><path d=\\"m9 10l-5 5l5 5\\"/></g>"},"corner-up-right":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"m15 14l5-5l-5-5\\"/><path d=\\"M4 20v-7a4 4 0 0 1 4-4h12\\"/></g>"},"credit-card":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><rect width=\\"20\\" height=\\"14\\" x=\\"2\\" y=\\"5\\" rx=\\"2\\"/><path d=\\"M2 10h20\\"/></g>"},"crown":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294zM5 21h14\\"/>"},"database":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><ellipse cx=\\"12\\" cy=\\"5\\" rx=\\"9\\" ry=\\"3\\"/><path d=\\"M3 5v14a9 3 0 0 0 18 0V5\\"/><path d=\\"M3 12a9 3 0 0 0 18 0\\"/></g>"},"delete":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm2 4l6 6m0-6l-6 6\\"/>"},"download":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M12 15V3m9 12v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\\"/><path d=\\"m7 10l5 5l5-5\\"/></g>"},"edit-3":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M13 21h8m.174-14.188a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\\"/>"},"ellipsis":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"1\\"/><circle cx=\\"19\\" cy=\\"12\\" r=\\"1\\"/><circle cx=\\"5\\" cy=\\"12\\" r=\\"1\\"/></g>"},"expand":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m15 15l6 6M15 9l6-6m0 13v5h-5m5-13V3h-5M3 16v5h5m-5 0l6-6M3 8V3h5m1 6L3 3\\"/>"},"external-link":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M15 3h6v6m-11 5L21 3m-3 10v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\\"/>"},"eye":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M2.062 12.348a1 1 0 0 1 0-.696a10.75 10.75 0 0 1 19.876 0a1 1 0 0 1 0 .696a10.75 10.75 0 0 1-19.876 0\\"/><circle cx=\\"12\\" cy=\\"12\\" r=\\"3\\"/></g>"},"eye-off":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575a1 1 0 0 1 0 .696a10.8 10.8 0 0 1-1.444 2.49m-6.41-.679a3 3 0 0 1-4.242-4.242\\"/><path d=\\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151a1 1 0 0 1 0-.696a10.75 10.75 0 0 1 4.446-5.143M2 2l20 20\\"/></g>"},"file-clock":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M16 22h2a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v2.85\\"/><path d=\\"M14 2v5a1 1 0 0 0 1 1h5M8 14v2.2l1.6 1\\"/><circle cx=\\"8\\" cy=\\"16\\" r=\\"6\\"/></g>"},"file-code":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\\"/><path d=\\"M14 2v5a1 1 0 0 0 1 1h5m-10 4.5L8 15l2 2.5m4-5l2 2.5l-2 2.5\\"/></g>"},"file-edit":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34\\"/><path d=\\"M14 2v5a1 1 0 0 0 1 1h5m-9.622 4.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z\\"/></g>"},"file-pen-line":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004zm.123-5.776A1 1 0 0 1 14 7V2\\"/><path d=\\"M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516M8 18h1\\"/></g>"},"file-text":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\\"/><path d=\\"M14 2v5a1 1 0 0 0 1 1h5M10 9H8m8 4H8m8 4H8\\"/></g>"},"flame":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0a5 5 0 0 1 1-3a1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\\"/>"},"folder":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\\"/>"},"folder-open":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m6 14l1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\\"/>"},"folder-plus":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M12 10v6m-3-3h6m5 7a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\\"/>"},"globe":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\"/><path d=\\"M12 2a14.5 14.5 0 0 0 0 20a14.5 14.5 0 0 0 0-20M2 12h20\\"/></g>"},"grid-2x2":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M12 3v18m-9-9h18\\"/><rect width=\\"18\\" height=\\"18\\" x=\\"3\\" y=\\"3\\" rx=\\"2\\"/></g>"},"hash":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M4 9h16M4 15h16M10 3L8 21m8-18l-2 18\\"/>"},"heart":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676a.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\\"/>"},"history":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M3 12a9 9 0 1 0 9-9a9.75 9.75 0 0 0-6.74 2.74L3 8\\"/><path d=\\"M3 3v5h5m4-1v5l4 2\\"/></g>"},"hourglass":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M5 22h14M5 2h14m-2 20v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2\\"/>"},"image":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><rect width=\\"18\\" height=\\"18\\" x=\\"3\\" y=\\"3\\" rx=\\"2\\" ry=\\"2\\"/><circle cx=\\"9\\" cy=\\"9\\" r=\\"2\\"/><path d=\\"m21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21\\"/></g>"},"image-off":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"m2 2l20 20M10.41 10.41a2 2 0 1 1-2.83-2.83m5.92 5.92L6 21m12-9l3 3\\"/><path d=\\"M3.59 3.59A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59M21 15V5a2 2 0 0 0-2-2H9\\"/></g>"},"image-plus":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M16 5h6m-3-3v6m2 3.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5\\"/><path d=\\"m21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21\\"/><circle cx=\\"9\\" cy=\\"9\\" r=\\"2\\"/></g>"},"image-up":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21\\"/><path d=\\"m14 19.5l3-3l3 3M17 22v-5.5\\"/><circle cx=\\"9\\" cy=\\"9\\" r=\\"2\\"/></g>"},"images":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"m22 11l-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16\\"/><path d=\\"M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2\\"/><circle cx=\\"13\\" cy=\\"7\\" r=\\"1\\" fill=\\"currentColor\\"/><rect width=\\"14\\" height=\\"14\\" x=\\"8\\" y=\\"2\\" rx=\\"2\\"/></g>"},"inbox":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M22 12h-6l-2 3h-4l-2-3H2\\"/><path d=\\"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11\\"/></g>"},"info":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\"/><path d=\\"M12 16v-4m0-4h.01\\"/></g>"},"italic":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M19 4h-9m4 16H5M15 4L9 20\\"/>"},"keyboard":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M10 8h.01M12 12h.01M14 8h.01M16 12h.01M18 8h.01M6 8h.01M7 16h10m-9-4h.01\\"/><rect width=\\"20\\" height=\\"16\\" x=\\"2\\" y=\\"4\\" rx=\\"2\\"/></g>"},"languages":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m5 8l6 6m-7 0l6-6l2-3M2 5h12M7 2h1m14 20l-5-10l-5 10m2-4h6\\"/>"},"laptop":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2zm2.054 10.987H3.946\\"/>"},"layers":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\\"/><path d=\\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\\"/><path d=\\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\\"/></g>"},"layout-grid":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><rect width=\\"7\\" height=\\"7\\" x=\\"3\\" y=\\"3\\" rx=\\"1\\"/><rect width=\\"7\\" height=\\"7\\" x=\\"14\\" y=\\"3\\" rx=\\"1\\"/><rect width=\\"7\\" height=\\"7\\" x=\\"14\\" y=\\"14\\" rx=\\"1\\"/><rect width=\\"7\\" height=\\"7\\" x=\\"3\\" y=\\"14\\" rx=\\"1\\"/></g>"},"library":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m16 6l4 14M12 6v14M8 8v12M4 4v16\\"/>"},"lightbulb":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M15 14c.2-1 .7-1.7 1.5-2.5c1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5c.7.7 1.3 1.5 1.5 2.5m0 4h6m-5 4h4\\"/>"},"link":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71\\"/><path d=\\"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71\\"/></g>"},"list":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M3 5h.01M3 12h.01M3 19h.01M8 5h13M8 12h13M8 19h13\\"/>"},"list-filter":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M2 5h20M6 12h12m-9 7h6\\"/>"},"list-tree":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M8 5h13m-8 7h8m-8 7h8M3 10a2 2 0 0 0 2 2h3\\"/><path d=\\"M3 5v12a2 2 0 0 0 2 2h3\\"/></g>"},"loader-2":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M21 12a9 9 0 1 1-6.219-8.56\\"/>"},"loader-circle":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M21 12a9 9 0 1 1-6.219-8.56\\"/>"},"lock-keyhole":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"16\\" r=\\"1\\"/><rect width=\\"18\\" height=\\"12\\" x=\\"3\\" y=\\"10\\" rx=\\"2\\"/><path d=\\"M7 10V7a5 5 0 0 1 10 0v3\\"/></g>"},"log-in":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m10 17l5-5l-5-5m5 5H3m12-9h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4\\"/>"},"log-out":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m16 17l5-5l-5-5m5 5H9m0 9H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\\"/>"},"mail":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7\\"/><rect width=\\"20\\" height=\\"16\\" x=\\"2\\" y=\\"4\\" rx=\\"2\\"/></g>"},"mail-open":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0z\\"/><path d=\\"m22 10l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10\\"/></g>"},"map-pin":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\\"/><circle cx=\\"12\\" cy=\\"10\\" r=\\"3\\"/></g>"},"maximize-2":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M15 3h6v6m0-6l-7 7M3 21l7-7m-1 7H3v-6\\"/>"},"megaphone":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z\\"/><path d=\\"M6 14a12 12 0 0 0 2.4 7.2a2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14M8 6v8\\"/></g>"},"menu":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M4 5h16M4 12h16M4 19h16\\"/>"},"message-circle":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719\\"/>"},"message-square":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z\\"/>"},"messages-square":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2zm4-1a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1\\"/>"},"minimize-2":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m14 10l7-7m-1 7h-6V4M3 21l7-7m-6 0h6v6\\"/>"},"minus":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M5 12h14\\"/>"},"monitor":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><rect width=\\"20\\" height=\\"14\\" x=\\"2\\" y=\\"3\\" rx=\\"2\\"/><path d=\\"M8 21h8m-4-4v4\\"/></g>"},"moon":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\\"/>"},"move-diagonal-2":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M19 13v6h-6m-8-8V5h6M5 5l14 14\\"/>"},"move-up-right":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M13 5h6v6m0-6L5 19\\"/>"},"newspaper":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M15 18h-5m8-4h-8m-6 8h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2\\"/><rect width=\\"8\\" height=\\"4\\" x=\\"10\\" y=\\"6\\" rx=\\"1\\"/></g>"},"notebook-pen":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4M2 6h4m-4 4h4m-4 4h4m-4 4h4\\"/><path d=\\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\\"/></g>"},"paintbrush":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m14.622 17.897l-10.68-2.913M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0zM9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15\\"/>"},"panel-left":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><rect width=\\"18\\" height=\\"18\\" x=\\"3\\" y=\\"3\\" rx=\\"2\\"/><path d=\\"M9 3v18\\"/></g>"},"panel-left-open":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><rect width=\\"18\\" height=\\"18\\" x=\\"3\\" y=\\"3\\" rx=\\"2\\"/><path d=\\"M9 3v18m5-12l3 3l-3 3\\"/></g>"},"panels-top-left":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><rect width=\\"18\\" height=\\"18\\" x=\\"3\\" y=\\"3\\" rx=\\"2\\"/><path d=\\"M3 9h18M9 21V9\\"/></g>"},"paperclip":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m16 6l-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551\\"/>"},"pause":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><rect width=\\"5\\" height=\\"18\\" x=\\"14\\" y=\\"3\\" rx=\\"1\\"/><rect width=\\"5\\" height=\\"18\\" x=\\"5\\" y=\\"3\\" rx=\\"1\\"/></g>"},"pen-line":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M13 21h8m.174-14.188a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\\"/>"},"pen-tool":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z\\"/><path d=\\"m18 13l-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18M2.3 2.3l7.286 7.286\\"/><circle cx=\\"11\\" cy=\\"11\\" r=\\"2\\"/></g>"},"pencil":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497zM15 5l4 4\\"/>"},"pin":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4a1 1 0 0 1 1 1z\\"/>"},"pin-off":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M12 17v5m3-12.66V7a1 1 0 0 1 1-1a2 2 0 0 0 0-4H7.89M2 2l20 20M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11\\"/>"},"play":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\\"/>"},"plus":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M5 12h14m-7-7v14\\"/>"},"quote":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1a6 6 0 0 0 6-6V5a2 2 0 0 0-2-2zM5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1a6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z\\"/>"},"receipt-text":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M13 16H8m6-8H8m8 4H8M4 3a1 1 0 0 1 1-1a1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1a1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2a1 1 0 0 1-1-1z\\"/>"},"refresh-cw":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M3 12a9 9 0 0 1 9-9a9.75 9.75 0 0 1 6.74 2.74L21 8\\"/><path d=\\"M21 3v5h-5m5 4a9 9 0 0 1-9 9a9.75 9.75 0 0 1-6.74-2.74L3 16\\"/><path d=\\"M8 16H3v5\\"/></g>"},"reply":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M20 18v-2a4 4 0 0 0-4-4H4\\"/><path d=\\"m9 17l-5-5l5-5\\"/></g>"},"rotate-ccw":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M3 12a9 9 0 1 0 9-9a9.75 9.75 0 0 0-6.74 2.74L3 8\\"/><path d=\\"M3 3v5h5\\"/></g>"},"rotate-cw":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8\\"/><path d=\\"M21 3v5h-5\\"/></g>"},"rss":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16\\"/><circle cx=\\"5\\" cy=\\"19\\" r=\\"1\\"/></g>"},"scan-text":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2m4-9h8m-8 4h10M7 16h6\\"/>"},"scroll-text":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M15 12h-5m5-4h-5m9 9V5a2 2 0 0 0-2-2H4\\"/><path d=\\"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3\\"/></g>"},"search":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"m21 21l-4.34-4.34\\"/><circle cx=\\"11\\" cy=\\"11\\" r=\\"8\\"/></g>"},"search-x":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"m13.5 8.5l-5 5m0-5l5 5\\"/><circle cx=\\"11\\" cy=\\"11\\" r=\\"8\\"/><path d=\\"m21 21l-4.3-4.3\\"/></g>"},"send":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11zm7.318-19.539l-10.94 10.939\\"/>"},"send-horizontal":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904zM6 12h16\\"/>"},"server-crash":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M6 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M6 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-2M6 6h.01M6 18h.01\\"/><path d=\\"m13 6l-4 6h6l-4 6\\"/></g>"},"settings":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0a2.34 2.34 0 0 0 3.319 1.915a2.34 2.34 0 0 1 2.33 4.033a2.34 2.34 0 0 0 0 3.831a2.34 2.34 0 0 1-2.33 4.033a2.34 2.34 0 0 0-3.319 1.915a2.34 2.34 0 0 1-4.659 0a2.34 2.34 0 0 0-3.32-1.915a2.34 2.34 0 0 1-2.33-4.033a2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\\"/><circle cx=\\"12\\" cy=\\"12\\" r=\\"3\\"/></g>"},"shapes":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z\\"/><rect width=\\"7\\" height=\\"7\\" x=\\"3\\" y=\\"14\\" rx=\\"1\\"/><circle cx=\\"17.5\\" cy=\\"17.5\\" r=\\"3.5\\"/></g>"},"share-2":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"18\\" cy=\\"5\\" r=\\"3\\"/><circle cx=\\"6\\" cy=\\"12\\" r=\\"3\\"/><circle cx=\\"18\\" cy=\\"19\\" r=\\"3\\"/><path d=\\"m8.59 13.51l6.83 3.98m-.01-10.98l-6.82 3.98\\"/></g>"},"shield":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\\"/>"},"shield-check":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\\"/><path d=\\"m9 12l2 2l4-4\\"/></g>"},"shuffle":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"m18 14l4 4l-4 4m0-20l4 4l-4 4\\"/><path d=\\"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22M2 6h1.972a4 4 0 0 1 3.6 2.2M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45\\"/></g>"},"sliders-horizontal":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M10 5H3m9 14H3M14 3v4m2 10v4m5-9h-9m9 7h-5m5-14h-7m-6 5v4m0-2H3\\"/>"},"smartphone":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><rect width=\\"14\\" height=\\"20\\" x=\\"5\\" y=\\"2\\" rx=\\"2\\" ry=\\"2\\"/><path d=\\"M12 18h.01\\"/></g>"},"smile":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\"/><path d=\\"M8 14s1.5 2 4 2s4-2 4-2M9 9h.01M15 9h.01\\"/></g>","hidden":true},"smile-plus":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M22 11v1a10 10 0 1 1-9-10\\"/><path d=\\"M8 14s1.5 2 4 2s4-2 4-2M9 9h.01M15 9h.01M16 5h6m-3-3v6\\"/></g>","hidden":true},"sparkles":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4m2-2h-4\\"/><circle cx=\\"4\\" cy=\\"20\\" r=\\"2\\"/></g>"},"square":{"width":24,"height":24,"body":"<rect width=\\"18\\" height=\\"18\\" x=\\"3\\" y=\\"3\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" rx=\\"2\\"/>"},"square-stack":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M4 10c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2m0 12c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2\\"/><rect width=\\"8\\" height=\\"8\\" x=\\"14\\" y=\\"14\\" rx=\\"2\\"/></g>"},"sun":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"4\\"/><path d=\\"M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41\\"/></g>"},"tag":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\\"/><circle cx=\\"7.5\\" cy=\\"7.5\\" r=\\".5\\" fill=\\"currentColor\\"/></g>"},"tags":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1zM2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193\\"/><circle cx=\\"10.5\\" cy=\\"6.5\\" r=\\".5\\" fill=\\"currentColor\\"/></g>"},"thumbs-up":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M15 5.88L14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88M7 10v12\\"/>"},"timer":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M10 2h4m-2 12l3-3\\"/><circle cx=\\"12\\" cy=\\"14\\" r=\\"8\\"/></g>"},"trash-2":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M10 11v6m4-6v6m5-11v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\\"/>"},"trending-down":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M16 17h6v-6\\"/><path d=\\"m22 17l-8.5-8.5l-5 5L2 7\\"/></g>"},"trending-up":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M16 7h6v6\\"/><path d=\\"m22 7l-8.5 8.5l-5-5L2 17\\"/></g>"},"twitter":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6c2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4c-.9-4.2 4-6.6 7-3.8c1.1 0 3-1.2 3-1.2\\"/>","hidden":true},"type":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M12 4v16M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2M9 20h6\\"/>"},"upload":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M12 3v12m5-7l-5-5l-5 5m14 7v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\\"/>"},"upload-cloud":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M12 13v8m-8-6.101A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\\"/><path d=\\"m8 17l4-4l4 4\\"/></g>"},"user":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\\"/><circle cx=\\"12\\" cy=\\"7\\" r=\\"4\\"/></g>"},"user-round":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"8\\" r=\\"5\\"/><path d=\\"M20 21a8 8 0 0 0-16 0\\"/></g>"},"user-round-cog":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"m14.305 19.53l.923-.382m0-2.296l-.923-.383m2.547-1.241l-.383-.923m.383 6.467l-.383.924m2.679-6.468l.383-.923m-.001 7.391l-.382-.924M2 21a8 8 0 0 1 10.434-7.62m8.338 3.472l.924-.383m-.924 2.679l.924.383\\"/><circle cx=\\"10\\" cy=\\"8\\" r=\\"5\\"/><circle cx=\\"18\\" cy=\\"18\\" r=\\"3\\"/></g>"},"user-round-pen":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M2 21a8 8 0 0 1 10.821-7.487m8.557 3.113a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\\"/><circle cx=\\"10\\" cy=\\"8\\" r=\\"5\\"/></g>"},"users":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><path d=\\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87\\"/><circle cx=\\"9\\" cy=\\"7\\" r=\\"4\\"/></g>"},"wand-2":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m21.64 3.64l-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72M14 7l3 3M5 6v4m14 4v4M10 2v2M7 8H3m18 8h-4M11 3H9\\"/>"},"wand-sparkles":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"m21.64 3.64l-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72M14 7l3 3M5 6v4m14 4v4M10 2v2M7 8H3m18 8h-4M11 3H9\\"/>"},"wrench":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\\"/>"},"x":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M18 6L6 18M6 6l12 12\\"/>"},"x-circle":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"12\\" cy=\\"12\\" r=\\"10\\"/><path d=\\"m15 9l-6 6m0-6l6 6\\"/></g>"},"zap":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\\"/>"},"zap-off":{"width":24,"height":24,"body":"<path fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\" d=\\"M10.768 5.111L13.44 2.44a1.5 1.5 0 0 1 2.474 1.561l-1.633 4.625m4.608 4.606l.672-.672A1.5 1.5 0 0 0 18.5 10h-2.844M2 2l20 20M7.94 7.94l-3.5 3.499A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l5.5-5.5\\"/>"},"zoom-in":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"11\\" cy=\\"11\\" r=\\"8\\"/><path d=\\"m21 21l-4.35-4.35M11 8v6m-3-3h6\\"/></g>"},"zoom-out":{"width":24,"height":24,"body":"<g fill=\\"none\\" stroke=\\"currentColor\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\" stroke-width=\\"2\\"><circle cx=\\"11\\" cy=\\"11\\" r=\\"8\\"/><path d=\\"m21 21l-4.35-4.35M8 11h6\\"/></g>"}}}]');
  for (const collection of collections) for (const [name, data] of Object.entries(collection.icons)) addIcon2(collection.prefix ? collection.prefix + ":" + name : name, data);
  _initialized = true;
}
async function loadIcon(name, timeout) {
  if (!name) return null;
  init(addIcon);
  const _icon = getIcon(name);
  if (_icon) return _icon;
  let timeoutWarn;
  const load = loadIcon$1(name).catch(() => {
    console.warn(`[Icon] failed to load icon \`${name}\``);
    return null;
  });
  if (timeout > 0) await Promise.race([load, new Promise((resolve) => {
    timeoutWarn = setTimeout(() => {
      console.warn(`[Icon] loading icon \`${name}\` timed out after ${timeout}ms`);
      resolve();
    }, timeout);
  })]).finally(() => clearTimeout(timeoutWarn));
  else await load;
  return getIcon(name);
}
function useResolvedName(getName) {
  const options = useAppConfig().icon;
  const collections = (options.collections || []).sort((a, b) => b.length - a.length);
  return computed(() => {
    const name = getName();
    const bare = name.startsWith(options.cssSelectorPrefix) ? name.slice(options.cssSelectorPrefix.length) : name;
    const resolved = options.aliases?.[bare] || bare;
    if (!resolved.includes(":")) {
      const collection = collections.find((c) => resolved.startsWith(c + "-"));
      return collection ? collection + ":" + resolved.slice(collection.length + 1) : resolved;
    }
    return resolved;
  });
}
function resolveCustomizeFn(customize, globalCustomize) {
  if (customize === false) return void 0;
  if (customize === true || customize === null) return globalCustomize;
  return customize;
}
var SYMBOL_SERVER_CSS = "NUXT_ICONS_SERVER_CSS";
function escapeCssSelector(selector) {
  return selector.replace(/([^\w-])/g, "\\$1");
}
var NuxtIconCss = /* @__PURE__ */ defineComponent({
  name: "NuxtIconCss",
  props: {
    name: {
      type: String,
      required: true
    },
    customize: {
      type: [
        Function,
        Boolean,
        null
      ],
      default: null,
      required: false
    }
  },
  setup(props) {
    const nuxt = useNuxtApp();
    const options = useAppConfig().icon;
    const cssClass = computed(() => {
      if (!props.name) return "";
      const base = options.cssSelectorPrefix + props.name;
      if (typeof props.customize === "function") return base + "--customized-" + hash(props.customize.toString());
      return base;
    });
    const selector = computed(() => "." + escapeCssSelector(cssClass.value));
    function getCSS(icon, withLayer = true) {
      let iconSelector = selector.value;
      if (options.cssWherePseudo) iconSelector = `:where(${iconSelector})`;
      const css = getIconCSS(icon, {
        iconSelector,
        format: "compressed",
        customise: resolveCustomizeFn(props.customize, options.customize)
      });
      if (options.cssLayer && withLayer) return `@layer ${options.cssLayer} { ${css} }`;
      return css;
    }
    onServerPrefetch(async () => {
      if (!(useRuntimeConfig().icon || {})?.serverKnownCssClasses?.includes(cssClass.value)) {
        const icon = await loadIcon(props.name, options.fetchTimeout).catch(() => null);
        if (!icon) return null;
        let ssrCSS = nuxt.vueApp._context.provides[SYMBOL_SERVER_CSS];
        if (!ssrCSS) {
          ssrCSS = nuxt.vueApp._context.provides[SYMBOL_SERVER_CSS] = /* @__PURE__ */ new Map();
          nuxt.runWithContext(() => {
            useHead({ style: [() => {
              const sep = "";
              let css = Array.from(ssrCSS.values()).sort().join(sep);
              if (options.cssLayer) css = `@layer ${options.cssLayer} {${sep}${css}${sep}}`;
              return { innerHTML: css };
            }] }, { tagPriority: "low" });
          });
        }
        if (cssClass.value && !ssrCSS.has(cssClass.value)) {
          const css = getCSS(icon, false);
          ssrCSS.set(cssClass.value, css);
        }
        return null;
      }
    });
    return () => h("span", { class: ["iconify", cssClass.value] });
  }
});
var NuxtIconSvg = /* @__PURE__ */ defineComponent({
  name: "NuxtIconSvg",
  props: {
    name: {
      type: String,
      required: true
    },
    customize: {
      type: [
        Function,
        Boolean,
        null
      ],
      default: null,
      required: false
    }
  },
  setup(props, { slots }) {
    useNuxtApp();
    const options = useAppConfig().icon;
    const name = useResolvedName(() => props.name);
    const storeKey = "i-" + name.value;
    if (name.value) onServerPrefetch(async () => {
      await useAsyncData(storeKey, async () => await loadIcon(name.value, options.fetchTimeout), { deep: false });
    });
    return () => h(Icon, {
      icon: name.value,
      ssr: true,
      customise: resolveCustomizeFn(props.customize, options.customize)
    }, slots);
  }
});
var components_exports = /* @__PURE__ */ __exportAll({ default: () => components_default });
var components_default = defineComponent({
  name: "NuxtIcon",
  props: {
    name: {
      type: String,
      required: true
    },
    mode: {
      type: String,
      required: false,
      default: null
    },
    size: {
      type: [Number, String],
      required: false,
      default: null
    },
    customize: {
      type: [
        Function,
        Boolean,
        null
      ],
      default: null,
      required: false
    }
  },
  setup(props, { slots }) {
    const nuxtApp = useNuxtApp();
    const runtimeOptions = useAppConfig().icon;
    const name = useResolvedName(() => props.name);
    const component = computed(() => nuxtApp.vueApp?.component(name.value) || ((props.mode || runtimeOptions.mode) === "svg" ? NuxtIconSvg : NuxtIconCss));
    const style = computed(() => {
      const size = props.size || runtimeOptions.size;
      return size ? { fontSize: Number.isNaN(+size) ? size : size + "px" } : null;
    });
    return () => h(component.value, {
      ...runtimeOptions.attrs,
      name: name.value,
      class: runtimeOptions.class,
      style: style.value,
      customize: props.customize
    }, slots);
  }
});

const componentsU9pr8w0_ = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	a: setCustomIconsLoader,
	i: addAPIProvider,
	n: components_exports,
	r: _api,
	t: components_default
}, Symbol.toStringTag, { value: 'Module' }));

var toasts = ref([]);
function useToast() {
  function show(message, type = "info", duration = 3e3) {
    const id = Math.random().toString(36).substring(2, 9);
    toasts.value.push({
      id,
      message,
      type,
      duration
    });
    setTimeout(() => {
      remove(id);
    }, duration);
  }
  function success(message, duration) {
    show(message, "success", duration);
  }
  function info(message, duration) {
    show(message, "info", duration);
  }
  function warning(message, duration) {
    show(message, "warning", duration);
  }
  function error(message, duration) {
    show(message, "error", duration);
  }
  function remove(id) {
    const index = toasts.value.findIndex((t) => t.id === id);
    if (index > -1) toasts.value.splice(index, 1);
  }
  return {
    toasts,
    show,
    success,
    info,
    warning,
    error,
    remove
  };
}

var themeHostConfigs$1 = {
  "nexus": { "capabilities": {
    "rightSidebar": true,
    "rightSidebarBreakpoint": 1440,
    "mobileNav": true,
    "guestbookChat": true,
    "momentInfoPlacement": "left",
    "customizer": [
      "colorMode",
      "contentTransition",
      "sidebarAnimation"
    ]
  } },
  "aurora": { "capabilities": {
    "rightSidebar": true,
    "rightSidebarBreakpoint": 1280,
    "mobileNav": true,
    "guestbookChat": false,
    "momentInfoPlacement": "right",
    "customizer": [
      "colorMode",
      "contentTransition",
      "sidebarAnimation"
    ]
  } },
  "dock": { "capabilities": {
    "rightSidebar": false,
    "mobileNav": false,
    "guestbookChat": false,
    "customizer": ["colorMode", "contentTransition"]
  } }
};
var themeEngineThemeNames = [
  "aurora",
  "dock",
  "nexus"
];
var themeEngineThemes = [
  {
    "name": "aurora",
    "label": "theme.themes.aurora.label",
    "description": "theme.themes.aurora.description",
    "extends": null,
    "meta": {
      "version": "2.0.0",
      "icon": "lucide:sunrise"
    },
    "inheritanceChain": ["aurora"]
  },
  {
    "name": "dock",
    "label": "theme.themes.dock.label",
    "description": "theme.themes.dock.description",
    "extends": null,
    "meta": {
      "version": "2.0.0",
      "icon": "lucide:panel-bottom"
    },
    "inheritanceChain": ["dock"]
  },
  {
    "name": "nexus",
    "label": "theme.themes.nexus.label",
    "description": "theme.themes.nexus.description",
    "extends": null,
    "meta": {
      "version": "2.0.0",
      "icon": "lucide:layout-dashboard"
    },
    "inheritanceChain": ["nexus"]
  }
];
var FALLBACK_THEME_CAPABILITIES = { rightSidebar: false };
var DEFAULT_LAYOUT_THEME_ID = "nexus";
var themeHostConfigs = themeHostConfigs$1;
var engineThemeIds = [...themeEngineThemeNames];
var engineThemeDefinitions = themeEngineThemes;
var layoutThemeIds = Object.keys(themeHostConfigs);
var registeredThemeIds = layoutThemeIds.filter((id) => engineThemeIds.includes(id));
function isRegisteredLayoutThemeId(id) {
  return registeredThemeIds.includes(id);
}
function ensureKnownThemeId(id) {
  return isRegisteredLayoutThemeId(id) ? id : DEFAULT_LAYOUT_THEME_ID;
}
function getThemeCapabilities(id) {
  return themeHostConfigs[id]?.capabilities ?? FALLBACK_THEME_CAPABILITIES;
}
function findEngineThemeDefinition(id) {
  return engineThemeDefinitions.find((definition) => definition.name === id);
}
var LAYOUT_THEME_COOKIE_KEY = "blog-layout-theme";
var LAYOUT_THEME_STATE_KEY = "layout-theme:current";
var LAYOUT_THEME_SOURCE_KEY = "layout-theme:source";
var LAYOUT_THEME_BOOTSTRAP_KEY = "layout-theme:bootstrapped";
var LAYOUT_THEME_RECONCILE_KEY = "layout-theme:reconciled";
var LAYOUT_THEME_COOKIE_MAX_AGE = 31536e3;
function layoutThemeCookieOptions() {
  return {
    path: "/",
    maxAge: LAYOUT_THEME_COOKIE_MAX_AGE,
    sameSite: "lax"
  };
}
function isLayoutThemeId(value, knownIds) {
  return typeof value === "string" && knownIds.includes(value);
}
function resolveLayoutTheme(sources, knownIds, defaultTheme) {
  if (isLayoutThemeId(sources.queryTheme, knownIds)) return {
    theme: sources.queryTheme,
    source: "query"
  };
  if (isLayoutThemeId(sources.cookieTheme, knownIds)) return {
    theme: sources.cookieTheme,
    source: "cookie"
  };
  if (isLayoutThemeId(sources.storedTheme, knownIds)) return {
    theme: sources.storedTheme,
    source: "storage"
  };
  return {
    theme: defaultTheme,
    source: "default"
  };
}
function fixedLayoutTheme(staticSite, configured, knownIds, defaultTheme) {
  if (!staticSite) return null;
  return isLayoutThemeId(configured, knownIds) ? configured : defaultTheme;
}
function parseQueryLayoutTheme(value) {
  return typeof value === "string" ? value : null;
}
function useThemeRuntime() {
  useNuxtApp();
  const route = useRoute();
  const currentTheme = useState(LAYOUT_THEME_STATE_KEY, () => DEFAULT_LAYOUT_THEME_ID);
  const currentSource = useState(LAYOUT_THEME_SOURCE_KEY, () => "default");
  const bootstrapped = useState(LAYOUT_THEME_BOOTSTRAP_KEY, () => false);
  const reconciled = useState(LAYOUT_THEME_RECONCILE_KEY, () => false);
  const cookie = useCookie(LAYOUT_THEME_COOKIE_KEY, layoutThemeCookieOptions());
  const config = useRuntimeConfig().public;
  const fixedTheme = fixedLayoutTheme(config.staticSite === true, config.layoutDefaultTheme, registeredThemeIds, DEFAULT_LAYOUT_THEME_ID);
  if (fixedTheme) {
    currentTheme.value = fixedTheme;
    currentSource.value = "default";
    bootstrapped.value = true;
    reconciled.value = true;
  } else {
    const resolution = resolveLayoutTheme({
      queryTheme: parseQueryLayoutTheme(route.query.theme),
      cookieTheme: cookie.value
    }, registeredThemeIds, DEFAULT_LAYOUT_THEME_ID);
    currentTheme.value = resolution.theme;
    currentSource.value = resolution.source;
    bootstrapped.value = true;
  }
  function setTheme(id) {
    if (fixedTheme || !isLayoutThemeId(id, registeredThemeIds)) return false;
    if (currentTheme.value === id && currentSource.value !== "query") return true;
    currentSource.value = "user";
    currentTheme.value = id;
    return true;
  }
  function isPreview() {
    return currentSource.value === "query";
  }
  return {
    currentTheme: readonly(currentTheme),
    currentSource: readonly(currentSource),
    availableThemes: computed(() => registeredThemeIds),
    setTheme,
    isPreview
  };
}
var loader_0 = () => import('../build/RootLayout-M-2cPXIl.mjs');
var loader_1 = () => import('../build/RootLayoutHero-DxV4qn2m.mjs').then((n) => n.n);
var loader_2 = () => import('../build/RootLayoutTopbar-IIfnwHRo.mjs').then((n) => n.n);
var loader_3 = () => import('../build/RootLayout-kgD1SBkQ.mjs');
var loader_4 = () => import('../build/DailyQuoteCard-BylS5KAV.mjs').then((n) => n.n);
var loader_5 = () => import('../build/OwnerProfileCard-DTaWJdad.mjs').then((n) => n.n);
var loader_6 = () => import('../build/RootLayout-CbtbzE3-.mjs');
var loader_7 = () => import('../build/SidebarFooterCard-M0KkRKO1.mjs').then((n) => n.n);
var loader_8 = () => import('../build/SiteAnnouncementCard-D6vCu4q_.mjs').then((n) => n.n);
var loader_9 = () => import('../build/StatusFooter-D3QJpbWw.mjs');
var loader_10 = () => import('../build/StatusFooterAvatar-BOL98pVW.mjs').then((n) => n.n);
var loader_11 = () => import('../build/StatusFooterLoginPanel-BtmJLyNo.mjs').then((n) => n.n);
var loader_12 = () => import('../build/StatusFooterNavRow-BtfHmQzx.mjs').then((n) => n.n);
var loader_13 = () => import('../build/StatusFooterOwnerRow-OCX5f1vQ.mjs').then((n) => n.n);
var loader_14 = () => import('../build/StatusFooterUserMenu-C1-W6Kur.mjs').then((n) => n.n);
var themeComponentRegistry = {
  "aurora": {
    "RootLayout": {
      "alias": "AuroraRootLayout",
      "sourceTheme": "aurora"
    },
    "RootLayoutHero": {
      "alias": "AuroraRootLayoutHero",
      "sourceTheme": "aurora"
    },
    "RootLayoutTopbar": {
      "alias": "AuroraRootLayoutTopbar",
      "sourceTheme": "aurora"
    }
  },
  "dock": { "RootLayout": {
    "alias": "DockRootLayout",
    "sourceTheme": "dock"
  } },
  "nexus": {
    "DailyQuoteCard": {
      "alias": "NexusDailyQuoteCard",
      "sourceTheme": "nexus"
    },
    "OwnerProfileCard": {
      "alias": "NexusOwnerProfileCard",
      "sourceTheme": "nexus"
    },
    "RootLayout": {
      "alias": "NexusRootLayout",
      "sourceTheme": "nexus"
    },
    "SidebarFooterCard": {
      "alias": "NexusSidebarFooterCard",
      "sourceTheme": "nexus"
    },
    "SiteAnnouncementCard": {
      "alias": "NexusSiteAnnouncementCard",
      "sourceTheme": "nexus"
    },
    "StatusFooter": {
      "alias": "NexusStatusFooter",
      "sourceTheme": "nexus"
    },
    "StatusFooterAvatar": {
      "alias": "NexusStatusFooterAvatar",
      "sourceTheme": "nexus"
    },
    "StatusFooterLoginPanel": {
      "alias": "NexusStatusFooterLoginPanel",
      "sourceTheme": "nexus"
    },
    "StatusFooterNavRow": {
      "alias": "NexusStatusFooterNavRow",
      "sourceTheme": "nexus"
    },
    "StatusFooterOwnerRow": {
      "alias": "NexusStatusFooterOwnerRow",
      "sourceTheme": "nexus"
    },
    "StatusFooterUserMenu": {
      "alias": "NexusStatusFooterUserMenu",
      "sourceTheme": "nexus"
    }
  }
};
var themeComponentLoaders = {
  "aurora": {
    "RootLayout": loader_0,
    "RootLayoutHero": loader_1,
    "RootLayoutTopbar": loader_2
  },
  "dock": { "RootLayout": loader_3 },
  "nexus": {
    "DailyQuoteCard": loader_4,
    "OwnerProfileCard": loader_5,
    "RootLayout": loader_6,
    "SidebarFooterCard": loader_7,
    "SiteAnnouncementCard": loader_8,
    "StatusFooter": loader_9,
    "StatusFooterAvatar": loader_10,
    "StatusFooterLoginPanel": loader_11,
    "StatusFooterNavRow": loader_12,
    "StatusFooterOwnerRow": loader_13,
    "StatusFooterUserMenu": loader_14
  }
};
var productionServerCache = null;
function getThemeComponentCache() {
  productionServerCache ??= /* @__PURE__ */ new Map();
  return productionServerCache;
}
var taskStores = /* @__PURE__ */ new WeakMap();
var themeCacheVersion = shallowRef(0);
async function preloadLayoutTheme(id, onProgress) {
  const themeComponentCache = getThemeComponentCache();
  const tasks = taskStores.get(themeComponentCache) ?? /* @__PURE__ */ new Map();
  taskStores.set(themeComponentCache, tasks);
  const existing = tasks.get(id);
  if (existing) return existing;
  const registry = themeComponentRegistry[id];
  const loaders = themeComponentLoaders[id];
  if (!registry || !loaders) throw new Error("\u4E3B\u9898\u672A\u6CE8\u518C");
  const entries = Object.entries(loaders);
  let done = 0;
  const pending = Promise.all(entries.map(async ([name, loader]) => {
    const key = `${registry[name]?.sourceTheme}:${name}`;
    if (!themeComponentCache.has(key)) {
      const component = (await loader()).default;
      if (!component) throw new Error(`\u4E3B\u9898\u7EC4\u4EF6\u672A\u52A0\u8F7D\uFF1A${name}`);
      themeComponentCache.set(key, component);
    }
    onProgress?.(++done, entries.length);
  })).then(() => void 0);
  let timer;
  const task = Promise.race([pending, new Promise((_resolve, reject) => {
    timer = setTimeout(() => reject(/* @__PURE__ */ new Error("\u4E3B\u9898\u8D44\u6E90\u52A0\u8F7D\u8D85\u65F6")), 8e3);
  })]).finally(() => {
    clearTimeout(timer);
    if (tasks.get(id) === task) tasks.delete(id);
  });
  tasks.set(id, task);
  return task;
}
function useAppLoading() {
  const isLoading = useState("app-loading", () => true);
  const isThemeSwitchLoading = useState("app-theme-switch-loading", () => false);
  function checkFirstVisit() {
    return true;
  }
  function dismiss() {
    isLoading.value = false;
  }
  function startThemeSwitchLoading() {
    isThemeSwitchLoading.value = true;
  }
  function endThemeSwitchLoading() {
    isThemeSwitchLoading.value = false;
  }
  return {
    isLoading,
    isThemeSwitchLoading,
    checkFirstVisit,
    dismiss,
    startThemeSwitchLoading,
    endThemeSwitchLoading
  };
}
function useLayoutTheme() {
  const { currentTheme, availableThemes: runtimeThemeIds, setTheme } = useThemeRuntime();
  const switchingState = useState("layout-theme-switch-state", () => "idle");
  const switchVersion = useState("layout-theme-switch-version", () => 0);
  const preloadErrors = useState("layout-theme-preload-errors", () => ({}));
  const { startThemeSwitchLoading, endThemeSwitchLoading } = useAppLoading();
  const { error: notifyThemeError } = useToast();
  const i18n = useNuxtApp().$i18n;
  function localizeThemeText(value) {
    return value && i18n.te(value) ? i18n.t(value) : value ?? void 0;
  }
  const currentThemeId = computed(() => ensureKnownThemeId(currentTheme.value));
  function buildThemeMeta(id) {
    const definition = findEngineThemeDefinition(id);
    return {
      id,
      name: localizeThemeText(definition?.label) ?? id,
      description: localizeThemeText(definition?.description) ?? "",
      version: typeof definition?.meta?.version === "string" ? definition.meta.version : "0.0.0",
      icon: typeof definition?.meta?.icon === "string" ? definition.meta.icon : "lucide:layout",
      capabilities: getThemeCapabilities(id)
    };
  }
  const activeTheme = computed(() => buildThemeMeta(currentThemeId.value));
  const availableThemes = computed(() => {
    const runtimeIds = new Set(runtimeThemeIds.value);
    return layoutThemeIds.filter((id) => runtimeIds.has(id) && registeredThemeIds.includes(id)).map(buildThemeMeta);
  });
  async function setLayoutTheme(id) {
    const themeId = ensureKnownThemeId(id);
    const version = ++switchVersion.value;
    if (themeId === currentThemeId.value) {
      switchingState.value = "idle";
      endThemeSwitchLoading();
      return true;
    }
    switchingState.value = "loading";
    const previousTheme = currentThemeId.value;
    startThemeSwitchLoading();
    try {
      await preloadLayoutTheme(themeId);
      if (switchVersion.value !== version) return false;
      if (!setTheme(themeId)) throw new Error("\u4E3B\u9898\u4E0D\u53EF\u7528");
      await nextTick();
      if (switchVersion.value !== version) return false;
      switchingState.value = "idle";
      return true;
    } catch {
      if (switchVersion.value !== version) return false;
      if (currentThemeId.value !== previousTheme) setTheme(previousTheme);
      switchingState.value = "error";
      notifyThemeError(i18n.t("theme.switch.loadFailed"));
      return false;
    } finally {
      if (switchVersion.value === version) endThemeSwitchLoading();
    }
  }
  function preloadTheme(id) {
    const themeId = ensureKnownThemeId(id);
    preloadLayoutTheme(themeId).then(() => {
      preloadErrors.value = Object.fromEntries(Object.entries(preloadErrors.value).filter(([key]) => key !== themeId));
    }, () => {
      preloadErrors.value[themeId] = i18n.t("theme.switch.preloadFailed");
    });
  }
  function resetSwitchState() {
    if (switchingState.value === "error") switchingState.value = "idle";
  }
  function disableCurrentTheme() {
    setLayoutTheme(DEFAULT_LAYOUT_THEME_ID);
  }
  return {
    currentThemeId,
    activeTheme,
    availableThemes,
    switchingState,
    preloadErrors,
    setLayoutTheme,
    preloadTheme,
    resetSwitchState,
    disableCurrentTheme
  };
}

/*!
* shared v11.4.16
* (c) 2026 kazuya kawaguchi
* Released under the MIT License.
*/
var makeSymbol = (name, shareable = false) => !shareable ? Symbol(name) : Symbol.for(name);
var generateFormatCacheKey = (locale, key, source) => friendlyJSONstringify({
  l: locale,
  k: key,
  s: source
});
var friendlyJSONstringify = (json) => JSON.stringify(json).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027");
var isNumber = (val) => typeof val === "number" && isFinite(val);
var isDate = (val) => toTypeString(val) === "[object Date]";
var isRegExp = (val) => toTypeString(val) === "[object RegExp]";
var isEmptyObject = (val) => isPlainObject(val) && Object.keys(val).length === 0;
var assign = Object.assign;
var _create = Object.create;
var create = (obj = null) => _create(obj);
var _globalThis;
var getGlobalThis = () => {
  return _globalThis || (_globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof global !== "undefined" ? global : create());
};
var hasOwnProperty = Object.prototype.hasOwnProperty;
function hasOwn(obj, key) {
  return hasOwnProperty.call(obj, key);
}
function getOwn(obj, key) {
  const value = obj[key];
  return hasOwn(obj, key) ? value : void 0;
}
function isObjectPrototypeKey(key) {
  return hasOwn(Object.prototype, key);
}
var isArray = Array.isArray;
var isFunction = (val) => typeof val === "function";
var isString = (val) => typeof val === "string";
var isBoolean = (val) => typeof val === "boolean";
var isObject = (val) => val !== null && typeof val === "object";
var isPromise = (val) => {
  return isObject(val) && isFunction(val.then) && isFunction(val.catch);
};
var objectToString = Object.prototype.toString;
var toTypeString = (value) => objectToString.call(value);
var isPlainObject = (val) => toTypeString(val) === "[object Object]";
var toDisplayString$1 = (val) => {
  return val == null ? "" : isArray(val) || isPlainObject(val) && val.toString === objectToString ? JSON.stringify(val, null, 2) : String(val);
};
function join(items, separator = "") {
  return items.reduce((str, item, index) => index === 0 ? str + item : str + separator + item, "");
}
function warn(msg, err) {
  if (typeof console !== "undefined") {
    console.warn(`[intlify] ` + msg);
    if (err) console.warn(err.stack);
  }
}
function escapeHtml(rawText) {
  return rawText.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function escapeAttributeValue(value) {
  return value.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
var javascriptSchemePattern = /^javascript:/i;
var urlAttributePattern = /^(?:href|src|action|formaction)$/i;
var numericCharacterReferencePattern = /&#(?:x([0-9a-f]+)|(\d+));?/gi;
var namedWhitespaceCharacterReferencePattern = /&(?:Tab|NewLine);/g;
var colonCharacterReferencePattern = /&colon;?/gi;
var controlOrWhitespacePattern = /[\u0000-\u0020\u007f-\u009f]/g;
var eventHandlerPattern = /(?:^|[\s"'<>/])on\w+\s*=\s*["']?[^"'>]+["']?/i;
var eventHandlerAttributePattern = /(^|[\s"'<>/])on(\w+\s*=)/gi;
var srcdocPattern = /(?:^|[\s"'<>/])srcdoc\s*=/i;
var srcdocAttributePattern = /(^|[\s"'<>/])s(rcdoc\s*=)/gi;
var unquotedUrlAttributePattern = /(^|[\s"'<>/])((?:href|src|action|formaction)\s*=\s*)([^\s"'=<>`]+)/gi;
function decodeNumericCharacterReference(match, hex, decimal) {
  const digits = hex || decimal;
  if (!digits) return match;
  const codePoint = Number.parseInt(digits, hex ? 16 : 10);
  return codePoint <= 127 ? String.fromCharCode(codePoint) : match;
}
function hasJavascriptScheme(value) {
  const normalized = value.replace(numericCharacterReferencePattern, decodeNumericCharacterReference).replace(namedWhitespaceCharacterReferencePattern, "").replace(colonCharacterReferencePattern, ":").replace(controlOrWhitespacePattern, "");
  return javascriptSchemePattern.test(normalized);
}
function sanitizeStyleValue(value) {
  const urlPattern = /url\s*\(/gi;
  let sanitized = "";
  let cursor = 0;
  let match;
  while ((match = urlPattern.exec(value)) !== null) {
    const urlStart = match.index;
    const openParenIndex = urlPattern.lastIndex - 1;
    let index = openParenIndex + 1;
    let depth = 1;
    let quote = null;
    for (; index < value.length; index++) {
      const char = value[index];
      if (quote) {
        if (char === quote) quote = null;
        continue;
      }
      if (char === '"' || char === "'") quote = char;
      else if (char === "(") depth++;
      else if (char === ")") {
        depth--;
        if (depth === 0) break;
      }
    }
    if (depth !== 0) break;
    const rawUrlValue = value.slice(openParenIndex + 1, index).trim();
    const unquotedUrlValue = rawUrlValue.startsWith('"') && rawUrlValue.endsWith('"') || rawUrlValue.startsWith("'") && rawUrlValue.endsWith("'") ? rawUrlValue.slice(1, -1).trim() : rawUrlValue;
    sanitized += value.slice(cursor, urlStart);
    sanitized += hasJavascriptScheme(unquotedUrlValue) ? "url(about:blank)" : value.slice(urlStart, index + 1);
    cursor = index + 1;
  }
  return sanitized + value.slice(cursor);
}
function sanitizeAttributeValue(attrName, value) {
  if (urlAttributePattern.test(attrName) && hasJavascriptScheme(value)) return "about:blank";
  return escapeAttributeValue(attrName.toLowerCase() === "style" ? sanitizeStyleValue(value) : value);
}
function sanitizeTranslatedHtml(html) {
  html = html.replace(/([\w:-]+)\s*=\s*"([^"]*)"/g, (_, attrName, attrValue) => `${attrName}="${sanitizeAttributeValue(attrName, attrValue)}"`);
  html = html.replace(/([\w:-]+)\s*=\s*'([^']*)'/g, (_, attrName, attrValue) => `${attrName}='${sanitizeAttributeValue(attrName, attrValue)}'`);
  if (eventHandlerPattern.test(html)) html = html.replace(eventHandlerAttributePattern, "$1&#111;n$2");
  if (srcdocPattern.test(html)) html = html.replace(srcdocAttributePattern, "$1&#115;$2");
  html = html.replace(unquotedUrlAttributePattern, (match, boundary, prefix, attrValue) => hasJavascriptScheme(attrValue) ? `${boundary}${prefix}about:blank` : match);
  return html;
}
var isNotObjectOrIsArray = (val) => !isObject(val) || isArray(val);
function deepCopy(src, des) {
  if (isNotObjectOrIsArray(src) || isNotObjectOrIsArray(des) || des === Object.prototype) throw new Error("Invalid value");
  const stack = [{
    src,
    des
  }];
  while (stack.length) {
    const { src: src2, des: des2 } = stack.pop();
    Object.keys(src2).forEach((key) => {
      if (key === "__proto__") return;
      const value = src2[key];
      if (isArray(value)) {
        const copied = [];
        copied.length = value.length;
        des2[key] = copied;
        stack.push({
          src: value,
          des: copied
        });
      } else if (isObject(value)) {
        if (!isObject(des2[key]) || isArray(des2[key])) des2[key] = create();
        stack.push({
          src: value,
          des: des2[key]
        });
      } else des2[key] = value;
    });
  }
}
/*!
* message-compiler v11.4.16
* (c) 2026 kazuya kawaguchi
* Released under the MIT License.
*/
function createPosition(line, column, offset) {
  return {
    line,
    column,
    offset
  };
}
function createLocation(start, end, source) {
  const loc = {
    start,
    end
  };
  return loc;
}
var CompileErrorCodes = {
  EXPECTED_TOKEN: 1,
  INVALID_TOKEN_IN_PLACEHOLDER: 2,
  UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER: 3,
  UNKNOWN_ESCAPE_SEQUENCE: 4,
  INVALID_UNICODE_ESCAPE_SEQUENCE: 5,
  UNBALANCED_CLOSING_BRACE: 6,
  UNTERMINATED_CLOSING_BRACE: 7,
  EMPTY_PLACEHOLDER: 8,
  NOT_ALLOW_NEST_PLACEHOLDER: 9,
  INVALID_LINKED_FORMAT: 10,
  MUST_HAVE_MESSAGES_IN_PLURAL: 11,
  UNEXPECTED_EMPTY_LINKED_MODIFIER: 12,
  UNEXPECTED_EMPTY_LINKED_KEY: 13,
  UNEXPECTED_LEXICAL_ANALYSIS: 14};
function createCompileError(code, loc, options = {}) {
  const { domain, messages, args } = options;
  const error = new SyntaxError(String(code));
  error.code = code;
  if (loc) error.location = loc;
  error.domain = domain;
  return error;
}
function defaultOnError(error) {
  throw error;
}
var CHAR_SP = " ";
var CHAR_CR = "\r";
var CHAR_LF = "\n";
var CHAR_LS = String.fromCharCode(8232);
var CHAR_PS = String.fromCharCode(8233);
function createScanner(str) {
  const _buf = str;
  let _index = 0;
  let _line = 1;
  let _column = 1;
  let _peekOffset = 0;
  const isCRLF = (index2) => _buf[index2] === CHAR_CR && _buf[index2 + 1] === CHAR_LF;
  const isLF = (index2) => _buf[index2] === CHAR_LF;
  const isPS = (index2) => _buf[index2] === CHAR_PS;
  const isLS = (index2) => _buf[index2] === CHAR_LS;
  const isLineEnd = (index2) => isCRLF(index2) || isLF(index2) || isPS(index2) || isLS(index2);
  const index = () => _index;
  const line = () => _line;
  const column = () => _column;
  const peekOffset = () => _peekOffset;
  const charAt = (offset) => isCRLF(offset) || isPS(offset) || isLS(offset) ? CHAR_LF : _buf[offset];
  const currentChar = () => charAt(_index);
  const currentPeek = () => charAt(_index + _peekOffset);
  function next() {
    _peekOffset = 0;
    if (isLineEnd(_index)) {
      _line++;
      _column = 0;
    }
    if (isCRLF(_index)) _index++;
    _index++;
    _column++;
    return _buf[_index];
  }
  function peek() {
    if (isCRLF(_index + _peekOffset)) _peekOffset++;
    _peekOffset++;
    return _buf[_index + _peekOffset];
  }
  function reset() {
    _index = 0;
    _line = 1;
    _column = 1;
    _peekOffset = 0;
  }
  function resetPeek(offset = 0) {
    _peekOffset = offset;
  }
  function skipToPeek() {
    const target = _index + _peekOffset;
    while (target !== _index) next();
    _peekOffset = 0;
  }
  return {
    index,
    line,
    column,
    peekOffset,
    charAt,
    currentChar,
    currentPeek,
    next,
    peek,
    reset,
    resetPeek,
    skipToPeek
  };
}
var EOF = void 0;
var DOT = ".";
var LITERAL_DELIMITER = "'";
var ERROR_DOMAIN$3 = "tokenizer";
function createTokenizer(source, options = {}) {
  const location = options.location !== false;
  const _scnr = createScanner(source);
  const currentOffset = () => _scnr.index();
  const currentPosition = () => createPosition(_scnr.line(), _scnr.column(), _scnr.index());
  const _initLoc = currentPosition();
  const _initOffset = currentOffset();
  const _context = {
    currentType: 13,
    offset: _initOffset,
    startLoc: _initLoc,
    endLoc: _initLoc,
    lastType: 13,
    lastOffset: _initOffset,
    lastStartLoc: _initLoc,
    lastEndLoc: _initLoc,
    braceNest: 0,
    inLinked: false,
    text: ""
  };
  const context = () => _context;
  const { onError } = options;
  function emitError(code, pos, offset, ...args) {
    const ctx = context();
    pos.column += offset;
    pos.offset += offset;
    if (onError) {
      const err = createCompileError(code, location ? createLocation(ctx.startLoc, pos) : null, {
        domain: ERROR_DOMAIN$3,
        args
      });
      onError(err);
    }
  }
  function getToken(context2, type, value) {
    context2.endLoc = currentPosition();
    context2.currentType = type;
    const token = { type };
    if (location) token.loc = createLocation(context2.startLoc, context2.endLoc);
    if (value != null) token.value = value;
    return token;
  }
  const getEndToken = (context2) => getToken(context2, 13);
  function eat(scnr, ch) {
    if (scnr.currentChar() === ch) {
      scnr.next();
      return ch;
    } else {
      emitError(CompileErrorCodes.EXPECTED_TOKEN, currentPosition(), 0, ch);
      return "";
    }
  }
  function peekSpaces(scnr) {
    let buf = "";
    while (scnr.currentPeek() === CHAR_SP || scnr.currentPeek() === CHAR_LF) {
      buf += scnr.currentPeek();
      scnr.peek();
    }
    return buf;
  }
  function skipSpaces(scnr) {
    const buf = peekSpaces(scnr);
    scnr.skipToPeek();
    return buf;
  }
  function isIdentifierStart(ch) {
    if (ch === EOF) return false;
    const cc = ch.charCodeAt(0);
    return cc >= 97 && cc <= 122 || cc >= 65 && cc <= 90 || cc === 95;
  }
  function isNumberStart(ch) {
    if (ch === EOF) return false;
    const cc = ch.charCodeAt(0);
    return cc >= 48 && cc <= 57;
  }
  function isNamedIdentifierStart(scnr, context2) {
    const { currentType } = context2;
    if (currentType !== 2) return false;
    peekSpaces(scnr);
    const ret = isIdentifierStart(scnr.currentPeek());
    scnr.resetPeek();
    return ret;
  }
  function isListIdentifierStart(scnr, context2) {
    const { currentType } = context2;
    if (currentType !== 2) return false;
    peekSpaces(scnr);
    const ret = isNumberStart(scnr.currentPeek() === "-" ? scnr.peek() : scnr.currentPeek());
    scnr.resetPeek();
    return ret;
  }
  function isLiteralStart(scnr, context2) {
    const { currentType } = context2;
    if (currentType !== 2) return false;
    peekSpaces(scnr);
    const ret = scnr.currentPeek() === LITERAL_DELIMITER;
    scnr.resetPeek();
    return ret;
  }
  function isLinkedDotStart(scnr, context2) {
    const { currentType } = context2;
    if (currentType !== 7) return false;
    peekSpaces(scnr);
    const ret = scnr.currentPeek() === ".";
    scnr.resetPeek();
    return ret;
  }
  function isLinkedModifierStart(scnr, context2) {
    const { currentType } = context2;
    if (currentType !== 8) return false;
    peekSpaces(scnr);
    const ret = isIdentifierStart(scnr.currentPeek());
    scnr.resetPeek();
    return ret;
  }
  function isLinkedDelimiterStart(scnr, context2) {
    const { currentType } = context2;
    if (!(currentType === 7 || currentType === 11)) return false;
    peekSpaces(scnr);
    const ret = scnr.currentPeek() === ":";
    scnr.resetPeek();
    return ret;
  }
  function isLinkedReferStart(scnr, context2) {
    const { currentType } = context2;
    if (currentType !== 9) return false;
    const fn = () => {
      const ch = scnr.currentPeek();
      if (ch === "{") return isIdentifierStart(scnr.peek());
      else if (ch === "@" || ch === "|" || ch === ":" || ch === "." || ch === CHAR_SP || !ch) return false;
      else if (ch === CHAR_LF) {
        scnr.peek();
        return fn();
      } else return isTextStart(scnr, false);
    };
    const ret = fn();
    scnr.resetPeek();
    return ret;
  }
  function isPluralStart(scnr) {
    peekSpaces(scnr);
    const ret = scnr.currentPeek() === "|";
    scnr.resetPeek();
    return ret;
  }
  function isTextStart(scnr, reset = true) {
    const fn = (hasSpace = false, prev = "") => {
      const ch = scnr.currentPeek();
      if (ch === "{") return hasSpace;
      else if (ch === "@" || !ch) return hasSpace;
      else if (ch === "|") return !(prev === CHAR_SP || prev === CHAR_LF);
      else if (ch === CHAR_SP) {
        scnr.peek();
        return fn(true, CHAR_SP);
      } else if (ch === CHAR_LF) {
        scnr.peek();
        return fn(true, CHAR_LF);
      } else return true;
    };
    const ret = fn();
    reset && scnr.resetPeek();
    return ret;
  }
  function takeChar(scnr, fn) {
    const ch = scnr.currentChar();
    if (ch === EOF) return;
    if (fn(ch)) {
      scnr.next();
      return ch;
    }
    return null;
  }
  function isIdentifier(ch) {
    const cc = ch.charCodeAt(0);
    return cc >= 97 && cc <= 122 || cc >= 65 && cc <= 90 || cc >= 48 && cc <= 57 || cc === 95 || cc === 36;
  }
  function takeIdentifierChar(scnr) {
    return takeChar(scnr, isIdentifier);
  }
  function isNamedIdentifier(ch) {
    const cc = ch.charCodeAt(0);
    return cc >= 97 && cc <= 122 || cc >= 65 && cc <= 90 || cc >= 48 && cc <= 57 || cc === 95 || cc === 36 || cc === 45;
  }
  function takeNamedIdentifierChar(scnr) {
    return takeChar(scnr, isNamedIdentifier);
  }
  function isDigit(ch) {
    const cc = ch.charCodeAt(0);
    return cc >= 48 && cc <= 57;
  }
  function takeDigit(scnr) {
    return takeChar(scnr, isDigit);
  }
  function isHexDigit(ch) {
    const cc = ch.charCodeAt(0);
    return cc >= 48 && cc <= 57 || cc >= 65 && cc <= 70 || cc >= 97 && cc <= 102;
  }
  function takeHexDigit(scnr) {
    return takeChar(scnr, isHexDigit);
  }
  function getDigits(scnr) {
    let ch = "";
    let num = "";
    while (ch = takeDigit(scnr)) num += ch;
    return num;
  }
  function readText(scnr) {
    let buf = "";
    while (true) {
      const ch = scnr.currentChar();
      if (ch === "\\") {
        const nextCh = scnr.peek();
        if (nextCh === "{" || nextCh === "}" || nextCh === "@" || nextCh === "|" || nextCh === "\\") {
          buf += ch + nextCh;
          scnr.next();
          scnr.next();
        } else {
          scnr.resetPeek();
          buf += ch;
          scnr.next();
        }
      } else if (ch === "{" || ch === "}" || ch === "@" || ch === "|" || !ch) break;
      else if (ch === CHAR_SP || ch === CHAR_LF) {
        if (isTextStart(scnr)) {
          buf += ch;
          scnr.next();
        } else if (isPluralStart(scnr)) break;
        else {
          buf += ch;
          scnr.next();
        }
      } else {
        buf += ch;
        scnr.next();
      }
    }
    return buf;
  }
  function readNamedIdentifier(scnr) {
    skipSpaces(scnr);
    let ch = "";
    let name = "";
    while (ch = takeNamedIdentifierChar(scnr)) name += ch;
    const currentChar = scnr.currentChar();
    if (currentChar && currentChar !== "}" && currentChar !== EOF && currentChar !== CHAR_SP && currentChar !== CHAR_LF && currentChar !== "\u3000") {
      const invalidPart = readInvalidIdentifier(scnr);
      emitError(CompileErrorCodes.INVALID_TOKEN_IN_PLACEHOLDER, currentPosition(), 0, name + invalidPart);
      return name + invalidPart;
    }
    if (scnr.currentChar() === EOF) emitError(CompileErrorCodes.UNTERMINATED_CLOSING_BRACE, currentPosition(), 0);
    return name;
  }
  function readListIdentifier(scnr) {
    skipSpaces(scnr);
    let value = "";
    if (scnr.currentChar() === "-") {
      scnr.next();
      value += `-${getDigits(scnr)}`;
    } else value += getDigits(scnr);
    if (scnr.currentChar() === EOF) emitError(CompileErrorCodes.UNTERMINATED_CLOSING_BRACE, currentPosition(), 0);
    return value;
  }
  function isLiteral2(ch) {
    return ch !== LITERAL_DELIMITER && ch !== CHAR_LF;
  }
  function readLiteral(scnr) {
    skipSpaces(scnr);
    eat(scnr, `'`);
    let ch = "";
    let literal = "";
    while (ch = takeChar(scnr, isLiteral2)) if (ch === "\\") literal += readEscapeSequence(scnr);
    else literal += ch;
    const current = scnr.currentChar();
    if (current === CHAR_LF || current === EOF) {
      emitError(CompileErrorCodes.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, currentPosition(), 0);
      if (current === CHAR_LF) {
        scnr.next();
        eat(scnr, `'`);
      }
      return literal;
    }
    eat(scnr, `'`);
    return literal;
  }
  function readEscapeSequence(scnr) {
    const ch = scnr.currentChar();
    switch (ch) {
      case "\\":
      case `'`:
        scnr.next();
        return `\\${ch}`;
      case "u":
        return readUnicodeEscapeSequence(scnr, ch, 4);
      case "U":
        return readUnicodeEscapeSequence(scnr, ch, 6);
      default:
        emitError(CompileErrorCodes.UNKNOWN_ESCAPE_SEQUENCE, currentPosition(), 0, ch);
        return "";
    }
  }
  function readUnicodeEscapeSequence(scnr, unicode, digits) {
    eat(scnr, unicode);
    let sequence = "";
    for (let i = 0; i < digits; i++) {
      const ch = takeHexDigit(scnr);
      if (!ch) {
        emitError(CompileErrorCodes.INVALID_UNICODE_ESCAPE_SEQUENCE, currentPosition(), 0, `\\${unicode}${sequence}${scnr.currentChar()}`);
        break;
      }
      sequence += ch;
    }
    return `\\${unicode}${sequence}`;
  }
  function isInvalidIdentifier(ch) {
    return ch !== "{" && ch !== "}" && ch !== CHAR_SP && ch !== CHAR_LF;
  }
  function readInvalidIdentifier(scnr) {
    skipSpaces(scnr);
    let ch = "";
    let identifiers = "";
    while (ch = takeChar(scnr, isInvalidIdentifier)) identifiers += ch;
    return identifiers;
  }
  function readLinkedModifier(scnr) {
    let ch = "";
    let name = "";
    while (ch = takeIdentifierChar(scnr)) name += ch;
    return name;
  }
  function readLinkedRefer(scnr) {
    const fn = (buf) => {
      const ch = scnr.currentChar();
      if (ch === "{" || ch === "@" || ch === "|" || ch === "(" || ch === ")" || !ch) return buf;
      else if (ch === CHAR_SP) return buf;
      else if (ch === CHAR_LF || ch === DOT) {
        buf += ch;
        scnr.next();
        return fn(buf);
      } else {
        buf += ch;
        scnr.next();
        return fn(buf);
      }
    };
    return fn("");
  }
  function readPlural(scnr) {
    skipSpaces(scnr);
    const plural = eat(scnr, "|");
    skipSpaces(scnr);
    return plural;
  }
  function readTokenInPlaceholder(scnr, context2) {
    let token = null;
    switch (scnr.currentChar()) {
      case "{":
        if (context2.braceNest >= 1) emitError(CompileErrorCodes.NOT_ALLOW_NEST_PLACEHOLDER, currentPosition(), 0);
        scnr.next();
        token = getToken(context2, 2, "{");
        skipSpaces(scnr);
        context2.braceNest++;
        return token;
      case "}":
        if (context2.braceNest > 0 && context2.currentType === 2) emitError(CompileErrorCodes.EMPTY_PLACEHOLDER, currentPosition(), 0);
        scnr.next();
        token = getToken(context2, 3, "}");
        context2.braceNest--;
        context2.braceNest > 0 && skipSpaces(scnr);
        if (context2.inLinked && context2.braceNest === 0) context2.inLinked = false;
        return token;
      case "@":
        if (context2.braceNest > 0) emitError(CompileErrorCodes.UNTERMINATED_CLOSING_BRACE, currentPosition(), 0);
        token = readTokenInLinked(scnr, context2) || getEndToken(context2);
        context2.braceNest = 0;
        return token;
      default: {
        let validNamedIdentifier = true;
        let validListIdentifier = true;
        let validLiteral = true;
        if (isPluralStart(scnr)) {
          if (context2.braceNest > 0) emitError(CompileErrorCodes.UNTERMINATED_CLOSING_BRACE, currentPosition(), 0);
          token = getToken(context2, 1, readPlural(scnr));
          context2.braceNest = 0;
          context2.inLinked = false;
          return token;
        }
        if (context2.braceNest > 0 && (context2.currentType === 4 || context2.currentType === 5 || context2.currentType === 6)) {
          emitError(CompileErrorCodes.UNTERMINATED_CLOSING_BRACE, currentPosition(), 0);
          context2.braceNest = 0;
          return readToken(scnr, context2);
        }
        if (validNamedIdentifier = isNamedIdentifierStart(scnr, context2)) {
          token = getToken(context2, 4, readNamedIdentifier(scnr));
          skipSpaces(scnr);
          return token;
        }
        if (validListIdentifier = isListIdentifierStart(scnr, context2)) {
          token = getToken(context2, 5, readListIdentifier(scnr));
          skipSpaces(scnr);
          return token;
        }
        if (validLiteral = isLiteralStart(scnr, context2)) {
          token = getToken(context2, 6, readLiteral(scnr));
          skipSpaces(scnr);
          return token;
        }
        if (!validNamedIdentifier && !validListIdentifier && !validLiteral) {
          token = getToken(context2, 12, readInvalidIdentifier(scnr));
          emitError(CompileErrorCodes.INVALID_TOKEN_IN_PLACEHOLDER, currentPosition(), 0, token.value);
          skipSpaces(scnr);
          return token;
        }
        break;
      }
    }
    return token;
  }
  function readTokenInLinked(scnr, context2) {
    const { currentType } = context2;
    let token = null;
    const ch = scnr.currentChar();
    if ((currentType === 7 || currentType === 8 || currentType === 11 || currentType === 9) && (ch === CHAR_LF || ch === CHAR_SP)) emitError(CompileErrorCodes.INVALID_LINKED_FORMAT, currentPosition(), 0);
    switch (ch) {
      case "@":
        scnr.next();
        token = getToken(context2, 7, "@");
        context2.inLinked = true;
        return token;
      case ".":
        skipSpaces(scnr);
        scnr.next();
        return getToken(context2, 8, ".");
      case ":":
        skipSpaces(scnr);
        scnr.next();
        return getToken(context2, 9, ":");
      default:
        if (isPluralStart(scnr)) {
          token = getToken(context2, 1, readPlural(scnr));
          context2.braceNest = 0;
          context2.inLinked = false;
          return token;
        }
        if (isLinkedDotStart(scnr, context2) || isLinkedDelimiterStart(scnr, context2)) {
          skipSpaces(scnr);
          return readTokenInLinked(scnr, context2);
        }
        if (isLinkedModifierStart(scnr, context2)) {
          skipSpaces(scnr);
          return getToken(context2, 11, readLinkedModifier(scnr));
        }
        if (isLinkedReferStart(scnr, context2)) {
          skipSpaces(scnr);
          if (ch === "{") return readTokenInPlaceholder(scnr, context2) || token;
          else return getToken(context2, 10, readLinkedRefer(scnr));
        }
        if (currentType === 7) emitError(CompileErrorCodes.INVALID_LINKED_FORMAT, currentPosition(), 0);
        context2.braceNest = 0;
        context2.inLinked = false;
        return readToken(scnr, context2);
    }
  }
  function readToken(scnr, context2) {
    let token = { type: 13 };
    if (context2.braceNest > 0) return readTokenInPlaceholder(scnr, context2) || getEndToken(context2);
    if (context2.inLinked) return readTokenInLinked(scnr, context2) || getEndToken(context2);
    switch (scnr.currentChar()) {
      case "{":
        return readTokenInPlaceholder(scnr, context2) || getEndToken(context2);
      case "}":
        emitError(CompileErrorCodes.UNBALANCED_CLOSING_BRACE, currentPosition(), 0);
        scnr.next();
        return getToken(context2, 3, "}");
      case "@":
        return readTokenInLinked(scnr, context2) || getEndToken(context2);
      default:
        if (isPluralStart(scnr)) {
          token = getToken(context2, 1, readPlural(scnr));
          context2.braceNest = 0;
          context2.inLinked = false;
          return token;
        }
        if (isTextStart(scnr)) return getToken(context2, 0, readText(scnr));
    }
    return token;
  }
  function nextToken() {
    const { currentType, offset, startLoc, endLoc } = _context;
    _context.lastType = currentType;
    _context.lastOffset = offset;
    _context.lastStartLoc = startLoc;
    _context.lastEndLoc = endLoc;
    _context.offset = currentOffset();
    _context.startLoc = currentPosition();
    if (_scnr.currentChar() === EOF) return getToken(_context, 13);
    return readToken(_scnr, _context);
  }
  return {
    nextToken,
    currentOffset,
    currentPosition,
    context
  };
}
var ERROR_DOMAIN$2 = "parser";
var KNOWN_ESCAPES = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g;
var TEXT_ESCAPES = /\\([\\@{}|])/g;
function fromTextEscapeSequence(_match, char) {
  return char;
}
function fromEscapeSequence(match, codePoint4, codePoint6) {
  switch (match) {
    case `\\\\`:
      return `\\`;
    case `\\'`:
      return `'`;
    default: {
      const codePoint = parseInt(codePoint4 || codePoint6, 16);
      if (codePoint <= 55295 || codePoint >= 57344) return String.fromCodePoint(codePoint);
      return "\uFFFD";
    }
  }
}
function createParser(options = {}) {
  const location = options.location !== false;
  const { onError } = options;
  function emitError(tokenzer, code, start, offset, ...args) {
    const end = tokenzer.currentPosition();
    end.offset += offset;
    end.column += offset;
    if (onError) {
      const err = createCompileError(code, location ? createLocation(start, end) : null, {
        domain: ERROR_DOMAIN$2,
        args
      });
      onError(err);
    }
  }
  function startNode(type, offset, loc) {
    const node = { type };
    if (location) {
      node.start = offset;
      node.end = offset;
      node.loc = {
        start: loc,
        end: loc
      };
    }
    return node;
  }
  function endNode(node, offset, pos, type) {
    if (location) {
      node.end = offset;
      if (node.loc) node.loc.end = pos;
    }
  }
  function parseText(tokenizer, value) {
    const context = tokenizer.context();
    const node = startNode(3, context.offset, context.startLoc);
    node.value = value.replace(TEXT_ESCAPES, fromTextEscapeSequence);
    endNode(node, tokenizer.currentOffset(), tokenizer.currentPosition());
    return node;
  }
  function parseList(tokenizer, index) {
    const { lastOffset: offset, lastStartLoc: loc } = tokenizer.context();
    const node = startNode(5, offset, loc);
    node.index = parseInt(index, 10);
    tokenizer.nextToken();
    endNode(node, tokenizer.currentOffset(), tokenizer.currentPosition());
    return node;
  }
  function parseNamed(tokenizer, key) {
    const { lastOffset: offset, lastStartLoc: loc } = tokenizer.context();
    const node = startNode(4, offset, loc);
    node.key = key;
    tokenizer.nextToken();
    endNode(node, tokenizer.currentOffset(), tokenizer.currentPosition());
    return node;
  }
  function parseLiteral(tokenizer, value) {
    const { lastOffset: offset, lastStartLoc: loc } = tokenizer.context();
    const node = startNode(9, offset, loc);
    node.value = value.replace(KNOWN_ESCAPES, fromEscapeSequence);
    tokenizer.nextToken();
    endNode(node, tokenizer.currentOffset(), tokenizer.currentPosition());
    return node;
  }
  function parseLinkedModifier(tokenizer) {
    const token = tokenizer.nextToken();
    const context = tokenizer.context();
    const { lastOffset: offset, lastStartLoc: loc } = context;
    const node = startNode(8, offset, loc);
    if (token.type !== 11) {
      emitError(tokenizer, CompileErrorCodes.UNEXPECTED_EMPTY_LINKED_MODIFIER, context.lastStartLoc, 0);
      node.value = "";
      endNode(node, offset, loc);
      return {
        nextConsumeToken: token,
        node
      };
    }
    if (token.value == null) emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
    node.value = token.value || "";
    endNode(node, tokenizer.currentOffset(), tokenizer.currentPosition());
    return { node };
  }
  function parseLinkedKey(tokenizer, value) {
    const context = tokenizer.context();
    const node = startNode(7, context.offset, context.startLoc);
    node.value = value;
    endNode(node, tokenizer.currentOffset(), tokenizer.currentPosition());
    return node;
  }
  function parseLinked(tokenizer) {
    const context = tokenizer.context();
    const linkedNode = startNode(6, context.offset, context.startLoc);
    let token = tokenizer.nextToken();
    if (token.type === 8) {
      const parsed = parseLinkedModifier(tokenizer);
      linkedNode.modifier = parsed.node;
      token = parsed.nextConsumeToken || tokenizer.nextToken();
    }
    if (token.type !== 9) emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
    token = tokenizer.nextToken();
    if (token.type === 2) token = tokenizer.nextToken();
    switch (token.type) {
      case 10:
        if (token.value == null) emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
        linkedNode.key = parseLinkedKey(tokenizer, token.value || "");
        break;
      case 4:
        if (token.value == null) emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
        linkedNode.key = parseNamed(tokenizer, token.value || "");
        break;
      case 5:
        if (token.value == null) emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
        linkedNode.key = parseList(tokenizer, token.value || "");
        break;
      case 6:
        if (token.value == null) emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
        linkedNode.key = parseLiteral(tokenizer, token.value || "");
        break;
      default: {
        emitError(tokenizer, CompileErrorCodes.UNEXPECTED_EMPTY_LINKED_KEY, context.lastStartLoc, 0);
        const nextContext = tokenizer.context();
        const emptyLinkedKeyNode = startNode(7, nextContext.offset, nextContext.startLoc);
        emptyLinkedKeyNode.value = "";
        endNode(emptyLinkedKeyNode, nextContext.offset, nextContext.startLoc);
        linkedNode.key = emptyLinkedKeyNode;
        endNode(linkedNode, nextContext.offset, nextContext.startLoc);
        return {
          nextConsumeToken: token,
          node: linkedNode
        };
      }
    }
    endNode(linkedNode, tokenizer.currentOffset(), tokenizer.currentPosition());
    return { node: linkedNode };
  }
  function parseMessage(tokenizer) {
    const context = tokenizer.context();
    const node = startNode(2, context.currentType === 1 ? tokenizer.currentOffset() : context.offset, context.currentType === 1 ? context.endLoc : context.startLoc);
    node.items = [];
    let nextToken = null;
    do {
      const token = nextToken || tokenizer.nextToken();
      nextToken = null;
      switch (token.type) {
        case 0:
          if (token.value == null) emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
          node.items.push(parseText(tokenizer, token.value || ""));
          break;
        case 5:
          if (token.value == null) emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
          node.items.push(parseList(tokenizer, token.value || ""));
          break;
        case 4:
          if (token.value == null) emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
          node.items.push(parseNamed(tokenizer, token.value || ""));
          break;
        case 6:
          if (token.value == null) emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
          node.items.push(parseLiteral(tokenizer, token.value || ""));
          break;
        case 7: {
          const parsed = parseLinked(tokenizer);
          node.items.push(parsed.node);
          nextToken = parsed.nextConsumeToken || null;
          break;
        }
      }
    } while (context.currentType !== 13 && context.currentType !== 1);
    endNode(node, context.currentType === 1 ? context.lastOffset : tokenizer.currentOffset(), context.currentType === 1 ? context.lastEndLoc : tokenizer.currentPosition());
    return node;
  }
  function parsePlural(tokenizer, offset, loc, msgNode) {
    const context = tokenizer.context();
    let hasEmptyMessage = msgNode.items.length === 0;
    const node = startNode(1, offset, loc);
    node.cases = [];
    node.cases.push(msgNode);
    do {
      const msg = parseMessage(tokenizer);
      if (!hasEmptyMessage) hasEmptyMessage = msg.items.length === 0;
      node.cases.push(msg);
    } while (context.currentType !== 13);
    if (hasEmptyMessage) emitError(tokenizer, CompileErrorCodes.MUST_HAVE_MESSAGES_IN_PLURAL, loc, 0);
    endNode(node, tokenizer.currentOffset(), tokenizer.currentPosition());
    return node;
  }
  function parseResource(tokenizer) {
    const context = tokenizer.context();
    const { offset, startLoc } = context;
    const msgNode = parseMessage(tokenizer);
    if (context.currentType === 13) return msgNode;
    else return parsePlural(tokenizer, offset, startLoc, msgNode);
  }
  function parse2(source) {
    const tokenizer = createTokenizer(source, assign({}, options));
    const context = tokenizer.context();
    const node = startNode(0, context.offset, context.startLoc);
    if (location && node.loc) node.loc.source = source;
    node.body = parseResource(tokenizer);
    if (options.onCacheKey) node.cacheKey = options.onCacheKey(source);
    if (context.currentType !== 13) emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, source[context.offset] || "");
    endNode(node, tokenizer.currentOffset(), tokenizer.currentPosition());
    return node;
  }
  return { parse: parse2 };
}
function getTokenCaption(token) {
  if (token.type === 13) return "EOF";
  const name = (token.value || "").replace(/\r?\n/gu, "\\n");
  return name.length > 10 ? name.slice(0, 9) + "\u2026" : name;
}
function createTransformer(ast, options = {}) {
  const _context = {
    ast,
    helpers: /* @__PURE__ */ new Set()
  };
  const context = () => _context;
  const helper = (name) => {
    _context.helpers.add(name);
    return name;
  };
  return {
    context,
    helper
  };
}
function traverseNodes(nodes, transformer) {
  for (let i = 0; i < nodes.length; i++) traverseNode(nodes[i], transformer);
}
function traverseNode(node, transformer) {
  switch (node.type) {
    case 1:
      traverseNodes(node.cases, transformer);
      transformer.helper("plural");
      break;
    case 2:
      traverseNodes(node.items, transformer);
      break;
    case 6:
      traverseNode(node.key, transformer);
      transformer.helper("linked");
      transformer.helper("type");
      break;
    case 5:
      transformer.helper("interpolate");
      transformer.helper("list");
      break;
    case 4:
      transformer.helper("interpolate");
      transformer.helper("named");
  }
}
function transform(ast, options = {}) {
  const transformer = createTransformer(ast);
  transformer.helper("normalize");
  ast.body && traverseNode(ast.body, transformer);
  const context = transformer.context();
  ast.helpers = Array.from(context.helpers);
}
function optimize(ast) {
  const body = ast.body;
  if (body.type === 2) optimizeMessageNode(body);
  else body.cases.forEach((c) => optimizeMessageNode(c));
  return ast;
}
function optimizeMessageNode(message) {
  if (message.items.length === 1) {
    const item = message.items[0];
    if (item.type === 3 || item.type === 9) {
      message.static = item.value;
      delete item.value;
    }
  } else {
    const values = [];
    for (let i = 0; i < message.items.length; i++) {
      const item = message.items[i];
      if (!(item.type === 3 || item.type === 9)) break;
      if (item.value == null) break;
      values.push(item.value);
    }
    if (values.length === message.items.length) {
      message.static = join(values);
      for (let i = 0; i < message.items.length; i++) {
        const item = message.items[i];
        if (item.type === 3 || item.type === 9) delete item.value;
      }
    }
  }
}
function minify(node) {
  node.t = node.type;
  switch (node.type) {
    case 0: {
      const resource = node;
      minify(resource.body);
      resource.b = resource.body;
      delete resource.body;
      break;
    }
    case 1: {
      const plural = node;
      const cases = plural.cases;
      for (let i = 0; i < cases.length; i++) minify(cases[i]);
      plural.c = cases;
      delete plural.cases;
      break;
    }
    case 2: {
      const message = node;
      const items = message.items;
      for (let i = 0; i < items.length; i++) minify(items[i]);
      message.i = items;
      delete message.items;
      if (message.static) {
        message.s = message.static;
        delete message.static;
      }
      break;
    }
    case 3:
    case 9:
    case 8:
    case 7: {
      const valueNode = node;
      if (valueNode.value) {
        valueNode.v = valueNode.value;
        delete valueNode.value;
      }
      break;
    }
    case 6: {
      const linked = node;
      minify(linked.key);
      linked.k = linked.key;
      delete linked.key;
      if (linked.modifier) {
        minify(linked.modifier);
        linked.m = linked.modifier;
        delete linked.modifier;
      }
      break;
    }
    case 5: {
      const list = node;
      list.i = list.index;
      delete list.index;
      break;
    }
    case 4: {
      const named = node;
      named.k = named.key;
      delete named.key;
      break;
    }
  }
  delete node.type;
}
function createCodeGenerator(ast, options) {
  const { filename, breakLineCode, needIndent: _needIndent } = options;
  const location = options.location !== false;
  const _context = {
    filename,
    code: "",
    column: 1,
    line: 1,
    offset: 0,
    map: void 0,
    breakLineCode,
    needIndent: _needIndent,
    indentLevel: 0
  };
  if (location && ast.loc) _context.source = ast.loc.source;
  const context = () => _context;
  function push(code, node) {
    _context.code += code;
  }
  function _newline(n, withBreakLine = true) {
    const _breakLineCode = withBreakLine ? breakLineCode : "";
    push(_needIndent ? _breakLineCode + `  `.repeat(n) : _breakLineCode);
  }
  function indent(withNewLine = true) {
    const level = ++_context.indentLevel;
    withNewLine && _newline(level);
  }
  function deindent(withNewLine = true) {
    const level = --_context.indentLevel;
    withNewLine && _newline(level);
  }
  function newline() {
    _newline(_context.indentLevel);
  }
  const helper = (key) => `_${key}`;
  const needIndent = () => _context.needIndent;
  return {
    context,
    push,
    indent,
    deindent,
    newline,
    helper,
    needIndent
  };
}
function generateLinkedNode(generator, node) {
  const { helper } = generator;
  generator.push(`${helper("linked")}(`);
  generateNode(generator, node.key);
  if (node.modifier) {
    generator.push(`, `);
    generateNode(generator, node.modifier);
    generator.push(`, _type`);
  } else generator.push(`, undefined, _type`);
  generator.push(`)`);
}
function generateMessageNode(generator, node) {
  const { helper, needIndent } = generator;
  generator.push(`${helper("normalize")}([`);
  generator.indent(needIndent());
  const length = node.items.length;
  for (let i = 0; i < length; i++) {
    generateNode(generator, node.items[i]);
    if (i === length - 1) break;
    generator.push(", ");
  }
  generator.deindent(needIndent());
  generator.push("])");
}
function generatePluralNode(generator, node) {
  const { helper, needIndent } = generator;
  if (node.cases.length > 1) {
    generator.push(`${helper("plural")}([`);
    generator.indent(needIndent());
    const length = node.cases.length;
    for (let i = 0; i < length; i++) {
      generateNode(generator, node.cases[i]);
      if (i === length - 1) break;
      generator.push(", ");
    }
    generator.deindent(needIndent());
    generator.push(`])`);
  }
}
function generateResource(generator, node) {
  if (node.body) generateNode(generator, node.body);
  else generator.push("null");
}
function generateNode(generator, node) {
  const { helper } = generator;
  switch (node.type) {
    case 0:
      generateResource(generator, node);
      break;
    case 1:
      generatePluralNode(generator, node);
      break;
    case 2:
      generateMessageNode(generator, node);
      break;
    case 6:
      generateLinkedNode(generator, node);
      break;
    case 8:
      generator.push(JSON.stringify(node.value), node);
      break;
    case 7:
      generator.push(JSON.stringify(node.value), node);
      break;
    case 5:
      generator.push(`${helper("interpolate")}(${helper("list")}(${node.index}))`, node);
      break;
    case 4:
      generator.push(`${helper("interpolate")}(${helper("named")}(${JSON.stringify(node.key)}))`, node);
      break;
    case 9:
      generator.push(JSON.stringify(node.value), node);
      break;
    case 3:
      generator.push(JSON.stringify(node.value), node);
  }
}
var generate = (ast, options = {}) => {
  const mode = isString(options.mode) ? options.mode : "normal";
  const filename = isString(options.filename) ? options.filename : "message.intl";
  options.sourceMap;
  const breakLineCode = options.breakLineCode != null ? options.breakLineCode : mode === "arrow" ? ";" : "\n";
  const needIndent = options.needIndent ? options.needIndent : mode !== "arrow";
  const helpers = ast.helpers || [];
  const generator = createCodeGenerator(ast, {
    filename,
    breakLineCode,
    needIndent
  });
  generator.push(mode === "normal" ? `function __msg__ (ctx) {` : `(ctx) => {`);
  generator.indent(needIndent);
  if (helpers.length > 0) {
    generator.push(`const { ${join(helpers.map((s) => `${s}: _${s}`), ", ")} } = ctx`);
    generator.newline();
  }
  generator.push(`return `);
  generateNode(generator, ast);
  generator.deindent(needIndent);
  generator.push(`}`);
  delete ast.helpers;
  const { code, map } = generator.context();
  return {
    ast,
    code,
    map: map ? map.toJSON() : void 0
  };
};
function baseCompile$1(source, options = {}) {
  const assignedOptions = assign({}, options);
  const jit = !!assignedOptions.jit;
  const enalbeMinify = !!assignedOptions.minify;
  const enambeOptimize = assignedOptions.optimize == null ? true : assignedOptions.optimize;
  const ast = createParser(assignedOptions).parse(source);
  if (!jit) {
    transform(ast, assignedOptions);
    return generate(ast, assignedOptions);
  } else {
    enambeOptimize && optimize(ast);
    enalbeMinify && minify(ast);
    return {
      ast,
      code: ""
    };
  }
}
/*!
* core-base v11.4.16
* (c) 2026 kazuya kawaguchi
* Released under the MIT License.
*/
function isMessageAST(val) {
  return isObject(val) && resolveType(val) === 0 && (hasOwn(val, "b") || hasOwn(val, "body"));
}
var PROPS_BODY = ["b", "body"];
function resolveBody(node) {
  return resolveProps(node, PROPS_BODY);
}
var PROPS_CASES = ["c", "cases"];
function resolveCases(node) {
  return resolveProps(node, PROPS_CASES, []);
}
var PROPS_STATIC = ["s", "static"];
function resolveStatic(node) {
  return resolveProps(node, PROPS_STATIC);
}
var PROPS_ITEMS = ["i", "items"];
function resolveItems(node) {
  return resolveProps(node, PROPS_ITEMS, []);
}
var PROPS_TYPE = ["t", "type"];
function resolveType(node) {
  return resolveProps(node, PROPS_TYPE);
}
var PROPS_VALUE = ["v", "value"];
function resolveValue$1(node, type) {
  const resolved = resolveProps(node, PROPS_VALUE);
  if (resolved != null) return resolved;
  else throw createUnhandleNodeError(type);
}
var PROPS_MODIFIER = ["m", "modifier"];
function resolveLinkedModifier(node) {
  return resolveProps(node, PROPS_MODIFIER);
}
var PROPS_KEY = ["k", "key"];
function resolveLinkedKey(node) {
  const resolved = resolveProps(node, PROPS_KEY);
  if (resolved) return resolved;
  else throw createUnhandleNodeError(6);
}
function resolveProps(node, props, defaultValue) {
  for (let i = 0; i < props.length; i++) {
    const prop = props[i];
    if (hasOwn(node, prop) && node[prop] != null) return node[prop];
  }
  return defaultValue;
}
var AST_NODE_PROPS_KEYS = [
  ...PROPS_BODY,
  ...PROPS_CASES,
  ...PROPS_STATIC,
  ...PROPS_ITEMS,
  ...PROPS_KEY,
  ...PROPS_MODIFIER,
  ...PROPS_VALUE,
  ...PROPS_TYPE
];
function createUnhandleNodeError(type) {
  return /* @__PURE__ */ new Error(`unhandled node type: ${type}`);
}
function format(ast) {
  const msg = (ctx) => formatParts(ctx, ast);
  return msg;
}
function formatParts(ctx, ast) {
  const body = resolveBody(ast);
  if (body == null) throw createUnhandleNodeError(0);
  if (resolveType(body) === 1) {
    const cases = resolveCases(body);
    return ctx.plural(cases.reduce((messages, c) => [...messages, formatMessageParts(ctx, c)], []));
  } else return formatMessageParts(ctx, body);
}
function formatMessageParts(ctx, node) {
  const static_ = resolveStatic(node);
  if (static_ != null) return ctx.type === "text" ? static_ : ctx.normalize([static_]);
  else {
    const messages = resolveItems(node).reduce((acm, c) => [...acm, formatMessagePart(ctx, c)], []);
    return ctx.normalize(messages);
  }
}
function formatMessagePart(ctx, node) {
  const type = resolveType(node);
  switch (type) {
    case 3:
      return resolveValue$1(node, type);
    case 9:
      return resolveValue$1(node, type);
    case 4: {
      const named = node;
      if (hasOwn(named, "k") && named.k) return ctx.interpolate(ctx.named(named.k));
      if (hasOwn(named, "key") && named.key) return ctx.interpolate(ctx.named(named.key));
      throw createUnhandleNodeError(type);
    }
    case 5: {
      const list = node;
      if (hasOwn(list, "i") && isNumber(list.i)) return ctx.interpolate(ctx.list(list.i));
      if (hasOwn(list, "index") && isNumber(list.index)) return ctx.interpolate(ctx.list(list.index));
      throw createUnhandleNodeError(type);
    }
    case 6: {
      const linked = node;
      const modifier = resolveLinkedModifier(linked);
      const key = resolveLinkedKey(linked);
      return ctx.linked(formatMessagePart(ctx, key), modifier ? formatMessagePart(ctx, modifier) : void 0, ctx.type);
    }
    case 7:
      return resolveValue$1(node, type);
    case 8:
      return resolveValue$1(node, type);
    default:
      throw new Error(`unhandled node on format message part: ${type}`);
  }
}
var defaultOnCacheKey = (message) => message;
var compileCache = create();
function baseCompile(message, options = {}) {
  let detectError = false;
  const onError = options.onError || defaultOnError;
  options.onError = (err) => {
    detectError = true;
    onError(err);
  };
  return {
    ...baseCompile$1(message, options),
    detectError
  };
}
// @__NO_SIDE_EFFECTS__
function compile(message, context) {
  if (isString(message)) {
    isBoolean(context.warnHtmlMessage) && context.warnHtmlMessage;
    const cacheKey = (context.onCacheKey || defaultOnCacheKey)(message);
    const cached = compileCache[cacheKey];
    if (cached) return cached;
    const { ast, detectError } = baseCompile(message, {
      ...context,
      location: false,
      jit: true
    });
    const msg = format(ast);
    return !detectError ? compileCache[cacheKey] = msg : msg;
  } else {
    if (!isMessageAST(message)) return (() => message);
    const cacheKey = message.cacheKey;
    if (cacheKey) {
      const cached = compileCache[cacheKey];
      if (cached) return cached;
      return compileCache[cacheKey] = format(message);
    } else return format(message);
  }
}
var CoreErrorCodes = {
  INVALID_ARGUMENT: 17,
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
};
function createCoreError(code) {
  return createCompileError(code, null, void 0);
}
function getLocale(context, options) {
  return options.locale != null ? resolveLocale(options.locale) : resolveLocale(context.locale);
}
var _resolveLocale;
function resolveLocale(locale) {
  if (isString(locale)) return locale;
  else if (isFunction(locale)) {
    if (locale.resolvedOnce && _resolveLocale != null) return _resolveLocale;
    else if (locale.constructor.name === "Function") {
      const resolve = locale();
      if (isPromise(resolve)) throw createCoreError(CoreErrorCodes.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return _resolveLocale = resolve;
    } else throw createCoreError(CoreErrorCodes.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else throw createCoreError(CoreErrorCodes.NOT_SUPPORT_LOCALE_TYPE);
}
function fallbackWithSimple(ctx, fallback, start) {
  return [.../* @__PURE__ */ new Set([start, ...isArray(fallback) ? fallback : isObject(fallback) ? Object.keys(fallback).filter((locale) => locale !== "default") : isString(fallback) ? [fallback] : [start]])];
}
function fallbackWithLocaleChain(ctx, fallback, start) {
  const startLocale = isString(start) ? start : DEFAULT_LOCALE;
  const context = ctx;
  let chains;
  if (isObject(fallback)) {
    if (!context.__localeChainObjectCache) context.__localeChainObjectCache = /* @__PURE__ */ new WeakMap();
    chains = context.__localeChainObjectCache.get(fallback);
    if (!chains) {
      chains = /* @__PURE__ */ new Map();
      context.__localeChainObjectCache.set(fallback, chains);
    }
  } else {
    if (!context.__localeChainCache) context.__localeChainCache = /* @__PURE__ */ new Map();
    chains = context.__localeChainCache.get(fallback);
    if (!chains) {
      chains = /* @__PURE__ */ new Map();
      context.__localeChainCache.set(fallback, chains);
    }
  }
  const cached = chains.get(startLocale);
  if (cached) return cached;
  const chain = [];
  let block = [start];
  while (isArray(block)) block = appendBlockToChain(chain, block, fallback);
  const defaults = isArray(fallback) || !isPlainObject(fallback) ? fallback : fallback["default"] ? fallback["default"] : null;
  block = isString(defaults) ? [defaults] : defaults;
  if (isArray(block)) appendBlockToChain(chain, block, false);
  chains.set(startLocale, chain);
  return chain;
}
function appendBlockToChain(chain, block, blocks) {
  let follow = true;
  for (let i = 0; i < block.length && isBoolean(follow); i++) {
    const locale = block[i];
    if (isString(locale)) follow = appendLocaleToChain(chain, block[i], blocks);
  }
  return follow;
}
function appendLocaleToChain(chain, locale, blocks) {
  let follow;
  const tokens = locale.split("-");
  do {
    follow = appendItemToChain(chain, tokens.join("-"), blocks);
    tokens.splice(-1, 1);
  } while (tokens.length && follow === true);
  return follow;
}
function appendItemToChain(chain, target, blocks) {
  let follow = false;
  if (!chain.includes(target)) {
    follow = true;
    if (target) {
      follow = target[target.length - 1] !== "!";
      const locale = target.replace(/!/g, "");
      chain.push(locale);
      if ((isArray(blocks) || isPlainObject(blocks)) && blocks[locale]) follow = blocks[locale];
    }
  }
  return follow;
}
var pathStateMachine = [];
pathStateMachine[0] = {
  ["w"]: [0],
  ["i"]: [3, 0],
  ["["]: [4],
  ["o"]: [7]
};
pathStateMachine[1] = {
  ["w"]: [1],
  ["."]: [2],
  ["["]: [4],
  ["o"]: [7]
};
pathStateMachine[2] = {
  ["w"]: [2],
  ["i"]: [3, 0],
  ["0"]: [3, 0]
};
pathStateMachine[3] = {
  ["i"]: [3, 0],
  ["0"]: [3, 0],
  ["w"]: [1, 1],
  ["."]: [2, 1],
  ["["]: [4, 1],
  ["o"]: [7, 1]
};
pathStateMachine[4] = {
  ["'"]: [5, 0],
  ['"']: [6, 0],
  ["["]: [4, 2],
  ["]"]: [1, 3],
  ["o"]: 8,
  ["l"]: [4, 0]
};
pathStateMachine[5] = {
  ["'"]: [4, 0],
  ["o"]: 8,
  ["l"]: [5, 0]
};
pathStateMachine[6] = {
  ['"']: [4, 0],
  ["o"]: 8,
  ["l"]: [6, 0]
};
var literalValueRE = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function isLiteral(exp) {
  return literalValueRE.test(exp);
}
function stripQuotes(str) {
  const a = str.charCodeAt(0);
  return a === str.charCodeAt(str.length - 1) && (a === 34 || a === 39) ? str.slice(1, -1) : str;
}
function getPathCharType(ch) {
  if (ch === void 0 || ch === null) return "o";
  switch (ch.charCodeAt(0)) {
    case 91:
    case 93:
    case 46:
    case 34:
    case 39:
      return ch;
    case 95:
    case 36:
    case 45:
      return "i";
    case 9:
    case 10:
    case 13:
    case 160:
    case 65279:
    case 8232:
    case 8233:
      return "w";
  }
  return "i";
}
function formatSubPath(path) {
  const trimmed = path.trim();
  if (path.charAt(0) === "0" && isNaN(parseInt(path))) return false;
  return isLiteral(trimmed) ? stripQuotes(trimmed) : "*" + trimmed;
}
function parse(path) {
  const keys = [];
  let index = -1;
  let mode = 0;
  let subPathDepth = 0;
  let c;
  let key;
  let newChar;
  let type;
  let transition;
  let action;
  let typeMap;
  const actions = [];
  actions[0] = () => {
    if (key === void 0) key = newChar;
    else key += newChar;
  };
  actions[1] = () => {
    if (key !== void 0) {
      keys.push(key);
      key = void 0;
    }
  };
  actions[2] = () => {
    actions[0]();
    subPathDepth++;
  };
  actions[3] = () => {
    if (subPathDepth > 0) {
      subPathDepth--;
      mode = 4;
      actions[0]();
    } else {
      subPathDepth = 0;
      if (key === void 0) return false;
      key = formatSubPath(key);
      if (key === false) return false;
      else actions[1]();
    }
  };
  function maybeUnescapeQuote() {
    const nextChar = path[index + 1];
    if (mode === 5 && nextChar === "'" || mode === 6 && nextChar === '"') {
      index++;
      newChar = "\\" + nextChar;
      actions[0]();
      return true;
    }
  }
  while (mode !== null) {
    index++;
    c = path[index];
    if (c === "\\" && maybeUnescapeQuote()) continue;
    type = getPathCharType(c);
    typeMap = pathStateMachine[mode];
    transition = typeMap[type] || typeMap["l"] || 8;
    if (transition === 8) return;
    mode = transition[0];
    if (transition[1] !== void 0) {
      action = actions[transition[1]];
      if (action) {
        newChar = c;
        if (action() === false) return;
      }
    }
    if (mode === 7) return keys;
  }
}
var cache = /* @__PURE__ */ new Map();
function resolveWithKeyValue(obj, path) {
  return isObject(obj) ? getOwn(obj, path) : null;
}
function resolveValue(obj, path) {
  if (!isObject(obj)) return null;
  let hit = cache.get(path);
  if (!hit) {
    hit = parse(path);
    if (hit) cache.set(path, hit);
  }
  if (!hit) return null;
  const len = hit.length;
  let last = obj;
  let i = 0;
  while (i < len) {
    const key = hit[i];
    if (AST_NODE_PROPS_KEYS.includes(key) && isMessageAST(last)) return null;
    if (!isObject(last)) return null;
    if (!hasOwn(last, key)) return null;
    const val = last[key];
    if (val === void 0) return null;
    if (isFunction(last)) return null;
    last = val;
    i++;
  }
  return last;
}
var VERSION$1 = "11.4.16";
var DEFAULT_LOCALE = "en-US";
var capitalize = (str) => `${str.charAt(0).toLocaleUpperCase()}${str.substr(1)}`;
function getDefaultLinkedModifiers() {
  return {
    upper: (val, type) => {
      return type === "text" && isString(val) ? val.toUpperCase() : type === "vnode" && isObject(val) && "__v_isVNode" in val ? val.children.toUpperCase() : val;
    },
    lower: (val, type) => {
      return type === "text" && isString(val) ? val.toLowerCase() : type === "vnode" && isObject(val) && "__v_isVNode" in val ? val.children.toLowerCase() : val;
    },
    capitalize: (val, type) => {
      return type === "text" && isString(val) ? capitalize(val) : type === "vnode" && isObject(val) && "__v_isVNode" in val ? capitalize(val.children) : val;
    }
  };
}
var _compiler;
function registerMessageCompiler(compiler) {
  _compiler = compiler;
}
var _resolver;
function registerMessageResolver(resolver) {
  _resolver = resolver;
}
var _fallbacker;
function registerLocaleFallbacker(fallbacker) {
  _fallbacker = fallbacker;
}
var _fallbackContext = null;
var setFallbackContext = (context) => {
  _fallbackContext = context;
};
var getFallbackContext = () => _fallbackContext;
var _cid = 0;
function createCoreContext(options = {}) {
  const onWarn = isFunction(options.onWarn) ? options.onWarn : warn;
  const version = isString(options.version) ? options.version : VERSION$1;
  const locale = isString(options.locale) || isFunction(options.locale) ? options.locale : DEFAULT_LOCALE;
  const _locale = isFunction(locale) ? DEFAULT_LOCALE : locale;
  const fallbackLocale = isArray(options.fallbackLocale) || isPlainObject(options.fallbackLocale) || isString(options.fallbackLocale) || options.fallbackLocale === false ? options.fallbackLocale : _locale;
  const messages = isPlainObject(options.messages) ? options.messages : createResources(_locale);
  const datetimeFormats = isPlainObject(options.datetimeFormats) ? options.datetimeFormats : createResources(_locale);
  const numberFormats = isPlainObject(options.numberFormats) ? options.numberFormats : createResources(_locale);
  const modifiers = assign(create(), options.modifiers, getDefaultLinkedModifiers());
  const pluralRules = options.pluralRules || create();
  const missing = isFunction(options.missing) ? options.missing : null;
  const missingWarn = isBoolean(options.missingWarn) || isRegExp(options.missingWarn) ? options.missingWarn : true;
  const fallbackWarn = isBoolean(options.fallbackWarn) || isRegExp(options.fallbackWarn) ? options.fallbackWarn : true;
  const fallbackFormat = !!options.fallbackFormat;
  const unresolving = !!options.unresolving;
  const postTranslation = isFunction(options.postTranslation) ? options.postTranslation : null;
  const processor = isPlainObject(options.processor) ? options.processor : null;
  const warnHtmlMessage = isBoolean(options.warnHtmlMessage) ? options.warnHtmlMessage : true;
  const escapeParameter = !!options.escapeParameter;
  const messageCompiler = isFunction(options.messageCompiler) ? options.messageCompiler : _compiler;
  const messageResolver = isFunction(options.messageResolver) ? options.messageResolver : _resolver || resolveWithKeyValue;
  const localeFallbacker = isFunction(options.localeFallbacker) ? options.localeFallbacker : _fallbacker || fallbackWithSimple;
  const fallbackContext = isObject(options.fallbackContext) ? options.fallbackContext : void 0;
  const internalOptions = options;
  const __datetimeFormatters = isObject(internalOptions.__datetimeFormatters) ? internalOptions.__datetimeFormatters : /* @__PURE__ */ new Map();
  const __numberFormatters = isObject(internalOptions.__numberFormatters) ? internalOptions.__numberFormatters : /* @__PURE__ */ new Map();
  const __meta = isObject(internalOptions.__meta) ? internalOptions.__meta : {};
  _cid++;
  const context = {
    version,
    cid: _cid,
    locale,
    fallbackLocale,
    messages,
    modifiers,
    pluralRules,
    missing,
    missingWarn,
    fallbackWarn,
    fallbackFormat,
    unresolving,
    postTranslation,
    processor,
    warnHtmlMessage,
    escapeParameter,
    messageCompiler,
    messageResolver,
    localeFallbacker,
    fallbackContext,
    onWarn,
    __meta
  };
  context.datetimeFormats = datetimeFormats;
  context.numberFormats = numberFormats;
  context.__datetimeFormatters = __datetimeFormatters;
  context.__numberFormatters = __numberFormatters;
  return context;
}
var createResources = (locale) => ({ [locale]: create() });
function handleMissing(context, key, locale, missingWarn, type) {
  const { missing, onWarn } = context;
  if (missing !== null) {
    const ret = missing(context, locale, key, type);
    return isString(ret) ? ret : key;
  } else return key;
}
function invalidateLocaleChainCache(ctx, fallback) {
  const context = ctx;
  if (isObject(fallback)) context.__localeChainObjectCache?.delete(fallback);
  else context.__localeChainCache?.delete(fallback);
}
function updateFallbackLocale(ctx, locale, fallback) {
  invalidateLocaleChainCache(ctx, fallback);
  if (ctx.fallbackContext) invalidateLocaleChainCache(ctx.fallbackContext, fallback);
  ctx.localeFallbacker(ctx, fallback, locale);
}
function isAlmostSameLocale(locale, compareLocale) {
  if (locale === compareLocale) return false;
  return locale.split("-")[0] === compareLocale.split("-")[0];
}
function isImplicitFallback(targetLocale, locales) {
  const index = locales.indexOf(targetLocale);
  if (index === -1) return false;
  for (let i = index + 1; i < locales.length; i++) if (isAlmostSameLocale(targetLocale, locales[i])) return true;
  return false;
}
function resolveFormatLocale(context, key, locale, formats, missingWarn, fallbackWarn, type) {
  const { fallbackLocale, localeFallbacker, onWarn } = context;
  const locales = localeFallbacker(context, fallbackLocale, locale);
  for (let i = 0; i < locales.length; i++) {
    const targetLocale = locales[i];
    if (isPlainObject(getOwn(getOwn(formats, targetLocale) || {}, key)) && isString(targetLocale)) return targetLocale;
    handleMissing(context, key, targetLocale, missingWarn, type);
  }
  return null;
}
function getFormatterCacheKey(locale, key, overrides) {
  let id = `${locale}__${key}`;
  if (isPlainObject(overrides) && !isEmptyObject(overrides)) id = `${id}__${JSON.stringify(overrides)}`;
  return id;
}
function clearFormatCache(formatters, locale, format2) {
  for (const key in format2) {
    const prefix = `${locale}__${key}`;
    for (const id of formatters.keys()) if (id === prefix || id.startsWith(`${prefix}__`)) formatters.delete(id);
  }
}
function parseFormatArgs(args, options, initialOverrides, optionsKeys) {
  const [, arg2, arg3, arg4] = args;
  let overrides = initialOverrides;
  if (isString(arg2)) options.key = arg2;
  else if (isPlainObject(arg2)) Object.keys(arg2).forEach((key) => {
    if (optionsKeys.includes(key)) overrides[key] = arg2[key];
    else options[key] = arg2[key];
  });
  if (isString(arg3)) options.locale = arg3;
  else if (isPlainObject(arg3)) overrides = arg3;
  if (isPlainObject(arg4)) overrides = arg4;
  return overrides;
}
function datetime(context, ...args) {
  const { datetimeFormats, unresolving, onWarn } = context;
  const { __datetimeFormatters } = context;
  if (!isString(args[0]) && !isDate(args[0]) && !isNumber(args[0])) return "";
  const [key, value, options, overrides] = parseDateTimeArgs(...args);
  const missingWarn = isBoolean(options.missingWarn) ? options.missingWarn : context.missingWarn;
  const fallbackWarn = isBoolean(options.fallbackWarn) ? options.fallbackWarn : context.fallbackWarn;
  const part = !!options.part;
  const locale = getLocale(context, options);
  if (!isString(key) || key === "") {
    const formatter2 = new Intl.DateTimeFormat(locale.replace(/!/g, ""), overrides);
    return !part ? formatter2.format(value) : formatter2.formatToParts(value);
  }
  const targetLocale = resolveFormatLocale(context, key, locale, datetimeFormats, missingWarn, fallbackWarn, "datetime format");
  if (!isString(targetLocale)) return unresolving ? -1 : key;
  const format2 = datetimeFormats[targetLocale][key];
  const id = getFormatterCacheKey(targetLocale, key, overrides);
  let formatter = __datetimeFormatters.get(id);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(targetLocale, assign({}, format2, overrides));
    __datetimeFormatters.set(id, formatter);
  }
  return !part ? formatter.format(value) : formatter.formatToParts(value);
}
var DATETIME_FORMAT_OPTIONS_KEYS = [
  "localeMatcher",
  "weekday",
  "era",
  "year",
  "month",
  "day",
  "hour",
  "minute",
  "second",
  "timeZoneName",
  "formatMatcher",
  "hour12",
  "timeZone",
  "dateStyle",
  "timeStyle",
  "calendar",
  "dayPeriod",
  "numberingSystem",
  "hourCycle",
  "fractionalSecondDigits"
];
function parseDateTimeArgs(...args) {
  const [arg1] = args;
  const options = create();
  const initialOverrides = create();
  let value;
  if (isString(arg1)) {
    const matches = arg1.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!matches) throw createCoreError(CoreErrorCodes.INVALID_ISO_DATE_ARGUMENT);
    const dateTime = matches[3] ? matches[3].trim().startsWith("T") ? `${matches[1].trim()}${matches[3].trim()}` : `${matches[1].trim()}T${matches[3].trim()}` : matches[1].trim();
    value = new Date(dateTime);
    try {
      value.toISOString();
    } catch {
      throw createCoreError(CoreErrorCodes.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (isDate(arg1)) {
    if (isNaN(arg1.getTime())) throw createCoreError(CoreErrorCodes.INVALID_DATE_ARGUMENT);
    value = arg1;
  } else if (isNumber(arg1)) value = arg1;
  else throw createCoreError(CoreErrorCodes.INVALID_ARGUMENT);
  const overrides = parseFormatArgs(args, options, initialOverrides, DATETIME_FORMAT_OPTIONS_KEYS);
  return [
    options.key || "",
    value,
    options,
    overrides
  ];
}
function clearDateTimeFormat(ctx, locale, format2) {
  clearFormatCache(ctx.__datetimeFormatters, locale, format2);
}
function number(context, ...args) {
  const { numberFormats, unresolving, onWarn } = context;
  const { __numberFormatters } = context;
  if (!isNumber(args[0])) return "";
  const [key, value, options, overrides] = parseNumberArgs(...args);
  const missingWarn = isBoolean(options.missingWarn) ? options.missingWarn : context.missingWarn;
  const fallbackWarn = isBoolean(options.fallbackWarn) ? options.fallbackWarn : context.fallbackWarn;
  const part = !!options.part;
  const locale = getLocale(context, options);
  if (!isString(key) || key === "") {
    const formatter2 = new Intl.NumberFormat(locale.replace(/!/g, ""), overrides);
    return !part ? formatter2.format(value) : formatter2.formatToParts(value);
  }
  const targetLocale = resolveFormatLocale(context, key, locale, numberFormats, missingWarn, fallbackWarn, "number format");
  if (!isString(targetLocale)) return unresolving ? -1 : key;
  const format2 = numberFormats[targetLocale][key];
  const id = getFormatterCacheKey(targetLocale, key, overrides);
  let formatter = __numberFormatters.get(id);
  if (!formatter) {
    formatter = new Intl.NumberFormat(targetLocale, assign({}, format2, overrides));
    __numberFormatters.set(id, formatter);
  }
  return !part ? formatter.format(value) : formatter.formatToParts(value);
}
var NUMBER_FORMAT_OPTIONS_KEYS = [
  "localeMatcher",
  "style",
  "currency",
  "currencyDisplay",
  "currencySign",
  "useGrouping",
  "minimumIntegerDigits",
  "minimumFractionDigits",
  "maximumFractionDigits",
  "minimumSignificantDigits",
  "maximumSignificantDigits",
  "compactDisplay",
  "notation",
  "signDisplay",
  "unit",
  "unitDisplay",
  "roundingMode",
  "roundingPriority",
  "roundingIncrement",
  "trailingZeroDisplay"
];
function parseNumberArgs(...args) {
  const [arg1] = args;
  const options = create();
  const initialOverrides = create();
  if (!isNumber(arg1)) throw createCoreError(CoreErrorCodes.INVALID_ARGUMENT);
  const value = arg1;
  const overrides = parseFormatArgs(args, options, initialOverrides, NUMBER_FORMAT_OPTIONS_KEYS);
  return [
    options.key || "",
    value,
    options,
    overrides
  ];
}
function clearNumberFormat(ctx, locale, format2) {
  clearFormatCache(ctx.__numberFormatters, locale, format2);
}
var DEFAULT_MODIFIER = (str) => str;
var DEFAULT_MESSAGE = (ctx) => "";
var DEFAULT_MESSAGE_DATA_TYPE = "text";
var DEFAULT_NORMALIZE = (values) => values.length === 0 ? "" : join(values);
var DEFAULT_INTERPOLATE = toDisplayString$1;
function pluralDefault(choice, choicesLength) {
  choice = Math.abs(choice);
  if (choicesLength === 2) return choice === 1 ? 0 : 1;
  return Math.min(choice, 2);
}
function getPluralIndex(options) {
  const index = isNumber(options.pluralIndex) ? options.pluralIndex : -1;
  return isNumber(options.named?.count) ? options.named.count : isNumber(options.named?.n) ? options.named.n : index;
}
function createMessageContext(options = {}) {
  const locale = options.locale;
  const pluralIndex = getPluralIndex(options);
  const pluralRule = isString(locale) && options.pluralRules && isFunction(getOwn(options.pluralRules, locale)) ? options.pluralRules[locale] : pluralDefault;
  const orgPluralRule = pluralRule === pluralDefault ? void 0 : pluralDefault;
  const plural = (messages) => messages[pluralRule(pluralIndex, messages.length, orgPluralRule)];
  const _list = options.list || [];
  const list = (index) => _list[index];
  const _named = options.named || create();
  const hasPluralIndex = isNumber(options.pluralIndex);
  const named = (key) => {
    const value = isObjectPrototypeKey(key) ? getOwn(_named, key) : _named[key];
    return hasPluralIndex && !value && (key === "count" || key === "n") ? options.pluralIndex : value;
  };
  function message(key, useLinked) {
    const msg = isFunction(options.messages) ? options.messages(key, !!useLinked) : isObject(options.messages) ? options.messages[key] : false;
    return !msg ? options.parent ? options.parent.message(key) : DEFAULT_MESSAGE : msg;
  }
  const _modifier = (name) => options.modifiers ? getOwn(options.modifiers, name) : DEFAULT_MODIFIER;
  const normalize = isFunction(options.processor?.normalize) ? options.processor.normalize : DEFAULT_NORMALIZE;
  const interpolate = isFunction(options.processor?.interpolate) ? options.processor.interpolate : DEFAULT_INTERPOLATE;
  const type = isString(options.processor?.type) ? options.processor.type : DEFAULT_MESSAGE_DATA_TYPE;
  const linked = (key, ...args) => {
    const [arg1, arg2] = args;
    let type2 = "text";
    let modifier = "";
    if (args.length === 1) {
      if (isObject(arg1)) {
        modifier = arg1.modifier || modifier;
        type2 = arg1.type || type2;
      } else if (isString(arg1)) modifier = arg1 || modifier;
    } else if (args.length === 2) {
      if (isString(arg1)) modifier = arg1 || modifier;
      if (isString(arg2)) type2 = arg2 || type2;
    }
    const ret = message(key, true)(ctx);
    const resolved = ret === "" || ret === void 0 ? key : ret;
    const msg = type2 === "vnode" && isArray(resolved) && modifier ? resolved[0] : resolved;
    if (!modifier) return msg;
    const modify = _modifier(modifier);
    if (isFunction(modify)) return modify(msg, type2);
    return msg;
  };
  const ctx = {
    ["list"]: list,
    ["named"]: named,
    ["plural"]: plural,
    ["linked"]: linked,
    ["message"]: message,
    ["type"]: type,
    ["interpolate"]: interpolate,
    ["normalize"]: normalize,
    ["values"]: assign(create(), _list, _named, hasPluralIndex ? {
      count: named("count"),
      n: named("n")
    } : {})
  };
  return ctx;
}
var NOOP_MESSAGE_FUNCTION = () => "";
var isMessageFunction = (val) => isFunction(val);
var isMessageFormat = (val) => isString(val) || isMessageAST(val) || isMessageFunction(val);
function translate(context, ...args) {
  const { fallbackFormat, postTranslation, unresolving, messageCompiler, fallbackLocale, messages } = context;
  const [key, options] = parseTranslateArgs(...args);
  const missingWarn = isBoolean(options.missingWarn) ? options.missingWarn : context.missingWarn;
  const fallbackWarn = isBoolean(options.fallbackWarn) ? options.fallbackWarn : context.fallbackWarn;
  const escapeParameter = isBoolean(options.escapeParameter) ? options.escapeParameter : context.escapeParameter;
  const resolvedMessage = !!options.resolvedMessage;
  const defaultMsgOrKey = isString(options.default) || isBoolean(options.default) ? !isBoolean(options.default) ? options.default : !messageCompiler ? () => key : key : fallbackFormat ? !messageCompiler ? () => key : key : null;
  const enableDefaultMsg = fallbackFormat || defaultMsgOrKey != null && (isString(defaultMsgOrKey) || isFunction(defaultMsgOrKey));
  const locale = getLocale(context, options);
  escapeParameter && escapeParams(options);
  let [formatScope, targetLocale, message] = !resolvedMessage ? resolveMessageFormat(context, key, locale, fallbackLocale, fallbackWarn, missingWarn) : [
    key,
    locale,
    getOwn(messages, locale) || create()
  ];
  let format2 = formatScope;
  let cacheBaseKey = key;
  if (!resolvedMessage && !isMessageFormat(format2)) {
    if (enableDefaultMsg) {
      format2 = defaultMsgOrKey;
      cacheBaseKey = format2;
    }
  }
  if (!resolvedMessage && (!isMessageFormat(format2) || !isString(targetLocale))) return unresolving ? -1 : key;
  let occurred = false;
  const onError = () => {
    occurred = true;
  };
  const msg = !isMessageFunction(format2) ? compileMessageFormat(context, key, targetLocale, format2, cacheBaseKey, onError) : format2;
  if (occurred) return format2;
  const messaged = evaluateMessage(context, msg, createMessageContext(getMessageContextOptions(context, targetLocale, message, options)));
  let ret = postTranslation ? postTranslation(messaged, key) : messaged;
  if (escapeParameter && isString(ret)) ret = sanitizeTranslatedHtml(ret);
  return ret;
}
function escapeParams(options) {
  if (isArray(options.list)) options.list = options.list.map((item) => isString(item) ? escapeHtml(item) : item);
  if (isObject(options.named)) {
    const source = options.named;
    const named = create();
    for (const key of Object.keys(source)) {
      const value = source[key];
      named[key] = isString(value) ? escapeHtml(value) : value;
    }
    options.named = named;
  }
}
function resolveMessageFormat(context, key, locale, fallbackLocale, fallbackWarn, missingWarn) {
  const { messages, onWarn, messageResolver: resolveValue2, localeFallbacker } = context;
  const locales = localeFallbacker(context, fallbackLocale, locale);
  let message = create();
  let targetLocale;
  let format2 = null;
  const type = "translate";
  for (let i = 0; i < locales.length; i++) {
    targetLocale = locales[i];
    message = getOwn(messages, targetLocale) || create();
    if ((format2 = resolveValue2(message, key)) === null) format2 = getOwn(message, key);
    if (isMessageFormat(format2)) break;
    if (!isImplicitFallback(targetLocale, locales)) {
      const missingRet = handleMissing(context, key, targetLocale, missingWarn, type);
      if (missingRet !== key) format2 = missingRet;
    }
  }
  return [
    format2,
    targetLocale,
    message
  ];
}
function compileMessageFormat(context, key, targetLocale, format2, cacheBaseKey, onError) {
  const { messageCompiler, warnHtmlMessage } = context;
  if (isMessageFunction(format2)) {
    const msg2 = format2;
    msg2.locale = msg2.locale || targetLocale;
    msg2.key = msg2.key || key;
    return msg2;
  }
  if (messageCompiler == null) {
    const msg2 = (() => format2);
    msg2.locale = targetLocale;
    msg2.key = key;
    return msg2;
  }
  const msg = messageCompiler(format2, getCompileContext(context, targetLocale, cacheBaseKey, format2, warnHtmlMessage, onError));
  msg.locale = targetLocale;
  msg.key = key;
  msg.source = format2;
  return msg;
}
function evaluateMessage(context, msg, msgCtx) {
  return msg(msgCtx);
}
function parseTranslateArgs(...args) {
  const [arg1, arg2, arg3] = args;
  const options = create();
  if (!isString(arg1) && !isNumber(arg1) && !isMessageFunction(arg1) && !isMessageAST(arg1)) throw createCoreError(CoreErrorCodes.INVALID_ARGUMENT);
  const key = isNumber(arg1) ? String(arg1) : isMessageFunction(arg1) ? arg1 : arg1;
  if (isNumber(arg2)) options.plural = arg2;
  else if (isString(arg2)) options.default = arg2;
  else if (isPlainObject(arg2) && !isEmptyObject(arg2)) options.named = arg2;
  else if (isArray(arg2)) options.list = arg2;
  if (isNumber(arg3)) options.plural = arg3;
  else if (isString(arg3)) options.default = arg3;
  else if (isPlainObject(arg3)) assign(options, arg3);
  return [key, options];
}
function getCompileContext(context, locale, key, source, warnHtmlMessage, onError) {
  return {
    locale,
    key,
    warnHtmlMessage,
    onError: (err) => {
      onError && onError(err);
      throw err;
    },
    onCacheKey: (source2) => generateFormatCacheKey(locale, key, source2)
  };
}
function getMessageContextOptions(context, locale, message, options) {
  const { modifiers, pluralRules, messageResolver: resolveValue2, fallbackLocale, fallbackWarn, missingWarn, fallbackContext } = context;
  const resolveMessage = (key, useLinked) => {
    let val = resolveValue2(message, key);
    if (val == null && (fallbackContext || useLinked)) {
      const [format2, , message2] = resolveMessageFormat(fallbackContext || context, key, locale, fallbackLocale, fallbackWarn, missingWarn);
      val = format2 ?? resolveValue2(message2, key);
    }
    if (isString(val) || isMessageAST(val)) {
      let occurred = false;
      const onError = () => {
        occurred = true;
      };
      const msg = compileMessageFormat(context, key, locale, val, key, onError);
      return !occurred ? msg : NOOP_MESSAGE_FUNCTION;
    } else if (isMessageFunction(val)) return val;
    else return NOOP_MESSAGE_FUNCTION;
  };
  const ctxOptions = {
    locale,
    modifiers,
    pluralRules,
    messages: resolveMessage
  };
  if (context.processor) ctxOptions.processor = context.processor;
  if (options.list) ctxOptions.list = options.list;
  if (options.named) ctxOptions.named = options.named;
  if (isNumber(options.plural)) ctxOptions.pluralIndex = options.plural;
  return ctxOptions;
}
/*!
* vue-i18n v11.4.16
* (c) 2026 kazuya kawaguchi
* Released under the MIT License.
*/
var VERSION = "11.4.16";
var I18nErrorCodes = {
  UNEXPECTED_RETURN_TYPE: 24,
  INVALID_ARGUMENT: 25,
  MUST_BE_CALL_SETUP_TOP: 26,
  NOT_INSTALLED: 27,
  REQUIRED_VALUE: 28,
  INVALID_VALUE: 29,
  NOT_INSTALLED_WITH_PROVIDE: 31,
  UNEXPECTED_ERROR: 32,
  NOT_AVAILABLE_COMPOSITION_IN_LEGACY: 34
};
function createI18nError(code, ...args) {
  return createCompileError(code, null, void 0);
}
var TranslateVNodeSymbol = /* @__PURE__ */ makeSymbol("__translateVNode");
var DatetimePartsSymbol = /* @__PURE__ */ makeSymbol("__datetimeParts");
var NumberPartsSymbol = /* @__PURE__ */ makeSymbol("__numberParts");
var SetPluralRulesSymbol = makeSymbol("__setPluralRules");
var InejctWithOptionSymbol = /* @__PURE__ */ makeSymbol("__injectWithOption");
var DisposeSymbol = /* @__PURE__ */ makeSymbol("__dispose");
var mirroredCurrentInstance = null;
{
  const setters = getGlobalThis().__VUE_INSTANCE_SETTERS__;
  if (isArray(setters)) setters.push((instance) => {
    mirroredCurrentInstance = instance;
  });
}
function isUnsafeLocale(locale) {
  if (isObjectPrototypeKey(locale)) return true;
  return false;
}
function handleFlatJson(obj) {
  if (!isObject(obj)) return obj;
  if (isMessageAST(obj)) return obj;
  for (const key in obj) {
    if (!hasOwn(obj, key)) continue;
    if (!key.includes(".")) {
      if (isObject(obj[key])) handleFlatJson(obj[key]);
    } else {
      const subKeys = key.split(".");
      const lastIndex = subKeys.length - 1;
      let currentObj = obj;
      let hasStringValue = false;
      for (let i = 0; i < lastIndex; i++) {
        if (subKeys[i] === "__proto__") throw new Error(`unsafe key: ${subKeys[i]}`);
        if (!(subKeys[i] in currentObj)) currentObj[subKeys[i]] = create();
        if (!isObject(currentObj[subKeys[i]])) {
          hasStringValue = true;
          break;
        }
        if (isMessageAST(currentObj[subKeys[i]]) && (AST_NODE_PROPS_KEYS.includes(subKeys[i + 1]) || subKeys[i + 1] === "cacheKey")) {
          hasStringValue = true;
          break;
        }
        currentObj = currentObj[subKeys[i]];
      }
      if (!hasStringValue) {
        currentObj[subKeys[lastIndex]] = obj[key];
        delete obj[key];
      }
      const target = currentObj[subKeys[lastIndex]];
      if (isObject(target)) handleFlatJson(target);
    }
  }
  return obj;
}
function getLocaleMessages$1(locale, options) {
  const { messages, __i18n, messageResolver, flatJson } = options;
  const ret = isPlainObject(messages) ? messages : isArray(__i18n) ? create() : { [locale]: create() };
  if (isArray(__i18n)) __i18n.forEach((custom) => {
    if ("locale" in custom && "resource" in custom) {
      const { locale: locale2, resource } = custom;
      if (locale2) {
        if (isUnsafeLocale(locale2)) return;
        ret[locale2] = getOwn(ret, locale2) || create();
        deepCopy(resource, ret[locale2]);
      } else deepCopy(resource, ret);
    } else isString(custom) && deepCopy(JSON.parse(custom), ret);
  });
  if (messageResolver == null && flatJson) {
    for (const key in ret) if (hasOwn(ret, key)) handleFlatJson(ret[key]);
  }
  return ret;
}
function getComponentOptions(instance) {
  return instance.type;
}
function adjustI18nResources(gl, options, componentOptions) {
  let messages = isObject(options.messages) ? options.messages : create();
  if ("__i18nGlobal" in componentOptions) messages = getLocaleMessages$1(gl.locale.value, {
    messages,
    __i18n: componentOptions.__i18nGlobal
  });
  const locales = Object.keys(messages);
  if (locales.length) locales.forEach((locale) => {
    gl.mergeLocaleMessage(locale, messages[locale]);
  });
  if (isObject(options.datetimeFormats)) {
    const locales2 = Object.keys(options.datetimeFormats);
    if (locales2.length) locales2.forEach((locale) => {
      gl.mergeDateTimeFormat(locale, options.datetimeFormats[locale]);
    });
  }
  if (isObject(options.numberFormats)) {
    const locales2 = Object.keys(options.numberFormats);
    if (locales2.length) locales2.forEach((locale) => {
      gl.mergeNumberFormat(locale, options.numberFormats[locale]);
    });
  }
}
function createTextNode(key) {
  return createVNode(Text, null, key, 0);
}
function getCurrentInstance$1() {
  return mirroredCurrentInstance ?? getCurrentInstance();
}
var NOOP_RETURN_ARRAY = () => [];
var NOOP_RETURN_FALSE = () => false;
var composerID = 0;
function defineCoreMissingHandler(missing) {
  return ((ctx, locale, key, type) => {
    return missing(locale, key, getCurrentInstance$1() || void 0, type);
  });
}
function createComposer(options = {}) {
  const { __root, __injectWithOption } = options;
  const _isGlobal = __root === void 0;
  const flatJson = options.flatJson;
  const _ref = shallowRef;
  let _inheritLocale = isBoolean(options.inheritLocale) ? options.inheritLocale : true;
  const _locale = _ref(__root && _inheritLocale ? __root.locale.value : isString(options.locale) ? options.locale : DEFAULT_LOCALE);
  const _fallbackLocale = _ref(__root && _inheritLocale ? __root.fallbackLocale.value : isString(options.fallbackLocale) || isArray(options.fallbackLocale) || isPlainObject(options.fallbackLocale) || options.fallbackLocale === false ? options.fallbackLocale : _locale.value);
  const _messages = _ref(getLocaleMessages$1(_locale.value, options));
  const _datetimeFormats = _ref(isPlainObject(options.datetimeFormats) ? options.datetimeFormats : { [_locale.value]: {} });
  const _numberFormats = _ref(isPlainObject(options.numberFormats) ? options.numberFormats : { [_locale.value]: {} });
  let _missingWarn = __root ? __root.missingWarn : isBoolean(options.missingWarn) || isRegExp(options.missingWarn) ? options.missingWarn : true;
  let _fallbackWarn = __root ? __root.fallbackWarn : isBoolean(options.fallbackWarn) || isRegExp(options.fallbackWarn) ? options.fallbackWarn : true;
  let _fallbackRoot = __root ? __root.fallbackRoot : isBoolean(options.fallbackRoot) ? options.fallbackRoot : true;
  let _fallbackFormat = !!options.fallbackFormat;
  let _missing = isFunction(options.missing) ? options.missing : null;
  let _runtimeMissing = isFunction(options.missing) ? defineCoreMissingHandler(options.missing) : null;
  let _postTranslation = isFunction(options.postTranslation) ? options.postTranslation : null;
  let _warnHtmlMessage = __root ? __root.warnHtmlMessage : isBoolean(options.warnHtmlMessage) ? options.warnHtmlMessage : true;
  let _escapeParameter = !!options.escapeParameter;
  const _modifiers = __root ? __root.modifiers : isPlainObject(options.modifiers) ? options.modifiers : {};
  let _pluralRules = options.pluralRules || __root && __root.pluralRules;
  let _context;
  const getCoreContext = () => {
    _isGlobal && setFallbackContext(null);
    const ctxOptions = {
      version: VERSION,
      locale: _locale.value,
      fallbackLocale: _fallbackLocale.value,
      messages: _messages.value,
      modifiers: _modifiers,
      pluralRules: _pluralRules,
      missing: _runtimeMissing === null ? void 0 : _runtimeMissing,
      missingWarn: _missingWarn,
      fallbackWarn: _fallbackWarn,
      fallbackFormat: _fallbackFormat,
      unresolving: true,
      postTranslation: _postTranslation === null ? void 0 : _postTranslation,
      warnHtmlMessage: _warnHtmlMessage,
      escapeParameter: _escapeParameter,
      messageResolver: options.messageResolver,
      messageCompiler: options.messageCompiler,
      __meta: { framework: "vue" }
    };
    ctxOptions.datetimeFormats = _datetimeFormats.value;
    ctxOptions.numberFormats = _numberFormats.value;
    const ctx = createCoreContext(ctxOptions);
    _isGlobal && setFallbackContext(ctx);
    return ctx;
  };
  _context = getCoreContext();
  updateFallbackLocale(_context, _locale.value, _fallbackLocale.value);
  function trackReactivityValues() {
    return [
      _locale.value,
      _fallbackLocale.value,
      _messages.value,
      _datetimeFormats.value,
      _numberFormats.value
    ];
  }
  const locale = computed({
    get: () => _locale.value,
    set: (val) => {
      _context.locale = val;
      _locale.value = val;
    }
  });
  function withRootFallbackContext(fn) {
    if (!_isGlobal) _context.fallbackContext = getFallbackContext();
    try {
      return fn();
    } finally {
      if (!_isGlobal) _context.fallbackContext = void 0;
    }
  }
  function updateFallbackLocaleWithRoot(fallback) {
    withRootFallbackContext(() => updateFallbackLocale(_context, _locale.value, fallback));
  }
  const fallbackLocale = computed({
    get: () => _fallbackLocale.value,
    set: (val) => {
      _fallbackLocale.value = val;
      _context.fallbackLocale = _fallbackLocale.value;
      updateFallbackLocaleWithRoot(_fallbackLocale.value);
    }
  });
  const messages = computed(() => _messages.value);
  const datetimeFormats = /* @__PURE__ */ computed(() => _datetimeFormats.value);
  const numberFormats = /* @__PURE__ */ computed(() => _numberFormats.value);
  function getPostTranslationHandler() {
    return isFunction(_postTranslation) ? _postTranslation : null;
  }
  function setPostTranslationHandler(handler) {
    _postTranslation = handler;
    _context.postTranslation = handler;
  }
  function getMissingHandler() {
    return _missing;
  }
  function setMissingHandler(handler) {
    if (handler !== null) _runtimeMissing = defineCoreMissingHandler(handler);
    _missing = handler;
    _context.missing = _runtimeMissing;
  }
  const wrapWithDeps = (fn, argumentParser, warnType, fallbackSuccess, fallbackFail, successCondition) => {
    trackReactivityValues();
    let ret;
    try {
      ret = withRootFallbackContext(() => fn(_context));
    } finally {
    }
    if (warnType !== "translate exists" && isNumber(ret) && ret === -1 || warnType === "translate exists" && !ret) {
      const [key, arg2] = argumentParser();
      return __root && _fallbackRoot ? fallbackSuccess(__root) : fallbackFail(key);
    } else if (successCondition(ret)) return ret;
    else
      throw createI18nError(I18nErrorCodes.UNEXPECTED_RETURN_TYPE);
  };
  function t(...args) {
    return wrapWithDeps((context) => Reflect.apply(translate, null, [context, ...args]), () => parseTranslateArgs(...args), "translate", (root) => Reflect.apply(root.t, root, [...args]), (key) => key, (val) => isString(val));
  }
  function rt(...args) {
    const [arg1, arg2, arg3] = args;
    if (arg3 && !isObject(arg3)) throw createI18nError(I18nErrorCodes.INVALID_ARGUMENT);
    return t(...[
      arg1,
      arg2,
      assign({ resolvedMessage: true }, arg3 || {})
    ]);
  }
  function d(...args) {
    return wrapWithDeps((context) => Reflect.apply(datetime, null, [context, ...args]), () => parseDateTimeArgs(...args), "datetime format", (root) => Reflect.apply(root.d, root, [...args]), () => "", (val) => isString(val) || isArray(val));
  }
  function n(...args) {
    return wrapWithDeps((context) => Reflect.apply(number, null, [context, ...args]), () => parseNumberArgs(...args), "number format", (root) => Reflect.apply(root.n, root, [...args]), () => "", (val) => isString(val) || isArray(val));
  }
  function normalize(values) {
    return values.map((val) => isString(val) || isNumber(val) || isBoolean(val) ? createTextNode(String(val)) : val);
  }
  const interpolate = (val) => val;
  const processor = {
    normalize,
    interpolate,
    type: "vnode"
  };
  function translateVNode(...args) {
    return wrapWithDeps((context) => {
      let ret;
      const _context2 = context;
      try {
        _context2.processor = processor;
        ret = Reflect.apply(translate, null, [_context2, ...args]);
      } finally {
        _context2.processor = null;
      }
      return ret;
    }, () => parseTranslateArgs(...args), "translate", (root) => root[TranslateVNodeSymbol](...args), (key) => [createTextNode(key)], (val) => isArray(val));
  }
  function numberParts(...args) {
    return wrapWithDeps((context) => Reflect.apply(number, null, [context, ...args]), () => parseNumberArgs(...args), "number format", (root) => root[NumberPartsSymbol](...args), NOOP_RETURN_ARRAY, (val) => isString(val) || isArray(val));
  }
  function datetimeParts(...args) {
    return wrapWithDeps((context) => Reflect.apply(datetime, null, [context, ...args]), () => parseDateTimeArgs(...args), "datetime format", (root) => root[DatetimePartsSymbol](...args), NOOP_RETURN_ARRAY, (val) => isString(val) || isArray(val));
  }
  function setPluralRules(rules) {
    _pluralRules = rules;
    _context.pluralRules = _pluralRules;
  }
  function resolveLocaleMessageValue(locale2, key) {
    const message = getLocaleMessage(locale2);
    const value = _context.messageResolver(message, key);
    return value === null ? getOwn(message, key) : value;
  }
  function te(key, locale2) {
    return wrapWithDeps(() => {
      if (!key) return false;
      const targetLocale = isString(locale2) ? locale2 : _locale.value;
      const locales = isString(locale2) ? [targetLocale] : _context.localeFallbacker(_context, _fallbackLocale.value, targetLocale);
      for (let i = 0; i < locales.length; i++) if (isMessageFormat(resolveLocaleMessageValue(locales[i], key))) return true;
      return false;
    }, () => [key], "translate exists", (root) => {
      return Reflect.apply(root.te, root, [key, locale2]);
    }, NOOP_RETURN_FALSE, (val) => isBoolean(val));
  }
  function resolveMessages(key) {
    let messages2 = null;
    const locales = _context.localeFallbacker(_context, _fallbackLocale.value, _locale.value);
    for (let i = 0; i < locales.length; i++) {
      const messageValue = resolveLocaleMessageValue(locales[i], key);
      if (messageValue != null) {
        messages2 = messageValue;
        break;
      }
    }
    return messages2;
  }
  function tm(key) {
    const messages2 = resolveMessages(key);
    return messages2 != null ? messages2 : __root ? __root.tm(key) || {} : {};
  }
  function getLocaleMessage(locale2) {
    return getOwn(_messages.value, locale2) || {};
  }
  function setLocaleMessage(locale2, message) {
    if (isUnsafeLocale(locale2)) return;
    if (flatJson) handleFlatJson(message);
    _messages.value[locale2] = message;
    _context.messages = _messages.value;
  }
  function mergeLocaleMessage(locale2, message) {
    if (isUnsafeLocale(locale2)) return;
    _messages.value[locale2] = getOwn(_messages.value, locale2) || {};
    if (flatJson) handleFlatJson(message);
    deepCopy(message, _messages.value[locale2]);
    _context.messages = _messages.value;
  }
  function getDateTimeFormat(locale2) {
    return getOwn(_datetimeFormats.value, locale2) || {};
  }
  function setDateTimeFormat(locale2, format2) {
    if (isUnsafeLocale(locale2)) return;
    _datetimeFormats.value[locale2] = format2;
    _context.datetimeFormats = _datetimeFormats.value;
    clearDateTimeFormat(_context, locale2, format2);
  }
  function mergeDateTimeFormat(locale2, format2) {
    if (isUnsafeLocale(locale2)) return;
    _datetimeFormats.value[locale2] = assign(getOwn(_datetimeFormats.value, locale2) || {}, format2);
    _context.datetimeFormats = _datetimeFormats.value;
    clearDateTimeFormat(_context, locale2, format2);
  }
  function getNumberFormat(locale2) {
    return getOwn(_numberFormats.value, locale2) || {};
  }
  function setNumberFormat(locale2, format2) {
    if (isUnsafeLocale(locale2)) return;
    _numberFormats.value[locale2] = format2;
    _context.numberFormats = _numberFormats.value;
    clearNumberFormat(_context, locale2, format2);
  }
  function mergeNumberFormat(locale2, format2) {
    if (isUnsafeLocale(locale2)) return;
    _numberFormats.value[locale2] = assign(getOwn(_numberFormats.value, locale2) || {}, format2);
    _context.numberFormats = _numberFormats.value;
    clearNumberFormat(_context, locale2, format2);
  }
  composerID++;
  watch(_fallbackLocale, () => updateFallbackLocaleWithRoot(_fallbackLocale.value), {
    deep: true,
    flush: "sync"
  });
  const composer = {
    id: composerID,
    locale,
    fallbackLocale,
    get inheritLocale() {
      return _inheritLocale;
    },
    set inheritLocale(val) {
      _inheritLocale = val;
      if (val && __root) {
        locale.value = __root.locale.value;
        fallbackLocale.value = __root.fallbackLocale.value;
      }
    },
    get availableLocales() {
      return Object.keys(_messages.value).sort();
    },
    messages,
    get modifiers() {
      return _modifiers;
    },
    get pluralRules() {
      return _pluralRules || {};
    },
    get isGlobal() {
      return _isGlobal;
    },
    get missingWarn() {
      return _missingWarn;
    },
    set missingWarn(val) {
      _missingWarn = val;
      _context.missingWarn = _missingWarn;
    },
    get fallbackWarn() {
      return _fallbackWarn;
    },
    set fallbackWarn(val) {
      _fallbackWarn = val;
      _context.fallbackWarn = _fallbackWarn;
    },
    get fallbackRoot() {
      return _fallbackRoot;
    },
    set fallbackRoot(val) {
      _fallbackRoot = val;
    },
    get fallbackFormat() {
      return _fallbackFormat;
    },
    set fallbackFormat(val) {
      _fallbackFormat = val;
      _context.fallbackFormat = _fallbackFormat;
    },
    get warnHtmlMessage() {
      return _warnHtmlMessage;
    },
    set warnHtmlMessage(val) {
      _warnHtmlMessage = val;
      _context.warnHtmlMessage = val;
    },
    get escapeParameter() {
      return _escapeParameter;
    },
    set escapeParameter(val) {
      _escapeParameter = val;
      _context.escapeParameter = val;
    },
    t,
    getLocaleMessage,
    setLocaleMessage,
    mergeLocaleMessage,
    getPostTranslationHandler,
    setPostTranslationHandler,
    getMissingHandler,
    setMissingHandler,
    [SetPluralRulesSymbol]: setPluralRules
  };
  composer.datetimeFormats = datetimeFormats;
  composer.numberFormats = numberFormats;
  composer.rt = rt;
  composer.te = te;
  composer.tm = tm;
  composer.d = d;
  composer.n = n;
  composer.getDateTimeFormat = getDateTimeFormat;
  composer.setDateTimeFormat = setDateTimeFormat;
  composer.mergeDateTimeFormat = mergeDateTimeFormat;
  composer.getNumberFormat = getNumberFormat;
  composer.setNumberFormat = setNumberFormat;
  composer.mergeNumberFormat = mergeNumberFormat;
  composer[InejctWithOptionSymbol] = __injectWithOption;
  composer[TranslateVNodeSymbol] = translateVNode;
  composer[DatetimePartsSymbol] = datetimeParts;
  composer[NumberPartsSymbol] = numberParts;
  return composer;
}
var baseFormatProps = {
  tag: { type: [String, Object] },
  locale: { type: String },
  scope: {
    type: String,
    validator: (val) => val === "parent" || val === "global",
    default: "parent"
  },
  i18n: { type: Object }
};
function getInterpolateArg({ slots }, keys) {
  if (keys.length === 1 && keys[0] === "default") return (slots.default ? slots.default() : []).reduce((slot, current) => {
    return [...slot, ...current.type === Fragment ? current.children : [current]];
  }, []);
  else return keys.reduce((arg, key) => {
    const slot = slots[key];
    if (slot) arg[key] = slot();
    return arg;
  }, create());
}
function getFragmentableTag() {
  return Fragment;
}
var Translation = /* @__PURE__ */ defineComponent({
  name: "i18n-t",
  props: assign({
    keypath: {
      type: String,
      required: true
    },
    plural: {
      type: [Number, String],
      validator: (val) => isNumber(val) || !isNaN(val)
    }
  }, baseFormatProps),
  setup(props, context) {
    const { slots, attrs } = context;
    const i18n = props.i18n || useI18n({
      useScope: props.scope,
      __useComponent: true
    });
    return () => {
      const renderChildren = () => {
        const keys = Object.keys(slots).filter((key) => key[0] !== "_");
        const options = create();
        if (props.locale) options.locale = props.locale;
        if (props.plural !== void 0) options.plural = isString(props.plural) ? +props.plural : props.plural;
        const arg = getInterpolateArg(context, keys);
        return i18n[TranslateVNodeSymbol](props.keypath, arg, options);
      };
      const assignedAttrs = assign(create(), attrs);
      const tag = isString(props.tag) || isObject(props.tag) ? props.tag : getFragmentableTag();
      return isObject(tag) ? h(tag, assignedAttrs, { default: renderChildren }) : h(tag, assignedAttrs, renderChildren());
    };
  }
});
function isVNode$1(target) {
  return isArray(target) && !isString(target[0]);
}
function renderFormatter(props, context, slotKeys, partFormatter) {
  const { slots, attrs } = context;
  return () => {
    const renderChildren = () => {
      const options = { part: true };
      let overrides = create();
      if (props.locale) options.locale = props.locale;
      if (isString(props.format)) options.key = props.format;
      else if (isObject(props.format)) {
        if (isString(props.format.key)) options.key = props.format.key;
        overrides = Object.keys(props.format).reduce((options2, prop) => {
          return slotKeys.includes(prop) ? assign(create(), options2, { [prop]: props.format[prop] }) : options2;
        }, create());
      }
      const parts = partFormatter(...[
        props.value,
        options,
        overrides
      ]);
      let children = [options.key];
      if (isArray(parts)) children = parts.map((part, index) => {
        const slot = slots[part.type];
        const node = slot ? slot({
          [part.type]: part.value,
          index,
          parts
        }) : [part.value];
        if (isVNode$1(node)) node[0].key = `${part.type}-${index}`;
        return node;
      });
      else if (isString(parts)) children = [parts];
      return children;
    };
    const assignedAttrs = assign(create(), attrs);
    const tag = isString(props.tag) || isObject(props.tag) ? props.tag : getFragmentableTag();
    return isObject(tag) ? h(tag, assignedAttrs, { default: renderChildren }) : h(tag, assignedAttrs, renderChildren());
  };
}
var NumberFormat = /* @__PURE__ */ defineComponent({
  name: "i18n-n",
  props: assign({
    value: {
      type: Number,
      required: true
    },
    format: { type: [String, Object] }
  }, baseFormatProps),
  setup(props, context) {
    const i18n = props.i18n || useI18n({
      useScope: props.scope,
      __useComponent: true
    });
    return renderFormatter(props, context, NUMBER_FORMAT_OPTIONS_KEYS, (...args) => i18n[NumberPartsSymbol](...args));
  }
});
function getComposer$1(i18n, instance) {
  const i18nInternal = i18n;
  if (i18n.mode === "composition") return i18nInternal.__getInstance(instance) || i18n.global;
  else {
    const vueI18n = i18nInternal.__getInstance(instance);
    return vueI18n != null ? vueI18n.__composer : i18n.global.__composer;
  }
}
function vTDirective(i18n) {
  const _process = (binding) => {
    const { instance, value } = binding;
    if (!instance || !instance.$) throw createI18nError(I18nErrorCodes.UNEXPECTED_ERROR);
    const composer = getComposer$1(i18n, instance.$);
    const parsedValue = parseValue(value);
    return [Reflect.apply(composer.t, composer, [...makeParams(parsedValue)]), composer];
  };
  const register = (el, binding) => {
    const [textContent, composer] = _process(binding);
    el.__composer = composer;
    el.textContent = textContent;
  };
  const unregister = (el) => {
    if (el.__composer) {
      el.__composer = void 0;
      delete el.__composer;
    }
  };
  const update = (el, { value }) => {
    if (el.__composer) {
      const composer = el.__composer;
      const parsedValue = parseValue(value);
      el.textContent = Reflect.apply(composer.t, composer, [...makeParams(parsedValue)]);
    }
  };
  const getSSRProps = (binding) => {
    const [textContent] = _process(binding);
    return { textContent };
  };
  return {
    created: register,
    unmounted: unregister,
    beforeUpdate: update,
    getSSRProps
  };
}
function parseValue(value) {
  if (isString(value)) return { path: value };
  else if (isPlainObject(value)) {
    if (!("path" in value)) throw createI18nError(I18nErrorCodes.REQUIRED_VALUE, "path");
    return value;
  } else throw createI18nError(I18nErrorCodes.INVALID_VALUE);
}
function makeParams(value) {
  const { path, locale, args, choice, plural } = value;
  const options = {};
  const named = args || {};
  if (isString(locale)) options.locale = locale;
  if (isNumber(choice)) options.plural = choice;
  if (isNumber(plural)) options.plural = plural;
  return [
    path,
    named,
    options
  ];
}
function apply(app, i18n, ...options) {
  const pluginOptions = isPlainObject(options[0]) ? options[0] : {};
  if (isBoolean(pluginOptions.globalInstall) ? pluginOptions.globalInstall : true) {
    [Translation.name, "I18nT"].forEach((name) => app.component(name, Translation));
    [NumberFormat.name, "I18nN"].forEach((name) => app.component(name, NumberFormat));
    [DatetimeFormat.name, "I18nD"].forEach((name) => app.component(name, DatetimeFormat));
  }
  app.directive("t", vTDirective(i18n));
}
var I18nInjectionKey = /* @__PURE__ */ makeSymbol("global-vue-i18n");
function createI18n(options = {}) {
  const __globalInjection = isBoolean(options.globalInjection) ? options.globalInjection : true;
  const __instances = /* @__PURE__ */ new Map();
  const [globalScope, __global] = createGlobal(options);
  const symbol = /* @__PURE__ */ makeSymbol("");
  function __getInstance(component) {
    return __instances.get(component) || null;
  }
  function __setInstance(component, instance) {
    __instances.set(component, instance);
  }
  function __deleteInstance(component) {
    __instances.delete(component);
  }
  const i18n = {
    get mode() {
      return "composition";
    },
    async install(app, ...options2) {
      app.__VUE_I18N_SYMBOL__ = symbol;
      app.provide(app.__VUE_I18N_SYMBOL__, i18n);
      if (isPlainObject(options2[0])) {
        const opts = options2[0];
        i18n.__composerExtend = opts.__composerExtend;
        i18n.__vueI18nExtend = opts.__vueI18nExtend;
      }
      let globalReleaseHandler = null;
      if (__globalInjection) globalReleaseHandler = injectGlobalFields(app, i18n.global);
      apply(app, i18n, ...options2);
      const unmountApp = app.unmount;
      app.unmount = () => {
        globalReleaseHandler && globalReleaseHandler();
        i18n.dispose();
        unmountApp();
      };
    },
    get global() {
      return __global;
    },
    dispose() {
      globalScope.stop();
    },
    __instances,
    __getInstance,
    __setInstance,
    __deleteInstance
  };
  return i18n;
}
function useI18n(options = {}) {
  const instance = getCurrentInstance$1();
  if (instance == null) throw createI18nError(I18nErrorCodes.MUST_BE_CALL_SETUP_TOP);
  if (!instance.isCE && instance.appContext.app != null && !instance.appContext.app.__VUE_I18N_SYMBOL__) throw createI18nError(I18nErrorCodes.NOT_INSTALLED);
  const i18n = getI18nInstance(instance);
  const gl = getGlobalComposer(i18n);
  const componentOptions = getComponentOptions(instance);
  const scope = getScope(options, componentOptions);
  if (scope === "global") {
    adjustI18nResources(gl, options, componentOptions);
    return gl;
  }
  if (scope === "parent") {
    let composer2 = getComposer$2(i18n, instance, options.__useComponent);
    if (composer2 == null) composer2 = gl;
    return composer2;
  }
  if (scope === "isolated") {
    if (i18n.mode !== "composition") throw createI18nError(I18nErrorCodes.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const i18nInternalIso = i18n;
    const composerOptions = assign({}, options);
    composerOptions.__root = getComposer$2(i18n, instance) || gl;
    const composer2 = createComposer(composerOptions);
    if (i18nInternalIso.__composerExtend) composer2[DisposeSymbol] = i18nInternalIso.__composerExtend(composer2);
    if (getCurrentScope()) onScopeDispose(() => {
      const dispose = composer2[DisposeSymbol];
      if (dispose) {
        dispose();
        delete composer2[DisposeSymbol];
      }
    });
    return composer2;
  }
  const i18nInternal = i18n;
  let composer = i18nInternal.__getInstance(instance);
  if (composer == null) {
    const composerOptions = assign({}, options);
    if ("__i18n" in componentOptions) composerOptions.__i18n = componentOptions.__i18n;
    if (gl) composerOptions.__root = gl;
    composer = createComposer(composerOptions);
    if (i18nInternal.__composerExtend) composer[DisposeSymbol] = i18nInternal.__composerExtend(composer);
    i18nInternal.__setInstance(instance, composer);
  }
  return composer;
}
function createGlobal(options, legacyMode) {
  const scope = effectScope();
  const obj = scope.run(() => createComposer(options));
  if (obj == null) throw createI18nError(I18nErrorCodes.UNEXPECTED_ERROR);
  return [scope, obj];
}
function getI18nInstance(instance) {
  const i18n = inject(!instance.isCE ? instance.appContext.app.__VUE_I18N_SYMBOL__ : I18nInjectionKey);
  if (!i18n) throw createI18nError(!instance.isCE ? I18nErrorCodes.UNEXPECTED_ERROR : I18nErrorCodes.NOT_INSTALLED_WITH_PROVIDE);
  return i18n;
}
function getScope(options, componentOptions) {
  return isEmptyObject(options) ? "__i18n" in componentOptions ? "local" : "global" : !options.useScope ? "local" : options.useScope;
}
function getGlobalComposer(i18n) {
  return i18n.mode === "composition" ? i18n.global : i18n.global.__composer;
}
function getComposer$2(i18n, target, useComponent = false) {
  let composer = null;
  const root = target.root;
  let current = getParentComponentInstance(target, useComponent);
  while (current != null) {
    const i18nInternal = i18n;
    if (i18n.mode === "composition") composer = i18nInternal.__getInstance(current);
    if (composer != null) break;
    if (root === current) break;
    current = current.parent;
  }
  return composer;
}
function getParentComponentInstance(target, useComponent = false) {
  if (target == null) return null;
  return !useComponent ? target.parent : target.vnode.ctx || target.parent;
}
var globalExportProps = [
  "locale",
  "fallbackLocale",
  "availableLocales"
];
var globalExportMethods = [
  "t",
  "rt",
  "d",
  "n",
  "tm",
  "te"
];
function injectGlobalFields(app, composer) {
  const i18n = /* @__PURE__ */ Object.create(null);
  globalExportProps.forEach((prop) => {
    const desc = Object.getOwnPropertyDescriptor(composer, prop);
    if (!desc) throw createI18nError(I18nErrorCodes.UNEXPECTED_ERROR);
    const wrap = isRef(desc.value) ? {
      get() {
        return desc.value.value;
      },
      set(val) {
        desc.value.value = val;
      }
    } : { get() {
      return desc.get && desc.get();
    } };
    Object.defineProperty(i18n, prop, wrap);
  });
  app.config.globalProperties.$i18n = i18n;
  globalExportMethods.forEach((method) => {
    const desc = Object.getOwnPropertyDescriptor(composer, method);
    if (!desc || !desc.value) throw createI18nError(I18nErrorCodes.UNEXPECTED_ERROR);
    Object.defineProperty(app.config.globalProperties, `$${method}`, desc);
  });
  const dispose = () => {
    delete app.config.globalProperties.$i18n;
    globalExportMethods.forEach((method) => {
      delete app.config.globalProperties[`$${method}`];
    });
  };
  return dispose;
}
var DatetimeFormat = /* @__PURE__ */ defineComponent({
  name: "i18n-d",
  props: assign({
    value: {
      type: [Number, Date],
      required: true
    },
    format: { type: [String, Object] }
  }, baseFormatProps),
  setup(props, context) {
    const i18n = props.i18n || useI18n({
      useScope: props.scope,
      __useComponent: true
    });
    return renderFormatter(props, context, DATETIME_FORMAT_OPTIONS_KEYS, (...args) => i18n[DatetimePartsSymbol](...args));
  }
});
registerMessageCompiler(compile);
registerMessageResolver(resolveValue);
registerLocaleFallbacker(fallbackWithLocaleChain);

var _plugin_vue_export_helper_default = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) target[key] = val;
  return target;
};

function detectTooltipPlacement(triggerRect, preferred) {
  if (preferred) return preferred;
  const { innerWidth: vw, innerHeight: vh } = void 0;
  const spaceTop = triggerRect.top;
  const spaceBottom = vh - triggerRect.bottom;
  const spaceLeft = triggerRect.left;
  const spaceRight = vw - triggerRect.right;
  const minRequired = 40;
  if (spaceTop >= minRequired) return "top";
  if (spaceBottom >= minRequired) return "bottom";
  if (spaceRight >= minRequired) return "right";
  if (spaceLeft >= minRequired) return "left";
  const max = Math.max(spaceTop, spaceBottom, spaceLeft, spaceRight);
  if (max === spaceTop) return "top";
  if (max === spaceBottom) return "bottom";
  if (max === spaceRight) return "right";
  return "left";
}
function computeTooltipCoordinates(options) {
  const { triggerRect, floatingRect, placement, offset, vw, vh, margin = 6 } = options;
  let top = 0;
  let left = 0;
  const cx = triggerRect.left + triggerRect.width / 2;
  const cy = triggerRect.top + triggerRect.height / 2;
  switch (placement) {
    case "top":
      top = triggerRect.top - floatingRect.height - offset;
      left = cx - floatingRect.width / 2;
      break;
    case "bottom":
      top = triggerRect.bottom + offset;
      left = cx - floatingRect.width / 2;
      break;
    case "left":
      top = cy - floatingRect.height / 2;
      left = triggerRect.left - floatingRect.width - offset;
      break;
    case "right":
      top = cy - floatingRect.height / 2;
      left = triggerRect.right + offset;
  }
  left = Math.max(margin, Math.min(left, vw - floatingRect.width - margin));
  top = Math.max(margin, Math.min(top, vh - floatingRect.height - margin));
  return {
    top,
    left
  };
}
var Tooltip_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Tooltip",
  __ssrInlineRender: true,
  props: {
    content: { default: void 0 },
    placement: { default: void 0 },
    offset: { default: 8 },
    delay: { default: 200 },
    disabled: {
      type: Boolean,
      default: false
    },
    rich: {
      type: Boolean,
      default: false
    }
  },
  setup(__props) {
    const props = __props;
    const slots = useSlots();
    const hasContentSlot = computed(() => !!slots.content);
    const triggerRef = ref(null);
    const floatingRef = ref(null);
    const visible = ref(false);
    const tooltipId = useId();
    let positionFrame = 0;
    const resolvedPlacement = ref("top");
    const floatingStyle = ref({
      top: "0px",
      left: "0px"
    });
    function getTriggerElement() {
      const el = triggerRef.value;
      if (!el) return null;
      return el.firstElementChild ?? el;
    }
    watch(() => props.disabled, (val) => {
      if (val) visible.value = false;
    });
    function onEscape(event) {
      if (event.key !== "Escape" || !visible.value) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      visible.value = false;
    }
    function schedulePosition() {
      if (positionFrame) return;
      positionFrame = requestAnimationFrame(() => {
        positionFrame = 0;
        updatePosition();
      });
    }
    function onFocusChange() {
      if (getTriggerElement()?.closest("[inert]")) visible.value = false;
    }
    watch(visible, (shown, _previous, onCleanup) => {
      if (!shown) return;
      const trigger = getTriggerElement();
      if (!trigger) return;
      const descriptions = new Set((trigger.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean));
      descriptions.add(tooltipId);
      trigger.setAttribute("aria-describedby", [...descriptions].join(" "));
      (void 0).addEventListener("keydown", onEscape, true);
      (void 0).addEventListener("resize", schedulePosition);
      (void 0).addEventListener("scroll", schedulePosition, {
        capture: true,
        passive: true
      });
      (void 0).addEventListener("focusin", onFocusChange);
      onCleanup(() => {
        (void 0).removeEventListener("keydown", onEscape, true);
        (void 0).removeEventListener("resize", schedulePosition);
        (void 0).removeEventListener("scroll", schedulePosition, true);
        (void 0).removeEventListener("focusin", onFocusChange);
        cancelAnimationFrame(positionFrame);
        positionFrame = 0;
        const remaining = (trigger.getAttribute("aria-describedby") || "").split(/\s+/).filter((id) => id && id !== tooltipId);
        if (remaining.length) trigger.setAttribute("aria-describedby", remaining.join(" "));
        else trigger.removeAttribute("aria-describedby");
      });
    }, { flush: "post" });
    function updatePosition() {
      const trigger = getTriggerElement();
      const floating = floatingRef.value;
      if (!trigger || !floating) return;
      const triggerRect = trigger.getBoundingClientRect();
      if (!trigger.isConnected || trigger.closest("[inert]") || triggerRect.bottom <= 0 || triggerRect.top >= (void 0).innerHeight) {
        visible.value = false;
        return;
      }
      const floatingRect = floating.getBoundingClientRect();
      const placement = detectTooltipPlacement(triggerRect, props.placement);
      resolvedPlacement.value = placement;
      const { top, left } = computeTooltipCoordinates({
        triggerRect,
        floatingRect,
        placement,
        offset: props.offset,
        vw: (void 0).innerWidth,
        vh: (void 0).innerHeight
      });
      floatingStyle.value = {
        top: `${top}px`,
        left: `${left}px`
      };
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[--><span class="tooltip-trigger">`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</span>`);
      ssrRenderTeleport(_push, (_push2) => {
        if (unref(visible) && (__props.content || unref(hasContentSlot))) {
          _push2(`<div${ssrRenderAttr("id", unref(tooltipId))} class="${ssrRenderClass([[`tooltip-floating--${unref(resolvedPlacement)}`, { "tooltip-floating--rich": __props.rich }], "tooltip-floating"])}" style="${ssrRenderStyle(unref(floatingStyle))}" role="tooltip">`);
          ssrRenderSlot(_ctx.$slots, "content", {}, () => {
            _push2(`${ssrInterpolate(__props.content)}`);
          }, _push2, _parent);
          _push2(`<span class="tooltip-floating__arrow"></span></div>`);
        } else _push2(`<!---->`);
      }, "body", false, _parent);
      _push(`<!--]-->`);
    };
  }
});
var _sfc_setup$b = Tooltip_vue_vue_type_script_setup_true_lang_default.setup;
Tooltip_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/Tooltip.vue");
  return _sfc_setup$b ? _sfc_setup$b(props, ctx) : void 0;
};
var Tooltip_default = Object.assign(Tooltip_vue_vue_type_script_setup_true_lang_default, { __name: "CommonTooltip" });

var MANAGED_IMAGE_WIDTHS = [
  320,
  640,
  960,
  1280
];
var MANAGED_MEDIA = /^(?:https?:\/\/[^/]+)?\/api\/v1\/media\/[0-9a-f-]{36}\.webp$/i;
var staticVariants = false;
function enableStaticImageVariants(enabled) {
  staticVariants = enabled;
}
function isManagedImage(src) {
  return !!src && MANAGED_MEDIA.test(src);
}
function managedImageUrl(src, width) {
  if (!isManagedImage(src)) return src;
  return staticVariants ? src.replace(/\.webp$/i, `-w${width}.webp`) : `${src}?w=${width}`;
}
function managedImageSrcset(src, naturalWidth) {
  if (!isManagedImage(src)) return void 0;
  const known = typeof naturalWidth === "number" && naturalWidth > 0;
  const candidates = MANAGED_IMAGE_WIDTHS.filter((width) => !known || width < naturalWidth).map((width) => `${managedImageUrl(src, width)} ${width}w`);
  if (known) candidates.push(`${src} ${naturalWidth}w`);
  return candidates.join(", ");
}
var ImageFailure_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ImageFailure",
  __ssrInlineRender: true,
  props: {
    alt: {},
    retrying: {
      type: Boolean,
      default: false
    },
    compact: {
      type: Boolean,
      default: false
    },
    retryLabel: { default: void 0 }
  },
  emits: ["retry"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { t } = useI18n();
    const buttonLabel = computed(() => {
      const name = props.alt || t("layout.image.fallbackName");
      return props.retrying ? t("layout.image.reloading", { name }) : props.retryLabel || t("layout.image.failedRetry", { name });
    });
    const tooltipLabel = computed(() => props.retryLabel && !props.retrying ? t("layout.image.failedWith", { action: buttonLabel.value }) : buttonLabel.value);
    function retry() {
      if (!props.retrying) emit("retry");
    }
    function stopActivation(event) {
      if (event.key === "Enter" || event.key === " ") event.stopPropagation();
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = components_default;
      const _component_CommonTooltip = Tooltip_default;
      _push(`<span${ssrRenderAttrs(mergeProps({ class: ["image-failure", { "image-failure--compact": __props.compact }] }, _attrs))} data-v-7838df0c>`);
      if (!__props.compact) {
        _push(`<button type="button" class="image-failure__retry image-failure__retry--full"${ssrRenderAttr("aria-label", unref(buttonLabel))}${ssrRenderAttr("aria-disabled", __props.retrying || void 0)}${ssrRenderAttr("aria-busy", __props.retrying || void 0)} data-v-7838df0c>`);
        _push(ssrRenderComponent(_component_Icon, {
          class: "image-failure__icon",
          name: "lucide:image-off",
          size: "22",
          "aria-hidden": "true"
        }, null, _parent));
        _push(`<span role="status" data-v-7838df0c>${ssrInterpolate(_ctx.$t("layout.image.failed"))}</span><span class="image-failure__action" data-v-7838df0c>${ssrInterpolate(__props.retrying ? _ctx.$t("layout.image.retrying") : _ctx.$t("layout.image.retry"))}</span></button>`);
      } else _push(ssrRenderComponent(_component_CommonTooltip, { content: unref(tooltipLabel) }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="image-failure__retry image-failure__retry--compact"${ssrRenderAttr("aria-label", unref(buttonLabel))}${ssrRenderAttr("aria-disabled", __props.retrying || void 0)}${ssrRenderAttr("aria-busy", __props.retrying || void 0)} data-v-7838df0c${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "lucide:image-off",
              size: "18",
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`</button>`);
          } else return [createVNode("button", {
            type: "button",
            class: "image-failure__retry image-failure__retry--compact",
            "aria-label": unref(buttonLabel),
            "aria-disabled": __props.retrying || void 0,
            "aria-busy": __props.retrying || void 0,
            onClick: withModifiers(retry, ["stop", "prevent"]),
            onKeydown: stopActivation
          }, [createVNode(_component_Icon, {
            name: "lucide:image-off",
            size: "18",
            "aria-hidden": "true"
          })], 40, [
            "aria-label",
            "aria-disabled",
            "aria-busy"
          ])];
        }),
        _: 1
      }, _parent));
      _push(`</span>`);
    };
  }
});
var _sfc_setup$a = ImageFailure_vue_vue_type_script_setup_true_lang_default.setup;
ImageFailure_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/ImageFailure.vue");
  return _sfc_setup$a ? _sfc_setup$a(props, ctx) : void 0;
};
var ImageFailure_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ImageFailure_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-7838df0c"]]), { __name: "CommonImageFailure" });
function useImageState(source) {
  const image = ref(null);
  const state = ref("loading");
  const attempt = ref(0);
  const nodeGenerations = /* @__PURE__ */ new WeakMap();
  let generation = 0;
  let decoding = 0;
  let disposed = false;
  function isCurrent(node, version = generation) {
    return !!node && image.value === node && nodeGenerations.get(node) === version && version === generation;
  }
  async function loaded(event) {
    const node = image.value;
    const version = generation;
    if (event && event.target !== node || !isCurrent(node, version) || !node?.complete) return;
    const decodeVersion = ++decoding;
    if (!node.naturalWidth) {
      state.value = toValue(source) ? "error" : "empty";
      return;
    }
    try {
      if (typeof node.decode === "function") await node.decode();
    } catch {
      if (isCurrent(node, version) && decodeVersion === decoding) state.value = "error";
      return;
    }
    if (isCurrent(node, version) && decodeVersion === decoding) state.value = "ready";
  }
  function failed(event) {
    if (event && event.target !== image.value || !isCurrent(image.value)) return;
    decoding++;
    state.value = toValue(source) ? "error" : "empty";
  }
  function restart() {
    generation++;
    decoding++;
    state.value = toValue(source) ? "loading" : "empty";
    attempt.value++;
  }
  function retry() {
    if (toValue(source)) restart();
  }
  watch(() => toValue(source), restart, {
    immediate: true,
    flush: "sync"
  });
  watch(image, (node) => {
    if (!node || disposed) return;
    nodeGenerations.set(node, generation);
    loaded();
  }, { flush: "sync" });
  return {
    image,
    state,
    attempt,
    loaded,
    failed,
    retry
  };
}

var SITE_NAV_KEYS = [
  "home",
  "archive",
  "projects",
  "gallery",
  "albums",
  "flash",
  "links",
  "guestbook",
  "subscriptions",
  "about",
  "prompts",
  "tabs"
];
var MOBILE_PRIMARY_PATHS = [
  "/",
  "/archive",
  "/flash",
  "/guestbook"
];
var navLabelKeys = {
  home: "layout.nav.home",
  archive: "layout.nav.archive",
  projects: "layout.nav.projects",
  gallery: "layout.nav.gallery",
  albums: "layout.nav.albums",
  flash: "layout.nav.flash",
  links: "layout.nav.links",
  guestbook: "layout.nav.guestbook",
  subscriptions: "layout.nav.subscriptions",
  about: "layout.nav.about",
  prompts: "layout.nav.prompts",
  tabs: "layout.nav.tabs"
};
function routeItem(key, item) {
  return {
    ...item,
    get label() {
      return currentTranslate()(navLabelKeys[key]);
    }
  };
}
var navRouteCatalog = {
  home: routeItem("home", {
    icon: "lucide:home",
    to: "/"
  }),
  archive: routeItem("archive", {
    icon: "lucide:archive",
    to: "/archive"
  }),
  projects: routeItem("projects", {
    icon: "lucide:layers",
    to: "/projects"
  }),
  gallery: routeItem("gallery", {
    icon: "lucide:image",
    to: "/gallery"
  }),
  albums: routeItem("albums", {
    icon: "lucide:images",
    to: "/albums"
  }),
  flash: routeItem("flash", {
    icon: "lucide:zap",
    to: "/flash"
  }),
  links: routeItem("links", {
    icon: "lucide:link",
    to: "/links",
    desktopOnly: true
  }),
  guestbook: routeItem("guestbook", {
    icon: "lucide:message-circle",
    to: "/guestbook"
  }),
  subscriptions: routeItem("subscriptions", {
    icon: "lucide:credit-card",
    to: "/subscriptions"
  }),
  about: routeItem("about", {
    icon: "lucide:user",
    to: "/about"
  }),
  prompts: routeItem("prompts", {
    icon: "lucide:aperture",
    to: "/prompts"
  }),
  tabs: routeItem("tabs", {
    icon: "lucide:layout-grid",
    to: "/tabs"
  })
};
function defaultNavigation() {
  return SITE_NAV_KEYS.map((key) => ({
    type: "route",
    key,
    visible: true
  }));
}
function buildNavItems(entries) {
  const list = Array.isArray(entries) ? [...entries] : defaultNavigation();
  for (const key of SITE_NAV_KEYS) if (!list.some((entry) => entry.type === "route" && entry.key === key)) list.push({
    type: "route",
    key,
    visible: true
  });
  return list.flatMap((entry) => {
    if (entry.type === "route") {
      const route = navRouteCatalog[entry.key];
      if (!route || !entry.visible && entry.key !== "home") return [];
      return [{ ...route }];
    }
    if (!entry.visible || !/^https?:\/\//i.test(entry.url)) return [];
    return [{
      icon: "lucide:external-link",
      label: entry.label,
      to: entry.url,
      external: true,
      newTab: entry.newTab
    }];
  });
}
var poweredByItems = [{
  label: "Nuxt",
  href: "https://nuxt.com"
}, {
  label: "Vue",
  href: "https://vuejs.org"
}];
var DEFAULT_FOOTER_LINKS = [
  {
    labelKey: "layout.footer.defaultLinks.about",
    url: "/about",
    newTab: false
  },
  {
    labelKey: "layout.footer.defaultLinks.rss",
    url: "/rss.xml",
    newTab: true
  },
  {
    labelKey: "layout.footer.defaultLinks.sitemap",
    url: "/sitemap.xml",
    newTab: true
  }
];
var DEFAULT_QUOTE_KEYS = [
  "layout.footer.defaultQuotes.q1",
  "layout.footer.defaultQuotes.q2",
  "layout.footer.defaultQuotes.q3",
  "layout.footer.defaultQuotes.q4",
  "layout.footer.defaultQuotes.q5"
];
function defaultFooterLinks(t = currentTranslate()) {
  return DEFAULT_FOOTER_LINKS.map(({ labelKey, url, newTab }) => ({
    label: t(labelKey),
    url,
    newTab
  }));
}
function defaultQuotes(t = currentTranslate()) {
  return DEFAULT_QUOTE_KEYS.map((key) => t(key));
}
function isNativeLink(url) {
  return /^https?:\/\//i.test(url) || /\.[a-z0-9]+$/i.test(url.split(/[?#]/)[0] ?? "");
}
function buildFooterLinks(links) {
  return (Array.isArray(links) ? links : defaultFooterLinks()).map((link) => ({
    label: link.label,
    href: link.url,
    external: link.newTab || isNativeLink(link.url),
    newTab: link.newTab
  }));
}
function formatCopyright(text, year, siteName) {
  const custom = text?.trim();
  if (!custom) return `\xA9 ${year} ${siteName}. All rights reserved.`;
  return custom.replaceAll("{year}", String(year)).replaceAll("{siteName}", siteName);
}
function pickQuote(quotes, random = Math.random) {
  return quotes.length ? quotes[Math.floor(random() * quotes.length)] ?? "" : "";
}
var DEFAULT_SITE_TIME_ZONE = "Asia/Shanghai";
var formatters = /* @__PURE__ */ new Map();
function partsFormatter(timeZone) {
  let value = formatters.get(timeZone);
  if (!value) {
    try {
      value = new Intl.DateTimeFormat("en-CA", {
        timeZone,
        hourCycle: "h23",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      value = partsFormatter(DEFAULT_SITE_TIME_ZONE);
    }
    formatters.set(timeZone, value);
  }
  return value;
}
function zonedParts(value, timeZone) {
  if (value === null || value === void 0 || value === "") return null;
  const date = value instanceof Date ? value : new Date(value);
  if (!Number.isFinite(date.getTime())) return null;
  return Object.fromEntries(partsFormatter(timeZone).formatToParts(date).map((part) => [part.type, part.value]));
}
function siteDayKey(value, timeZone) {
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const parts = zonedParts(value, timeZone);
  return parts ? `${parts.year}-${parts.month}-${parts.day}` : "";
}
function siteDateTime(value, timeZone) {
  const parts = zonedParts(value, timeZone);
  return parts ? `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}` : "";
}
function siteYearMonth(value, timeZone) {
  const [year = 1970, month = 1] = siteDayKey(value, timeZone).split("-").map(Number);
  return {
    year,
    month: month - 1
  };
}
function shiftDayKey(day, offset) {
  const date = /* @__PURE__ */ new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}
function dayKeyDiff(later, earlier) {
  return Math.round((Date.parse(`${later}T00:00:00Z`) - Date.parse(`${earlier}T00:00:00Z`)) / 864e5);
}
function dayStreak(days, today) {
  const set = new Set(days);
  const latest = [...set].sort().at(-1);
  if (!latest || dayKeyDiff(today, latest) > 1) return 0;
  let count = 0;
  for (let day = latest; set.has(day); day = shiftDayKey(day, -1)) count++;
  return count;
}
function currentSiteTimeZone() {
  const zone = tryUseNuxtApp()?.runWithContext(() => useState("site-settings").value?.timeZone);
  return typeof zone === "string" && zone ? zone : DEFAULT_SITE_TIME_ZONE;
}
var defaultSiteSettings = {
  name: "My Blog",
  description: "",
  ownerName: "",
  ownerTitle: "",
  avatar: "/avatar.svg",
  get avatarAlt() {
    return currentTranslate()("layout.site.avatarAlt");
  },
  seoTitle: "",
  seoDescription: "",
  announcement: "",
  announcementUpdatedAt: "",
  socials: [],
  presenceLabel: "",
  presenceSignature: "",
  launchedAt: "",
  presenceStatus: "",
  presenceExpiresAt: "",
  navigation: defaultNavigation(),
  get footerLinks() {
    return defaultFooterLinks();
  },
  get quotes() {
    return defaultQuotes();
  },
  icpNumber: "",
  icpUrl: "",
  copyright: "",
  timeZone: DEFAULT_SITE_TIME_ZONE,
  searchIndexing: true,
  revision: 0,
  updatedAt: ""
};
function siteRobotsDirective(settings) {
  return settings.searchIndexing === false ? "noindex, nofollow" : void 0;
}
[
  ["", "layout.presence.auto"],
  ["online", "layout.presence.online"],
  ["idle", "layout.presence.idle"],
  ["busy", "layout.presence.busy"]
].map(([value, key]) => ({
  value,
  get label() {
    return currentTranslate()(key);
  }
}));
var inflight = /* @__PURE__ */ new WeakMap();
function useSiteSettings() {
  const nuxtApp = useNuxtApp();
  const settings = useState("site-settings", () => structuredClone(defaultSiteSettings));
  const available = useState("site-settings-available", () => false);
  const error = useState("site-settings-error", () => "");
  const pending = useState("site-settings-pending", () => false);
  const pageContext = useState("page-content-context", () => "");
  function refresh() {
    const running = inflight.get(nuxtApp);
    if (running) return running;
    const task = load().finally(() => inflight.delete(nuxtApp));
    inflight.set(nuxtApp, task);
    return task;
  }
  async function load() {
    pending.value = true;
    try {
      const response = await $fetch$1.raw("/api/v1/site", {
        timeout: 1e4,
        retry: 0
      });
      if (!response._data) throw new Error("missing site data");
      settings.value = response._data.data;
      if (!pageContext.value) pageContext.value = response.headers.get("x-content-context") ?? "";
      available.value = true;
      error.value = "";
    } catch {
      available.value = false;
      error.value = nuxtApp.$i18n.t("layout.site.loadFailed");
    } finally {
      pending.value = false;
    }
  }
  function accept(value) {
    settings.value = value;
    available.value = true;
    error.value = "";
  }
  return {
    settings,
    available,
    error,
    pending,
    refresh,
    accept
  };
}

function useStaticSite() {
  return useRuntimeConfig().public.staticSite === true;
}

function publicReadKey(domain, query = null) {
  return `${domain}:${JSON.stringify(query, (_key, value) => {
    if (!value || typeof value !== "object" || Array.isArray(value)) return value;
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, value[key]]));
  })}`;
}
function createPublicReadCache(options = {}) {
  const now = options.now ?? (() => Date.now());
  const entries = /* @__PURE__ */ new Map();
  const generations = /* @__PURE__ */ new Map();
  const listeners = /* @__PURE__ */ new Map();
  const readers = /* @__PURE__ */ new Map();
  let bytes = 0;
  const generation = (domain) => generations.get(domain) ?? 0;
  function remove(key) {
    const entry = entries.get(key);
    if (entry) bytes -= entry.bytes;
    entries.delete(key);
  }
  function read(key) {
    const entry = entries.get(key);
    if (!entry) return void 0;
    const age = Math.max(0, now() - entry.savedAt);
    if (age > 3e5) {
      remove(key);
      return;
    }
    entries.delete(key);
    entries.set(key, entry);
    return {
      value: entry.value,
      stale: age >= entry.ttl
    };
  }
  function put(domain, key, value, expectedGeneration, ttl, additionalBytes = 0, readAt) {
    if (generation(domain) !== expectedGeneration || value === void 0) return false;
    if (!Number.isFinite(additionalBytes) || additionalBytes < 0) return false;
    if (readAt !== void 0 && !Number.isFinite(readAt)) return false;
    let size;
    try {
      size = new TextEncoder().encode(JSON.stringify(value)).byteLength + additionalBytes;
    } catch {
      return false;
    }
    remove(key);
    if (size > (options.maxBytes ?? 4194304)) return false;
    const writtenAt = now();
    entries.set(key, {
      domain,
      value,
      bytes: size,
      savedAt: Math.min(readAt ?? writtenAt, writtenAt),
      ttl
    });
    bytes += size;
    while (entries.size > (options.maxEntries ?? 32) || bytes > (options.maxBytes ?? 4194304)) remove(entries.keys().next().value);
    return true;
  }
  function invalidate(domains) {
    const selected = new Set(domains ?? [.../* @__PURE__ */ new Set([
      ...generations.keys(),
      ...listeners.keys(),
      ...[...entries.values()].map((e) => e.domain)
    ])]);
    for (const domain of selected) generations.set(domain, generation(domain) + 1);
    for (const [key, entry] of entries) if (selected.has(entry.domain)) remove(key);
    for (const domain of selected) for (const listener of listeners.get(domain) ?? []) listener();
  }
  function subscribe(domain, listener) {
    generations.set(domain, generation(domain));
    if (!listeners.has(domain)) listeners.set(domain, /* @__PURE__ */ new Set());
    listeners.get(domain).add(listener);
    return () => listeners.get(domain)?.delete(listener);
  }
  return {
    read,
    put,
    generation,
    invalidate,
    subscribe,
    retain(key) {
      readers.set(key, (readers.get(key) ?? 0) + 1);
    },
    release(key) {
      readers.set(key, Math.max(0, (readers.get(key) ?? 0) - 1));
    },
    readerCount: (key) => readers.get(key) ?? 0,
    size: () => ({
      entries: entries.size,
      bytes
    })
  };
}
var caches = /* @__PURE__ */ new WeakMap();
function publicReadCache(app) {
  if (!caches.has(app)) caches.set(app, createPublicReadCache());
  return caches.get(app);
}

function invalidateFlashNotes(app, options = {}) {
  const state = app.payload.state;
  state["$sflash-load-version"] = Number(state["$sflash-load-version"] ?? 0) + 1;
  state["$sflash-overview-version"] = Number(state["$sflash-overview-version"] ?? 0) + 1;
  state["$sflash-notes-loaded-at"] = 0;
  state["$sflash-notes-invalidated"] = true;
  state["$sflash-notes-loading"] = false;
  state["$sflash-notes-error"] = null;
  state["$sflash-more-loading"] = false;
  state["$sflash-more-error"] = null;
  state["$sflash-overview-loaded-at"] = 0;
  state["$sflash-overview-loading"] = false;
  state["$sflash-overview-error"] = null;
  if (options.clear) {
    state["$sflash-notes"] = [];
    state["$sflash-notes-loaded"] = false;
    state["$sflash-notes-owner"] = "";
    state["$sflash-notes-total"] = 0;
    state["$sflash-notes-pages"] = 0;
    state["$sflash-notes-query"] = "";
    state["$sflash-public-total"] = null;
    state["$sflash-overview"] = null;
    state["$sflash-overview-loaded"] = false;
  }
}
function invalidatePublicReads(app, domains) {
  if (!domains) invalidateFlashNotes(app);
  if (!domains || domains.includes("moment-feed")) {
    app.payload.state["$smoment-collection-generation"] = Number(app.payload.state["$smoment-collection-generation"] ?? 0) + 1;
    app.payload.state["$smoment-personalized-items"] = /* @__PURE__ */ Object.create(null);
  }
  if (!domains || domains.includes("guestbook-feed")) app.payload.state["$sguestbook-generation"] = Number(app.payload.state["$sguestbook-generation"] ?? 0) + 1;
  publicReadCache(app).invalidate(domains);
  if (!domains || domains.includes("post-summary")) app.payload.state["$spost-metadata-retained"] = void 0;
  if (!domains || domains.includes("moment-overview")) app.payload.state["$smoment-overview-retained"] = null;
  if (!domains || domains.includes("guestbook-metadata")) app.payload.state["$sguestbook-metadata-retained"] = null;
}
function invalidateIdentityReads(app) {
  invalidateFlashNotes(app);
  invalidatePublicReads(app, ["moment-feed", "guestbook-feed"]);
}
var sessions$1 = /* @__PURE__ */ new WeakMap();
function getCommentSession(scope, key) {
  return sessions$1.get(scope)?.get(key);
}
function rememberCommentSession(scope, key, controller) {
  let entries = sessions$1.get(scope);
  if (!entries) {
    entries = /* @__PURE__ */ new Map();
    sessions$1.set(scope, entries);
  }
  if (!entries.has(key)) entries.set(key, controller);
  return entries.get(key);
}
function clearCommentDrafts(scope) {
  for (const controller of sessions$1.get(scope)?.values() ?? []) {
    controller.draft.value = "";
    controller.replyTarget.value = null;
    controller.submitError.value = "";
    controller.submitNotice.value = "";
  }
}

Promise.resolve();
function withAuthCookieLock(action) {
  return action();
}
var sessions = /* @__PURE__ */ new WeakMap();
function momentSession(app) {
  if (!sessions.has(app)) sessions.set(app, {
    states: reactive(/* @__PURE__ */ Object.create(null)),
    epoch: 0
  });
  return sessions.get(app);
}
function seedMomentState(session, note) {
  if (!session.states[note.id]) session.states[note.id] = {
    version: 0,
    draft: "",
    comments: [...note.comments ?? []],
    total: note.commentCount ?? note.comments?.length ?? 0,
    page: 0,
    initialized: false,
    loading: false,
    loadError: "",
    submitting: false,
    submitError: "",
    notice: "",
    likePending: false,
    reactionPending: false,
    requestId: "",
    requestBody: ""
  };
  const state = session.states[note.id];
  if (!state.initialized && !state.submitting) state.comments = [...note.comments ?? []];
  state.total = Math.max(state.total, note.commentCount ?? 0);
  return state;
}
function clearMomentDrafts(app) {
  const session = sessions.get(app);
  if (!session) return;
  session.epoch++;
  for (const state of Object.values(session.states)) Object.assign(state, {
    draft: "",
    submitting: false,
    loading: false,
    likePending: false,
    reactionPending: false,
    requestId: "",
    requestBody: "",
    submitError: "",
    notice: "",
    loadError: "",
    initialized: false,
    page: 0,
    comments: state.comments.filter((comment) => !comment.moderationStatus || comment.moderationStatus === "published")
  });
}
function invalidateMomentComments(app, id) {
  const state = sessions.get(app)?.states[id];
  if (!state) return;
  state.version++;
  Object.assign(state, {
    comments: [],
    page: 0,
    total: 0,
    initialized: false,
    loading: false,
    loadError: ""
  });
}
var loggingOut = false;
function useCurrentUser() {
  const nuxtApp = useNuxtApp();
  useStaticSite();
  const account = useState("current-user", () => null);
  const { settings } = useSiteSettings();
  const currentUser = computed({
    get: () => account.value && {
      ...account.value,
      nickname: settings.value.ownerName?.trim() || account.value.nickname,
      avatar: settings.value.avatar?.trim() || account.value.avatar
    },
    set: (value) => {
      account.value = value;
    }
  });
  const accessToken = useState("auth-access-token", () => null);
  const initialized = useState("auth-initialized", () => false);
  const authError = useState("auth-error", () => "");
  const authExpired = useState("auth-expired", () => false);
  currentTranslate();
  const restoringPending = useState("auth-restoring", () => false);
  const isLoggedIn = computed(() => currentUser.value !== null && accessToken.value !== null);
  function accept(payload) {
    if (currentUser.value && currentUser.value.id !== payload.user.id) invalidatePublicReads(nuxtApp);
    else if (!currentUser.value) invalidateIdentityReads(nuxtApp);
    if (currentUser.value && currentUser.value.id !== payload.user.id) {
      clearCommentDrafts(nuxtApp);
      clearMomentDrafts(nuxtApp);
    }
    accessToken.value = payload.accessToken;
    currentUser.value = {
      id: payload.user.id,
      nickname: payload.user.username,
      email: "",
      avatar: "/avatar.svg",
      role: "owner"
    };
    authError.value = "";
    authExpired.value = false;
  }
  async function login(username, password) {
    accept((await withAuthCookieLock(() => $fetch$1("/api/v1/auth/login", {
      method: "POST",
      body: {
        username,
        password
      },
      keepalive: true,
      credentials: "include",
      retry: 0,
      timeout: 1e4
    }))).data);
    initialized.value = true;
  }
  async function refresh() {
    return false;
  }
  async function restore() {
    return isLoggedIn.value;
  }
  async function clearSession(message = "") {
    loggingOut = true;
    try {
      invalidatePublicReads(nuxtApp);
      clearCommentDrafts(nuxtApp);
      clearMomentDrafts(nuxtApp);
      currentUser.value = null;
      accessToken.value = null;
      initialized.value = true;
      authError.value = message;
      authExpired.value = false;
    } finally {
      loggingOut = false;
    }
  }
  async function logout() {
    if (loggingOut) return;
    loggingOut = true;
    try {
      await withAuthCookieLock(() => $fetch$1("/api/v1/auth/logout", {
        method: "POST",
        keepalive: true,
        credentials: "include",
        headers: accessToken.value ? { Authorization: `Bearer ${accessToken.value}` } : {},
        retry: 0,
        timeout: 1e4
      }));
      invalidatePublicReads(nuxtApp);
      clearCommentDrafts(nuxtApp);
      currentUser.value = null;
      clearMomentDrafts(nuxtApp);
      accessToken.value = null;
      initialized.value = true;
    } finally {
      loggingOut = false;
    }
  }
  return {
    currentUser,
    accessToken,
    initialized,
    authError,
    isLoggedIn,
    restoringPending,
    login,
    restore,
    refresh,
    logout,
    clearSession
  };
}

function hasStoredVisitorId() {
  return false;
}
function ensureVisitorId() {
  return "";
}

function useAdminApi() {
  useCurrentUser();
  useNuxtApp();
  useState("page-content-context", () => "");
  const t = currentTranslate();
  return async function adminApi(path, options = {}) {
    throw new Error(t("admin-system.auth.clientOnly"));
  };
}

var FLASH_MOMENT_FALLBACK_MESSAGES = {
  "flash-moment.request.flashUnavailable": "\u95EA\u5FF5\u670D\u52A1\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",
  "flash-moment.request.sessionExpired": "\u767B\u5F55\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u540E\u91CD\u8BD5",
  "flash-moment.request.flashInvalid": "\u95EA\u5FF5\u64CD\u4F5C\u672A\u5B8C\u6210\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u540E\u91CD\u8BD5",
  "flash-moment.request.archiveNeedsLogin": "\u5F52\u6863\u5185\u5BB9\u9700\u8981\u535A\u4E3B\u767B\u5F55",
  "flash-moment.request.ownerChanged": "\u95EA\u5FF5\u6240\u5C5E\u8EAB\u4EFD\u6216\u5185\u5BB9\u5E93\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u6838\u5BF9\u540E\u64CD\u4F5C",
  "flash-moment.request.momentUnavailable": "\u670B\u53CB\u5708\u670D\u52A1\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",
  "flash-moment.request.momentNotFound": "\u52A8\u6001\u4E0D\u5B58\u5728\u6216\u5C1A\u672A\u516C\u5F00",
  "flash-moment.request.momentInvalid": "\u64CD\u4F5C\u672A\u5B8C\u6210\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u540E\u91CD\u8BD5",
  "flash-moment.request.momentFailed": "\u670B\u53CB\u5708\u8BF7\u6C42\u672A\u6210\u529F",
  "flash-moment.comment.pendingSubmitted": "\u5DF2\u63D0\u4EA4\uFF0C\u5F85\u535A\u4E3B\u5BA1\u6838\u540E\u516C\u5F00",
  "flash-moment.comment.sent": "\u8BC4\u8BBA\u5DF2\u53D1\u9001"
};
function flashMomentMessage(key, t = currentTranslate()) {
  const text = t(key);
  return text && text !== key ? text : FLASH_MOMENT_FALLBACK_MESSAGES[key] ?? key;
}

function usePublicReadData(nuxtKey, handler, options) {
  const app = useNuxtApp();
  const cache = publicReadCache(app);
  const key = () => publicReadKey(options.domain, options.query?.());
  const ttl = options.kind === "metadata" ? 6e4 : 3e4;
  const valueTtl = (value) => Math.min(ttl, Math.max(0, options.ttl?.(value) ?? ttl));
  function remember(value, requested, version) {
    const projected = options.cache ? options.cache.project(value) : value;
    cache.put(options.domain, requested, projected, version, valueTtl(value), options.cache?.additionalBytes?.(value) ?? 0, options.readAt?.(value));
  }
  function readCached() {
    const hit = cache.read(key());
    if (!hit) return void 0;
    const value = options.cache ? options.cache.restore(hit.value) : hit.value;
    return value === void 0 ? void 0 : {
      value,
      stale: hit.stale
    };
  }
  const generation = shallowRef(cache.generation(options.domain));
  const retained = shallowRef();
  const servedStale = ref(false);
  cache.readerCount(nuxtKey);
  let revalidate = (!app.isHydrating ? readCached() : void 0)?.stale ?? false;
  servedStale.value = revalidate;
  let disposed = false;
  options.immediate;
  let controller;
  const result = useAsyncData(nuxtKey, async (context, { signal }) => {
    const requested = key();
    const version = cache.generation(options.domain);
    controller?.abort();
    controller = new AbortController();
    const ownedSignal = AbortSignal.any([signal, controller.signal]);
    const value = await handler(context, { signal: ownedSignal });
    if (ownedSignal.aborted || version !== cache.generation(options.domain)) throw new DOMException("\u516C\u5F00\u8BFB\u53D6\u5DF2\u5931\u6548", "AbortError");
    remember(value, requested, version);
    retained.value = {
      key: requested,
      value
    };
    servedStale.value = false;
    return value;
  }, {
    deep: false,
    lazy: options.lazy ?? false,
    immediate: options.immediate ?? true,
    dedupe: "defer",
    getCachedData: (_key, context, { cause }) => {
      if (cause === "initial" && context.payload.data[nuxtKey] !== void 0) {
        const value = context.payload.data[nuxtKey];
        remember(value, key(), cache.generation(options.domain));
        retained.value = {
          key: key(),
          value
        };
        return value;
      }
      if (cause !== "initial" && cause !== "watch") return void 0;
      const hit = readCached();
      if (hit) {
        retained.value = {
          key: key(),
          value: hit.value
        };
        servedStale.value = hit.stale;
        revalidate ||= hit.stale;
      }
      return hit?.value;
    }
  });
  const data = computed(() => result.data.value ?? (retained.value?.key === key() ? retained.value.value : void 0));
  const rawRefresh = result.refresh;
  let coldRefresh;
  watch(result.data, (value) => {
    if (value !== void 0) retained.value = {
      key: key(),
      value
    };
  }, {
    immediate: true,
    flush: "sync"
  });
  async function refresh() {
    revalidate = false;
    controller?.abort();
    await rawRefresh({
      dedupe: "cancel",
      cachedData: void 0
    });
  }
  async function reload() {
    controller?.abort();
    if (result.pending.value) result.clear();
    await rawRefresh({
      cause: "watch",
      dedupe: "cancel"
    });
  }
  function publish(value, expectedGeneration) {
    if (disposed || expectedGeneration !== cache.generation(options.domain)) return false;
    remember(value, key(), expectedGeneration);
    retained.value = {
      key: key(),
      value
    };
    servedStale.value = false;
    result.data.value = value;
    return true;
  }
  cache.retain(nuxtKey);
  const unsubscribe = cache.subscribe(options.domain, () => {
    controller?.abort();
    retained.value = void 0;
    generation.value = cache.generation(options.domain);
    result.clear();
  });
  onScopeDispose(() => {
    disposed = true;
    unsubscribe();
    cache.release(nuxtKey);
    if (cache.readerCount(nuxtKey) === 0) controller?.abort();
  });
  const exposed = {
    data,
    pending: result.pending,
    error: result.error,
    status: result.status,
    refresh,
    execute: refresh,
    reload,
    publish,
    clear: result.clear,
    generation,
    stale: computed(() => servedStale.value && !!data.value)
  };
  return Object.assign(Promise.all([result, coldRefresh]).then(() => exposed), exposed);
}

function randomUuid() {
  const cryptoApi = globalThis.crypto;
  if (typeof cryptoApi?.randomUUID === "function") return cryptoApi.randomUUID();
  const bytes = /* @__PURE__ */ new Uint8Array(16);
  if (typeof cryptoApi?.getRandomValues === "function") cryptoApi.getRandomValues(bytes);
  else for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  bytes[6] = (bytes[6] ?? 0) & 15 | 64;
  bytes[8] = (bytes[8] ?? 0) & 63 | 128;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
async function digestHex(input) {
  const bytes = new TextEncoder().encode(input);
  const subtle = globalThis.crypto?.subtle;
  if (subtle) {
    const digest = await subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  let hi = 2166136261;
  let lo = 16777619;
  for (const byte of bytes) {
    hi = Math.imul(hi ^ byte, 16777619) >>> 0;
    lo = Math.imul(lo ^ byte, 1540483477) >>> 0;
    lo = (lo ^ lo >>> 13) >>> 0;
  }
  return `${hi.toString(16).padStart(8, "0")}${lo.toString(16).padStart(8, "0")}`;
}

function postPreviewToken(value) {
  return typeof value === "string" && value.length <= 4096 ? value : "";
}
function postPreviewError(error, t = currentTranslate()) {
  const status = Number(error?.statusCode ?? error?.status);
  const invalid = [
    400,
    401,
    403,
    404,
    410
  ].includes(status);
  return createError({
    statusCode: invalid ? status : 503,
    message: invalid ? t("article.preview.invalidLink") : t("article.preview.unavailable")
  });
}
function requireBaseUrl(baseUrl) {
  if (!baseUrl) throw new Error("apiBaseUrl \u672A\u914D\u7F6E:postUseMockRepo=false \u65F6\u5FC5\u987B\u8BBE\u7F6E NUXT_PUBLIC_API_BASE_URL");
  return baseUrl.replace(/\/$/, "");
}
function unwrap(envelope) {
  if (envelope.code !== 0) throw new Error(`API \u9519\u8BEF ${envelope.code}: ${envelope.message}`);
  return envelope.data;
}
function postDay(item, zone) {
  return {
    ...item,
    date: siteDayKey(item.date, zone)
  };
}
async function fetchPostPage(baseUrl, query = {}, signal) {
  const zone = currentSiteTimeZone();
  const base = requireBaseUrl(baseUrl);
  const data = unwrap(await $fetch$1(`${base}/posts`, {
    query: {
      page: 1,
      pageSize: 15,
      ...query
    },
    signal,
    timeout: 1e4,
    retry: 0
  }));
  return {
    ...data,
    items: data.items.map((item) => postDay(item, zone))
  };
}
async function fetchPostMetadata(baseUrl, signal) {
  return unwrap(await $fetch$1(`${requireBaseUrl(baseUrl)}/posts/metadata`, {
    query: { includeArchive: false },
    signal,
    timeout: 1e4,
    retry: 0
  }));
}
async function fetchPostArchive(baseUrl, query, signal) {
  const zone = currentSiteTimeZone();
  const page = unwrap(await $fetch$1(`${requireBaseUrl(baseUrl)}/posts/archive`, {
    query,
    signal,
    timeout: 1e4,
    retry: 0
  }));
  return {
    ...page,
    items: page.items.map((item) => postDay(item, zone))
  };
}
async function fetchPostNavigation(baseUrl, id, signal, scope = "all") {
  return unwrap(await $fetch$1(`${requireBaseUrl(baseUrl)}/posts/${encodeURIComponent(id)}/navigation`, {
    query: { scope },
    signal,
    timeout: 1e4,
    retry: 0
  }));
}
async function fetchRelatedPosts(baseUrl, id, signal) {
  const zone = currentSiteTimeZone();
  return unwrap(await $fetch$1(`${requireBaseUrl(baseUrl)}/posts/${encodeURIComponent(id)}/related`, {
    signal,
    timeout: 1e4,
    retry: 0
  })).map((post) => postDay(post, zone));
}
async function fetchPostInteraction(baseUrl, id) {
  return unwrap(await $fetch$1(`${requireBaseUrl(baseUrl)}/posts/${encodeURIComponent(id)}/interaction`, {
    headers: commentVisitorHeaders(),
    timeout: 1e4,
    retry: 0
  }));
}
async function recordPostView(baseUrl, id) {
  return unwrap(await $fetch$1(`${requireBaseUrl(baseUrl)}/posts/${encodeURIComponent(id)}/view`, {
    method: "POST",
    headers: commentVisitorHeaders(),
    timeout: 1e4,
    retry: 0
  }));
}
async function togglePostLike(baseUrl, id) {
  return unwrap(await $fetch$1(`${requireBaseUrl(baseUrl)}/posts/${encodeURIComponent(id)}/like`, {
    method: "POST",
    headers: commentVisitorHeaders(),
    timeout: 1e4,
    retry: 0
  }));
}
async function fetchArticleDetail(baseUrl, id, signal) {
  const zone = currentSiteTimeZone();
  const base = requireBaseUrl(baseUrl);
  const endpoint = /^\d+$/.test(id) ? `/posts/${encodeURIComponent(id)}` : `/posts/by-slug/${encodeURIComponent(id)}`;
  return postDay(unwrap(await $fetch$1(`${base}${endpoint}`, {
    signal,
    timeout: 1e4,
    retry: 0
  })), zone);
}
async function fetchPostPreview(baseUrl, token, signal) {
  if (!postPreviewToken(token)) throw postPreviewError({ statusCode: 400 });
  const zone = currentSiteTimeZone();
  try {
    return postDay(unwrap(await $fetch$1(`${requireBaseUrl(baseUrl)}/posts/preview`, {
      query: { token },
      signal,
      cache: "no-store",
      referrerPolicy: "no-referrer",
      timeout: 1e4,
      retry: 0
    })), zone);
  } catch (error) {
    throw postPreviewError(error);
  }
}
function normalizeComment(item, zone) {
  return {
    ...item,
    time: siteDayKey(item.time, zone),
    replies: item.replies?.map((reply) => normalizeComment(reply, zone))
  };
}
async function fetchComments(baseUrl, id, signal) {
  const base = requireBaseUrl(baseUrl);
  const zone = currentSiteTimeZone();
  const data = unwrap(await $fetch$1(`${base}/posts/${encodeURIComponent(id)}/comments`, {
    headers: commentVisitorHeaders(),
    signal,
    timeout: 1e4,
    retry: 0
  }));
  return {
    items: data.items.map((item) => normalizeComment(item, zone)),
    total: data.total
  };
}
function commentVisitorHeaders() {
  const visitorId = ensureVisitorId();
  return visitorId ? { "X-Visitor-Id": visitorId } : {};
}
async function createComment(baseUrl, id, draft) {
  const headers = commentVisitorHeaders();
  const zone = currentSiteTimeZone();
  const businessDraft = { ...draft };
  delete businessDraft.website;
  delete businessDraft.formElapsedMs;
  const key = `blog-comment-submit:${await digestHex(JSON.stringify([
    baseUrl,
    id,
    headers,
    businessDraft
  ]))}`;
  let requestId = draft.requestId;
  try {
    requestId ??= sessionStorage.getItem(key) ?? randomUuid();
    sessionStorage.setItem(key, requestId);
  } catch {
    throw new Error("\u8BC4\u8BBA\u63D0\u4EA4\u51ED\u636E\u65E0\u6CD5\u4FDD\u5B58\uFF0C\u8BF7\u4FDD\u7559\u6B63\u6587\u5E76\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u3002");
  }
  const value = normalizeComment(unwrap(await $fetch$1(`${requireBaseUrl(baseUrl)}/posts/${encodeURIComponent(id)}/comments`, {
    method: "POST",
    body: {
      ...draft,
      requestId
    },
    headers,
    timeout: 1e4,
    retry: 0
  })), zone);
  try {
    sessionStorage.removeItem(key);
  } catch {
  }
  return value;
}
async function toggleCommentLike(baseUrl, id) {
  return unwrap(await $fetch$1(`${requireBaseUrl(baseUrl)}/comments/${id}/like`, {
    method: "POST",
    headers: commentVisitorHeaders(),
    timeout: 1e4,
    retry: 0
  }));
}

var mock_exports = /* @__PURE__ */ __exportAll({
  mockArticleDetail: () => mockArticleDetail,
  mockComments: () => mockComments,
  mockPostTabs: () => mockPostTabs,
  mockPosts: () => mockPosts,
  mockRelatedPosts: () => mockRelatedPosts,
  mockTocItems: () => mockTocItems
});
var mockPostTabs = [{
  label: "\u5168\u90E8\u6587\u7AE0",
  value: "all"
}, {
  label: "\u670B\u53CB\u5708",
  value: "moments"
}];
var handwrittenPosts = [
  {
    id: 1,
    title: "\u6DF1\u5165\u7406\u89E3 Vue3 \u7684\u54CD\u5E94\u5F0F\u539F\u7406\u67B6\u6784\u8BBE\u8BA1",
    summary: "Vue3 \u7684\u54CD\u5E94\u5F0F\u7CFB\u7EDF\u57FA\u4E8E Proxy \u548C Reflect \u5B9E\u73B0\uFF0C\u76F8\u6BD4 Vue2 \u7684 Object.defineProperty\uFF0C\u5B83\u6709\u7740\u66F4\u597D\u7684\u6027\u80FD\u548C\u66F4\u5E7F\u6CDB\u7684\u62E6\u622A\u80FD\u529B\u3002\u672C\u6587\u5C06\u5E26\u4F60\u4E00\u6B65\u6B65\u63A2\u7D22\u54CD\u5E94\u5F0F\u7CFB\u7EDF\u7684\u6838\u5FC3\u8BBE\u8BA1\u601D\u60F3...",
    cover: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=400&q=80",
    tags: [{
      label: "Vue3",
      color: "emerald"
    }, {
      label: "\u6027\u80FD\u4F18\u5316",
      color: "blue"
    }],
    category: "tech",
    readTime: 12,
    likes: 48,
    views: 1024,
    comments: 24,
    date: "2026-03-21",
    folder: "\u524D\u7AEF\u5F00\u53D1",
    pinned: true
  },
  {
    id: 2,
    title: "\u5173\u4E8E\u73B0\u4EE3\u5316\u4E2A\u4EBA\u535A\u5BA2\u4EA4\u4E92\u8BBE\u8BA1\u7684\u51E0\u4E2A\u601D\u8003\u6CD5\u5219",
    summary: "\u8BBE\u8BA1\u4E00\u4E2A\u535A\u5BA2\u4E0D\u5E94\u8BE5\u53EA\u662F\u5806\u780C\u6280\u672F\u6808\uFF0C\u66F4\u91CD\u8981\u7684\u662F\u5982\u4F55\u901A\u8FC7\u89C6\u89C9\u4F20\u8FBE\u535A\u4E3B\u7684\u4E2A\u4EBA\u54C1\u5473\u3002\u6781\u7B80\u4E3B\u4E49\u4E0D\u7B49\u4E8E\u7B80\u964B\uFF0C\u7EC6\u8282\u7684\u5904\u7406\u3001\u5FAE\u4EA4\u4E92\u7684\u8FD0\u7528\u4EE5\u53CA\u9605\u8BFB\u4F53\u9A8C\u7684\u6253\u78E8\u662F\u63D0\u5347\u8D28\u611F\u7684\u5173\u952E...",
    tags: [{
      label: "UI\u8BBE\u8BA1",
      color: "rose"
    }, {
      label: "CSS",
      color: "orange"
    }],
    category: "life",
    readTime: 8,
    likes: 36,
    views: 862,
    comments: 12,
    date: "2026-03-19",
    folder: "\u968F\u7B14\u65E5\u8BB0"
  },
  {
    id: 3,
    title: "\u96F6\u6210\u672C\u4F7F\u7528 GitHub Actions \u5B9E\u73B0\u6D41\u6C34\u7EBF\u81EA\u52A8\u5316\u6784\u5EFA\u90E8\u7F72",
    summary: "\u6BCF\u6B21\u5199\u5B8C\u6587\u7AE0\u8FD8\u8981\u624B\u52A8\u901A\u8FC7 FTP \u4E0A\u4F20\u670D\u52A1\u5668\uFF1F\u662F\u65F6\u5019\u62E5\u62B1\u73B0\u4EE3\u5316\u7684 CI/CD \u4E86\u3002\u8FD9\u7BC7\u6587\u7AE0\u5C06\u624B\u628A\u624B\u6559\u4F60\u914D\u7F6E GitHub Actions \u811A\u672C\uFF0C\u5B9E\u73B0\u4EE3\u7801\u63A8\u9001\u540E\u81EA\u52A8\u7F16\u8BD1\u90E8\u7F72...",
    cover: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=400&q=80",
    tags: [{
      label: "DevOps",
      color: "sky"
    }, {
      label: "Git",
      color: "emerald"
    }],
    category: "tech",
    readTime: 15,
    likes: 72,
    views: 756,
    comments: 8,
    date: "2026-03-15",
    folder: "DevOps"
  },
  {
    id: 4,
    title: "\u6DF1\u5165\u7406\u89E3\u524D\u7AEF\u6280\u672F\u67B6\u6784\u4E0E\u6027\u80FD\u4F18\u5316",
    summary: "\u8FD9\u662F\u4E00\u6BB5\u6A21\u62DF\u7684\u6587\u7AE0\u6458\u8981\u5185\u5BB9\uFF0C\u7528\u4E8E\u5C55\u793A\u6587\u7AE0\u5361\u7247\u5217\u8868\u3002\u6587\u7AE0\u5185\u5BB9\u6DB5\u76D6\u4E86\u5404\u79CD\u6280\u672F\u7EC6\u8282\u548C\u524D\u7AEF\u67B6\u6784\u601D\u8003\uFF0C\u5E0C\u671B\u80FD\u7ED9\u4F60\u5E26\u6765\u542F\u53D1...",
    tags: [{
      label: "\u6027\u80FD\u4F18\u5316",
      color: "blue"
    }, {
      label: "TypeScript",
      color: "emerald"
    }],
    category: "tech",
    readTime: 10,
    likes: 28,
    views: 534,
    comments: 6,
    date: "2026-03-08",
    folder: "\u524D\u7AEF\u5F00\u53D1"
  },
  {
    id: 5,
    title: "\u5173\u4E8E\u751F\u6D3B\u4E0E\u5DE5\u4F5C\u7684\u5E73\u8861\u601D\u8003\u6CD5\u5219",
    summary: "\u8FD9\u662F\u4E00\u6BB5\u6A21\u62DF\u7684\u6587\u7AE0\u6458\u8981\u5185\u5BB9\uFF0C\u7528\u4E8E\u5C55\u793A\u6587\u7AE0\u5361\u7247\u5217\u8868\u3002\u6587\u7AE0\u5185\u5BB9\u6DB5\u76D6\u4E86\u5404\u79CD\u751F\u6D3B\u611F\u609F\u548C\u5DE5\u4F5C\u601D\u8003\uFF0C\u5E0C\u671B\u80FD\u7ED9\u4F60\u5E26\u6765\u542F\u53D1...",
    tags: [{
      label: "\u751F\u6D3B\u65E5\u5E38",
      color: "rose"
    }, {
      label: "\u6444\u5F71",
      color: "amber"
    }],
    category: "life",
    readTime: 13,
    likes: 26,
    views: 648,
    comments: 10,
    date: "2026-02-20",
    folder: "\u968F\u7B14\u65E5\u8BB0"
  }
];
function generateMockPosts() {
  const titles = [
    {
      title: "TypeScript \u9AD8\u7EA7\u7C7B\u578B\u4F53\u64CD\u5B9E\u6218\u6307\u5357",
      summary: "\u4ECE Conditional Types \u5230 Template Literal Types\uFF0C\u901A\u8FC7\u5B9E\u9645\u6848\u4F8B\u6DF1\u5165\u638C\u63E1 TypeScript \u7C7B\u578B\u7F16\u7A0B\u7684\u6838\u5FC3\u6280\u5DE7\u4E0E\u5E38\u89C1\u6A21\u5F0F\u3002",
      category: "tech",
      folder: "\u524D\u7AEF\u5F00\u53D1",
      tags: [{
        label: "TypeScript",
        color: "blue"
      }, {
        label: "Vue3",
        color: "emerald"
      }]
    },
    {
      title: "\u7528 Nuxt3 \u642D\u5EFA\u5168\u6808\u535A\u5BA2\u7684\u5B8C\u6574\u5386\u7A0B",
      summary: "\u4ECE\u9879\u76EE\u521D\u59CB\u5316\u5230\u90E8\u7F72\u4E0A\u7EBF\uFF0C\u8BB0\u5F55\u4F7F\u7528 Nuxt3 \u6784\u5EFA\u4E2A\u4EBA\u535A\u5BA2\u8FC7\u7A0B\u4E2D\u9047\u5230\u7684\u5751\u548C\u89E3\u51B3\u65B9\u6848\u3002",
      category: "tech",
      folder: "\u524D\u7AEF\u5F00\u53D1",
      tags: [{
        label: "Vue3",
        color: "emerald"
      }, {
        label: "Node.js",
        color: "blue"
      }]
    },
    {
      title: "\u5468\u672B\u9A91\u884C\uFF1A\u4ECE\u57CE\u5E02\u5230\u5C71\u91CE\u7684 50 \u516C\u91CC",
      summary: "\u8BB0\u5F55\u4E00\u6B21\u5468\u672B\u4ECE\u5E02\u533A\u51FA\u53D1\u9A91\u884C\u5230\u90CA\u5916\u5C71\u91CE\u7684\u65C5\u7A0B\uFF0C\u6CBF\u9014\u98CE\u666F\u548C\u4E00\u4E9B\u5173\u4E8E\u653E\u6162\u811A\u6B65\u7684\u611F\u609F\u3002",
      category: "life",
      folder: "\u968F\u7B14\u65E5\u8BB0",
      tags: [{
        label: "\u751F\u6D3B\u65E5\u5E38",
        color: "amber"
      }, {
        label: "\u6444\u5F71",
        color: "rose"
      }]
    },
    {
      title: "CSS Container Queries \u5F7B\u5E95\u6539\u53D8\u54CD\u5E94\u5F0F\u8BBE\u8BA1",
      summary: "Container Queries \u8BA9\u7EC4\u4EF6\u53EF\u4EE5\u6839\u636E\u81EA\u8EAB\u5BB9\u5668\u5927\u5C0F\u8C03\u6574\u6837\u5F0F\uFF0C\u4E0D\u518D\u4F9D\u8D56\u89C6\u53E3\u5BBD\u5EA6\uFF0C\u771F\u6B63\u5B9E\u73B0\u7EC4\u4EF6\u7EA7\u54CD\u5E94\u5F0F\u3002",
      category: "tech",
      folder: "\u524D\u7AEF\u5F00\u53D1",
      tags: [{
        label: "CSS",
        color: "sky"
      }, {
        label: "\u6027\u80FD\u4F18\u5316",
        color: "blue"
      }]
    },
    {
      title: "\u8BFB\u300A\u7F6E\u8EAB\u4E8B\u5185\u300B\uFF1A\u7406\u89E3\u4E2D\u56FD\u7ECF\u6D4E\u7684\u5FAE\u89C2\u89C6\u89D2",
      summary: "\u5170\u5C0F\u6B22\u7684\u8FD9\u672C\u4E66\u7528\u901A\u4FD7\u6613\u61C2\u7684\u65B9\u5F0F\u89E3\u91CA\u4E86\u5730\u65B9\u653F\u5E9C\u7684\u7ECF\u6D4E\u884C\u4E3A\u903B\u8F91\uFF0C\u8BFB\u5B8C\u5BF9\u5F88\u591A\u653F\u7B56\u6709\u4E86\u65B0\u7406\u89E3\u3002",
      category: "life",
      folder: "\u968F\u7B14\u65E5\u8BB0",
      tags: [{
        label: "\u751F\u6D3B\u65E5\u5E38",
        color: "orange"
      }, {
        label: "\u6444\u5F71",
        color: "amber"
      }]
    },
    {
      title: "Vite 5.0 \u65B0\u7279\u6027\u4E0E\u8FC1\u79FB\u6307\u5357",
      summary: "Vite 5.0 \u5E26\u6765\u4E86 Rollup 4 \u96C6\u6210\u3001\u66F4\u5FEB\u7684\u51B7\u542F\u52A8\u901F\u5EA6\u548C\u6539\u8FDB\u7684 SSR \u652F\u6301\uFF0C\u672C\u6587\u603B\u7ED3\u5173\u952E\u53D8\u5316\u4E0E\u8FC1\u79FB\u6B65\u9AA4\u3002",
      category: "tech",
      folder: "DevOps",
      tags: [{
        label: "Webpack",
        color: "emerald"
      }, {
        label: "\u6027\u80FD\u4F18\u5316",
        color: "orange"
      }]
    },
    {
      title: "\u72EC\u5C45\u7B2C\u4E09\u5E74\uFF1A\u4E00\u4E9B\u5173\u4E8E\u5B64\u72EC\u4E0E\u81EA\u7531\u7684\u788E\u788E\u5FF5",
      summary: "\u72EC\u5C45\u751F\u6D3B\u5E76\u4E0D\u603B\u662F\u6D6A\u6F2B\u7684\uFF0C\u4F46\u5B83\u6559\u4F1A\u4E86\u6211\u5982\u4F55\u4E0E\u81EA\u5DF1\u76F8\u5904\u3002\u8BB0\u5F55\u4E00\u4E9B\u65E5\u5E38\u7247\u6BB5\u548C\u5FC3\u7406\u53D8\u5316\u3002",
      category: "life",
      folder: "\u968F\u7B14\u65E5\u8BB0",
      tags: [{
        label: "\u751F\u6D3B\u65E5\u5E38",
        color: "rose"
      }, {
        label: "\u6444\u5F71",
        color: "amber"
      }]
    },
    {
      title: "Node.js \u4E8B\u4EF6\u5FAA\u73AF\u673A\u5236\u6DF1\u5EA6\u89E3\u6790",
      summary: "\u4ECE libuv \u5230 V8\uFF0C\u8BE6\u89E3 Node.js \u4E8B\u4EF6\u5FAA\u73AF\u7684\u516D\u4E2A\u9636\u6BB5\u3001microtask \u961F\u5217\u4E0E process.nextTick \u7684\u6267\u884C\u65F6\u673A\u3002",
      category: "tech",
      folder: "\u540E\u7AEF\u6280\u672F",
      tags: [{
        label: "Node.js",
        color: "emerald"
      }, {
        label: "\u7B97\u6CD5",
        color: "blue"
      }]
    },
    {
      title: "Docker Compose \u5B9E\u6218\uFF1A\u672C\u5730\u5F00\u53D1\u73AF\u5883\u4E00\u952E\u542F\u52A8",
      summary: "\u4F7F\u7528 Docker Compose \u7F16\u6392\u524D\u7AEF + \u540E\u7AEF + \u6570\u636E\u5E93\u7684\u672C\u5730\u5F00\u53D1\u73AF\u5883\uFF0C\u544A\u522B\u624B\u52A8\u914D\u7F6E\u4F9D\u8D56\u7684\u70E6\u607C\u3002",
      category: "tech",
      folder: "DevOps",
      tags: [{
        label: "Docker",
        color: "sky"
      }, {
        label: "DevOps",
        color: "blue"
      }]
    },
    {
      title: "\u65E5\u672C\u5173\u897F\u4E03\u65E5\u6E38\u6444\u5F71\u624B\u8BB0",
      summary: "\u4EAC\u90FD\u7684\u5BFA\u5E99\u3001\u5927\u962A\u7684\u8857\u5934\u3001\u5948\u826F\u7684\u5C0F\u9E7F\uFF0C\u7528\u955C\u5934\u8BB0\u5F55\u5173\u897F\u5730\u533A\u7684\u98CE\u571F\u4EBA\u60C5\u4E0E\u7F8E\u98DF\u4F53\u9A8C\u3002",
      category: "life",
      folder: "\u968F\u7B14\u65E5\u8BB0",
      tags: [{
        label: "\u6444\u5F71",
        color: "orange"
      }, {
        label: "\u751F\u6D3B\u65E5\u5E38",
        color: "rose"
      }]
    },
    {
      title: "pnpm Workspace \u4E0E Monorepo \u5B9E\u8DF5\u603B\u7ED3",
      summary: "\u5728\u591A\u4E2A\u9879\u76EE\u5171\u4EAB\u4F9D\u8D56\u548C\u4EE3\u7801\u65F6\uFF0Cpnpm workspace \u63D0\u4F9B\u4E86\u7B80\u6D01\u800C\u5F3A\u5927\u7684\u89E3\u51B3\u65B9\u6848\u3002\u603B\u7ED3\u5B9E\u9645\u4F7F\u7528\u4E2D\u7684\u914D\u7F6E\u6280\u5DE7\u548C\u8E29\u5751\u8BB0\u5F55\u3002",
      category: "tech",
      folder: "DevOps",
      tags: [{
        label: "Node.js",
        color: "orange"
      }, {
        label: "DevOps",
        color: "emerald"
      }]
    },
    {
      title: "Web Animation API\uFF1A\u544A\u522B CSS \u52A8\u753B\u7684\u5C40\u9650",
      summary: "Web Animation API \u63D0\u4F9B\u4E86\u6BD4 CSS \u52A8\u753B\u66F4\u7CBE\u7EC6\u7684\u63A7\u5236\u80FD\u529B\uFF0C\u652F\u6301\u6682\u505C\u3001\u5012\u653E\u3001\u901F\u5EA6\u63A7\u5236\u7B49\u9AD8\u7EA7\u529F\u80FD\u3002",
      category: "tech",
      folder: "\u524D\u7AEF\u5F00\u53D1",
      tags: [{
        label: "CSS",
        color: "rose"
      }, {
        label: "TypeScript",
        color: "blue"
      }]
    },
    {
      title: "\u517B\u732B\u534A\u5E74\u7684\u5FEB\u4E50\u4E0E\u5D29\u6E83\u77AC\u95F4",
      summary: "\u4ECE\u9886\u517B\u5230\u73B0\u5728\u534A\u5E74\uFF0C\u6A58\u732B\u80D6\u864E\u5E26\u6765\u4E86\u65E0\u6570\u6B22\u4E50\u548C\u4E00\u4E9B\u610F\u60F3\u4E0D\u5230\u7684\u6311\u6218\u3002\u5206\u4EAB\u65B0\u624B\u732B\u5974\u7684\u65E5\u5E38\u3002",
      category: "life",
      folder: "\u968F\u7B14\u65E5\u8BB0",
      tags: [{
        label: "\u751F\u6D3B\u65E5\u5E38",
        color: "amber"
      }, {
        label: "\u6444\u5F71",
        color: "rose"
      }]
    },
    {
      title: "Rust \u5165\u95E8\uFF1A\u4ECE\u6240\u6709\u6743\u5230\u751F\u547D\u5468\u671F",
      summary: "\u4F5C\u4E3A\u524D\u7AEF\u5F00\u53D1\u8005\u5B66\u4E60 Rust \u7684\u7B2C\u4E00\u6B65\uFF0C\u6240\u6709\u6743\u548C\u751F\u547D\u5468\u671F\u662F\u6700\u5927\u7684\u5FC3\u667A\u8F6C\u53D8\u3002\u7528 JS \u601D\u7EF4\u7C7B\u6BD4\u5E2E\u52A9\u7406\u89E3\u3002",
      category: "tech",
      folder: "\u540E\u7AEF\u6280\u672F",
      tags: [{
        label: "Rust",
        color: "orange"
      }, {
        label: "\u7B97\u6CD5",
        color: "amber"
      }]
    },
    {
      title: "ESLint Flat Config \u8FC1\u79FB\u5B9E\u5F55",
      summary: "\u4ECE .eslintrc \u8FC1\u79FB\u5230 eslint.config.js \u7684\u5B8C\u6574\u8FC7\u7A0B\u8BB0\u5F55\uFF0C\u5305\u62EC\u63D2\u4EF6\u517C\u5BB9\u6027\u5904\u7406\u548C\u81EA\u5B9A\u4E49\u89C4\u5219\u914D\u7F6E\u3002",
      category: "tech",
      folder: "DevOps",
      tags: [{
        label: "TypeScript",
        color: "blue"
      }, {
        label: "DevOps",
        color: "emerald"
      }]
    },
    {
      title: "\u6211\u7684 2025 \u5E74\u5EA6\u4E66\u5355\u56DE\u987E",
      summary: "\u56DE\u987E\u8FC7\u53BB\u4E00\u5E74\u8BFB\u8FC7\u7684 24 \u672C\u4E66\uFF0C\u4ECE\u6280\u672F\u7C7B\u5230\u6587\u5B66\u5C0F\u8BF4\uFF0C\u6311\u9009\u51FA\u6700\u503C\u5F97\u63A8\u8350\u7684 5 \u672C\u3002",
      category: "life",
      folder: "\u968F\u7B14\u65E5\u8BB0",
      tags: [{
        label: "\u751F\u6D3B\u65E5\u5E38",
        color: "amber"
      }, {
        label: "\u6444\u5F71",
        color: "orange"
      }]
    },
    {
      title: "WebSocket \u5B9E\u65F6\u901A\u4FE1\u65B9\u6848\u5BF9\u6BD4\u4E0E\u9009\u578B",
      summary: "\u5BF9\u6BD4 WebSocket\u3001SSE\u3001Long Polling \u4E09\u79CD\u5B9E\u65F6\u901A\u4FE1\u65B9\u6848\u7684\u9002\u7528\u573A\u666F\u3001\u6027\u80FD\u7279\u70B9\u548C\u5B9E\u73B0\u590D\u6742\u5EA6\u3002",
      category: "tech",
      folder: "\u540E\u7AEF\u6280\u672F",
      tags: [{
        label: "Node.js",
        color: "sky"
      }, {
        label: "\u6570\u636E\u5E93",
        color: "blue"
      }]
    },
    {
      title: "Figma \u5230\u4EE3\u7801\uFF1A\u8BBE\u8BA1\u7A3F\u8FD8\u539F\u7684\u5DE5\u7A0B\u5316\u5B9E\u8DF5",
      summary: "\u5982\u4F55\u5EFA\u7ACB\u8BBE\u8BA1\u7CFB\u7EDF\u4E0E\u524D\u7AEF\u7EC4\u4EF6\u5E93\u7684\u6620\u5C04\u5173\u7CFB\uFF0C\u8BA9\u8BBE\u8BA1\u7A3F\u5230\u4EE3\u7801\u7684\u8F6C\u5316\u8FC7\u7A0B\u66F4\u52A0\u9AD8\u6548\u548C\u53EF\u63A7\u3002",
      category: "tech",
      folder: "\u524D\u7AEF\u5F00\u53D1",
      tags: [{
        label: "UI\u8BBE\u8BA1",
        color: "rose"
      }, {
        label: "CSS",
        color: "emerald"
      }]
    },
    {
      title: "\u4E00\u4E2A\u4EBA\u7684\u5496\u5561\u9986\u5DE1\u793C\uFF1A\u57CE\u5E02\u89D2\u843D\u7684\u6E29\u6696",
      summary: "\u63A2\u8BBF\u4E86\u672C\u5730\u5341\u51E0\u5BB6\u72EC\u7ACB\u5496\u5561\u9986\uFF0C\u8BB0\u5F55\u6BCF\u5BB6\u5E97\u7684\u7279\u8272\u996E\u54C1\u3001\u7A7A\u95F4\u8BBE\u8BA1\u548C\u90A3\u4E9B\u5B89\u9759\u7684\u4E0B\u5348\u65F6\u5149\u3002",
      category: "life",
      folder: "\u968F\u7B14\u65E5\u8BB0",
      tags: [{
        label: "\u751F\u6D3B\u65E5\u5E38",
        color: "amber"
      }, {
        label: "\u6444\u5F71",
        color: "orange"
      }]
    },
    {
      title: "SQLite \u5728\u73B0\u4EE3 Web \u5F00\u53D1\u4E2D\u7684\u590D\u5174",
      summary: "\u4ECE Cloudflare D1 \u5230 Turso\uFF0CSQLite \u6B63\u4EE5\u65B0\u7684\u59FF\u6001\u91CD\u56DE Web \u5F00\u53D1\u821E\u53F0\u3002\u63A2\u8BA8\u5176\u5728\u8FB9\u7F18\u8BA1\u7B97\u573A\u666F\u7684\u4F18\u52BF\u3002",
      category: "tech",
      folder: "\u540E\u7AEF\u6280\u672F",
      tags: [{
        label: "\u6570\u636E\u5E93",
        color: "blue"
      }, {
        label: "Node.js",
        color: "sky"
      }]
    },
    {
      title: "TailwindCSS vs SCSS\uFF1A\u6211\u4E3A\u4EC0\u4E48\u9009\u62E9\u4E86\u540E\u8005",
      summary: "\u5728\u535A\u5BA2\u9879\u76EE\u7684\u6280\u672F\u9009\u578B\u4E2D\uFF0C\u5BF9\u6BD4\u4E86\u4E24\u79CD\u6837\u5F0F\u65B9\u6848\u7684\u4F18\u52A3\uFF0C\u6700\u7EC8\u9009\u62E9 SCSS \u7684\u539F\u56E0\u548C\u5B9E\u9645\u4F53\u9A8C\u3002",
      category: "tech",
      folder: "\u524D\u7AEF\u5F00\u53D1",
      tags: [{
        label: "CSS",
        color: "sky"
      }, {
        label: "Tailwind",
        color: "orange"
      }]
    },
    {
      title: "\u6625\u65E5\u5F92\u6B65\uFF1A\u7A7F\u8D8A\u57CE\u5E02\u7EFF\u9053\u7684\u5468\u672B",
      summary: "\u8D81\u7740\u6625\u5929\u597D\u5929\u6C14\uFF0C\u6CBF\u7740\u57CE\u5E02\u7EFF\u9053\u5F92\u6B65\u4E86 15 \u516C\u91CC\u3002\u8BB0\u5F55\u6CBF\u9014\u7684\u82B1\u82B1\u8349\u8349\u548C\u5076\u9047\u7684\u5C0F\u60CA\u559C\u3002",
      category: "life",
      folder: "\u968F\u7B14\u65E5\u8BB0",
      tags: [{
        label: "\u751F\u6D3B\u65E5\u5E38",
        color: "emerald"
      }, {
        label: "\u6444\u5F71",
        color: "amber"
      }]
    },
    {
      title: "Vue3 \u7EC4\u5408\u5F0F\u51FD\u6570\u8BBE\u8BA1\u6A21\u5F0F\u4E0E\u6700\u4F73\u5B9E\u8DF5",
      summary: "\u603B\u7ED3\u5728\u5B9E\u9645\u9879\u76EE\u4E2D\u7F16\u5199 composables \u7684\u5E38\u89C1\u6A21\u5F0F\uFF1A\u53C2\u6570\u5F52\u4E00\u5316\u3001\u8FD4\u56DE\u503C\u8BBE\u8BA1\u3001\u526F\u4F5C\u7528\u7BA1\u7406\u7B49\u3002",
      category: "tech",
      folder: "\u524D\u7AEF\u5F00\u53D1",
      tags: [{
        label: "Vue3",
        color: "emerald"
      }, {
        label: "TypeScript",
        color: "blue"
      }]
    },
    {
      title: "Git \u5DE5\u4F5C\u6D41\u5BF9\u6BD4\uFF1AGitFlow vs Trunk-Based",
      summary: "\u5728\u56E2\u961F\u534F\u4F5C\u4E2D\u9009\u62E9\u5408\u9002\u7684 Git \u5206\u652F\u7B56\u7565\u81F3\u5173\u91CD\u8981\u3002\u5BF9\u6BD4\u4E24\u79CD\u4E3B\u6D41\u5DE5\u4F5C\u6D41\u7684\u9002\u7528\u573A\u666F\u548C\u4F18\u7F3A\u70B9\u3002",
      category: "tech",
      folder: "DevOps",
      tags: [{
        label: "Git",
        color: "orange"
      }, {
        label: "DevOps",
        color: "sky"
      }]
    },
    {
      title: "\u505A\u83DC\u8FD9\u4EF6\u5C0F\u4E8B\uFF1A\u6211\u7684\u53A8\u623F\u5B9E\u9A8C\u8BB0\u5F55",
      summary: "\u4ECE\u5B8C\u5168\u4E0D\u4F1A\u505A\u996D\u5230\u80FD\u505A\u51FA\u51E0\u9053\u50CF\u6837\u7684\u83DC\uFF0C\u8BB0\u5F55\u8FD9\u534A\u5E74\u5728\u53A8\u623F\u91CC\u7684\u5C1D\u8BD5\u3001\u5931\u8D25\u548C\u5C0F\u6210\u5C31\u3002",
      category: "life",
      folder: "\u968F\u7B14\u65E5\u8BB0",
      tags: [{
        label: "\u751F\u6D3B\u65E5\u5E38",
        color: "rose"
      }, {
        label: "\u6444\u5F71",
        color: "amber"
      }]
    },
    {
      title: "\u6D4F\u89C8\u5668\u6E32\u67D3\u7BA1\u7EBF\uFF1A\u4ECE HTML \u5230\u50CF\u7D20\u7684\u5168\u8FC7\u7A0B",
      summary: "\u89E3\u6790\u6D4F\u89C8\u5668\u5C06 HTML/CSS/JS \u8F6C\u5316\u4E3A\u5C4F\u5E55\u50CF\u7D20\u7684\u5B8C\u6574\u6E32\u67D3\u7BA1\u7EBF\uFF0C\u7406\u89E3\u56DE\u6D41\u4E0E\u91CD\u7ED8\u7684\u6027\u80FD\u5F71\u54CD\u3002",
      category: "tech",
      folder: "\u524D\u7AEF\u5F00\u53D1",
      tags: [{
        label: "\u6027\u80FD\u4F18\u5316",
        color: "blue"
      }, {
        label: "CSS",
        color: "emerald"
      }]
    },
    {
      title: "Zod + TypeScript\uFF1A\u8FD0\u884C\u65F6\u7C7B\u578B\u6821\u9A8C\u7684\u6700\u4F73\u642D\u6863",
      summary: "Zod \u63D0\u4F9B\u4E86\u58F0\u660E\u5F0F\u7684 schema \u9A8C\u8BC1\u80FD\u529B\uFF0C\u914D\u5408 TypeScript \u7684\u7C7B\u578B\u63A8\u65AD\uFF0C\u8BA9\u524D\u540E\u7AEF\u6570\u636E\u6821\u9A8C\u53D8\u5F97\u4F18\u96C5\u53EF\u9760\u3002",
      category: "tech",
      folder: "\u524D\u7AEF\u5F00\u53D1",
      tags: [{
        label: "TypeScript",
        color: "sky"
      }, {
        label: "Node.js",
        color: "blue"
      }]
    },
    {
      title: "\u7535\u5F71\u300A\u8FC7\u6625\u5929\u300B\uFF1A\u5C11\u5973\u89C6\u89D2\u4E0B\u7684\u6DF1\u6E2F\u8FB9\u5883",
      summary: "\u4E00\u90E8\u5173\u4E8E\u9752\u6625\u3001\u8EAB\u4EFD\u548C\u8FB9\u754C\u7684\u7535\u5F71\u3002\u7528\u51B7\u9759\u514B\u5236\u7684\u955C\u5934\u8BB2\u8FF0\u4E86\u4E00\u4E2A\u6DF1\u6E2F\u8D70\u79C1\u5C11\u5973\u7684\u6210\u957F\u6545\u4E8B\u3002",
      category: "life",
      folder: "\u968F\u7B14\u65E5\u8BB0",
      tags: [{
        label: "\u751F\u6D3B\u65E5\u5E38",
        color: "rose"
      }, {
        label: "\u6444\u5F71",
        color: "orange"
      }]
    },
    {
      title: "Nginx \u914D\u7F6E\u901F\u67E5\u4E0E\u5E38\u89C1\u8E29\u5751\u8BB0\u5F55",
      summary: "\u603B\u7ED3\u65E5\u5E38\u90E8\u7F72\u4E2D\u6700\u5E38\u7528\u7684 Nginx \u914D\u7F6E\u6A21\u677F\uFF1A\u53CD\u5411\u4EE3\u7406\u3001HTTPS\u3001gzip\u3001\u7F13\u5B58\u7B56\u7565\u3001SPA \u8DEF\u7531\u7B49\u3002",
      category: "tech",
      folder: "DevOps",
      tags: [{
        label: "Linux",
        color: "emerald"
      }, {
        label: "DevOps",
        color: "sky"
      }]
    },
    {
      title: "\u5173\u4E8E\u6781\u7B80\u4E3B\u4E49\u751F\u6D3B\u7684\u4E00\u4E9B\u8BEF\u89E3",
      summary: "\u6781\u7B80\u4E0D\u662F\u6254\u6389\u6240\u6709\u4E1C\u897F\uFF0C\u800C\u662F\u7559\u4E0B\u771F\u6B63\u91CD\u8981\u7684\u3002\u5206\u4EAB\u5B9E\u8DF5\u6781\u7B80\u4E3B\u4E49\u4E24\u5E74\u540E\u7684\u771F\u5B9E\u611F\u53D7\u548C\u53CD\u601D\u3002",
      category: "life",
      folder: "\u968F\u7B14\u65E5\u8BB0",
      tags: [{
        label: "\u751F\u6D3B\u65E5\u5E38",
        color: "amber"
      }, {
        label: "\u6444\u5F71",
        color: "rose"
      }]
    },
    {
      title: "Vercel Edge Functions \u5B9E\u6218\u4F53\u9A8C",
      summary: "\u5728\u8FB9\u7F18\u8282\u70B9\u8FD0\u884C\u670D\u52A1\u7AEF\u903B\u8F91\uFF0CVercel Edge Functions \u5E26\u6765\u4E86\u6781\u4F4E\u7684\u51B7\u542F\u52A8\u65F6\u95F4\u3002\u901A\u8FC7\u5B9E\u9645\u9879\u76EE\u4F53\u9A8C\u5176\u80FD\u529B\u4E0E\u9650\u5236\u3002",
      category: "tech",
      folder: "\u540E\u7AEF\u6280\u672F",
      tags: [{
        label: "Node.js",
        color: "blue"
      }, {
        label: "DevOps",
        color: "sky"
      }]
    },
    {
      title: "UnoCSS \u539F\u5B50\u5316\u65B9\u6848\u6DF1\u5EA6\u4F53\u9A8C\u62A5\u544A",
      summary: "\u4F5C\u4E3A TailwindCSS \u7684\u66FF\u4EE3\u65B9\u6848\uFF0CUnoCSS \u4EE5\u66F4\u7075\u6D3B\u7684\u9884\u8BBE\u673A\u5236\u548C\u66F4\u5FEB\u7684\u6784\u5EFA\u901F\u5EA6\u5438\u5F15\u4E86\u8D8A\u6765\u8D8A\u591A\u7684\u5F00\u53D1\u8005\u3002",
      category: "tech",
      folder: "\u524D\u7AEF\u5F00\u53D1",
      tags: [{
        label: "CSS",
        color: "emerald"
      }, {
        label: "Tailwind",
        color: "sky"
      }]
    },
    {
      title: "\u7ED9\u65B0\u624B\u7684 Linux \u547D\u4EE4\u884C\u751F\u5B58\u6307\u5357",
      summary: "\u6574\u7406\u4E86\u65E5\u5E38\u5F00\u53D1\u4E2D\u6700\u5E38\u7528\u7684 Linux \u547D\u4EE4\uFF0C\u9644\u5E26\u5B9E\u9645\u4F7F\u7528\u573A\u666F\u8BF4\u660E\uFF0C\u5E2E\u52A9\u65B0\u624B\u5FEB\u901F\u4E0A\u624B\u547D\u4EE4\u884C\u64CD\u4F5C\u3002",
      category: "tech",
      folder: "DevOps",
      tags: [{
        label: "Linux",
        color: "orange"
      }, {
        label: "Git",
        color: "blue"
      }]
    },
    {
      title: "\u590F\u591C\u7684\u661F\u7A7A\uFF1A\u7B2C\u4E00\u6B21\u5929\u6587\u89C2\u6D4B\u8BB0\u5F55",
      summary: "\u5165\u624B\u4E86\u4E00\u53F0\u5165\u95E8\u7EA7\u5929\u6587\u671B\u8FDC\u955C\uFF0C\u5728\u8FDC\u79BB\u57CE\u5E02\u706F\u5149\u7684\u90CA\u5916\u7B2C\u4E00\u6B21\u770B\u5230\u4E86\u571F\u661F\u73AF\u548C\u6728\u661F\u7684\u536B\u661F\u3002",
      category: "life",
      folder: "\u968F\u7B14\u65E5\u8BB0",
      tags: [{
        label: "\u6444\u5F71",
        color: "sky"
      }, {
        label: "\u751F\u6D3B\u65E5\u5E38",
        color: "amber"
      }]
    },
    {
      title: "HTTP/3 \u4E0E QUIC \u534F\u8BAE\u89E3\u8BFB",
      summary: "\u57FA\u4E8E UDP \u7684 QUIC \u534F\u8BAE\u5982\u4F55\u89E3\u51B3 TCP \u961F\u5934\u963B\u585E\u95EE\u9898\uFF1FHTTP/3 \u7684\u666E\u53CA\u73B0\u72B6\u4E0E\u5B9E\u9645\u6027\u80FD\u63D0\u5347\u5206\u6790\u3002",
      category: "tech",
      folder: "\u540E\u7AEF\u6280\u672F",
      tags: [{
        label: "Node.js",
        color: "blue"
      }, {
        label: "\u7B97\u6CD5",
        color: "emerald"
      }]
    },
    {
      title: "\u5199\u7ED9\u81EA\u5DF1\u7684\u5E74\u4E2D\u590D\u76D8",
      summary: "\u534A\u5E74\u8FC7\u53BB\u4E86\uFF0C\u56DE\u987E\u5E74\u521D\u5B9A\u4E0B\u7684\u76EE\u6807\u5B8C\u6210\u4E86\u591A\u5C11\uFF1F\u54EA\u4E9B\u505A\u5230\u4E86\uFF0C\u54EA\u4E9B\u9700\u8981\u8C03\u6574\uFF0C\u4EE5\u53CA\u4E0B\u534A\u5E74\u7684\u8BA1\u5212\u3002",
      category: "life",
      folder: "\u5DE5\u4F5C\u590D\u76D8",
      tags: [{
        label: "\u751F\u6D3B\u65E5\u5E38",
        color: "orange"
      }, {
        label: "\u6444\u5F71",
        color: "amber"
      }]
    },
    {
      title: "Playwright \u81EA\u52A8\u5316\u6D4B\u8BD5\u5165\u95E8\u4E0E\u5B9E\u8DF5",
      summary: "\u5BF9\u6BD4 Cypress \u548C Puppeteer\uFF0CPlaywright \u5728\u8DE8\u6D4F\u89C8\u5668\u652F\u6301\u548C API \u8BBE\u8BA1\u4E0A\u6709\u660E\u663E\u4F18\u52BF\u3002\u4ECE\u96F6\u5F00\u59CB\u642D\u5EFA\u6D4B\u8BD5\u6846\u67B6\u3002",
      category: "tech",
      folder: "DevOps",
      tags: [{
        label: "TypeScript",
        color: "emerald"
      }, {
        label: "DevOps",
        color: "sky"
      }]
    },
    {
      title: "SCSS \u6A21\u5757\u5316\u67B6\u6784\uFF1A\u4ECE\u6DF7\u4E71\u5230\u6709\u5E8F",
      summary: "\u5F53\u9879\u76EE\u6837\u5F0F\u6587\u4EF6\u8D8A\u6765\u8D8A\u591A\u65F6\uFF0C\u5982\u4F55\u901A\u8FC7\u5408\u7406\u7684\u76EE\u5F55\u7ED3\u6784\u3001\u53D8\u91CF\u7BA1\u7406\u548C mixin \u8BBE\u8BA1\u4FDD\u6301\u6837\u5F0F\u4EE3\u7801\u7684\u53EF\u7EF4\u62A4\u6027\u3002",
      category: "tech",
      folder: "\u524D\u7AEF\u5F00\u53D1",
      tags: [{
        label: "CSS",
        color: "rose"
      }, {
        label: "UI\u8BBE\u8BA1",
        color: "blue"
      }]
    },
    {
      title: "\u6DF1\u591C\u7535\u53F0\uFF1A\u90A3\u4E9B\u966A\u6211\u5199\u4EE3\u7801\u7684\u97F3\u4E50",
      summary: "\u6574\u7406\u4E86\u4E00\u4EFD\u9002\u5408\u6DF1\u591C\u7F16\u7801\u65F6\u542C\u7684\u64AD\u653E\u5217\u8868\uFF0C\u4ECE Lo-Fi \u5230\u540E\u6447\uFF0C\u5E2E\u52A9\u8FDB\u5165\u5FC3\u6D41\u72B6\u6001\u7684\u80CC\u666F\u97F3\u4E50\u63A8\u8350\u3002",
      category: "life",
      folder: "\u968F\u7B14\u65E5\u8BB0",
      tags: [{
        label: "\u751F\u6D3B\u65E5\u5E38",
        color: "rose"
      }, {
        label: "\u6444\u5F71",
        color: "amber"
      }]
    },
    {
      title: "IndexedDB \u5B8C\u5168\u6307\u5357\uFF1A\u6D4F\u89C8\u5668\u7AEF\u5927\u6570\u636E\u5B58\u50A8",
      summary: "\u5F53 localStorage \u7684 5MB \u4E0D\u591F\u7528\u65F6\uFF0CIndexedDB \u63D0\u4F9B\u4E86\u5F02\u6B65\u3001\u4E8B\u52A1\u6027\u7684\u5927\u5BB9\u91CF\u5BA2\u6237\u7AEF\u5B58\u50A8\u65B9\u6848\u3002",
      category: "tech",
      folder: "\u524D\u7AEF\u5F00\u53D1",
      tags: [{
        label: "TypeScript",
        color: "blue"
      }, {
        label: "\u6027\u80FD\u4F18\u5316",
        color: "sky"
      }]
    },
    {
      title: "\u6BD5\u4E1A\u4E09\u5E74\u7684\u804C\u4E1A\u56DE\u987E\u4E0E\u601D\u8003",
      summary: "\u4ECE\u5B9E\u4E60\u5230\u6B63\u5F0F\u5DE5\u4F5C\uFF0C\u4E09\u5E74\u65F6\u95F4\u91CC\u6362\u4E86\u4E24\u4EFD\u5DE5\u4F5C\uFF0C\u7ECF\u5386\u4E86\u4E0D\u540C\u56E2\u961F\u6587\u5316\u3002\u5206\u4EAB\u804C\u4E1A\u9009\u62E9\u4E2D\u7684\u5F97\u4E0E\u5931\u3002",
      category: "life",
      folder: "\u5DE5\u4F5C\u590D\u76D8",
      tags: [{
        label: "\u751F\u6D3B\u65E5\u5E38",
        color: "orange"
      }, {
        label: "\u6444\u5F71",
        color: "amber"
      }]
    },
    {
      title: "WebGPU \u521D\u63A2\uFF1A\u4E0B\u4E00\u4EE3\u6D4F\u89C8\u5668\u56FE\u5F62 API",
      summary: "WebGPU \u4F5C\u4E3A WebGL \u7684\u7EE7\u4EFB\u8005\uFF0C\u63D0\u4F9B\u4E86\u66F4\u73B0\u4EE3\u7684 GPU \u7F16\u7A0B\u6A21\u578B\u3002\u4F53\u9A8C\u5176\u57FA\u672C\u7528\u6CD5\u5E76\u4E0E WebGL \u5BF9\u6BD4\u3002",
      category: "tech",
      folder: "\u524D\u7AEF\u5F00\u53D1",
      tags: [{
        label: "TypeScript",
        color: "emerald"
      }, {
        label: "\u6027\u80FD\u4F18\u5316",
        color: "rose"
      }]
    },
    {
      title: "Astro \u6846\u67B6\u4F53\u9A8C\uFF1A\u5185\u5BB9\u4F18\u5148\u7684\u9759\u6001\u7AD9\u70B9\u65B9\u6848",
      summary: "Astro \u7684 Islands Architecture \u53EA\u5728\u9700\u8981\u4EA4\u4E92\u7684\u5730\u65B9\u52A0\u8F7D JS\uFF0C\u975E\u5E38\u9002\u5408\u535A\u5BA2\u3001\u6587\u6863\u7C7B\u5185\u5BB9\u7AD9\u70B9\u3002",
      category: "tech",
      folder: "\u524D\u7AEF\u5F00\u53D1",
      tags: [{
        label: "React",
        color: "orange"
      }, {
        label: "Vue3",
        color: "sky"
      }]
    },
    {
      title: "\u9633\u53F0\u79CD\u83DC\u65E5\u8BB0\uFF1A\u4ECE\u79CD\u5B50\u5230\u6536\u83B7",
      summary: "\u5728\u9633\u53F0\u82B1\u76C6\u91CC\u79CD\u4E86\u756A\u8304\u3001\u8FA3\u6912\u548C\u8584\u8377\uFF0C\u8BB0\u5F55\u4E24\u4E2A\u6708\u6765\u7684\u751F\u957F\u8FC7\u7A0B\u548C\u79CD\u690D\u5FC3\u5F97\u3002",
      category: "life",
      folder: "\u968F\u7B14\u65E5\u8BB0",
      tags: [{
        label: "\u751F\u6D3B\u65E5\u5E38",
        color: "emerald"
      }, {
        label: "\u6444\u5F71",
        color: "amber"
      }]
    },
    {
      title: "\u524D\u7AEF\u76D1\u63A7\u4F53\u7CFB\u8BBE\u8BA1\uFF1A\u4ECE\u57CB\u70B9\u5230\u544A\u8B66",
      summary: "\u6784\u5EFA\u5B8C\u6574\u7684\u524D\u7AEF\u76D1\u63A7\u4F53\u7CFB\uFF1A\u6027\u80FD\u6307\u6807\u91C7\u96C6\u3001\u9519\u8BEF\u4E0A\u62A5\u3001\u7528\u6237\u884C\u4E3A\u8FFD\u8E2A\u3001\u544A\u8B66\u901A\u77E5\u7684\u67B6\u6784\u8BBE\u8BA1\u4E0E\u5B9E\u73B0\u3002",
      category: "tech",
      folder: "\u524D\u7AEF\u5F00\u53D1",
      tags: [{
        label: "\u6027\u80FD\u4F18\u5316",
        color: "blue"
      }, {
        label: "DevOps",
        color: "emerald"
      }]
    }
  ];
  const covers = [
    "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=400&q=80"
  ];
  const now = new Date(2026, 2, 21);
  const generated = [];
  for (let i = 0; i < titles.length; i++) {
    const item = titles[i];
    const id = i + 6;
    const daysAgo = i === 0 ? 0 : i === 1 ? 1 : i <= 4 ? Math.floor(i * 1.5) : Math.floor(i * 16);
    const date = new Date(now);
    date.setDate(date.getDate() - daysAgo);
    const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    const hasCover = i % 5 !== 2 && i % 5 !== 4;
    generated.push({
      id,
      title: item.title,
      summary: item.summary,
      cover: hasCover ? covers[i % covers.length] : void 0,
      tags: item.tags,
      category: item.category,
      readTime: 5 + i % 15,
      likes: 10 + i * 7 % 90,
      views: 200 + i * 37 % 1800,
      comments: i * 3 % 30,
      date: dateStr,
      folder: item.folder
    });
  }
  return generated;
}
var mockPosts = [...handwrittenPosts, ...generateMockPosts()].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
var mockArticleDetail = {
  id: "1",
  title: "\u6DF1\u5165\u7406\u89E3 Vue3 \u7684\u54CD\u5E94\u5F0F\u539F\u7406\u67B6\u6784\u8BBE\u8BA1",
  cover: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=1200&q=80",
  date: "2024-03-10",
  category: "\u524D\u7AEF\u67B6\u6784",
  readTime: "12 \u5206\u949F",
  views: 1024,
  likes: 48,
  comments: 4,
  content: [
    {
      type: "heading",
      level: 2,
      id: "intro",
      text: "\u5F15\u8A00\uFF1A\u4E3A\u4EC0\u4E48\u8981\u91CD\u65B0\u8BBE\u8BA1\u54CD\u5E94\u5F0F\u7CFB\u7EDF"
    },
    {
      type: "paragraph",
      text: "Vue.js \u4F5C\u4E3A\u76EE\u524D\u6700\u4E3B\u6D41\u7684\u524D\u7AEF\u6846\u67B6\u4E4B\u4E00\uFF0C\u5176\u6838\u5FC3\u7ADE\u4E89\u529B\u5C31\u5728\u4E8E\u300C\u54CD\u5E94\u5F0F\u6570\u636E\u9A71\u52A8\u300D\u7684\u7F16\u7A0B\u8303\u5F0F\u3002\u5F53\u6211\u4EEC\u4FEE\u6539\u4E00\u4E2A\u6570\u636E\uFF0C\u4E0E\u4E4B\u5173\u8054\u7684\u89C6\u56FE\u5C31\u4F1A\u81EA\u52A8\u66F4\u65B0\u2014\u2014\u8FD9\u80CC\u540E\u770B\u4F3C\u7B80\u5355\u7684\u673A\u5236\uFF0C\u5B9E\u9645\u4E0A\u8574\u542B\u4E86\u975E\u5E38\u7CBE\u5DE7\u7684\u8BBE\u8BA1\u3002Vue3 \u5BF9\u54CD\u5E94\u5F0F\u7CFB\u7EDF\u8FDB\u884C\u4E86\u5F7B\u5E95\u7684\u91CD\u5199\uFF0C\u4ECE\u5E95\u5C42\u7684\u62E6\u622A\u673A\u5236\u5230\u4E0A\u5C42\u7684 API \u8BBE\u8BA1\uFF0C\u90FD\u6709\u4E86\u8D28\u7684\u98DE\u8DC3\u3002"
    },
    {
      type: "paragraph",
      text: "\u5728 Vue2 \u4E2D\uFF0C\u54CD\u5E94\u5F0F\u7CFB\u7EDF\u57FA\u4E8E Object.defineProperty \u5B9E\u73B0\uFF0C\u8FD9\u79CD\u65B9\u5F0F\u867D\u7136\u80FD\u591F\u5B8C\u6210\u57FA\u672C\u7684\u6570\u636E\u52AB\u6301\u9700\u6C42\uFF0C\u4F46\u5B58\u5728\u8BF8\u591A\u5148\u5929\u6027\u9650\u5236\u3002Vue3 \u9009\u62E9\u4F7F\u7528 ES6 \u7684 Proxy \u6765\u91CD\u65B0\u8BBE\u8BA1\u6574\u4E2A\u54CD\u5E94\u5F0F\u4F53\u7CFB\uFF0C\u4E0D\u4EC5\u89E3\u51B3\u4E86\u65E7\u65B9\u6848\u7684\u75DB\u70B9\uFF0C\u8FD8\u5E26\u6765\u4E86\u66F4\u4F18\u79C0\u7684\u6027\u80FD\u8868\u73B0\u548C\u66F4\u7075\u6D3B\u7684 API\u3002\u672C\u6587\u5C06\u5E26\u4F60\u4ECE\u539F\u7406\u5C42\u9762\u6DF1\u5165\u7406\u89E3\u8FD9\u5957\u67B6\u6784\u7684\u8BBE\u8BA1\u601D\u60F3\u3002"
    },
    {
      type: "heading",
      level: 2,
      id: "proxy-vs-define",
      text: "Proxy \u4E0E Object.defineProperty \u7684\u672C\u8D28\u5DEE\u5F02"
    },
    {
      type: "paragraph",
      text: "Object.defineProperty \u53EA\u80FD\u52AB\u6301\u5BF9\u8C61\u5DF2\u6709\u5C5E\u6027\u7684 getter/setter\uFF0C\u8FD9\u610F\u5473\u7740\u5982\u679C\u4F60\u5728\u5BF9\u8C61\u521B\u5EFA\u4E4B\u540E\u65B0\u589E\u4E86\u5C5E\u6027\uFF0C\u6216\u8005\u76F4\u63A5\u901A\u8FC7\u7D22\u5F15\u4FEE\u6539\u6570\u7EC4\u5143\u7D20\uFF0CVue2 \u662F\u65E0\u6CD5\u68C0\u6D4B\u5230\u53D8\u5316\u7684\u3002\u8FD9\u4E5F\u662F\u4E3A\u4EC0\u4E48 Vue2 \u9700\u8981\u63D0\u4F9B Vue.set \u548C Vue.delete \u8FD9\u7C7B\u8F85\u52A9 API \u7684\u539F\u56E0\u3002"
    },
    {
      type: "paragraph",
      text: "\u800C Proxy \u662F\u5BF9\u6574\u4E2A\u5BF9\u8C61\u7684\u4EE3\u7406\u62E6\u622A\uFF0C\u5B83\u53EF\u4EE5\u6355\u83B7\u51E0\u4E4E\u6240\u6709\u7684\u5BF9\u8C61\u64CD\u4F5C\uFF0C\u5305\u62EC\u5C5E\u6027\u7684\u8BFB\u53D6\uFF08get\uFF09\u3001\u8D4B\u503C\uFF08set\uFF09\u3001\u5220\u9664\uFF08deleteProperty\uFF09\u3001\u679A\u4E3E\uFF08ownKeys\uFF09\u7B49 13 \u79CD\u64CD\u4F5C\u3002\u8FD9\u79CD\u300C\u5168\u65B9\u4F4D\u300D\u7684\u62E6\u622A\u80FD\u529B\u4F7F\u5F97 Vue3 \u4E0D\u518D\u9700\u8981\u9012\u5F52\u904D\u5386\u5BF9\u8C61\u7684\u6BCF\u4E00\u4E2A\u5C5E\u6027\u8FDB\u884C\u5B9A\u4E49\uFF0C\u800C\u662F\u91C7\u7528\u60F0\u6027\u7684\u65B9\u5F0F\u2014\u2014\u53EA\u6709\u5F53\u5C5E\u6027\u88AB\u8BBF\u95EE\u65F6\u624D\u4F1A\u5BF9\u5176\u8FDB\u884C\u6DF1\u5C42\u4EE3\u7406\uFF0C\u5927\u5927\u63D0\u5347\u4E86\u521D\u59CB\u5316\u6027\u80FD\u3002"
    },
    {
      type: "quote",
      text: "Proxy \u7684\u5F15\u5165\u4E0D\u4EC5\u662F API \u5C42\u9762\u7684\u53D8\u66F4\uFF0C\u66F4\u662F\u54CD\u5E94\u5F0F\u8BBE\u8BA1\u54F2\u5B66\u7684\u4E00\u6B21\u8303\u5F0F\u8F6C\u6362\u2014\u2014\u4ECE\u300C\u9010\u5C5E\u6027\u5B9A\u4E49\u300D\u53D8\u4E3A\u300C\u6574\u4F53\u4EE3\u7406\u62E6\u622A\u300D\uFF0C\u8FD9\u8D4B\u4E88\u4E86\u6846\u67B6\u5728\u8FD0\u884C\u65F6\u66F4\u5F3A\u5927\u7684\u611F\u77E5\u4E0E\u63A7\u5236\u80FD\u529B\u3002"
    },
    {
      type: "heading",
      level: 2,
      id: "reactive-impl",
      text: "reactive() \u7684\u5B9E\u73B0\u539F\u7406"
    },
    {
      type: "paragraph",
      text: "reactive() \u662F Vue3 Composition API \u4E2D\u6700\u6838\u5FC3\u7684\u54CD\u5E94\u5F0F\u51FD\u6570\u3002\u5B83\u63A5\u6536\u4E00\u4E2A\u666E\u901A\u5BF9\u8C61\uFF08\u6216\u6570\u7EC4\uFF09\uFF0C\u8FD4\u56DE\u8BE5\u5BF9\u8C61\u7684\u54CD\u5E94\u5F0F\u4EE3\u7406\u3002\u5176\u5185\u90E8\u5B9E\u73B0\u5E76\u4E0D\u590D\u6742\uFF0C\u6838\u5FC3\u5C31\u662F\u8C03\u7528 new Proxy(target, handler)\uFF0C\u5E76\u5728 handler \u4E2D\u6CE8\u5165\u4F9D\u8D56\u6536\u96C6\u548C\u89E6\u53D1\u66F4\u65B0\u7684\u903B\u8F91\u3002"
    },
    {
      type: "heading",
      level: 3,
      id: "reactive-core",
      text: "\u6838\u5FC3\u7B80\u5316\u5B9E\u73B0"
    },
    {
      type: "paragraph",
      text: "\u4E0B\u9762\u662F\u4E00\u4E2A\u53BB\u9664\u8FB9\u754C\u5904\u7406\u540E\u7684\u7B80\u5316\u7248\u672C\uFF0C\u5C55\u793A\u4E86 reactive \u7684\u6838\u5FC3\u5DE5\u4F5C\u6D41\u7A0B\u3002\u5728 get \u9677\u9631\u4E2D\u6267\u884C\u4F9D\u8D56\u6536\u96C6\uFF08track\uFF09\uFF0C\u5728 set \u9677\u9631\u4E2D\u89E6\u53D1\u66F4\u65B0\uFF08trigger\uFF09\uFF1A"
    },
    {
      type: "code",
      language: "javascript",
      text: `function reactive(target) {
  const handler = {
    get(target, key, receiver) {
      const result = Reflect.get(target, key, receiver);
      track(target, key);
      if (typeof result === 'object' && result !== null) {
        return reactive(result);
      }
      return result;
    },
    set(target, key, value, receiver) {
      const oldValue = target[key];
      const result = Reflect.set(target, key, value, receiver);
      if (oldValue !== value) {
        trigger(target, key);
      }
      return result;
    },
    deleteProperty(target, key) {
      const result = Reflect.deleteProperty(target, key);
      trigger(target, key);
      return result;
    }
  };
  return new Proxy(target, handler);
}`
    },
    {
      type: "paragraph",
      text: "\u8FD9\u6BB5\u4EE3\u7801\u4F53\u73B0\u4E86 Vue3 \u54CD\u5E94\u5F0F\u7CFB\u7EDF\u7684\u4E09\u4E2A\u6838\u5FC3\u8BBE\u8BA1\u539F\u5219\uFF1A\u4E00\u662F\u4F7F\u7528 Reflect \u914D\u5408 Proxy \u786E\u4FDD\u6B63\u786E\u7684 this \u6307\u5411\u548C\u539F\u578B\u94FE\u884C\u4E3A\uFF1B\u4E8C\u662F\u5728 get \u4E2D\u60F0\u6027\u9012\u5F52\u4EE3\u7406\u5D4C\u5957\u5BF9\u8C61\uFF0C\u907F\u514D\u4E00\u6B21\u6027\u6DF1\u5EA6\u904D\u5386\u5E26\u6765\u7684\u6027\u80FD\u5F00\u9500\uFF1B\u4E09\u662F\u5728 set \u4E2D\u901A\u8FC7\u5BF9\u6BD4\u65B0\u65E7\u503C\u6765\u907F\u514D\u4E0D\u5FC5\u8981\u7684\u66F4\u65B0\u89E6\u53D1\u3002"
    },
    {
      type: "heading",
      level: 2,
      id: "ref-vs-reactive",
      text: "ref() \u4E0E reactive() \u7684\u9009\u62E9\u4E0E\u533A\u522B"
    },
    {
      type: "paragraph",
      text: "\u5728\u5B9E\u9645\u5F00\u53D1\u4E2D\uFF0C\u6211\u4EEC\u7ECF\u5E38\u9762\u4E34\u4E00\u4E2A\u9009\u62E9\uFF1A\u5230\u5E95\u7528 ref() \u8FD8\u662F reactive()\uFF1F\u7406\u89E3\u5B83\u4EEC\u80CC\u540E\u7684\u5B9E\u73B0\u5DEE\u5F02\uFF0C\u80FD\u5E2E\u52A9\u6211\u4EEC\u505A\u51FA\u66F4\u5408\u7406\u7684\u6280\u672F\u9009\u578B\u3002"
    },
    {
      type: "paragraph",
      text: "reactive() \u53EA\u80FD\u4F5C\u7528\u4E8E\u5BF9\u8C61\u7C7B\u578B\uFF08Object\u3001Array\u3001Map\u3001Set \u7B49\uFF09\uFF0C\u56E0\u4E3A Proxy \u7684\u9650\u5236\u4F7F\u5176\u65E0\u6CD5\u4EE3\u7406\u57FA\u672C\u7C7B\u578B\u503C\u3002\u800C ref() \u5219\u901A\u8FC7\u5C06\u503C\u5305\u88F9\u5728\u4E00\u4E2A\u5E26\u6709 .value \u5C5E\u6027\u7684\u5BF9\u8C61\u4E2D\u6765\u89E3\u51B3\u8FD9\u4E00\u9650\u5236\u3002\u5F53 ref \u5305\u88F9\u7684\u662F\u5BF9\u8C61\u7C7B\u578B\u65F6\uFF0C\u5185\u90E8\u5B9E\u9645\u4E0A\u4F1A\u8C03\u7528 reactive \u8FDB\u884C\u6DF1\u5C42\u4EE3\u7406\u3002"
    },
    {
      type: "heading",
      level: 3,
      id: "ref-reactive-diff",
      text: "\u5B9E\u9645\u5F00\u53D1\u5EFA\u8BAE"
    },
    {
      type: "list",
      items: [
        "\u5BF9\u4E8E\u57FA\u672C\u7C7B\u578B\uFF08string, number, boolean\uFF09\u6216\u9700\u8981\u66FF\u6362\u6574\u4E2A\u5F15\u7528\u7684\u573A\u666F\uFF0C\u4F18\u5148\u4F7F\u7528 ref()\u3002",
        "\u5BF9\u4E8E\u7ED3\u6784\u7A33\u5B9A\u7684\u5BF9\u8C61\u6216\u8868\u5355\u6570\u636E\u6A21\u578B\uFF0C\u4F7F\u7528 reactive() \u53EF\u4EE5\u907F\u514D\u53CD\u590D .value \u7684\u4E66\u5199\u8D1F\u62C5\u3002",
        "\u4E0D\u8981\u5BF9 reactive \u5BF9\u8C61\u8FDB\u884C\u89E3\u6784\u8D4B\u503C\uFF0C\u5426\u5219\u4F1A\u4E22\u5931\u54CD\u5E94\u5F0F\u7ED1\u5B9A\u3002\u5982\u9700\u89E3\u6784\u8BF7\u642D\u914D toRefs() \u4F7F\u7528\u3002",
        "Vue \u5B98\u65B9\u63A8\u8350\u5728\u5927\u591A\u6570\u573A\u666F\u4E0B\u4F7F\u7528 ref()\uFF0C\u56E0\u4E3A\u5B83\u66F4\u5177\u901A\u7528\u6027\u4E14\u5FC3\u667A\u6A21\u578B\u66F4\u7EDF\u4E00\u3002"
      ]
    },
    {
      type: "heading",
      level: 2,
      id: "effect-tracking",
      text: "effect \u4E0E\u4F9D\u8D56\u8FFD\u8E2A\u673A\u5236"
    },
    {
      type: "paragraph",
      text: "\u54CD\u5E94\u5F0F\u7CFB\u7EDF\u7684\u53E6\u4E00\u534A\u62FC\u56FE\u662F\u300C\u526F\u4F5C\u7528\u51FD\u6570\uFF08effect\uFF09\u300D\u7684\u4F9D\u8D56\u8FFD\u8E2A\u3002\u5F53\u6211\u4EEC\u5728\u7EC4\u4EF6\u7684 setup \u4E2D\u4F7F\u7528\u54CD\u5E94\u5F0F\u6570\u636E\u65F6\uFF0CVue \u5185\u90E8\u4F1A\u521B\u5EFA\u4E00\u4E2A effect \u6765\u8FFD\u8E2A\u5F53\u524D\u6E32\u67D3\u51FD\u6570\u4F9D\u8D56\u4E86\u54EA\u4E9B\u54CD\u5E94\u5F0F\u5C5E\u6027\u3002\u8FD9\u4E2A\u8FFD\u8E2A\u8FC7\u7A0B\u4F9D\u8D56\u4E8E\u4E00\u4E2A\u5168\u5C40\u7684 activeEffect \u53D8\u91CF\u548C\u4E00\u4E2A WeakMap \u2192 Map \u2192 Set \u4E09\u5C42\u6570\u636E\u7ED3\u6784\u3002"
    },
    {
      type: "paragraph",
      text: "\u5F53 effect \u6267\u884C\u65F6\uFF0C\u4F1A\u5C06\u81EA\u8EAB\u8D4B\u503C\u7ED9 activeEffect\u3002\u6B64\u65F6\u5982\u679C\u8BBF\u95EE\u4E86\u67D0\u4E2A\u54CD\u5E94\u5F0F\u5BF9\u8C61\u7684\u5C5E\u6027\uFF0C\u5C31\u4F1A\u89E6\u53D1 Proxy \u7684 get \u9677\u9631\uFF0C\u8FDB\u800C\u8C03\u7528 track() \u51FD\u6570\uFF0C\u5C06\u5F53\u524D\u7684 activeEffect \u6DFB\u52A0\u5230\u8BE5\u5C5E\u6027\u5BF9\u5E94\u7684\u4F9D\u8D56\u96C6\u5408\u4E2D\u3002\u540E\u7EED\u5F53\u5C5E\u6027\u503C\u53D1\u751F\u53D8\u5316\u65F6\uFF0Ctrigger() \u4F1A\u904D\u5386\u8BE5\u5C5E\u6027\u7684\u6240\u6709\u4F9D\u8D56 effect \u5E76\u91CD\u65B0\u6267\u884C\u5B83\u4EEC\u3002"
    },
    {
      type: "heading",
      level: 2,
      id: "summary",
      text: "\u603B\u7ED3\u4E0E\u5C55\u671B"
    },
    {
      type: "paragraph",
      text: "Vue3 \u7684\u54CD\u5E94\u5F0F\u7CFB\u7EDF\u662F\u4E00\u6B21\u6210\u529F\u7684\u67B6\u6784\u5347\u7EA7\u3002\u901A\u8FC7 Proxy \u66FF\u4EE3 defineProperty\uFF0C\u5B83\u89E3\u51B3\u4E86\u65E0\u6CD5\u68C0\u6D4B\u65B0\u589E\u5C5E\u6027\u3001\u6570\u7EC4\u7D22\u5F15\u4FEE\u6539\u7B49\u5386\u53F2\u75DB\u70B9\uFF1B\u901A\u8FC7\u60F0\u6027\u4EE3\u7406\u548C\u7CBE\u786E\u7684\u4F9D\u8D56\u8FFD\u8E2A\uFF0C\u5927\u5E45\u63D0\u5347\u4E86\u8FD0\u884C\u65F6\u6027\u80FD\uFF1B\u901A\u8FC7 ref/reactive \u7B49\u6E05\u6670\u7684 API \u8BBE\u8BA1\uFF0C\u964D\u4F4E\u4E86\u5F00\u53D1\u8005\u7684\u7406\u89E3\u6210\u672C\u3002"
    },
    {
      type: "paragraph",
      text: "\u5982\u679C\u4F60\u6B63\u5728\u6DF1\u5165\u5B66\u4E60 Vue3\uFF0C\u5EFA\u8BAE\u4ECE\u6E90\u7801\u7684 @vue/reactivity \u5305\u5F00\u59CB\u9605\u8BFB\u3002\u8FD9\u4E2A\u5305\u662F\u5B8C\u5168\u72EC\u7ACB\u7684\uFF0C\u53EF\u4EE5\u8131\u79BB Vue \u6846\u67B6\u4F7F\u7528\uFF0C\u4E5F\u662F\u7406\u89E3 Vue3 \u6838\u5FC3\u673A\u5236\u7684\u6700\u4F73\u5165\u53E3\u3002"
    }
  ]
};
var mockComments = [
  {
    id: 1,
    author: "\u5C0F\u660E",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80",
    content: "\u5199\u5F97\u975E\u5E38\u8BE6\u7EC6\uFF01\u5C24\u5176\u662F track/trigger \u7684\u4E09\u5C42\u6570\u636E\u7ED3\u6784\u90A3\u90E8\u5206\uFF0C\u7EC8\u4E8E\u641E\u660E\u767D\u4E86 WeakMap \u5728\u8FD9\u91CC\u7684\u4F5C\u7528\u3002\u671F\u5F85\u535A\u4E3B\u7EE7\u7EED\u66F4\u65B0 Vue3 \u7F16\u8BD1\u5668\u539F\u7406\u76F8\u5173\u7684\u6587\u7AE0\u3002",
    time: "2024-03-11",
    likes: 12,
    replies: [{
      id: 11,
      author: "TixXin",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=80&q=80",
      content: "\u8C22\u8C22\u652F\u6301\uFF0C\u7F16\u8BD1\u5668\u7CFB\u5217\u5DF2\u7ECF\u5728\u8DEF\u4E0A\u4E86\u3002",
      time: "2024-03-11",
      likes: 3,
      isOwner: true
    }]
  },
  {
    id: 2,
    author: "DevLin",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80",
    content: "\u8BF7\u95EE\u4E00\u4E0B\uFF0CVue3 \u7684\u54CD\u5E94\u5F0F\u5728\u5904\u7406\u5927\u578B\u6570\u7EC4\u65F6\u6027\u80FD\u5982\u4F55\uFF1F\u4E4B\u524D Vue2 \u7684\u6570\u7EC4\u52AB\u6301\u4E00\u76F4\u662F\u4E2A\u75DB\u70B9\uFF0C\u6362\u6210 Proxy \u4E4B\u540E\u662F\u5426\u5B8C\u5168\u89E3\u51B3\u4E86\uFF1F",
    time: "2024-03-10",
    likes: 5
  },
  {
    id: 3,
    author: "\u524D\u7AEF\u5C0F\u767D",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&q=80",
    content: "\u4EE3\u7801\u793A\u4F8B\u5F88\u6E05\u6670\uFF0C\u5BF9\u7167\u6E90\u7801\u770B\u5BB9\u6613\u7406\u89E3\u591A\u4E86\u3002\u53E6\u5916\u60F3\u8865\u5145\u4E00\u70B9\uFF0CVue3 \u8FD8\u901A\u8FC7 effectScope \u63D0\u4F9B\u4E86\u66F4\u7EC6\u7C92\u5EA6\u7684 effect \u7BA1\u7406\u80FD\u529B\uFF0C\u5728\u7EC4\u4EF6\u5378\u8F7D\u65F6\u81EA\u52A8\u6E05\u7406\u6240\u6709\u526F\u4F5C\u7528\u3002",
    time: "2024-03-10",
    likes: 8
  },
  {
    id: 4,
    author: "TixXin",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=80&q=80",
    content: "\u672C\u6587\u4FA7\u91CD\u539F\u7406\u8109\u7EDC\uFF0CeffectScope \u786E\u5B9E\u662F\u7EC4\u5408\u5F0F API \u91CC\u5F88\u503C\u5F97\u5355\u72EC\u5C55\u5F00\u7684\u4E00\u5757\uFF0C\u540E\u9762\u4F1A\u8865\u4E00\u7BC7\u77ED\u6587\u8BF4\u660E\u3002",
    time: "2024-03-10",
    likes: 6,
    isOwner: true
  }
];
var mockRelatedPosts = [
  {
    id: "2",
    title: "Vue3 \u7F16\u8BD1\u5668\u4F18\u5316\u7B56\u7565\uFF1A\u9759\u6001\u63D0\u5347\u4E0E PatchFlag \u8BE6\u89E3",
    date: "2024-02-20",
    category: "\u524D\u7AEF\u67B6\u6784"
  },
  {
    id: "3",
    title: "\u4ECE\u96F6\u624B\u5199\u4E00\u4E2A\u8FF7\u4F60 Vue \u54CD\u5E94\u5F0F\u7CFB\u7EDF",
    date: "2024-01-15",
    category: "\u6E90\u7801\u7B14\u8BB0"
  },
  {
    id: "4",
    title: "React Signals vs Vue Reactivity\uFF1A\u524D\u7AEF\u54CD\u5E94\u5F0F\u65B9\u6848\u6A2A\u5411\u5BF9\u6BD4",
    date: "2024-01-05",
    category: "\u6280\u672F\u89C6\u91CE"
  }
];
var mockTocItems = [
  {
    id: "intro",
    text: "\u5F15\u8A00\uFF1A\u4E3A\u4EC0\u4E48\u8981\u91CD\u65B0\u8BBE\u8BA1\u54CD\u5E94\u5F0F\u7CFB\u7EDF",
    level: 2
  },
  {
    id: "proxy-vs-define",
    text: "Proxy \u4E0E Object.defineProperty \u7684\u672C\u8D28\u5DEE\u5F02",
    level: 2
  },
  {
    id: "reactive-impl",
    text: "reactive() \u7684\u5B9E\u73B0\u539F\u7406",
    level: 2
  },
  {
    id: "reactive-core",
    text: "\u6838\u5FC3\u7B80\u5316\u5B9E\u73B0",
    level: 3
  },
  {
    id: "ref-vs-reactive",
    text: "ref() \u4E0E reactive() \u7684\u9009\u62E9\u4E0E\u533A\u522B",
    level: 2
  },
  {
    id: "ref-reactive-diff",
    text: "\u5B9E\u9645\u5F00\u53D1\u5EFA\u8BAE",
    level: 3
  },
  {
    id: "effect-tracking",
    text: "effect \u4E0E\u4F9D\u8D56\u8FFD\u8E2A\u673A\u5236",
    level: 2
  },
  {
    id: "summary",
    text: "\u603B\u7ED3\u4E0E\u5C55\u671B",
    level: 2
  }
];

const mockC6vFIr1O = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	a: mockTocItems,
	i: mockPosts,
	n: mockComments,
	o: mock_exports,
	r: mockPostTabs,
	t: mockArticleDetail
}, Symbol.toStringTag, { value: 'Module' }));

function useMomentRepository() {
  const base = String(useRuntimeConfig().public.apiBaseUrl).replace(/\/$/, "");
  const admin = useAdminApi();
  const pageContext = useState("page-content-context", () => "");
  const translate = currentTranslate();
  const message = (key) => flashMomentMessage(key, translate);
  function failure(cause) {
    const error = cause;
    const statusCode = error?.statusCode ?? error?.status;
    const text = !statusCode || statusCode >= 500 ? message("flash-moment.request.momentUnavailable") : typeof error.data?.message === "string" ? error.data.message : statusCode === 404 ? message("flash-moment.request.momentNotFound") : message("flash-moment.request.momentInvalid");
    return Object.assign(new Error(text, { cause }), { statusCode });
  }
  async function request(path2, options = {}) {
    try {
      const visitor = ensureVisitorId();
      const response = await $fetch$1(base + path2, {
        ...options,
        body: options.body,
        headers: {
          ...visitor ? { "X-Visitor-Id": visitor } : {},
          ...pageContext.value ? { "X-Content-Context": pageContext.value } : {}
        },
        retry: 0,
        timeout: 1e4
      });
      if (response.code !== 0) throw new Error(message("flash-moment.request.momentFailed"));
      return response.data;
    } catch (cause) {
      throw failure(cause);
    }
  }
  async function manage(path2, options) {
    try {
      return await admin(path2, options);
    } catch (cause) {
      throw failure(cause);
    }
  }
  const path = (id) => `/moments/${encodeURIComponent(id)}`;
  return {
    list: (query, signal) => request("/moments", {
      query: { ...query },
      signal
    }),
    detail: (id, signal) => request(path(id), { signal }),
    overview: (signal) => request("/moments/overview", { signal }),
    navigation: (id, signal) => request(path(id) + "/navigation", { signal }),
    comments: (id, page, signal) => request(path(id) + "/comments", {
      query: {
        page,
        pageSize: 15
      },
      signal
    }),
    like: (id, liked) => request(path(id) + "/like", {
      method: "PUT",
      body: { liked }
    }),
    react: (id, emoji, reacted) => request(path(id) + "/reactions", {
      method: "PUT",
      body: {
        emoji,
        reacted
      }
    }),
    comment: (id, value, owner) => owner ? manage("/admin" + path(id) + "/comments", {
      method: "POST",
      body: {
        content: value.content,
        requestId: value.requestId,
        replyToId: value.replyToId
      }
    }) : request(path(id) + "/comments", {
      method: "POST",
      body: value
    }),
    adminList: (query) => manage("/admin/moments", { query: { ...query } }),
    adminDetail: (id) => manage("/admin" + path(id)),
    submission: (requestId) => manage("/admin/moments/submissions/" + encodeURIComponent(requestId)),
    update: (id, patch, revision) => manage("/admin" + path(id), {
      method: "PATCH",
      body: {
        ...patch,
        revision
      }
    }),
    save: (value, requestId, id, revision) => manage(id ? "/admin" + path(id) : "/admin/moments", {
      method: id ? "PATCH" : "POST",
      body: {
        ...value,
        publishedAt: value.publishedAt || null,
        ...id ? { revision } : { requestId }
      }
    }),
    remove: (id, revision) => manage("/admin" + path(id), {
      method: "DELETE",
      query: { revision }
    }),
    adminComments: (id, page) => manage("/admin" + path(id) + "/comments", { query: {
      page,
      pageSize: 15
    } }),
    adminCommentLocation: (id, commentId) => manage("/admin" + path(id) + `/comments/${encodeURIComponent(commentId)}/location`),
    moderate: (id, commentId, status, expectedStatus) => manage("/admin" + path(id) + `/comments/${encodeURIComponent(commentId)}`, {
      method: "PATCH",
      body: {
        status,
        expectedStatus
      }
    }),
    removeComment: (id, commentId) => manage("/admin" + path(id) + `/comments/${encodeURIComponent(commentId)}`, { method: "DELETE" })
  };
}

function useLivePresenceState() {
  return useState("live-presence", () => null);
}

function lastSeenLabel(lastSeenAt, now, t) {
  const at = lastSeenAt ? Date.parse(lastSeenAt) : NaN;
  if (!Number.isFinite(at)) return "";
  const minutes = Math.max(0, Math.floor((now - at) / 6e4));
  if (minutes < 1) return t("layout.presence.lastSeenJustNow");
  if (minutes < 60) return t("layout.presence.lastSeenMinutes", { count: minutes });
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return t("layout.presence.lastSeenHours", { count: hours });
  const days = Math.floor(hours / 24);
  if (days > 30) return t("layout.presence.lastSeenLongAgo", { days: 30 });
  return t("layout.presence.lastSeenDays", { count: days });
}
function resolveOwnerPresence(manual, live, now, t) {
  const label = manual.presenceLabel?.trim() ?? "";
  const signature = manual.presenceSignature?.trim() ?? "";
  const status = manual.presenceStatus ?? "";
  if (status) return {
    status,
    label: label || t(`layout.presence.${status}`),
    signature,
    since: ""
  };
  if (live?.status === "online") return {
    status: "online",
    label: label || t("layout.presence.online"),
    signature,
    since: ""
  };
  if (live) return {
    status: "offline",
    label: lastSeenLabel(live.lastSeenAt, now, t),
    signature,
    since: ""
  };
  if (label || signature) return {
    status: "online",
    label: label || t("layout.presence.online"),
    signature,
    since: ""
  };
  return {
    status: "offline",
    label: "",
    signature: "",
    since: ""
  };
}
function manualPresenceExpired(expiresAt, now) {
  const at = expiresAt ? Date.parse(expiresAt) : NaN;
  return Number.isFinite(at) && at <= now;
}
function activeManualPresence(manual, now) {
  return manualPresenceExpired(manual.presenceExpiresAt, now) ? {
    ...manual,
    presenceLabel: "",
    presenceStatus: ""
  } : manual;
}
function formatDuration(since, t) {
  if (!since) return "";
  const diff = Date.now() - new Date(since).getTime();
  const minutes = Math.floor(diff / 6e4);
  if (minutes < 1) return t("layout.presence.justNow");
  if (minutes < 60) return t("layout.presence.minutesAgo", { count: minutes });
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return t("layout.presence.hoursAgo", { count: hours });
  return t("layout.presence.daysAgo", { count: Math.floor(hours / 24) });
}
function usePresenceClock() {
  return useState("presence-clock", () => Date.now());
}
function useSiteInfo() {
  const { settings, available } = useSiteSettings();
  const t = currentTranslate();
  const footerLinks = computed(() => buildFooterLinks(settings.value.footerLinks));
  const poweredBy = computed(() => poweredByItems);
  const quotes = computed(() => settings.value.quotes ?? defaultQuotes());
  const icp = computed(() => {
    const number = settings.value.icpNumber?.trim() ?? "";
    return number ? {
      number,
      href: settings.value.icpUrl?.trim() || "https://beian.miit.gov.cn/"
    } : null;
  });
  const copyrightText = computed(() => formatCopyright(settings.value.copyright, (/* @__PURE__ */ new Date()).getFullYear(), settings.value.name));
  const siteStatus = computed(() => ({
    pingMs: null,
    statusText: available.value ? t("layout.footer.statusSynced") : t("layout.footer.statusUnavailable")
  }));
  const live = useLivePresenceState();
  const clock = usePresenceClock();
  const ownerPresence = computed(() => resolveOwnerPresence(activeManualPresence(settings.value, clock.value), live.value?.owner ?? null, Date.now(), t));
  const ownerCard = computed(() => ({
    name: settings.value.ownerName,
    title: settings.value.ownerTitle,
    socials: settings.value.socials,
    avatar: settings.value.avatar,
    avatarAlt: settings.value.avatarAlt,
    quotes: quotes.value
  }));
  const presenceDuration = computed(() => formatDuration(ownerPresence.value.since, t));
  const dailyQuote = useState("daily-quote", () => pickQuote(quotes.value));
  const announcements = computed(() => settings.value.announcement ? [{
    id: "site",
    content: settings.value.announcement,
    date: siteDayKey(settings.value.announcementUpdatedAt, settings.value.timeZone || "Asia/Shanghai"),
    pinned: true
  }] : []);
  return {
    siteName: computed(() => settings.value.name),
    footerLinks,
    poweredBy,
    copyrightText,
    icp,
    siteStatus,
    ownerPresence,
    presenceDuration,
    ownerCard,
    dailyQuote,
    announcements
  };
}

var useColorMode = () => {
  return useState("color-mode").value;
};

function absoluteUrl(value, base) {
  if (!value) return void 0;
  try {
    const url = new URL(value, base.replace(/\/$/, "") + "/");
    return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password ? url.href : void 0;
  } catch {
    return;
  }
}
function isShareableImage(value) {
  if (!value) return false;
  try {
    return !/\.svg$/i.test(new URL(value).pathname);
  } catch {
    return false;
  }
}
function serializeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
function twitterHandle(links) {
  for (const link of links) try {
    const url = new URL(link.href);
    if (!/^(www\.)?(twitter|x)\.com$/i.test(url.hostname)) continue;
    const name = url.pathname.split("/").filter(Boolean)[0];
    if (name && /^\w{1,15}$/.test(name)) return `@${name}`;
  } catch {
  }
}
function socialProfiles(links) {
  return links.flatMap((link) => {
    try {
      const url = new URL(link.href);
      return ["http:", "https:"].includes(url.protocol) ? [url.href] : [];
    } catch {
      return [];
    }
  });
}

function useSiteUrl() {
  return String(useRuntimeConfig().public.siteUrl).replace(/\/$/, "");
}
function useDefaultShareImage() {
  const { settings } = useSiteSettings();
  const site = useSiteUrl();
  return computed(() => {
    const url = absoluteUrl(settings.value.avatar, site);
    return isShareableImage(url) ? {
      url,
      alt: settings.value.avatarAlt || settings.value.name
    } : void 0;
  });
}
function filled(value) {
  return value ? value : void 0;
}
function usePageSeo(options) {
  const site = useSiteUrl();
  const image = computed(() => {
    for (const candidate of [toValue(options.image), toValue(options.fallbackImage)]) {
      const url = absoluteUrl(candidate, site);
      if (isShareableImage(url)) return url;
    }
  });
  const canonical = computed(() => absoluteUrl(toValue(options.canonical), site));
  const shareTitle = () => filled(toValue(options.shareTitle)) ?? filled(toValue(options.title));
  const meta = {};
  if (options.title !== void 0) meta.title = () => filled(toValue(options.title));
  if (options.title !== void 0 || options.shareTitle !== void 0) meta.ogTitle = shareTitle;
  if (options.description !== void 0) {
    meta.description = () => filled(toValue(options.description));
    meta.ogDescription = () => filled(toValue(options.description));
  }
  if (options.type !== void 0) meta.ogType = () => toValue(options.type);
  if (options.image !== void 0 || options.fallbackImage !== void 0) {
    meta.ogImage = () => image.value;
    meta.ogImageAlt = () => image.value ? filled(toValue(options.imageAlt)) : void 0;
    meta.twitterCard = () => image.value ? options.imageCard ?? "summary_large_image" : void 0;
  }
  if (options.canonical !== void 0) meta.ogUrl = () => canonical.value;
  if (options.robots !== void 0) meta.robots = () => filled(toValue(options.robots));
  useSeoMeta(meta);
  if (options.canonical !== void 0) useHead(() => ({ link: canonical.value ? [{
    key: "canonical",
    rel: "canonical",
    href: canonical.value
  }] : [] }));
  return {
    site,
    image,
    canonical
  };
}
function useJsonLd(key, value) {
  useHead(() => {
    const data = value();
    return { script: data ? [{
      key: `ld-${key}`,
      type: "application/ld+json",
      innerHTML: serializeJsonLd(data)
    }] : [] };
  });
}

function useMotionPreference() {
  const reducedMotion = useState("motion-reduced", () => false);
  const motionReady = useState("motion-preference-ready", () => false);
  return {
    reducedMotion: readonly(reducedMotion),
    motionReady: readonly(motionReady)
  };
}

var COLOR_MODE_OPTIONS = [
  "light",
  "system",
  "dark"
];
var DEFAULT_CONTENT_TRANSITION_PRESET = "fade";
var DEFAULT_SIDEBAR_ANIMATION_PRESET = "fade";
var DEFAULT_COLOR_MODE_TRANSITION_PRESET = "circle";
function appearanceOption(group, value, icon) {
  const key = `layout.appearance.${group}.${value}`;
  return {
    value,
    icon,
    get label() {
      return currentTranslate()(`${key}.label`);
    },
    get description() {
      return currentTranslate()(`${key}.description`);
    }
  };
}
var COLOR_MODE_LABELS = {
  get light() {
    return currentTranslate()("layout.appearance.colorMode.light");
  },
  get system() {
    return currentTranslate()("layout.appearance.colorMode.system");
  },
  get dark() {
    return currentTranslate()("layout.appearance.colorMode.dark");
  }
};
var CONTENT_TRANSITION_OPTIONS = [
  appearanceOption("contentTransition", "vertical-slide", "lucide:arrow-up-down"),
  appearanceOption("contentTransition", "soft-slide", "lucide:move-vertical"),
  appearanceOption("contentTransition", "fade", "lucide:sparkles"),
  appearanceOption("contentTransition", "none", "lucide:slash")
];
var COLOR_MODE_TRANSITION_OPTIONS = [
  appearanceOption("colorModeTransition", "fade", "lucide:sparkles"),
  appearanceOption("colorModeTransition", "circle", "lucide:circle"),
  appearanceOption("colorModeTransition", "blur", "lucide:aperture"),
  appearanceOption("colorModeTransition", "none", "lucide:slash")
];
var SIDEBAR_ANIMATION_OPTIONS = [
  appearanceOption("sidebarAnimation", "fade-in-up", "lucide:panel-right-open"),
  appearanceOption("sidebarAnimation", "scale", "lucide:maximize-2"),
  appearanceOption("sidebarAnimation", "fade", "lucide:blend"),
  appearanceOption("sidebarAnimation", "none", "lucide:pause")
];
function useTheme() {
  const colorMode = useColorMode();
  const themeOptions = COLOR_MODE_OPTIONS;
  useState("appearance-color-mode-transition-preset", () => DEFAULT_COLOR_MODE_TRANSITION_PRESET);
  const currentPreference = computed(() => colorMode.preference);
  function setTheme(theme, event) {
    colorMode.preference = theme;
  }
  return {
    currentPreference,
    themeOptions,
    setTheme
  };
}

//#region virtual:nuxt:.nuxt-production%2Fglobal-polyfills.mjs
if (!("global" in globalThis)) globalThis.global = globalThis;
//#endregion
//#region ../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/island-head.js
/**
* No-op `head.push` until the returned `unfreeze` runs. Plugin/transformer
* augmentations on the same head are unaffected.
*/
function freezeHead(head) {
	const realPush = head.push;
	head.push = () => ({
		dispose: () => {},
		patch: () => {},
		_i: 0
	});
	return () => {
		head.push = realPush;
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/plugins/unhead.server.js
var plugin$2 = defineNuxtPlugin({
	name: "nuxt:head",
	enforce: "pre",
	setup(nuxtApp) {
		const head = nuxtApp.ssrContext.head;
		if (nuxtApp.ssrContext.islandContext) {
			const unfreeze = freezeHead(head);
			nuxtApp.hooks.hookOnce("app:created", unfreeze);
		}
		nuxtApp.vueApp.use(head);
	}
});
//#endregion
//#region ../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/pages/runtime/utils.js
var ROUTE_KEY_PARENTHESES_RE = /(:\w+)\([^)]+\)/g;
var ROUTE_KEY_SYMBOLS_RE = /(:\w+)[?+*]/g;
var ROUTE_KEY_NORMAL_RE = /:\w+/g;
var interpolatePath = (route, match) => {
	return match.path.replace(ROUTE_KEY_PARENTHESES_RE, "$1").replace(ROUTE_KEY_SYMBOLS_RE, "$1").replace(ROUTE_KEY_NORMAL_RE, (r) => route.params[r.slice(1)]?.toString() || "");
};
var generateRouteKey = (routeProps, override) => {
	const matchedRoute = routeProps.route.matched.find((m) => m.components?.default === routeProps.Component.type);
	const source = matchedRoute?.meta.key ?? (matchedRoute && interpolatePath(routeProps.route, matchedRoute));
	return typeof source === "function" ? source(routeProps.route) : source;
};
/** @since 3.9.0 */
function toArray$1(value) {
	return Array.isArray(value) ? value : [value];
}
//#endregion
//#region ../../../node_modules/.pnpm/vue-router@5.4.0_@vue+compiler-sfc@3.5.42_esbuild@0.28.2_rolldown@1.2.7_rollup@4.67.5_vite@8._yye3zg2vlzsblc4ezx6jrcyice/node_modules/vue-router/dist/vue-router.js
/*!
* vue-router v5.4.0
* (c) 2026 Eduardo San Martin Morote
* @license MIT
*/
/**
* Creates an in-memory based history. The main purpose of this history is to handle SSR. It starts in a special location that is nowhere.
* It's up to the user to replace that location with the starter location by either calling `router.push` or `router.replace`.
*
* @param base - Base applied to all urls, defaults to '/'
* @returns a history object that can be passed to the router constructor
*/
function createMemoryHistory(base = "") {
	let listeners = [];
	let queue = [["", {}]];
	let position = 0;
	base = normalizeBase(base);
	function setLocation(location, state = {}) {
		position++;
		if (position !== queue.length) queue.splice(position);
		queue.push([location, state]);
	}
	function triggerListeners(to, from, { direction, delta }) {
		const info = {
			direction,
			delta,
			type: "pop"
		};
		for (const callback of listeners) callback(to, from, info);
	}
	const routerHistory = {
		location: "",
		state: {},
		base,
		createHref: createHref.bind(null, base),
		replace(to, state) {
			queue.splice(position--, 1);
			setLocation(to, state);
		},
		push(to, state) {
			setLocation(to, state);
		},
		listen(callback) {
			listeners.push(callback);
			return () => {
				const index = listeners.indexOf(callback);
				if (index > -1) listeners.splice(index, 1);
			};
		},
		destroy() {
			listeners = [];
			queue = [["", {}]];
			position = 0;
		},
		go(delta, shouldTrigger = true) {
			const from = this.location;
			const direction = delta < 0 ? "back" : "forward";
			position = Math.max(0, Math.min(position + delta, queue.length - 1));
			if (shouldTrigger) triggerListeners(this.location, from, {
				direction,
				delta
			});
		}
	};
	Object.defineProperty(routerHistory, "location", {
		enumerable: true,
		get: () => queue[position][0]
	});
	Object.defineProperty(routerHistory, "state", {
		enumerable: true,
		get: () => queue[position][1]
	});
	return routerHistory;
}
var ROOT_TOKEN = {
	type: 0,
	value: ""
};
var VALID_PARAM_RE = /[a-zA-Z0-9_]/;
function tokenizePath(path) {
	if (!path) return [[]];
	if (path === "/") return [[ROOT_TOKEN]];
	if (!isAbsolutePath(path)) throw new Error(`Invalid path "${path}"`);
	function crash(message) {
		throw new Error(`ERR (${state})/"${buffer}": ${message}`);
	}
	let state = 0;
	let previousState = state;
	const tokens = [];
	let segment;
	function finalizeSegment() {
		if (segment) tokens.push(segment);
		segment = [];
	}
	let i = 0;
	let char;
	let buffer = "";
	let customRe = "";
	function consumeBuffer() {
		if (!buffer) return;
		if (state === 0) segment.push({
			type: 0,
			value: buffer
		});
		else if (state === 1 || state === 2 || state === 3) {
			if (segment.length > 1 && (char === "*" || char === "+")) crash(`A repeatable param (${buffer}) must be alone in its segment. eg: '/:ids+.`);
			segment.push({
				type: 1,
				value: buffer,
				regexp: customRe,
				repeatable: char === "*" || char === "+",
				optional: char === "*" || char === "?"
			});
		} else crash("Invalid state to consume buffer");
		buffer = "";
	}
	function addCharToBuffer() {
		buffer += char;
	}
	while (i < path.length) {
		char = path[i++];
		switch (state) {
			case 0:
				if (char === "\\") {
					previousState = state;
					state = 4;
				} else if (char === "/") {
					if (buffer) consumeBuffer();
					finalizeSegment();
				} else if (char === ":") {
					consumeBuffer();
					state = 1;
				} else addCharToBuffer();
				break;
			case 4:
				addCharToBuffer();
				state = previousState;
				break;
			case 1:
				if (char === "(") state = 2;
				else if (VALID_PARAM_RE.test(char)) addCharToBuffer();
				else {
					consumeBuffer();
					state = 0;
					if (char !== "*" && char !== "?" && char !== "+") i--;
				}
				break;
			case 2:
				if (char === ")") {
					if (customRe[customRe.length - 1] == "\\") customRe = customRe.slice(0, -1) + char;
					else state = 3;
				} else customRe += char;
				break;
			case 3:
				consumeBuffer();
				state = 0;
				if (char !== "*" && char !== "?" && char !== "+") i--;
				customRe = "";
				break;
			default: crash("Unknown state");
		}
	}
	if (state === 2) crash(`Unfinished custom RegExp for param "${buffer}"`);
	consumeBuffer();
	finalizeSegment();
	return tokens;
}
var BASE_PARAM_PATTERN = "[^/]+?";
var BASE_PATH_PARSER_OPTIONS = {
	sensitive: false,
	strict: false,
	start: true,
	end: true
};
var REGEX_CHARS_RE = /[.+*?^${}()[\]/\\]/g;
/**
* Creates a path parser from an array of Segments (a segment is an array of Tokens)
*
* @param segments - array of segments returned by tokenizePath
* @param extraOptions - optional options for the regexp
* @returns a PathParser
*/
function tokensToParser(segments, extraOptions) {
	const options = assign$1({}, BASE_PATH_PARSER_OPTIONS, extraOptions);
	const score = [];
	let pattern = options.start ? "^" : "";
	const keys = [];
	for (const segment of segments) {
		const segmentScores = segment.length ? [] : [90];
		if (options.strict && !segment.length) pattern += "/";
		for (let tokenIndex = 0; tokenIndex < segment.length; tokenIndex++) {
			const token = segment[tokenIndex];
			let subSegmentScore = 40 + (options.sensitive ? .25 : 0);
			if (token.type === 0) {
				if (!tokenIndex) pattern += "/";
				pattern += token.value.replace(REGEX_CHARS_RE, "\\$&");
				subSegmentScore += 40;
			} else if (token.type === 1) {
				const { value, repeatable, optional, regexp } = token;
				keys.push({
					name: value,
					repeatable,
					optional
				});
				const re = regexp ? regexp : BASE_PARAM_PATTERN;
				if (re !== BASE_PARAM_PATTERN) {
					subSegmentScore += 10;
					try {
						new RegExp(`(${re})`);
					} catch (err) {
						throw new Error(`Invalid custom RegExp for param "${value}" (${re}): ` + err.message);
					}
				}
				let subPattern = repeatable ? `((?:${re})(?:/(?:${re}))*)` : `(${re})`;
				if (!tokenIndex) subPattern = optional && segment.length < 2 ? `(?:/${subPattern})` : "/" + subPattern;
				if (optional) subPattern += "?";
				pattern += subPattern;
				subSegmentScore += 20;
				if (optional) subSegmentScore += -8;
				if (repeatable) subSegmentScore += -20;
				if (re === ".*") subSegmentScore += -50;
			}
			segmentScores.push(subSegmentScore);
		}
		score.push(segmentScores);
	}
	if (options.strict && options.end) {
		const i = score.length - 1;
		score[i][score[i].length - 1] += .7000000000000001;
	}
	if (!options.strict) pattern += "/?";
	if (options.end) pattern += "$";
	else if (options.strict && !pattern.endsWith("/")) pattern += "(?:/|$)";
	const re = new RegExp(pattern, options.sensitive ? "" : "i");
	function parse(path) {
		const match = path.match(re);
		const params = {};
		if (!match) return null;
		for (let i = 1; i < match.length; i++) {
			const value = match[i] || "";
			const key = keys[i - 1];
			params[key.name] = value && key.repeatable ? value.split("/") : value;
		}
		return params;
	}
	function stringify(params) {
		let path = "";
		let avoidDuplicatedSlash = false;
		for (const segment of segments) {
			if (!avoidDuplicatedSlash || !path.endsWith("/")) path += "/";
			avoidDuplicatedSlash = false;
			for (const token of segment) if (token.type === 0) path += token.value;
			else if (token.type === 1) {
				const { value, repeatable, optional } = token;
				const param = value in params ? params[value] : "";
				if (isArray$1(param) && !repeatable) throw new Error(`Provided param "${value}" is an array but it is not repeatable (* or + modifiers)`);
				const text = isArray$1(param) ? param.join("/") : param;
				if (!text) {
					if (optional) {
						if (segment.length < 2) {
							if (path.endsWith("/")) path = path.slice(0, -1);
							else avoidDuplicatedSlash = true;
						}
					} else throw new Error(`Missing required param "${value}"`);
				}
				path += text;
			}
		}
		return path || "/";
	}
	return {
		re,
		score,
		keys,
		parse,
		stringify
	};
}
/**
* Compares an array of numbers as used in PathParser.score and returns a
* number. This function can be used to `sort` an array
*
* @param a - first array of numbers
* @param b - second array of numbers
* @returns 0 if both are equal, < 0 if a should be sorted first, > 0 if b
* should be sorted first
*/
function compareScoreArray(a, b) {
	let i = 0;
	while (i < a.length && i < b.length) {
		const diff = b[i] - a[i];
		if (diff) return diff;
		i++;
	}
	if (a.length < b.length) return a.length === 1 && a[0] === 80 ? -1 : 1;
	else if (a.length > b.length) return b.length === 1 && b[0] === 80 ? 1 : -1;
	return 0;
}
/**
* Compare function that can be used with `sort` to sort an array of PathParser
*
* @param a - first PathParser
* @param b - second PathParser
* @returns 0 if both are equal, < 0 if a should be sorted first, > 0 if b
*/
function comparePathParserScore(a, b) {
	let i = 0;
	const aScore = a.score;
	const bScore = b.score;
	while (i < aScore.length && i < bScore.length) {
		const comp = compareScoreArray(aScore[i], bScore[i]);
		if (comp) return comp;
		i++;
	}
	if (Math.abs(bScore.length - aScore.length) === 1) {
		if (isLastScoreNegative(aScore)) return 1;
		if (isLastScoreNegative(bScore)) return -1;
	}
	return bScore.length - aScore.length;
}
/**
* This allows detecting splats at the end of a path: /home/:id(.*)*
*
* @param score - score to check
* @returns true if the last entry is negative
*/
function isLastScoreNegative(score) {
	const last = score[score.length - 1];
	return score.length > 0 && last[last.length - 1] < 0;
}
var PATH_PARSER_OPTIONS_DEFAULTS = {
	strict: false,
	end: true,
	sensitive: false
};
function createRouteRecordMatcher(record, parent, options) {
	const parser = tokensToParser(tokenizePath(record.path), options);
	const matcher = assign$1(parser, {
		record,
		parent,
		children: [],
		alias: []
	});
	if (parent) {
		if (!matcher.record.aliasOf === !parent.record.aliasOf) parent.children.push(matcher);
	}
	return matcher;
}
/**
* Creates a Router Matcher.
*
* @internal
* @param routes - array of initial routes
* @param globalOptions - global route options
*/
function createRouterMatcher(routes, globalOptions) {
	const matchers = [];
	const matcherMap = /* @__PURE__ */ new Map();
	globalOptions = mergeOptions(PATH_PARSER_OPTIONS_DEFAULTS, globalOptions);
	function getRecordMatcher(name) {
		return matcherMap.get(name);
	}
	function addRoute(record, parent, originalRecord) {
		const isRootAdd = !originalRecord;
		const mainNormalizedRecord = normalizeRouteRecord(record);
		mainNormalizedRecord.aliasOf = originalRecord && originalRecord.record;
		const options = mergeOptions(globalOptions, record);
		const normalizedRecords = [mainNormalizedRecord];
		if ("alias" in record) {
			const aliases = typeof record.alias === "string" ? [record.alias] : record.alias;
			for (const alias of aliases) normalizedRecords.push(normalizeRouteRecord(assign$1({}, mainNormalizedRecord, {
				components: originalRecord ? originalRecord.record.components : mainNormalizedRecord.components,
				path: alias,
				aliasOf: originalRecord ? originalRecord.record : mainNormalizedRecord
			})));
		}
		let matcher;
		let originalMatcher;
		for (const normalizedRecord of normalizedRecords) {
			const { path } = normalizedRecord;
			if (parent && !isAbsolutePath(path)) {
				const parentPath = parent.record.path;
				const connectingSlash = parentPath[parentPath.length - 1] === "/" ? "" : "/";
				normalizedRecord.path = parent.record.path + (path && connectingSlash + path);
			}
			matcher = createRouteRecordMatcher(normalizedRecord, parent, options);
			if (originalRecord) originalRecord.alias.push(matcher);
			else {
				originalMatcher = originalMatcher || matcher;
				if (originalMatcher !== matcher) originalMatcher.alias.push(matcher);
				if (isRootAdd && record.name && !isAliasRecord(matcher)) removeRoute(record.name);
			}
			if (isMatchable(matcher)) insertMatcher(matcher);
			if (mainNormalizedRecord.children) {
				const children = mainNormalizedRecord.children;
				for (let i = 0; i < children.length; i++) addRoute(children[i], matcher, originalRecord && originalRecord.children[i]);
			}
			originalRecord = originalRecord || matcher;
		}
		return originalMatcher ? () => {
			removeRoute(originalMatcher);
		} : noop;
	}
	function removeRoute(matcherRef) {
		if (isRouteName(matcherRef)) {
			const matcher = matcherMap.get(matcherRef);
			if (matcher) {
				matcherMap.delete(matcherRef);
				matchers.splice(matchers.indexOf(matcher), 1);
				matcher.children.forEach(removeRoute);
				matcher.alias.forEach(removeRoute);
			}
		} else {
			const index = matchers.indexOf(matcherRef);
			if (index > -1) {
				matchers.splice(index, 1);
				if (matcherRef.record.name) matcherMap.delete(matcherRef.record.name);
				matcherRef.children.forEach(removeRoute);
				matcherRef.alias.forEach(removeRoute);
			}
		}
	}
	function getRoutes() {
		return matchers;
	}
	function insertMatcher(matcher) {
		const index = findInsertionIndex(matcher, matchers);
		matchers.splice(index, 0, matcher);
		if (matcher.record.name && !isAliasRecord(matcher)) matcherMap.set(matcher.record.name, matcher);
	}
	function resolve(location, currentLocation) {
		let matcher;
		let params = {};
		let path;
		let name;
		if ("name" in location && location.name) {
			matcher = matcherMap.get(location.name);
			if (!matcher) throw createRouterError(1, { location });
			name = matcher.record.name;
			params = assign$1(pickParams(currentLocation.params, matcher.keys.filter((k) => !k.optional).concat(matcher.parent ? matcher.parent.keys.filter((k) => k.optional) : []).map((k) => k.name)), location.params && pickParams(location.params, matcher.keys.map((k) => k.name)));
			path = matcher.stringify(params);
		} else if (location.path != null) {
			path = location.path;
			matcher = matchers.find((m) => m.re.test(path));
			if (matcher) {
				params = matcher.parse(path);
				name = matcher.record.name;
				matcher.keys.forEach((key) => {
					if (key.optional && !params[key.name]) delete params[key.name];
				});
			}
		} else {
			matcher = currentLocation.name ? matcherMap.get(currentLocation.name) : matchers.find((m) => m.re.test(currentLocation.path));
			if (!matcher) throw createRouterError(1, {
				location,
				currentLocation
			});
			name = matcher.record.name;
			params = assign$1({}, currentLocation.params, location.params);
			path = matcher.stringify(params);
		}
		const matched = [];
		let parentMatcher = matcher;
		while (parentMatcher) {
			matched.unshift(parentMatcher.record);
			parentMatcher = parentMatcher.parent;
		}
		return {
			name,
			path,
			params,
			matched,
			meta: mergeMetaFields(matched)
		};
	}
	routes.forEach((route) => addRoute(route));
	function clearRoutes() {
		matchers.length = 0;
		matcherMap.clear();
	}
	return {
		addRoute,
		resolve,
		removeRoute,
		clearRoutes,
		getRoutes,
		getRecordMatcher
	};
}
/**
* Picks an object param to contain only specified keys.
*
* @param params - params object to pick from
* @param keys - keys to pick
*/
function pickParams(params, keys) {
	const newParams = {};
	for (const key of keys) if (key in params) newParams[key] = params[key];
	return newParams;
}
/**
* Normalizes a RouteRecordRaw. Creates a copy
*
* @param record
* @returns the normalized version
*/
function normalizeRouteRecord(record) {
	const normalized = {
		path: record.path,
		redirect: record.redirect,
		name: record.name,
		meta: record.meta || {},
		aliasOf: record.aliasOf,
		beforeEnter: record.beforeEnter,
		props: normalizeRecordProps(record),
		children: record.children || [],
		instances: {},
		leaveGuards: /* @__PURE__ */ new Set(),
		updateGuards: /* @__PURE__ */ new Set(),
		enterCallbacks: {},
		components: "components" in record ? record.components || null : record.component && { default: record.component }
	};
	Object.defineProperty(normalized, "mods", { value: {} });
	return normalized;
}
/**
* Normalize the optional `props` in a record to always be an object similar to
* components. Also accept a boolean for components.
* @param record
*/
function normalizeRecordProps(record) {
	const propsObject = {};
	const props = record.props || false;
	if ("component" in record) propsObject.default = props;
	else for (const name in record.components) propsObject[name] = typeof props === "object" ? props[name] : props;
	return propsObject;
}
/**
* Checks if a record or any of its parent is an alias
* @param record
*/
function isAliasRecord(record) {
	while (record) {
		if (record.record.aliasOf) return true;
		record = record.parent;
	}
	return false;
}
/**
* Merge meta fields of an array of records
*
* @param matched - array of matched records
*/
function mergeMetaFields(matched) {
	return matched.reduce((meta, record) => assign$1(meta, record.meta), {});
}
/**
* Performs a binary search to find the correct insertion index for a new matcher.
*
* Matchers are primarily sorted by their score. If scores are tied then we also consider parent/child relationships,
* with descendants coming before ancestors. If there's still a tie, new routes are inserted after existing routes.
*
* @param matcher - new matcher to be inserted
* @param matchers - existing matchers
*/
function findInsertionIndex(matcher, matchers) {
	let lower = 0;
	let upper = matchers.length;
	while (lower !== upper) {
		const mid = lower + upper >> 1;
		if (comparePathParserScore(matcher, matchers[mid]) < 0) upper = mid;
		else lower = mid + 1;
	}
	const insertionAncestor = getInsertionAncestor(matcher);
	if (insertionAncestor) upper = matchers.lastIndexOf(insertionAncestor, upper - 1);
	return upper;
}
function getInsertionAncestor(matcher) {
	let ancestor = matcher;
	while (ancestor = ancestor.parent) if (isMatchable(ancestor) && comparePathParserScore(matcher, ancestor) === 0) return ancestor;
}
/**
* Checks if a matcher can be reachable. This means if it's possible to reach it as a route. For example, routes without
* a component, or name, or redirect, are just used to group other routes.
* @param matcher
* @param matcher.record record of the matcher
* @returns
*/
function isMatchable({ record }) {
	return !!(record.name || record.components && Object.keys(record.components).length || record.redirect);
}
/**
* Returns the internal behavior of a {@link RouterLink} without the rendering part.
*
* @param props - a `to` location and an optional `replace` flag
*/
function useLink(props) {
	const router = inject(routerKey);
	const currentRoute = inject(routeLocationKey);
	const route = computed(() => {
		const to = unref(props.to);
		return router.resolve(to);
	});
	const activeRecordIndex = computed(() => {
		const { matched } = route.value;
		const { length } = matched;
		const routeMatched = matched[length - 1];
		const currentMatched = currentRoute.matched;
		if (!routeMatched || !currentMatched.length) return -1;
		const index = currentMatched.findIndex(isSameRouteRecord$1.bind(null, routeMatched));
		if (index > -1) return index;
		const parentRecordPath = getOriginalPath(matched[length - 2]);
		return length > 1 && getOriginalPath(routeMatched) === parentRecordPath && currentMatched[currentMatched.length - 1].path !== parentRecordPath ? currentMatched.findIndex(isSameRouteRecord$1.bind(null, matched[length - 2])) : index;
	});
	const isActive = computed(() => activeRecordIndex.value > -1 && includesParams(currentRoute.params, route.value.params));
	const isExactActive = computed(() => activeRecordIndex.value > -1 && activeRecordIndex.value === currentRoute.matched.length - 1 && isSameRouteLocationParams$1(currentRoute.params, route.value.params));
	function navigate(e = {}) {
		if (guardEvent(e)) {
			const p = router[unref(props.replace) ? "replace" : "push"](unref(props.to)).catch(noop);
			if (props.viewTransition && false);
			return p;
		}
		return Promise.resolve();
	}
	/**
	* NOTE: update {@link _RouterLinkI}'s `$slots` type when updating this
	*/
	return {
		route,
		href: computed(() => route.value.href),
		isActive,
		isExactActive,
		navigate
	};
}
function preferSingleVNode(vnodes) {
	return vnodes.length === 1 ? vnodes[0] : vnodes;
}
/**
* Component to render a link that triggers a navigation on click.
*/
var RouterLink = /* @__PURE__ */ defineComponent({
	name: "RouterLink",
	compatConfig: { MODE: 3 },
	props: {
		to: {
			type: [String, Object],
			required: true
		},
		replace: Boolean,
		activeClass: String,
		exactActiveClass: String,
		custom: Boolean,
		ariaCurrentValue: {
			type: String,
			default: "page"
		},
		viewTransition: Boolean
	},
	useLink,
	setup(props, { slots }) {
		const link = reactive(useLink(props));
		const { options } = inject(routerKey);
		const elClass = computed(() => ({
			[getLinkClass(props.activeClass, options.linkActiveClass, "router-link-active")]: link.isActive,
			[getLinkClass(props.exactActiveClass, options.linkExactActiveClass, "router-link-exact-active")]: link.isExactActive
		}));
		return () => {
			const children = slots.default && preferSingleVNode(slots.default(link));
			return props.custom ? children : h("a", {
				"aria-current": link.isExactActive ? props.ariaCurrentValue : null,
				href: link.href,
				onClick: link.navigate,
				class: elClass.value
			}, children);
		};
	}
});
function guardEvent(e) {
	if (e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) return;
	if (e.defaultPrevented) return;
	if (e.button !== void 0 && e.button !== 0) return;
	if (e.currentTarget && e.currentTarget.getAttribute) {
		const target = e.currentTarget.getAttribute("target");
		if (/\b_blank\b/i.test(target)) return;
	}
	if (e.preventDefault) e.preventDefault();
	return true;
}
function includesParams(outer, inner) {
	for (const key in inner) {
		const innerValue = inner[key];
		const outerValue = outer[key];
		if (isArray$1(innerValue)) {
			if (!isArray$1(outerValue) || outerValue.length !== innerValue.length || innerValue.some((value, i) => value.valueOf() !== outerValue[i].valueOf())) return false;
		} else if (innerValue !== outerValue) return false;
	}
	return true;
}
/**
* Get the original path value of a record by following its aliasOf
* @param record
*/
function getOriginalPath(record) {
	return record ? record.aliasOf ? record.aliasOf.path : record.path : "";
}
/**
* Utility class to get the active class based on defaults.
* @param propClass
* @param globalClass
* @param defaultClass
*/
var getLinkClass = (propClass, globalClass, defaultClass) => propClass != null ? propClass : globalClass != null ? globalClass : defaultClass;
var RouterViewImpl = /*#__PURE__*/ defineComponent({
	name: "RouterView",
	inheritAttrs: false,
	props: {
		name: {
			type: String,
			default: "default"
		},
		route: Object
	},
	compatConfig: { MODE: 3 },
	setup(props, { attrs, slots }) {
		const injectedRoute = inject(routerViewLocationKey);
		const routeToDisplay = computed(() => props.route || injectedRoute.value);
		const injectedDepth = inject(viewDepthKey, 0);
		const depth = computed(() => {
			let initialDepth = unref(injectedDepth);
			const { matched } = routeToDisplay.value;
			let matchedRoute;
			while ((matchedRoute = matched[initialDepth]) && !matchedRoute.components) initialDepth++;
			return initialDepth;
		});
		const matchedRouteRef = computed(() => routeToDisplay.value.matched[depth.value]);
		provide(viewDepthKey, computed(() => depth.value + 1));
		provide(matchedRouteKey, matchedRouteRef);
		provide(routerViewLocationKey, routeToDisplay);
		const onRouteRenderedCallbacks = /* @__PURE__ */ new Set();
		provide(routerViewOnRouteRenderedKey, onRouteRenderedCallbacks);
		const viewRef = ref();
		let settledRoute = START_LOCATION_NORMALIZED;
		const { app } = getCurrentInstance().appContext;
		watch(() => [
			viewRef.value,
			matchedRouteRef.value,
			props.name
		], ([instance, to, name], [oldInstance, from, _oldName]) => {
			if (to) {
				to.instances[name] = instance;
				if (from && from !== to && instance && instance === oldInstance) {
					if (!to.leaveGuards.size) to.leaveGuards = from.leaveGuards;
					if (!to.updateGuards.size) to.updateGuards = from.updateGuards;
				}
			}
			if (instance && to && (!from || !isSameRouteRecord$1(to, from) || !oldInstance)) (to.enterCallbacks[name] || []).forEach((callback) => callback(instance));
		}, { flush: "post" });
		return () => {
			const route = routeToDisplay.value;
			const currentName = props.name;
			const matchedRoute = matchedRouteRef.value;
			const ViewComponent = matchedRoute && matchedRoute.components[currentName];
			if (!ViewComponent) return normalizeSlot(slots.default, {
				Component: ViewComponent,
				route
			});
			const routePropsOption = matchedRoute.props[currentName];
			const routeProps = routePropsOption ? routePropsOption === true ? route.params : typeof routePropsOption === "function" ? routePropsOption(route) : routePropsOption : null;
			const onVnodeUnmounted = (vnode) => {
				if (vnode.component.isUnmounted) matchedRoute.instances[currentName] = null;
			};
			const onVnodeSettled = (vnode) => nextTick(() => {
				if (settledRoute === route || routeToDisplay.value !== route || vnode.el.getRootNode() !== app._container.getRootNode()) return;
				const from = settledRoute;
				settledRoute = route;
				for (const callback of onRouteRenderedCallbacks) callback(route, from);
			});
			const component = h(ViewComponent, assign$1({}, routeProps, attrs, {
				onVnodeUnmounted,
				onVnodeMounted: onVnodeSettled,
				onVnodeUpdated: onVnodeSettled,
				ref: viewRef
			}));
			return normalizeSlot(slots.default, {
				Component: component,
				route
			}) || component;
		};
	}
});
function normalizeSlot(slot, data) {
	if (!slot) return null;
	const slotContent = slot(data);
	return slotContent.length === 1 ? slotContent[0] : slotContent;
}
/**
* Component to display the current route the user is at.
*/
var RouterView = RouterViewImpl;
/**
* Creates a Router instance that can be used by a Vue app.
*
* @param options - {@link RouterOptions}
*/
function createRouter(options) {
	const matcher = options.matcher || createRouterMatcher(options.routes, options);
	const parseQuery$1$1 = options.parseQuery || parseQuery$1;
	const stringifyQuery$1$1 = options.stringifyQuery || stringifyQuery$1;
	const routerHistory = options.history;
	const beforeGuards = useCallbacks();
	const beforeResolveGuards = useCallbacks();
	const afterGuards = useCallbacks();
	const currentRoute = shallowRef(START_LOCATION_NORMALIZED);
	const routesVersion = shallowRef(0);
	let pendingLocation = START_LOCATION_NORMALIZED;
	const normalizeParams = applyToParams.bind(null, (paramValue) => "" + paramValue);
	const encodeParams = applyToParams.bind(null, encodeParam$1);
	const decodeParams = applyToParams.bind(null, decode$3);
	function addRoute(parentOrRoute, route) {
		let parent;
		let record;
		if (isRouteName(parentOrRoute)) {
			parent = matcher.getRecordMatcher(parentOrRoute);
			record = route;
		} else record = parentOrRoute;
		const removeRoute = matcher.addRoute(record, parent);
		routesVersion.value++;
		return () => {
			removeRoute();
			routesVersion.value++;
		};
	}
	function removeRoute(name) {
		const recordMatcher = matcher.getRecordMatcher(name);
		if (recordMatcher) {
			matcher.removeRoute(recordMatcher);
			routesVersion.value++;
		}
	}
	function clearRoutes() {
		matcher.clearRoutes();
		routesVersion.value++;
	}
	function getRoutes() {
		return matcher.getRoutes().map((routeMatcher) => routeMatcher.record);
	}
	function hasRoute(name) {
		return !!matcher.getRecordMatcher(name);
	}
	function resolve(rawLocation, currentLocation) {
		routesVersion.value;
		if (typeof rawLocation === "string") {
			currentLocation = currentLocation || (rawLocation.startsWith("/") ? START_LOCATION_NORMALIZED : currentRoute.value);
			const locationNormalized = parseURL$1(parseQuery$1$1, rawLocation, currentLocation.path);
			const matchedRoute = matcher.resolve({ path: locationNormalized.path }, currentLocation);
			const href = routerHistory.createHref(locationNormalized.fullPath);
			return assign$1(locationNormalized, matchedRoute, {
				params: decodeParams(matchedRoute.params),
				redirectedFrom: void 0,
				href
			});
		}
		currentLocation = assign$1({}, currentLocation || (rawLocation.path != null && rawLocation.path.startsWith("/") && !("name" in rawLocation && rawLocation.name) ? START_LOCATION_NORMALIZED : currentRoute.value));
		let matcherLocation;
		if (rawLocation.path != null) matcherLocation = assign$1({}, rawLocation, { path: parseURL$1(parseQuery$1$1, rawLocation.path, currentLocation.path).path });
		else {
			const targetParams = assign$1({}, rawLocation.params);
			for (const key in targetParams) if (targetParams[key] == null) delete targetParams[key];
			matcherLocation = assign$1({}, rawLocation, { params: encodeParams(targetParams) });
			currentLocation.params = encodeParams(currentLocation.params);
		}
		const matchedRoute = matcher.resolve(matcherLocation, currentLocation);
		const hash = rawLocation.hash || "";
		matchedRoute.params = normalizeParams(decodeParams(matchedRoute.params));
		const fullPath = stringifyURL(stringifyQuery$1$1, assign$1({}, rawLocation, {
			hash: encodeHash(hash),
			path: matchedRoute.path
		}));
		const href = routerHistory.createHref(fullPath);
		return assign$1({
			fullPath,
			hash,
			query: stringifyQuery$1$1 === stringifyQuery$1 ? normalizeQuery(rawLocation.query) : rawLocation.query || {}
		}, matchedRoute, {
			redirectedFrom: void 0,
			href
		});
	}
	function locationAsObject(to) {
		return typeof to === "string" ? parseURL$1(parseQuery$1$1, to, currentRoute.value.path) : assign$1({}, to);
	}
	function checkCanceledNavigation(to, from) {
		if (pendingLocation !== to) return createRouterError(8, {
			from,
			to
		});
	}
	function push(to) {
		return pushWithRedirect(to);
	}
	function replace(to) {
		return push(assign$1(locationAsObject(to), { replace: true }));
	}
	function handleRedirectRecord(to, from) {
		const lastMatched = to.matched[to.matched.length - 1];
		if (lastMatched && lastMatched.redirect) {
			const { redirect } = lastMatched;
			let newTargetLocation = typeof redirect === "function" ? redirect(to, from) : redirect;
			if (typeof newTargetLocation === "string") {
				newTargetLocation = newTargetLocation.includes("?") || newTargetLocation.includes("#") ? newTargetLocation = locationAsObject(newTargetLocation) : { path: newTargetLocation };
				newTargetLocation.params = {};
			}
			return assign$1({
				query: to.query,
				hash: to.hash,
				params: newTargetLocation.path != null ? {} : to.params
			}, newTargetLocation);
		}
	}
	function pushWithRedirect(to, redirectedFrom) {
		const targetLocation = pendingLocation = resolve(to);
		const from = currentRoute.value;
		const data = to.state;
		const force = to.force;
		const replace = to.replace === true;
		const shouldRedirect = handleRedirectRecord(targetLocation, from);
		if (shouldRedirect) return pushWithRedirect(assign$1(locationAsObject(shouldRedirect), {
			state: typeof shouldRedirect === "object" ? assign$1({}, data, shouldRedirect.state) : data,
			force,
			replace
		}), redirectedFrom || targetLocation);
		const toLocation = targetLocation;
		toLocation.redirectedFrom = redirectedFrom;
		let failure;
		if (!force && isSameRouteLocation(stringifyQuery$1$1, from, targetLocation)) {
			failure = createRouterError(16, {
				to: toLocation,
				from
			});
			handleScroll();
		}
		return (failure ? Promise.resolve(failure) : navigate(toLocation, from)).catch((error) => isNavigationFailure(error) ? isNavigationFailure(error, 2) ? error : markAsReady(error) : triggerError(error, toLocation, from)).then((failure) => {
			if (failure) {
				if (isNavigationFailure(failure, 2)) return pushWithRedirect(assign$1({ replace }, locationAsObject(failure.to), {
					state: typeof failure.to === "object" ? assign$1({}, data, failure.to.state) : data,
					force
				}), redirectedFrom || toLocation);
			} else failure = finalizeNavigation(toLocation, from, true, replace, data);
			triggerAfterEach(toLocation, from, failure);
			return failure;
		});
	}
	/**
	* Helper to reject and skip all navigation guards if a new navigation happened
	* @param to
	* @param from
	*/
	function checkCanceledNavigationAndReject(to, from) {
		const error = checkCanceledNavigation(to, from);
		return error ? Promise.reject(error) : Promise.resolve();
	}
	function runWithContext(fn) {
		const app = installedApps.values().next().value;
		return app && typeof app.runWithContext === "function" ? app.runWithContext(fn) : fn();
	}
	function navigate(to, from) {
		let guards;
		const [leavingRecords, updatingRecords, enteringRecords] = extractChangingRecords(to, from);
		guards = extractComponentsGuards(leavingRecords.reverse(), "beforeRouteLeave", to, from);
		for (const record of leavingRecords) record.leaveGuards.forEach((guard) => {
			guards.push(guardToPromiseFn(guard, to, from));
		});
		const canceledNavigationCheck = checkCanceledNavigationAndReject.bind(null, to, from);
		guards.push(canceledNavigationCheck);
		return runGuardQueue(guards).then(() => {
			guards = [];
			for (const guard of beforeGuards.list()) guards.push(guardToPromiseFn(guard, to, from));
			guards.push(canceledNavigationCheck);
			return runGuardQueue(guards);
		}).then(() => {
			guards = extractComponentsGuards(updatingRecords, "beforeRouteUpdate", to, from);
			for (const record of updatingRecords) record.updateGuards.forEach((guard) => {
				guards.push(guardToPromiseFn(guard, to, from));
			});
			guards.push(canceledNavigationCheck);
			return runGuardQueue(guards);
		}).then(() => {
			guards = [];
			for (const record of enteringRecords) if (record.beforeEnter) {
				if (isArray$1(record.beforeEnter)) for (const beforeEnter of record.beforeEnter) guards.push(guardToPromiseFn(beforeEnter, to, from));
				else guards.push(guardToPromiseFn(record.beforeEnter, to, from));
			}
			guards.push(canceledNavigationCheck);
			return runGuardQueue(guards);
		}).then(() => {
			to.matched.forEach((record) => record.enterCallbacks = {});
			guards = extractComponentsGuards(enteringRecords, "beforeRouteEnter", to, from, runWithContext);
			guards.push(canceledNavigationCheck);
			return runGuardQueue(guards);
		}).then(() => {
			guards = [];
			for (const guard of beforeResolveGuards.list()) guards.push(guardToPromiseFn(guard, to, from));
			guards.push(canceledNavigationCheck);
			return runGuardQueue(guards);
		}).catch((err) => isNavigationFailure(err, 8) ? err : Promise.reject(err));
	}
	function triggerAfterEach(to, from, failure) {
		afterGuards.list().forEach((guard) => runWithContext(() => guard(to, from, failure)));
	}
	/**
	* - Cleans up any navigation guards
	* - Changes the url if necessary
	* - Calls the scrollBehavior
	*/
	function finalizeNavigation(toLocation, from, isPush, replace, data) {
		const error = checkCanceledNavigation(toLocation, from);
		if (error) return error;
		const isFirstNavigation = from === START_LOCATION_NORMALIZED;
		const state = {};
		if (isPush) {
			if (replace || isFirstNavigation) routerHistory.replace(toLocation.fullPath, assign$1({ scroll: isFirstNavigation && state && state.scroll }, data));
			else routerHistory.push(toLocation.fullPath, data);
		}
		currentRoute.value = toLocation;
		handleScroll();
		markAsReady();
	}
	let removeHistoryListener;
	function setupListeners() {
		if (removeHistoryListener) return;
		removeHistoryListener = routerHistory.listen((to, _from, info) => {
			if (!router.listening) return;
			const toLocation = resolve(to);
			const shouldRedirect = handleRedirectRecord(toLocation, router.currentRoute.value);
			if (shouldRedirect) {
				pushWithRedirect(assign$1(shouldRedirect, {
					replace: true,
					force: true
				}), toLocation).catch(noop);
				return;
			}
			pendingLocation = toLocation;
			const from = currentRoute.value;
			navigate(toLocation, from).catch((error) => {
				if (isNavigationFailure(error, 12)) return error;
				if (isNavigationFailure(error, 2)) {
					pushWithRedirect(assign$1(locationAsObject(error.to), { force: true }), toLocation).then((failure) => {
						if (isNavigationFailure(failure, 20) && !info.delta && info.type === "pop") routerHistory.go(-1, false);
					}).catch(noop);
					return Promise.reject();
				}
				if (info.delta) routerHistory.go(-info.delta, false);
				return triggerError(error, toLocation, from);
			}).then((failure) => {
				failure = failure || finalizeNavigation(toLocation, from, false);
				if (failure) {
					if (info.delta && !isNavigationFailure(failure, 8)) routerHistory.go(-info.delta, false);
					else if (info.type === "pop" && isNavigationFailure(failure, 20)) routerHistory.go(-1, false);
				}
				triggerAfterEach(toLocation, from, failure);
			}).catch(noop);
		});
	}
	let readyHandlers = useCallbacks();
	let errorListeners = useCallbacks();
	let ready;
	/**
	* Trigger errorListeners added via onError and throws the error as well
	*
	* @param error - error to throw
	* @param to - location we were navigating to when the error happened
	* @param from - location we were navigating from when the error happened
	* @returns the error as a rejected promise
	*/
	function triggerError(error, to, from) {
		markAsReady(error);
		const list = errorListeners.list();
		if (list.length) list.forEach((handler) => handler(error, to, from));
		else console.error(error);
		return Promise.reject(error);
	}
	function isReady() {
		if (ready && currentRoute.value !== START_LOCATION_NORMALIZED) return Promise.resolve();
		return new Promise((resolve, reject) => {
			readyHandlers.add([resolve, reject]);
		});
	}
	function markAsReady(err) {
		if (!ready) {
			ready = !err;
			setupListeners();
			readyHandlers.list().forEach(([resolve, reject]) => err ? reject(err) : resolve());
			readyHandlers.reset();
		}
		return err;
	}
	function handleScroll(to, from, isPush, isFirstNavigation) {
		const { scrollBehavior } = options;
		return Promise.resolve();
	}
	const go = (delta) => routerHistory.go(delta);
	const installedApps = /* @__PURE__ */ new Set();
	const router = {
		currentRoute,
		listening: true,
		addRoute,
		removeRoute,
		clearRoutes,
		hasRoute,
		getRoutes,
		resolve,
		options,
		push,
		replace,
		go,
		back: () => go(-1),
		forward: () => go(1),
		beforeEach: beforeGuards.add,
		beforeResolve: beforeResolveGuards.add,
		afterEach: afterGuards.add,
		onError: errorListeners.add,
		isReady,
		install(app) {
			app.component("RouterLink", RouterLink);
			app.component("RouterView", RouterView);
			app.config.globalProperties.$router = router;
			Object.defineProperty(app.config.globalProperties, "$route", {
				enumerable: true,
				get: () => unref(currentRoute)
			});
			const reactiveRoute = {};
			for (const key in START_LOCATION_NORMALIZED) Object.defineProperty(reactiveRoute, key, {
				get: () => currentRoute.value[key],
				enumerable: true
			});
			app.provide(routerKey, router);
			app.provide(routeLocationKey, shallowReactive(reactiveRoute));
			app.provide(routerViewLocationKey, currentRoute);
			const unmountApp = app.unmount;
			installedApps.add(app);
			app.unmount = function() {
				installedApps.delete(app);
				if (installedApps.size < 1) {
					pendingLocation = START_LOCATION_NORMALIZED;
					removeHistoryListener && removeHistoryListener();
					removeHistoryListener = null;
					currentRoute.value = START_LOCATION_NORMALIZED;
					ready = false;
				}
				unmountApp();
			};
		}
	};
	function runGuardQueue(guards) {
		return guards.reduce((promise, guard) => promise.then(() => runWithContext(guard)), Promise.resolve());
	}
	return router;
}
Object.assign(Object.create(null), {});
var pageIslandRoutes = Object.assign(Object.create(null), {});
//#endregion
//#region ../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/pages/runtime/validate.js
var middleware$1 = defineNuxtRouteMiddleware(async (to) => {
	let __temp, __restore;
	if (!to.meta?.validate) return;
	const result = ([__temp, __restore] = executeAsync(() => Promise.resolve(to.meta.validate(to))), __temp = await __temp, __restore(), __temp);
	if (result === true) return;
	return createError({
		fatal: false,
		status: result && (result.status || result.statusCode) || 404,
		statusText: result && (result.statusText || result.statusMessage) || `Page Not Found: ${to.fullPath}`,
		data: { path: to.fullPath }
	});
});
//#endregion
//#region app/utils/postPreviewPrivacy.ts
/** @file postPreviewPrivacy.ts @description 草稿预览的页面边界，隔离第三方自动统计与普通页面运行环境 */
function isPostPreviewPath(path) {
	return path.replace(/\/+$/, "") === "/posts/preview";
}
//#endregion
//#region virtual:nuxt:.nuxt-production%2Fmiddleware.mjs
var globalMiddleware = [
	middleware$1,
	defineNuxtRouteMiddleware((to, from) => {}),
	/* @__PURE__ */ defineNuxtRouteMiddleware((to) => {
		if (!useNuxtApp().ssrContext?.islandContext) return;
		const rules = getRouteRules({ path: to.path });
		if (rules.redirect) {
			const path = rules.redirect.includes("#") ? rules.redirect : rules.redirect + to.hash;
			return navigateTo(path, { external: isAbsoluteHref(path) });
		}
	})
];
var namedMiddleware = {};
//#endregion
//#region app/pages/admin/albums/new.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$48 = { layout: "admin" };
//#endregion
//#region app/pages/admin/gallery/new.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$47 = { layout: "admin" };
//#endregion
//#region app/pages/admin/gallery/settings.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$46 = { layout: "admin" };
//#endregion
//#region app/pages/admin/links/applications.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$45 = { layout: "admin" };
//#endregion
//#region app/pages/admin/links/new.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$44 = { layout: "admin" };
//#endregion
//#region app/pages/admin/links/settings.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$43 = { layout: "admin" };
//#endregion
//#region app/pages/admin/moments/new.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$42 = { layout: "admin" };
//#endregion
//#region app/pages/admin/posts/new.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$41 = { layout: "admin" };
//#endregion
//#region app/pages/admin/projects/new.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$40 = { layout: "admin" };
//#endregion
//#region app/pages/admin/subscriptions/new.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$39 = { layout: "admin" };
//#endregion
//#region app/pages/admin/albums/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$38 = { layout: "admin" };
//#endregion
//#region app/pages/admin/gallery/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$37 = {
	layout: "admin",
	key: (route) => route.path
};
//#endregion
//#region app/pages/admin/links/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$36 = {
	layout: "admin",
	key: (route) => route.path
};
//#endregion
//#region app/pages/admin/moments/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$35 = { layout: "admin" };
//#endregion
//#region app/pages/admin/posts/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$34 = { layout: "admin" };
//#endregion
//#region app/pages/admin/projects/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$33 = {
	layout: "admin",
	key: (route) => route.path
};
//#endregion
//#region app/pages/admin/subscriptions/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$32 = {
	layout: "admin",
	key: (route) => route.path
};
//#endregion
//#region app/pages/admin/account.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$31 = { layout: "admin" };
//#endregion
//#region app/pages/admin/albums/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$30 = { layout: "admin" };
//#endregion
//#region app/pages/admin/audit.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$29 = {
	layout: "admin",
	key: "/admin/audit"
};
//#endregion
//#region app/pages/admin/comments.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$28 = { layout: "admin" };
//#endregion
//#region app/pages/admin/flash-comments.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$27 = { layout: "admin" };
//#endregion
//#region app/pages/admin/flashes.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$26 = { layout: "admin" };
//#endregion
//#region app/pages/admin/gallery/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$25 = { layout: "admin" };
//#endregion
//#region app/pages/admin/guestbook.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$24 = { layout: "admin" };
//#endregion
//#region app/pages/admin/links/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$23 = { layout: "admin" };
//#endregion
//#region app/pages/admin/login.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$22 = { layout: "admin" };
//#endregion
//#region app/pages/admin/maintenance.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$21 = {
	layout: "admin",
	key: "/admin/maintenance"
};
//#endregion
//#region app/pages/admin/media.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$20 = {
	layout: "admin",
	key: "/admin/media"
};
//#endregion
//#region app/pages/admin/moment-comments.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$19 = { layout: "admin" };
//#endregion
//#region app/pages/admin/moments/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$18 = { layout: "admin" };
//#endregion
//#region app/pages/admin/notifications.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$17 = { layout: "admin" };
//#endregion
//#region app/pages/admin/operations.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$16 = { layout: "admin" };
//#endregion
//#region app/pages/admin/posts/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$15 = {
	layout: "admin",
	key: "/admin/posts"
};
//#endregion
//#region app/pages/admin/projects/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$14 = { layout: "admin" };
//#endregion
//#region app/pages/admin/site.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$13 = { layout: "admin" };
//#endregion
//#region app/pages/admin/subscriptions/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$12 = { layout: "admin" };
//#endregion
//#region app/pages/admin/taxonomy.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$11 = { layout: "admin" };
//#endregion
//#region app/pages/admin/traffic.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$10 = {
	layout: "admin",
	key: "/admin/traffic"
};
//#endregion
//#region app/pages/posts/preview.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$9 = { rightSidebar: false };
//#endregion
//#region app/pages/categories/[slug].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$8 = {
	key: (route) => route.path,
	rightSidebar: false
};
//#endregion
//#region app/pages/flash/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$7 = { rightSidebar: false };
//#endregion
//#region app/pages/tags/[name].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$6 = {
	key: (route) => route.path,
	rightSidebar: false
};
//#endregion
//#region app/pages/admin/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$5 = { layout: "admin" };
//#endregion
//#region app/pages/prompts.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$4 = { rightSidebar: false };
//#endregion
//#region app/pages/search.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$3 = { rightSidebar: false };
//#endregion
//#region app/pages/setup.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$2 = { layout: "admin" };
//#endregion
//#region app/pages/subscriptions.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$1 = { rightSidebar: false };
//#endregion
//#region app/pages/tabs.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta = { fullbleed: true };
//#endregion
//#region ../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/pages/runtime/component-stub.js
var component_stub_default = {};
//#endregion
//#region virtual:nuxt:.nuxt-production%2Froutes.mjs
var _spaOnlyPageStub = { render: () => null };
var virtual_nuxt__nuxt_production_2Froutes_default = [
	{
		name: "admin-albums-new",
		path: "/admin/albums/new",
		meta: __nuxt_page_meta$48 || {},
		component: () => import('../build/new-Pgxc8ysC.mjs')
	},
	{
		name: "admin-gallery-new",
		path: "/admin/gallery/new",
		meta: __nuxt_page_meta$47 || {},
		component: () => import('../build/new-DHZcxWcc.mjs')
	},
	{
		name: "admin-gallery-settings",
		path: "/admin/gallery/settings",
		meta: __nuxt_page_meta$46 || {},
		component: () => import('../build/settings-ajnfAoku.mjs')
	},
	{
		name: "admin-links-applications",
		path: "/admin/links/applications",
		meta: __nuxt_page_meta$45 || {},
		component: () => import('../build/applications-BP3KTK5t.mjs')
	},
	{
		name: "admin-links-new",
		path: "/admin/links/new",
		meta: __nuxt_page_meta$44 || {},
		component: () => import('../build/new-CKwTib5S.mjs')
	},
	{
		name: "admin-links-settings",
		path: "/admin/links/settings",
		meta: __nuxt_page_meta$43 || {},
		component: () => import('../build/settings-5O3-AoJ9.mjs')
	},
	{
		name: "admin-moments-new",
		path: "/admin/moments/new",
		meta: __nuxt_page_meta$42 || {},
		component: () => import('../build/new-bk1MFJ1q.mjs')
	},
	{
		name: "admin-posts-new",
		path: "/admin/posts/new",
		meta: __nuxt_page_meta$41 || {},
		component: () => import('../build/new-BKIHSVuN.mjs')
	},
	{
		name: "admin-projects-new",
		path: "/admin/projects/new",
		meta: __nuxt_page_meta$40 || {},
		component: () => import('../build/new-CXYNbWnD.mjs')
	},
	{
		name: "admin-subscriptions-new",
		path: "/admin/subscriptions/new",
		meta: __nuxt_page_meta$39 || {},
		component: () => import('../build/new-Ba-JydSj.mjs')
	},
	{
		name: "admin-albums-id",
		path: "/admin/albums/:id()",
		meta: __nuxt_page_meta$38 || {},
		component: () => import('../build/_id_-DM9Yu5Ut.mjs')
	},
	{
		name: "admin-gallery-id",
		path: "/admin/gallery/:id()",
		meta: __nuxt_page_meta$37 || {},
		component: () => import('../build/_id_-DN1jZ-oS.mjs')
	},
	{
		name: "admin-links-id",
		path: "/admin/links/:id()",
		meta: __nuxt_page_meta$36 || {},
		component: () => import('../build/_id_-CV_8O9MD.mjs')
	},
	{
		name: "admin-moments-id",
		path: "/admin/moments/:id()",
		meta: __nuxt_page_meta$35 || {},
		component: () => import('../build/_id_-BKLmFiSD.mjs')
	},
	{
		name: "admin-posts-id",
		path: "/admin/posts/:id()",
		meta: __nuxt_page_meta$34 || {},
		component: () => import('../build/_id_-Bu__Yhqe.mjs')
	},
	{
		name: "admin-projects-id",
		path: "/admin/projects/:id()",
		meta: __nuxt_page_meta$33 || {},
		component: () => import('../build/_id_-Bkgfj_Ff.mjs')
	},
	{
		name: "admin-subscriptions-id",
		path: "/admin/subscriptions/:id()",
		meta: __nuxt_page_meta$32 || {},
		component: () => import('../build/_id_-Dgi4Lu4u.mjs')
	},
	{
		name: "moments-topic-name",
		path: "/moments/topic/:name()",
		component: () => import('../build/_name_-DPcV50y-.mjs')
	},
	{
		name: "admin-account",
		path: "/admin/account",
		meta: __nuxt_page_meta$31 || {},
		component: () => import('../build/account-o3GHNvNW.mjs')
	},
	{
		name: "admin-albums",
		path: "/admin/albums",
		meta: __nuxt_page_meta$30 || {},
		component: () => import('../build/albums-C651cV2u.mjs')
	},
	{
		name: "admin-audit",
		path: "/admin/audit",
		meta: __nuxt_page_meta$29 || {},
		component: () => import('../build/audit-CPFMO6EP.mjs')
	},
	{
		name: "admin-comments",
		path: "/admin/comments",
		meta: __nuxt_page_meta$28 || {},
		component: () => import('../build/comments-DVAaS4Jl.mjs')
	},
	{
		name: "admin-flash-comments",
		path: "/admin/flash-comments",
		meta: __nuxt_page_meta$27 || {},
		component: () => import('../build/flash-comments-CWTTnMKj.mjs')
	},
	{
		name: "admin-flashes",
		path: "/admin/flashes",
		meta: __nuxt_page_meta$26 || {},
		component: () => import('../build/flashes-DJzKZ1yl.mjs')
	},
	{
		name: "admin-gallery",
		path: "/admin/gallery",
		meta: __nuxt_page_meta$25 || {},
		component: () => import('../build/gallery-DRbRNvDc.mjs')
	},
	{
		name: "admin-guestbook",
		path: "/admin/guestbook",
		meta: __nuxt_page_meta$24 || {},
		component: () => import('../build/guestbook-d4LRociD.mjs')
	},
	{
		name: "admin-links",
		path: "/admin/links",
		meta: __nuxt_page_meta$23 || {},
		component: () => import('../build/links-BkC93uy1.mjs')
	},
	{
		name: "admin-login",
		path: "/admin/login",
		meta: __nuxt_page_meta$22 || {},
		component: () => import('../build/login-Cbut1gsH.mjs')
	},
	{
		name: "admin-maintenance",
		path: "/admin/maintenance",
		meta: __nuxt_page_meta$21 || {},
		component: () => import('../build/maintenance-6T4_b_QE.mjs')
	},
	{
		name: "admin-media",
		path: "/admin/media",
		meta: __nuxt_page_meta$20 || {},
		component: () => import('../build/media-BGcpsksj.mjs')
	},
	{
		name: "admin-moment-comments",
		path: "/admin/moment-comments",
		meta: __nuxt_page_meta$19 || {},
		component: () => import('../build/moment-comments-BTnHSj6y.mjs')
	},
	{
		name: "admin-moments",
		path: "/admin/moments",
		meta: __nuxt_page_meta$18 || {},
		component: () => import('../build/moments-CX4ebS3i.mjs')
	},
	{
		name: "admin-notifications",
		path: "/admin/notifications",
		meta: __nuxt_page_meta$17 || {},
		component: () => import('../build/notifications-u2XCuscg.mjs')
	},
	{
		name: "admin-operations",
		path: "/admin/operations",
		meta: __nuxt_page_meta$16 || {},
		component: () => import('../build/operations-B98CbxmN.mjs')
	},
	{
		name: "admin-posts",
		path: "/admin/posts",
		meta: __nuxt_page_meta$15 || {},
		component: () => import('../build/posts-Dq_r0fEB.mjs')
	},
	{
		name: "admin-projects",
		path: "/admin/projects",
		meta: __nuxt_page_meta$14 || {},
		component: () => import('../build/projects-BItg6x5n.mjs')
	},
	{
		name: "admin-site",
		path: "/admin/site",
		meta: __nuxt_page_meta$13 || {},
		component: () => import('../build/site-DjeomiGh.mjs')
	},
	{
		name: "admin-subscriptions",
		path: "/admin/subscriptions",
		meta: __nuxt_page_meta$12 || {},
		component: () => import('../build/subscriptions-lnJCV3CI.mjs')
	},
	{
		name: "admin-taxonomy",
		path: "/admin/taxonomy",
		meta: __nuxt_page_meta$11 || {},
		component: () => import('../build/taxonomy-BSL_20hU.mjs')
	},
	{
		name: "admin-traffic",
		path: "/admin/traffic",
		meta: __nuxt_page_meta$10 || {},
		component: () => import('../build/traffic-DOBcv88w.mjs')
	},
	{
		name: "posts-preview",
		path: "/posts/preview",
		meta: __nuxt_page_meta$9 || {},
		component: () => import('../build/preview-BiuZ1hg_.mjs')
	},
	{
		name: "albums-id",
		path: "/albums/:id()",
		component: () => import('../build/_id_-hp_2wlIW.mjs')
	},
	{
		name: "articles-id",
		path: "/articles/:id()",
		component: () => import('../build/_id_-CdsZDfj1.mjs')
	},
	{
		name: "categories-slug",
		path: "/categories/:slug()",
		meta: __nuxt_page_meta$8 || {},
		component: () => import('../build/_slug_-xNggtMga.mjs')
	},
	{
		name: "flash-id",
		path: "/flash/:id()",
		meta: __nuxt_page_meta$7 || {},
		component: () => import('../build/_id_-BljdqmJC.mjs')
	},
	{
		name: "moments-id",
		path: "/moments/:id()",
		component: () => import('../build/_id_-CKpYsRup.mjs')
	},
	{
		name: "tags-name",
		path: "/tags/:name()",
		meta: __nuxt_page_meta$6 || {},
		component: () => import('../build/_name_-BYeqcBON.mjs')
	},
	{
		name: "about",
		path: "/about",
		component: () => import('../build/about-hL9EPECe.mjs')
	},
	{
		name: "admin",
		path: "/admin",
		meta: __nuxt_page_meta$5 || {},
		component: () => import('../build/admin-C6GTIWOO.mjs')
	},
	{
		name: "albums",
		path: "/albums",
		component: () => import('../build/albums-a-ZeFnZZ.mjs')
	},
	{
		name: "archive",
		path: "/archive",
		component: () => import('../build/archive-D9SNM3ju.mjs')
	},
	{
		name: "flash",
		path: "/flash",
		component: () => import('../build/flash-MA3FQK1p.mjs')
	},
	{
		name: "gallery",
		path: "/gallery",
		component: () => import('../build/gallery-CB6nQvaO.mjs')
	},
	{
		name: "guestbook",
		path: "/guestbook",
		component: () => import('../build/guestbook-hYhRMIwD.mjs')
	},
	{
		name: "links",
		path: "/links",
		component: () => import('../build/links-DA5K64Cn.mjs')
	},
	{
		name: "moments",
		path: "/moments",
		component: () => import('../build/moments-Drg1X2fL.mjs')
	},
	{
		name: "projects",
		path: "/projects",
		component: () => import('../build/projects-BCMP7TyL.mjs')
	},
	{
		name: "prompts",
		path: "/prompts",
		meta: __nuxt_page_meta$4 || {},
		component: () => import('../build/prompts-D30QmN2v.mjs')
	},
	{
		name: "search",
		path: "/search",
		meta: __nuxt_page_meta$3 || {},
		component: () => import('../build/search-C_YFl-sl.mjs')
	},
	{
		name: "setup",
		path: "/setup",
		meta: __nuxt_page_meta$2 || {},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "subscriptions",
		path: "/subscriptions",
		meta: __nuxt_page_meta$1 || {},
		component: () => import('../build/subscriptions-CvPJsziY.mjs')
	},
	{
		name: "tabs",
		path: "/tabs",
		meta: __nuxt_page_meta || {},
		component: () => import('../build/tabs-C5CWLrf2.mjs')
	},
	{
		name: "index",
		path: "/",
		component: () => import('../build/pages-D48kuq2G.mjs')
	},
	{
		name: void 0,
		path: "/articles",
		component: component_stub_default
	}
];
//#endregion
//#region ../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/pages/runtime/plugins/router.js
var plugin$1 = defineNuxtPlugin({
	name: "nuxt:router",
	enforce: "pre",
	async setup(nuxtApp) {
		let __temp, __restore;
		let routerBase = useRuntimeConfig().app.baseURL;
		const stopNativeHistory = () => {};
		nuxtApp.hooks.hookOnce("app:error", stopNativeHistory);
		nuxtApp.hooks.hookOnce("app:mounted", () => {
			if (!nuxtApp["~restoreDeferredRoute"]);
		});
		const history = virtual_nuxt__nuxt_production_2Frouter_options_default.history?.(routerBase) ?? createMemoryHistory(routerBase);
		const routes = virtual_nuxt__nuxt_production_2Frouter_options_default.routes ? ([__temp, __restore] = executeAsync(() => virtual_nuxt__nuxt_production_2Frouter_options_default.routes(virtual_nuxt__nuxt_production_2Froutes_default)), __temp = await __temp, __restore(), __temp) ?? virtual_nuxt__nuxt_production_2Froutes_default : virtual_nuxt__nuxt_production_2Froutes_default;
		let startPosition;
		const router = createRouter({
			...virtual_nuxt__nuxt_production_2Frouter_options_default,
			scrollBehavior: (to, from, savedPosition) => {
				if (from === START_LOCATION_NORMALIZED) {
					startPosition = savedPosition;
					return;
				}
				if (virtual_nuxt__nuxt_production_2Frouter_options_default.scrollBehavior) {
					router.options.scrollBehavior = virtual_nuxt__nuxt_production_2Frouter_options_default.scrollBehavior;
					if ("scrollRestoration" in (void 0).history) {
						const unsub = router.beforeEach(() => {
							unsub();
							(void 0).history.scrollRestoration = "manual";
						});
					}
					return virtual_nuxt__nuxt_production_2Frouter_options_default.scrollBehavior(to, START_LOCATION_NORMALIZED, startPosition || savedPosition);
				}
			},
			history,
			routes
		});
		nuxtApp.vueApp.use(router);
		const previousRoute = shallowRef(router.currentRoute.value);
		router.afterEach((_to, from) => {
			previousRoute.value = from;
		});
		Object.defineProperty(nuxtApp.vueApp.config.globalProperties, "previousRoute", { get: () => previousRoute.value });
		const initialURL = nuxtApp.ssrContext.url;
		const _route = shallowRef(router.currentRoute.value);
		const syncCurrentRoute = () => {
			_route.value = router.currentRoute.value;
		};
		router.afterEach((to, from) => {
			const lastTo = to.matched.at(-1)?.components?.default;
			const lastFrom = from.matched.at(-1)?.components?.default;
			if (lastTo === lastFrom) {
				if (generateRouteKey({
					route: to,
					Component: { type: lastTo }
				}) === generateRouteKey({
					route: from,
					Component: { type: lastFrom }
				})) syncCurrentRoute();
				return;
			}
			if (to.matched.length < from.matched.length && to.matched.every((m, i) => m.components?.default === from.matched[i]?.components?.default)) syncCurrentRoute();
		});
		const route = { sync: syncCurrentRoute };
		for (const key in _route.value) Object.defineProperty(route, key, {
			get: () => _route.value[key],
			enumerable: true
		});
		nuxtApp._route = shallowReactive(route);
		nuxtApp._middleware ||= {
			global: [],
			named: {}
		};
		const error = useError();
		const isServerPage = nuxtApp.ssrContext?.islandContext?.name?.startsWith("page_");
		function endNavigation(to) {
			delete nuxtApp._processingMiddleware;
			delete nuxtApp._middlewareTo;
		}
		if (!nuxtApp.ssrContext?.islandContext || isServerPage) router.afterEach(async (to, _from, failure) => {
			endNavigation();
			if (failure) await nuxtApp.callHook("page:loading:end");
			if (failure?.type === 4) return;
			if (to.redirectedFrom && to.fullPath !== initialURL) await nuxtApp.runWithContext(() => navigateTo(to.fullPath || "/"));
		});
		router.onError(async (_error, to) => {
			endNavigation();
			await nuxtApp.callHook("page:loading:end");
		});
		try {
			[__temp, __restore] = executeAsync(() => router.push(initialURL)), __temp = await __temp, __restore();
			[__temp, __restore] = executeAsync(() => router.isReady()), await __temp, __restore();
		} catch (error) {
			[__temp, __restore] = executeAsync(() => _showErrorUnlessCrawler(nuxtApp, error)), await __temp, __restore();
		}
		const resolvedInitialRoute = router.currentRoute.value;
		syncCurrentRoute();
		if (nuxtApp.ssrContext?.islandContext && !isServerPage) return { provide: { router } };
		const initialLayout = nuxtApp.payload.state._layout;
		router.beforeEach(async (to, from) => {
			return runMiddleware(to, from);
		});
		async function runMiddleware(to, from) {
			await nuxtApp.callHook("page:loading:start");
			to.meta = reactive(to.meta);
			if (nuxtApp.isHydrating && initialLayout && !isReadonly(to.meta.layout)) to.meta.layout = initialLayout;
			nuxtApp._processingMiddleware = true;
			nuxtApp._middlewareTo = to;
			if (!nuxtApp.ssrContext?.islandContext || isServerPage) {
				const middlewareEntries = /* @__PURE__ */ new Set([...globalMiddleware, ...nuxtApp._middleware.global]);
				for (const component of to.matched) {
					const componentMiddleware = component.meta.middleware;
					if (!componentMiddleware) continue;
					for (const entry of toArray$1(componentMiddleware)) middlewareEntries.add(entry);
				}
				const routeRules = getRouteRules({ path: to.path });
				if (routeRules.appMiddleware) for (const key in routeRules.appMiddleware) if (routeRules.appMiddleware[key]) middlewareEntries.add(key);
				else middlewareEntries.delete(key);
				for (const entry of middlewareEntries) {
					const middleware = typeof entry === "string" ? nuxtApp._middleware.named[entry] || await namedMiddleware[entry]?.().then((r) => r.default || r) : entry;
					if (!middleware) throw navigationDiagnostics.NUXT_E2004({
						entry: String(entry),
						validMiddleware: void 0
					});
					try {
						const run = () => nuxtApp.runWithContext(() => middleware(to, from));
						const result = await run();
						if (result === false || result instanceof Error) {
							const error = result || createError({
								status: 404,
								statusText: `Page Not Found: ${initialURL}`
							});
							await nuxtApp.runWithContext(() => showError(error));
							return false;
						}
						if (result === true) continue;
						if (result === false) return result;
						if (result) {
							if (isNuxtError(result) && result.fatal) await nuxtApp.runWithContext(() => showError(result));
							return result;
						}
					} catch (err) {
						const error = createErrorFromThrown(err);
						if (error.fatal) await nuxtApp.runWithContext(() => showError(error));
						return error;
					}
				}
			}
		}
		if (isServerPage) router.beforeResolve((to) => {
			const expected = pageIslandRoutes[nuxtApp.ssrContext.islandContext.name];
			const actual = to.matched.find((m) => (m.components?.default)?.__nuxt_island)?.components?.default;
			if (!expected || expected !== actual?.__nuxt_island) {
				nuxtApp.ssrContext["~renderResponse"] = {
					statusCode: 400,
					statusMessage: "Invalid island request path"
				};
				return false;
			}
		});
		router.afterEach((to, _from, failure) => {
			if (to.matched.length === 0 && !error.value && !isNavigationFailure(failure, NavigationFailureType.aborted | NavigationFailureType.cancelled)) return nuxtApp.runWithContext(() => showError(createError({
				status: 404,
				fatal: false,
				statusText: `Page not found: ${to.fullPath}`,
				data: { path: to.fullPath }
			})));
		});
		nuxtApp.hooks.hookOnce("app:created", async () => {
			try {
				const startupRoute = resolvedInitialRoute;
				if ("name" in startupRoute) startupRoute.name = void 0;
				await router.replace({
					...startupRoute,
					force: true
				});
				router.options.scrollBehavior = virtual_nuxt__nuxt_production_2Frouter_options_default.scrollBehavior;
			} catch (error) {
				await _showErrorUnlessCrawler(nuxtApp, error);
			}
		});
		return { provide: { router } };
	}
});
//#endregion
//#region ../../../node_modules/.pnpm/site-config-stack@4.2.3_vue@3.5.45_typescript@6.0.3_/node_modules/site-config-stack/dist/index.mjs
var SiteConfigPriority = {
	i18n: -2};
//#endregion
//#region ../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/app/plugins/0.siteConfig.js
var _0_siteConfig_default = defineNuxtPlugin({
	name: "nuxt-site-config:init",
	enforce: "pre",
	async setup(nuxtApp) {
		const stack = useRequestEvent()?.context?.siteConfig;
		const state = useState("site-config");
		nuxtApp.hooks.hook("app:rendered", () => {
			state.value = stack?.get({
				debug: useRuntimeConfig()["nuxt-site-config"].debug,
				resolveRefs: true
			});
		});
		return { provide: { nuxtSiteConfig: stack } };
	}
});
//#endregion
//#region app/plugins/00.locale-cookie.ts
/**
* @file 00.locale-cookie.ts
* @description 首次确定界面语言时只认访客的 blog-locale cookie，否则用站点默认语言，忽略浏览器语言
* @author TixXin
* @since 2026-10-19
*/
var _00_locale_cookie_default = defineNuxtPlugin({
	name: "locale-cookie",
	enforce: "pre",
	setup(nuxtApp) {
		let settled = false;
		const cookie = useCookie(LOCALE_COOKIE_KEY, { readonly: true });
		const staticSite = useRuntimeConfig().public.staticSite === true;
		nuxtApp.hook("i18n:beforeLocaleSwitch", (data) => {
			if (settled || !data.initialSetup) return;
			settled = true;
			data.newLocale = !staticSite && isSupportedLocale$1(cookie.value) ? cookie.value : nuxtApp.$i18n.defaultLocale;
		});
	}
});
//#endregion
//#region app/plugins/00.theme-preload.ts
var _00_theme_preload_default = defineNuxtPlugin({
	name: "theme-preload",
	enforce: "pre",
	async setup(nuxtApp) {
		let __temp, __restore;
		const { currentTheme } = useThemeRuntime();
		const startupError = useState("theme-startup-error", () => null);
		useState("theme-startup-content", () => null);
		nuxtApp.hook("app:beforeMount", () => void 0);
		try {
			[__temp, __restore] = executeAsync(() => preloadLayoutTheme(currentTheme.value, (done, total) => void 0)), await __temp, __restore();
			startupError.value = null;
		} catch {
			startupError.value = "layout.themeError.failed";
		}
	}
});
//#endregion
//#region ../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/plugins/revive-payload.server.js
var reducers = [
	["NuxtError", (data) => isNuxtError(data) && data.toJSON()],
	["EmptyShallowRef", (data) => isRef(data) && isShallow(data) && !data.value && (typeof data.value === "bigint" ? "0n" : JSON.stringify(data.value) || "_")],
	["EmptyRef", (data) => isRef(data) && !data.value && (typeof data.value === "bigint" ? "0n" : JSON.stringify(data.value) || "_")],
	["ShallowRef", (data) => isRef(data) && isShallow(data) && data.value],
	["ShallowReactive", (data) => isReactive(data) && isShallow(data) && toRaw(data)],
	["Ref", (data) => isRef(data) && data.value],
	["Reactive", (data) => isReactive(data) && toRaw(data)]
];
var plugin = /* @__PURE__ */ defineNuxtPlugin({
	name: "nuxt:revive-payload:server",
	setup() {
		for (const [reducer, fn] of reducers) definePayloadReducer(reducer, fn);
	}
});
//#endregion
//#region virtual:nuxt:.nuxt-production%2Fcomponents.plugin.mjs
var lazyGlobalComponents = [["Icon", defineAsyncComponent(() => Promise.resolve().then(function () { return componentsU9pr8w0_; }).then((n) => n.n).then((r) => r["default"] || r.default || r))]];
var virtual_nuxt__nuxt_production_2Fcomponents_plugin_default = defineNuxtPlugin({
	name: "nuxt:global-components",
	setup(nuxtApp) {
		for (const [name, component] of lazyGlobalComponents) {
			nuxtApp.vueApp.component(name, component);
			nuxtApp.vueApp.component("Lazy" + name, component);
		}
	}
});
//#endregion
//#region virtual:nuxt:.nuxt-production%2Fi18n-options.mjs
var localeCodes = ["zh-CN", "en"];
var localeLoaders = {
	"zh-CN": [
		{
			key: "locale_common_46json_cf78715a",
			load: () => Promise.resolve({}),
			cache: true
		},
		{
			key: "locale_layout_46json_104a5591",
			load: () => Promise.resolve({}),
			cache: true
		},
		{
			key: "locale_theme_46json_636a0c40",
			load: () => Promise.resolve({}),
			cache: true
		},
		{
			key: "locale_article_46json_7f4c96f7",
			load: () => Promise.resolve({}),
			cache: true
		},
		{
			key: "locale_flash_45moment_46json_5fd8f36a",
			load: () => Promise.resolve({}),
			cache: true
		},
		{
			key: "locale_interaction_46json_de46a1a9",
			load: () => Promise.resolve({}),
			cache: true
		},
		{
			key: "locale_misc_46json_13cd2862",
			load: () => Promise.resolve({}),
			cache: true
		},
		{
			key: "locale_admin_45content_46json_a2354099",
			load: () => Promise.resolve({}),
			cache: true
		},
		{
			key: "locale_admin_45media_46json_e830a6ce",
			load: () => Promise.resolve({}),
			cache: true
		},
		{
			key: "locale_admin_45system_46json_41c3ab6b",
			load: () => Promise.resolve({}),
			cache: true
		}
	],
	en: [
		{
			key: "locale_common_46json_63575a76",
			load: () => Promise.resolve({}),
			cache: true
		},
		{
			key: "locale_layout_46json_3aafbc8a",
			load: () => Promise.resolve({}),
			cache: true
		},
		{
			key: "locale_theme_46json_b003008f",
			load: () => Promise.resolve({}),
			cache: true
		},
		{
			key: "locale_article_46json_de1adb12",
			load: () => Promise.resolve({}),
			cache: true
		},
		{
			key: "locale_flash_45moment_46json_323787b3",
			load: () => Promise.resolve({}),
			cache: true
		},
		{
			key: "locale_interaction_46json_f6cb9b54",
			load: () => Promise.resolve({}),
			cache: true
		},
		{
			key: "locale_misc_46json_c36bcc02",
			load: () => Promise.resolve({}),
			cache: true
		},
		{
			key: "locale_admin_45content_46json_ea9b212c",
			load: () => Promise.resolve({}),
			cache: true
		},
		{
			key: "locale_admin_45media_46json_7c6667f5",
			load: () => Promise.resolve({}),
			cache: true
		},
		{
			key: "locale_admin_45system_46json_23962b2c",
			load: () => Promise.resolve({}),
			cache: true
		}
	]
};
var vueI18nConfigs = [() => import(
	'../build/i18n.config-DAJkbqYb.mjs'
	/* webpackChunkName: "config_i18n_46config_46ts_0e157793" */
)];
var normalizedLocales = [{
	code: "zh-CN",
	language: "zh-CN",
	name: "简体中文",
	domains: [],
	defaultForDomains: []
}, {
	code: "en",
	language: "en",
	name: "English",
	domains: [],
	defaultForDomains: []
}];
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/shared/messages.js
var cacheMessages = /* @__PURE__ */ new Map();
function cloneDeep(value) {
	if (value == null || typeof value !== "object") return value;
	if (Array.isArray(value)) return value.map(cloneDeep);
	const out = create(null);
	for (const key of Object.keys(value)) out[key] = cloneDeep(value[key]);
	return out;
}
var isTree = (value) => value != null && typeof value === "object" && !Array.isArray(value);
function fillMissing(over, base) {
	return isTree(over) && isTree(base) ? fillTree(over, base) : over;
}
function fillTree(over, base) {
	let out = over;
	for (const key of Object.keys(base)) {
		const has = Object.hasOwn(over, key);
		const current = over[key];
		const filled = !has ? base[key] : isTree(current) && isTree(base[key]) ? fillTree(current, base[key]) : current;
		if (has && filled === current) continue;
		if (out === over) out = assign(create(null), over);
		out[key] = filled;
	}
	return out;
}
var merger = createDefu((obj, key, value) => {
	if (key === "messages" || key === "datetimeFormats" || key === "numberFormats") {
		obj[key] ??= create(null);
		deepCopy(value, obj[key]);
		return true;
	}
});
async function loadVueI18nOptions(vueI18nConfigs) {
	const nuxtApp = useNuxtApp();
	let vueI18nOptions = { messages: create(null) };
	for (const configFile of vueI18nConfigs) {
		const resolver = await configFile().then((x) => isModule(x) ? x.default : x);
		const resolved = isFunction(resolver) ? await nuxtApp.runWithContext(() => resolver()) : resolver;
		vueI18nOptions = merger(create(null), resolved, vueI18nOptions);
	}
	vueI18nOptions.fallbackLocale ??= false;
	return vueI18nOptions;
}
var isModule = (val) => toTypeString(val) === "[object Module]";
async function getLocaleMessages(locale, loader) {
	const nuxtApp = useNuxtApp();
	try {
		const getter = await nuxtApp.runWithContext(loader.load).then((x) => isModule(x) ? x.default : x);
		return isFunction(getter) ? await nuxtApp.runWithContext(() => getter(locale)) : getter;
	} catch (e) {
		throw new Error(`Failed loading locale (${locale}): ` + e.message, { cause: e });
	}
}
async function getLocaleMessagesMergedCached(locale, loaders = []) {
	const nuxtApp = useNuxtApp();
	const messages = await Promise.all(loaders.map(async (loader) => {
		const cached = getCachedMessages(loader);
		const messages2 = cached || await nuxtApp.runWithContext(() => getLocaleMessages(locale, loader));
		if (!cached && loader.cache !== false) cacheMessages.set(loader.key, {
			ttl: Date.now() + 864e5,
			value: messages2
		});
		return messages2;
	}));
	const merged = {};
	for (const message of messages) deepCopy(message, merged);
	return merged;
}
function getCachedMessages(loader) {
	if (loader.cache === false) return;
	const cache = cacheMessages.get(loader.key);
	if (cache == null) return;
	return cache.ttl > Date.now() ? cache.value : void 0;
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/shared/delivery.js
function createPrerenderablePredicate(config) {
	return (locale) => !config.dynamic.includes(locale) && !config.undeliverable.includes(locale);
}
function createRuntimeLoaderPredicate(config) {
	return (locale) => config.undeliverable.includes(locale) || config.dynamic.includes(locale) && (config.ssg);
}
//#endregion
//#region ../../../node_modules/.pnpm/@intlify+utils@0.14.1/node_modules/@intlify/utils/dist/shared/utils.9f8159f5.mjs
function parseAcceptLanguage(value) {
	return value.split(",").map((tag) => tag.split(";")[0]).filter((tag) => !(tag === "*" || tag === ""));
}
function createPathIndexLanguageParser(index = 0) {
	return (path) => {
		const parts = (typeof path === "string" ? path : path.pathname).split("?")[0].split("/");
		if (parts[0] === "") parts.shift();
		return parts.length > index ? parts[index] || "" : "";
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/kit/routing.js
var separator = "___";
var defaultRouteNameSuffix = "___default";
function normalizeRouteName(routeName) {
	if (typeof routeName === "string") return routeName;
	if (routeName != null) return routeName.toString();
	return "";
}
function getRouteBaseName(route) {
	return normalizeRouteName(typeof route === "object" ? route?.name : route).split(separator)[0];
}
function getLocalizedRouteName(routeName, locale, isDefault) {
	return !isDefault ? routeName + separator + locale : routeName + separator + locale + defaultRouteNameSuffix;
}
var createTrailingSlashFormatter = (trailingSlash) => trailingSlash ? withTrailingSlash : withoutTrailingSlash;
function prefixable(currentLocale, defaultLocale, options) {
	return options.routing && (currentLocale !== defaultLocale || options.strategy === "prefix");
}
var pathLanguageParser = createPathIndexLanguageParser(0);
var getLocaleFromRoutePath = (path) => pathLanguageParser(path);
var getLocaleFromRouteName = (name) => name.split(separator).at(1) ?? "";
function normalizeInput(input) {
	return typeof input !== "object" ? String(input) : String(input?.name || input?.path || "");
}
function getLocaleFromRoute(route) {
	const input = normalizeInput(route);
	if (input[0] === "/") return getLocaleFromRoutePath(input);
	const fromName = getLocaleFromRouteName(input);
	if (fromName) return fromName;
	if (typeof route === "object" && route?.path) return getLocaleFromRoutePath(String(route.path));
	return "";
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/routing/utils.js
function createLocaleRouteNameGetter(hasRoute, config) {
	if (!config.routing && !config.domains) return (routeName) => normalizeRouteName(routeName);
	return (name, locale) => {
		const normalized = normalizeRouteName(name);
		const suffixed = getLocalizedRouteName(normalized, locale, true);
		return hasRoute(suffixed) ? suffixed : getLocalizedRouteName(normalized, locale, false);
	};
}
function createLocalizedRouteByPathResolver(router, config) {
	if (!config.routing) return (route) => route;
	if (config.strategy === "prefix") return (route, locale) => {
		const targetPath = "/" + locale + (route.path === "/" ? "" : route.path);
		const _route = router.options.routes.find((r) => r.path === targetPath);
		if (_route != null) return router.resolve(assign({}, route, _route, { path: targetPath }));
		return route;
	};
	return (route) => router.resolve(route);
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/shared/domain.js
var normalizeDomain = (domain = "") => domain.replace(/^https?:\/\//i, "").toLowerCase();
function isLocaleOnHost(locale, host) {
	return !!locale?.domains.some((x) => normalizeDomain(x) === host);
}
function resolveLocaleReach(locales, host, locale) {
	const target = locales.find((l) => l.code === locale);
	if (!target?.domains.length || isLocaleOnHost(target, host)) return "here";
	return locales.some((l) => isLocaleOnHost(l, host)) ? "other-domain" : "off-host";
}
function isLocaleServedOnHost(locales, host, locale) {
	return resolveLocaleReach(locales, host, locale) !== "other-domain";
}
var canonicalDomain = (target) => target?.defaultForDomains[0] || target?.domain || target?.domains[0];
function relocateHostForLocale(host, locale, locales) {
	if (isLocaleServedOnHost(locales, host, locale)) return;
	return canonicalDomain(locales.find((l) => l.code === locale));
}
function matchDomainLocale(locales, host, pathLocale) {
	const matches = locales.filter((locale) => isLocaleOnHost(locale, host));
	return (matches.find((l) => l.code === pathLocale) || matches.find((l) => l.defaultForDomains.some((domain) => normalizeDomain(domain) === host)) || matches[0])?.code;
}
function cookieSpansDomains(locales, cookieDomain) {
	const scope = cookieDomain.replace(/^\./, "").replace(/:\d+$/, "").toLowerCase();
	return locales.every((l) => l.domains.concat(l.domain || []).every((domain) => {
		const host = normalizeDomain(domain).replace(/:\d+$/, "");
		return host === scope || host.endsWith("." + scope);
	}));
}
var withProtocol = (domain, url) => hasProtocol(domain, { strict: true }) ? domain : url.protocol + "//" + domain;
function domainFromLocale(domainLocales, url, locale, locales = normalizedLocales) {
	const lang = locales.find((x) => x.code === locale);
	const domain = domainLocales?.[locale]?.domain || lang?.domain || lang?.domains.find((v) => normalizeDomain(v) === url.host) || relocateHostForLocale(url.host, locale, locales);
	if (!domain) return;
	return withProtocol(domain, url);
}
function withRuntimeDomain(locale, domainLocales) {
	if (typeof locale === "string") return locale;
	const properties = locale;
	const domain = domainLocales[properties.code]?.domain;
	if (!domain || domain === properties.domain) return locale;
	return {
		...properties,
		domain,
		domains: [domain],
		defaultForDomains: properties.defaultForDomains.length ? [domain] : []
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/shared/locales.js
function getDefaultLocaleForDomain(host, locales = normalizedLocales) {
	return locales.find((l) => l.defaultForDomains.some((domain) => normalizeDomain(domain) === host))?.code;
}
function resolveDefaultLocale$1(host, defaultLocale, locales = normalizedLocales) {
	const resolved = getDefaultLocaleForDomain(host, locales) || defaultLocale;
	if (resolved) return resolved;
	return (locales.some((l) => l.domains.length) ? locales[0]?.code : "") || "";
}
var isSupportedLocale = (locale) => localeCodes.includes(locale || "");
var resolveSupportedLocale = (locale) => isSupportedLocale(locale) ? locale : void 0;
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/routing/context.js
var isRouteLocationPathRaw = (val) => !!val.path && !val.name;
function createRoutingContext(options) {
	const { router, defaultLocale, strictSeo, compactRoutes } = options;
	const config = {
		strategy: options.strategy,
		routing: options.routing,
		domains: options.domains
	};
	const formatTrailingSlash = createTrailingSlashFormatter(options.trailingSlash);
	const getLocalizedRouteName = createLocaleRouteNameGetter((name) => router.hasRoute(name), config);
	function resolveLocalizedRouteByName(route, locale) {
		route.name = getRouteBaseName(route.name || router.currentRoute.value);
		const localizedName = getLocalizedRouteName(route.name, locale);
		if (router.hasRoute(localizedName)) {
			route.name = localizedName;
			if (compactRoutes && route.params) delete route.params.locale;
		} else if (compactRoutes && isSupportedLocale(locale) && getCompactRouteNames().has(route.name)) {
			route.params = {
				...route.params || {},
				locale
			};
			return route;
		}
		route.name = localizedName;
		return route;
	}
	const routeByPathResolver = createLocalizedRouteByPathResolver(router, config);
	let compactRouteRecords;
	function getCompactRouteNames() {
		if (compactRouteRecords) return compactRouteRecords;
		compactRouteRecords = /* @__PURE__ */ new Set();
		if (compactRoutes) {
			for (const r of router.getRoutes()) if (r.name != null && /^\/:locale\(/.test(r.path)) compactRouteRecords.add(String(r.name));
		}
		return compactRouteRecords;
	}
	function resolveLocalizedRouteByPath(input, locale) {
		const route = routeByPathResolver(input, locale);
		const baseName = getRouteBaseName(route);
		if (baseName) {
			const localizedName = getLocalizedRouteName(baseName, locale);
			if (router.hasRoute(localizedName)) {
				route.name = localizedName;
				const named = route;
				if (compactRoutes && named.params) delete named.params.locale;
				return route;
			}
			if (compactRoutes && getCompactRouteNames().has(baseName)) {
				const compacted = route;
				compacted.name = baseName;
				compacted.params = {
					...compacted.params || {},
					locale
				};
				return compacted;
			}
			route.name = localizedName;
			return route;
		}
		if (prefixable(locale, defaultLocale, config)) route.path = "/" + locale + route.path;
		route.path = formatTrailingSlash(route.path, true);
		return route;
	}
	const getRouteLocalizedParams = () => router.currentRoute.value.meta["nuxtI18nInternal"] ?? {};
	const missesLocalizedParams = (locale, params = getRouteLocalizedParams()) => strictSeo && !!locale && Object.keys(params).length > 0 && !params[locale];
	const stripsDefaultPrefix = config.strategy === "prefix_except_default" || config.strategy === "prefix_and_default";
	const unprefixesLocale = (domain, locale, locales) => !!domain && resolveDefaultLocale$1(normalizeDomain(domain), options.configuredDefaultLocale, locales) === locale;
	const toDomainUrl = (getBase) => (path, locale, target, locales) => {
		const base = getBase(locale);
		if (!base) return path;
		if (stripsDefaultPrefix && unprefixesLocale(canonicalDomain(target), locale, locales) && getLocaleFromRoutePath(path) === locale) path = path.slice(locale.length + 1) || "/";
		return joinURL(base, path);
	};
	const toServingUrl = toDomainUrl(options.getBaseUrl);
	const toCanonicalUrl = toDomainUrl(options.getCanonicalBaseUrl);
	return {
		router,
		getLocale: options.getLocale,
		getLocales: options.getLocales,
		getBaseUrl: options.getBaseUrl,
		getRouteBaseName,
		getRouteLocalizedParams,
		getLocalizedDynamicParams: (locale) => {
			const payload = options.getLocalePathPayload?.();
			if (payload) return payload[locale] || {};
			return getRouteLocalizedParams()?.[locale];
		},
		afterSwitchLocalePath: (path, locale) => {
			if (missesLocalizedParams(locale)) return "";
			if (!config.domains) return path;
			const host = options.getHost() ?? "";
			const locales = options.getLocales();
			const target = locales.find((l) => l.code === locale);
			if (isLocaleOnHost(target, host)) return path;
			if (!path) return path;
			return toServingUrl(path, locale, target, locales);
		},
		getAlternatePath: (path, locale) => {
			if (locale !== options.getLocale() && missesLocalizedParams(locale)) return "";
			if (!config.domains || !path) return path;
			const locales = options.getLocales();
			return toCanonicalUrl(path, locale, locales.find((l) => l.code === locale), locales);
		},
		resolveLocalizedRouteObject: (route, locale) => {
			return isRouteLocationPathRaw(route) ? resolveLocalizedRouteByPath(route, locale) : resolveLocalizedRouteByName(route, locale);
		}
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/composable-context.js
function useComposableContext(nuxtApp) {
	const context = nuxtApp?._nuxtI18n?.composableCtx;
	if (!context) throw new Error("i18n context is not initialized. Ensure the i18n plugin is installed and the composable is used within a Vue component or setup function.");
	return context;
}
function createComposableContext(ctx, nuxtApp = useNuxtApp()) {
	const localePathPayload = getLocalePathPayload(nuxtApp);
	return {
		...createRoutingContext({
			router: useRouter(),
			defaultLocale: ctx.getDefaultLocale(),
			configuredDefaultLocale: ctx.config.defaultLocale || "",
			getLocale: ctx.getLocale,
			getLocales: ctx.getLocales,
			getBaseUrl: ctx.getBaseUrl,
			getCanonicalBaseUrl: ctx.getCanonicalBaseUrl,
			getHost: () => useRequestURL({ xForwardedHost: true }).host,
			getLocalePathPayload: () => false,
			strategy: "no_prefix",
			routing: false,
			domains: false,
			trailingSlash: false,
			strictSeo: false,
			compactRoutes: false
		}),
		strictSeo: false,
		_head: void 0,
		get head() {
			this._head ??= useHead({});
			return this._head;
		},
		metaState: {
			htmlAttrs: {},
			meta: [],
			link: []
		},
		seoSettings: {
			dir: false,
			lang: false,
			seo: typeof ctx.config.experimental.strictSeo === "object" && ctx.config.experimental.strictSeo || false
		},
		localePathPayload,
		routingOptions: {
			defaultLocale: ctx.config.defaultLocale || "",
			domains: false,
			strictCanonicals: ctx.config.experimental.alternateLinkCanonicalQueries ?? true,
			hreflangLinks: false
		}
	};
}
function getLocalePathPayload(nuxtApp = useNuxtApp()) {
	return JSON.parse("{}");
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/compatibility.js
function getI18nTarget(i18n) {
	return i18n != null && "global" in i18n && "mode" in i18n ? i18n.global : i18n;
}
function getComposer(i18n) {
	const target = getI18nTarget(i18n);
	return "__composer" in target ? target.__composer : target;
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/shared/utils.js
function useRuntimeI18n(nuxtApp, event) {
	if (!nuxtApp) return useRuntimeConfig().public.i18n;
	return nuxtApp.$config.public.i18n;
}
function useI18nDetection(nuxtApp) {
	const detectBrowserLanguage = useRuntimeI18n(nuxtApp).detectBrowserLanguage;
	const detect = detectBrowserLanguage || {};
	return {
		...detect,
		enabled: !!detectBrowserLanguage,
		cookieKey: detect.cookieKey || "i18n_redirected"
	};
}
function resolveRootRedirect(config) {
	if (!config) return;
	return {
		path: "/" + (isString(config) ? config : config.path).replace(/^\//, ""),
		code: !isString(config) && config.statusCode || 302
	};
}
var HTML_ESCAPES = {
	"&": "&amp;",
	"\"": "&quot;",
	"'": "&#39;",
	"<": "&lt;",
	">": "&gt;"
};
function escapeHtmlAttr(value) {
	return value.replace(/["'&<>]/g, (c) => HTML_ESCAPES[c]);
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/context.js
var useLocaleConfigs = () => useState("i18n:cached-locale-configs", () => void 0);
var useResolvedLocale = () => useState("i18n:resolved-locale", () => "");
function withConfiguredProtocol(url, baseUrl) {
	const protocol = !isFunction(baseUrl) && parseURL(baseUrl).protocol;
	return protocol ? {
		host: url.host,
		protocol
	} : url;
}
function createBaseUrlGetter(opts) {
	const { baseUrl, appBase, getDomainFromLocale } = opts;
	const base = isFunction(baseUrl) ? baseUrl : () => baseUrl || "";
	return (locale) => joinURL(locale && getDomainFromLocale(locale) || base(), appBase);
}
function useI18nCookie({ cookieCrossOrigin, cookieDomain, cookieSecure, cookieKey }) {
	const date = /* @__PURE__ */ new Date();
	return useCookie(cookieKey || "i18n_redirected", {
		path: "/",
		readonly: false,
		expires: new Date(date.setDate(date.getDate() + 365)),
		sameSite: cookieCrossOrigin ? "none" : "lax",
		domain: cookieDomain || void 0,
		secure: cookieCrossOrigin || cookieSecure
	});
}
var isPrerenderable = createPrerenderablePredicate({
	dynamic: [],
	undeliverable: []
});
function createMessageInstaller(i18n) {
	const byRef = /* @__PURE__ */ new Map();
	const merge = i18n.mergeLocaleMessage.bind(i18n);
	const set = i18n.setLocaleMessage.bind(i18n);
	i18n.mergeLocaleMessage = ((locale, message) => {
		if (byRef.delete(locale)) set(locale, cloneDeep(i18n.getLocaleMessage(locale)));
		merge(locale, message);
	});
	i18n.setLocaleMessage = ((locale, message) => {
		byRef.delete(locale);
		set(locale, message);
	});
	return (locale, message) => {
		if (byRef.get(locale) === message) return;
		if (byRef.has(locale)) {
			i18n.mergeLocaleMessage(locale, message);
			return;
		}
		set(locale, fillMissing(message, i18n.getLocaleMessage(locale)));
		byRef.set(locale, message);
	};
}
function createNuxtI18nContext(nuxt, vueI18n, defaultLocale, flatJson = false) {
	const i18n = getI18nTarget(vueI18n);
	const installMessages = createMessageInstaller(getComposer(vueI18n));
	const runtimeI18n = useRuntimeI18n(nuxt);
	const detectConfig = useI18nDetection(nuxt);
	const serverLocaleConfigs = useLocaleConfigs();
	const localeCookie = useI18nCookie(detectConfig);
	const loadMap = /* @__PURE__ */ new Set();
	const getLocaleConfig = (locale) => serverLocaleConfigs.value[locale];
	let url;
	const requestUrl = () => url ??= withConfiguredProtocol(useRequestURL({ xForwardedHost: true }), runtimeI18n.baseUrl);
	const getDomainFromLocale = (locale) => domainFromLocale(runtimeI18n.domainLocales, requestUrl(), locale);
	const getBaseUrl = createBaseUrlGetter({
		baseUrl: isFunction(runtimeI18n.baseUrl) ? () => runtimeI18n.baseUrl(nuxt) : runtimeI18n.baseUrl,
		appBase: nuxt.$config.app.baseURL,
		getDomainFromLocale
	});
	const getCanonicalBaseUrl = getBaseUrl;
	const resolvedLocale = useResolvedLocale();
	const buildUsesRuntimeLoaders = createRuntimeLoaderPredicate({
		ssg: false,
		dynamic: [],
		undeliverable: []
	});
	const cdnPrefix = (locale) => "";
	const loadMessagesFromLoaders = async (locale) => {
		if (locale in localeLoaders === false) return;
		const loaded = await nuxt.runWithContext(() => getLocaleMessagesMergedCached(locale, localeLoaders[locale]));
		const msg = flatJson ? cloneDeep(loaded) : loaded;
		i18n.mergeLocaleMessage(locale, msg);
	};
	const loadMessagesFromServer = async (locale) => {
		if (locale in localeLoaders === false) return;
		const deliverable = (messages2) => Object.keys(messages2).filter((k) => !ctx.usesRuntimeLoaders(k));
		const serverCtx = nuxt.ssrContext?.event?.context?.nuxtI18n;
		if (serverCtx?.loadMessages && installMessages) {
			const messages2 = await serverCtx.loadMessages(locale);
			for (const k of deliverable(messages2)) installMessages(k, messages2[k]);
			return;
		}
		const headers = getLocaleConfig(locale)?.cacheable ? {} : { "Cache-Control": "no-cache" };
		const url2 = joinURL(cdnPrefix(), "/_i18n", {
			"zh-CN": "e5687b1a",
			"en": "e5687b1a"
		}[locale], locale, "messages.json");
		const messages = await $fetch(url2, { headers });
		for (const k of deliverable(messages)) i18n.mergeLocaleMessage(k, messages[k]);
	};
	const ctx = {
		vueI18n,
		initial: true,
		preloaded: false,
		config: runtimeI18n,
		rootRedirect: resolveRootRedirect(runtimeI18n.rootRedirect),
		redirectStatusCode: runtimeI18n.redirectStatusCode ?? 302,
		usesRuntimeLoaders: (locale) => buildUsesRuntimeLoaders(locale),
		getDefaultLocale: () => defaultLocale,
		getLocale: () => unref(i18n.locale),
		setLocale: async (locale) => {
			const oldLocale = ctx.getLocale();
			if (locale === oldLocale || !isSupportedLocale(locale)) return;
			if (isRef(i18n.locale)) i18n.locale.value = locale;
			else i18n.locale = locale;
			await nuxt.callHook("i18n:localeSwitched", {
				newLocale: locale,
				oldLocale
			});
			resolvedLocale.value = locale;
		},
		setLocaleSuspend: async (locale) => {
			if (!isSupportedLocale(locale)) return;
			ctx.vueI18n.__pendingLocale = locale;
			ctx.vueI18n.__pendingLocalePromise = new Promise((resolve) => {
				ctx.vueI18n.__resolvePendingLocalePromise = async () => {
					ctx.setCookieLocale(locale);
					await ctx.setLocale(locale);
					ctx.vueI18n.__pendingLocale = void 0;
					resolve();
				};
			});
			await ctx.vueI18n.__resolvePendingLocalePromise?.();
		},
		getLocales: () => unref(i18n.locales).map((x) => isString(x) ? {
			code: x,
			domains: [],
			defaultForDomains: []
		} : x),
		setCookieLocale: (locale) => {
			if (detectConfig.useCookie && isSupportedLocale(locale)) localeCookie.value = locale;
		},
		getBaseUrl,
		getCanonicalBaseUrl,
		loadMessages: async (locale) => {
			if (nuxt.isHydrating && loadMap.has(locale)) return;
			try {
				const fallbacks = getLocaleConfig(locale)?.fallbacks ?? [];
				const chain = fallbacks.includes(locale) ? fallbacks : [...fallbacks, locale];
				if (!chain.some((x) => ctx.usesRuntimeLoaders(x))) return await loadMessagesFromServer(locale);
				for (const k of chain) try {
					await (ctx.usesRuntimeLoaders(k) ? loadMessagesFromLoaders(k) : loadMessagesFromServer(k));
				} catch (e) {
					console.warn(`Failed to load messages for locale "${k}"`, e);
				}
			} catch (e) {
				console.warn(`Failed to load messages for locale "${locale}"`, e);
			} finally {
				loadMap.add(locale);
			}
		},
		composableCtx: void 0
	};
	ctx.composableCtx = createComposableContext(ctx, nuxt);
	return ctx;
}
function useNuxtI18nContext(nuxt) {
	if (nuxt._nuxtI18n == null) throw new Error("Nuxt I18n context has not been set up yet.");
	return nuxt._nuxtI18n;
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/routing/routing.js
function localePath(ctx, route, locale = ctx.getLocale()) {
	if (isString(route) && hasProtocol(route, { acceptRelative: true })) return route;
	try {
		return resolveRoute(ctx, route, locale).fullPath;
	} catch {
		return "";
	}
}
function localeRoute(ctx, route, locale = ctx.getLocale()) {
	try {
		return resolveRoute(ctx, route, locale);
	} catch {
		return;
	}
}
function normalizeRawLocation(route) {
	if (!isString(route)) return assign({}, route);
	if (route[0] === "/") {
		const { pathname: path, search, hash } = parsePath(route);
		return {
			path,
			query: parseQuery(search),
			hash
		};
	}
	return { name: route };
}
function resolveRoute(ctx, route, locale) {
	const normalized = normalizeRawLocation(route);
	const localized = ctx.resolveLocalizedRouteObject(normalized, locale);
	if (localized.name) localized.path = void 0;
	const resolved = ctx.router.resolve(localized);
	if (resolved.name) return resolved;
	return ctx.router.resolve(route);
}
function switchLocalePath(ctx, locale, route = ctx.router.currentRoute.value) {
	const name = ctx.getRouteBaseName(route);
	if (!name) return "";
	const path = localePath(ctx, {
		name,
		params: assign({}, route.params, ctx.getLocalizedDynamicParams(locale)),
		fullPath: route.fullPath,
		query: route.query,
		hash: route.hash,
		meta: route.meta
	}, locale);
	return ctx.afterSwitchLocalePath(path, locale);
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/kit/browser.js
function matchBrowserLocale(locales, browserLocales) {
	const matchedLocales = [];
	for (const [index, browserCode] of browserLocales.entries()) {
		const matchedLocale = locales.find((l) => l.language?.toLowerCase() === browserCode.toLowerCase());
		if (matchedLocale) {
			matchedLocales.push({
				code: matchedLocale.code,
				score: 1 - index / browserLocales.length
			});
			break;
		}
	}
	for (const [index, browserCode] of browserLocales.entries()) {
		const languageCode = browserCode.split("-")[0].toLowerCase();
		const matchedLocale = locales.find((l) => l.language?.split("-")[0].toLowerCase() === languageCode);
		if (matchedLocale) {
			matchedLocales.push({
				code: matchedLocale.code,
				score: .999 - index / browserLocales.length
			});
			break;
		}
	}
	return matchedLocales;
}
function compareBrowserLocale(a, b) {
	if (a.score === b.score) return b.code.length - a.code.length;
	return b.score - a.score;
}
function findBrowserLocale(locales, browserLocales) {
	return matchBrowserLocale(locales.map((l) => ({
		code: l.code,
		language: l.language || l.code
	})), browserLocales).sort(compareBrowserLocale).at(0)?.code ?? "";
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/shared/detection.js
var getCookieLocale = (event, cookieName) => getCookie(event, cookieName) || void 0;
var getRouteLocale = (event, route) => getLocaleFromRoute(route);
var getHeaderLocale = (event) => findBrowserLocale(normalizedLocales, parseAcceptLanguage(getRequestHeader(event, "accept-language") || ""));
var getRequestHost = (event) => getRequestURL(event, { xForwardedHost: true }).host;
var getRefererHost = (event) => {
	const referer = getRequestHeader(event, "referer");
	try {
		return referer && new URL(referer).host || void 0;
	} catch {
		return;
	}
};
var getDomainLocales = (domainLocales) => normalizedLocales.map((l) => withRuntimeDomain(l, domainLocales));
var useDetectors = (event, config, nuxtApp) => {
	if (!event) throw new Error("H3Event is required for server-side locale detection");
	const runtimeI18n = useRuntimeI18n(nuxtApp);
	let host;
	let locales;
	const getHost = () => host ??= getRequestHost(event);
	const getLocales = () => locales ??= getDomainLocales(runtimeI18n.domainLocales);
	return {
		cookie: () => getCookieLocale(event, config.cookieKey),
		header: () => getHeaderLocale(event),
		navigator: () => void 0,
		host: (path) => matchDomainLocale(getLocales(), getHost(), getLocaleFromRoutePath(path)),
		route: (path) => getRouteLocale(event, path),
		/** Passes the locale through when the current host serves it, `undefined` otherwise */
		onHost: (locale) => !locale || isLocaleServedOnHost(getLocales(), getHost(), locale) ? locale : void 0,
		/** Whether the visitor arrived from one of the configured domains */
		fromOwnDomain: () => {
			const referer = getRefererHost(event);
			return !!referer && getLocales().some((l) => isLocaleOnHost(l, referer));
		},
		/** Whether a cookie scoped to the configured `cookieDomain` is readable on every domain */
		cookieSpans: () => !!config.cookieDomain && cookieSpansDomains(getLocales(), config.cookieDomain)
	};
};
function createLocaleDetector(config) {
	const { detection} = config;
	const isSupported = config.isSupportedLocale ?? isSupportedLocale;
	function skipDetect(path, pathLocale) {
		return false;
	}
	return function detectLocale(detectors, route, initial) {
		const path = isString(route) ? parsePath(route).pathname : route.path;
		const pass = (locale) => locale;
		const onHost = pass;
		function* detect() {
			const detecting = initial && detection.enabled && !skipDetect(path, detectors.route(path));
			if (detecting) {
				const cookie = onHost;
				const browser = onHost;
				yield cookie(detectors.cookie());
				yield browser(detectors.header());
				yield browser(detectors.navigator());
			}
			if (detecting) yield onHost(detection.fallbackLocale);
		}
		for (const detected of detect()) if (detected && isSupported(detected)) return detected;
		return "";
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/utils.js
async function loadAndSetLocale(nuxtApp, locale) {
	const ctx = useNuxtI18nContext(nuxtApp);
	const oldLocale = ctx.getLocale();
	if (locale === oldLocale && !ctx.initial && (!ctx.vueI18n.__pendingLocale || ctx.vueI18n.__pendingLocale === locale)) return locale;
	const data = {
		oldLocale,
		newLocale: locale,
		initialSetup: ctx.initial,
		context: nuxtApp
	};
	let override = await nuxtApp.callHook("i18n:beforeLocaleSwitch", data);
	override ??= data.newLocale;
	if (isSupportedLocale(override)) locale = override;
	await ctx.loadMessages(locale);
	await ctx.setLocaleSuspend(locale);
	return locale;
}
function detectLocale(nuxtApp, route) {
	const detectConfig = useI18nDetection(nuxtApp);
	const detectors = useDetectors(useRequestEvent(nuxtApp), detectConfig, nuxtApp);
	const ctx = useNuxtI18nContext(nuxtApp);
	return createLocaleDetector({
		detection: detectConfig})(detectors, route, ctx.initial) || ctx.getLocale() || ctx.getDefaultLocale() || "";
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/plugins/route-locale-detect.js
var route_locale_detect_default = defineNuxtPlugin({
	name: "i18n:plugin:route-locale-detect",
	dependsOn: ["i18n:plugin"],
	async setup(_nuxt) {
		let __temp, __restore;
		const nuxt = useNuxtApp(_nuxt._id);
		const ctx = useNuxtI18nContext(nuxt);
		const resolvedLocale = useResolvedLocale();
		[__temp, __restore] = executeAsync(() => nuxt.runWithContext(() => loadAndSetLocale(nuxt, ctx.initial && resolvedLocale.value || detectLocale(nuxt, nuxt.$router.currentRoute.value)))), await __temp, __restore();
	}
});
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/routing/i18n.js
function extendI18n(i18n, { extendComposer, extendComposerInstance }) {
	const scope = effectScope();
	const installI18n = i18n.install.bind(i18n);
	i18n.install = (app, ...options) => {
		const pluginOptions = assign({}, options[0]);
		pluginOptions.__composerExtend = (c) => {
			extendComposerInstance(c, getComposer(i18n));
			return () => {};
		};
		if (i18n.mode === "legacy") pluginOptions.__vueI18nExtend = (vueI18n) => {
			extendComposerInstance(vueI18n, getComposer(vueI18n));
			return () => {};
		};
		Reflect.apply(installI18n, i18n, [app, pluginOptions]);
		const globalComposer = getComposer(i18n);
		scope.run(() => {
			extendComposer(globalComposer);
			if (i18n.mode === "legacy" && "__composer" in i18n.global) extendComposerInstance(i18n.global, getComposer(i18n.global));
		});
		if (i18n.mode === "composition" && app.config.globalProperties.$i18n != null) extendComposerInstance(app.config.globalProperties.$i18n, globalComposer);
		if (app.unmount) {
			const unmountApp = app.unmount.bind(app);
			app.unmount = () => {
				scope.stop();
				unmountApp();
			};
		}
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/kit/head.js
function localeHead$1(options, currentLanguage = options.getCurrentLanguage(), currentDirection = options.getCurrentDirection()) {
	const metaObject = {
		htmlAttrs: {},
		link: [],
		meta: []
	};
	if (options.dir) metaObject.htmlAttrs.dir = currentDirection;
	if (options.lang && currentLanguage) metaObject.htmlAttrs.lang = currentLanguage;
	if (options.seo) {
		const routeWithoutQuery = options.strictCanonicals ? options.getRouteWithoutQuery() : void 0;
		const alternateLinks = getHreflangLinks(options, routeWithoutQuery);
		const canonical = getCanonicalUrl(options, routeWithoutQuery);
		metaObject.link = metaObject.link.concat(alternateLinks, getCanonicalLink(options, canonical));
		metaObject.meta = metaObject.meta.concat(getOgUrl(options, canonical), getCurrentOgLocale(options), getAlternateOgLocales(options, getAlternateOgLanguages(options, alternateLinks)));
	}
	return metaObject;
}
function createLocaleMap(locales) {
	const localeMap = /* @__PURE__ */ new Map();
	for (const locale of locales) {
		if (!locale.language) {
			console.warn("Locale `language` ISO code is required to generate alternate link");
			continue;
		}
		const [language, region] = locale.language.split("-");
		if (language && region && (locale.isCatchallLocale || !localeMap.has(language))) localeMap.set(language, locale);
		localeMap.set(locale.language, locale);
	}
	return localeMap;
}
function getHreflangLinks(options, routeWithoutQuery = options.strictCanonicals ? options.getRouteWithoutQuery() : void 0) {
	if (!options.hreflangLinks) return [];
	const links = [];
	const localeMap = createLocaleMap(options.locales);
	const hrefs = /* @__PURE__ */ new Map();
	for (const [language, locale] of localeMap.entries()) {
		const href = hrefs.get(locale.code) ?? resolveAlternateHref(locale.code, options, routeWithoutQuery);
		if (!href) continue;
		hrefs.set(locale.code, href);
		const link = options.strictSeo ? {
			rel: "alternate",
			href,
			hreflang: language
		} : {
			[options.key]: `i18n-alt-${language}`,
			rel: "alternate",
			href,
			hreflang: language
		};
		links.push(link);
		if (options.defaultLocale && options.defaultLocale === locale.code && links[0].hreflang !== "x-default") links.unshift(options.strictSeo ? {
			rel: "alternate",
			href,
			hreflang: "x-default"
		} : {
			[options.key]: "i18n-xd",
			rel: "alternate",
			href,
			hreflang: "x-default"
		});
	}
	return links;
}
function resolveAlternateHref(locale, options, routeWithoutQuery = options.strictCanonicals ? options.getRouteWithoutQuery() : void 0) {
	const localePath = options.getLocalizedRoute(locale, routeWithoutQuery);
	if (!localePath) return;
	return withQuery(withBase(localePath, options.baseUrl), options.strictCanonicals ? getCanonicalQueryParams(options) : {});
}
function getCanonicalUrl(options, routeWithoutQuery = options.strictCanonicals ? options.getRouteWithoutQuery() : void 0) {
	const localePath = options.getLocalizedRoute(options.currentLocale, routeWithoutQuery);
	if (!localePath) return "";
	return withQuery(withBase(localePath, options.baseUrl), getCanonicalQueryParams(options));
}
function getCanonicalLink(options, href = getCanonicalUrl(options)) {
	if (!href) return [];
	return [options.strictSeo ? {
		rel: "canonical",
		href
	} : {
		[options.key]: "i18n-can",
		rel: "canonical",
		href
	}];
}
function getCanonicalQueryParams(options, route = options.getCurrentRoute()) {
	if (!options.canonicalQueries.length) return {};
	const currentRouteQuery = options.getLocaleRoute(Object.assign({}, route, {
		path: void 0,
		name: options.getRouteBaseName(route)
	}))?.query ?? {};
	const params = {};
	for (const param of options.canonicalQueries.filter((x) => x in currentRouteQuery)) {
		params[param] ??= [];
		for (const val of toArray(currentRouteQuery[param])) params[param].push(val || "");
	}
	return params;
}
function getOgUrl(options, href = getCanonicalUrl(options)) {
	if (!href) return [];
	return [options.strictSeo ? {
		property: "og:url",
		content: href
	} : {
		[options.key]: "i18n-og-url",
		property: "og:url",
		content: href
	}];
}
function getCurrentOgLocale(options, currentLanguage = options.getCurrentLanguage()) {
	if (!currentLanguage) return [];
	return [options.strictSeo ? {
		property: "og:locale",
		content: formatOgLanguage(currentLanguage)
	} : {
		[options.key]: "i18n-og",
		property: "og:locale",
		content: formatOgLanguage(currentLanguage)
	}];
}
function getAlternateOgLanguages(options, alternateLinks) {
	const languages = options.locales.map((x) => x.language || x.code);
	if (!options.strictSeo) return languages;
	const available = new Set(alternateLinks.map((x) => x.hreflang));
	return languages.filter((x) => available.has(x));
}
function getAlternateOgLocales(options, languages, currentLanguage = options.getCurrentLanguage()) {
	return languages.filter((locale) => locale && locale !== currentLanguage).map((locale) => options.strictSeo ? {
		property: "og:locale:alternate",
		content: formatOgLanguage(locale)
	} : {
		[options.key]: `i18n-og-alt-${locale}`,
		property: "og:locale:alternate",
		content: formatOgLanguage(locale)
	});
}
function formatOgLanguage(val = "") {
	return val.replace(/-/g, "_");
}
function toArray(value) {
	return Array.isArray(value) ? value : [value];
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/routing/head.js
function createHeadContext(ctx, config, locale = ctx.getLocale(), locales = ctx.getLocales(), baseUrl = ctx.routingOptions.domains ? ctx.getBaseUrl(locale) : ctx.getBaseUrl()) {
	const currentLocale = locales.find((l) => l.code === locale) || { };
	const canonicalQueries = [...new Set(typeof config.seo === "object" && config.seo?.canonicalQueries || [])];
	const alternateCtx = {
		...ctx,
		afterSwitchLocalePath: ctx.getAlternatePath
	};
	if (!baseUrl && !ctx.routingOptions.domains) {
		if (ctx.strictSeo) throw new Error("I18n `baseUrl` is required to generate valid SEO tag links.");
		console.warn("I18n `baseUrl` is required to generate valid SEO tag links.");
	}
	return {
		...config,
		key: ctx.strictSeo ? "key" : "id",
		strictSeo: ctx.strictSeo,
		locales,
		currentLocale: locale,
		baseUrl,
		canonicalQueries,
		hreflangLinks: ctx.routingOptions.hreflangLinks,
		defaultLocale: ctx.routingOptions.defaultLocale,
		strictCanonicals: ctx.strictSeo || ctx.routingOptions.strictCanonicals,
		getRouteBaseName: ctx.getRouteBaseName,
		getCurrentRoute: () => ctx.router.currentRoute.value,
		getCurrentLanguage: () => currentLocale.language,
		getCurrentDirection: () => currentLocale.dir || "ltr",
		getLocaleRoute: (route) => localeRoute(ctx, route),
		getLocalizedRoute: (locale2, route) => switchLocalePath(alternateCtx, locale2, route),
		getRouteWithoutQuery: () => {
			try {
				return assign({}, ctx.router.resolve({ query: {} }), { meta: ctx.router.currentRoute.value.meta });
			} catch {
				return;
			}
		}
	};
}
function localeHead(ctx, { dir = true, lang = true, seo = true }) {
	return localeHead$1(createHeadContext(ctx, {
		dir,
		lang,
		seo
	}));
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/composables/index.js
function useRouteBaseName(nuxtApp = useNuxtApp()) {
	const common = useComposableContext(nuxtApp);
	return (route) => {
		if (route == null) return;
		return common.getRouteBaseName(route) || void 0;
	};
}
function useLocalePath(nuxtApp = useNuxtApp()) {
	const common = useComposableContext(nuxtApp);
	return (route, locale) => localePath(common, route, locale);
}
function useLocaleRoute(nuxtApp = useNuxtApp()) {
	const common = useComposableContext(nuxtApp);
	return (route, locale) => localeRoute(common, route, locale);
}
function useSwitchLocalePath(nuxtApp = useNuxtApp()) {
	const common = useComposableContext(nuxtApp);
	return (locale) => switchLocalePath(common, locale);
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/shared/vue-i18n.js
var setupVueI18nOptions = async (defaultLocale) => {
	const options = await loadVueI18nOptions(vueI18nConfigs);
	options.locale = defaultLocale || options.locale || "en-US";
	options.defaultLocale = defaultLocale;
	options.fallbackLocale ??= false;
	options.messages ??= {};
	for (const locale of localeCodes) options.messages[locale] ??= {};
	return options;
};
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/plugins/i18n.js
var i18n_default$1 = defineNuxtPlugin({
	name: "i18n:plugin",
	parallel: false,
	async setup(_nuxt) {
		let __temp, __restore;
		Object.defineProperty(_nuxt.versions, "nuxtI18n", { get: () => "10.6.0" });
		const nuxt = useNuxtApp(_nuxt._id);
		const runtimeI18n = useRuntimeI18n(nuxt);
		const preloadedOptions = nuxt.ssrContext?.event?.context?.nuxtI18n?.vueI18nOptions;
		const _defaultLocale = resolveDefaultLocale$1(useRequestURL({ xForwardedHost: true }).host, runtimeI18n.defaultLocale);
		const optionsI18n = preloadedOptions || ([__temp, __restore] = executeAsync(() => setupVueI18nOptions(_defaultLocale)), __temp = await __temp, __restore(), __temp);
		const localeConfigs = useLocaleConfigs();
		localeConfigs.value = useRequestEvent().context.nuxtI18n?.localeConfigs || {};
		prerenderRoutes(localeCodes.filter(isPrerenderable).map((locale) => `/_i18n/${{
			"zh-CN": "e5687b1a",
			"en": "e5687b1a"
		}[locale]}/${locale}/messages.json`));
		const i18n = createI18n(optionsI18n);
		const detectors = useDetectors(useRequestEvent(nuxt), useI18nDetection(nuxt), nuxt);
		const ctx = createNuxtI18nContext(nuxt, i18n, optionsI18n.defaultLocale, !!optionsI18n.flatJson);
		nuxt._nuxtI18n = ctx;
		extendI18n(i18n, {
			extendComposer(composer) {
				composer.locales = computed(() => runtimeI18n.locales.map((locale) => withRuntimeDomain(locale, runtimeI18n.domainLocales)));
				composer.localeCodes = computed(() => localeCodes);
				const _baseUrl = ref(ctx.getBaseUrl());
				composer.baseUrl = computed(() => _baseUrl.value);
				composer.strategy = "no_prefix";
				composer.localeProperties = computed(() => withRuntimeDomain(normalizedLocales.find((l) => l.code === composer.locale.value) || {
					code: composer.locale.value,
					domains: [],
					defaultForDomains: []
				}, runtimeI18n.domainLocales));
				composer.setLocale = async (locale) => {
					await loadAndSetLocale(nuxt, locale);
					await nuxt.runWithContext(() => (nuxt.$router.currentRoute.value, void 0));
				};
				composer.loadLocaleMessages = ctx.loadMessages;
				composer.differentDomains = false;
				composer.defaultLocale = optionsI18n.defaultLocale;
				composer.getBrowserLocale = () => resolveSupportedLocale(detectors.header());
				composer.getLocaleCookie = () => resolveSupportedLocale(detectors.cookie());
				composer.setLocaleCookie = ctx.setCookieLocale;
				composer.finalizePendingLocaleChange = async () => {
					if (!i18n.__pendingLocale) return;
					await i18n.__resolvePendingLocalePromise?.();
				};
				composer.waitForPendingLocaleChange = async () => {
					await i18n?.__pendingLocalePromise;
				};
			},
			extendComposerInstance(instance, c) {
				const props = [
					["locales", () => c.locales],
					["localeCodes", () => c.localeCodes],
					["baseUrl", () => c.baseUrl],
					["strategy", () => "no_prefix"],
					["localeProperties", () => c.localeProperties],
					["setLocale", () => (locale) => Reflect.apply(c.setLocale, c, [locale])],
					["loadLocaleMessages", () => (locale) => Reflect.apply(c.loadLocaleMessages, c, [locale])],
					["differentDomains", () => false],
					["defaultLocale", () => c.defaultLocale],
					["getBrowserLocale", () => () => Reflect.apply(c.getBrowserLocale, c, [])],
					["getLocaleCookie", () => () => Reflect.apply(c.getLocaleCookie, c, [])],
					["setLocaleCookie", () => (locale) => Reflect.apply(c.setLocaleCookie, c, [locale])],
					["finalizePendingLocaleChange", () => () => Reflect.apply(c.finalizePendingLocaleChange, c, [])],
					["waitForPendingLocaleChange", () => () => Reflect.apply(c.waitForPendingLocaleChange, c, [])]
				];
				for (const [key, get] of props) Object.defineProperty(instance, key, { get });
			}
		});
		nuxt.vueApp.use(i18n);
		Object.defineProperty(nuxt, "$i18n", { get: () => getI18nTarget(i18n) });
		nuxt.provide("localeHead", (options) => localeHead(nuxt._nuxtI18n.composableCtx, options));
		nuxt.provide("localePath", useLocalePath(nuxt));
		nuxt.provide("localeRoute", useLocaleRoute(nuxt));
		nuxt.provide("routeBaseName", useRouteBaseName(nuxt));
		nuxt.provide("getRouteBaseName", useRouteBaseName(nuxt));
		nuxt.provide("switchLocalePath", useSwitchLocalePath(nuxt));
	}
});
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/plugins/switch-locale-path-ssr.js
var identifier = "nuxt-i18n-slp";
var switchLocalePathLinkWrapperExpr = new RegExp([
	`<!--${identifier}-\\[(\\w+)\\]-->`,
	`.+?`,
	`<!--/${identifier}-->`
].join(""), "g");
var switch_locale_path_ssr_default = defineNuxtPlugin({
	name: "i18n:plugin:switch-locale-path-ssr",
	dependsOn: ["i18n:plugin"],
	setup(_nuxt) {
		const nuxt = useNuxtApp(_nuxt._id);
		const switchLocalePath = useSwitchLocalePath(nuxt);
		nuxt.hook("app:rendered", (ctx) => {
			if (ctx.renderResult?.html == null) return;
			ctx.renderResult.html = ctx.renderResult.html.replaceAll(switchLocalePathLinkWrapperExpr, (match, p1) => {
				const resolved = escapeHtmlAttr(switchLocalePath(p1 ?? ""));
				return match.replace(/href="([^"]+)"/, () => `href="${resolved || "#"}" `);
			});
		});
	}
});
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/plugins/preload.js
var preload_default = defineNuxtPlugin({
	name: "i18n:plugin:preload",
	dependsOn: ["i18n:plugin"],
	async setup(_nuxt) {}
});
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+robots@6.2.0_m7edy5oxqn446tkmdd4ecl6qau/node_modules/@nuxtjs/robots/dist/runtime/app/plugins/robot-meta.server.js
var robot_meta_server_default = defineNuxtPlugin({ setup() {
	const event = useRequestEvent();
	const ctx = event?.context?.robots;
	event?.context?.robotsProduction;
	if (!ctx) return;
	useHead({ meta: [{
		"name": "robots",
		"content": () => ctx.rule || "",
		"data-hint": () => void 0,
		"data-production-content": () => void 0
	}] });
} });
//#endregion
//#region ../../../node_modules/.pnpm/nuxtseo-shared@5.3.14_rzvvbizhb6woinltjzp27mijsm/node_modules/nuxtseo-shared/dist/i18n-runtime.mjs
function firstLocaleDomain(locale) {
	return locale?.defaultForDomains?.[0] || locale?.domain || locale?.domains?.[0];
}
function resolveCanonicalLocaleDomain(locale, defaultLocale) {
	return firstLocaleDomain(locale) || firstLocaleDomain(defaultLocale);
}
//#endregion
//#region virtual:nuxt:.nuxt-production%2Fnuxt-site-config%2Fi18n-plugin-deps.mjs
var i18nPluginDeps = [
	"i18n:plugin",
	"i18n:plugin:ssg-detect",
	"i18n:plugin:route-locale-detect"
];
//#endregion
//#region ../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/app/plugins/i18n-shared.js
function getSiteConfigStack() {
	return useRequestEvent()?.context.siteConfig;
}
//#endregion
//#region ../../../node_modules/.pnpm/nuxt-site-config@4.2.3_exkdryk2we3c4vp5mkr4uldiwu/node_modules/nuxt-site-config/dist/runtime/app/plugins/i18n.js
function resolveDefaultLocale(i18n) {
	const locale = toValue(i18n.locales).find((l) => l.code === i18n.defaultLocale);
	return locale?.language || locale?.iso || i18n.defaultLocale;
}
function resolveI18nUrl(i18n, requestProtocol) {
	const baseUrl = toValue(i18n.baseUrl) || void 0;
	if (!toValue(i18n.differentDomains)) return baseUrl;
	const defaultLocale = toValue(i18n.locales).find((locale) => locale.code === toValue(i18n.defaultLocale));
	const domain = resolveCanonicalLocaleDomain(toValue(i18n.localeProperties), defaultLocale);
	if (!domain) return baseUrl;
	return hasProtocol(domain, { strict: true }) ? domain : `${requestProtocol}//${domain}`;
}
function resolveCurrentLocale(i18n) {
	const properties = toValue(i18n.localeProperties);
	if (properties.language) return properties.language;
	return resolveDefaultLocale(i18n);
}
function resolveDescription(i18n) {
	return i18n.te("nuxtSiteConfig.description") ? i18n.t("nuxtSiteConfig.description") : void 0;
}
function resolveName(i18n) {
	return i18n.te("nuxtSiteConfig.name") ? i18n.t("nuxtSiteConfig.name") : void 0;
}
var i18n_default = defineNuxtPlugin({
	name: "nuxt-site-config:i18n",
	dependsOn: i18nPluginDeps,
	setup(nuxtApp) {
		const i18n = nuxtApp.$i18n;
		if (!i18n) return;
		const stack = getSiteConfigStack();
		const requestProtocol = useRequestURL().protocol;
		const i18nBaseUrl = toValue(i18n.baseUrl);
		if (i18nBaseUrl) {
			const siteConfig = stack.get({ resolveRefs: true });
			const currentUrl = siteConfig.url;
			if (currentUrl && !currentUrl.includes("localhost")) {
				const i18nURL = parseURL(i18nBaseUrl, "https://");
				const siteConfigURL = parseURL(currentUrl, "https://");
				if (i18nURL.host !== siteConfigURL.host) {
					if (siteConfig.env === "production") console.error(`[Nuxt Site Config] Your I18n baseUrl \`${i18nURL.host}\` doesn't match your site url ${siteConfigURL.host}. This will cause production SEO issues. Either provide a matching baseUrl or remove the site url config.`);
				}
			}
		}
		stack.push({
			_priority: SiteConfigPriority.i18n,
			_context: "@nuxtjs/i18n",
			url: () => resolveI18nUrl(i18n, requestProtocol),
			defaultLocale: () => resolveDefaultLocale(i18n),
			currentLocale: () => resolveCurrentLocale(i18n),
			description: () => resolveDescription(i18n),
			name: () => resolveName(i18n)
		});
	}
});
//#endregion
//#region ../../../node_modules/.pnpm/@nuxt+icon@2.5.1_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rolldown@1.2.7_unplugin_vu4moeqgoygwl2m3zwgm6j6ydq/node_modules/@nuxt/icon/dist/runtime/plugin.js
var plugin_default = defineNuxtPlugin({
	name: "@nuxt/icon",
	setup() {
		const configs = useRuntimeConfig();
		const options = useAppConfig().icon;
		const requestFetch = useRequestFetch();
		const nativeFetch = requestFetch.native;
		_api.setFetch((input, init) => {
			const nitroFetch = globalThis.$fetch?.native;
			return (nativeFetch || nitroFetch || globalThis.fetch)(input, init);
		});
		const resources = [];
		if (options.provider === "server") {
			const baseURL = configs.app?.baseURL?.replace(/\/$/, "") ?? "";
			resources.push(baseURL + (options.localApiEndpoint || "/api/_nuxt_icon"));
			if (options.fallbackToApi === true || options.fallbackToApi === "client-only") resources.push(options.iconifyApiEndpoint);
		} else if (options.provider === "none") _api.setFetch(() => Promise.resolve(new Response()));
		else resources.push(options.iconifyApiEndpoint);
		async function customIconLoader(icons, prefix) {
			try {
				const data = await requestFetch(resources[0] + "/" + prefix + ".json", { query: { icons: icons.join(",") } });
				if (!data || data.prefix !== prefix || !data.icons) throw new Error("Invalid data" + JSON.stringify(data));
				return data;
			} catch (e) {
				console.error("Failed to load custom icons", e);
				return null;
			}
		}
		addAPIProvider("", { resources });
		for (const prefix of options.customCollections || []) if (prefix) setCustomIconsLoader(customIconLoader, prefix);
	}
});
//#endregion
//#region virtual:nuxt:.nuxt-production%2Fcolor-mode-options.mjs
var preference = "dark";
//#endregion
//#region ../../../node_modules/.pnpm/@nuxtjs+color-mode@4.0.1_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rolldown@1.2.7__qejtbzx7zqov2smapontjh557a/node_modules/@nuxtjs/color-mode/dist/runtime/plugin.server.js
var plugin_server_default = defineNuxtPlugin((nuxtApp) => {
	const colorMode = nuxtApp.ssrContext?.islandContext ? ref({}).value : useState("color-mode", () => reactive({
		preference,
		value: preference,
		unknown: true,
		forced: false
	})).value;
	const htmlAttrs = {};
	useHead({ htmlAttrs });
	useRouter().afterEach((to) => {
		const forcedColorMode = to.meta.colorMode;
		if (forcedColorMode && forcedColorMode !== "system") {
			htmlAttrs["data-color-mode-forced"] = forcedColorMode;
			colorMode.value = forcedColorMode;
			colorMode.forced = true;
		} else if (forcedColorMode === "system") console.warn("You cannot force the colorMode to system at the page level.");
	});
	nuxtApp.provide("colorMode", colorMode);
});
//#endregion
//#region app/plugins/03.static-media.ts
/**
* @file 03.static-media.ts
* @description 静态发布形态下，受管图片的宽度变体改用构建时导出的独立文件；服务端预渲染与浏览器一致，服务器部署不受影响
*/
var _03_static_media_default = defineNuxtPlugin({
	name: "static-media",
	setup() {
		if (useRuntimeConfig().public.staticSite) enableStaticImageVariants(true);
	}
});
function readAll(userId) {
	return [];
}
function generateId$1(prefix = "note") {
	return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
/** 旧版 note 缺失字段，读取时按需补全，避免渲染崩溃 */
function normalize(note) {
	return {
		...note,
		likes: typeof note.likes === "number" ? note.likes : 0,
		comments: Array.isArray(note.comments) ? note.comments : [],
		type: note.type ?? "memo",
		images: Array.isArray(note.images) ? note.images : [],
		isPinned: !!note.isPinned,
		isArchived: !!note.isArchived,
		isDraft: !!note.isDraft
	};
}
var LocalFlashRepository = class {
	list(userId) {
		const visible = readAll().map(normalize).filter((n) => !n.isArchived);
		const pinned = visible.filter((n) => n.isPinned).sort((a, b) => a.createdAt < b.createdAt ? 1 : -1);
		const others = visible.filter((n) => !n.isPinned).sort((a, b) => a.createdAt < b.createdAt ? 1 : -1);
		return Promise.resolve([...pinned, ...others]);
	}
	listArchived(userId) {
		const archived = readAll().map(normalize).filter((n) => n.isArchived);
		return Promise.resolve([...archived].sort((a, b) => a.updatedAt < b.updatedAt ? 1 : -1));
	}
	create(userId, draft) {
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const createdAt = draft.createdAt ?? now;
		const note = {
			id: draft.id ?? generateId$1("note"),
			userId,
			content: draft.content,
			tags: [...draft.tags],
			images: draft.images ? [...draft.images].slice(0, 9) : [],
			type: draft.type ?? "memo",
			createdAt,
			updatedAt: createdAt,
			likes: 0,
			comments: [],
			isPinned: !!draft.isPinned,
			isArchived: !!draft.isArchived,
			isDraft: !!draft.isDraft
		};
		return Promise.resolve(note);
	}
	update(id, patch) {
		return Promise.reject(/* @__PURE__ */ new Error("LocalFlashRepository.update called on server"));
	}
	remove(id) {
		return Promise.resolve();
	}
	search(userId, query) {
		const q = query.trim().toLowerCase();
		if (!q) return this.list(userId);
		const hits = readAll().map(normalize).filter((n) => {
			if (n.content.toLowerCase().includes(q)) return true;
			return n.tags.some((t) => t.toLowerCase().includes(q));
		});
		return Promise.resolve(hits.sort((a, b) => a.createdAt < b.createdAt ? 1 : -1));
	}
	toggleLike(id) {
		return Promise.reject(/* @__PURE__ */ new Error(`FlashNote ${id} not found`));
	}
	setPinned(id, pinned) {
		return this.#patchFlag(id, { isPinned: pinned });
	}
	setArchived(id, archived) {
		return this.#patchFlag(id, { isArchived: archived });
	}
	/** 内部通用 patch：按 id 查找并更新指定标志位 */
	#patchFlag(id, flag) {
		return Promise.reject(/* @__PURE__ */ new Error(`FlashNote ${id} not found`));
	}
	addComment(noteId, draft) {
		return Promise.reject(/* @__PURE__ */ new Error(`FlashNote ${noteId} not found`));
	}
	removeComment(noteId, commentId) {
		return Promise.resolve();
	}
};
//#endregion
//#region app/features/flash/repository.http.ts
/**
* @file repository.http.ts
* @description 真实闪念仓库：公开读取与管理员写入分离，所有者由服务端统一决定
*/
/** 公开与管理读取采用相同错误边界，页面不显示请求地址或 FetchError 原文。 */
function flashRequestError(cause) {
	const failure = cause;
	const statusCode = failure?.statusCode ?? failure?.status;
	const message = !statusCode || statusCode >= 500 ? flashMomentMessage("flash-moment.request.flashUnavailable") : typeof failure?.data?.message === "string" ? failure.data.message : statusCode === 401 ? flashMomentMessage("flash-moment.request.sessionExpired") : flashMomentMessage("flash-moment.request.flashInvalid");
	return Object.assign(new Error(message, { cause }), { statusCode });
}
var HttpFlashRepository = class {
	admin;
	isAdmin;
	base;
	constructor(base, admin, isAdmin) {
		this.admin = admin;
		this.isAdmin = isAdmin;
		this.base = base.replace(/\/$/, "");
	}
	headers() {
		const visitor = ensureVisitorId();
		return visitor ? { "X-Visitor-Id": visitor } : void 0;
	}
	async adminRequest(path, options) {
		try {
			return await this.admin(path, options);
		} catch (cause) {
			throw flashRequestError(cause);
		}
	}
	async publicRequest(path, options = {}) {
		let result;
		try {
			result = await $fetch$1(`${this.base}${path}`, {
				...options,
				body: options.body,
				headers: this.headers(),
				timeout: 1e4,
				retry: 0
			});
		} catch (cause) {
			throw flashRequestError(cause);
		}
		if (result.code !== 0) throw new Error(result.message);
		return result.data;
	}
	async all(archived, query = "", publicOnly = false) {
		const privateView = !publicOnly && this.isAdmin();
		if (archived && !privateView) throw new Error(flashMomentMessage("flash-moment.request.archiveNeedsLogin"));
		const notes = /* @__PURE__ */ new Map();
		let page = 1;
		let total;
		do {
			const result = privateView ? await this.adminRequest("/admin/flashes", { query: {
				page,
				pageSize: 100,
				archived: String(archived),
				search: query || void 0
			} }) : await this.publicRequest(query ? "/flashes/search" : "/flashes", { query: {
				page,
				pageSize: 100,
				...query ? { q: query } : {}
			} });
			result.items.forEach((note) => notes.set(note.id, note));
			total = result.total;
			if (!result.items.length) break;
			page += 1;
		} while ((page - 1) * 100 < total);
		return [...notes.values()];
	}
	/** 公开列表只读一页：SSR 首屏与“加载更多”共用，服务端负责标签、类型、日期与关键词筛选。 */
	listPublicPage(query) {
		const tag = query.tag?.trim();
		const q = query.q?.trim();
		return this.publicRequest(q ? "/flashes/search" : "/flashes", { query: {
			page: query.page,
			pageSize: query.pageSize,
			...q ? { q } : {},
			...tag ? { tag } : {},
			...query.type ? { type: query.type } : {},
			...query.date ? { date: query.date } : {}
		} });
	}
	/** 公开概览：一次聚合读取，带访客头以取得个人已赞编号 */
	overview() {
		return this.publicRequest("/flashes/overview");
	}
	list(_userId) {
		return this.all(false);
	}
	listPublic() {
		return this.all(false, "", true);
	}
	listArchived(_userId) {
		return this.all(true);
	}
	search(_userId, query) {
		return this.all(false, query.trim());
	}
	body(draft) {
		return {
			content: draft.content,
			tags: draft.tags,
			images: draft.images,
			type: draft.type,
			isPinned: draft.isPinned,
			isArchived: draft.isArchived,
			isDraft: draft.isDraft
		};
	}
	create(_userId, draft) {
		return this.adminRequest("/admin/flashes", {
			method: "POST",
			body: this.body(draft)
		});
	}
	update(id, patch) {
		return this.adminRequest(`/admin/flashes/${encodeURIComponent(id)}`, {
			method: "PATCH",
			body: this.body(patch)
		});
	}
	async remove(id) {
		await this.adminRequest(`/admin/flashes/${encodeURIComponent(id)}`, { method: "DELETE" });
	}
	setPinned(id, value) {
		return this.update(id, { isPinned: value });
	}
	setArchived(id, value) {
		return this.update(id, { isArchived: value });
	}
	async toggleLike(id) {
		await this.publicRequest(`/flashes/${encodeURIComponent(id)}/like`, { method: "POST" });
		return this.publicRequest(`/flashes/${encodeURIComponent(id)}`);
	}
	addComment(id, draft) {
		return this.publicRequest(`/flashes/${encodeURIComponent(id)}/comments`, {
			method: "POST",
			body: {
				authorName: draft.authorName,
				authorAvatar: draft.authorAvatar || void 0,
				content: draft.content,
				website: draft.website,
				formElapsedMs: draft.formElapsedMs
			}
		});
	}
	async removeComment(id, commentId) {
		await this.adminRequest(`/admin/flashes/${encodeURIComponent(id)}/comments/${encodeURIComponent(commentId)}`, { method: "DELETE" });
	}
};
//#endregion
//#region app/features/tab/validation.ts
var MAX_BOOKMARKS = 1e4;
var MAX_CATEGORIES = 1e3;
/** 按调用时的界面语言生成校验错误；不在模块顶层固定文案 */
function tabValidationError(key, params) {
	return new Error(currentTranslate()(`misc.tab.validation.${key}`, params));
}
function requireText(value, field, max = 200) {
	if (typeof value !== "string" || !value.trim() || value.length > max) throw tabValidationError("fieldInvalid", { field: currentTranslate()(`misc.tab.validation.field.${field}`) });
}
function requireWebUrl(value) {
	requireText(value, "bookmarkUrl", 2048);
	try {
		const url = new URL(value);
		if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) throw new Error("protocol");
	} catch {
		throw tabValidationError("urlProtocol");
	}
}
function validateImportPayload(data) {
	if (data.categories.length > 1e3 || data.bookmarks.length > 1e4) throw tabValidationError("tooMany", {
		categories: MAX_CATEGORIES,
		bookmarks: MAX_BOOKMARKS
	});
	const names = /* @__PURE__ */ new Set();
	for (const category of data.categories) {
		requireText(category?.name, "categoryName");
		if (names.has(category.name)) throw tabValidationError("duplicateCategoryName");
		names.add(category.name);
	}
	for (const bookmark of data.bookmarks) {
		requireText(bookmark?.name, "bookmarkName");
		requireWebUrl(bookmark.url);
		if (!names.has(bookmark.categoryName)) throw tabValidationError("unknownCategory");
		if (bookmark.description !== void 0 && (typeof bookmark.description !== "string" || bookmark.description.length > 2e3)) throw tabValidationError("descriptionInvalid");
	}
}
function readJson(key) {
	return [];
}
function generateId(prefix) {
	return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
var LocalTabRepository = class {
	listCategories(userId) {
		const sorted = [...readJson()].sort((a, b) => a.sortOrder - b.sortOrder);
		return Promise.resolve(sorted);
	}
	listBookmarks(userId) {
		const sorted = [...readJson()].sort((a, b) => a.sortOrder - b.sortOrder);
		return Promise.resolve(sorted);
	}
	createCategory(userId, draft) {
		const categories = readJson();
		const maxOrder = categories.reduce((m, c) => Math.max(m, c.sortOrder), 0);
		const next = {
			id: generateId("cat"),
			userId,
			name: draft.name,
			icon: draft.icon,
			color: draft.color,
			sortOrder: maxOrder + 1
		};
		categories.push(next);
		return Promise.resolve(next);
	}
	updateCategory(id, patch) {
		return Promise.reject(/* @__PURE__ */ new Error("LocalTabRepository.updateCategory called on server"));
	}
	removeCategory(id) {
		return Promise.resolve();
	}
	createBookmark(userId, draft) {
		requireText(draft.name, "bookmarkName");
		requireWebUrl(draft.url);
		const bookmarks = readJson();
		const maxOrder = bookmarks.filter((b) => b.categoryId === draft.categoryId).reduce((m, b) => Math.max(m, b.sortOrder), 0);
		const next = {
			id: generateId("bm"),
			userId,
			name: draft.name,
			url: draft.url,
			icon: draft.icon,
			color: draft.color,
			categoryId: draft.categoryId,
			sortOrder: maxOrder + 1
		};
		bookmarks.push(next);
		return Promise.resolve(next);
	}
	updateBookmark(id, patch) {
		if (patch.name !== void 0) requireText(patch.name, "bookmarkName");
		if (patch.url !== void 0) requireWebUrl(patch.url);
		return Promise.reject(/* @__PURE__ */ new Error("LocalTabRepository.updateBookmark called on server"));
	}
	removeBookmark(id) {
		return Promise.resolve();
	}
	reorderBookmarks(userId, updates) {
		const list = readJson();
		const patchMap = new Map(updates.map((u) => [u.id, u]));
		list.map((b) => {
			const p = patchMap.get(b.id);
			return p ? {
				...b,
				categoryId: p.categoryId,
				sortOrder: p.sortOrder
			} : b;
		});
		return Promise.resolve();
	}
	reorderCategories(userId, updates) {
		const list = readJson();
		const patchMap = new Map(updates.map((u) => [u.id, u]));
		list.map((c) => {
			const p = patchMap.get(c.id);
			return p ? {
				...c,
				sortOrder: p.sortOrder
			} : c;
		});
		return Promise.resolve();
	}
	async importBulk(userId, data, mode) {
		validateImportPayload(data);
		let existingCats = mode === "replace" ? [] : readJson();
		let existingBms = mode === "replace" ? [] : readJson();
		const nameToId = new Map(existingCats.map((c) => [c.name, c.id]));
		const maxCatOrder = () => existingCats.reduce((m, c) => Math.max(m, c.sortOrder), 0);
		for (const catDraft of data.categories) {
			if (mode === "merge" && nameToId.has(catDraft.name)) continue;
			const created = {
				id: generateId("cat"),
				userId,
				name: catDraft.name,
				icon: catDraft.icon,
				color: catDraft.color,
				sortOrder: maxCatOrder() + 1,
				description: catDraft.description
			};
			existingCats = [...existingCats, created];
			nameToId.set(created.name, created.id);
		}
		const sameCatMaxOrder = (catId) => {
			return existingBms.filter((b) => b.categoryId === catId).reduce((m, b) => Math.max(m, b.sortOrder), 0);
		};
		const nowIso = (/* @__PURE__ */ new Date()).toISOString();
		for (const bm of data.bookmarks) {
			const categoryId = nameToId.get(bm.categoryName) ?? "";
			if (!categoryId) continue;
			if (mode === "merge") {
				if (existingBms.some((b) => b.categoryId === categoryId && b.url === bm.url)) continue;
			}
			const created = {
				id: generateId("bm"),
				userId,
				name: bm.name,
				url: bm.url,
				icon: bm.icon,
				color: bm.color,
				categoryId,
				sortOrder: sameCatMaxOrder(categoryId) + 1,
				description: bm.description,
				createdAt: nowIso
			};
			existingBms = [...existingBms, created];
		}
	}
	exportBulk(userId) {
		const categories = readJson().sort((a, b) => a.sortOrder - b.sortOrder);
		const bookmarks = readJson().sort((a, b) => a.sortOrder - b.sortOrder);
		return Promise.resolve({
			categories,
			bookmarks
		});
	}
};
//#endregion
//#region app/plugins/repositories.ts
/**
* @file repositories.ts
* @description 通过 Nuxt provide/inject 注入闪念与标签页的数据仓库实例
* @author TixXin
* @since 2026-04-11
*
* 闪念域按配置切换，标签页域明确保留本地仓库：
* - useMockRepo === true  → 使用 LocalStorage 实现（mock 阶段，演示用）
* - useMockRepo === false → 使用 HTTP 实现（后端就绪后启用）
*
* 切换只需改 nuxt.config.ts 的 runtimeConfig.public.useMockRepo，组件代码零改动。
*/
var repositories_default = defineNuxtPlugin((nuxtApp) => {
	const config = useRuntimeConfig();
	const useMock = config.public.useMockRepo !== false;
	const apiBaseUrl = config.public.apiBaseUrl;
	const admin = useAdminApi();
	const { isLoggedIn } = useCurrentUser();
	const flashRepo = useMock ? new LocalFlashRepository() : new HttpFlashRepository(apiBaseUrl, admin, () => isLoggedIn.value);
	const tabRepo = new LocalTabRepository();
	nuxtApp.provide("flashRepo", flashRepo);
	nuxtApp.provide("tabRepo", tabRepo);
});
//#endregion
//#region app/plugins/sidebar-teleport.server.ts
/**
* @file sidebar-teleport.server.ts
* @description 把页面 Teleport 到右侧栏的 SSR 内容注入布局挂载点，首屏无需等水合即可显示侧栏
* @author TixXin
* @since 2026-10-16
*/
var TARGET_ID = "right-sidebar-target";
var TARGET_PATTERN = new RegExp(`(<div\\b[^>]*\\bid="${TARGET_ID}"[^>]*>)(</div>)`);
var sidebar_teleport_server_default = defineNuxtPlugin({
	name: "sidebar-teleport",
	setup(nuxtApp) {
		nuxtApp.hook("app:rendered", ({ ssrContext, renderResult }) => {
			const content = ssrContext?.teleports?.[`#${TARGET_ID}`];
			if (!content || !renderResult) return;
			renderResult.html = renderResult.html.replace(TARGET_PATTERN, (_match, open, close) => open + content + close);
		});
	}
});
//#endregion
//#region app/plugins/site-settings.ts
var site_settings_default = defineNuxtPlugin({
	name: "site-settings",
	parallel: true,
	async setup(nuxtApp) {
		let __temp, __restore;
		const site = useSiteSettings();
		[__temp, __restore] = executeAsync(() => site.refresh()), await __temp, __restore();
	}
});
//#endregion
//#region app/composables/usePostMetadata.ts
/**
* @file usePostMetadata.ts
* @description 公开文章统计与归档的单一数据源，HTTP 失败不替换为演示数字
*/
var COLORS = {
	sky: "#0ea5e9",
	blue: "#3b82f6",
	emerald: "#10b981",
	rose: "#f43f5e",
	orange: "#f97316",
	amber: "#f59e0b"
};
var CATEGORY_ICONS = [
	{
		match: /前端|web|ui/i,
		icon: "lucide:code-xml",
		color: "#3b82f6"
	},
	{
		match: /随笔|日记|生活/,
		icon: "lucide:flame",
		color: "#f97316"
	},
	{
		match: /devops|运维|部署/i,
		icon: "lucide:terminal",
		color: "#0ea5e9"
	},
	{
		match: /后端|服务|数据库/,
		icon: "lucide:server",
		color: "#10b981"
	},
	{
		match: /复盘|工作|职业/,
		icon: "lucide:briefcase",
		color: "#a855f7"
	},
	{
		match: /博客|建设|站点/,
		icon: "lucide:layout-template",
		color: "#eab308"
	}
];
function categoryIcon(name) {
	const hit = CATEGORY_ICONS.find((item) => item.match.test(name));
	const color = hit?.color ?? "#0ea5e9";
	const [r, g, b] = [
		1,
		3,
		5
	].map((offset) => parseInt(color.slice(offset, offset + 2), 16));
	return {
		icon: hit?.icon ?? "lucide:folder",
		iconColor: color,
		iconBg: `rgba(${r}, ${g}, ${b}, 0.12)`
	};
}
async function usePostMetadata() {
	const config = useRuntimeConfig();
	const { t } = useNuxtApp().$i18n;
	const result = usePublicReadData("post-metadata", async (_app, { signal }) => {
		if (config.public.postUseMockRepo === false) return fetchPostMetadata(config.public.apiBaseUrl, signal);
		const tags = /* @__PURE__ */ new Map();
		const categories = /* @__PURE__ */ new Map();
		for (const post of mockPosts) {
			categories.set(post.folder, (categories.get(post.folder) ?? 0) + 1);
			for (const tag of post.tags) {
				const entry = tags.get(tag.label) ?? {
					label: tag.label,
					slug: tag.label,
					color: tag.color,
					count: 0
				};
				entry.count += 1;
				tags.set(tag.label, entry);
			}
		}
		return {
			tags: [...tags.values()],
			categories: [...categories].map(([name, count]) => ({
				name,
				count
			})),
			stats: {
				posts: mockPosts.length,
				views: mockPosts.reduce((sum, post) => sum + post.views, 0),
				comments: mockPosts.reduce((sum, post) => sum + post.comments, 0),
				tags: tags.size,
				siteAgeDays: 0
			}
		};
	}, {
		domain: "post-summary",
		kind: "metadata"
	});
	await result;
	const metadata = result.data;
	const tags = computed(() => (metadata.value?.tags ?? []).map((tag) => ({
		name: tag.label,
		count: tag.count,
		color: COLORS[tag.color] ?? COLORS.sky
	})));
	const categories = computed(() => (metadata.value?.categories ?? []).map((category) => ({
		...category,
		...categoryIcon(category.name)
	})));
	return {
		metadata,
		tags,
		categories,
		siteStats: computed(() => {
			const stats = metadata.value?.stats;
			if (!stats) return null;
			return {
				articles: stats.posts,
				views: stats.views >= 1e4 ? `${(stats.views / 1e4).toFixed(1)}w` : String(stats.views),
				comments: stats.comments,
				tags: stats.tags,
				siteAgeDays: stats.siteAgeDays,
				activity: metadata.value?.activity
			};
		}),
		archiveStats: computed(() => [
			{
				label: t("article.archiveStats.posts"),
				value: String(metadata.value?.stats.posts ?? 0)
			},
			{
				label: t("article.archiveStats.categories"),
				value: String(categories.value.length)
			},
			{
				label: t("article.archiveStats.tags"),
				value: String(tags.value.length)
			}
		]),
		categoryDistribution: computed(() => categories.value.map((item) => ({
			name: item.name,
			count: item.count,
			percent: Math.round(item.count / Math.max(metadata.value?.stats.posts ?? 0, 1) * 100)
		}))),
		error: result.error,
		pending: result.pending,
		refresh: result.refresh
	};
}
//#endregion
//#region app/features/moment/topics.ts
/**
* 话题元信息总集，新增话题在此一处声明。
* 话题名与动态内容中的话题逐字匹配，不翻译；内置简介属于界面文案，按界面语言取字典
*/
var MOMENT_TOPIC_DEFINITIONS = [
	{
		name: "生活日常",
		icon: "lucide:sun",
		color: "#f59e0b",
		descriptionKey: "flash-moment.topic.descriptions.daily"
	},
	{
		name: "技术分享",
		icon: "lucide:code",
		color: "#3b82f6",
		descriptionKey: "flash-moment.topic.descriptions.tech"
	},
	{
		name: "读书笔记",
		icon: "lucide:book-open",
		color: "#8b5cf6",
		descriptionKey: "flash-moment.topic.descriptions.reading"
	},
	{
		name: "摄影记录",
		icon: "lucide:camera",
		color: "#ec4899",
		descriptionKey: "flash-moment.topic.descriptions.photography"
	},
	{
		name: "美食探店",
		icon: "lucide:utensils",
		color: "#ef4444",
		descriptionKey: "flash-moment.topic.descriptions.food"
	}
];
/** 按名查找话题元信息，简介按传入的翻译函数求值 */
function findMomentTopic(name, t) {
	const definition = MOMENT_TOPIC_DEFINITIONS.find((topic) => topic.name === name);
	if (!definition) return void 0;
	const { descriptionKey, ...meta } = definition;
	return {
		...meta,
		description: t(descriptionKey)
	};
}
//#endregion
//#region app/composables/useMomentOverview.ts
async function useMomentOverview(options = {}) {
	const repo = useMomentRepository();
	const { ownerCard, ownerPresence } = useSiteInfo();
	const t = currentTranslate();
	const result = usePublicReadData("moment-overview", (_app, { signal }) => repo.overview(signal), {
		domain: "moment-overview",
		kind: "metadata",
		lazy: true,
		immediate: options.immediate ?? true
	});
	await result;
	const metadata = computed(() => result.data.value ?? null);
	const authorStats = computed(() => ({
		totalMoments: metadata.value?.stats.totalMoments ?? null,
		totalLikes: metadata.value?.stats.totalLikes ?? null,
		totalComments: metadata.value?.stats.totalComments ?? null,
		currentMood: result.error.value ? t("flash-moment.overview.statsUnavailable") : ownerPresence.value.signature || (ownerPresence.value.status === "online" ? ownerPresence.value.label : t("flash-moment.overview.publicStats")),
		moodIcon: !result.error.value && (ownerPresence.value.signature || ownerPresence.value.status === "online") ? "lucide:smile" : "lucide:chart-no-axes-column",
		moodUpdatedAt: "",
		socialLinks: ownerCard.value.socials.map((link) => ({
			icon: link.icon,
			url: link.href,
			label: link.label
		}))
	}));
	const ownerProfile = computed(() => ({
		name: ownerCard.value.name,
		avatar: ownerCard.value.avatar || "/avatar.svg",
		bio: ownerCard.value.title,
		link: "/about"
	}));
	const momentTopics = computed(() => (metadata.value?.topics ?? []).map((topic) => ({
		...findMomentTopic(topic.name, t) ?? {
			name: topic.name,
			icon: "lucide:hash",
			color: "#5b7cfa",
			description: ""
		},
		...topic
	})));
	const momentDateCounts = computed(() => Object.fromEntries((metadata.value?.dates ?? []).map((item) => [item.date, item.count])));
	const momentDates = computed(() => Object.keys(momentDateCounts.value));
	return {
		metadata,
		moments: computed(() => metadata.value?.recollections ?? []),
		authorStats,
		ownerCard,
		ownerProfile,
		momentTopics,
		momentDates,
		momentDateCounts,
		photoWallImages: computed(() => metadata.value?.photos ?? []),
		momentLocations: computed(() => metadata.value?.locations ?? []),
		pending: result.pending,
		error: result.error,
		refresh: result.refresh
	};
}
//#endregion
//#region app/plugins/ssr-data-prefetch.server.ts
var ssr_data_prefetch_server_default = defineNuxtPlugin({
	name: "ssr-data-prefetch",
	parallel: true,
	async setup() {
		let __temp, __restore;
		const path = useRoute().path;
		const scope = effectScope();
		[__temp, __restore] = executeAsync(() => scope.run(async () => {
			const tasks = [usePostMetadata()];
			if (path.startsWith("/moments")) tasks.push(useMomentOverview());
			await Promise.allSettled(tasks);
		})), await __temp, __restore();
	}
});
//#endregion
//#region app/utils/ssrRenderStatus.ts
/**
* payload._errors 记录了本次渲染里出错的 AsyncData：
* - 5xx 或没有状态码（网络层失败）说明上游不可用，页面只是带着错误态勉强渲染，返回 503
* - 4xx 是请求本身的问题（如不存在的编号），由页面各自处理，不改状态码
*/
function ssrDegradedStatus(errors) {
	if (!errors) return null;
	for (const error of Object.values(errors)) {
		if (!error) continue;
		const statusCode = error.statusCode;
		if (typeof statusCode !== "number" || statusCode >= 500) return 503;
	}
	return null;
}
//#endregion
//#region virtual:nuxt:.nuxt-production%2Fplugins.server.mjs
var virtual_nuxt__nuxt_production_2Fplugins_server_default = [
	plugin$2,
	plugin$1,
	_0_siteConfig_default,
	_00_locale_cookie_default,
	_00_theme_preload_default,
	plugin,
	virtual_nuxt__nuxt_production_2Fcomponents_plugin_default,
	route_locale_detect_default,
	i18n_default$1,
	switch_locale_path_ssr_default,
	preload_default,
	robot_meta_server_default,
	i18n_default,
	plugin_default,
	plugin_server_default,
	_03_static_media_default,
	repositories_default,
	sidebar_teleport_server_default,
	site_settings_default,
	ssr_data_prefetch_server_default,
	defineNuxtPlugin({
		name: "ssr-render-status",
		setup(nuxtApp) {
			nuxtApp.hook("app:rendered", ({ ssrContext }) => {
				const event = ssrContext?.event;
				if (!event || ssrContext.payload.error) return;
				const status = ssrDegradedStatus(ssrContext.payload._errors);
				if (status === null) return;
				setResponseStatus(event, status);
				setResponseHeader(event, "Retry-After", 30);
				setResponseHeader(event, "Cache-Control", "no-store");
			});
		}
	}),
	defineNuxtPlugin({
		name: "i18n:plugin:ssg-detect",
		dependsOn: ["i18n:plugin", "i18n:plugin:route-locale-detect"],
		enforce: "post",
		setup(_nuxt) {}
	})
];
//#endregion
//#region app/components/common/AppLoadingTopBar.vue
var _sfc_main$2 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({
		class: "loading-topbar",
		"aria-hidden": "true"
	}, _attrs))} data-v-69a3fe49><div class="loading-topbar__bar" data-v-69a3fe49></div></div>`);
}
var _sfc_setup$9 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/AppLoadingTopBar.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var AppLoadingTopBar_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(_sfc_main$2, [["ssrRender", _sfc_ssrRender], ["__scopeId", "data-v-69a3fe49"]]), { __name: "CommonAppLoadingTopBar" });
//#endregion
//#region app/components/common/AppLoadingScreen.vue?vue&type=script&setup=true&lang.ts
var FORCE_VISIBLE_DELAY_MS = 160;
var AppLoadingScreen_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AppLoadingScreen",
	__ssrInlineRender: true,
	props: {
		visible: { type: Boolean },
		forceVisible: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		const route = useRoute();
		/**
		* 主题切换的顶部胶囊只在超过 160ms 仍未完成时出现，避免缓存命中时闪一下。
		* 首屏品牌层（非 force）不加延迟，保持原有淡出节奏。
		*/
		const shown = ref(false);
		let showTimer;
		function clearShowTimer() {
			if (showTimer) clearTimeout(showTimer);
			showTimer = void 0;
		}
		watch(() => [props.visible, props.forceVisible], ([visible, forceVisible]) => {
			clearShowTimer();
			if (!visible) {
				shown.value = false;
				return;
			}
			if (!forceVisible) {
				shown.value = true;
				return;
			}
			showTimer = setTimeout(() => {
				shown.value = true;
			}, FORCE_VISIBLE_DELAY_MS);
		}, { immediate: true });
		return (_ctx, _push, _parent, _attrs) => {
			if (unref(shown)) {
				_push(`<div${ssrRenderAttrs(mergeProps({ class: ["loading-screen", { "loading-screen--force": __props.forceVisible }] }, _attrs))} data-v-e1652db3><div class="loading-screen__content" aria-hidden="true" data-v-e1652db3><p class="loading-screen__brand" data-v-e1652db3><span class="loading-screen__brand-tix" data-v-e1652db3>Tix</span><span class="loading-screen__brand-xin" data-v-e1652db3>Xin</span></p><p class="loading-screen__tagline" data-v-e1652db3>Blog</p><div class="loading-screen__progress" data-v-e1652db3><div class="loading-screen__progress-bar" data-v-e1652db3></div></div></div>`);
				if (!__props.forceVisible) _push(`<p class="loading-screen__recovery" role="alert" data-v-e1652db3>${ssrInterpolate(_ctx.$t("layout.loadingScreen.notStarted"))} <a${ssrRenderAttr("href", unref(route).fullPath)} data-v-e1652db3>${ssrInterpolate(_ctx.$t("layout.themeError.reload"))}</a></p>`);
				else _push(`<p class="loading-screen__theme-status" role="status" data-v-e1652db3>${ssrInterpolate(_ctx.$t("layout.loadingScreen.loadingLayout"))}</p>`);
				_push(`</div>`);
			} else _push(`<!---->`);
		};
	}
});
//#endregion
//#region app/components/common/AppLoadingScreen.vue
var _sfc_setup$8 = AppLoadingScreen_vue_vue_type_script_setup_true_lang_default.setup;
AppLoadingScreen_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/AppLoadingScreen.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var AppLoadingScreen_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(AppLoadingScreen_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e1652db3"]]), { __name: "CommonAppLoadingScreen" });
//#endregion
//#region virtual:nuxt:.nuxt-production%2Flayouts.mjs
var virtual_nuxt__nuxt_production_2Flayouts_default = {
	admin: defineAsyncComponent(() => import('../build/admin-BVMWBVtj.mjs').then((m) => m.default || m)),
	default: defineAsyncComponent(() => import('../build/default-B2HHgK_B.mjs').then((m) => m.default || m))
};
//#endregion
//#region ../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-layout.js
var LayoutLoader = defineComponent({
	name: "LayoutLoader",
	inheritAttrs: false,
	props: {
		name: String,
		layoutProps: Object
	},
	setup(props, context) {
		return () => h(virtual_nuxt__nuxt_production_2Flayouts_default[props.name], props.layoutProps, context.slots);
	}
});
var nuxt_layout_default = defineComponent({
	name: "NuxtLayout",
	inheritAttrs: false,
	props: {
		name: {
			type: [
				String,
				Boolean,
				Object
			],
			default: null
		},
		fallback: {
			type: [String, Object],
			default: null
		}
	},
	setup(props, context) {
		const nuxtApp = useNuxtApp();
		const injectedRoute = inject(PageRouteSymbol);
		const route = !injectedRoute || injectedRoute === useRoute() ? useRoute$1() : injectedRoute;
		const layout = computed(() => {
			let layout = resolveLayoutName(route, props.name);
			if (layout && !(layout in virtual_nuxt__nuxt_production_2Flayouts_default)) {
				if (props.fallback) layout = unref(props.fallback);
			}
			return layout;
		});
		provide(LayoutSymbol, layout);
		const resolveRouteLayout = (routeToCheck) => resolveLayoutName(routeToCheck, props.name);
		const layoutRef = shallowRef();
		context.expose({ layoutRef });
		const done = nuxtApp.deferHydration();
		let lastLayout;
		return () => {
			const hasTransition = !!layout.value && layout.value in virtual_nuxt__nuxt_production_2Flayouts_default && !!(route?.meta.layoutTransition ?? false);
			const transitionProps = hasTransition && _mergeTransitionProps([
				route?.meta.layoutTransition,
				false,
				{
					onBeforeLeave() {
						_startTransition(nuxtApp);
					},
					onAfterLeave() {
						_finishTransition(nuxtApp);
					}
				}
			]);
			const previouslyRenderedLayout = lastLayout;
			lastLayout = layout.value;
			return _wrapInTransition(transitionProps, { default: () => h(Suspense, {
				suspensible: true,
				onResolve: async () => {
					await nextTick(done);
				}
			}, { default: () => h(LayoutProvider, {
				layoutProps: mergeProps(context.attrs, route.meta.layoutProps ?? {}, { ref: layoutRef }),
				key: layout.value || void 0,
				name: layout.value,
				shouldProvide: !props.name,
				resolveRouteLayout,
				isRenderingNewLayout: (name) => {
					return name !== previouslyRenderedLayout && name === layout.value;
				},
				hasTransition
			}, context.slots) }) }).default();
		};
	}
});
var LayoutProvider = defineComponent({
	name: "NuxtLayoutProvider",
	inheritAttrs: false,
	props: {
		name: { type: [String, Boolean] },
		layoutProps: { type: Object },
		hasTransition: { type: Boolean },
		shouldProvide: { type: Boolean },
		isRenderingNewLayout: {
			type: Function,
			required: true
		},
		resolveRouteLayout: {
			type: Function,
			required: true
		}
	},
	setup(props, context) {
		const name = props.name;
		if (props.shouldProvide) provide(LayoutMetaSymbol, { isCurrent: (route) => name === false || name === props.resolveRouteLayout(route) });
		const injectedRoute = inject(PageRouteSymbol);
		const isNotWithinNuxtPage = injectedRoute && injectedRoute === useRoute();
		const enclosingLayout = inject(LayoutMetaSymbol, null);
		if (isNotWithinNuxtPage) {
			const vueRouterRoute = useRoute$1();
			const reactiveChildRoute = {};
			for (const _key in vueRouterRoute) {
				const key = _key;
				Object.defineProperty(reactiveChildRoute, key, {
					enumerable: true,
					get: () => {
						return props.isRenderingNewLayout(props.name) && (!enclosingLayout || enclosingLayout.isCurrent(vueRouterRoute)) ? vueRouterRoute[key] : injectedRoute[key];
					}
				});
			}
			provide(PageRouteSymbol, shallowReactive(reactiveChildRoute));
		}
		return () => {
			if (!name || typeof name === "string" && !(name in virtual_nuxt__nuxt_production_2Flayouts_default)) return context.slots.default?.();
			return h(LayoutLoader, {
				key: name,
				layoutProps: props.layoutProps,
				name
			}, context.slots);
		};
	}
});
//#endregion
//#region app/features/static/frozenApi.ts
/** cyrb53：稳定、无依赖的 53 位字符串哈希，构建时另行检查碰撞；分享卡片地址的版本号同样使用 */
function stableHash(value) {
	let h1 = 3735928559, h2 = 1103547991;
	for (let index = 0; index < value.length; index++) {
		const code = value.charCodeAt(index);
		h1 = Math.imul(h1 ^ code, 2654435761);
		h2 = Math.imul(h2 ^ code, 1597334677);
	}
	h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507) ^ Math.imul(h2 ^ h2 >>> 13, 3266489909);
	h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507) ^ Math.imul(h1 ^ h1 >>> 13, 3266489909);
	return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}
//#endregion
//#region app/utils/shareCard.ts
/**
* @file shareCard.ts
* @description 分享卡片地址：/api/v1/og/<主题>/<语言>/site.png 与 /api/v1/og/<主题>/<语言>/<类型>/<编号>.png，
* 取值范围与后端 modules/og/og.controller.ts 一致；地址带 ?v= 版本号（卡片内容的稳定哈希），内容一改地址就变，
* 社交平台会重新抓取。静态发布按不含查询串的路径导出同名文件。
* @author TixXin
* @since 2026-11-03
*/
var SHARE_CARD_THEMES = [
	"nexus",
	"aurora",
	"dock"
];
var SHARE_CARD_LOCALES = ["zh-CN", "en"];
var POST_ID = /^[1-9][0-9]{0,9}$/;
var NOTE_ID = /^[A-Za-z0-9_-]{1,64}$/;
/** 编号能否作为卡片地址：文章为正整数，闪念与朋友圈只含字母、数字、下划线与连字符 */
function isShareCardId(kind, id) {
	const value = String(id ?? "");
	return kind === "post" ? POST_ID.test(value) && Number(value) <= 2147483647 : NOTE_ID.test(value);
}
/** 分享卡片的绝对地址；编号不合规时返回 undefined，页面改用全站兜底 */
function shareCardUrl(input) {
	const theme = SHARE_CARD_THEMES.includes(input.theme) ? input.theme : "nexus";
	const locale = SHARE_CARD_LOCALES.includes(input.locale) ? input.locale : "zh-CN";
	if (input.kind && !isShareCardId(input.kind, input.id)) return void 0;
	const file = input.kind ? `${input.kind}/${input.id}.png` : "site.png";
	const version = stableHash(JSON.stringify([
		theme,
		locale,
		input.kind ?? "site",
		input.id ?? "",
		...input.version
	]));
	return `${input.site}/api/v1/og/${theme}/${locale}/${file}?v=${version}`;
}
//#endregion
//#region app/composables/useShareCard.ts
/**
* @file useShareCard.ts
* @description 当前站点的分享卡片地址：主题取构建时的默认布局主题（服务器镜像为 nexus，静态发布为 --theme），
* 语言取当前页面语言；站点名、简介、博主名与头像参与版本号。演示数据模式下内容不在后端，内容卡返回 undefined。
* @author TixXin
* @since 2026-11-03
*/
function useShareCard() {
	const config = useRuntimeConfig();
	const { settings } = useSiteSettings();
	const { locale } = useNuxtApp().$i18n;
	const site = useSiteUrl();
	const theme = String(config.public.layoutDefaultTheme || "nexus");
	const siteVersion = () => [
		settings.value.name,
		settings.value.description,
		settings.value.ownerName,
		settings.value.avatar
	];
	const mock = (kind) => kind === "post" ? config.public.postUseMockRepo !== false : config.public.useMockRepo !== false;
	/** 站点卡：首页、列表页与全站兜底 */
	function siteCard() {
		return shareCardUrl({
			site,
			theme,
			locale: locale.value,
			version: siteVersion()
		});
	}
	/** 内容卡；version 传入卡片上显示的内容（标题或正文、日期） */
	function contentCard(kind, id, version) {
		if (mock(kind) || id === void 0) return void 0;
		return shareCardUrl({
			site,
			theme,
			locale: locale.value,
			kind,
			id,
			version: [...version, ...siteVersion()]
		});
	}
	return {
		siteCard,
		contentCard
	};
}
//#endregion
//#region app/composables/useAppearanceSettings.ts
function useAppearanceSettings() {
	const { reducedMotion } = useMotionPreference();
	const { currentPreference, themeOptions, setTheme } = useTheme();
	const { activeTheme, setLayoutTheme } = useLayoutTheme();
	/** 查询当前主题是否支持指定的设置面板定制项 */
	function isCapabilitySupported(cap) {
		return activeTheme.value.capabilities.customizer?.includes(cap) ?? false;
	}
	const isDrawerOpen = useState("appearance-drawer-open", () => false);
	const contentTransitionPreset = useState("appearance-content-transition-preset", () => DEFAULT_CONTENT_TRANSITION_PRESET);
	const sidebarAnimationPreset = useState("appearance-sidebar-animation-preset", () => DEFAULT_SIDEBAR_ANIMATION_PRESET);
	const colorModeTransitionPreset = useState("appearance-color-mode-transition-preset", () => DEFAULT_COLOR_MODE_TRANSITION_PRESET);
	/** 分页栏滚动自动隐藏（默认关闭） */
	const paginationAutoHide = useState("appearance-pagination-auto-hide", () => false);
	useState("appearance-settings-initialized", () => false);
	useState("appearance-settings-persistence-bound", () => false);
	const t = currentTranslate();
	const themeLabel = computed(() => COLOR_MODE_LABELS[currentPreference.value]);
	const contentTransitionLabel = computed(() => CONTENT_TRANSITION_OPTIONS.find((option) => option.value === contentTransitionPreset.value)?.label ?? t("layout.appearance.fallbackFade"));
	const sidebarAnimationLabel = computed(() => SIDEBAR_ANIMATION_OPTIONS.find((option) => option.value === sidebarAnimationPreset.value)?.label ?? t("layout.appearance.fallbackFade"));
	const colorModeTransitionLabel = computed(() => COLOR_MODE_TRANSITION_OPTIONS.find((option) => option.value === colorModeTransitionPreset.value)?.label ?? t("layout.appearance.colorModeTransition.circle.label"));
	const contentTransitionName = computed(() => {
		if (reducedMotion.value) return "content-none";
		switch (contentTransitionPreset.value) {
			case "soft-slide": return "content-soft";
			case "fade": return "content-fade";
			case "none": return "content-none";
			default: return "content-vertical";
		}
	});
	const contentTransitionDuration = computed(() => {
		if (reducedMotion.value) return 0;
		switch (contentTransitionPreset.value) {
			case "none": return 0;
			case "soft-slide": return 160;
			case "fade": return 140;
			default: return 150;
		}
	});
	/**
	* 右侧栏入场动画类在 SSR 与水合期间直接按默认预设输出；首屏随 SSR 直出的内容带 data-initial
	* 标记而不参与入场动画，因此水合后再从 localStorage 还原预设也不会让已显示的侧栏重新播一遍。
	*/
	const sidebarTransitionName = computed(() => {
		if (reducedMotion.value) return "sidebar-none";
		switch (sidebarAnimationPreset.value) {
			case "scale": return "sidebar-scale";
			case "fade": return "sidebar-fade";
			case "none": return "sidebar-none";
			default: return "sidebar-slide";
		}
	});
	const sidebarAnimationClass = computed(() => {
		if (reducedMotion.value) return "anim-sidebar-none";
		switch (sidebarAnimationPreset.value) {
			case "scale": return "anim-sidebar-scale";
			case "fade": return "anim-sidebar-fade";
			case "none": return "anim-sidebar-none";
			default: return "anim-sidebar-up";
		}
	});
	function openDrawer() {
		isDrawerOpen.value = true;
	}
	function closeDrawer() {
		isDrawerOpen.value = false;
	}
	function toggleDrawer() {
		isDrawerOpen.value = !isDrawerOpen.value;
	}
	function setContentTransitionPreset(preset) {
		contentTransitionPreset.value = preset;
	}
	function setSidebarAnimationPreset(preset) {
		sidebarAnimationPreset.value = preset;
	}
	function setColorModeTransitionPreset(preset) {
		colorModeTransitionPreset.value = preset;
	}
	function togglePaginationAutoHide() {
		paginationAutoHide.value = !paginationAutoHide.value;
	}
	function resetAppearanceSettings() {
		setTheme("system");
		contentTransitionPreset.value = DEFAULT_CONTENT_TRANSITION_PRESET;
		sidebarAnimationPreset.value = DEFAULT_SIDEBAR_ANIMATION_PRESET;
		colorModeTransitionPreset.value = DEFAULT_COLOR_MODE_TRANSITION_PRESET;
		paginationAutoHide.value = false;
		setLayoutTheme(DEFAULT_LAYOUT_THEME_ID);
	}
	return {
		isDrawerOpen,
		isCapabilitySupported,
		themeOptions,
		currentPreference,
		setTheme,
		themeLabel,
		contentTransitionPreset,
		contentTransitionOptions: CONTENT_TRANSITION_OPTIONS,
		contentTransitionLabel,
		contentTransitionName,
		contentTransitionDuration,
		setContentTransitionPreset,
		sidebarAnimationPreset,
		sidebarAnimationOptions: SIDEBAR_ANIMATION_OPTIONS,
		sidebarAnimationLabel,
		sidebarAnimationClass,
		sidebarTransitionName,
		setSidebarAnimationPreset,
		colorModeTransitionPreset,
		colorModeTransitionOptions: COLOR_MODE_TRANSITION_OPTIONS,
		colorModeTransitionLabel,
		setColorModeTransitionPreset,
		paginationAutoHide,
		togglePaginationAutoHide,
		openDrawer,
		closeDrawer,
		toggleDrawer,
		resetAppearanceSettings
	};
}
//#endregion
//#region app/composables/useTabCommandPalette.ts
/**
* @file useTabCommandPalette.ts
* @description 标签页命令面板状态：Cmd/Ctrl+K 打开，全局共享 open/close
* @author TixXin
* @since 2026-04-15
*/
function useTabCommandPalette() {
	const paletteOpen = useState("tab-palette-open", () => false);
	function open() {
		paletteOpen.value = true;
	}
	function close() {
		paletteOpen.value = false;
	}
	function toggle() {
		paletteOpen.value = !paletteOpen.value;
	}
	return {
		paletteOpen,
		open,
		close,
		toggle
	};
}
//#endregion
//#region app/composables/useTabSettings.ts
var DEFAULT_WALLPAPER = { kind: "none" };
var TAB_SETTINGS_DEFAULTS = {
	iconStyle: "default",
	iconSize: 48,
	iconRadius: 12,
	iconOpacity: 1,
	iconGap: 8,
	showIconName: true,
	nameSize: 12,
	nameColor: "",
	gridMaxWidth: 720,
	gridMaxWidthUnit: "px",
	faviconAutoFetch: true,
	faviconProvider: "google",
	viewMode: "grid",
	gridColumns: "auto",
	dragEnabled: true,
	wallpaperIndependent: false,
	wallpaperLight: { ...DEFAULT_WALLPAPER },
	wallpaperDark: { ...DEFAULT_WALLPAPER },
	wallpaperMaskOpacity: 0,
	wallpaperBlur: 0,
	wallpaperNoise: false,
	wallpaperVignette: false,
	searchEngine: "google",
	searchEngineCustomUrl: "",
	commandPaletteEnabled: true,
	showGreeting: true,
	showDate: true,
	showSeconds: false,
	defaultCollapsed: false,
	showCounts: true,
	sidebarRadius: 12,
	sidebarOpacity: 1,
	sidebarBlur: true
};
/** 各 section 对应的设置键，用于「恢复默认」分组 */
var SECTION_KEYS = {
	icon: [
		"iconStyle",
		"iconSize",
		"iconRadius",
		"iconOpacity",
		"iconGap",
		"showIconName",
		"nameSize",
		"nameColor",
		"gridMaxWidth",
		"gridMaxWidthUnit",
		"faviconAutoFetch",
		"faviconProvider"
	],
	view: [
		"viewMode",
		"gridColumns",
		"dragEnabled"
	],
	wallpaper: [
		"wallpaperIndependent",
		"wallpaperLight",
		"wallpaperDark",
		"wallpaperMaskOpacity",
		"wallpaperBlur",
		"wallpaperNoise",
		"wallpaperVignette"
	],
	search: [
		"searchEngine",
		"searchEngineCustomUrl",
		"commandPaletteEnabled"
	],
	time: [
		"showGreeting",
		"showDate",
		"showSeconds"
	],
	sidebar: [
		"defaultCollapsed",
		"showCounts",
		"sidebarRadius",
		"sidebarOpacity",
		"sidebarBlur"
	]
};
function readSettings() {
	return { ...TAB_SETTINGS_DEFAULTS };
}
function useTabSettings() {
	const settings = useState("tab-settings", () => readSettings());
	/** 更新单个设置项，自动持久化 */
	function update(key, value) {
		settings.value = {
			...settings.value,
			[key]: value
		};
		settings.value;
	}
	/** 恢复指定 section 的所有设置项到默认值 */
	function resetSection(section) {
		const keys = SECTION_KEYS[section];
		if (!keys) return;
		const next = { ...settings.value };
		for (const key of keys) next[key] = TAB_SETTINGS_DEFAULTS[key];
		settings.value = next;
	}
	return {
		settings,
		update,
		resetSection
	};
}
//#endregion
//#region app/composables/useKeyboardShortcuts.ts
function useKeyboardShortcuts(search) {
	const route = useRoute();
	useAppearanceSettings();
	const { info } = useToast();
	const { t } = useI18n();
	search ?? inject("searchModal", null);
	useTabCommandPalette();
	useTabSettings();
	const isShortcutHelpOpen = ref(false);
	watch(() => route.path, () => isShortcutHelpOpen.value = false);
	return { isShortcutHelpOpen };
}
//#endregion
//#region app/composables/useAnalytics.ts
/**
* @file useAnalytics.ts
* @description 统计分析 composable，支持 Umami / Plausible 配置注入
* @author TixXin
* @since 2026-04-06
*/
function useAnalytics() {
	if (isPostPreviewPath(useRoute().path)) return;
	const analytics = useRuntimeConfig().public?.analytics ?? {};
	if (!analytics.provider || !analytics.scriptUrl) return;
}
//#endregion
//#region app/utils/pageRequestCancellation.ts
/**
* @file pageRequestCancellation.ts
* @description 页面所有者销毁产生的预期取消，区别于仍活动页面的真实请求失败
* @author TixXin
* @since 2026-09-08
*/
var cancellation = Symbol.for("blog.page-request-cancelled");
var PageRequestCancellation = class extends Error {
	[cancellation] = true;
	constructor() {
		super("页面已离开，停止后续初始化");
		this.name = "PageRequestCancellation";
	}
};
function isPageRequestCancellation(error) {
	return !!error && typeof error === "object" && Reflect.get(error, cancellation) === true;
}
//#endregion
//#region app/app.vue?vue&type=script&setup=true&lang.ts
var app_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "app",
	__ssrInlineRender: true,
	setup(__props) {
		onErrorCaptured((error) => {
			if (isPageRequestCancellation(error)) return false;
		});
		const colorMode = useColorMode();
		watch(() => colorMode.value, () => {}, { flush: "sync" });
		const { settings: siteSettings } = useSiteSettings();
		const route = useRoute();
		const siteUrl = useSiteUrl();
		const { siteCard } = useShareCard();
		const siteTwitter = computed(() => twitterHandle(siteSettings.value.socials));
		const siteDescription = computed(() => siteSettings.value.seoDescription || siteSettings.value.description || void 0);
		const { locale, t } = useI18n();
		const { currentTheme } = useThemeRuntime();
		useHead({
			htmlAttrs: {
				lang: () => locale.value,
				"data-theme": () => currentTheme.value
			},
			titleTemplate: (title) => title && title !== siteSettings.value.name ? `${title} - ${siteSettings.value.name}` : siteSettings.value.name
		});
		useSeoMeta({
			ogSiteName: () => siteSettings.value.name,
			description: () => siteDescription.value,
			ogTitle: () => siteSettings.value.seoTitle || siteSettings.value.name,
			ogDescription: () => siteDescription.value,
			ogType: "website",
			ogLocale: () => isSupportedLocale$1(locale.value) ? OG_LOCALES[locale.value] : void 0,
			ogUrl: () => siteUrl + route.path,
			ogImage: () => siteCard(),
			ogImageAlt: () => siteSettings.value.name,
			twitterCard: "summary_large_image",
			twitterSite: () => siteTwitter.value,
			twitterCreator: () => siteTwitter.value,
			robots: () => siteRobotsDirective(siteSettings.value)
		});
		useHead(() => {
			const site = siteSettings.value.name;
			return {
				link: [
					{
						key: "canonical",
						rel: "canonical",
						href: siteUrl + route.path
					},
					{
						rel: "icon",
						href: "/favicon.ico",
						sizes: "48x48"
					},
					{
						rel: "icon",
						href: "/icon.svg",
						type: "image/svg+xml"
					},
					{
						rel: "apple-touch-icon",
						href: "/apple-touch-icon.png"
					},
					{
						rel: "manifest",
						href: "/site.webmanifest"
					},
					{
						rel: "alternate",
						type: "application/rss+xml",
						title: t("common.feed.rss", { site }),
						href: "/rss.xml"
					},
					{
						rel: "alternate",
						type: "application/atom+xml",
						title: t("common.feed.atom", { site }),
						href: "/atom.xml"
					},
					{
						rel: "alternate",
						type: "application/feed+json",
						title: t("common.feed.jsonFeed", { site }),
						href: "/feed.json"
					},
					{
						rel: "alternate",
						type: "application/rss+xml",
						title: t("common.feed.flashRss", { site }),
						href: "/flash.xml"
					},
					{
						rel: "alternate",
						type: "application/rss+xml",
						title: t("common.feed.momentsRss", { site }),
						href: "/moments.xml"
					}
				],
				meta: [{
					key: "theme-color-light",
					name: "theme-color",
					media: "(prefers-color-scheme: light)",
					content: "#ebeff4"
				}, {
					key: "theme-color-dark",
					name: "theme-color",
					media: "(prefers-color-scheme: dark)",
					content: "#23272f"
				}]
			};
		});
		const isSearchOpen = ref(false);
		const searchController = { open: () => isSearchOpen.value = true };
		provide("searchModal", searchController);
		useKeyboardShortcuts(searchController);
		useAnalytics();
		const { isLoading, isThemeSwitchLoading} = useAppLoading();
		return (_ctx, _push, _parent, _attrs) => {
			const _component_Icon = components_default;
			const _component_CommonAppLoadingTopBar = AppLoadingTopBar_default;
			const _component_CommonAppLoadingScreen = AppLoadingScreen_default;
			const _component_NuxtRouteAnnouncer = ServerPlaceholder;
			const _component_NuxtLayout = nuxt_layout_default;
			const _component_ClientOnly = ClientOnly;
			_push(`<!--[--><span hidden aria-hidden="true">`);
			_push(ssrRenderComponent(_component_Icon, {
				name: "lucide:external-link",
				mode: "css"
			}, null, _parent));
			_push(`</span>`);
			_push(ssrRenderComponent(_component_CommonAppLoadingTopBar, null, null, _parent));
			_push(ssrRenderComponent(_component_CommonAppLoadingScreen, { visible: unref(isLoading) }, null, _parent));
			_push(ssrRenderComponent(_component_CommonAppLoadingScreen, {
				visible: unref(isThemeSwitchLoading),
				"force-visible": ""
			}, null, _parent));
			_push(ssrRenderComponent(_component_NuxtRouteAnnouncer, null, null, _parent));
			_push(ssrRenderComponent(_component_NuxtLayout, null, null, _parent));
			_push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
			_push(`<!--]-->`);
		};
	}
});
//#endregion
//#region app/app.vue
var _sfc_setup$7 = app_vue_vue_type_script_setup_true_lang_default.setup;
app_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("app.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var app_default = app_vue_vue_type_script_setup_true_lang_default;
//#endregion
//#region app/components/common/StateBlock.vue?vue&type=script&setup=true&lang.ts
var StateBlock_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StateBlock",
	__ssrInlineRender: true,
	props: {
		icon: {},
		title: {},
		description: { default: void 0 },
		statusCode: { default: void 0 },
		actionLabel: { default: void 0 },
		actionHref: { default: void 0 },
		level: { default: 2 }
	},
	emits: ["action"],
	setup(__props, { emit: __emit }) {
		return (_ctx, _push, _parent, _attrs) => {
			const _component_Icon = components_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "state-block" }, _attrs))} data-v-1d6831f8><div class="state-block__icon-wrap" data-v-1d6831f8>`);
			_push(ssrRenderComponent(_component_Icon, {
				name: __props.icon,
				size: "48",
				class: "state-block__icon"
			}, null, _parent));
			_push(`</div>`);
			ssrRenderVNode(_push, createVNode(resolveDynamicComponent(`h${__props.level}`), { class: "state-block__title" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(__props.title)}`);
					else return [createTextVNode(toDisplayString(__props.title), 1)];
				}),
				_: 1
			}), _parent);
			if (__props.description) _push(`<p class="state-block__desc" data-v-1d6831f8>${ssrInterpolate(__props.description)}</p>`);
			else _push(`<!---->`);
			if (__props.statusCode) _push(`<span class="state-block__code" data-v-1d6831f8>${ssrInterpolate(__props.statusCode)}</span>`);
			else _push(`<!---->`);
			if (__props.actionLabel && __props.actionHref) {
				_push(`<a${ssrRenderAttr("href", __props.actionHref)} class="state-block__action" data-v-1d6831f8>`);
				_push(ssrRenderComponent(_component_Icon, {
					name: "lucide:arrow-left",
					size: "14"
				}, null, _parent));
				_push(` ${ssrInterpolate(__props.actionLabel)}</a>`);
			} else if (__props.actionLabel) {
				_push(`<button type="button" class="state-block__action" data-v-1d6831f8>`);
				_push(ssrRenderComponent(_component_Icon, {
					name: "lucide:arrow-left",
					size: "14"
				}, null, _parent));
				_push(` ${ssrInterpolate(__props.actionLabel)}</button>`);
			} else _push(`<!---->`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/common/StateBlock.vue
var _sfc_setup$6 = StateBlock_vue_vue_type_script_setup_true_lang_default.setup;
StateBlock_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/StateBlock.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var StateBlock_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(StateBlock_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1d6831f8"]]), { __name: "CommonStateBlock" });
//#endregion
//#region app/components/common/SearchBox.vue?vue&type=script&setup=true&lang.ts
var SearchBox_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SearchBox",
	__ssrInlineRender: true,
	props: {
		modelValue: { default: "" },
		placeholder: { default: void 0 },
		label: { default: "" },
		disabled: {
			type: Boolean,
			default: false
		},
		readonly: {
			type: Boolean,
			default: false
		}
	},
	emits: ["update:modelValue", "click"],
	setup(__props) {
		const hydrated = ref(false);
		const props = __props;
		const { t } = useI18n();
		/** 未传占位文案时使用跟随界面语言的缺省值 */
		const placeholderText = computed(() => props.placeholder ?? t("layout.searchBox.placeholder"));
		return (_ctx, _push, _parent, _attrs) => {
			const _component_Icon = components_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: ["search-box", { "is-disabled": __props.disabled }] }, _attrs))} data-v-ff96aeb2>`);
			_push(ssrRenderComponent(_component_Icon, {
				name: "lucide:search",
				size: "14",
				class: "search-box__icon"
			}, null, _parent));
			if (__props.readonly) _push(`<button type="button" class="search-box__input is-readonly"${ssrIncludeBooleanAttr(__props.disabled || !unref(hydrated)) ? " disabled" : ""}${ssrRenderAttr("aria-label", __props.label || unref(placeholderText))} aria-haspopup="dialog" data-focus-key="site-search" data-v-ff96aeb2>${ssrInterpolate(__props.disabled ? _ctx.$t("layout.searchBox.comingSoon") : unref(placeholderText))}</button>`);
			else _push(`<input type="text"${ssrRenderAttr("aria-label", __props.label || unref(placeholderText))}${ssrRenderAttr("placeholder", __props.disabled ? _ctx.$t("layout.searchBox.comingSoon") : unref(placeholderText))}${ssrRenderAttr("value", __props.modelValue)}${ssrIncludeBooleanAttr(__props.disabled || !unref(hydrated)) ? " disabled" : ""} class="${ssrRenderClass([{ "is-readonly": __props.readonly }, "search-box__input"])}" data-v-ff96aeb2>`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/common/SearchBox.vue
var _sfc_setup$5 = SearchBox_vue_vue_type_script_setup_true_lang_default.setup;
SearchBox_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/SearchBox.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var SearchBox_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(SearchBox_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ff96aeb2"]]), { __name: "CommonSearchBox" });
//#endregion
//#region ../../../node_modules/.pnpm/@nuxt+image@2.1.0_@types+node@25.9.8_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rol_f2kb6b6lnbwbgyfttmck7672ci/node_modules/@nuxt/image/dist/runtime/utils/meta.js
async function imageMeta(_ctx, url) {
	return await _imageMeta(url).catch((err) => {
		console.error("Failed to get image meta for " + url, err + "");
		return {
			width: 0,
			height: 0,
			ratio: 0
		};
	});
}
async function _imageMeta(url) {
	{
		const metadata = (await import('../build/dist-C_x6KTI0.mjs').then((r) => r.imageMeta))(await fetch(url).then((res) => res.buffer()));
		if (!metadata) throw new Error(`No metadata could be extracted from the image \`${url}\`.`);
		const { width, height } = metadata;
		return {
			width,
			height,
			ratio: width && height ? width / height : void 0
		};
	}
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxt+image@2.1.0_@types+node@25.9.8_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rol_f2kb6b6lnbwbgyfttmck7672ci/node_modules/@nuxt/image/dist/runtime/utils/index.js
function createMapper(map) {
	return ((key) => key !== void 0 ? map[key] || key : map.missingValue);
}
function createOperationsGenerator(config = {}) {
	const formatter = config.formatter;
	const keyMap = config.keyMap && typeof config.keyMap !== "function" ? createMapper(config.keyMap) : config.keyMap;
	const map = {};
	for (const key in config.valueMap) {
		const valueKey = key;
		const value = config.valueMap[valueKey];
		map[valueKey] = typeof value === "object" ? createMapper(value) : value;
	}
	return (modifiers) => {
		const operations = [];
		for (const _key in modifiers) {
			const key = _key;
			if (typeof modifiers[key] === "undefined") continue;
			const value = typeof map[key] === "function" ? map[key](modifiers[key]) : modifiers[key];
			operations.push([keyMap ? keyMap(key) : key, value]);
		}
		if (formatter) return operations.map((entry) => formatter(...entry)).join(config.joinWith ?? "&");
		return new URLSearchParams(operations).toString();
	};
}
function parseDensities(input = "") {
	if (input === void 0 || !input.length) return [];
	const densities = /* @__PURE__ */ new Set();
	for (const density of input.split(" ")) {
		const d = Number.parseInt(density.replace("x", ""));
		if (d) densities.add(d);
	}
	return Array.from(densities);
}
function checkDensities(densities) {
	if (densities.length === 0) throw new Error("`densities` must not be empty, configure to `1` to render regular size only (DPR 1.0)");
}
function parseSize(input = "") {
	if (typeof input === "number") return input;
	if (typeof input === "string") {
		if (input.replace("px", "").match(/^\d+$/g)) return Number.parseInt(input, 10);
	}
}
function parseSizes(input) {
	const sizes = {};
	if (typeof input === "string") for (const entry of input.split(/[\s,]+/).filter((e) => e)) {
		const s = entry.split(":");
		if (s.length !== 2) sizes["1px"] = s[0].trim();
		else sizes[s[0].trim()] = s[1].trim();
	}
	else Object.assign(sizes, input);
	return sizes;
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxt+image@2.1.0_@types+node@25.9.8_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rol_f2kb6b6lnbwbgyfttmck7672ci/node_modules/@nuxt/image/dist/runtime/image.js
function createImage(globalOptions) {
	const ctx = { options: globalOptions };
	const getImage = (input, options = {}) => {
		const image = resolveImage(ctx, input, options);
		return image;
	};
	const $img = ((input, modifiers, options) => getImage(input, defu({ modifiers }, options)).url);
	for (const presetName in globalOptions.presets) $img[presetName] = ((source, modifiers, options) => $img(source, modifiers, {
		...globalOptions.presets[presetName],
		...options
	}));
	$img.options = globalOptions;
	$img.getImage = getImage;
	$img.getMeta = ((input, options) => getMeta(ctx, input, options));
	$img.getSizes = ((input, options) => getSizes(ctx, input, options));
	ctx.$img = $img;
	return $img;
}
async function getMeta(ctx, input, options) {
	const image = resolveImage(ctx, input, { ...options });
	if (typeof image.getMeta === "function") return await image.getMeta();
	else return await imageMeta(ctx, image.url);
}
function resolveImage(ctx, input, options) {
	if (input && typeof input !== "string") throw new TypeError(`input must be a string (received ${typeof input}: ${JSON.stringify(input)})`);
	if (!input || input.startsWith("data:")) return { url: input };
	const { setup, defaults } = getProvider(ctx, options.provider || ctx.options.provider);
	const provider = setup();
	const preset = getPreset(ctx, options.preset);
	input = hasProtocol(input) ? input : withLeadingSlash(input);
	if (!provider.supportsAlias) {
		for (const base in ctx.options.alias) if (input.startsWith(base)) {
			const alias = ctx.options.alias[base];
			if (alias) input = joinURL(alias, input.slice(base.length));
		}
	}
	if (provider.validateDomains && hasProtocol(input)) {
		const inputHost = parseURL(input).host;
		if (!ctx.options.domains.find((d) => d === inputHost)) return { url: input };
	}
	const _options = defu(options, preset, defaults);
	const resolvedOptions = {
		..._options,
		modifiers: {
			..._options.modifiers,
			width: _options.modifiers?.width ? parseSize(_options.modifiers.width) : void 0,
			height: _options.modifiers?.height ? parseSize(_options.modifiers.height) : void 0
		}
	};
	const image = provider.getImage(input, resolvedOptions, ctx);
	image.format ||= resolvedOptions.modifiers.format || "";
	return image;
}
function getProvider(ctx, name) {
	const provider = ctx.options.providers[name];
	if (!provider) throw new Error("Unknown provider: " + name);
	return provider;
}
function getPreset(ctx, name) {
	if (!name) return {};
	if (!ctx.options.presets[name]) throw new Error("Unknown preset: " + name);
	return ctx.options.presets[name];
}
function getSizes(ctx, input, opts) {
	const preset = getPreset(ctx, opts.preset);
	const merged = defu(opts, preset);
	const width = parseSize(merged.modifiers?.width);
	const height = parseSize(merged.modifiers?.height);
	const sizes = merged.sizes ? parseSizes(merged.sizes) : {};
	const _densities = merged.densities?.trim();
	const densities = _densities ? parseDensities(_densities) : ctx.options.densities;
	checkDensities(densities);
	const hwRatio = width && height ? height / width : 0;
	const sizeVariants = [];
	const srcsetVariants = [];
	if (Object.keys(sizes).length >= 1) {
		for (const key in sizes) {
			const variant = getSizesVariant(key, String(sizes[key]), height, hwRatio, ctx);
			if (variant === void 0) continue;
			sizeVariants.push({
				size: variant.size,
				screenMaxWidth: variant.screenMaxWidth,
				media: `(max-width: ${variant.screenMaxWidth - 1}px)`
			});
			for (const density of densities) srcsetVariants.push({
				width: variant._cWidth * density,
				src: getVariantSrc(ctx, input, opts, variant, density)
			});
		}
		finaliseSizeVariants(sizeVariants);
	} else for (const density of densities) {
		const key = Object.keys(sizes)[0];
		let variant = key ? getSizesVariant(key, String(sizes[key]), height, hwRatio, ctx) : void 0;
		if (variant === void 0) variant = {
			size: "",
			screenMaxWidth: 0,
			_cWidth: opts.modifiers?.width,
			_cHeight: opts.modifiers?.height
		};
		srcsetVariants.push({
			width: density,
			src: getVariantSrc(ctx, input, opts, variant, density)
		});
	}
	finaliseSrcsetVariants(srcsetVariants);
	const defaultVariant = srcsetVariants[srcsetVariants.length - 1];
	const sizesVal = sizeVariants.length ? sizeVariants.map((v) => `${v.media ? v.media + " " : ""}${v.size}`).join(", ") : void 0;
	const suffix = sizesVal ? "w" : "x";
	return {
		sizes: sizesVal,
		srcset: srcsetVariants.map((v) => `${v.src} ${v.width}${suffix}`).join(", "),
		src: defaultVariant?.src
	};
}
function getSizesVariant(key, size, height, hwRatio, ctx) {
	const screenMaxWidth = ctx.options.screens && ctx.options.screens[key] || Number.parseInt(key);
	const isFluid = size.endsWith("vw");
	if (!isFluid && /^\d+$/.test(size)) size = size + "px";
	if (!isFluid && !size.endsWith("px")) return;
	let _cWidth = Number.parseInt(size);
	if (!screenMaxWidth || !_cWidth) return;
	if (isFluid) _cWidth = Math.round(_cWidth / 100 * screenMaxWidth);
	const _cHeight = hwRatio ? Math.round(_cWidth * hwRatio) : height;
	return {
		size,
		screenMaxWidth,
		_cWidth,
		_cHeight
	};
}
function getVariantSrc(ctx, input, opts, variant, density) {
	return ctx.$img(input, {
		...opts.modifiers,
		width: variant._cWidth ? variant._cWidth * density : void 0,
		height: variant._cHeight ? variant._cHeight * density : void 0
	}, opts);
}
function finaliseSizeVariants(sizeVariants) {
	sizeVariants.sort((v1, v2) => v1.screenMaxWidth - v2.screenMaxWidth);
	let previousMedia = null;
	for (let i = sizeVariants.length - 1; i >= 0; i--) {
		const sizeVariant = sizeVariants[i];
		if (sizeVariant.media === previousMedia) sizeVariants.splice(i, 1);
		previousMedia = sizeVariant.media;
	}
	for (let i = 0; i < sizeVariants.length; i++) sizeVariants[i].media = sizeVariants[i + 1]?.media || "";
}
function finaliseSrcsetVariants(srcsetVariants) {
	srcsetVariants.sort((v1, v2) => v1.width - v2.width);
	let previousWidth = null;
	for (let i = srcsetVariants.length - 1; i >= 0; i--) {
		const sizeVariant = srcsetVariants[i];
		if (sizeVariant.width === previousWidth) srcsetVariants.splice(i, 1);
		previousWidth = sizeVariant.width;
	}
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxt+image@2.1.0_@types+node@25.9.8_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rol_f2kb6b6lnbwbgyfttmck7672ci/node_modules/@nuxt/image/dist/runtime/utils/provider.js
function defineProvider(setup) {
	let result;
	return () => {
		if (result) return result;
		result = typeof setup === "function" ? setup() : setup;
		return result;
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@nuxt+image@2.1.0_@types+node@25.9.8_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rol_f2kb6b6lnbwbgyfttmck7672ci/node_modules/@nuxt/image/dist/runtime/providers/ipx.js
var operationsGenerator = createOperationsGenerator({
	keyMap: {
		format: "f",
		width: "w",
		height: "h",
		resize: "s",
		quality: "q",
		background: "b",
		position: "pos"
	},
	formatter: (key, val) => encodeParam(key) + "_" + encodeParam(val.toString())
});
var ipx_default = defineProvider({
	validateDomains: true,
	supportsAlias: true,
	getImage: (src, { modifiers, baseURL }, ctx) => {
		if (modifiers.width && modifiers.height) {
			modifiers.resize = `${modifiers.width}x${modifiers.height}`;
			delete modifiers.width;
			delete modifiers.height;
		}
		const params = operationsGenerator(modifiers) || "_";
		if (!baseURL) baseURL = joinURL(ctx.options.nuxt.baseURL, "/_ipx");
		return { url: joinURL(baseURL, params, encodePath(src)) };
	}
});
//#endregion
//#region virtual:nuxt:.nuxt-production%2Fimage-options.mjs
var imageOptions = {
	screens: {
		"sm": 640,
		"md": 768,
		"lg": 1024,
		"xl": 1280,
		"2xl": 1536
	},
	presets: {},
	domains: [],
	alias: {},
	densities: [1, 2],
	format: ["webp"],
	quality: void 0,
	/** @type {"ipx"} */
	provider: "ipx",
	providers: { ["ipx"]: {
		setup: ipx_default,
		defaults: {}
	} }
};
//#endregion
//#region ../../../node_modules/.pnpm/@nuxt+image@2.1.0_@types+node@25.9.8_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rol_f2kb6b6lnbwbgyfttmck7672ci/node_modules/@nuxt/image/dist/runtime/composables.js
var useImage = (event) => {
	const config = useRuntimeConfig();
	const nuxtApp = useNuxtApp();
	return nuxtApp.$img || nuxtApp._img || (nuxtApp._img = createImage({
		...imageOptions,
		event: nuxtApp.ssrContext?.event,
		nuxt: { baseURL: config.app.baseURL },
		runtimeConfig: config
	}));
};
//#endregion
//#region ../../../node_modules/.pnpm/@nuxt+image@2.1.0_@types+node@25.9.8_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rol_f2kb6b6lnbwbgyfttmck7672ci/node_modules/@nuxt/image/dist/runtime/utils/props.js
var useImageProps = (props) => {
	const $img = useImage();
	return {
		providerOptions: computed(() => ({
			provider: props.provider,
			preset: props.preset
		})),
		normalizedAttrs: computed(() => ({
			width: parseSize(props.width),
			height: parseSize(props.height),
			crossorigin: props.crossorigin === true ? "anonymous" : props.crossorigin || void 0,
			nonce: props.nonce
		})),
		imageModifiers: computed(() => {
			return {
				...props.modifiers,
				width: props.width,
				height: props.height,
				format: props.format,
				quality: props.quality || $img.options.quality,
				background: props.background,
				fit: props.fit
			};
		})
	};
};
//#endregion
//#region ../../../node_modules/.pnpm/@nuxt+image@2.1.0_@types+node@25.9.8_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rol_f2kb6b6lnbwbgyfttmck7672ci/node_modules/@nuxt/image/dist/runtime/components/NuxtImg.vue
var _sfc_main$1 = {
	__name: "NuxtImg",
	__ssrInlineRender: true,
	props: {
		custom: {
			type: Boolean,
			required: false
		},
		placeholder: {
			type: [
				Boolean,
				String,
				Number,
				Array
			],
			required: false
		},
		placeholderClass: {
			type: String,
			required: false
		},
		src: {
			type: String,
			required: false
		},
		format: {
			type: String,
			required: false
		},
		quality: {
			type: [String, Number],
			required: false
		},
		background: {
			type: String,
			required: false
		},
		fit: {
			type: String,
			required: false
		},
		modifiers: {
			type: Object,
			required: false
		},
		preset: {
			type: String,
			required: false
		},
		provider: {
			type: null,
			required: false
		},
		sizes: {
			type: [String, Object],
			required: false
		},
		densities: {
			type: String,
			required: false
		},
		preload: {
			type: [Boolean, Object],
			required: false
		},
		width: {
			type: [String, Number],
			required: false
		},
		height: {
			type: [String, Number],
			required: false
		},
		crossorigin: {
			type: [String, Boolean],
			required: false
		},
		nonce: {
			type: String,
			required: false
		}
	},
	emits: ["load", "error"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const $img = useImage();
		const { providerOptions, normalizedAttrs, imageModifiers } = useImageProps(props);
		const sizes = computed(() => $img.getSizes(props.src, {
			...providerOptions.value,
			sizes: props.sizes,
			densities: props.densities,
			modifiers: imageModifiers.value
		}));
		const placeholderLoaded = ref(false);
		const attrs = useAttrs();
		const imgAttrs = computed(() => ({
			...normalizedAttrs.value,
			"data-nuxt-img": "",
			...!props.placeholder || placeholderLoaded.value ? {
				sizes: sizes.value.sizes,
				srcset: sizes.value.srcset
			} : {},
			onerror: "this.setAttribute('data-error', 1)",
			...attrs
		}));
		const placeholder = computed(() => {
			if (placeholderLoaded.value) return false;
			const placeholder2 = props.placeholder === "" ? [10, 10] : props.placeholder;
			if (!placeholder2) return false;
			if (typeof placeholder2 === "string") return placeholder2;
			const [width = 10, height = width, quality = 50, blur = 3] = Array.isArray(placeholder2) ? placeholder2 : typeof placeholder2 === "number" ? [placeholder2] : [];
			return $img(props.src, {
				...imageModifiers.value,
				width,
				height,
				quality,
				blur
			}, providerOptions.value);
		});
		const mainSrc = computed(() => props.sizes ? sizes.value.src : $img(props.src, imageModifiers.value, providerOptions.value));
		const src = computed(() => placeholder.value || mainSrc.value);
		if (props.preload) {
			const isResponsive = sizes.value.srcset.includes("x, ") || !!sizes.value.sizes;
			useHead({ link: [{
				rel: "preload",
				as: "image",
				nonce: props.nonce,
				crossorigin: normalizedAttrs.value.crossorigin,
				href: isResponsive ? sizes.value.src : src.value,
				...sizes.value.sizes && { imagesizes: sizes.value.sizes },
				...isResponsive && { imagesrcset: sizes.value.srcset },
				...typeof props.preload !== "boolean" && props.preload.fetchPriority ? { fetchpriority: props.preload.fetchPriority } : {}
			}] });
		}
		useNuxtApp().isHydrating;
		const imgEl = useTemplateRef("imgEl");
		__expose({ imgEl });
		return (_ctx, _push, _parent, _attrs) => {
			if (!__props.custom) _push(`<img${ssrRenderAttrs(mergeProps({
				ref_key: "imgEl",
				ref: imgEl,
				class: placeholder.value ? __props.placeholderClass : void 0
			}, imgAttrs.value, { src: src.value }, _attrs))}>`);
			else ssrRenderSlot(_ctx.$slots, "default", {
				imgAttrs: imgAttrs.value,
				isLoaded: placeholderLoaded.value,
				src: src.value
			}, null, _push, _parent);
		};
	}
};
var _sfc_setup$4 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../node_modules/.pnpm/@nuxt+image@2.1.0_@types+node@25.9.8_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rol_f2kb6b6lnbwbgyfttmck7672ci/node_modules/@nuxt/image/dist/runtime/components/NuxtImg.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
//#endregion
//#region app/components/common/ContentImage.vue?vue&type=script&setup=true&lang.ts
var ContentImage_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "ContentImage",
	__ssrInlineRender: true,
	props: {
		src: { default: "" },
		alt: { default: "" },
		priority: {
			type: Boolean,
			default: false
		},
		native: {
			type: Boolean,
			default: false
		},
		compact: {
			type: Boolean,
			default: false
		}
	},
	emits: [
		"load",
		"error",
		"state"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const attrs = useAttrs();
		const { image, state, attempt, loaded, failed, retry } = useImageState(() => props.src);
		const imageNode = shallowRef(null);
		const failure = shallowRef(null);
		const reservedStyle = ref({});
		const measuredCompact = ref(false);
		const hasRetried = ref(false);
		let restoreFocus = false;
		watch(imageNode, (node, _previous, onCleanup) => {
			const element = node instanceof HTMLImageElement ? node : node?.$el instanceof HTMLImageElement ? node.$el : null;
			image.value = element;
			if (!element) return;
			if (state.value !== "error") rememberSize(false);
			const observer = new ResizeObserver(() => {
				if (state.value !== "error" && image.value === element) rememberSize(false);
			});
			observer.observe(element);
			onCleanup(() => observer.disconnect());
		}, { flush: "post" });
		function rememberSize(allowFallback = true) {
			const node = image.value;
			if (!node) return;
			const rect = node.getBoundingClientRect();
			if (!allowFallback && !(node.offsetWidth || rect.width) && !(node.offsetHeight || rect.height)) return;
			const width = node.offsetWidth || rect.width || Number(attrs.width) || 240;
			const height = node.offsetHeight || rect.height || Number(attrs.height) || width / 1.5;
			reservedStyle.value = {
				width: `${width}px`,
				height: `${height}px`,
				maxWidth: "100%",
				boxSizing: "border-box"
			};
			measuredCompact.value = width < 80 || height < 70;
		}
		function onLoad(event) {
			if (event.target !== image.value) return;
			rememberSize();
			loaded(event);
			emit("load", event);
		}
		function onError(event) {
			if (typeof event !== "string" && event.target !== image.value) return;
			if (!reservedStyle.value.width) rememberSize();
			failed(typeof event === "string" ? void 0 : event);
			emit("error", typeof event === "string" ? new Event("error") : event);
		}
		watch(state, (value) => {
			if (value === "error" && !reservedStyle.value.width) rememberSize();
			emit("state", value);
		}, {
			immediate: true,
			flush: "sync"
		});
		watch(state, async (value) => {
			if (!restoreFocus) return;
			const source = props.src;
			await nextTick();
			if (!restoreFocus || props.src !== source || state.value !== value) return;
			const target = value === "error" ? failure.value?.$el?.querySelector("button") : image.value;
			if (!(target instanceof HTMLElement)) return;
			if ((void 0).activeElement !== (void 0).body && (void 0).activeElement !== image.value) {
				restoreFocus = false;
				return;
			}
			if (target instanceof HTMLImageElement) target.tabIndex = -1;
			target.focus({ preventScroll: true });
			if (value === "ready" || value === "error") restoreFocus = false;
		}, { flush: "post" });
		watch(() => props.src, () => {
			reservedStyle.value = {};
			hasRetried.value = false;
			restoreFocus = false;
		}, { flush: "sync" });
		function retryImage() {
			restoreFocus = true;
			hasRetried.value = true;
			retry();
		}
		const pendingStyle = computed(() => {
			if (state.value !== "loading") return void 0;
			if (hasRetried.value) return reservedStyle.value;
			if (props.native && !attrs.width && !attrs.height) return {
				width: "240px",
				maxWidth: "100%",
				height: "auto",
				aspectRatio: "3 / 2"
			};
		});
		const loading = computed(() => props.priority || hasRetried.value ? "eager" : attrs.loading);
		const managed = computed(() => props.src.includes("/api/v1/media/"));
		const srcset = computed(() => props.native && attrs.srcset ? String(attrs.srcset) : attrs.sizes ? managedImageSrcset(props.src) : void 0);
		const NUXT_IMG_ONLY = /* @__PURE__ */ new Set([
			"format",
			"quality",
			"fit",
			"modifiers",
			"preset",
			"provider",
			"densities",
			"placeholder"
		]);
		const nativeAttrs = computed(() => Object.fromEntries(Object.entries(attrs).filter(([key]) => !NUXT_IMG_ONLY.has(key))));
		const fallbackAttrs = computed(() => ({
			class: attrs.class,
			id: typeof attrs.id === "string" ? attrs.id : void 0
		}));
		return (_ctx, _push, _parent, _attrs) => {
			const _component_CommonImageFailure = ImageFailure_default;
			const _component_NuxtImg = _sfc_main$1;
			if (unref(state) === "error") {
				_push(`<span${ssrRenderAttrs(mergeProps(unref(fallbackAttrs), {
					class: "content-image-failure",
					style: [unref(attrs).style, unref(reservedStyle)]
				}, _attrs))} data-v-e018df38>`);
				_push(ssrRenderComponent(_component_CommonImageFailure, {
					ref_key: "failure",
					ref: failure,
					alt: __props.alt,
					compact: props.compact || unref(measuredCompact),
					onRetry: retryImage
				}, null, _parent));
				_push(`</span>`);
			} else if (__props.native || unref(managed)) _push(`<img${ssrRenderAttrs(mergeProps({
				key: unref(attempt),
				ref_key: "imageNode",
				ref: imageNode
			}, unref(nativeAttrs), {
				style: [unref(attrs).style, unref(pendingStyle)],
				loading: unref(loading),
				fetchpriority: __props.priority ? "high" : void 0,
				srcset: unref(srcset),
				src: __props.src,
				alt: __props.alt
			}, _attrs))} data-v-e018df38>`);
			else _push(ssrRenderComponent(_component_NuxtImg, mergeProps({
				key: unref(attempt),
				ref_key: "imageNode",
				ref: imageNode
			}, _ctx.$attrs, {
				style: [unref(attrs).style, unref(pendingStyle)],
				loading: unref(loading),
				fetchpriority: __props.priority ? "high" : void 0,
				src: __props.src,
				alt: __props.alt,
				onLoad,
				onError
			}, _attrs), null, _parent));
		};
	}
});
//#endregion
//#region app/components/common/ContentImage.vue
var _sfc_setup$3 = ContentImage_vue_vue_type_script_setup_true_lang_default.setup;
ContentImage_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/ContentImage.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var ContentImage_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(ContentImage_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e018df38"]]), { __name: "CommonContentImage" });
//#endregion
//#region app/composables/useSiteTimeZone.ts
/**
* @file useSiteTimeZone.ts
* @description 当前站点时区（来自站点资料，SSR 与浏览器共享）；资料缺失或旧接口未返回时按 Asia/Shanghai。
*/
function useSiteTimeZone() {
	const { settings } = useSiteSettings();
	return computed(() => settings.value.timeZone || "Asia/Shanghai");
}
//#endregion
//#region app/utils/articlePath.ts
/**
* @file articlePath.ts
* @description 公开文章地址的单一生成规则，保留数字 ID 作为兼容后备。
*/
function articlePath(post) {
	return `/articles/${encodeURIComponent(post.slug || String(post.id))}`;
}
//#endregion
//#region ../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/render-list.js
function bound(source) {
	if (typeof source === "number" && source > 1e4 && tryUseNuxtApp()?.ssrContext?.islandContext) return vforBound(source);
	return source;
}
/**
* `renderList` from `vue`, with numeric sources clamped to `MAX_VFOR_LENGTH`
* while rendering a server component or island.
*
* @internal
*/
var renderList$1 = ((source, ...rest) => renderList(bound(source), ...rest));
/**
* `ssrRenderList` from `vue/server-renderer`, with numeric sources clamped to
* `MAX_VFOR_LENGTH` while rendering a server component or island.
*
* @internal
*/
function ssrRenderList$1(source, renderItem) {
	ssrRenderList(bound(source), renderItem);
}
//#endregion
//#region app/composables/useRelativeDate.ts
/**
* @file useRelativeDate.ts
* @description 日期相对时间格式化工具，7 天内显示相对时间，否则显示完整日期；文案取自 common 字典。
*   传入站点时区时，“今天”与日期都按站点时区计算（与归档、日历一致，SSR 与浏览器结果相同）；不传时按本机时区。
* @author TixXin
* @since 2026-03-21
*/
function parseCalendarDate(dateStr) {
	const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
	const target = dateOnly ? new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3])) : new Date(dateStr);
	if (!Number.isFinite(target.getTime())) return null;
	if (dateOnly && (target.getFullYear() !== Number(dateOnly[1]) || target.getMonth() + 1 !== Number(dateOnly[2]) || target.getDate() !== Number(dateOnly[3]))) return null;
	return target;
}
function calendarLabel(target) {
	return `${target.getFullYear()}-${String(target.getMonth() + 1).padStart(2, "0")}-${String(target.getDate()).padStart(2, "0")}`;
}
/** 站点时区下的日期键；纯日期须是真实存在的公历日，非法输入返回空串 */
function siteCalendarKey(dateStr, timeZone) {
	const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
	if (dateOnly) {
		const date = new Date(Date.UTC(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3])));
		return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === dateStr ? dateStr : "";
	}
	return siteDayKey(dateStr, timeZone);
}
/** 带时区的时间按站点时区（未传时按本地）日历显示；纯日期保留日历含义，非法输入不显示原始技术字符串。 */
function formatCalendarDate(dateStr, t = currentTranslate(), timeZone) {
	if (timeZone) return siteCalendarKey(dateStr, timeZone) || t("common.date.unknown");
	const target = parseCalendarDate(dateStr);
	return target ? calendarLabel(target) : t("common.date.unknown");
}
/**
* 将日期字符串格式化为相对时间或完整日期（以中文为例，英文见 common 字典）
* - 今天 -> "发布于今天"
* - 昨天 -> "发布于昨天"
* - 2~7 天内 -> "发布于x天前"
* - 其他 -> "发布于 xxxx-xx-xx"
*/
function formatRelativeDate(dateStr, t = currentTranslate(), timeZone) {
	if (timeZone) return relativeSiteDate(dateStr, t, timeZone);
	const target = parseCalendarDate(dateStr);
	if (!target) return t("common.date.publishedUnknown");
	const now = /* @__PURE__ */ new Date();
	const targetDay = new Date(target.getFullYear(), target.getMonth(), target.getDate());
	const diffMs = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() - targetDay.getTime();
	const diffDays = Math.round(diffMs / 864e5);
	if (diffDays === 0) return t("common.date.publishedToday");
	if (diffDays === 1) return t("common.date.publishedYesterday");
	if (diffDays >= 2 && diffDays <= 7) return t("common.date.publishedDaysAgo", { days: diffDays });
	return t("common.date.publishedOn", { date: calendarLabel(target) });
}
/** 按站点时区计算相对天数，文案规则与本地版本相同 */
function relativeSiteDate(dateStr, t, timeZone) {
	const day = siteCalendarKey(dateStr, timeZone);
	if (!day) return t("common.date.publishedUnknown");
	const diffDays = dayKeyDiff(siteDayKey(Date.now(), timeZone), day);
	if (diffDays === 0) return t("common.date.publishedToday");
	if (diffDays === 1) return t("common.date.publishedYesterday");
	if (diffDays >= 2 && diffDays <= 7) return t("common.date.publishedDaysAgo", { days: diffDays });
	return t("common.date.publishedOn", { date: day });
}
//#endregion
//#region app/components/blog/RecentPosts.vue?vue&type=script&setup=true&lang.ts
var RecentPosts_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "RecentPosts",
	__ssrInlineRender: true,
	props: { posts: {} },
	setup(__props) {
		const timeZone = useSiteTimeZone();
		const coverFailures = ref({});
		function updateCoverFailure(key, state) {
			if (state !== "loading") coverFailures.value[key] = state === "error";
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_Icon = components_default;
			const _component_NuxtLink = NuxtLink;
			const _component_CommonContentImage = ContentImage_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "recent-posts" }, _attrs))} data-v-35f6033f><div class="recent-posts__header" data-v-35f6033f><h2 class="recent-posts__title" data-v-35f6033f>`);
			_push(ssrRenderComponent(_component_Icon, {
				name: "lucide:clock",
				size: "18",
				class: "recent-posts__icon"
			}, null, _parent));
			_push(` ${ssrInterpolate(_ctx.$t("article.recent.title"))}</h2>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/",
				class: "recent-posts__more"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`${ssrInterpolate(_ctx.$t("article.tabs.all"))} `);
						_push(ssrRenderComponent(_component_Icon, {
							name: "lucide:chevron-right",
							size: "14"
						}, null, _parent, _scopeId));
					} else return [createTextVNode(toDisplayString(_ctx.$t("article.tabs.all")) + " ", 1), createVNode(_component_Icon, {
						name: "lucide:chevron-right",
						size: "14"
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="recent-posts__list" data-v-35f6033f><!--[-->`);
			ssrRenderList$1(__props.posts, (post) => {
				_push(`<div class="recent-post-item" data-v-35f6033f>`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: ("articlePath" in _ctx ? _ctx.articlePath : unref(articlePath))(post),
					class: "recent-post-item__content"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<h3 class="recent-post-item__title" data-v-35f6033f${_scopeId}>${ssrInterpolate(post.title)}</h3><div class="recent-post-item__meta" data-v-35f6033f${_scopeId}><span class="meta-item" data-v-35f6033f${_scopeId}>`);
							_push(ssrRenderComponent(_component_Icon, {
								name: "lucide:calendar",
								size: "12"
							}, null, _parent, _scopeId));
							_push(` ${ssrInterpolate(unref(formatRelativeDate)(post.date, _ctx.$t, unref(timeZone)))}</span><span class="meta-item" data-v-35f6033f${_scopeId}>`);
							_push(ssrRenderComponent(_component_Icon, {
								name: "lucide:folder",
								size: "12"
							}, null, _parent, _scopeId));
							_push(` ${ssrInterpolate(post.category)}</span></div>`);
						} else return [createVNode("h3", { class: "recent-post-item__title" }, toDisplayString(post.title), 1), createVNode("div", { class: "recent-post-item__meta" }, [createVNode("span", { class: "meta-item" }, [createVNode(_component_Icon, {
							name: "lucide:calendar",
							size: "12"
						}), createTextVNode(" " + toDisplayString(unref(formatRelativeDate)(post.date, _ctx.$t, unref(timeZone))), 1)]), createVNode("span", { class: "meta-item" }, [createVNode(_component_Icon, {
							name: "lucide:folder",
							size: "12"
						}), createTextVNode(" " + toDisplayString(post.category), 1)])])];
					}),
					_: 2
				}, _parent));
				if (post.cover) {
					_push(`<div class="recent-post-item__cover" data-v-35f6033f>`);
					_push(ssrRenderComponent(_component_CommonContentImage, {
						key: post.cover,
						src: post.cover,
						alt: post.title,
						width: "120",
						height: "80",
						class: "recent-post-item__img",
						format: "webp",
						loading: "lazy",
						onState: ($event) => updateCoverFailure(`${post.id}:${post.cover}`, $event)
					}, null, _parent));
					if (!unref(coverFailures)[`${post.id}:${post.cover}`]) _push(ssrRenderComponent(_component_NuxtLink, {
						to: ("articlePath" in _ctx ? _ctx.articlePath : unref(articlePath))(post),
						"aria-label": _ctx.$t("article.recent.readLabel", { title: post.title }),
						class: "recent-post-item__cover-link"
					}, null, _parent));
					else _push(`<!---->`);
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`</div>`);
			});
			_push(`<!--]--></div></div>`);
		};
	}
});
//#endregion
//#region app/components/blog/RecentPosts.vue
var _sfc_setup$2 = RecentPosts_vue_vue_type_script_setup_true_lang_default.setup;
RecentPosts_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/blog/RecentPosts.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var RecentPosts_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(RecentPosts_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-35f6033f"]]), { __name: "BlogRecentPosts" });
//#endregion
//#region app/error.vue?vue&type=script&setup=true&lang.ts
var error_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "error",
	__ssrInlineRender: true,
	props: { error: {} },
	setup(__props) {
		const props = __props;
		const { t, locale } = useI18n();
		const errorStatus = computed(() => props.error.statusCode ?? 500);
		const errorConfig = computed(() => {
			const code = props.error?.statusCode ?? 500;
			const data = props.error.data;
			if (code === 404) return {
				icon: "lucide:search-x",
				title: data?.title || t("layout.error.notFoundTitle"),
				description: t("layout.error.notFoundDescription")
			};
			if (code >= 500) return {
				icon: "lucide:server-crash",
				title: data?.title || t("layout.error.serverTitle"),
				description: t("layout.error.serverDescription")
			};
			return {
				icon: "lucide:alert-triangle",
				title: t("layout.error.genericTitle"),
				description: props.error?.message || t("layout.error.genericDescription")
			};
		});
		const { settings: siteSettings } = useSiteSettings();
		useHead({
			htmlAttrs: { lang: locale.value },
			titleTemplate: (title) => title ? `${title} - ${siteSettings.value.name}` : siteSettings.value.name,
			title: () => errorConfig.value.title
		});
		useSeoMeta({
			robots: "noindex, follow",
			ogSiteName: () => siteSettings.value.name,
			ogTitle: () => errorConfig.value.title
		});
		useRouter();
		const keyword = ref("");
		const config = useRuntimeConfig();
		const recentQuery = {
			page: 1,
			pageSize: 5,
			pinnedFirst: false
		};
		const { data: recentPage, error: recentError, pending: recentPending, status: recentStatus, execute: loadRecentPosts } = usePublicReadData("error-recent-posts", (_app, { signal }) => fetchPostPage(config.public.apiBaseUrl, recentQuery, signal), {
			domain: "posts",
			query: () => recentQuery,
			immediate: false
		});
		const recentPosts = computed(() => recentPage.value?.items.slice(0, 5) ?? []);
		const handleHome = () => clearError({ redirect: "/" });
		/** 普通左键点击走 clearError；带修饰键时保留浏览器默认行为 */
		function onHomeLinkClick(event) {
			if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
			event.preventDefault();
			handleHome();
		}
		function handlePrimary() {
			if (errorStatus.value >= 500) (void 0).location.reload();
			else handleHome();
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_CommonStateBlock = StateBlock_default;
			const _component_CommonSearchBox = SearchBox_default;
			const _component_BlogRecentPosts = RecentPosts_default;
			_push(`<main${ssrRenderAttrs(mergeProps({ class: "error-page" }, _attrs))} data-v-50386f92><div class="${ssrRenderClass([{ "error-page__card--discovery": unref(errorStatus) === 404 }, "error-page__card"])}" data-v-50386f92>`);
			_push(ssrRenderComponent(_component_CommonStateBlock, {
				icon: unref(errorConfig).icon,
				title: unref(errorConfig).title,
				level: 1,
				description: unref(errorConfig).description,
				"status-code": unref(errorStatus),
				"action-label": unref(errorStatus) >= 500 ? _ctx.$t("layout.error.retry") : _ctx.$t("layout.error.home"),
				"action-href": unref(errorStatus) >= 500 ? void 0 : "/",
				onAction: handlePrimary
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (unref(errorStatus) >= 500) _push(`<a href="/" class="error-page__secondary" data-v-50386f92${_scopeId}>${ssrInterpolate(_ctx.$t("layout.error.home"))}</a>`);
						else _push(`<!---->`);
					} else return [unref(errorStatus) >= 500 ? (openBlock(), createBlock("a", {
						key: 0,
						href: "/",
						class: "error-page__secondary",
						onClick: onHomeLinkClick
					}, toDisplayString(_ctx.$t("layout.error.home")), 1)) : createCommentVNode("", true)];
				}),
				_: 1
			}, _parent));
			if (unref(errorStatus) === 404) {
				_push(`<div class="error-page__discovery" data-v-50386f92><form class="error-page__search" role="search"${ssrRenderAttr("aria-label", _ctx.$t("layout.error.searchLabel"))} data-v-50386f92>`);
				_push(ssrRenderComponent(_component_CommonSearchBox, {
					modelValue: unref(keyword),
					"onUpdate:modelValue": ($event) => isRef(keyword) ? keyword.value = $event : null,
					label: _ctx.$t("layout.error.searchKeyword"),
					placeholder: _ctx.$t("layout.error.searchPlaceholder")
				}, null, _parent));
				_push(`<button type="submit" class="error-page__search-submit" data-v-50386f92>${ssrInterpolate(_ctx.$t("layout.error.searchSubmit"))}</button></form>`);
				if (unref(recentError)) _push(`<p class="error-page__notice" role="status" data-v-50386f92>${ssrInterpolate(_ctx.$t("layout.error.recentFailed"))}</p>`);
				else if (unref(recentStatus) === "idle" || unref(recentPending)) _push(`<p class="error-page__notice" role="status" data-v-50386f92>${ssrInterpolate(_ctx.$t("layout.error.recentLoading"))}</p>`);
				else if (unref(recentPosts).length) _push(ssrRenderComponent(_component_BlogRecentPosts, { posts: unref(recentPosts) }, null, _parent));
				else _push(`<p class="error-page__notice" role="status" data-v-50386f92>${ssrInterpolate(_ctx.$t("layout.error.recentEmpty"))}</p>`);
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`</div></main>`);
		};
	}
});
//#endregion
//#region app/error.vue
var _sfc_setup$1 = error_vue_vue_type_script_setup_true_lang_default.setup;
error_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("error.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var error_default = /*#__PURE__*/ _plugin_vue_export_helper_default(error_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-50386f92"]]);
//#endregion
//#region virtual:nuxt:.nuxt-production%2Fisland-renderer.mjs
var IslandRenderer = () => null;
//#endregion
//#region ../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-root.vue
var _sfc_main = {
	__name: "nuxt-root",
	__ssrInlineRender: true,
	setup(__props) {
		const nuxtApp = useNuxtApp();
		nuxtApp.deferHydration();
		nuxtApp.ssrContext.url;
		const SingleRenderer = false;
		provide(PageRouteSymbol, useRoute());
		nuxtApp.hooks.callHookWith((hooks) => hooks.map((hook) => hook()), "vue:setup", []);
		const error = useError();
		const abortRender = error.value && !nuxtApp.ssrContext.error;
		function invokeAppErrorHandler(err, target, info) {
			const errorHandler = nuxtApp.vueApp.config.errorHandler;
			if (errorHandler && !errorHandler.__nuxt_default) try {
				errorHandler(err, target, info);
			} catch (handlerError) {
				console.error("[nuxt] Error in `app.config.errorHandler`", handlerError);
			}
		}
		onErrorCaptured((err, target, info) => {
			nuxtApp.hooks.callHook("vue:error", err, target, info)?.catch((hookError) => console.error("[nuxt] Error in `vue:error` hook", hookError));
			{
				const p = nuxtApp.runWithContext(() => showError(createErrorFromThrown(err, {
					route: nuxtApp._route
				})));
				onServerPrefetch(() => p);
				invokeAppErrorHandler(err, target, info);
				return false;
			}
		});
		const islandContext = nuxtApp.ssrContext.islandContext;
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderSuspense(_push, {
				default: () => {
					if (unref(abortRender)) _push(`<div></div>`);
					else if (unref(error)) _push(ssrRenderComponent(unref(error_default), { error: unref(error) }, null, _parent));
					else if (unref(islandContext)) _push(ssrRenderComponent(unref(IslandRenderer), { context: unref(islandContext) }, null, _parent));
					else if (unref(SingleRenderer)) ssrRenderVNode(_push, createVNode(resolveDynamicComponent(unref(SingleRenderer)), null, null), _parent);
					else _push(ssrRenderComponent(unref(app_default), null, null, _parent));
				},
				_: 1
			});
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-root.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
//#region ../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/entry.js
var entry$1 = async function createNuxtAppServer(ssrContext) {
	const vueApp = createApp(_sfc_main);
	const nuxt = createNuxtApp({
		vueApp,
		ssrContext
	});
	try {
		await applyPlugins(nuxt, virtual_nuxt__nuxt_production_2Fplugins_server_default);
		await nuxt.hooks.callHook("app:created", vueApp);
	} catch (error) {
		await nuxt.hooks.callHook("app:error", error);
		nuxt.payload.error ||= createErrorFromThrown(error, { route: nuxt._route });
	}
	if (ssrContext && (ssrContext["~renderResponse"] || ssrContext._renderResponse)) throw new Error("skipping render");
	return vueApp;
};
var entry_default = ((ssrContext) => entry$1(ssrContext));

const entry = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: entry_default
}, Symbol.toStringTag, { value: 'Module' }));

export { $fetch$1 as $, useSiteTimeZone as A, siteDayKey as B, ClientOnly as C, formatDate as D, dayStreak as E, siteYearMonth as F, useLayoutTheme as G, momentSession as H, seedMomentState as I, useStaticSite as J, useSiteUrl as K, useMotionPreference as L, usePublicReadData as M, NuxtLink as N, managedImageSrcset as O, PageRequestCancellation as P, useImageState as Q, ImageFailure_default as R, StateBlock_default as S, Tooltip_default as T, siteDateTime as U, onBeforeRouteUpdate as V, DEFAULT_SITE_TIME_ZONE as W, formatNumber as X, ensureVisitorId as Y, formatDateTime as Z, _plugin_vue_export_helper_default as _, useSeoMeta as a, useTabCommandPalette as a$, useSiteSettings as a0, invalidateMomentComments as a1, defaultSiteSettings as a2, __commonJSMin as a3, renderList$1 as a4, useHead as a5, postPreviewToken as a6, useAsyncData as a7, fetchPostPreview as a8, articlePath as a9, themeCacheVersion as aA, themeComponentRegistry as aB, themeComponentLoaders as aC, preloadLayoutTheme as aD, getThemeComponentCache as aE, useSiteInfo as aF, formatRelativeDate as aG, invalidateFlashNotes as aH, flashMomentMessage as aI, formatCalendarDate as aJ, useDefaultShareImage as aK, socialProfiles as aL, SearchBox_default as aM, fetchPostArchive as aN, mockPostTabs as aO, useTheme as aP, useColorMode as aQ, PageRouteSymbol as aR, LayoutMetaSymbol as aS, RouterView as aT, MOBILE_PRIMARY_PATHS as aU, buildNavItems as aV, COLOR_MODE_LABELS as aW, appDiagnostics as aX, br as aY, qn as aZ, useTabSettings as a_, getCommentSession as aa, mockComments as ab, hasStoredVisitorId as ac, fetchComments as ad, rememberCommentSession as ae, mockPosts as af, createError as ag, mockArticleDetail as ah, mockTocItems as ai, fetchArticleDetail as aj, fetchRelatedPosts as ak, fetchPostNavigation as al, useShareCard as am, absoluteUrl as an, useJsonLd as ao, toggleCommentLike as ap, createComment as aq, recordPostView as ar, fetchPostInteraction as as, togglePostLike as at, useLivePresenceState as au, useAppearanceSettings as av, isNavigationFailure as aw, NavigationFailureType as ax, usePostMetadata as ay, useThemeRuntime as az, useCurrentUser as b, mockC6vFIr1O as b0, entry as b1, useRouter as c, useNuxtApp as d, currentTranslate as e, useState as f, randomUuid as g, useRuntimeConfig as h, useAdminApi as i, useToast as j, useRoute as k, useMomentRepository as l, fetchPostPage as m, invalidatePublicReads as n, onBeforeRouteLeave as o, clearNuxtData as p, navigateTo as q, refreshNuxtData as r, ssrRenderList$1 as s, useMomentOverview as t, useI18n as u, findMomentTopic as v, usePageSeo as w, components_default as x, __exportAll as y, ContentImage_default as z };
//# sourceMappingURL=entry.mjs.map
