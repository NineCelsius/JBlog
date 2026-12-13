import process from 'node:process';globalThis._importMeta_=globalThis._importMeta_||{url:"file:///_entry.js",env:process.env};import { createHead as createHead$1 } from 'unhead/server';
import { isRef, toValue as toValue$1 } from 'vue';
import { DeprecationsPlugin } from 'unhead/legacy';
import { PromisesPlugin, TemplateParamsPlugin, AliasSortingPlugin } from 'unhead/plugins';
import Bt, { Server as Server$1 } from 'node:http';
import zs, { Server } from 'node:https';
import { EventEmitter } from 'node:events';
import { Buffer as Buffer$1 } from 'node:buffer';
import { promises, existsSync } from 'node:fs';
import { resolve as resolve$2, dirname as dirname$1, join } from 'node:path';
import { createHash } from 'node:crypto';
import { createConsola, consola } from 'consola';
import { createRouterMatcher } from 'vue-router';
import { brotliCompressSync, constants, gzipSync } from 'node:zlib';
import MarkdownIt from 'markdown-it';
import DOMPurify from 'isomorphic-dompurify';
import { fileURLToPath } from 'node:url';
import { AsyncLocalStorage } from 'node:async_hooks';
import { BlockList, isIP } from 'node:net';
import { getIcons } from '@iconify/utils';
import { collectSitemap } from 'sitemapd/parse';
import { ipxFSStorage, ipxHttpStorage, createIPX, createIPXNodeHandler, parseIPXURL } from 'ipx';

const suspectProtoRx = /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/;
const suspectConstructorRx = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
const JsonSigRx = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;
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
  if (typeof value !== "string") {
    return value;
  }
  if (value[0] === '"' && value[value.length - 1] === '"' && value.indexOf("\\") === -1) {
    return value.slice(1, -1);
  }
  const _value = value.trim();
  if (_value.length <= 9) {
    switch (_value.toLowerCase()) {
      case "true": {
        return true;
      }
      case "false": {
        return false;
      }
      case "undefined": {
        return void 0;
      }
      case "null": {
        return null;
      }
      case "nan": {
        return Number.NaN;
      }
      case "infinity": {
        return Number.POSITIVE_INFINITY;
      }
      case "-infinity": {
        return Number.NEGATIVE_INFINITY;
      }
    }
  }
  if (!JsonSigRx.test(value)) {
    if (options.strict) {
      throw new SyntaxError("[destr] Invalid JSON");
    }
    return value;
  }
  try {
    if (suspectProtoRx.test(value) || suspectConstructorRx.test(value)) {
      if (options.strict) {
        throw new Error("[destr] Possible prototype pollution");
      }
      return JSON.parse(value, jsonParseTransform);
    }
    return JSON.parse(value);
  } catch (error) {
    if (options.strict) {
      throw error;
    }
    return value;
  }
}

const HASH_RE$1 = /#/g;
const AMPERSAND_RE = /&/g;
const SLASH_RE = /\//g;
const EQUAL_RE = /=/g;
const IM_RE = /\?/g;
const PLUS_RE = /\+/g;
const ENC_CARET_RE = /%5e/gi;
const ENC_BACKTICK_RE = /%60/gi;
const ENC_PIPE_RE$1 = /%7c/gi;
const ENC_SPACE_RE = /%20/gi;
const ENC_SLASH_RE = /%2f/gi;
const ENC_ENC_SLASH_RE$1 = /%252f/gi;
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
  if (parametersString[0] === "?") {
    parametersString = parametersString.slice(1);
  }
  for (const parameter of parametersString.split("&")) {
    const s = parameter.match(/([^=]+)=?(.*)/) || [];
    if (s.length < 2) {
      continue;
    }
    const key = decodeQueryKey(s[1]);
    if (key === "__proto__" || key === "constructor") {
      continue;
    }
    const value = decodeQueryValue(s[2] || "");
    if (object[key] === void 0) {
      object[key] = value;
    } else if (Array.isArray(object[key])) {
      object[key].push(value);
    } else {
      object[key] = [object[key], value];
    }
  }
  return object;
}
function encodeQueryItem(key, value) {
  if (typeof value === "number" || typeof value === "boolean") {
    value = String(value);
  }
  if (!value) {
    return encodeQueryKey(key);
  }
  if (Array.isArray(value)) {
    return value.map(
      (_value) => `${encodeQueryKey(key)}=${encodeQueryValue(_value)}`
    ).join("&");
  }
  return `${encodeQueryKey(key)}=${encodeQueryValue(value)}`;
}
function stringifyQuery(query) {
  return Object.keys(query).filter((k) => query[k] !== void 0).map((k) => encodeQueryItem(k, query[k])).filter(Boolean).join("&");
}

const PROTOCOL_STRICT_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{1,2})/;
const PROTOCOL_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{2})?/;
const PROTOCOL_RELATIVE_REGEX = /^([/\\]\s*){2,}[^/\\]/;
const TRAILING_SLASH_RE$1 = /\/$|\/\?|\/#/;
const JOIN_LEADING_SLASH_RE = /^\.?\//;
function hasProtocol(inputString, opts = {}) {
  if (typeof opts === "boolean") {
    opts = { acceptRelative: opts };
  }
  if (opts.strict) {
    return PROTOCOL_STRICT_REGEX.test(inputString);
  }
  return PROTOCOL_REGEX.test(inputString) || (opts.acceptRelative ? PROTOCOL_RELATIVE_REGEX.test(inputString) : false);
}
function hasTrailingSlash(input = "", respectQueryAndFragment) {
  if (!respectQueryAndFragment) {
    return input.endsWith("/");
  }
  return TRAILING_SLASH_RE$1.test(input);
}
function withoutTrailingSlash(input = "", respectQueryAndFragment) {
  if (!respectQueryAndFragment) {
    return (hasTrailingSlash(input) ? input.slice(0, -1) : input) || "/";
  }
  if (!hasTrailingSlash(input, true)) {
    return input || "/";
  }
  let path = input;
  let fragment = "";
  const fragmentIndex = input.indexOf("#");
  if (fragmentIndex !== -1) {
    path = input.slice(0, fragmentIndex);
    fragment = input.slice(fragmentIndex);
  }
  const [s0, ...s] = path.split("?");
  const cleanPath = s0.endsWith("/") ? s0.slice(0, -1) : s0;
  return (cleanPath || "/") + (s.length > 0 ? `?${s.join("?")}` : "") + fragment;
}
function withTrailingSlash(input = "", respectQueryAndFragment) {
  if (!respectQueryAndFragment) {
    return input.endsWith("/") ? input : input + "/";
  }
  if (hasTrailingSlash(input, true)) {
    return input || "/";
  }
  let path = input;
  let fragment = "";
  const fragmentIndex = input.indexOf("#");
  if (fragmentIndex !== -1) {
    path = input.slice(0, fragmentIndex);
    fragment = input.slice(fragmentIndex);
    if (!path) {
      return fragment;
    }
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
  if (isEmptyURL(base) || hasProtocol(input)) {
    return input;
  }
  const _base = withoutTrailingSlash(base);
  if (input.startsWith(_base)) {
    const nextChar = input[_base.length];
    if (!nextChar || nextChar === "/" || nextChar === "?") {
      return input;
    }
  }
  return joinURL(_base, input);
}
function withoutBase(input, base) {
  if (isEmptyURL(base)) {
    return input;
  }
  const _base = withoutTrailingSlash(base);
  if (!input.startsWith(_base)) {
    return input;
  }
  const nextChar = input[_base.length];
  if (nextChar && nextChar !== "/" && nextChar !== "?") {
    return input;
  }
  const trimmed = input.slice(_base.length).replace(/^\/+/, "");
  return "/" + trimmed;
}
function withQuery(input, query) {
  const parsed = parseURL(input);
  const mergedQuery = { ...parseQuery(parsed.search), ...query };
  parsed.search = stringifyQuery(mergedQuery);
  return stringifyParsedURL(parsed);
}
function getQuery$1(input) {
  return parseQuery(parseURL(input).search);
}
function isEmptyURL(url) {
  return !url || url === "/";
}
function isNonEmptyURL(url) {
  return url && url !== "/";
}
function joinURL(base, ...input) {
  let url = base || "";
  for (const segment of input.filter((url2) => isNonEmptyURL(url2))) {
    if (url) {
      const _segment = segment.replace(JOIN_LEADING_SLASH_RE, "");
      url = withTrailingSlash(url) + _segment;
    } else {
      url = segment;
    }
  }
  return url;
}
function joinRelativeURL(..._input) {
  const JOIN_SEGMENT_SPLIT_RE = /\/(?!\/)/;
  const input = _input.filter(Boolean);
  const segments = [];
  let segmentsDepth = 0;
  for (const i of input) {
    if (!i || i === "/") {
      continue;
    }
    for (const [sindex, s] of i.split(JOIN_SEGMENT_SPLIT_RE).entries()) {
      if (!s || s === ".") {
        continue;
      }
      if (s === "..") {
        if (segments.length === 1 && hasProtocol(segments[0])) {
          continue;
        }
        segments.pop();
        segmentsDepth--;
        continue;
      }
      if (sindex === 1 && segments[segments.length - 1]?.endsWith(":/")) {
        segments[segments.length - 1] += "/" + s;
        continue;
      }
      segments.push(s);
      segmentsDepth++;
    }
  }
  let url = segments.join("/");
  if (segmentsDepth >= 0) {
    if (input[0]?.startsWith("/") && !url.startsWith("/")) {
      url = "/" + url;
    } else if (input[0]?.startsWith("./") && !url.startsWith("./")) {
      url = "./" + url;
    }
  } else {
    url = "../".repeat(-1 * segmentsDepth) + url;
  }
  if (input[input.length - 1]?.endsWith("/") && !url.endsWith("/")) {
    url += "/";
  }
  return url;
}
function withHttps(input) {
  return withProtocol(input, "https://");
}
function withProtocol(input, protocol) {
  let match = input.match(PROTOCOL_REGEX);
  if (!match) {
    match = input.match(/^\/{2,}/);
  }
  if (!match) {
    return protocol + input;
  }
  return protocol + input.slice(match[0].length);
}

const protocolRelative = Symbol.for("ufo:protocolRelative");
function parseURL(input = "", defaultProto) {
  const _specialProtoMatch = input.match(
    /^[\s\0]*(blob:|data:|javascript:|vbscript:)(.*)/i
  );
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
  if (!hasProtocol(input, { acceptRelative: true })) {
    return defaultProto ? parseURL(defaultProto + input) : parsePath(input);
  }
  const [, protocol = "", auth, hostAndPath = ""] = input.replace(/\\/g, "/").match(/^[\s\0]*([\w+.-]{2,}:)?\/\/([^/@]+@)?(.*)/) || [];
  let [, host = "", path = ""] = hostAndPath.match(/([^#/?]*)(.*)?/) || [];
  if (protocol === "file:") {
    path = path.replace(/\/(?=[A-Za-z]:)/, "");
  }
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
  const proto = parsed.protocol || parsed[protocolRelative] ? (parsed.protocol || "") + "//" : "";
  return proto + auth + host + pathname + search + hash;
}

const NullObject = /* @__PURE__ */ (() => {
  const C = function() {
  };
  C.prototype = /* @__PURE__ */ Object.create(null);
  return C;
})();
function parse(str, options) {
  if (typeof str !== "string") {
    throw new TypeError("argument str must be a string");
  }
  const obj = new NullObject();
  const opt = {};
  const dec = opt.decode || decode;
  let index = 0;
  while (index < str.length) {
    const eqIdx = str.indexOf("=", index);
    if (eqIdx === -1) {
      break;
    }
    let endIdx = str.indexOf(";", index);
    if (endIdx === -1) {
      endIdx = str.length;
    } else if (endIdx < eqIdx) {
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
      if (val.codePointAt(0) === 34) {
        val = val.slice(1, -1);
      }
      obj[key] = tryDecode(val, dec);
    }
    index = endIdx + 1;
  }
  return obj;
}
function decode(str) {
  return str.includes("%") ? decodeURIComponent(str) : str;
}
function tryDecode(str, decode2) {
  try {
    return decode2(str);
  } catch {
    return str;
  }
}

const NODE_TYPES = {
  NORMAL: 0,
  WILDCARD: 1,
  PLACEHOLDER: 2
};

function createRouter$1(options = {}) {
  const ctx = {
    options,
    rootNode: createRadixNode(),
    staticRoutesMap: {}
  };
  const normalizeTrailingSlash = (p) => options.strictTrailingSlash ? p : p.replace(/\/$/, "") || "/";
  if (options.routes) {
    for (const path in options.routes) {
      insert(ctx, normalizeTrailingSlash(path), options.routes[path]);
    }
  }
  return {
    ctx,
    lookup: (path) => lookup$1(ctx, normalizeTrailingSlash(path)),
    insert: (path, data) => insert(ctx, normalizeTrailingSlash(path), data),
    remove: (path) => remove(ctx, normalizeTrailingSlash(path))
  };
}
function lookup$1(ctx, path) {
  const staticPathNode = ctx.staticRoutesMap[path];
  if (staticPathNode) {
    return staticPathNode.data;
  }
  const sections = path.split("/");
  const params = {};
  let paramsFound = false;
  let wildcardNode = null;
  let node = ctx.rootNode;
  let wildCardParam = null;
  for (let i = 0; i < sections.length; i++) {
    const section = sections[i];
    if (node.wildcardChildNode !== null) {
      wildcardNode = node.wildcardChildNode;
      wildCardParam = sections.slice(i).join("/");
    }
    const nextNode = node.children.get(section);
    if (nextNode === void 0) {
      if (node && node.placeholderChildren.length > 1) {
        const remaining = sections.length - i;
        node = node.placeholderChildren.find((c) => c.maxDepth === remaining) || null;
      } else {
        node = node.placeholderChildren[0] || null;
      }
      if (!node) {
        break;
      }
      if (node.paramName) {
        params[node.paramName] = section;
      }
      paramsFound = true;
    } else {
      node = nextNode;
    }
  }
  if ((node === null || node.data === null) && wildcardNode !== null) {
    node = wildcardNode;
    params[node.paramName || "_"] = wildCardParam;
    paramsFound = true;
  }
  if (!node) {
    return null;
  }
  if (paramsFound) {
    return {
      ...node.data,
      params: paramsFound ? params : void 0
    };
  }
  return node.data;
}
function insert(ctx, path, data) {
  let isStaticRoute = true;
  const sections = path.split("/");
  let node = ctx.rootNode;
  let _unnamedPlaceholderCtr = 0;
  const matchedNodes = [node];
  for (const section of sections) {
    let childNode;
    if (childNode = node.children.get(section)) {
      node = childNode;
    } else {
      const type = getNodeType(section);
      childNode = createRadixNode({ type, parent: node });
      node.children.set(section, childNode);
      if (type === NODE_TYPES.PLACEHOLDER) {
        childNode.paramName = section === "*" ? `_${_unnamedPlaceholderCtr++}` : section.slice(1);
        node.placeholderChildren.push(childNode);
        isStaticRoute = false;
      } else if (type === NODE_TYPES.WILDCARD) {
        node.wildcardChildNode = childNode;
        childNode.paramName = section.slice(
          3
          /* "**:" */
        ) || "_";
        isStaticRoute = false;
      }
      matchedNodes.push(childNode);
      node = childNode;
    }
  }
  for (const [depth, node2] of matchedNodes.entries()) {
    node2.maxDepth = Math.max(matchedNodes.length - depth, node2.maxDepth || 0);
  }
  node.data = data;
  if (isStaticRoute === true) {
    ctx.staticRoutesMap[path] = node;
  }
  return node;
}
function remove(ctx, path) {
  let success = false;
  const sections = path.split("/");
  let node = ctx.rootNode;
  for (const section of sections) {
    node = node.children.get(section);
    if (!node) {
      return success;
    }
  }
  if (node.data) {
    const lastSection = sections.at(-1) || "";
    node.data = null;
    if (Object.keys(node.children).length === 0 && node.parent) {
      node.parent.children.delete(lastSection);
      node.parent.wildcardChildNode = null;
      node.parent.placeholderChildren = [];
    }
    success = true;
  }
  return success;
}
function createRadixNode(options = {}) {
  return {
    type: options.type || NODE_TYPES.NORMAL,
    maxDepth: 0,
    parent: options.parent || null,
    children: /* @__PURE__ */ new Map(),
    data: options.data || null,
    paramName: options.paramName || null,
    wildcardChildNode: null,
    placeholderChildren: []
  };
}
function getNodeType(str) {
  if (str.startsWith("**")) {
    return NODE_TYPES.WILDCARD;
  }
  if (str[0] === ":" || str === "*") {
    return NODE_TYPES.PLACEHOLDER;
  }
  return NODE_TYPES.NORMAL;
}

function toRouteMatcher(router) {
  const table = _routerNodeToTable("", router.ctx.rootNode);
  return _createMatcher(table, router.ctx.options.strictTrailingSlash);
}
function _createMatcher(table, strictTrailingSlash) {
  return {
    ctx: { table },
    matchAll: (path) => _matchRoutes(path, table, strictTrailingSlash)
  };
}
function _createRouteTable() {
  return {
    static: /* @__PURE__ */ new Map(),
    wildcard: /* @__PURE__ */ new Map(),
    dynamic: /* @__PURE__ */ new Map()
  };
}
function _matchRoutes(path, table, strictTrailingSlash) {
  if (strictTrailingSlash !== true && path.endsWith("/")) {
    path = path.slice(0, -1) || "/";
  }
  const matches = [];
  for (const [key, value] of _sortRoutesMap(table.wildcard)) {
    if (path === key || path.startsWith(key + "/")) {
      matches.push(value);
    }
  }
  for (const [key, value] of _sortRoutesMap(table.dynamic)) {
    if (path.startsWith(key + "/")) {
      const subPath = "/" + path.slice(key.length).split("/").splice(2).join("/");
      matches.push(..._matchRoutes(subPath, value));
    }
  }
  const staticMatch = table.static.get(path);
  if (staticMatch) {
    matches.push(staticMatch);
  }
  return matches.filter(Boolean);
}
function _sortRoutesMap(m) {
  return [...m.entries()].sort((a, b) => a[0].length - b[0].length);
}
function _routerNodeToTable(initialPath, initialNode) {
  const table = _createRouteTable();
  function _addNode(path, node) {
    if (path) {
      if (node.type === NODE_TYPES.NORMAL && !(path.includes("*") || path.includes(":"))) {
        if (node.data) {
          table.static.set(path, node.data);
        }
      } else if (node.type === NODE_TYPES.WILDCARD) {
        table.wildcard.set(path.replace("/**", ""), node.data);
      } else if (node.type === NODE_TYPES.PLACEHOLDER) {
        const subTable = _routerNodeToTable("", node);
        if (node.data) {
          subTable.static.set("/", node.data);
        }
        table.dynamic.set(path.replace(/\/\*|\/:\w+/, ""), subTable);
        return;
      }
    }
    for (const [childPath, child] of node.children.entries()) {
      _addNode(`${path}/${childPath}`.replace("//", "/"), child);
    }
  }
  _addNode(initialPath, initialNode);
  return table;
}

function isPlainObject(value) {
  if (value === null || typeof value !== "object") {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  if (prototype !== null && prototype !== Object.prototype && Object.getPrototypeOf(prototype) !== null) {
    return false;
  }
  if (Symbol.iterator in value) {
    return false;
  }
  if (Symbol.toStringTag in value) {
    return Object.prototype.toString.call(value) === "[object Module]";
  }
  return true;
}

function _defu(baseObject, defaults, namespace = ".", merger) {
  if (!isPlainObject(defaults)) {
    return _defu(baseObject, {}, namespace, merger);
  }
  const object = { ...defaults };
  for (const key of Object.keys(baseObject)) {
    if (key === "__proto__" || key === "constructor") {
      continue;
    }
    const value = baseObject[key];
    if (value === null || value === void 0) {
      continue;
    }
    if (merger && merger(object, key, value, namespace)) {
      continue;
    }
    if (Array.isArray(value) && Array.isArray(object[key])) {
      object[key] = [...value, ...object[key]];
    } else if (isPlainObject(value) && isPlainObject(object[key])) {
      object[key] = _defu(
        value,
        object[key],
        (namespace ? `${namespace}.` : "") + key.toString(),
        merger
      );
    } else {
      object[key] = value;
    }
  }
  return object;
}
function createDefu(merger) {
  return (...arguments_) => (
    // eslint-disable-next-line unicorn/no-array-reduce
    arguments_.reduce((p, c) => _defu(p, c, "", merger), {})
  );
}
const defu = createDefu();
const defuFn = createDefu((object, key, currentValue) => {
  if (object[key] !== void 0 && typeof currentValue === "function") {
    object[key] = currentValue(object[key]);
    return true;
  }
});

function o(n){throw new Error(`${n} is not implemented yet!`)}let i$1 = class i extends EventEmitter{__unenv__={};readableEncoding=null;readableEnded=true;readableFlowing=false;readableHighWaterMark=0;readableLength=0;readableObjectMode=false;readableAborted=false;readableDidRead=false;closed=false;errored=null;readable=false;destroyed=false;static from(e,t){return new i(t)}constructor(e){super();}_read(e){}read(e){}setEncoding(e){return this}pause(){return this}resume(){return this}isPaused(){return  true}unpipe(e){return this}unshift(e,t){}wrap(e){return this}push(e,t){return  false}_destroy(e,t){this.removeAllListeners();}destroy(e){return this.destroyed=true,this._destroy(e),this}pipe(e,t){return {}}compose(e,t){throw new Error("Method not implemented.")}[Symbol.asyncDispose](){return this.destroy(),Promise.resolve()}async*[Symbol.asyncIterator](){throw o("Readable.asyncIterator")}iterator(e){throw o("Readable.iterator")}map(e,t){throw o("Readable.map")}filter(e,t){throw o("Readable.filter")}forEach(e,t){throw o("Readable.forEach")}reduce(e,t,r){throw o("Readable.reduce")}find(e,t){throw o("Readable.find")}findIndex(e,t){throw o("Readable.findIndex")}some(e,t){throw o("Readable.some")}toArray(e){throw o("Readable.toArray")}every(e,t){throw o("Readable.every")}flatMap(e,t){throw o("Readable.flatMap")}drop(e,t){throw o("Readable.drop")}take(e,t){throw o("Readable.take")}asIndexedPairs(e){throw o("Readable.asIndexedPairs")}};let l$1 = class l extends EventEmitter{__unenv__={};writable=true;writableEnded=false;writableFinished=false;writableHighWaterMark=0;writableLength=0;writableObjectMode=false;writableCorked=0;closed=false;errored=null;writableNeedDrain=false;writableAborted=false;destroyed=false;_data;_encoding="utf8";constructor(e){super();}pipe(e,t){return {}}_write(e,t,r){if(this.writableEnded){r&&r();return}if(this._data===void 0)this._data=e;else {const s=typeof this._data=="string"?Buffer$1.from(this._data,this._encoding||t||"utf8"):this._data,a=typeof e=="string"?Buffer$1.from(e,t||this._encoding||"utf8"):e;this._data=Buffer$1.concat([s,a]);}this._encoding=t,r&&r();}_writev(e,t){}_destroy(e,t){}_final(e){}write(e,t,r){const s=typeof t=="string"?this._encoding:"utf8",a=typeof t=="function"?t:typeof r=="function"?r:void 0;return this._write(e,s,a),true}setDefaultEncoding(e){return this}end(e,t,r){const s=typeof e=="function"?e:typeof t=="function"?t:typeof r=="function"?r:void 0;if(this.writableEnded)return s&&s(),this;const a=e===s?void 0:e;if(a){const u=t===s?void 0:t;this.write(a,u);}return this.writableEnded=true,this.writableFinished=true,this.emit("close"),this.emit("finish"),s&&s(),this}cork(){}uncork(){}destroy(e){return this.destroyed=true,delete this._data,this.removeAllListeners(),this}compose(e,t){throw new Error("Method not implemented.")}[Symbol.asyncDispose](){return Promise.resolve()}};const c$1=class c{allowHalfOpen=true;_destroy;constructor(e=new i$1,t=new l$1){Object.assign(this,e),Object.assign(this,t),this._destroy=m$1(e._destroy,t._destroy);}};function _(){return Object.assign(c$1.prototype,i$1.prototype),Object.assign(c$1.prototype,l$1.prototype),c$1}function m$1(...n){return function(...e){for(const t of n)t(...e);}}const g$1=_();class A extends g$1{__unenv__={};bufferSize=0;bytesRead=0;bytesWritten=0;connecting=false;destroyed=false;pending=false;localAddress="";localPort=0;remoteAddress="";remoteFamily="";remotePort=0;autoSelectFamilyAttemptedAddresses=[];readyState="readOnly";constructor(e){super();}write(e,t,r){return  false}connect(e,t,r){return this}end(e,t,r){return this}setEncoding(e){return this}pause(){return this}resume(){return this}setTimeout(e,t){return this}setNoDelay(e){return this}setKeepAlive(e,t){return this}address(){return {}}unref(){return this}ref(){return this}destroySoon(){this.destroy();}resetAndDestroy(){const e=new Error("ERR_SOCKET_CLOSED");return e.code="ERR_SOCKET_CLOSED",this.destroy(e),this}}class y extends i$1{aborted=false;httpVersion="1.1";httpVersionMajor=1;httpVersionMinor=1;complete=true;connection;socket;headers={};trailers={};method="GET";url="/";statusCode=200;statusMessage="";closed=false;errored=null;readable=false;constructor(e){super(),this.socket=this.connection=e||new A;}get rawHeaders(){const e=this.headers,t=[];for(const r in e)if(Array.isArray(e[r]))for(const s of e[r])t.push(r,s);else t.push(r,e[r]);return t}get rawTrailers(){return []}setTimeout(e,t){return this}get headersDistinct(){return p$1(this.headers)}get trailersDistinct(){return p$1(this.trailers)}}function p$1(n){const e={};for(const[t,r]of Object.entries(n))t&&(e[t]=(Array.isArray(r)?r:[r]).filter(Boolean));return e}class w extends l$1{statusCode=200;statusMessage="";upgrading=false;chunkedEncoding=false;shouldKeepAlive=false;useChunkedEncodingByDefault=false;sendDate=false;finished=false;headersSent=false;strictContentLength=false;connection=null;socket=null;req;_headers={};constructor(e){super(),this.req=e;}assignSocket(e){e._httpMessage=this,this.socket=e,this.connection=e,this.emit("socket",e),this._flush();}_flush(){this.flushHeaders();}detachSocket(e){}writeContinue(e){}writeHead(e,t,r){e&&(this.statusCode=e),typeof t=="string"&&(this.statusMessage=t,t=void 0);const s=r||t;if(s&&!Array.isArray(s))for(const a in s)this.setHeader(a,s[a]);return this.headersSent=true,this}writeProcessing(){}setTimeout(e,t){return this}appendHeader(e,t){e=e.toLowerCase();const r=this._headers[e],s=[...Array.isArray(r)?r:[r],...Array.isArray(t)?t:[t]].filter(Boolean);return this._headers[e]=s.length>1?s:s[0],this}setHeader(e,t){return this._headers[e.toLowerCase()]=t,this}setHeaders(e){for(const[t,r]of Object.entries(e))this.setHeader(t,r);return this}getHeader(e){return this._headers[e.toLowerCase()]}getHeaders(){return this._headers}getHeaderNames(){return Object.keys(this._headers)}hasHeader(e){return e.toLowerCase()in this._headers}removeHeader(e){delete this._headers[e.toLowerCase()];}addTrailers(e){}flushHeaders(){}writeEarlyHints(e,t){typeof t=="function"&&t();}}const E$1=(()=>{const n=function(){};return n.prototype=Object.create(null),n})();function R(n={}){const e=new E$1,t=Array.isArray(n)||H$1(n)?n:Object.entries(n);for(const[r,s]of t)if(s){if(e[r]===void 0){e[r]=s;continue}e[r]=[...Array.isArray(e[r])?e[r]:[e[r]],...Array.isArray(s)?s:[s]];}return e}function H$1(n){return typeof n?.entries=="function"}function v$1(n={}){if(n instanceof Headers)return n;const e=new Headers;for(const[t,r]of Object.entries(n))if(r!==void 0){if(Array.isArray(r)){for(const s of r)e.append(t,String(s));continue}e.set(t,String(r));}return e}const S=new Set([101,204,205,304]);async function b$1(n,e){const t=new y,r=new w(t);t.url=e.url?.toString()||"/";let s;if(!t.url.startsWith("/")){const d=new URL(t.url);s=d.host,t.url=d.pathname+d.search+d.hash;}t.method=e.method||"GET",t.headers=R(e.headers||{}),t.headers.host||(t.headers.host=e.host||s||"localhost"),t.connection.encrypted=t.connection.encrypted||e.protocol==="https",t.body=e.body||null,t.__unenv__=e.context,await n(t,r);let a=r._data;(S.has(r.statusCode)||t.method.toUpperCase()==="HEAD")&&(a=null,delete r._headers["content-length"]);const u={status:r.statusCode,statusText:r.statusMessage,headers:r._headers,body:a};return t.destroy(),r.destroy(),u}async function C(n,e,t={}){try{const r=await b$1(n,{url:e,...t});return new Response(r.body,{status:r.status,statusText:r.statusText,headers:v$1(r.headers)})}catch(r){return new Response(r.toString(),{status:Number.parseInt(r.statusCode||r.code)||500,statusText:r.statusText})}}

function hasProp(obj, prop) {
  try {
    return prop in obj;
  } catch {
    return false;
  }
}

class H3Error extends Error {
  static __h3_error__ = true;
  statusCode = 500;
  fatal = false;
  unhandled = false;
  statusMessage;
  data;
  cause;
  constructor(message, opts = {}) {
    super(message, opts);
    if (opts.cause && !this.cause) {
      this.cause = opts.cause;
    }
  }
  toJSON() {
    const obj = {
      message: this.message,
      statusCode: sanitizeStatusCode(this.statusCode, 500)
    };
    if (this.statusMessage) {
      obj.statusMessage = sanitizeStatusMessage(this.statusMessage);
    }
    if (this.data !== void 0) {
      obj.data = this.data;
    }
    return obj;
  }
}
function createError$1(input) {
  if (typeof input === "string") {
    return new H3Error(input);
  }
  if (isError(input)) {
    return input;
  }
  const err = new H3Error(input.message ?? input.statusMessage ?? "", {
    cause: input.cause || input
  });
  if (hasProp(input, "stack")) {
    try {
      Object.defineProperty(err, "stack", {
        get() {
          return input.stack;
        }
      });
    } catch {
      try {
        err.stack = input.stack;
      } catch {
      }
    }
  }
  if (input.data) {
    err.data = input.data;
  }
  if (input.statusCode) {
    err.statusCode = sanitizeStatusCode(input.statusCode, err.statusCode);
  } else if (input.status) {
    err.statusCode = sanitizeStatusCode(input.status, err.statusCode);
  }
  if (input.statusMessage) {
    err.statusMessage = input.statusMessage;
  } else if (input.statusText) {
    err.statusMessage = input.statusText;
  }
  if (err.statusMessage) {
    const originalMessage = err.statusMessage;
    const sanitizedMessage = sanitizeStatusMessage(err.statusMessage);
    if (sanitizedMessage !== originalMessage) {
      console.warn(
        "[h3] Please prefer using `message` for longer error messages instead of `statusMessage`. In the future, `statusMessage` will be sanitized by default."
      );
    }
  }
  if (input.fatal !== void 0) {
    err.fatal = input.fatal;
  }
  if (input.unhandled !== void 0) {
    err.unhandled = input.unhandled;
  }
  return err;
}
function sendError(event, error, debug) {
  if (event.handled) {
    return;
  }
  const h3Error = isError(error) ? error : createError$1(error);
  const responseBody = {
    statusCode: h3Error.statusCode,
    statusMessage: h3Error.statusMessage,
    stack: [],
    data: h3Error.data
  };
  if (debug) {
    responseBody.stack = (h3Error.stack || "").split("\n").map((l) => l.trim());
  }
  if (event.handled) {
    return;
  }
  const _code = Number.parseInt(h3Error.statusCode);
  setResponseStatus(event, _code, h3Error.statusMessage);
  event.node.res.setHeader("content-type", MIMES.json);
  event.node.res.end(JSON.stringify(responseBody, void 0, 2));
}
function isError(input) {
  return input?.constructor?.__h3_error__ === true;
}

function getQuery(event) {
  return getQuery$1(event.path || "");
}
function getRouterParams(event, opts = {}) {
  let params = event.context.params || {};
  if (opts.decode) {
    params = { ...params };
    for (const key in params) {
      params[key] = decode$1(params[key]);
    }
  }
  return params;
}
function getRouterParam(event, name, opts = {}) {
  const params = getRouterParams(event, opts);
  return params[name];
}
function isMethod(event, expected, allowHead) {
  if (typeof expected === "string") {
    if (event.method === expected) {
      return true;
    }
  } else if (expected.includes(event.method)) {
    return true;
  }
  return false;
}
function assertMethod(event, expected, allowHead) {
  if (!isMethod(event, expected)) {
    throw createError$1({
      statusCode: 405,
      statusMessage: "HTTP method is not allowed."
    });
  }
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
  const headers = getRequestHeaders(event);
  const value = headers[name.toLowerCase()];
  return value;
}
const getHeader = getRequestHeader;
function getRequestHost(event, opts = {}) {
  if (opts.xForwardedHost) {
    const _header = event.node.req.headers["x-forwarded-host"];
    const xForwardedHost = (_header || "").split(",").shift()?.trim();
    if (xForwardedHost) {
      return xForwardedHost;
    }
  }
  return event.node.req.headers.host || "localhost";
}
function getRequestProtocol(event, opts = {}) {
  if (opts.xForwardedProto !== false && event.node.req.headers["x-forwarded-proto"] === "https") {
    return "https";
  }
  return event.node.req.connection?.encrypted ? "https" : "http";
}
function getRequestURL(event, opts = {}) {
  const host = getRequestHost(event, opts);
  const protocol = getRequestProtocol(event, opts);
  const path = (event.node.req.originalUrl || event.path).replace(
    /^[/\\]+/g,
    "/"
  );
  return new URL(path, `${protocol}://${host}`);
}
function getRequestIP(event, opts = {}) {
  if (event.context.clientAddress) {
    return event.context.clientAddress;
  }
  if (opts.xForwardedFor) {
    const xForwardedFor = getRequestHeader(event, "x-forwarded-for")?.split(",").shift()?.trim();
    if (xForwardedFor) {
      return xForwardedFor;
    }
  }
  if (event.node.req.socket.remoteAddress) {
    return event.node.req.socket.remoteAddress;
  }
}

const RawBodySymbol = Symbol.for("h3RawBody");
const PayloadMethods$1 = ["PATCH", "POST", "PUT", "DELETE"];
function readRawBody(event, encoding = "utf8") {
  assertMethod(event, PayloadMethods$1);
  const _rawBody = event._requestBody || event.web?.request?.body || event.node.req[RawBodySymbol] || event.node.req.rawBody || event.node.req.body;
  if (_rawBody) {
    const promise2 = Promise.resolve(_rawBody).then((_resolved) => {
      if (Buffer.isBuffer(_resolved)) {
        return _resolved;
      }
      if (typeof _resolved.pipeTo === "function") {
        return new Promise((resolve, reject) => {
          const chunks = [];
          _resolved.pipeTo(
            new WritableStream({
              write(chunk) {
                chunks.push(chunk);
              },
              close() {
                resolve(Buffer.concat(chunks));
              },
              abort(reason) {
                reject(reason);
              }
            })
          ).catch(reject);
        });
      } else if (typeof _resolved.pipe === "function") {
        return new Promise((resolve, reject) => {
          const chunks = [];
          _resolved.on("data", (chunk) => {
            chunks.push(chunk);
          }).on("end", () => {
            resolve(Buffer.concat(chunks));
          }).on("error", reject);
        });
      }
      if (_resolved.constructor === Object) {
        return Buffer.from(JSON.stringify(_resolved));
      }
      if (_resolved instanceof URLSearchParams) {
        return Buffer.from(_resolved.toString());
      }
      if (_resolved instanceof FormData) {
        return new Response(_resolved).bytes().then((uint8arr) => Buffer.from(uint8arr));
      }
      return Buffer.from(_resolved);
    });
    return encoding ? promise2.then((buff) => buff.toString(encoding)) : promise2;
  }
  if (!Number.parseInt(event.node.req.headers["content-length"] || "") && !/\bchunked\b/i.test(
    String(event.node.req.headers["transfer-encoding"] ?? "")
  )) {
    return Promise.resolve(void 0);
  }
  const promise = event.node.req[RawBodySymbol] = new Promise(
    (resolve, reject) => {
      const bodyData = [];
      event.node.req.on("error", (err) => {
        reject(err);
      }).on("data", (chunk) => {
        bodyData.push(chunk);
      }).on("end", () => {
        resolve(Buffer.concat(bodyData));
      });
    }
  );
  const result = encoding ? promise.then((buff) => buff.toString(encoding)) : promise;
  return result;
}
function getRequestWebStream(event) {
  if (!PayloadMethods$1.includes(event.method)) {
    return;
  }
  const bodyStream = event.web?.request?.body || event._requestBody;
  if (bodyStream) {
    return bodyStream;
  }
  const _hasRawBody = RawBodySymbol in event.node.req || "rawBody" in event.node.req || "body" in event.node.req || "__unenv__" in event.node.req;
  if (_hasRawBody) {
    return new ReadableStream({
      async start(controller) {
        const _rawBody = await readRawBody(event, false);
        if (_rawBody) {
          controller.enqueue(_rawBody);
        }
        controller.close();
      }
    });
  }
  return new ReadableStream({
    start: (controller) => {
      event.node.req.on("data", (chunk) => {
        controller.enqueue(chunk);
      });
      event.node.req.on("end", () => {
        controller.close();
      });
      event.node.req.on("error", (err) => {
        controller.error(err);
      });
    }
  });
}

function handleCacheHeaders(event, opts) {
  const cacheControls = ["public", ...opts.cacheControls || []];
  let cacheMatched = false;
  if (opts.maxAge !== void 0) {
    cacheControls.push(`max-age=${+opts.maxAge}`, `s-maxage=${+opts.maxAge}`);
  }
  if (opts.modifiedTime) {
    const modifiedTime = new Date(opts.modifiedTime);
    const ifModifiedSince = event.node.req.headers["if-modified-since"];
    event.node.res.setHeader("last-modified", modifiedTime.toUTCString());
    if (ifModifiedSince && new Date(ifModifiedSince) >= modifiedTime) {
      cacheMatched = true;
    }
  }
  if (opts.etag) {
    event.node.res.setHeader("etag", opts.etag);
    const ifNonMatch = event.node.req.headers["if-none-match"];
    if (ifNonMatch === opts.etag) {
      cacheMatched = true;
    }
  }
  event.node.res.setHeader("cache-control", cacheControls.join(", "));
  if (cacheMatched) {
    event.node.res.statusCode = 304;
    if (!event.handled) {
      event.node.res.end();
    }
    return true;
  }
  return false;
}

const MIMES = {
  html: "text/html",
  json: "application/json"
};

const DISALLOWED_STATUS_CHARS = /[^\u0009\u0020-\u007E]/g;
function sanitizeStatusMessage(statusMessage = "") {
  return statusMessage.replace(DISALLOWED_STATUS_CHARS, "");
}
function sanitizeStatusCode(statusCode, defaultStatusCode = 200) {
  if (!statusCode) {
    return defaultStatusCode;
  }
  if (typeof statusCode === "string") {
    statusCode = Number.parseInt(statusCode, 10);
  }
  if (statusCode < 100 || statusCode > 999) {
    return defaultStatusCode;
  }
  return statusCode;
}

function parseCookies(event) {
  return parse(event.node.req.headers.cookie || "");
}
function getCookie(event, name) {
  return parseCookies(event)[name];
}
function splitCookiesString(cookiesString) {
  if (Array.isArray(cookiesString)) {
    return cookiesString.flatMap((c) => splitCookiesString(c));
  }
  if (typeof cookiesString !== "string") {
    return [];
  }
  const cookiesStrings = [];
  let pos = 0;
  let start;
  let ch;
  let lastComma;
  let nextStart;
  let cookiesSeparatorFound;
  const skipWhitespace = () => {
    while (pos < cookiesString.length && /\s/.test(cookiesString.charAt(pos))) {
      pos += 1;
    }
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
        while (pos < cookiesString.length && notSpecialChar()) {
          pos += 1;
        }
        if (pos < cookiesString.length && cookiesString.charAt(pos) === "=") {
          cookiesSeparatorFound = true;
          pos = nextStart;
          cookiesStrings.push(cookiesString.slice(start, lastComma));
          start = pos;
        } else {
          pos = lastComma + 1;
        }
      } else {
        pos += 1;
      }
    }
    if (!cookiesSeparatorFound || pos >= cookiesString.length) {
      cookiesStrings.push(cookiesString.slice(start));
    }
  }
  return cookiesStrings;
}

const defer = typeof setImmediate === "undefined" ? (fn) => fn() : setImmediate;
function send(event, data, type) {
  if (type) {
    defaultContentType(event, type);
  }
  return new Promise((resolve) => {
    defer(() => {
      if (!event.handled) {
        event.node.res.end(data);
      }
      resolve();
    });
  });
}
function sendNoContent(event, code) {
  if (event.handled) {
    return;
  }
  if (!code && event.node.res.statusCode !== 200) {
    code = event.node.res.statusCode;
  }
  const _code = sanitizeStatusCode(code, 204);
  if (_code === 204) {
    event.node.res.removeHeader("content-length");
  }
  event.node.res.writeHead(_code);
  event.node.res.end();
}
function setResponseStatus(event, code, text) {
  if (code) {
    event.node.res.statusCode = sanitizeStatusCode(
      code,
      event.node.res.statusCode
    );
  }
  if (text) {
    event.node.res.statusMessage = sanitizeStatusMessage(text);
  }
}
function getResponseStatus(event) {
  return event.node.res.statusCode;
}
function defaultContentType(event, type) {
  if (type && event.node.res.statusCode !== 304 && !event.node.res.getHeader("content-type")) {
    event.node.res.setHeader("content-type", type);
  }
}
function sendRedirect(event, location, code = 302) {
  event.node.res.statusCode = sanitizeStatusCode(
    code,
    event.node.res.statusCode
  );
  event.node.res.setHeader("location", location);
  const encodedLoc = location.replace(/"/g, "%22");
  const html = `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${encodedLoc}"></head></html>`;
  return send(event, html, MIMES.html);
}
function getResponseHeader(event, name) {
  return event.node.res.getHeader(name);
}
function setResponseHeaders(event, headers) {
  for (const [name, value] of Object.entries(headers)) {
    event.node.res.setHeader(
      name,
      value
    );
  }
}
const setHeaders = setResponseHeaders;
function setResponseHeader(event, name, value) {
  event.node.res.setHeader(name, value);
}
const setHeader = setResponseHeader;
function appendResponseHeader(event, name, value) {
  let current = event.node.res.getHeader(name);
  if (!current) {
    event.node.res.setHeader(name, value);
    return;
  }
  if (!Array.isArray(current)) {
    current = [current.toString()];
  }
  event.node.res.setHeader(name, [...current, value]);
}
function removeResponseHeader(event, name) {
  return event.node.res.removeHeader(name);
}
function isStream(data) {
  if (!data || typeof data !== "object") {
    return false;
  }
  if (typeof data.pipe === "function") {
    if (typeof data._read === "function") {
      return true;
    }
    if (typeof data.abort === "function") {
      return true;
    }
  }
  if (typeof data.pipeTo === "function") {
    return true;
  }
  return false;
}
function isWebResponse(data) {
  return typeof Response !== "undefined" && data instanceof Response;
}
function sendStream(event, stream) {
  if (!stream || typeof stream !== "object") {
    throw new Error("[h3] Invalid stream provided.");
  }
  event.node.res._data = stream;
  if (!event.node.res.socket) {
    event._handled = true;
    return Promise.resolve();
  }
  if (hasProp(stream, "pipeTo") && typeof stream.pipeTo === "function") {
    return stream.pipeTo(
      new WritableStream({
        write(chunk) {
          event.node.res.write(chunk);
        }
      })
    ).then(() => {
      event.node.res.end();
    });
  }
  if (hasProp(stream, "pipe") && typeof stream.pipe === "function") {
    return new Promise((resolve, reject) => {
      stream.pipe(event.node.res);
      if (stream.on) {
        stream.on("end", () => {
          event.node.res.end();
          resolve();
        });
        stream.on("error", (error) => {
          reject(error);
        });
      }
      event.node.res.on("close", () => {
        if (stream.abort) {
          stream.abort();
        }
      });
    });
  }
  throw new Error("[h3] Invalid or incompatible stream provided.");
}
const noop = () => {
};
function writeEarlyHints(event, hints, cb = noop) {
  if (!event.node.res.socket) {
    cb();
    return;
  }
  if (typeof hints === "string" || Array.isArray(hints)) {
    hints = { link: hints };
  }
  if (hints.link) {
    hints.link = Array.isArray(hints.link) ? hints.link : hints.link.split(",");
  }
  const headers = Object.entries(hints).map(
    (e) => [e[0].toLowerCase(), e[1]]
  );
  if (headers.length === 0) {
    cb();
    return;
  }
  let hint = "HTTP/1.1 103 Early Hints";
  if (hints.link) {
    hint += `\r
Link: ${hints.link.join(", ")}`;
  }
  for (const [header, value] of headers) {
    if (header === "link") {
      continue;
    }
    hint += `\r
${header}: ${value}`;
  }
  if (event.node.res.socket) {
    event.node.res.socket.write(
      `${hint}\r
\r
`,
      "utf8",
      cb
    );
  } else {
    cb();
  }
}
function sendWebResponse(event, response) {
  for (const [key, value] of response.headers) {
    if (key === "set-cookie") {
      event.node.res.appendHeader(key, splitCookiesString(value));
    } else {
      event.node.res.setHeader(key, value);
    }
  }
  if (response.status) {
    event.node.res.statusCode = sanitizeStatusCode(
      response.status,
      event.node.res.statusCode
    );
  }
  if (response.statusText) {
    event.node.res.statusMessage = sanitizeStatusMessage(response.statusText);
  }
  if (response.redirected) {
    event.node.res.setHeader("location", response.url);
  }
  if (!response.body) {
    event.node.res.end();
    return;
  }
  return sendStream(event, response.body);
}

const PayloadMethods = /* @__PURE__ */ new Set(["PATCH", "POST", "PUT", "DELETE"]);
const ignoredHeaders = /* @__PURE__ */ new Set([
  "transfer-encoding",
  "accept-encoding",
  "connection",
  "keep-alive",
  "upgrade",
  "expect",
  "host",
  "accept"
]);
async function proxyRequest(event, target, opts = {}) {
  let body;
  let duplex;
  if (PayloadMethods.has(event.method)) {
    if (opts.streamRequest) {
      body = getRequestWebStream(event);
      duplex = "half";
    } else {
      body = await readRawBody(event, false).catch(() => void 0);
    }
  }
  const method = opts.fetchOptions?.method || event.method;
  const fetchHeaders = mergeHeaders$1(
    getProxyRequestHeaders(event, { host: target.startsWith("/") }),
    opts.fetchOptions?.headers,
    opts.headers
  );
  return sendProxy(event, target, {
    ...opts,
    fetchOptions: {
      method,
      body,
      duplex,
      ...opts.fetchOptions,
      headers: fetchHeaders
    }
  });
}
async function sendProxy(event, target, opts = {}) {
  let response;
  try {
    response = await _getFetch(opts.fetch)(target, {
      headers: opts.headers,
      ignoreResponseError: true,
      // make $ofetch.raw transparent
      ...opts.fetchOptions
    });
  } catch (error) {
    throw createError$1({
      status: 502,
      statusMessage: "Bad Gateway",
      cause: error
    });
  }
  event.node.res.statusCode = sanitizeStatusCode(
    response.status,
    event.node.res.statusCode
  );
  event.node.res.statusMessage = sanitizeStatusMessage(response.statusText);
  const cookies = [];
  for (const [key, value] of response.headers.entries()) {
    if (key === "content-encoding") {
      continue;
    }
    if (key === "content-length") {
      continue;
    }
    if (key === "set-cookie") {
      cookies.push(...splitCookiesString(value));
      continue;
    }
    event.node.res.setHeader(key, value);
  }
  if (cookies.length > 0) {
    event.node.res.setHeader(
      "set-cookie",
      cookies.map((cookie) => {
        if (opts.cookieDomainRewrite) {
          cookie = rewriteCookieProperty(
            cookie,
            opts.cookieDomainRewrite,
            "domain"
          );
        }
        if (opts.cookiePathRewrite) {
          cookie = rewriteCookieProperty(
            cookie,
            opts.cookiePathRewrite,
            "path"
          );
        }
        return cookie;
      })
    );
  }
  if (opts.onResponse) {
    await opts.onResponse(event, response);
  }
  if (response._data !== void 0) {
    return response._data;
  }
  if (event.handled) {
    return;
  }
  if (opts.sendStream === false) {
    const data = new Uint8Array(await response.arrayBuffer());
    return event.node.res.end(data);
  }
  if (response.body) {
    for await (const chunk of response.body) {
      event.node.res.write(chunk);
    }
  }
  return event.node.res.end();
}
function getProxyRequestHeaders(event, opts) {
  const headers = /* @__PURE__ */ Object.create(null);
  const reqHeaders = getRequestHeaders(event);
  for (const name in reqHeaders) {
    if (!ignoredHeaders.has(name) || name === "host" && opts?.host) {
      headers[name] = reqHeaders[name];
    }
  }
  return headers;
}
function fetchWithEvent$1(event, req, init, options) {
  return _getFetch(options?.fetch)(req, {
    ...init,
    context: init?.context || event.context,
    headers: {
      ...getProxyRequestHeaders(event, {
        host: typeof req === "string" && req.startsWith("/")
      }),
      ...init?.headers
    }
  });
}
function _getFetch(_fetch) {
  if (_fetch) {
    return _fetch;
  }
  if (globalThis.fetch) {
    return globalThis.fetch;
  }
  throw new Error(
    "fetch is not available. Try importing `node-fetch-native/polyfill` for Node.js."
  );
}
function rewriteCookieProperty(header, map, property) {
  const _map = typeof map === "string" ? { "*": map } : map;
  return header.replace(
    new RegExp(`(;\\s*${property}=)([^;]+)`, "gi"),
    (match, prefix, previousValue) => {
      let newValue;
      if (previousValue in _map) {
        newValue = _map[previousValue];
      } else if ("*" in _map) {
        newValue = _map["*"];
      } else {
        return match;
      }
      return newValue ? prefix + newValue : "";
    }
  );
}
function mergeHeaders$1(defaults, ...inputs) {
  const _inputs = inputs.filter(Boolean);
  if (_inputs.length === 0) {
    return defaults;
  }
  const merged = new Headers(defaults);
  for (const input of _inputs) {
    const entries = Array.isArray(input) ? input : typeof input.entries === "function" ? input.entries() : Object.entries(input);
    for (const [key, value] of entries) {
      if (value !== void 0) {
        merged.set(key, value);
      }
    }
  }
  return merged;
}

class H3Event {
  "__is_event__" = true;
  // Context
  node;
  // Node
  web;
  // Web
  context = {};
  // Shared
  // Request
  _method;
  _path;
  _headers;
  _requestBody;
  // Response
  _handled = false;
  // Hooks
  _onBeforeResponseCalled;
  _onAfterResponseCalled;
  constructor(req, res) {
    this.node = { req, res };
  }
  // --- Request ---
  get method() {
    if (!this._method) {
      this._method = (this.node.req.method || "GET").toUpperCase();
    }
    return this._method;
  }
  get path() {
    return this._path || this.node.req.url || "/";
  }
  get headers() {
    if (!this._headers) {
      this._headers = _normalizeNodeHeaders(this.node.req.headers);
    }
    return this._headers;
  }
  // --- Respoonse ---
  get handled() {
    return this._handled || this.node.res.writableEnded || this.node.res.headersSent;
  }
  respondWith(response) {
    return Promise.resolve(response).then(
      (_response) => sendWebResponse(this, _response)
    );
  }
  // --- Utils ---
  toString() {
    return `[${this.method}] ${this.path}`;
  }
  toJSON() {
    return this.toString();
  }
  // --- Deprecated ---
  /** @deprecated Please use `event.node.req` instead. */
  get req() {
    return this.node.req;
  }
  /** @deprecated Please use `event.node.res` instead. */
  get res() {
    return this.node.res;
  }
}
function isEvent(input) {
  return hasProp(input, "__is_event__");
}
function createEvent(req, res) {
  return new H3Event(req, res);
}
function _normalizeNodeHeaders(nodeHeaders) {
  const headers = new Headers();
  for (const [name, value] of Object.entries(nodeHeaders)) {
    if (Array.isArray(value)) {
      for (const item of value) {
        headers.append(name, item);
      }
    } else if (value) {
      headers.set(name, value);
    }
  }
  return headers;
}

function defineEventHandler(handler) {
  if (typeof handler === "function") {
    handler.__is_handler__ = true;
    return handler;
  }
  const _hooks = {
    onRequest: _normalizeArray(handler.onRequest),
    onBeforeResponse: _normalizeArray(handler.onBeforeResponse)
  };
  const _handler = (event) => {
    return _callHandler(event, handler.handler, _hooks);
  };
  _handler.__is_handler__ = true;
  _handler.__resolve__ = handler.handler.__resolve__;
  _handler.__websocket__ = handler.websocket;
  return _handler;
}
function _normalizeArray(input) {
  return input ? Array.isArray(input) ? input : [input] : void 0;
}
async function _callHandler(event, handler, hooks) {
  if (hooks.onRequest) {
    for (const hook of hooks.onRequest) {
      await hook(event);
      if (event.handled) {
        return;
      }
    }
  }
  const body = await handler(event);
  const response = { body };
  if (hooks.onBeforeResponse) {
    for (const hook of hooks.onBeforeResponse) {
      await hook(event, response);
    }
  }
  return response.body;
}
const eventHandler = defineEventHandler;
function isEventHandler(input) {
  return hasProp(input, "__is_handler__");
}
function toEventHandler(input, _, _route) {
  return input;
}
function defineLazyEventHandler(factory) {
  let _promise;
  let _resolved;
  const resolveHandler = () => {
    if (_resolved) {
      return Promise.resolve(_resolved);
    }
    if (!_promise) {
      _promise = Promise.resolve(factory()).then((r) => {
        const handler2 = r.default || r;
        if (typeof handler2 !== "function") {
          throw new TypeError(
            "Invalid lazy handler result. It should be a function:",
            handler2
          );
        }
        _resolved = { handler: toEventHandler(r.default || r) };
        return _resolved;
      });
    }
    return _promise;
  };
  const handler = eventHandler((event) => {
    if (_resolved) {
      return _resolved.handler(event);
    }
    return resolveHandler().then((r) => r.handler(event));
  });
  handler.__resolve__ = resolveHandler;
  return handler;
}
const lazyEventHandler = defineLazyEventHandler;

function createApp(options = {}) {
  const stack = [];
  const handler = createAppEventHandler(stack, options);
  const resolve = createResolver(stack);
  handler.__resolve__ = resolve;
  const getWebsocket = cachedFn(() => websocketOptions(resolve, options));
  const app = {
    // @ts-expect-error
    use: (arg1, arg2, arg3) => use(app, arg1, arg2, arg3),
    resolve,
    handler,
    stack,
    options,
    get websocket() {
      return getWebsocket();
    }
  };
  return app;
}
function use(app, arg1, arg2, arg3) {
  if (Array.isArray(arg1)) {
    for (const i of arg1) {
      use(app, i, arg2, arg3);
    }
  } else if (Array.isArray(arg2)) {
    for (const i of arg2) {
      use(app, arg1, i, arg3);
    }
  } else if (typeof arg1 === "string") {
    app.stack.push(
      normalizeLayer({ ...arg3, route: arg1, handler: arg2 })
    );
  } else if (typeof arg1 === "function") {
    app.stack.push(normalizeLayer({ ...arg2, handler: arg1 }));
  } else {
    app.stack.push(normalizeLayer({ ...arg1 }));
  }
  return app;
}
function createAppEventHandler(stack, options) {
  const spacing = options.debug ? 2 : void 0;
  return eventHandler(async (event) => {
    event.node.req.originalUrl = event.node.req.originalUrl || event.node.req.url || "/";
    const _rawReqUrl = event.node.req.url || "/";
    const _reqPath = _decodePath(event._path || _rawReqUrl);
    event._path = _reqPath;
    const _needsRawUrl = _reqPath !== _rawReqUrl;
    let _layerPath;
    if (options.onRequest) {
      await options.onRequest(event);
    }
    for (const layer of stack) {
      if (layer.route.length > 1) {
        if (!_reqPath.startsWith(layer.route)) {
          continue;
        }
        _layerPath = _reqPath.slice(layer.route.length) || "/";
      } else {
        _layerPath = _reqPath;
      }
      if (layer.match && !layer.match(_layerPath, event)) {
        continue;
      }
      event._path = _layerPath;
      event.node.req.url = _needsRawUrl ? layer.route.length > 1 ? _rawReqUrl.slice(layer.route.length) || "/" : _rawReqUrl : _layerPath;
      const val = await layer.handler(event);
      const _body = val === void 0 ? void 0 : await val;
      if (_body !== void 0) {
        const _response = { body: _body };
        if (options.onBeforeResponse) {
          event._onBeforeResponseCalled = true;
          await options.onBeforeResponse(event, _response);
        }
        await handleHandlerResponse(event, _response.body, spacing);
        if (options.onAfterResponse) {
          event._onAfterResponseCalled = true;
          await options.onAfterResponse(event, _response);
        }
        return;
      }
      if (event.handled) {
        if (options.onAfterResponse) {
          event._onAfterResponseCalled = true;
          await options.onAfterResponse(event, void 0);
        }
        return;
      }
    }
    if (!event.handled) {
      throw createError$1({
        statusCode: 404,
        statusMessage: `Cannot find any path matching ${event.path || "/"}.`
      });
    }
    if (options.onAfterResponse) {
      event._onAfterResponseCalled = true;
      await options.onAfterResponse(event, void 0);
    }
  });
}
function createResolver(stack) {
  return async (path) => {
    let _layerPath;
    for (const layer of stack) {
      if (layer.route === "/" && !layer.handler.__resolve__) {
        continue;
      }
      if (!path.startsWith(layer.route)) {
        continue;
      }
      _layerPath = path.slice(layer.route.length) || "/";
      if (layer.match && !layer.match(_layerPath, void 0)) {
        continue;
      }
      let res = { route: layer.route, handler: layer.handler };
      if (res.handler.__resolve__) {
        const _res = await res.handler.__resolve__(_layerPath);
        if (!_res) {
          continue;
        }
        res = {
          ...res,
          ..._res,
          route: joinURL(res.route || "/", _res.route || "/")
        };
      }
      return res;
    }
  };
}
function normalizeLayer(input) {
  let handler = input.handler;
  if (handler.handler) {
    handler = handler.handler;
  }
  if (input.lazy) {
    handler = lazyEventHandler(handler);
  } else if (!isEventHandler(handler)) {
    handler = toEventHandler(handler, void 0, input.route);
  }
  return {
    route: withoutTrailingSlash(input.route),
    match: input.match,
    handler
  };
}
function handleHandlerResponse(event, val, jsonSpace) {
  if (val === null) {
    return sendNoContent(event);
  }
  if (val) {
    if (isWebResponse(val)) {
      return sendWebResponse(event, val);
    }
    if (isStream(val)) {
      return sendStream(event, val);
    }
    if (val.buffer) {
      return send(event, val);
    }
    if (val.arrayBuffer && typeof val.arrayBuffer === "function") {
      return val.arrayBuffer().then((arrayBuffer) => {
        return send(event, Buffer.from(arrayBuffer), val.type);
      });
    }
    if (val instanceof Error) {
      throw createError$1(val);
    }
    if (typeof val.end === "function") {
      return true;
    }
  }
  const valType = typeof val;
  if (valType === "string") {
    return send(event, val, MIMES.html);
  }
  if (valType === "object" || valType === "boolean" || valType === "number") {
    return send(event, JSON.stringify(val, void 0, jsonSpace), MIMES.json);
  }
  if (valType === "bigint") {
    return send(event, val.toString(), MIMES.json);
  }
  throw createError$1({
    statusCode: 500,
    statusMessage: `[h3] Cannot send ${valType} as response.`
  });
}
function cachedFn(fn) {
  let cache;
  return () => {
    if (!cache) {
      cache = fn();
    }
    return cache;
  };
}
function _decodePath(url) {
  const qIndex = url.indexOf("?");
  const path = qIndex === -1 ? url : url.slice(0, qIndex);
  const query = qIndex === -1 ? "" : url.slice(qIndex);
  const decodedPath = path.includes("%25") ? decodePath(path.replace(/%25/g, "%2525")) : decodePath(path);
  return decodedPath + query;
}
function websocketOptions(evResolver, appOptions) {
  return {
    ...appOptions.websocket,
    async resolve(info) {
      const url = info.request?.url || info.url || "/";
      const { pathname } = typeof url === "string" ? parseURL(url) : url;
      const resolved = await evResolver(pathname);
      return resolved?.handler?.__websocket__ || {};
    }
  };
}

const RouterMethods = [
  "connect",
  "delete",
  "get",
  "head",
  "options",
  "post",
  "put",
  "trace",
  "patch"
];
function createRouter(opts = {}) {
  const _router = createRouter$1({});
  const routes = {};
  let _matcher;
  const router = {};
  const addRoute = (path, handler, method) => {
    let route = routes[path];
    if (!route) {
      routes[path] = route = { path, handlers: {} };
      _router.insert(path, route);
    }
    if (Array.isArray(method)) {
      for (const m of method) {
        addRoute(path, handler, m);
      }
    } else {
      route.handlers[method] = toEventHandler(handler);
    }
    return router;
  };
  router.use = router.add = (path, handler, method) => addRoute(path, handler, method || "all");
  for (const method of RouterMethods) {
    router[method] = (path, handle) => router.add(path, handle, method);
  }
  const matchHandler = (path = "/", method = "get") => {
    const qIndex = path.indexOf("?");
    if (qIndex !== -1) {
      path = path.slice(0, Math.max(0, qIndex));
    }
    const matched = _router.lookup(path);
    if (!matched || !matched.handlers) {
      return {
        error: createError$1({
          statusCode: 404,
          name: "Not Found",
          statusMessage: `Cannot find any route matching ${path || "/"}.`
        })
      };
    }
    let handler = matched.handlers[method] || matched.handlers.all;
    if (!handler) {
      if (!_matcher) {
        _matcher = toRouteMatcher(_router);
      }
      const _matches = _matcher.matchAll(path).reverse();
      for (const _match of _matches) {
        if (_match.handlers[method]) {
          handler = _match.handlers[method];
          matched.handlers[method] = matched.handlers[method] || handler;
          break;
        }
        if (_match.handlers.all) {
          handler = _match.handlers.all;
          matched.handlers.all = matched.handlers.all || handler;
          break;
        }
      }
    }
    if (!handler) {
      return {
        error: createError$1({
          statusCode: 405,
          name: "Method Not Allowed",
          statusMessage: `Method ${method} is not allowed on this route.`
        })
      };
    }
    return { matched, handler };
  };
  const isPreemptive = opts.preemptive || opts.preemtive;
  router.handler = eventHandler((event) => {
    const match = matchHandler(
      event.path,
      event.method.toLowerCase()
    );
    if ("error" in match) {
      if (isPreemptive) {
        throw match.error;
      } else {
        return;
      }
    }
    event.context.matchedRoute = match.matched;
    const params = match.matched.params || {};
    event.context.params = params;
    return Promise.resolve(match.handler(event)).then((res) => {
      if (res === void 0 && isPreemptive) {
        return null;
      }
      return res;
    });
  });
  router.handler.__resolve__ = async (path) => {
    path = withLeadingSlash(path);
    const match = matchHandler(path);
    if ("error" in match) {
      return;
    }
    let res = {
      route: match.matched.path,
      handler: match.handler
    };
    if (match.handler.__resolve__) {
      const _res = await match.handler.__resolve__(path);
      if (!_res) {
        return;
      }
      res = { ...res, ..._res };
    }
    return res;
  };
  return router;
}
function fromNodeMiddleware(handler) {
  if (isEventHandler(handler)) {
    return handler;
  }
  if (typeof handler !== "function") {
    throw new TypeError(
      "Invalid handler. It should be a function:",
      handler
    );
  }
  return eventHandler((event) => {
    return callNodeListener(
      handler,
      event.node.req,
      event.node.res
    );
  });
}
function toNodeListener(app) {
  const toNodeHandle = async function(req, res) {
    const event = createEvent(req, res);
    try {
      await app.handler(event);
    } catch (_error) {
      const error = createError$1(_error);
      if (!isError(_error)) {
        error.unhandled = true;
      }
      setResponseStatus(event, error.statusCode, error.statusMessage);
      if (app.options.onError) {
        await app.options.onError(error, event);
      }
      if (event.handled) {
        return;
      }
      if (error.unhandled || error.fatal) {
        console.error("[h3]", error.fatal ? "[fatal]" : "[unhandled]", error);
      }
      if (app.options.onBeforeResponse && !event._onBeforeResponseCalled) {
        await app.options.onBeforeResponse(event, { body: error });
      }
      await sendError(event, error, !!app.options.debug);
      if (app.options.onAfterResponse && !event._onAfterResponseCalled) {
        await app.options.onAfterResponse(event, { body: error });
      }
    }
  };
  return toNodeHandle;
}
function callNodeListener(handler, req, res) {
  const isMiddleware = handler.length > 2;
  return new Promise((resolve, reject) => {
    const next = (err) => {
      if (isMiddleware) {
        res.off("close", next);
        res.off("error", next);
      }
      return err ? reject(createError$1(err)) : resolve(void 0);
    };
    try {
      const returned = handler(req, res, next);
      if (isMiddleware && returned === void 0) {
        res.once("close", next);
        res.once("error", next);
      } else {
        resolve(returned);
      }
    } catch (error) {
      next(error);
    }
  });
}

function flatHooks(configHooks, hooks = {}, parentName) {
  for (const key in configHooks) {
    const subHook = configHooks[key];
    const name = parentName ? `${parentName}:${key}` : key;
    if (typeof subHook === "object" && subHook !== null) {
      flatHooks(subHook, hooks, name);
    } else if (typeof subHook === "function") {
      hooks[name] = subHook;
    }
  }
  return hooks;
}
const defaultTask = { run: (function_) => function_() };
const _createTask = () => defaultTask;
const createTask = typeof console.createTask !== "undefined" ? console.createTask : _createTask;
function serialTaskCaller(hooks, args) {
  const name = args.shift();
  const task = createTask(name);
  return hooks.reduce(
    (promise, hookFunction) => promise.then(() => task.run(() => hookFunction(...args))),
    Promise.resolve()
  );
}
function parallelTaskCaller(hooks, args) {
  const name = args.shift();
  const task = createTask(name);
  return Promise.all(hooks.map((hook) => task.run(() => hook(...args))));
}
function callEachWith(callbacks, arg0) {
  for (const callback of [...callbacks]) {
    callback(arg0);
  }
}

class Hookable {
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
    if (!name || typeof function_ !== "function") {
      return () => {
      };
    }
    const originalName = name;
    let dep;
    while (this._deprecatedHooks[name]) {
      dep = this._deprecatedHooks[name];
      name = dep.to;
    }
    if (dep && !options.allowDeprecated) {
      let message = dep.message;
      if (!message) {
        message = `${originalName} hook has been deprecated` + (dep.to ? `, please use ${dep.to}` : "");
      }
      if (!this._deprecatedMessages) {
        this._deprecatedMessages = /* @__PURE__ */ new Set();
      }
      if (!this._deprecatedMessages.has(message)) {
        console.warn(message);
        this._deprecatedMessages.add(message);
      }
    }
    if (!function_.name) {
      try {
        Object.defineProperty(function_, "name", {
          get: () => "_" + name.replace(/\W+/g, "_") + "_hook_cb",
          configurable: true
        });
      } catch {
      }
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
      if (typeof _unreg === "function") {
        _unreg();
      }
      _unreg = void 0;
      _function = void 0;
      return function_(...arguments_);
    };
    _unreg = this.hook(name, _function);
    return _unreg;
  }
  removeHook(name, function_) {
    if (this._hooks[name]) {
      const index = this._hooks[name].indexOf(function_);
      if (index !== -1) {
        this._hooks[name].splice(index, 1);
      }
      if (this._hooks[name].length === 0) {
        delete this._hooks[name];
      }
    }
  }
  deprecateHook(name, deprecated) {
    this._deprecatedHooks[name] = typeof deprecated === "string" ? { to: deprecated } : deprecated;
    const _hooks = this._hooks[name] || [];
    delete this._hooks[name];
    for (const hook of _hooks) {
      this.hook(name, hook);
    }
  }
  deprecateHooks(deprecatedHooks) {
    Object.assign(this._deprecatedHooks, deprecatedHooks);
    for (const name in deprecatedHooks) {
      this.deprecateHook(name, deprecatedHooks[name]);
    }
  }
  addHooks(configHooks) {
    const hooks = flatHooks(configHooks);
    const removeFns = Object.keys(hooks).map(
      (key) => this.hook(key, hooks[key])
    );
    return () => {
      for (const unreg of removeFns.splice(0, removeFns.length)) {
        unreg();
      }
    };
  }
  removeHooks(configHooks) {
    const hooks = flatHooks(configHooks);
    for (const key in hooks) {
      this.removeHook(key, hooks[key]);
    }
  }
  removeAllHooks() {
    for (const key in this._hooks) {
      delete this._hooks[key];
    }
  }
  callHook(name, ...arguments_) {
    arguments_.unshift(name);
    return this.callHookWith(serialTaskCaller, name, ...arguments_);
  }
  callHookParallel(name, ...arguments_) {
    arguments_.unshift(name);
    return this.callHookWith(parallelTaskCaller, name, ...arguments_);
  }
  callHookWith(caller, name, ...arguments_) {
    const event = this._before || this._after ? { name, args: arguments_, context: {} } : void 0;
    if (this._before) {
      callEachWith(this._before, event);
    }
    const result = caller(
      name in this._hooks ? [...this._hooks[name]] : [],
      arguments_
    );
    if (result instanceof Promise) {
      return result.finally(() => {
        if (this._after && event) {
          callEachWith(this._after, event);
        }
      });
    }
    if (this._after && event) {
      callEachWith(this._after, event);
    }
    return result;
  }
  beforeEach(function_) {
    this._before = this._before || [];
    this._before.push(function_);
    return () => {
      if (this._before !== void 0) {
        const index = this._before.indexOf(function_);
        if (index !== -1) {
          this._before.splice(index, 1);
        }
      }
    };
  }
  afterEach(function_) {
    this._after = this._after || [];
    this._after.push(function_);
    return () => {
      if (this._after !== void 0) {
        const index = this._after.indexOf(function_);
        if (index !== -1) {
          this._after.splice(index, 1);
        }
      }
    };
  }
}
function createHooks() {
  return new Hookable();
}

const s=globalThis.Headers,i=globalThis.AbortController,l=globalThis.fetch||(()=>{throw new Error("[node-fetch-native] Failed to fetch: `globalThis.fetch` is not available!")});

class FetchError extends Error {
  constructor(message, opts) {
    super(message, opts);
    this.name = "FetchError";
    if (opts?.cause && !this.cause) {
      this.cause = opts.cause;
    }
  }
}
function createFetchError(ctx) {
  const errorMessage = ctx.error?.message || ctx.error?.toString() || "";
  const method = ctx.request?.method || ctx.options?.method || "GET";
  const url = ctx.request?.url || String(ctx.request) || "/";
  const requestStr = `[${method}] ${JSON.stringify(url)}`;
  const statusStr = ctx.response ? `${ctx.response.status} ${ctx.response.statusText}` : "<no response>";
  const message = `${requestStr}: ${statusStr}${errorMessage ? ` ${errorMessage}` : ""}`;
  const fetchError = new FetchError(
    message,
    ctx.error ? { cause: ctx.error } : void 0
  );
  for (const key of ["request", "options", "response"]) {
    Object.defineProperty(fetchError, key, {
      get() {
        return ctx[key];
      }
    });
  }
  for (const [key, refKey] of [
    ["data", "_data"],
    ["status", "status"],
    ["statusCode", "status"],
    ["statusText", "statusText"],
    ["statusMessage", "statusText"]
  ]) {
    Object.defineProperty(fetchError, key, {
      get() {
        return ctx.response && ctx.response[refKey];
      }
    });
  }
  return fetchError;
}

const payloadMethods = new Set(
  Object.freeze(["PATCH", "POST", "PUT", "DELETE"])
);
function isPayloadMethod(method = "GET") {
  return payloadMethods.has(method.toUpperCase());
}
function isJSONSerializable(value) {
  if (value === void 0) {
    return false;
  }
  const t = typeof value;
  if (t === "string" || t === "number" || t === "boolean" || t === null) {
    return true;
  }
  if (t !== "object") {
    return false;
  }
  if (Array.isArray(value)) {
    return true;
  }
  if (value.buffer) {
    return false;
  }
  if (value instanceof FormData || value instanceof URLSearchParams) {
    return false;
  }
  return value.constructor && value.constructor.name === "Object" || typeof value.toJSON === "function";
}
const textTypes = /* @__PURE__ */ new Set([
  "image/svg",
  "application/xml",
  "application/xhtml",
  "application/html"
]);
const JSON_RE = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i;
function detectResponseType(_contentType = "") {
  if (!_contentType) {
    return "json";
  }
  const contentType = _contentType.split(";").shift() || "";
  if (JSON_RE.test(contentType)) {
    return "json";
  }
  if (contentType === "text/event-stream") {
    return "stream";
  }
  if (textTypes.has(contentType) || contentType.startsWith("text/")) {
    return "text";
  }
  return "blob";
}
function resolveFetchOptions(request, input, defaults, Headers) {
  const headers = mergeHeaders(
    input?.headers ?? request?.headers,
    defaults?.headers,
    Headers
  );
  let query;
  if (defaults?.query || defaults?.params || input?.params || input?.query) {
    query = {
      ...defaults?.params,
      ...defaults?.query,
      ...input?.params,
      ...input?.query
    };
  }
  return {
    ...defaults,
    ...input,
    query,
    params: query,
    headers
  };
}
function mergeHeaders(input, defaults, Headers) {
  if (!defaults) {
    return new Headers(input);
  }
  const headers = new Headers(defaults);
  if (input) {
    for (const [key, value] of Symbol.iterator in input || Array.isArray(input) ? input : new Headers(input)) {
      headers.set(key, value);
    }
  }
  return headers;
}
async function callHooks(context, hooks) {
  if (hooks) {
    if (Array.isArray(hooks)) {
      for (const hook of hooks) {
        await hook(context);
      }
    } else {
      await hooks(context);
    }
  }
}

const retryStatusCodes = /* @__PURE__ */ new Set([
  408,
  // Request Timeout
  409,
  // Conflict
  425,
  // Too Early (Experimental)
  429,
  // Too Many Requests
  500,
  // Internal Server Error
  502,
  // Bad Gateway
  503,
  // Service Unavailable
  504
  // Gateway Timeout
]);
const nullBodyResponses = /* @__PURE__ */ new Set([101, 204, 205, 304]);
function createFetch(globalOptions = {}) {
  const {
    fetch = globalThis.fetch,
    Headers = globalThis.Headers,
    AbortController = globalThis.AbortController
  } = globalOptions;
  async function onError(context) {
    const isAbort = context.error && context.error.name === "AbortError" && !context.options.timeout || false;
    if (context.options.retry !== false && !isAbort) {
      let retries;
      if (typeof context.options.retry === "number") {
        retries = context.options.retry;
      } else {
        retries = isPayloadMethod(context.options.method) ? 0 : 1;
      }
      const responseCode = context.response && context.response.status || 500;
      if (retries > 0 && (Array.isArray(context.options.retryStatusCodes) ? context.options.retryStatusCodes.includes(responseCode) : retryStatusCodes.has(responseCode))) {
        const retryDelay = typeof context.options.retryDelay === "function" ? context.options.retryDelay(context) : context.options.retryDelay || 0;
        if (retryDelay > 0) {
          await new Promise((resolve) => setTimeout(resolve, retryDelay));
        }
        return $fetchRaw(context.request, {
          ...context.options,
          retry: retries - 1
        });
      }
    }
    const error = createFetchError(context);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(error, $fetchRaw);
    }
    throw error;
  }
  const $fetchRaw = async function $fetchRaw2(_request, _options = {}) {
    const context = {
      request: _request,
      options: resolveFetchOptions(
        _request,
        _options,
        globalOptions.defaults,
        Headers
      ),
      response: void 0,
      error: void 0
    };
    if (context.options.method) {
      context.options.method = context.options.method.toUpperCase();
    }
    if (context.options.onRequest) {
      await callHooks(context, context.options.onRequest);
      if (!(context.options.headers instanceof Headers)) {
        context.options.headers = new Headers(
          context.options.headers || {}
          /* compat */
        );
      }
    }
    if (typeof context.request === "string") {
      if (context.options.baseURL) {
        context.request = withBase(context.request, context.options.baseURL);
      }
      if (context.options.query) {
        context.request = withQuery(context.request, context.options.query);
        delete context.options.query;
      }
      if ("query" in context.options) {
        delete context.options.query;
      }
      if ("params" in context.options) {
        delete context.options.params;
      }
    }
    if (context.options.body && isPayloadMethod(context.options.method)) {
      if (isJSONSerializable(context.options.body)) {
        const contentType = context.options.headers.get("content-type");
        if (typeof context.options.body !== "string") {
          context.options.body = contentType === "application/x-www-form-urlencoded" ? new URLSearchParams(
            context.options.body
          ).toString() : JSON.stringify(context.options.body);
        }
        if (!contentType) {
          context.options.headers.set("content-type", "application/json");
        }
        if (!context.options.headers.has("accept")) {
          context.options.headers.set("accept", "application/json");
        }
      } else if (
        // ReadableStream Body
        "pipeTo" in context.options.body && typeof context.options.body.pipeTo === "function" || // Node.js Stream Body
        typeof context.options.body.pipe === "function"
      ) {
        if (!("duplex" in context.options)) {
          context.options.duplex = "half";
        }
      }
    }
    let abortTimeout;
    if (!context.options.signal && context.options.timeout) {
      const controller = new AbortController();
      abortTimeout = setTimeout(() => {
        const error = new Error(
          "[TimeoutError]: The operation was aborted due to timeout"
        );
        error.name = "TimeoutError";
        error.code = 23;
        controller.abort(error);
      }, context.options.timeout);
      context.options.signal = controller.signal;
    }
    try {
      context.response = await fetch(
        context.request,
        context.options
      );
    } catch (error) {
      context.error = error;
      if (context.options.onRequestError) {
        await callHooks(
          context,
          context.options.onRequestError
        );
      }
      return await onError(context);
    } finally {
      if (abortTimeout) {
        clearTimeout(abortTimeout);
      }
    }
    const hasBody = (context.response.body || // https://github.com/unjs/ofetch/issues/324
    // https://github.com/unjs/ofetch/issues/294
    // https://github.com/JakeChampion/fetch/issues/1454
    context.response._bodyInit) && !nullBodyResponses.has(context.response.status) && context.options.method !== "HEAD";
    if (hasBody) {
      const responseType = (context.options.parseResponse ? "json" : context.options.responseType) || detectResponseType(context.response.headers.get("content-type") || "");
      switch (responseType) {
        case "json": {
          const data = await context.response.text();
          const parseFunction = context.options.parseResponse || destr;
          context.response._data = parseFunction(data);
          break;
        }
        case "stream": {
          context.response._data = context.response.body || context.response._bodyInit;
          break;
        }
        default: {
          context.response._data = await context.response[responseType]();
        }
      }
    }
    if (context.options.onResponse) {
      await callHooks(
        context,
        context.options.onResponse
      );
    }
    if (!context.options.ignoreResponseError && context.response.status >= 400 && context.response.status < 600) {
      if (context.options.onResponseError) {
        await callHooks(
          context,
          context.options.onResponseError
        );
      }
      return await onError(context);
    }
    return context.response;
  };
  const $fetch = async function $fetch2(request, options) {
    const r = await $fetchRaw(request, options);
    return r._data;
  };
  $fetch.raw = $fetchRaw;
  $fetch.native = (...args) => fetch(...args);
  $fetch.create = (defaultOptions = {}, customGlobalOptions = {}) => createFetch({
    ...globalOptions,
    ...customGlobalOptions,
    defaults: {
      ...globalOptions.defaults,
      ...customGlobalOptions.defaults,
      ...defaultOptions
    }
  });
  return $fetch;
}

function createNodeFetch() {
  const useKeepAlive = JSON.parse(process.env.FETCH_KEEP_ALIVE || "false");
  if (!useKeepAlive) {
    return l;
  }
  const agentOptions = { keepAlive: true };
  const httpAgent = new Bt.Agent(agentOptions);
  const httpsAgent = new zs.Agent(agentOptions);
  const nodeFetchOptions = {
    agent(parsedURL) {
      return parsedURL.protocol === "http:" ? httpAgent : httpsAgent;
    }
  };
  return function nodeFetchWithKeepAlive(input, init) {
    return l(input, { ...nodeFetchOptions, ...init });
  };
}
const fetch$1 = globalThis.fetch ? (...args) => globalThis.fetch(...args) : createNodeFetch();
const Headers$1 = globalThis.Headers || s;
const AbortController$1 = globalThis.AbortController || i;
const ofetch = createFetch({ fetch: fetch$1, Headers: Headers$1, AbortController: AbortController$1 });
const $fetch$1 = ofetch;

function wrapToPromise(value) {
  if (!value || typeof value.then !== "function") {
    return Promise.resolve(value);
  }
  return value;
}
function asyncCall(function_, ...arguments_) {
  try {
    return wrapToPromise(function_(...arguments_));
  } catch (error) {
    return Promise.reject(error);
  }
}
function isPrimitive$1(value) {
  const type = typeof value;
  return value === null || type !== "object" && type !== "function";
}
function isPureObject(value) {
  const proto = Object.getPrototypeOf(value);
  return !proto || proto.isPrototypeOf(Object);
}
function stringify(value) {
  if (isPrimitive$1(value)) {
    return String(value);
  }
  if (isPureObject(value) || Array.isArray(value)) {
    return JSON.stringify(value);
  }
  if (typeof value.toJSON === "function") {
    return stringify(value.toJSON());
  }
  throw new Error("[unstorage] Cannot stringify value!");
}
const BASE64_PREFIX = "base64:";
function serializeRaw(value) {
  if (typeof value === "string") {
    return value;
  }
  return BASE64_PREFIX + base64Encode(value);
}
function deserializeRaw(value) {
  if (typeof value !== "string") {
    return value;
  }
  if (!value.startsWith(BASE64_PREFIX)) {
    return value;
  }
  return base64Decode(value.slice(BASE64_PREFIX.length));
}
function base64Decode(input) {
  if (globalThis.Buffer) {
    return Buffer.from(input, "base64");
  }
  return Uint8Array.from(
    globalThis.atob(input),
    (c) => c.codePointAt(0)
  );
}
function base64Encode(input) {
  if (globalThis.Buffer) {
    return Buffer.from(input).toString("base64");
  }
  return globalThis.btoa(String.fromCodePoint(...input));
}

const storageKeyProperties = [
  "has",
  "hasItem",
  "get",
  "getItem",
  "getItemRaw",
  "set",
  "setItem",
  "setItemRaw",
  "del",
  "remove",
  "removeItem",
  "getMeta",
  "setMeta",
  "removeMeta",
  "getKeys",
  "clear",
  "mount",
  "unmount"
];
const nonItemKeyProperties = /* @__PURE__ */ new Set([
  "getKeys",
  "clear",
  "mount",
  "unmount"
]);
function prefixStorage(storage, base) {
  if (base?.includes("?")) {
    throw new Error(`[unstorage] Invalid base: ${JSON.stringify(base)}`);
  }
  base = normalizeBaseKey(base);
  if (!base) {
    return storage;
  }
  const itemKey = (key) => {
    if (!normalizeKey$1(key)) {
      throw new Error(`[unstorage] Invalid key: ${JSON.stringify(key)}`);
    }
    return base + key;
  };
  const nsStorage = { ...storage };
  for (const property of storageKeyProperties) {
    nsStorage[property] = nonItemKeyProperties.has(property) ? (key = "", ...args) => (
      // @ts-ignore
      storage[property](base + key, ...args)
    ) : async (key = "", ...args) => (
      // @ts-ignore
      storage[property](itemKey(key), ...args)
    );
  }
  nsStorage.getKeys = (key = "", ...arguments_) => storage.getKeys(base + key, ...arguments_).then((keys) => keys.map((key2) => key2.slice(base.length)));
  nsStorage.keys = nsStorage.getKeys;
  nsStorage.getItems = async (items, commonOptions) => {
    const prefixedItems = items.map(
      (item) => typeof item === "string" ? itemKey(item) : { ...item, key: itemKey(item.key) }
    );
    const results = await storage.getItems(prefixedItems, commonOptions);
    return results.map((entry) => ({
      key: entry.key.slice(base.length),
      value: entry.value
    }));
  };
  nsStorage.setItems = async (items, commonOptions) => {
    const prefixedItems = items.map((item) => ({
      key: itemKey(item.key),
      value: item.value,
      options: item.options
    }));
    return storage.setItems(prefixedItems, commonOptions);
  };
  return nsStorage;
}
function normalizeKey$1(key) {
  if (!key) {
    return "";
  }
  return key.split("?")[0]?.replace(/[/\\]/g, ":").replace(/:+/g, ":").replace(/^:|:$/g, "") || "";
}
function hasDotSegment(key) {
  return key.split(":").some((segment) => segment === "." || segment === "..");
}
function joinKeys(...keys) {
  return normalizeKey$1(keys.join(":"));
}
function normalizeBaseKey(base) {
  base = normalizeKey$1(base);
  return base ? base + ":" : "";
}
function filterKeyByDepth(key, depth) {
  if (depth === void 0) {
    return true;
  }
  let substrCount = 0;
  let index = key.indexOf(":");
  while (index > -1) {
    substrCount++;
    index = key.indexOf(":", index + 1);
  }
  return substrCount <= depth;
}
function filterKeyByBase(key, base) {
  if (base) {
    return key.startsWith(base) && key[key.length - 1] !== "$";
  }
  return key[key.length - 1] !== "$";
}

function defineDriver$1(factory) {
  return factory;
}

const DRIVER_NAME$1 = "memory";
const memory = defineDriver$1(() => {
  const data = /* @__PURE__ */ new Map();
  return {
    name: DRIVER_NAME$1,
    getInstance: () => data,
    hasItem(key) {
      return data.has(key);
    },
    getItem(key) {
      return data.get(key) ?? null;
    },
    getItemRaw(key) {
      return data.get(key) ?? null;
    },
    setItem(key, value) {
      data.set(key, value);
    },
    setItemRaw(key, value) {
      data.set(key, value);
    },
    removeItem(key) {
      data.delete(key);
    },
    getKeys() {
      return [...data.keys()];
    },
    clear() {
      data.clear();
    },
    dispose() {
      data.clear();
    }
  };
});

function createStorage(options = {}) {
  const context = {
    mounts: { "": options.driver || memory() },
    mountpoints: [""],
    watching: false,
    watchListeners: [],
    unwatch: {}
  };
  const normalizeItemKey = (key) => {
    const normalizedKey = normalizeKey$1(key);
    if (!normalizedKey || hasDotSegment(normalizedKey)) {
      throw new Error(`[unstorage] Invalid key: ${JSON.stringify(key)}`);
    }
    return normalizedKey;
  };
  const normalizeBase = (base) => {
    const normalizedBase = normalizeBaseKey(base);
    if (hasDotSegment(normalizedBase)) {
      throw new Error(`[unstorage] Invalid base: ${JSON.stringify(base)}`);
    }
    return normalizedBase;
  };
  const getMount = (key) => {
    for (const base of context.mountpoints) {
      if (key.startsWith(base)) {
        return {
          base,
          relativeKey: key.slice(base.length),
          driver: context.mounts[base]
        };
      }
    }
    return {
      base: "",
      relativeKey: key,
      driver: context.mounts[""]
    };
  };
  const getMounts = (base, includeParent) => {
    return context.mountpoints.filter(
      (mountpoint) => mountpoint.startsWith(base) || includeParent && base.startsWith(mountpoint)
    ).map((mountpoint) => ({
      relativeBase: base.length > mountpoint.length ? base.slice(mountpoint.length) : void 0,
      mountpoint,
      driver: context.mounts[mountpoint]
    }));
  };
  const onChange = (event, key) => {
    if (!context.watching) {
      return;
    }
    key = normalizeKey$1(key);
    for (const listener of context.watchListeners) {
      listener(event, key);
    }
  };
  const startWatch = async () => {
    if (context.watching) {
      return;
    }
    context.watching = true;
    for (const mountpoint in context.mounts) {
      context.unwatch[mountpoint] = await watch(
        context.mounts[mountpoint],
        onChange,
        mountpoint
      );
    }
  };
  const stopWatch = async () => {
    if (!context.watching) {
      return;
    }
    for (const mountpoint in context.unwatch) {
      await context.unwatch[mountpoint]();
    }
    context.unwatch = {};
    context.watching = false;
  };
  const runBatch = (items, commonOptions, cb) => {
    const batches = /* @__PURE__ */ new Map();
    const getBatch = (mount) => {
      let batch = batches.get(mount.base);
      if (!batch) {
        batch = {
          driver: mount.driver,
          base: mount.base,
          items: []
        };
        batches.set(mount.base, batch);
      }
      return batch;
    };
    for (const item of items) {
      const isStringItem = typeof item === "string";
      const key = normalizeItemKey(isStringItem ? item : item.key);
      const value = isStringItem ? void 0 : item.value;
      const options2 = isStringItem || !item.options ? commonOptions : { ...commonOptions, ...item.options };
      const mount = getMount(key);
      getBatch(mount).items.push({
        key,
        value,
        relativeKey: mount.relativeKey,
        options: options2
      });
    }
    return Promise.all([...batches.values()].map((batch) => cb(batch))).then(
      (r) => r.flat()
    );
  };
  const storage = {
    // Item
    async hasItem(key, opts = {}) {
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      return asyncCall(driver.hasItem, relativeKey, opts);
    },
    async getItem(key, opts = {}) {
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      return asyncCall(driver.getItem, relativeKey, opts).then(
        (value) => destr(value)
      );
    },
    async getItems(items, commonOptions = {}) {
      return runBatch(items, commonOptions, (batch) => {
        if (batch.driver.getItems) {
          return asyncCall(
            batch.driver.getItems,
            batch.items.map((item) => ({
              key: item.relativeKey,
              options: item.options
            })),
            commonOptions
          ).then(
            (r) => r.map((item) => ({
              key: joinKeys(batch.base, item.key),
              value: destr(item.value)
            }))
          );
        }
        return Promise.all(
          batch.items.map((item) => {
            return asyncCall(
              batch.driver.getItem,
              item.relativeKey,
              item.options
            ).then((value) => ({
              key: item.key,
              value: destr(value)
            }));
          })
        );
      });
    },
    async getItemRaw(key, opts = {}) {
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (driver.getItemRaw) {
        return asyncCall(driver.getItemRaw, relativeKey, opts);
      }
      return asyncCall(driver.getItem, relativeKey, opts).then(
        (value) => deserializeRaw(value)
      );
    },
    async setItem(key, value, opts = {}) {
      if (value === void 0) {
        return storage.removeItem(key);
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (!driver.setItem) {
        return;
      }
      await asyncCall(driver.setItem, relativeKey, stringify(value), opts);
      if (!driver.watch) {
        onChange("update", key);
      }
    },
    async setItems(items, commonOptions) {
      await runBatch(items, commonOptions, async (batch) => {
        if (batch.driver.setItems) {
          return asyncCall(
            batch.driver.setItems,
            batch.items.map((item) => ({
              key: item.relativeKey,
              value: stringify(item.value),
              options: item.options
            })),
            commonOptions
          );
        }
        if (!batch.driver.setItem) {
          return;
        }
        await Promise.all(
          batch.items.map((item) => {
            return asyncCall(
              batch.driver.setItem,
              item.relativeKey,
              stringify(item.value),
              item.options
            );
          })
        );
      });
    },
    async setItemRaw(key, value, opts = {}) {
      if (value === void 0) {
        return storage.removeItem(key, opts);
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (driver.setItemRaw) {
        await asyncCall(driver.setItemRaw, relativeKey, value, opts);
      } else if (driver.setItem) {
        await asyncCall(driver.setItem, relativeKey, serializeRaw(value), opts);
      } else {
        return;
      }
      if (!driver.watch) {
        onChange("update", key);
      }
    },
    async removeItem(key, opts = {}) {
      if (typeof opts === "boolean") {
        opts = { removeMeta: opts };
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (!driver.removeItem) {
        return;
      }
      await asyncCall(driver.removeItem, relativeKey, opts);
      if (opts.removeMeta || opts.removeMata) {
        await asyncCall(driver.removeItem, relativeKey + "$", opts);
      }
      if (!driver.watch) {
        onChange("remove", key);
      }
    },
    // Meta
    async getMeta(key, opts = {}) {
      if (typeof opts === "boolean") {
        opts = { nativeOnly: opts };
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      const meta = /* @__PURE__ */ Object.create(null);
      if (driver.getMeta) {
        Object.assign(meta, await asyncCall(driver.getMeta, relativeKey, opts));
      }
      if (!opts.nativeOnly) {
        const value = await asyncCall(
          driver.getItem,
          relativeKey + "$",
          opts
        ).then((value_) => destr(value_));
        if (value && typeof value === "object") {
          if (typeof value.atime === "string") {
            value.atime = new Date(value.atime);
          }
          if (typeof value.mtime === "string") {
            value.mtime = new Date(value.mtime);
          }
          Object.assign(meta, value);
        }
      }
      return meta;
    },
    async setMeta(key, value, opts = {}) {
      return this.setItem(normalizeItemKey(key) + "$", value, opts);
    },
    async removeMeta(key, opts = {}) {
      return this.removeItem(normalizeItemKey(key) + "$", opts);
    },
    // Keys
    async getKeys(base, opts = {}) {
      base = normalizeBase(base);
      const mounts = getMounts(base, true);
      let maskedMounts = [];
      const allKeys = [];
      let allMountsSupportMaxDepth = true;
      for (const mount of mounts) {
        if (!mount.driver.flags?.maxDepth) {
          allMountsSupportMaxDepth = false;
        }
        const rawKeys = await asyncCall(
          mount.driver.getKeys,
          mount.relativeBase,
          opts
        );
        for (const key of rawKeys) {
          const fullKey = mount.mountpoint + normalizeKey$1(key);
          if (!maskedMounts.some((p) => fullKey.startsWith(p))) {
            allKeys.push(fullKey);
          }
        }
        maskedMounts = [
          mount.mountpoint,
          ...maskedMounts.filter((p) => !p.startsWith(mount.mountpoint))
        ];
      }
      const shouldFilterByDepth = opts.maxDepth !== void 0 && !allMountsSupportMaxDepth;
      return allKeys.filter(
        (key) => (!shouldFilterByDepth || filterKeyByDepth(key, opts.maxDepth)) && filterKeyByBase(key, base)
      );
    },
    // Utils
    async clear(base, opts = {}) {
      base = normalizeBase(base);
      await Promise.all(
        getMounts(base, false).map(async (m) => {
          if (m.driver.clear) {
            return asyncCall(m.driver.clear, m.relativeBase, opts);
          }
          if (m.driver.removeItem) {
            const keys = await m.driver.getKeys(m.relativeBase || "", opts);
            return Promise.all(
              keys.map((key) => m.driver.removeItem(key, opts))
            );
          }
        })
      );
    },
    async dispose() {
      await Promise.all(
        Object.values(context.mounts).map((driver) => dispose(driver))
      );
    },
    async watch(callback) {
      await startWatch();
      context.watchListeners.push(callback);
      return async () => {
        context.watchListeners = context.watchListeners.filter(
          (listener) => listener !== callback
        );
        if (context.watchListeners.length === 0) {
          await stopWatch();
        }
      };
    },
    async unwatch() {
      context.watchListeners = [];
      await stopWatch();
    },
    // Mount
    mount(base, driver) {
      base = normalizeBase(base);
      if (base && context.mounts[base]) {
        throw new Error(`already mounted at ${base}`);
      }
      if (base) {
        context.mountpoints.push(base);
        context.mountpoints.sort((a, b) => b.length - a.length);
      }
      context.mounts[base] = driver;
      if (context.watching) {
        Promise.resolve(watch(driver, onChange, base)).then((unwatcher) => {
          context.unwatch[base] = unwatcher;
        }).catch(console.error);
      }
      return storage;
    },
    async unmount(base, _dispose = true) {
      base = normalizeBaseKey(base);
      if (!base || !context.mounts[base]) {
        return;
      }
      if (context.watching && base in context.unwatch) {
        context.unwatch[base]?.();
        delete context.unwatch[base];
      }
      if (_dispose) {
        await dispose(context.mounts[base]);
      }
      context.mountpoints = context.mountpoints.filter((key) => key !== base);
      delete context.mounts[base];
    },
    getMount(key = "") {
      key = normalizeKey$1(key) + ":";
      const m = getMount(key);
      return {
        driver: m.driver,
        base: m.base
      };
    },
    getMounts(base = "", opts = {}) {
      base = normalizeKey$1(base);
      const mounts = getMounts(base, opts.parents);
      return mounts.map((m) => ({
        driver: m.driver,
        base: m.mountpoint
      }));
    },
    // Aliases
    keys: (base, opts = {}) => storage.getKeys(base, opts),
    get: (key, opts = {}) => storage.getItem(key, opts),
    set: (key, value, opts = {}) => storage.setItem(key, value, opts),
    has: (key, opts = {}) => storage.hasItem(key, opts),
    del: (key, opts = {}) => storage.removeItem(key, opts),
    remove: (key, opts = {}) => storage.removeItem(key, opts)
  };
  return storage;
}
function watch(driver, onChange, base) {
  return driver.watch ? driver.watch((event, key) => onChange(event, base + key)) : () => {
  };
}
async function dispose(driver) {
  if (typeof driver.dispose === "function") {
    await asyncCall(driver.dispose);
  }
}

const _assets = {
  ["i18n:104a5591.json"]: {
    import: () => import('../raw/104a5591.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"2ac3-u8237E4US0yUZNed46wfGCpEGxg\"","mtime":"2026-12-09T01:38:47.847Z"}
  },
  ["i18n:13cd2862.json"]: {
    import: () => import('../raw/13cd2862.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"b514-2KI+rqmk58psxndAKacVyEpIAkg\"","mtime":"2026-12-09T01:38:47.867Z"}
  },
  ["i18n:23962b2c.json"]: {
    import: () => import('../raw/23962b2c.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"c874-eruQ8c5s2VJTWcvai32C7e2pCtA\"","mtime":"2026-12-09T01:38:47.897Z"}
  },
  ["i18n:323787b3.json"]: {
    import: () => import('../raw/323787b3.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"28d6-Ts4y6f4mYUBeZ3+Pr6GfPd7Cto0\"","mtime":"2026-12-09T01:38:47.887Z"}
  },
  ["i18n:3aafbc8a.json"]: {
    import: () => import('../raw/3aafbc8a.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"2d6b-foKYVbATC54fiQws1eI94llUOL4\"","mtime":"2026-12-09T01:38:47.877Z"}
  },
  ["i18n:41c3ab6b.json"]: {
    import: () => import('../raw/41c3ab6b.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"b9b6-S9jsDa9dyzHb0LzUj1Lo6HFMc0A\"","mtime":"2026-12-09T01:38:47.877Z"}
  },
  ["i18n:5fd8f36a.json"]: {
    import: () => import('../raw/5fd8f36a.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"25d8-MNJALRq2SAyw5lzad2EOpp/98dE\"","mtime":"2026-12-09T01:38:47.857Z"}
  },
  ["i18n:63575a76.json"]: {
    import: () => import('../raw/63575a76.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"5ca-w3fFp7bQh+W1TX39+uZiMMYB80o\"","mtime":"2026-12-09T01:38:47.877Z"}
  },
  ["i18n:636a0c40.json"]: {
    import: () => import('../raw/636a0c40.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"6ad-x1DRUYjod3Ctcd5VFOZp+UJ3JAQ\"","mtime":"2026-12-09T01:38:47.847Z"}
  },
  ["i18n:7c6667f5.json"]: {
    import: () => import('../raw/7c6667f5.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"ab59-1+0t429YJxdKljN2pKLCVzWT8TY\"","mtime":"2026-12-09T01:38:47.897Z"}
  },
  ["i18n:7f4c96f7.json"]: {
    import: () => import('../raw/7f4c96f7.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"2506-Zec0mN7dBPfIV+VhhnhVGUclsVc\"","mtime":"2026-12-09T01:38:47.847Z"}
  },
  ["i18n:a2354099.json"]: {
    import: () => import('../raw/a2354099.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"8ba7-krUa5+MSP/d1EbSKsxOuvgdlTho\"","mtime":"2026-12-09T01:38:47.867Z"}
  },
  ["i18n:b003008f.json"]: {
    import: () => import('../raw/b003008f.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"751-xc4RdWHcbzcWYu0G9etL9qn6nyk\"","mtime":"2026-12-09T01:38:47.877Z"}
  },
  ["i18n:c36bcc02.json"]: {
    import: () => import('../raw/c36bcc02.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"c3ef-QzEqdiK/hzapqjwdL2Iy6fVjuWk\"","mtime":"2026-12-09T01:38:47.887Z"}
  },
  ["i18n:cf78715a.json"]: {
    import: () => import('../raw/cf78715a.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"548-oy4vA0sKBftbpMzerSZ4rhJXIoQ\"","mtime":"2026-12-09T01:38:47.847Z"}
  },
  ["i18n:de1adb12.json"]: {
    import: () => import('../raw/de1adb12.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"2710-njXhAtup8fSvktst8FhxPcouddw\"","mtime":"2026-12-09T01:38:47.887Z"}
  },
  ["i18n:de46a1a9.json"]: {
    import: () => import('../raw/de46a1a9.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"22cf-1n1XhJP5joO5Pil2IiG7n8MSddQ\"","mtime":"2026-12-09T01:38:47.857Z"}
  },
  ["i18n:e830a6ce.json"]: {
    import: () => import('../raw/e830a6ce.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"a0f5-o0rLH2Ll9yp2Ccded5TVhfiutWc\"","mtime":"2026-12-09T01:38:47.867Z"}
  },
  ["i18n:ea9b212c.json"]: {
    import: () => import('../raw/ea9b212c.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"9313-AZMLoe37AX3wpOoKzfNeAW6MtPA\"","mtime":"2026-12-09T01:38:47.897Z"}
  },
  ["i18n:f6cb9b54.json"]: {
    import: () => import('../raw/f6cb9b54.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"2603-jnamC541evfb3LX0YvjNeFTdDxE\"","mtime":"2026-12-09T01:38:47.887Z"}
  }
};

const normalizeKey = function normalizeKey(key) {
  if (!key) {
    return "";
  }
  return key.split("?")[0]?.replace(/[/\\]/g, ":").replace(/:+/g, ":").replace(/^:|:$/g, "") || "";
};

const assets$1 = {
  getKeys() {
    return Promise.resolve(Object.keys(_assets))
  },
  hasItem (id) {
    id = normalizeKey(id);
    return Promise.resolve(id in _assets)
  },
  getItem (id) {
    id = normalizeKey(id);
    return Promise.resolve(_assets[id] ? _assets[id].import() : null)
  },
  getMeta (id) {
    id = normalizeKey(id);
    return Promise.resolve(_assets[id] ? _assets[id].meta : {})
  }
};

function defineDriver(factory) {
  return factory;
}
function createError(driver, message, opts) {
  const err = new Error(`[unstorage] [${driver}] ${message}`, opts);
  if (Error.captureStackTrace) {
    Error.captureStackTrace(err, createError);
  }
  return err;
}
function createRequiredError(driver, name) {
  if (Array.isArray(name)) {
    return createError(
      driver,
      `Missing some of the required options ${name.map((n) => "`" + n + "`").join(", ")}`
    );
  }
  return createError(driver, `Missing required option \`${name}\`.`);
}

function ignoreNotfound(err) {
  return err.code === "ENOENT" || err.code === "EISDIR" ? null : err;
}
function ignoreExists(err) {
  return err.code === "EEXIST" ? null : err;
}
async function writeFile(path, data, encoding) {
  await ensuredir(dirname$1(path));
  return promises.writeFile(path, data, encoding);
}
function readFile(path, encoding) {
  return promises.readFile(path, encoding ?? null).catch(ignoreNotfound);
}
function unlink(path) {
  return promises.unlink(path).catch(ignoreNotfound);
}
function readdir(dir) {
  return promises.readdir(dir, { withFileTypes: true }).catch(ignoreNotfound).then((r) => r || []);
}
async function ensuredir(dir) {
  if (existsSync(dir)) {
    return;
  }
  await ensuredir(dirname$1(dir)).catch(ignoreExists);
  await promises.mkdir(dir).catch(ignoreExists);
}
async function readdirRecursive(dir, ignore, maxDepth) {
  if (ignore && ignore(dir)) {
    return [];
  }
  const entries = await readdir(dir);
  const files = [];
  await Promise.all(
    entries.map(async (entry) => {
      const entryPath = resolve$2(dir, entry.name);
      if (entry.isDirectory()) {
        if (maxDepth === void 0 || maxDepth > 0) {
          const dirFiles = await readdirRecursive(
            entryPath,
            ignore,
            maxDepth === void 0 ? void 0 : maxDepth - 1
          );
          files.push(...dirFiles.map((f) => entry.name + "/" + f));
        }
      } else {
        if (!(ignore && ignore(entry.name))) {
          files.push(entry.name);
        }
      }
    })
  );
  return files;
}
async function rmRecursive(dir) {
  const entries = await readdir(dir);
  await Promise.all(
    entries.map((entry) => {
      const entryPath = resolve$2(dir, entry.name);
      if (entry.isDirectory()) {
        return rmRecursive(entryPath).then(() => promises.rmdir(entryPath));
      } else {
        return promises.unlink(entryPath);
      }
    })
  );
}

const PATH_TRAVERSE_RE = /\.\.:|\.\.$/;
const DRIVER_NAME = "fs-lite";
const unstorage_47drivers_47fs_45lite = defineDriver((opts = {}) => {
  if (!opts.base) {
    throw createRequiredError(DRIVER_NAME, "base");
  }
  opts.base = resolve$2(opts.base);
  const r = (key) => {
    if (PATH_TRAVERSE_RE.test(key)) {
      throw createError(
        DRIVER_NAME,
        `Invalid key: ${JSON.stringify(key)}. It should not contain .. segments`
      );
    }
    const resolved = join(opts.base, key.replace(/:/g, "/"));
    return resolved;
  };
  return {
    name: DRIVER_NAME,
    options: opts,
    flags: {
      maxDepth: true
    },
    hasItem(key) {
      return existsSync(r(key));
    },
    getItem(key) {
      return readFile(r(key), "utf8");
    },
    getItemRaw(key) {
      return readFile(r(key));
    },
    async getMeta(key) {
      const { atime, mtime, size, birthtime, ctime } = await promises.stat(r(key)).catch(() => ({}));
      return { atime, mtime, size, birthtime, ctime };
    },
    setItem(key, value) {
      if (opts.readOnly) {
        return;
      }
      return writeFile(r(key), value, "utf8");
    },
    setItemRaw(key, value) {
      if (opts.readOnly) {
        return;
      }
      return writeFile(r(key), value);
    },
    removeItem(key) {
      if (opts.readOnly) {
        return;
      }
      return unlink(r(key));
    },
    getKeys(_base, topts) {
      return readdirRecursive(r("."), opts.ignore, topts?.maxDepth);
    },
    async clear() {
      if (opts.readOnly || opts.noClear) {
        return;
      }
      await rmRecursive(r("."));
    }
  };
});

const storage$3 = createStorage({});

storage$3.mount('/assets', assets$1);

storage$3.mount('data', unstorage_47drivers_47fs_45lite({"driver":"fsLite","base":"./.data/kv"}));

function useStorage(base = "") {
  return base ? prefixStorage(storage$3, base) : storage$3;
}

function serialize$1(input) {
	if (typeof input === "string") return `'${input}'`;
	return new Serializer().serialize(input);
}
const asciiOrder = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz";
const asciiWeights = /*@__PURE__*/ (function() {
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
const Serializer = /*@__PURE__*/ (function() {
	class Serializer {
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
				case "string": return noQuotes ? value : `'${value}'`;
				case "bigint": return `${value}n`;
				case "object": return this.$object(value);
				case "function": return this.$function(value);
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
	]) Serializer.prototype["$" + type] = function(val) {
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
	]) Serializer.prototype["$" + type] = function(arr) {
		return `${type}[${arr.join(",")}]`;
	};
	for (const type of ["BigInt64Array", "BigUint64Array"]) Serializer.prototype["$" + type] = function(arr) {
		return `${type}[${arr.join("n,")}${arr.length > 0 ? "n" : ""}]`;
	};
	return Serializer;
})();

const fastHash = /*@__PURE__*/ (() => globalThis.process?.getBuiltinModule?.("crypto")?.hash)();
const algorithm = "sha256";
const encoding = "base64url";
function digest(data) {
	if (fastHash) return fastHash(algorithm, data, encoding);
	const h = createHash(algorithm).update(data);
	return globalThis.process?.versions?.webcontainer ? h.digest().toString(encoding) : h.digest(encoding);
}

function hash$1(input) {
	return digest(serialize$1(input));
}

const Hasher = /* @__PURE__ */ (() => {
  class Hasher2 {
    buff = "";
    #context = /* @__PURE__ */ new Map();
    write(str) {
      this.buff += str;
    }
    dispatch(value) {
      const type = value === null ? "null" : typeof value;
      return this[type](value);
    }
    object(object) {
      if (object && typeof object.toJSON === "function") {
        return this.object(object.toJSON());
      }
      const objString = Object.prototype.toString.call(object);
      let objType = "";
      const objectLength = objString.length;
      objType = objectLength < 10 ? "unknown:[" + objString + "]" : objString.slice(8, objectLength - 1);
      objType = objType.toLowerCase();
      let objectNumber = null;
      if ((objectNumber = this.#context.get(object)) === void 0) {
        this.#context.set(object, this.#context.size);
      } else {
        return this.dispatch("[CIRCULAR:" + objectNumber + "]");
      }
      if (typeof Buffer !== "undefined" && Buffer.isBuffer && Buffer.isBuffer(object)) {
        this.write("buffer:");
        return this.write(object.toString("utf8"));
      }
      if (objType !== "object" && objType !== "function" && objType !== "asyncfunction") {
        if (this[objType]) {
          this[objType](object);
        } else {
          this.unknown(object, objType);
        }
      } else {
        const keys = Object.keys(object).sort();
        const extraKeys = [];
        this.write("object:" + (keys.length + extraKeys.length) + ":");
        const dispatchForKey = (key) => {
          this.dispatch(key);
          this.write(":");
          this.dispatch(object[key]);
          this.write(",");
        };
        for (const key of keys) {
          dispatchForKey(key);
        }
        for (const key of extraKeys) {
          dispatchForKey(key);
        }
      }
    }
    array(arr, unordered) {
      unordered = unordered === void 0 ? false : unordered;
      this.write("array:" + arr.length + ":");
      if (!unordered || arr.length <= 1) {
        for (const entry of arr) {
          this.dispatch(entry);
        }
        return;
      }
      const contextAdditions = /* @__PURE__ */ new Map();
      const entries = arr.map((entry) => {
        const hasher = new Hasher2();
        hasher.dispatch(entry);
        for (const [key, value] of hasher.#context) {
          contextAdditions.set(key, value);
        }
        return hasher.toString();
      });
      this.#context = contextAdditions;
      entries.sort();
      return this.array(entries, false);
    }
    date(date) {
      return this.write("date:" + date.toJSON());
    }
    symbol(sym) {
      return this.write("symbol:" + sym.toString());
    }
    unknown(value, type) {
      this.write(type);
      if (!value) {
        return;
      }
      this.write(":");
      if (value && typeof value.entries === "function") {
        return this.array(
          [...value.entries()],
          true
          /* ordered */
        );
      }
    }
    error(err) {
      return this.write("error:" + err.toString());
    }
    boolean(bool) {
      return this.write("bool:" + bool);
    }
    string(string) {
      this.write("string:" + string.length + ":");
      this.write(string);
    }
    function(fn) {
      this.write("fn:");
      if (isNativeFunction(fn)) {
        this.dispatch("[native]");
      } else {
        this.dispatch(fn.toString());
      }
    }
    number(number) {
      return this.write("number:" + number);
    }
    null() {
      return this.write("Null");
    }
    undefined() {
      return this.write("Undefined");
    }
    regexp(regex) {
      return this.write("regex:" + regex.toString());
    }
    arraybuffer(arr) {
      this.write("arraybuffer:");
      return this.dispatch(new Uint8Array(arr));
    }
    url(url) {
      return this.write("url:" + url.toString());
    }
    map(map) {
      this.write("map:");
      const arr = [...map];
      return this.array(arr, false);
    }
    set(set) {
      this.write("set:");
      const arr = [...set];
      return this.array(arr, false);
    }
    bigint(number) {
      return this.write("bigint:" + number.toString());
    }
  }
  for (const type of [
    "uint8array",
    "uint8clampedarray",
    "unt8array",
    "uint16array",
    "unt16array",
    "uint32array",
    "unt32array",
    "float32array",
    "float64array"
  ]) {
    Hasher2.prototype[type] = function(arr) {
      this.write(type + ":");
      return this.array([...arr], false);
    };
  }
  function isNativeFunction(f) {
    if (typeof f !== "function") {
      return false;
    }
    return Function.prototype.toString.call(f).slice(
      -15
      /* "[native code] }".length */
    ) === "[native code] }";
  }
  return Hasher2;
})();
function serialize(object) {
  const hasher = new Hasher();
  hasher.dispatch(object);
  return hasher.buff;
}
function hash(value) {
  return digest(typeof value === "string" ? value : serialize(value)).replace(/[-_]/g, "").slice(0, 10);
}

function defaultCacheOptions() {
  return {
    name: "_",
    base: "/cache",
    swr: true,
    maxAge: 1
  };
}
function defineCachedFunction(fn, opts = {}) {
  opts = { ...defaultCacheOptions(), ...opts };
  const pending = {};
  const group = opts.group || "nitro/functions";
  const name = opts.name || fn.name || "_";
  const integrity = opts.integrity || hash([fn, opts]);
  const validate = opts.validate || ((entry) => entry.value !== void 0);
  async function get(key, resolver, shouldInvalidateCache, event) {
    const cacheKey = [opts.base, group, name, key + ".json"].filter(Boolean).join(":").replace(/:\/$/, ":index");
    let entry = await useStorage().getItem(cacheKey).catch((error) => {
      console.error(`[cache] Cache read error.`, error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }) || {};
    if (typeof entry !== "object") {
      entry = {};
      const error = new Error("Malformed data read from cache.");
      console.error("[cache]", error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }
    const ttl = (opts.maxAge ?? 0) * 1e3;
    if (ttl) {
      entry.expires = Date.now() + ttl;
    }
    const expired = shouldInvalidateCache || entry.integrity !== integrity || ttl && Date.now() - (entry.mtime || 0) > ttl || validate(entry) === false;
    const _resolve = async () => {
      const isPending = pending[key];
      if (!isPending) {
        if (entry.value !== void 0 && (opts.staleMaxAge || 0) >= 0 && opts.swr === false) {
          entry.value = void 0;
          entry.integrity = void 0;
          entry.mtime = void 0;
          entry.expires = void 0;
        }
        pending[key] = Promise.resolve(resolver());
      }
      try {
        entry.value = await pending[key];
      } catch (error) {
        if (!isPending) {
          delete pending[key];
        }
        throw error;
      }
      if (!isPending) {
        entry.mtime = Date.now();
        entry.integrity = integrity;
        delete pending[key];
        if (validate(entry) !== false) {
          let setOpts;
          if (opts.maxAge && !opts.swr) {
            setOpts = { ttl: opts.maxAge };
          }
          const promise = useStorage().setItem(cacheKey, entry, setOpts).catch((error) => {
            console.error(`[cache] Cache write error.`, error);
            useNitroApp().captureError(error, { event, tags: ["cache"] });
          });
          if (event?.waitUntil) {
            event.waitUntil(promise);
          }
        } else if (opts._removeStaleOnInvalid?.(entry)) {
          const promise = useStorage().removeItem(cacheKey).catch((error) => {
            console.error(`[cache] Cache remove error.`, error);
            useNitroApp().captureError(error, { event, tags: ["cache"] });
          });
          if (event?.waitUntil) {
            event.waitUntil(promise);
          }
        }
      }
    };
    const _resolvePromise = expired ? _resolve() : Promise.resolve();
    if (entry.value === void 0) {
      await _resolvePromise;
    } else if (expired && event && event.waitUntil) {
      event.waitUntil(_resolvePromise);
    }
    if (opts.swr && validate(entry) !== false) {
      _resolvePromise.catch((error) => {
        console.error(`[cache] SWR handler error.`, error);
        useNitroApp().captureError(error, { event, tags: ["cache"] });
      });
      return entry;
    }
    return _resolvePromise.then(() => entry);
  }
  return async (...args) => {
    const shouldBypassCache = await opts.shouldBypassCache?.(...args);
    if (shouldBypassCache) {
      return fn(...args);
    }
    const key = await (opts.getKey || getKey)(...args);
    const shouldInvalidateCache = await opts.shouldInvalidateCache?.(...args);
    const entry = await get(
      key,
      () => fn(...args),
      shouldInvalidateCache,
      args[0] && isEvent(args[0]) ? args[0] : void 0
    );
    let value = entry.value;
    if (opts.transform) {
      value = await opts.transform(entry, ...args) || value;
    }
    return value;
  };
}
function cachedFunction(fn, opts = {}) {
  return defineCachedFunction(fn, opts);
}
function getKey(...args) {
  return args.length > 0 ? hash(args) : "";
}
function escapeKey(key) {
  return String(key).replace(/\W/g, "");
}
function defineCachedEventHandler(handler, opts = defaultCacheOptions()) {
  const variableHeaderNames = (opts.varies || []).filter(Boolean).map((h) => h.toLowerCase()).sort();
  const _opts = {
    ...opts,
    getKey: async (event) => {
      const _methodSuffix = event.method === "HEAD" ? ":HEAD" : "";
      const customKey = await opts.getKey?.(event);
      if (customKey) {
        return escapeKey(customKey) + _methodSuffix;
      }
      const _path = event.node.req.originalUrl || event.node.req.url || event.path;
      let _pathname;
      try {
        _pathname = escapeKey(decodeURI(parseURL(_path).pathname)).slice(0, 16) || "index";
      } catch {
        _pathname = "-";
      }
      const _hashedPath = `${_pathname}.${hash(_path)}`;
      const _headers = variableHeaderNames.map((header) => [header, event.node.req.headers[header]]).map(([name, value]) => `${escapeKey(name)}.${hash(value)}`);
      return [_hashedPath, ..._headers].join(":") + _methodSuffix;
    },
    validate: (entry) => {
      if (!entry.value) {
        return false;
      }
      if (entry.value.code >= 400) {
        return false;
      }
      if (entry.value.body === void 0) {
        return false;
      }
      if (entry.value.headers.etag === "undefined" || entry.value.headers["last-modified"] === "undefined") {
        return false;
      }
      if (!isCacheableResponse(entry.value.headers, variableHeaderNames)) {
        return false;
      }
      return true;
    },
    _removeStaleOnInvalid: (entry) => !!entry.value && !isCacheableResponse(entry.value.headers, variableHeaderNames),
    group: opts.group || "nitro/handlers",
    integrity: opts.integrity || hash([handler, opts])
  };
  const _resolveResponse = async (incomingEvent) => {
    const variableHeaders = {};
    for (const header of variableHeaderNames) {
      const value = incomingEvent.node.req.headers[header];
      if (value !== void 0) {
        variableHeaders[header] = value;
      }
    }
    const reqProxy = cloneWithProxy(incomingEvent.node.req, {
      headers: variableHeaders
    });
    const resHeaders = {};
    let _resSendBody;
    const resProxy = cloneWithProxy(incomingEvent.node.res, {
      statusCode: 200,
      writableEnded: false,
      writableFinished: false,
      headersSent: false,
      closed: false,
      getHeader(name) {
        return resHeaders[name];
      },
      setHeader(name, value) {
        resHeaders[name] = value;
        return this;
      },
      getHeaderNames() {
        return Object.keys(resHeaders);
      },
      hasHeader(name) {
        return name in resHeaders;
      },
      removeHeader(name) {
        delete resHeaders[name];
      },
      appendHeader(name, value) {
        const values = [resHeaders[name], value].flat().filter((v) => v !== void 0).map(String);
        resHeaders[name] = values.length === 1 ? values[0] : values;
        return this;
      },
      getHeaders() {
        return resHeaders;
      },
      end(chunk, arg2, arg3) {
        if (typeof chunk === "string") {
          _resSendBody = chunk;
        }
        if (typeof arg2 === "function") {
          arg2();
        }
        if (typeof arg3 === "function") {
          arg3();
        }
        return this;
      },
      write(chunk, arg2, arg3) {
        if (typeof chunk === "string") {
          _resSendBody = chunk;
        }
        if (typeof arg2 === "function") {
          arg2(void 0);
        }
        if (typeof arg3 === "function") {
          arg3();
        }
        return true;
      },
      writeHead(statusCode, headers2) {
        this.statusCode = statusCode;
        if (headers2) {
          if (Array.isArray(headers2) || typeof headers2 === "string") {
            throw new TypeError("Raw headers  is not supported.");
          }
          for (const header in headers2) {
            const value = headers2[header];
            if (value !== void 0) {
              this.setHeader(header, value);
            }
          }
        }
        return this;
      }
    });
    const event = createEvent(reqProxy, resProxy);
    event._path = incomingEvent._path;
    event.fetch = (url, fetchOptions) => fetchWithEvent$1(event, url, fetchOptions, {
      fetch: useNitroApp().localFetch
    });
    event.$fetch = (url, fetchOptions) => fetchWithEvent$1(event, url, fetchOptions, {
      fetch: globalThis.$fetch
    });
    event.waitUntil = incomingEvent.waitUntil;
    event.context = incomingEvent.context;
    event.context.cache = {
      options: _opts
    };
    const body = await handler(event) || _resSendBody;
    const headers = event.node.res.getHeaders();
    headers.etag = String(headers.Etag || headers.etag || `W/"${hash(body)}"`);
    headers["last-modified"] = String(
      headers["Last-Modified"] || headers["last-modified"] || (/* @__PURE__ */ new Date()).toUTCString()
    );
    const cacheControl = [];
    if (!isCacheableResponse(headers, variableHeaderNames)) ; else if (opts.swr) {
      if (opts.maxAge) {
        cacheControl.push(`s-maxage=${opts.maxAge}`);
      }
      if (opts.staleMaxAge) {
        cacheControl.push(`stale-while-revalidate=${opts.staleMaxAge}`);
      } else {
        cacheControl.push("stale-while-revalidate");
      }
    } else if (opts.maxAge) {
      cacheControl.push(`max-age=${opts.maxAge}`);
    }
    if (cacheControl.length > 0) {
      headers["cache-control"] = cacheControl.join(", ");
    }
    const cacheEntry = {
      code: event.node.res.statusCode,
      headers,
      body
    };
    responseOrigins.set(cacheEntry, incomingEvent);
    return cacheEntry;
  };
  const _cachedHandler = cachedFunction(
    // Anonymous wrapper keeps the default cache name (`fn.name` fallback) unchanged
    (event) => _resolveResponse(event),
    _opts
  );
  return defineEventHandler(async (event) => {
    if (event.method !== "GET" && event.method !== "HEAD" || event.node.req.headers.range !== void 0) {
      return handler(event);
    }
    if (opts.headersOnly) {
      if (handleCacheHeaders(event, { maxAge: opts.maxAge })) {
        return;
      }
      return handler(event);
    }
    let response = await _cachedHandler(
      event
    );
    let isCacheable = isCacheableResponse(
      response.headers,
      variableHeaderNames
    );
    if (!isCacheable && responseOrigins.get(response) !== event) {
      response = await _resolveResponse(event);
      isCacheable = isCacheableResponse(response.headers, variableHeaderNames);
    }
    if (event.node.res.headersSent || event.node.res.writableEnded) {
      return response.body;
    }
    const isOrigin = responseOrigins.get(response) === event;
    if (isCacheable && handleCacheHeaders(event, {
      modifiedTime: new Date(response.headers["last-modified"]),
      etag: response.headers.etag,
      maxAge: opts.maxAge
    })) {
      return;
    }
    event.node.res.statusCode = response.code;
    for (const name in response.headers) {
      const value = response.headers[name];
      if (name.toLowerCase() === "set-cookie") {
        if (isOrigin && value !== void 0) {
          event.node.res.appendHeader(
            name,
            splitCookiesString(value)
          );
        }
      } else {
        if (value !== void 0) {
          event.node.res.setHeader(name, value);
        }
      }
    }
    return response.body;
  });
}
const responseOrigins = /* @__PURE__ */ new WeakMap();
function getHeaderValue(headers, name) {
  const values = [];
  for (const key in headers) {
    if (key.toLowerCase() === name) {
      const value = headers[key];
      if (value !== void 0) {
        values.push(Array.isArray(value) ? value.join(", ") : String(value));
      }
    }
  }
  return values.length > 0 ? values.join(", ") : void 0;
}
const VARY_IGNORED_HEADERS = /* @__PURE__ */ new Set(["accept-encoding"]);
function isCacheableResponse(headers, variableHeaderNames) {
  if (getHeaderValue(headers, "set-cookie") !== void 0) {
    return false;
  }
  const cacheControl = getHeaderValue(headers, "cache-control");
  if (cacheControl && /(?:^|[\s,])(?:private|no-store|no-cache)(?:$|[\s,=])/i.test(cacheControl)) {
    return false;
  }
  const vary = getHeaderValue(headers, "vary");
  if (vary) {
    for (const _name of vary.split(",")) {
      const name = _name.trim().toLowerCase();
      if (!name || VARY_IGNORED_HEADERS.has(name)) {
        continue;
      }
      if (name === "*" || !variableHeaderNames.includes(name)) {
        return false;
      }
    }
  }
  return true;
}
function cloneWithProxy(obj, overrides) {
  return new Proxy(obj, {
    get(target, property, receiver) {
      if (property in overrides) {
        return overrides[property];
      }
      return Reflect.get(target, property, receiver);
    },
    set(target, property, value, receiver) {
      if (property in overrides) {
        overrides[property] = value;
        return true;
      }
      return Reflect.set(target, property, value, receiver);
    }
  });
}
const cachedEventHandler = defineCachedEventHandler;

function klona(x) {
	if (typeof x !== 'object') return x;

	var k, tmp, str=Object.prototype.toString.call(x);

	if (str === '[object Object]') {
		if (x.constructor !== Object && typeof x.constructor === 'function') {
			tmp = new x.constructor();
			for (k in x) {
				if (x.hasOwnProperty(k) && tmp[k] !== x[k]) {
					tmp[k] = klona(x[k]);
				}
			}
		} else {
			tmp = {}; // null
			for (k in x) {
				if (k === '__proto__') {
					Object.defineProperty(tmp, k, {
						value: klona(x[k]),
						configurable: true,
						enumerable: true,
						writable: true,
					});
				} else {
					tmp[k] = klona(x[k]);
				}
			}
		}
		return tmp;
	}

	if (str === '[object Array]') {
		k = x.length;
		for (tmp=Array(k); k--;) {
			tmp[k] = klona(x[k]);
		}
		return tmp;
	}

	if (str === '[object Set]') {
		tmp = new Set;
		x.forEach(function (val) {
			tmp.add(klona(val));
		});
		return tmp;
	}

	if (str === '[object Map]') {
		tmp = new Map;
		x.forEach(function (val, key) {
			tmp.set(klona(key), klona(val));
		});
		return tmp;
	}

	if (str === '[object Date]') {
		return new Date(+x);
	}

	if (str === '[object RegExp]') {
		tmp = new RegExp(x.source, x.flags);
		tmp.lastIndex = x.lastIndex;
		return tmp;
	}

	if (str === '[object DataView]') {
		return new x.constructor( klona(x.buffer) );
	}

	if (str === '[object ArrayBuffer]') {
		return x.slice(0);
	}

	// ArrayBuffer.isView(x)
	// ~> `new` bcuz `Buffer.slice` => ref
	if (str.slice(-6) === 'Array]') {
		return new x.constructor(x);
	}

	return x;
}

const inlineAppConfig = {};



const appConfig = defuFn(inlineAppConfig);

const NUMBER_CHAR_RE = /\d/;
const STR_SPLITTERS = ["-", "_", "/", "."];
function isUppercase(char = "") {
  if (NUMBER_CHAR_RE.test(char)) {
    return void 0;
  }
  return char !== char.toLowerCase();
}
function splitByCase(str, separators) {
  const splitters = STR_SPLITTERS;
  const parts = [];
  if (!str || typeof str !== "string") {
    return parts;
  }
  let buff = "";
  let previousUpper;
  let previousSplitter;
  for (const char of str) {
    const isSplitter = splitters.includes(char);
    if (isSplitter === true) {
      parts.push(buff);
      buff = "";
      previousUpper = void 0;
      continue;
    }
    const isUpper = isUppercase(char);
    if (previousSplitter === false) {
      if (previousUpper === false && isUpper === true) {
        parts.push(buff);
        buff = char;
        previousUpper = isUpper;
        continue;
      }
      if (previousUpper === true && isUpper === false && buff.length > 1) {
        const lastChar = buff.at(-1);
        parts.push(buff.slice(0, Math.max(0, buff.length - 1)));
        buff = lastChar + char;
        previousUpper = isUpper;
        continue;
      }
    }
    buff += char;
    previousUpper = isUpper;
    previousSplitter = isSplitter;
  }
  parts.push(buff);
  return parts;
}
function kebabCase(str, joiner) {
  return str ? (Array.isArray(str) ? str : splitByCase(str)).map((p) => p.toLowerCase()).join(joiner) : "";
}
function snakeCase(str) {
  return kebabCase(str || "", "_");
}

function getEnv(key, opts) {
  const envKey = snakeCase(key).toUpperCase();
  return destr(
    process.env[opts.prefix + envKey] ?? process.env[opts.altPrefix + envKey]
  );
}
function _isObject(input) {
  return typeof input === "object" && !Array.isArray(input);
}
function applyEnv(obj, opts, parentKey = "") {
  for (const key in obj) {
    const subKey = parentKey ? `${parentKey}_${key}` : key;
    const envValue = getEnv(subKey, opts);
    if (_isObject(obj[key])) {
      if (_isObject(envValue)) {
        obj[key] = { ...obj[key], ...envValue };
        applyEnv(obj[key], opts, subKey);
      } else if (envValue === void 0) {
        applyEnv(obj[key], opts, subKey);
      } else {
        obj[key] = envValue ?? obj[key];
      }
    } else {
      obj[key] = envValue ?? obj[key];
    }
    if (opts.envExpansion && typeof obj[key] === "string") {
      obj[key] = _expandFromEnv(obj[key]);
    }
  }
  return obj;
}
const envExpandRx = /\{\{([^{}]*)\}\}/g;
function _expandFromEnv(value) {
  return value.replace(envExpandRx, (match, key) => {
    return process.env[key] || match;
  });
}

const _inlineRuntimeConfig = {
  "app": {
    "baseURL": "/",
    "buildId": "6d3f6c50-786e-4c8f-823b-0685e1f42f8e",
    "buildAssetsDir": "/_nuxt/",
    "cdnURL": ""
  },
  "nitro": {
    "envPrefix": "NUXT_",
    "routeRules": {
      "/__nuxt_error": {
        "cache": false
      },
      "/articles": {
        "redirect": {
          "to": "/",
          "statusCode": 307
        }
      },
      "/posts/preview": {
        "cache": false,
        "prerender": false,
        "headers": {
          "Cache-Control": "private, no-store",
          "X-Robots-Tag": "noindex, nofollow, noarchive",
          "Referrer-Policy": "no-referrer"
        }
      },
      "/api/v1/posts/preview": {
        "cache": false,
        "prerender": false,
        "headers": {
          "Cache-Control": "private, no-store",
          "X-Robots-Tag": "noindex, nofollow, noarchive",
          "Referrer-Policy": "no-referrer"
        }
      },
      "/api/v1/admin/posts/:_5/preview-link": {
        "cache": false,
        "prerender": false,
        "headers": {
          "Cache-Control": "private, no-store",
          "X-Robots-Tag": "noindex, nofollow, noarchive",
          "Referrer-Policy": "no-referrer"
        }
      },
      "/setup": {
        "ssr": false,
        "cache": false,
        "prerender": false,
        "headers": {
          "Cache-Control": "private, no-store",
          "X-Robots-Tag": "noindex, nofollow, noarchive",
          "Referrer-Policy": "no-referrer"
        }
      },
      "/admin": {
        "headers": {
          "Cache-Control": "private, no-store",
          "X-Robots-Tag": "noindex"
        }
      },
      "/admin/**": {
        "headers": {
          "Cache-Control": "private, no-store",
          "X-Robots-Tag": "noindex"
        }
      },
      "/": {
        "cache": {
          "maxAge": 60,
          "swr": true,
          "varies": [
            "cookie"
          ]
        },
        "headers": {
          "Vary": "Cookie"
        }
      },
      "/archive": {
        "cache": {
          "maxAge": 60,
          "swr": true,
          "varies": [
            "cookie"
          ]
        },
        "headers": {
          "Vary": "Cookie"
        }
      },
      "/moments": {
        "cache": {
          "maxAge": 60,
          "swr": true,
          "varies": [
            "cookie"
          ]
        },
        "headers": {
          "Vary": "Cookie"
        }
      },
      "/moments/**": {
        "cache": {
          "maxAge": 60,
          "swr": true,
          "varies": [
            "cookie"
          ]
        },
        "headers": {
          "Vary": "Cookie"
        }
      },
      "/projects": {
        "cache": {
          "maxAge": 60,
          "swr": true,
          "varies": [
            "cookie"
          ]
        },
        "headers": {
          "Vary": "Cookie"
        }
      },
      "/gallery": {
        "cache": {
          "maxAge": 60,
          "swr": true,
          "varies": [
            "cookie"
          ]
        },
        "headers": {
          "Vary": "Cookie"
        }
      },
      "/flash": {
        "cache": {
          "maxAge": 60,
          "swr": true,
          "varies": [
            "cookie"
          ]
        },
        "headers": {
          "Vary": "Cookie"
        }
      },
      "/flash/**": {
        "cache": {
          "maxAge": 60,
          "swr": true,
          "varies": [
            "cookie"
          ]
        },
        "headers": {
          "Vary": "Cookie"
        }
      },
      "/links": {
        "cache": {
          "maxAge": 60,
          "swr": true,
          "varies": [
            "cookie"
          ]
        },
        "headers": {
          "Vary": "Cookie"
        }
      },
      "/guestbook": {
        "cache": {
          "maxAge": 60,
          "swr": true,
          "varies": [
            "cookie"
          ]
        },
        "headers": {
          "Vary": "Cookie"
        }
      },
      "/about": {
        "cache": {
          "maxAge": 60,
          "swr": true,
          "varies": [
            "cookie"
          ]
        },
        "headers": {
          "Vary": "Cookie"
        }
      },
      "/prompts": {
        "cache": {
          "maxAge": 60,
          "swr": true,
          "varies": [
            "cookie"
          ]
        },
        "headers": {
          "Vary": "Cookie"
        }
      },
      "/subscriptions": {
        "cache": {
          "maxAge": 60,
          "swr": true,
          "varies": [
            "cookie"
          ]
        },
        "headers": {
          "Vary": "Cookie"
        }
      },
      "/tabs": {
        "cache": {
          "maxAge": 60,
          "swr": true,
          "varies": [
            "cookie"
          ]
        },
        "headers": {
          "Vary": "Cookie"
        }
      },
      "/articles/**": {
        "cache": {
          "maxAge": 60,
          "swr": true,
          "varies": [
            "cookie"
          ]
        },
        "headers": {
          "Vary": "Cookie"
        }
      },
      "/tags/**": {
        "cache": {
          "maxAge": 60,
          "swr": true,
          "varies": [
            "cookie"
          ]
        },
        "headers": {
          "Vary": "Cookie"
        }
      },
      "/categories/**": {
        "cache": {
          "maxAge": 60,
          "swr": true,
          "varies": [
            "cookie"
          ]
        },
        "headers": {
          "Vary": "Cookie"
        }
      },
      "/**": {
        "headers": {
          "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; object-src 'none'; frame-src 'none'; base-uri 'self'; form-action 'self'",
          "X-Content-Type-Options": "nosniff",
          "X-Frame-Options": "DENY",
          "Referrer-Policy": "strict-origin-when-cross-origin",
          "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
        }
      },
      "/_nuxt": {
        "robots": "noindex",
        "headers": {
          "X-Robots-Tag": "noindex"
        }
      },
      "/_nuxt/**": {
        "headers": {
          "cache-control": "public, max-age=31536000, immutable",
          "X-Robots-Tag": "noindex"
        },
        "robots": "noindex"
      },
      "/_nuxt/builds/meta/**": {
        "headers": {
          "cache-control": "public, max-age=31536000, immutable"
        }
      },
      "/_nuxt/builds/**": {
        "headers": {
          "cache-control": "public, max-age=1, immutable"
        }
      },
      "/_nuxt/fonts/**": {
        "headers": {
          "cache-control": "public, max-age=31536000, immutable"
        }
      }
    }
  },
  "appSecret": "",
  "public": {
    "siteUrl": "http://192.168.31.125:3456",
    "analytics": {
      "provider": "",
      "siteId": "",
      "scriptUrl": ""
    },
    "buildTime": "2026-12-09T01:36:59.948Z",
    "appVersion": "0.5.3",
    "nuxtVersion": "4",
    "useMockRepo": false,
    "postUseMockRepo": false,
    "apiBaseUrl": "/api/v1",
    "qqAvatarEnabled": true,
    "staticSite": false,
    "layoutDefaultTheme": "nexus",
    "nuxt-robots": {
      "version": "6.2.0",
      "isNuxtContentV2": false,
      "debug": false,
      "credits": true,
      "groups": [
        {
          "comment": [],
          "disallow": [
            "/admin",
            "/admin/",
            "/api/",
            "/_theme-engine-devtools",
            "/posts/preview",
            "/setup"
          ],
          "allow": [
            "/",
            "/api/v1/media/",
            "/api/v1/og/"
          ],
          "userAgent": [
            "*"
          ],
          "contentUsage": [],
          "contentSignal": [],
          "_indexable": true,
          "_rules": [
            {
              "pattern": "/admin",
              "allow": false
            },
            {
              "pattern": "/admin/",
              "allow": false
            },
            {
              "pattern": "/api/",
              "allow": false
            },
            {
              "pattern": "/_theme-engine-devtools",
              "allow": false
            },
            {
              "pattern": "/posts/preview",
              "allow": false
            },
            {
              "pattern": "/setup",
              "allow": false
            },
            {
              "pattern": "/",
              "allow": true
            },
            {
              "pattern": "/api/v1/media/",
              "allow": true
            },
            {
              "pattern": "/api/v1/og/",
              "allow": true
            }
          ],
          "_normalized": true
        }
      ],
      "sitemap": [
        "/sitemap.xml"
      ],
      "header": true,
      "robotsEnabledValue": "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      "robotsDisabledValue": "noindex, nofollow",
      "cacheControl": "max-age=14400, must-revalidate",
      "botDetection": true,
      "pageMetaRobots": {}
    },
    "i18n": {
      "baseUrl": "",
      "defaultLocale": "zh-CN",
      "rootRedirect": "",
      "redirectStatusCode": 302,
      "skipSettingLocaleOnNavigate": false,
      "locales": [
        {
          "code": "zh-CN",
          "language": "zh-CN",
          "name": "简体中文",
          "domains": [],
          "defaultForDomains": []
        },
        {
          "code": "en",
          "language": "en",
          "name": "English",
          "domains": [],
          "defaultForDomains": []
        }
      ],
      "detectBrowserLanguage": {
        "alwaysRedirect": false,
        "cookieCrossOrigin": false,
        "cookieDomain": "",
        "cookieKey": "blog-locale",
        "cookieSecure": false,
        "fallbackLocale": "",
        "redirectOn": "root",
        "useCookie": false
      },
      "experimental": {
        "localeDetector": "",
        "typedPages": true,
        "typedOptionsAndMessages": false,
        "alternateLinkCanonicalQueries": true,
        "devCache": false,
        "cacheLifetime": "",
        "stripMessagesPayload": false,
        "preload": false,
        "strictSeo": false,
        "nitroContextDetection": false,
        "httpCacheDuration": 10,
        "compactRoutes": false,
        "prerenderMessages": false,
        "optimizeMessageBundling": true
      },
      "domainLocales": {
        "zh-CN": {
          "domain": ""
        },
        "en": {
          "domain": ""
        }
      }
    }
  },
  "apiBaseUrl": "",
  "trustedProxyCidrs": "",
  "authAllowAnyOrigin": "",
  "releaseVersion": "",
  "icon": {
    "serverKnownCssClasses": []
  },
  "sitemap": {
    "cacheMaxAgeSeconds": 0,
    "debug": false
  },
  "nuxt-site-config": {
    "stack": [
      {
        "_context": "system",
        "_priority": -15,
        "env": "production-build"
      },
      {
        "_priority": -3,
        "_context": "nuxt-site-config:config",
        "url": "http://192.168.31.125:3456",
        "name": "My Blog",
        "env": "production"
      },
      {
        "_context": "buildEnv",
        "_priority": -1,
        "url": "http://192.168.31.125:3456"
      },
      {
        "_context": "@nuxtjs/i18n",
        "defaultLocale": "zh-CN"
      }
    ],
    "version": "4.2.3",
    "debug": false,
    "multiTenancy": []
  },
  "nuxt-robots": {
    "version": "6.2.0",
    "isNuxtContentV2": false,
    "debug": false,
    "credits": true,
    "groups": [
      {
        "comment": [],
        "disallow": [
          "/admin",
          "/admin/",
          "/api/",
          "/_theme-engine-devtools",
          "/posts/preview",
          "/setup"
        ],
        "allow": [
          "/",
          "/api/v1/media/",
          "/api/v1/og/"
        ],
        "userAgent": [
          "*"
        ],
        "contentUsage": [],
        "contentSignal": [],
        "_indexable": true,
        "_rules": [
          {
            "pattern": "/admin",
            "allow": false
          },
          {
            "pattern": "/admin/",
            "allow": false
          },
          {
            "pattern": "/api/",
            "allow": false
          },
          {
            "pattern": "/_theme-engine-devtools",
            "allow": false
          },
          {
            "pattern": "/posts/preview",
            "allow": false
          },
          {
            "pattern": "/setup",
            "allow": false
          },
          {
            "pattern": "/",
            "allow": true
          },
          {
            "pattern": "/api/v1/media/",
            "allow": true
          },
          {
            "pattern": "/api/v1/og/",
            "allow": true
          }
        ],
        "_normalized": true
      }
    ],
    "sitemap": [
      "/sitemap.xml"
    ],
    "header": true,
    "robotsEnabledValue": "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    "robotsDisabledValue": "noindex, nofollow",
    "cacheControl": "max-age=14400, must-revalidate",
    "botDetection": true,
    "pageMetaRobots": {}
  },
  "ipx": {
    "baseURL": "/_ipx",
    "alias": {},
    "fs": {
      "dir": "../public"
    },
    "http": {
      "domains": []
    }
  }
};
const envOptions = {
  prefix: "NITRO_",
  altPrefix: _inlineRuntimeConfig.nitro.envPrefix ?? process.env.NITRO_ENV_PREFIX ?? "_",
  envExpansion: _inlineRuntimeConfig.nitro.envExpansion ?? process.env.NITRO_ENV_EXPANSION ?? false
};
const _sharedRuntimeConfig = _deepFreeze(
  applyEnv(klona(_inlineRuntimeConfig), envOptions)
);
function useRuntimeConfig(event) {
  if (!event) {
    return _sharedRuntimeConfig;
  }
  if (event.context.nitro.runtimeConfig) {
    return event.context.nitro.runtimeConfig;
  }
  const runtimeConfig = klona(_inlineRuntimeConfig);
  applyEnv(runtimeConfig, envOptions);
  event.context.nitro.runtimeConfig = runtimeConfig;
  return runtimeConfig;
}
_deepFreeze(klona(appConfig));
function _deepFreeze(object) {
  const propNames = Object.getOwnPropertyNames(object);
  for (const name of propNames) {
    const value = object[name];
    if (value && typeof value === "object") {
      _deepFreeze(value);
    }
  }
  return Object.freeze(object);
}
new Proxy(/* @__PURE__ */ Object.create(null), {
  get: (_, prop) => {
    console.warn(
      "Please use `useRuntimeConfig()` instead of accessing config directly."
    );
    const runtimeConfig = useRuntimeConfig();
    if (prop in runtimeConfig) {
      return runtimeConfig[prop];
    }
    return void 0;
  }
});

function createContext(opts = {}) {
  let currentInstance;
  let isSingleton = false;
  const checkConflict = (instance) => {
    if (currentInstance && currentInstance !== instance) {
      throw new Error("Context conflict");
    }
  };
  let als;
  if (opts.asyncContext) {
    const _AsyncLocalStorage = opts.AsyncLocalStorage || globalThis.AsyncLocalStorage;
    if (_AsyncLocalStorage) {
      als = new _AsyncLocalStorage();
    } else {
      console.warn("[unctx] `AsyncLocalStorage` is not provided.");
    }
  }
  const _getCurrentInstance = () => {
    if (als) {
      const instance = als.getStore();
      if (instance !== void 0) {
        return instance;
      }
    }
    return currentInstance;
  };
  return {
    use: () => {
      const _instance = _getCurrentInstance();
      if (_instance === void 0) {
        throw new Error("Context is not available");
      }
      return _instance;
    },
    tryUse: () => {
      return _getCurrentInstance();
    },
    set: (instance, replace) => {
      if (!replace) {
        checkConflict(instance);
      }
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
        return als ? als.run(instance, callback) : callback();
      } finally {
        if (!isSingleton) {
          currentInstance = void 0;
        }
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
        const r = als ? als.run(instance, callback) : callback();
        if (!isSingleton) {
          currentInstance = void 0;
        }
        return await r;
      } finally {
        asyncHandlers.delete(onLeave);
      }
    }
  };
}
function createNamespace(defaultOpts = {}) {
  const contexts = {};
  return {
    get(key, opts = {}) {
      if (!contexts[key]) {
        contexts[key] = createContext({ ...defaultOpts, ...opts });
      }
      return contexts[key];
    }
  };
}
const _globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof global !== "undefined" ? global : {};
const globalKey = "__unctx__";
const defaultNamespace = _globalThis[globalKey] || (_globalThis[globalKey] = createNamespace());
const getContext = (key, opts = {}) => defaultNamespace.get(key, opts);
const asyncHandlersKey = "__unctx_async_handlers__";
const asyncHandlers = _globalThis[asyncHandlersKey] || (_globalThis[asyncHandlersKey] = /* @__PURE__ */ new Set());

getContext("nitro-app", {
  asyncContext: false,
  AsyncLocalStorage: void 0
});

const MAX_DECODE_PASSES = 8;
const PERCENT_ESCAPE_RE = /%([\da-f]{2})/gi;
const HAS_PERCENT_ESCAPE_RE = /%[\da-f]{2}/i;
function canonicalizePath(pathname) {
  let path = pathname;
  for (let pass = 0; HAS_PERCENT_ESCAPE_RE.test(path); pass++) {
    if (pass >= MAX_DECODE_PASSES) {
      return void 0;
    }
    path = path.replace(
      PERCENT_ESCAPE_RE,
      (_, hex) => String.fromCharCode(Number.parseInt(hex, 16))
    );
  }
  const segments = [];
  for (const segment of path.replace(/\\/g, "/").split("/")) {
    if (segment === "" || segment === ".") {
      continue;
    }
    if (segment === "..") {
      segments.pop();
      continue;
    }
    segments.push(segment);
  }
  return "/" + segments.join("/");
}
function whatwgPathname(pathname) {
  try {
    return new URL(pathname, "http://_").pathname;
  } catch {
    return void 0;
  }
}
const READINGS = [
  (p) => canonicalizePath(p),
  (p) => {
    const whatwg = whatwgPathname(p);
    return whatwg === void 0 ? void 0 : canonicalizePath(whatwg);
  }
];
function isPathInScope(pathname, base) {
  if (!base || base === "/") {
    return true;
  }
  for (const read of READINGS) {
    const canonicalBase = read(base);
    const canonical = read(pathname);
    if (canonicalBase === void 0 || canonical === void 0) {
      return false;
    }
    if (canonicalBase === "/") {
      continue;
    }
    if (canonical !== canonicalBase && !canonical.startsWith(canonicalBase + "/")) {
      return false;
    }
  }
  return true;
}
function isTargetInScope(target, targetBase) {
  return isPathInScope(
    parseURL(target).pathname || "/",
    parseURL(targetBase).pathname || ""
  );
}
const LEADING_SEPARATORS_RE = (
  // eslint-disable-next-line no-control-regex
  /^(?:[\u0000-\u0020/\\]|%(?:2f|5c|[01][\da-f]|20))+/i
);
function normalizeRedirectPath(path) {
  return path.replace(LEADING_SEPARATORS_RE, "/");
}
function resolveRedirectTarget(path, to, stripBase) {
  if (!to.endsWith("/**")) {
    return path.includes("?") ? withQuery(to, getQuery$1(path)) : to;
  }
  let targetPath = path;
  if (stripBase) {
    if (!isPathInScope(path.split("?")[0], stripBase)) {
      return void 0;
    }
    targetPath = withoutBase(targetPath, stripBase);
  }
  targetPath = normalizeRedirectPath(targetPath);
  const targetBase = to.slice(0, -3);
  if (targetBase && targetBase !== "/" && !isPathInScope(joinURL("/_", targetPath.split("?")[0]), "/_")) {
    return void 0;
  }
  let target = joinURL(targetBase, targetPath);
  if (!targetBase || targetBase === "/") {
    target = normalizeRedirectPath(target);
    if (!target.startsWith("/")) {
      target = "/" + target;
    }
  }
  if (!isTargetInScope(target, targetBase)) {
    return void 0;
  }
  return target;
}

const config = useRuntimeConfig();
const _routeRulesMatcher = toRouteMatcher(
  createRouter$1({ routes: config.nitro.routeRules })
);
function createRouteRulesHandler(ctx) {
  return eventHandler((event) => {
    const routeRules = getRouteRules$1(event);
    if (routeRules.headers) {
      setHeaders(event, routeRules.headers);
    }
    if (routeRules.redirect) {
      const target = resolveRedirectTarget(
        event.path,
        routeRules.redirect.to,
        routeRules.redirect._redirectStripBase
      );
      if (target === void 0) {
        throw createError$1({ statusCode: 400 });
      }
      return sendRedirect(event, target, routeRules.redirect.statusCode);
    }
    if (routeRules.proxy) {
      const target = resolveRuleTarget(
        event,
        routeRules.proxy.to,
        routeRules.proxy._proxyStripBase
      );
      return proxyRequest(event, target, {
        fetch: ctx.localFetch,
        ...routeRules.proxy
      });
    }
  });
}
function resolveRuleTarget(event, to, stripBase) {
  if (!to.endsWith("/**")) {
    if (event.path.includes("?")) {
      return withQuery(to, getQuery$1(event.path));
    }
    return to;
  }
  const targetBase = to.slice(0, -3);
  let targetPath = event.path;
  if (stripBase) {
    if (!isPathInScope(event.path.split("?")[0], stripBase)) {
      throw createError$1({ statusCode: 400 });
    }
    targetPath = withoutBase(targetPath, stripBase);
  } else if (targetPath.startsWith("//")) {
    targetPath = targetPath.replace(/^\/+/, "/");
  }
  const target = joinURL(targetBase, targetPath);
  if (!isTargetInScope(target, targetBase)) {
    throw createError$1({ statusCode: 400 });
  }
  return target;
}
function getRouteRules$1(event) {
  event.context._nitro = event.context._nitro || {};
  if (!event.context._nitro.routeRules) {
    event.context._nitro.routeRules = getRouteRulesForPath(
      withoutBase(event.path.split("?")[0], useRuntimeConfig().app.baseURL)
    );
  }
  return event.context._nitro.routeRules;
}
function getRouteRulesForPath(path) {
  return defu({}, ..._routeRulesMatcher.matchAll(path).reverse());
}

function _captureError(error, type) {
  console.error(`[${type}]`, error);
  useNitroApp().captureError(error, { tags: [type] });
}
function trapUnhandledNodeErrors() {
  process.on(
    "unhandledRejection",
    (error) => _captureError(error, "unhandledRejection")
  );
  process.on(
    "uncaughtException",
    (error) => _captureError(error, "uncaughtException")
  );
}
function joinHeaders(value) {
  return Array.isArray(value) ? value.join(", ") : String(value);
}
function normalizeFetchResponse(response) {
  if (!response.headers.has("set-cookie")) {
    return response;
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: normalizeCookieHeaders(response.headers)
  });
}
function normalizeCookieHeader(header = "") {
  return splitCookiesString(joinHeaders(header));
}
function normalizeCookieHeaders(headers) {
  const outgoingHeaders = new Headers();
  for (const [name, header] of headers) {
    if (name === "set-cookie") {
      for (const cookie of normalizeCookieHeader(header)) {
        outgoingHeaders.append("set-cookie", cookie);
      }
    } else {
      outgoingHeaders.set(name, joinHeaders(header));
    }
  }
  return outgoingHeaders;
}

// src/runtime/utils/event.ts
const ENC_PIPE_RE = /%7C/g;
const ENC_BRACKET_OPEN_RE = /%5B/g;
const ENC_BRACKET_CLOSE_RE = /%5D/g;
const ENC_ENC_SLASH_RE = /%252F/gi;
const HASH_RE = /#/g;
const QUESTION_MARK_RE = /\?/g;
const DOT_SEGMENT_RE = /(?:^|\/)\.{1,2}(?:\/|$)/;
function encodeEventPath(path) {
	// h3 1.x 的 event.path 已是百分号编码，先解码再编码，避免 vue-router 拿到二次编码的参数
	const queryIndex = path.indexOf("?");
	if (queryIndex === -1) return encodeVueRouterPath(decodePath(path));
	return encodeVueRouterPath(decodePath(path.slice(0, queryIndex))) + path.slice(queryIndex);
}
function encodeVueRouterPath(path) {
	return encodeURI(path).replace(ENC_PIPE_RE, "|").replace(ENC_BRACKET_OPEN_RE, "[").replace(ENC_BRACKET_CLOSE_RE, "]").replace(HASH_RE, "%23").replace(QUESTION_MARK_RE, "%3F").replace(ENC_ENC_SLASH_RE, "%2F");
}
/**
* The response headers of an h3 v1 event, in the shape the renderer writes them in.
*
* Backed by the node response rather than a copy of it, so a header the app sets through
* h3 and a header the renderer sets are the same header, and both are sent.
*/
var NodeResponseHeaders = class {
	res;
	constructor(res) {
		this.res = res;
	}
	get(name) {
		const value = this.res.getHeader(name);
		if (value === void 0) return null;
		return Array.isArray(value) ? value.join(", ") : String(value);
	}
	has(name) {
		return this.res.hasHeader(name);
	}
	set(name, value) {
		this.res.setHeader(name, value);
	}
	append(name, value) {
		const existing = this.res.getHeader(name);
		if (existing === void 0) {
			this.res.setHeader(name, value);
			return;
		}
		this.res.setHeader(name, Array.isArray(existing) ? [...existing, value] : [String(existing), value]);
	}
	delete(name) {
		this.res.removeHeader(name);
	}
	getSetCookie() {
		const value = this.res.getHeader("set-cookie");
		if (value === void 0) return [];
		return Array.isArray(value) ? value.map(String) : [String(value)];
	}
	*entries() {
		const headers = this.res.getHeaders();
		for (const name of Object.keys(headers).sort()) {
			const value = headers[name];
			if (value === void 0) continue;
			if (name === "set-cookie" && Array.isArray(value)) for (const entry of value) yield [name, entry];
			else yield [name, Array.isArray(value) ? value.join(", ") : String(value)];
		}
	}
	*keys() {
		for (const [name] of this.entries()) yield name;
	}
	*values() {
		for (const [, value] of this.entries()) yield value;
	}
	forEach(callback, thisArg) {
		for (const [name, value] of this.entries()) callback.call(thisArg, value, name, this);
	}
	[Symbol.iterator]() {
		return this.entries();
	}
};
const PAYLOAD_METHODS = /* @__PURE__ */ new Set([
	"PATCH",
	"POST",
	"PUT",
	"DELETE"
]);
const BODY_READ_METHODS = /* @__PURE__ */ new Set([
	"arrayBuffer",
	"blob",
	"bytes",
	"formData",
	"json",
	"text"
]);
const RAW_BODY = Symbol.for("h3RawBody");
const requestBodies = /* @__PURE__ */ new WeakMap();
/**
* The request in the web-standard shape, with every read of its body served from the bytes
* h3 v1 caches on the node request.
*
* A body read here and a `readBody(event)` elsewhere in the same request therefore resolve
* to the same bytes whichever happens first, and reading the request twice - directly, from
* a clone, or as a stream - resolves the same bytes each time rather than the second read
* finding a stream the first has drained.
*/
function toWebRequest$1(event) {
	const existing = event.web?.request;
	if (existing) return existing;
	const method = event.method;
	const url = getRequestURL(event, { xForwardedProto: false });
	if (!PAYLOAD_METHODS.has(method)) return new Request(url, {
		method,
		headers: event.headers,
		signal: toRequestSignal(event)
	});
	const request = new Request(url, {
		method,
		headers: event.headers,
		body: getRequestBody(event).stream(),
		signal: toRequestSignal(event),
		duplex: "half"
	});
	const copy = () => getRequestBody(event).read().then((body) => new Response(body, { headers: request.headers }));
	const buffered = new Proxy(request, { get(target, property) {
		if (property === "bodyUsed") return false;
		if (property === "body") return getRequestBody(event).stream();
		if (property === "clone") return () => buffered;
		if (typeof property === "string" && BODY_READ_METHODS.has(property)) return () => copy().then((response) => response[property]());
		const value = Reflect.get(target, property, target);
		return typeof value === "function" ? value.bind(target) : value;
	} });
	return buffered;
}
/**
* Aborts when the client disconnects before the response is finished, the same moment an h3 v1
* handler would catch with `event.node.req.on('close')`.
*/
function toRequestSignal(event) {
	const controller = new AbortController();
	const res = event.node?.res;
	if (typeof res?.once === "function") res.once("close", () => {
		if (!res.writableFinished) controller.abort();
	});
	return controller.signal;
}
/**
* The body of the request, shared by every view of it and by h3's own body helpers.
*
* An unread node request is read incrementally, only as far as a read of the body has
* requested, and the chunks are kept so that later reads resolve the same bytes. A body h3
* has already read, or one the request carries in memory, is served from h3.
*/
function getRequestBody(event) {
	const req = event.node.req;
	let body = requestBodies.get(req);
	if (!body) {
		const hasBody = Number.parseInt(req.headers["content-length"] || "") || /\bchunked\b/i.test(String(req.headers["transfer-encoding"] ?? ""));
		const readByH3 = event._requestBody || req[RAW_BODY] || req.rawBody || req.body;
		body = hasBody && !readByH3 ? toIncrementalBody(req) : toRawBody(event);
		requestBodies.set(req, body);
	}
	return body;
}
function toRawBody(event) {
	const read = () => readRawBody(event, false).then((body) => body ? new Uint8Array(body) : /* @__PURE__ */ new Uint8Array());
	return {
		read,
		stream: () => new ReadableStream({ async pull(controller) {
			const body = await read();
			if (body.byteLength) controller.enqueue(body);
			controller.close();
		} }, { highWaterMark: 0 })
	};
}
function toIncrementalBody(req) {
	const chunks = [];
	let source;
	let done = false;
	let pending;
	const readChunk = () => pending ??= (source ??= req[Symbol.asyncIterator]()).next().then((result) => {
		if (result.done) done = true;
		else chunks.push(result.value);
	}).finally(() => {
		pending = void 0;
	});
	const readAll = async () => {
		while (!done) await readChunk();
		return Buffer.concat(chunks);
	};
	Object.defineProperty(req, RAW_BODY, {
		configurable: true,
		get: readAll
	});
	return {
		read: () => readAll().then((body) => new Uint8Array(body)),
		stream: () => {
			let index = 0;
			return new ReadableStream({ async pull(controller) {
				while (index >= chunks.length && !done) await readChunk();
				if (index < chunks.length) controller.enqueue(new Uint8Array(chunks[index++]));
				else controller.close();
			} }, { highWaterMark: 0 });
		}
	};
}
/**
* The Nuxt context a request nitro made to itself was fetched with: `node-mock-http` carries
* it on the mock request rather than in the h3 event's own context. A request that arrives
* over the network has none, whoever sent it.
*/
function getFetchedRequestContext(event) {
	return event.node.req.__unenv__?.nuxt;
}
/**
* The event the SSR renderer reads, which reaches the h3 v1 event itself through `~app`.
* Of the Nuxt context a request nitro made to itself was fetched with, only the error render
* flag carries over.
*
* Paths with `.` or `..` segments 404, as `url` would resolve them to a page other than the
* one `event.path` names.
*/
function toRequestEvent(event) {
	const queryIndex = event.path.indexOf("?");
	if (DOT_SEGMENT_RE.test(queryIndex === -1 ? event.path : event.path.slice(0, queryIndex))) throw createError$1({
		statusCode: 404,
		statusMessage: "Page Not Found"
	});
	const requestEvent = toWebView(event);
	if (getFetchedRequestContext(event)?.["~rendering-error"]) event.context.nuxt = {
		"~rendering-error": true,
		...event.context.nuxt
	};
	return requestEvent;
}
function resolveEventURL(event) {
	const url = new URL(`${getRequestProtocol(event, { xForwardedProto: false })}://${getRequestHost(event)}`);
	const path = encodeEventPath(event.path);
	const queryIndex = path.indexOf("?");
	url.pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
	url.search = queryIndex === -1 ? "" : path.slice(queryIndex);
	url.hash = "";
	return url;
}
/**
* Describe an h3 v1 event in the web-standard shape, rather than adapting it in place:
* `event.req` and `event.res` already name the node request and response, and that is the
* shape `useRequestEvent()` and the render hooks must keep seeing.
*
* Everything is resolved on access, and the response is backed by the node response rather
* than a copy of it, so a header the application sets through h3 and a header the renderer
* sets are the same header.
*/
function toWebView(event, resolveURL = () => resolveEventURL(event)) {
	const node = event.node;
	let request;
	let url;
	const res = {
		get status() {
			return node.res.statusCode;
		},
		set status(status) {
			node.res.statusCode = status;
		},
		get statusText() {
			return node.res.statusMessage;
		},
		set statusText(statusText) {
			node.res.statusMessage = statusText;
		},
		headers: new NodeResponseHeaders(node.res)
	};
	const requestEvent = {
		context: event.context,
		res,
		get req() {
			return request ??= toWebRequest$1(event);
		},
		get url() {
			return url ??= resolveURL();
		},
		set url(value) {
			url = value;
			event._path = node.req.url = value.pathname + value.search;
		}
	};
	requestEvent["~app"] = event;
	return requestEvent;
}

// src/runtime/utils/error.ts
/**
* Nitro internal functions extracted from https://github.com/nitrojs/nitro/blob/v2/src/runtime/internal/utils.ts
*/
function isJsonRequest(event) {
	if (hasReqHeader(event, "accept", "text/html")) return false;
	return hasReqHeader(event, "accept", "application/json") || hasReqHeader(event, "user-agent", "curl/") || hasReqHeader(event, "user-agent", "httpie/") || hasReqHeader(event, "sec-fetch-mode", "cors") || event.path.startsWith("/api/") || event.path.endsWith(".json");
}
function hasReqHeader(event, name, includes) {
	const value = getRequestHeader(event, name);
	return !!(value && typeof value === "string" && value.toLowerCase().includes(includes));
}

const headSymbol = "usehead";
// @__NO_SIDE_EFFECTS__
function vueInstall(head) {
  const plugin = {
    install(app) {
      app.config.globalProperties.$unhead = head;
      app.config.globalProperties.$head = head;
      app.provide(headSymbol, head);
    }
  };
  return plugin.install;
}

const VueResolver = /* @__PURE__ */ Object.assign(
  (_, value) => isRef(value) ? toValue$1(value) : value,
  // identity for plain non-reactive values, so the SSR default init entry
  // keeps its precomputed fast path (see unhead/server createHead)
  { _static: true }
);

// @__NO_SIDE_EFFECTS__
function createHead(options = {}) {
  const head = createHead$1({
    ...options,
    propResolvers: [VueResolver]
  });
  head.install = vueInstall(head);
  return head;
}

const legacyPlugins = [DeprecationsPlugin, PromisesPlugin, TemplateParamsPlugin, AliasSortingPlugin];

const unheadOptions = {
  disableDefaults: true,
  plugins: legacyPlugins,
};

const renderSSRHeadOptions = {"omitLineBreaks":true};

const NUXT_PRERENDER_NO_SSR_ROUTES = ["/index.html","/200.html","/404.html"];
const NUXT_NO_SCRIPTS_PATTERNS = [];
const NUXT_PAGE_PATTERNS = ["/admin/albums/new","/admin/gallery/new","/admin/gallery/settings","/admin/links/applications","/admin/links/new","/admin/links/settings","/admin/moments/new","/admin/posts/new","/admin/projects/new","/admin/subscriptions/new","/admin/albums/:id","/admin/gallery/:id","/admin/links/:id","/admin/moments/:id","/admin/posts/:id","/admin/projects/:id","/admin/subscriptions/:id","/moments/topic/:name","/admin/account","/admin/albums","/admin/audit","/admin/comments","/admin/flash-comments","/admin/flashes","/admin/gallery","/admin/guestbook","/admin/links","/admin/login","/admin/maintenance","/admin/media","/admin/moment-comments","/admin/moments","/admin/notifications","/admin/operations","/admin/posts","/admin/projects","/admin/site","/admin/subscriptions","/admin/taxonomy","/admin/traffic","/posts/preview","/albums/:id","/articles/:id","/categories/:slug","/flash/:id","/moments/:id","/tags/:name","/about","/admin","/albums","/archive","/flash","/gallery","/guestbook","/links","/moments","/projects","/prompts","/search","/setup","/subscriptions","/tabs","/","/articles"];
const NUXT_SSR_STREAMING = false;
const appHead = {"meta":[{"name":"viewport","content":"width=device-width, initial-scale=1"},{"charset":"utf-8"},{"property":"og:site_name","content":"My Blog"},{"property":"og:locale","content":"zh_CN"}],"link":[],"style":[],"script":[{"innerHTML":"/**\n * @file startup-guard.js\n * @description 独立于应用模块的启动兜底：入口失败或超时后露出SSR内容和可用的刷新链接\n * @author TixXin\n * @since 2026-09-07\n */\n;(function () {\n  let ready = false\n  const root = document.documentElement\n  const stalled = () => {\n    if (!ready) root.classList.add('app-startup-stalled')\n  }\n  const timer = window.setTimeout(stalled, 12000)\n  const failed = (event) => {\n    if (event.target instanceof HTMLScriptElement && event.target.src.includes('/_nuxt/')) stalled()\n  }\n  const rejected = (event) => {\n    if (/dynamically imported module|module script/i.test(String(event.reason?.message || event.reason))) stalled()\n  }\n  const finish = () => {\n    ready = true\n    window.clearTimeout(timer)\n    root.classList.remove('app-startup-stalled')\n    window.removeEventListener('error', failed, true)\n    window.removeEventListener('unhandledrejection', rejected)\n    window.removeEventListener('blog:ready', finish)\n  }\n  window.addEventListener('error', failed, true)\n  window.addEventListener('unhandledrejection', rejected)\n  window.addEventListener('blog:ready', finish)\n  window.addEventListener('pagehide', () => window.clearTimeout(timer), { once: true })\n})()\n","tagPosition":"head"},{"innerHTML":"(function(){try{if(sessionStorage.getItem('blog-visited')&&!/[?&]splash=1(?:&|$)/.test(location.search)){document.documentElement.classList.add('visited')}}catch(e){}})();","tagPosition":"head"}],"noscript":[{"tagPosition":"bodyClose","innerHTML":"<style>.loading-screen:not(.loading-screen--force){display:none!important}</style>"}],"charset":"utf-8","viewport":"width=device-width, initial-scale=1","titleTemplate":"%s - My Blog"};
const appRootTag = "div";
const appRootAttrs = {"id":"__nuxt"};
const appTeleportTag = "div";
const appTeleportAttrs = {"id":"teleports"};
const appSpaLoaderTag = "div";
const appSpaLoaderAttrs = {"id":"__nuxt-loader"};
const appId = "nuxt-app";

// src/runtime/handlers/error.ts
var error_default = async function errorhandler(error, event, { defaultHandler }) {
	if (event.handled) return;
	const isRenderingError = !!(event.context.nuxt?.["~rendering-error"] || getFetchedRequestContext(event)?.["~rendering-error"]);
	let errorCause;
	if (isJsonRequest(event)) {
		return;
	}
	const defaultRes = await defaultHandler(error, event, {
		json: true,
		silent: false
	});
	if ((error.status || error.statusCode || 500) === 404 && defaultRes.status === 302) {
		setResponseHeaders(event, defaultRes.headers);
		appendVary(event, "accept, sec-fetch-mode");
		setResponseStatus(event, defaultRes.status, defaultRes.statusText);
		return send(event, JSON.stringify(defaultRes.body, null, 2));
	}
	const errorObject = defaultRes.body;
	const url = new URL(errorObject.url);
	errorObject.url = withoutBase(url.pathname, useRuntimeConfig(event).app.baseURL) + url.search + url.hash;
	errorObject.message = error.unhandled ? errorObject.message || "Server Error" : error.message || errorObject.message || "Server Error";
	if (!error.unhandled) errorObject.data ||= error.data;
	errorObject.statusText ||= error.statusText || error.statusMessage;
	delete defaultRes.headers["content-type"];
	delete defaultRes.headers["content-security-policy"];
	setResponseHeaders(event, defaultRes.headers);
	appendVary(event, "accept, sec-fetch-mode");
	if (!isRenderingError) event.context.nuxt = {
		...event.context.nuxt,
		"~rendering-error": true
	};
	const res = isRenderingError ? null : await useNitroApp().localFetch(withQuery(joinURL(useRuntimeConfig(event).app.baseURL, "/__nuxt_error"), {
		...errorObject,
		...errorCause !== void 0
	}), {
		headers: event.headers,
		redirect: "manual",
		context: { nuxt: { "~rendering-error": true } }
	}).catch(() => null);
	if (event.handled) return;
	if (!res) {
		setResponseHeader(event, "Content-Type", "text/html;charset=UTF-8");
		const { template } = await import('../_/error-template.mjs');
		return send(event, template(errorObject));
	}
	let html = await res.text();
	for (const [header, value] of res.headers.entries()) {
		if (header === ERROR_PAGE_HEADER) continue;
		if (header === "set-cookie" || header === "x-nitro-prerender") {
			appendResponseHeader(event, header, value);
			continue;
		}
		setResponseHeader(event, header, value);
	}
	setResponseStatus(event, res.status && res.status !== 200 ? res.status : defaultRes.status, res.statusText || defaultRes.statusText);
	return send(event, html);
};
/** Set when the app's own error page could not render. */
const ERROR_PAGE_HEADER = "x-nuxt-error-page";
/**
* Add `value`'s tokens to the response `vary` header, keeping any already
* present. `*` absorbs everything else, since it means the response varies on
* all headers.
*/
function appendVary(event, value) {
	const incoming = parseVary(value);
	if (!incoming.length) return;
	const existing = parseVary(getResponseHeader(event, "vary"));
	if (existing.includes("*")) return;
	if (incoming.includes("*")) {
		setResponseHeader(event, "vary", "*");
		return;
	}
	const merged = existing.slice();
	for (const token of incoming) if (!merged.includes(token)) merged.push(token);
	setResponseHeader(event, "vary", merged.join(", "));
}
function parseVary(value) {
	return (Array.isArray(value) ? value : typeof value === "string" ? value.split(",") : []).map((token) => token.trim().toLowerCase()).filter(Boolean);
}

function defineNitroErrorHandler(handler) {
  return handler;
}

const errorHandler$1 = defineNitroErrorHandler(
  function defaultNitroErrorHandler(error, event) {
    const res = defaultHandler(error, event);
    setResponseHeaders(event, res.headers);
    setResponseStatus(event, res.status, res.statusText);
    return send(event, JSON.stringify(res.body, null, 2));
  }
);
function defaultHandler(error, event, opts) {
  const isSensitive = error.unhandled || error.fatal;
  const statusCode = error.statusCode || 500;
  const statusMessage = error.statusMessage || "Server Error";
  const url = getRequestURL(event, { xForwardedHost: true, xForwardedProto: true });
  if (statusCode === 404) {
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
      const redirectTo = `${baseURL}${url.pathname.slice(1)}${url.search}`;
      return {
        status: 302,
        statusText: "Found",
        headers: { location: redirectTo },
        body: `Redirecting...`
      };
    }
  }
  if (isSensitive && !opts?.silent) {
    const tags = [error.unhandled && "[unhandled]", error.fatal && "[fatal]"].filter(Boolean).join(" ");
    console.error(`[request error] ${tags} [${event.method}] ${url}
`, error);
  }
  const headers = {
    "content-type": "application/json",
    // Prevent browser from guessing the MIME types of resources.
    "x-content-type-options": "nosniff",
    // Prevent error page from being embedded in an iframe
    "x-frame-options": "DENY",
    // Prevent browsers from sending the Referer header
    "referrer-policy": "no-referrer",
    // Disable the execution of any js
    "content-security-policy": "script-src 'none'; frame-ancestors 'none';"
  };
  setResponseStatus(event, statusCode, statusMessage);
  if (statusCode === 404 || !getResponseHeader(event, "cache-control")) {
    headers["cache-control"] = "no-cache";
  }
  const body = {
    error: true,
    url: url.href,
    statusCode,
    statusMessage,
    message: isSensitive ? "Server Error" : error.message,
    data: isSensitive ? void 0 : error.data
  };
  return {
    status: statusCode,
    statusText: statusMessage,
    headers,
    body
  };
}

const errorHandlers = [error_default, errorHandler$1];

async function errorHandler(error, event) {
  for (const handler of errorHandlers) {
    try {
      await handler(error, event, { defaultHandler });
      if (event.handled) {
        return; // Response handled
      }
    } catch(error) {
      // Handler itself thrown, log and continue
      console.error(error);
    }
  }
  // H3 will handle fallback
}

const decodeRoutePath = function decodeRoutePath(path) {
	if (!path.includes("%")) return path;
	const queryIndex = path.indexOf("?");
	const pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
	try {
		return queryIndex === -1 ? decodeURI(pathname) : decodeURI(pathname) + path.slice(queryIndex);
	} catch {
		return path;
	}
};
const resolveRoutePathDotSegments = function resolveRoutePathDotSegments(path) {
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
const foldRouteCase = function foldRouteCase(path) {
	return path.replace(/[A-Z]+|[^\0-\x7F]/g, (char) => {
		if (char.charCodeAt(0) < 128) return char.toLowerCase();
		const upper = char.toUpperCase();
		if (upper.length !== 1 || upper.charCodeAt(0) < 128) return char;
		const lower = upper.toLowerCase();
		return lower.length === 1 && lower.toUpperCase() === upper ? lower : upper;
	});
};
const matchAllRouteRules = function matchAllRouteRules(match, path) {
	const matches = match(path);
	if (typeof path !== "string") return matches;
	const split = path.replace(/^[^?]*/, (pathname) => pathname.replace(/%2f/gi, "/"));
	if (split === path) return matches;
	for (const rules of match(split)) if (!matches.includes(rules)) matches.push(rules);
	return matches;
};
const normalizePath = (path, fold) => {
  if (typeof path !== 'string') { return path }
  const decoded = decodeRoutePath(resolveRoutePathDotSegments(path));
  return foldRouteCase(decoded) 
};
const normalizeRouteRulePath = path => normalizePath(path);

// src/runtime/utils/route-rules.ts
let matcher;
function getMatcher() {
	if (!matcher) {
		const routes = {};
		for (const [route, rules] of Object.entries(useRuntimeConfig().nitro?.routeRules || {})) routes[normalizeRouteRulePath(route)] = rules;
		matcher = toRouteMatcher(createRouter$1({ routes }));
	}
	return matcher;
}
/**
* Resolve the route rules for a path without the base URL. Keys and path are decoded,
* and case-folded unless routing is `sensitive`.
*/
function matchRouteRules(path) {
	return defu({}, ...matchAllRouteRules((path) => getMatcher().matchAll(normalizeRouteRulePath(path)), path).reverse());
}
const STRIP_BASE_KEYS = {
	redirect: "_redirectStripBase",
	proxy: "_proxyStripBase"
};
function withRequestStripBases(rules, path, baseURL) {
	for (const [name, key] of Object.entries(STRIP_BASE_KEYS)) {
		const options = rules[name];
		const stripBase = options?.[key];
		if (typeof stripBase !== "string") continue;
		const base = baseURL.replace(/\/$/, "") + stripBase;
		const prefix = path.split("/").slice(0, base.split("/").length).join("/");
		if (prefix !== stripBase && normalizeRouteRulePath(prefix) === normalizeRouteRulePath(base)) rules[name] = {
			...options,
			[key]: prefix
		};
	}
	return rules;
}
/**
* Resolve the route rules for a request, as {@link matchRouteRules} does for its path. The
* strip base of a wildcard `redirect` or `proxy` rule is taken from the request path.
*/
function resolveRequestRouteRules(event) {
	const path = event.path.split("?")[0];
	const baseURL = useRuntimeConfig().app.baseURL;
	return withRequestStripBases(matchRouteRules(withoutBase(path, baseURL)), path, baseURL);
}
/** The route rules for a request, reusing those already resolved for it. */
function getRouteRules(event) {
	const context = event.context._nitro ||= {};
	return context.routeRules ||= resolveRequestRouteRules(event);
}

// src/runtime/plugins/route-rules.ts
var route_rules_default = (nitroApp) => {
	nitroApp.hooks.hook("request", (event) => {
		event.context._nitro ||= {};
		event.context._nitro.routeRules = resolveRequestRouteRules(event);
	});
};

const KNOWN_SEARCH_BOTS = [
  {
    pattern: "googlebot",
    name: "googlebot",
    secondaryPatterns: ["google.com/bot.html"]
  },
  {
    pattern: "bingbot",
    name: "bingbot",
    secondaryPatterns: ["msnbot"]
  },
  {
    pattern: "yandexbot",
    name: "yandexbot"
  },
  {
    pattern: "baiduspider",
    name: "baiduspider",
    secondaryPatterns: ["baidu.com"]
  },
  {
    pattern: "duckduckbot",
    name: "duckduckbot",
    secondaryPatterns: ["duckduckgo.com"]
  },
  {
    pattern: "slurp",
    name: "yahoo"
  },
  {
    pattern: "applebot",
    name: "applebot",
    secondaryPatterns: ["apple.com/go/applebot"]
  }
];
const SOCIAL_BOTS = [
  {
    pattern: "twitterbot",
    name: "twitter",
    secondaryPatterns: ["twitter"]
  },
  {
    pattern: "facebookexternalhit",
    name: "facebook",
    secondaryPatterns: ["facebook.com"]
  },
  {
    pattern: "linkedinbot",
    name: "linkedin",
    secondaryPatterns: ["linkedin"]
  },
  {
    pattern: "pinterestbot",
    name: "pinterest",
    secondaryPatterns: ["pinterest"]
  },
  {
    pattern: "discordbot",
    name: "discord",
    secondaryPatterns: ["discordapp"]
  }
];
const SEO_BOTS = [
  {
    pattern: "mj12bot",
    name: "majestic12",
    secondaryPatterns: ["majestic12.co.uk/bot"]
  },
  {
    pattern: "ahrefsbot",
    name: "ahrefs",
    secondaryPatterns: ["ahrefs.com"]
  },
  {
    pattern: "semrushbot",
    name: "semrush",
    secondaryPatterns: ["semrush.com/bot"]
  },
  {
    pattern: "screaming frog",
    name: "screaming-frog",
    secondaryPatterns: ["screamingfrog.co.uk"]
  },
  {
    pattern: "rogerbot",
    name: "moz"
  }
];
const AI_BOTS = [
  {
    pattern: "anthropic",
    name: "anthropic"
  },
  {
    pattern: "claude",
    name: "claude"
  },
  {
    pattern: "gptbot",
    name: "gpt",
    secondaryPatterns: ["openai.com"]
  },
  {
    pattern: "google-extended",
    name: "google-extended"
  },
  {
    pattern: "applebot-extended",
    name: "applebot-extended"
  },
  {
    pattern: "bytespider",
    name: "bytespider"
  },
  {
    pattern: "diffbot",
    name: "diffbot"
  },
  {
    pattern: "googlebot-news",
    name: "google-news"
  },
  {
    pattern: "cohere",
    name: "cohere",
    secondaryPatterns: ["cohere.com"]
  },
  {
    pattern: "ccbot",
    name: "commoncrawl",
    secondaryPatterns: ["commoncrawl.org"]
  },
  {
    pattern: "perplexitybot",
    name: "perplexity",
    secondaryPatterns: ["perplexity.ai"]
  }
];
const HTTP_TOOL_BOTS = [
  {
    pattern: "python-requests",
    name: "requests",
    secondaryPatterns: ["python"]
  },
  {
    pattern: "wget",
    name: "wget"
  },
  {
    pattern: "curl",
    name: "curl",
    secondaryPatterns: ["curl"]
  }
];
const SECURITY_SCANNING_BOTS = [
  {
    pattern: "zgrab",
    name: "zgrab"
  },
  {
    pattern: "masscan",
    name: "masscan"
  },
  {
    pattern: "nmap",
    name: "nmap",
    secondaryPatterns: ["insecure.org"]
  },
  {
    pattern: "nikto",
    name: "nikto"
  },
  {
    pattern: "wpscan",
    name: "wpscan"
  }
];
const SCRAPING_BOTS = [
  {
    pattern: "scrapy",
    name: "scrapy",
    secondaryPatterns: ["scrapy.org"]
  }
];
const AUTOMATION_BOTS = [
  {
    pattern: "phantomjs",
    name: "phantomjs"
  },
  {
    pattern: "headless",
    name: "headless-browser"
  },
  {
    pattern: "playwright",
    name: "playwright"
  },
  {
    pattern: "selenium",
    name: "selenium",
    secondaryPatterns: ["webdriver"]
  },
  {
    pattern: "puppeteer",
    name: "puppeteer",
    secondaryPatterns: ["headless"]
  }
];
const GENERIC_BOTS = [
  {
    pattern: "bot",
    name: "generic-bot"
  },
  {
    pattern: "spider",
    name: "generic-spider"
  },
  {
    pattern: "crawler",
    name: "generic-crawler"
  },
  {
    pattern: "scraper",
    name: "generic-scraper"
  }
];
const BOT_MAP = [
  {
    type: "search-engine",
    bots: KNOWN_SEARCH_BOTS,
    trusted: true
  },
  {
    type: "social",
    bots: SOCIAL_BOTS,
    trusted: true
  },
  {
    type: "seo",
    bots: SEO_BOTS,
    trusted: true
  },
  {
    type: "ai",
    bots: AI_BOTS,
    trusted: true
  },
  {
    type: "generic",
    bots: GENERIC_BOTS,
    trusted: false
  },
  {
    type: "automation",
    bots: AUTOMATION_BOTS,
    trusted: false
  },
  {
    type: "http-tool",
    bots: HTTP_TOOL_BOTS,
    trusted: false
  },
  {
    type: "security-scanner",
    bots: SECURITY_SCANNING_BOTS,
    trusted: false
  },
  {
    type: "scraping",
    bots: SCRAPING_BOTS,
    trusted: false
  }
];

const ROBOT_DIRECTIVE_VALUES = {
  // Standard directives
  enabled: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  disabled: "noindex, nofollow",
  index: "index",
  noindex: "noindex",
  follow: "follow",
  nofollow: "nofollow",
  none: "none",
  all: "all",
  // Non-standard directives (not part of official robots spec)
  noai: "noai",
  noimageai: "noimageai"
};
function formatMaxImagePreview(value) {
  return `max-image-preview:${value}`;
}
function formatMaxSnippet(value) {
  return `max-snippet:${value}`;
}
function formatMaxVideoPreview(value) {
  return `max-video-preview:${value}`;
}
function matches(pattern, path) {
  const pathLength = path.length;
  const patternLength = pattern.length;
  const matchingLengths = Array.from({ length: pathLength + 1 }).fill(0);
  let numMatchingLengths = 1;
  let p = 0;
  while (p < patternLength) {
    if (pattern[p] === "$" && p + 1 === patternLength) {
      return matchingLengths[numMatchingLengths - 1] === pathLength;
    }
    if (pattern[p] === "*") {
      numMatchingLengths = pathLength - matchingLengths[0] + 1;
      for (let i = 1; i < numMatchingLengths; i++) {
        matchingLengths[i] = matchingLengths[i - 1] + 1;
      }
    } else {
      let numMatches = 0;
      for (let i = 0; i < numMatchingLengths; i++) {
        const matchLength = matchingLengths[i];
        if (matchLength < pathLength && path[matchLength] === pattern[p]) {
          matchingLengths[numMatches++] = matchLength + 1;
        }
      }
      if (numMatches === 0) {
        return false;
      }
      numMatchingLengths = numMatches;
    }
    p++;
  }
  return true;
}
function matchPathToRule(path, _rules) {
  let matchedRule = null;
  const rules = _rules.filter(Boolean);
  const rulesLength = rules.length;
  let i = 0;
  while (i < rulesLength) {
    const rule = rules[i];
    if (!rule || !matches(rule.pattern, path)) {
      i++;
      continue;
    }
    if (!matchedRule || rule.pattern.length > matchedRule.pattern.length) {
      matchedRule = rule;
    } else if (rule.pattern.length === matchedRule.pattern.length && rule.allow && !matchedRule.allow) {
      matchedRule = rule;
    }
    i++;
  }
  return matchedRule;
}
function asArray(v) {
  return typeof v === "undefined" ? [] : Array.isArray(v) ? v : [v];
}
function contentUsageToString(prefs) {
  return Object.entries(prefs).filter(([_, value]) => value !== void 0).map(([key, value]) => `${key}=${value}`).join(", ");
}
function normalizeContentPreferences(value) {
  if (!value)
    return [];
  if (Array.isArray(value))
    return value.filter((rule) => Boolean(rule));
  if (typeof value === "object" && !Array.isArray(value)) {
    const str = contentUsageToString(value);
    return str ? [str] : [];
  }
  if (typeof value === "string")
    return value ? [value] : [];
  return [];
}
function normalizeGroup(group) {
  if (group._normalized) {
    const resolvedGroup = group;
    const disallow2 = asArray(resolvedGroup.disallow);
    resolvedGroup._indexable = !disallow2.includes("/");
    resolvedGroup._rules = [
      ...resolvedGroup.disallow.filter(Boolean).map((r) => ({ pattern: r, allow: false })),
      ...resolvedGroup.allow.map((r) => ({ pattern: r, allow: true }))
    ];
    return resolvedGroup;
  }
  const disallow = asArray(group.disallow);
  const allow = asArray(group.allow).filter((rule) => Boolean(rule));
  const contentUsage = normalizeContentPreferences(group.contentUsage);
  const contentSignal = normalizeContentPreferences(group.contentSignal);
  return {
    ...group,
    userAgent: group.userAgent ? asArray(group.userAgent) : ["*"],
    disallow,
    allow,
    contentUsage,
    contentSignal,
    _indexable: !disallow.includes("/"),
    _rules: [
      ...disallow.filter(Boolean).map((r) => ({ pattern: r, allow: false })),
      ...allow.map((r) => ({ pattern: r, allow: true }))
    ],
    _normalized: true
  };
}
function generateRobotsTxt({ groups, sitemaps }) {
  const lines = [];
  for (const group of groups) {
    for (const comment of group.comment || [])
      lines.push(`# ${comment}`);
    for (const userAgent of group.userAgent || ["*"])
      lines.push(`User-agent: ${userAgent}`);
    for (const allow of group.allow || [])
      lines.push(`Allow: ${allow}`);
    for (const disallow of group.disallow || [])
      lines.push(`Disallow: ${disallow}`);
    for (const cleanParam of group.cleanParam || [])
      lines.push(`Clean-param: ${cleanParam}`);
    for (const contentUsage of group.contentUsage || [])
      lines.push(`Content-Usage: ${contentUsage}`);
    for (const contentSignal of group.contentSignal || [])
      lines.push(`Content-Signal: ${contentSignal}`);
    lines.push("");
  }
  for (const sitemap of sitemaps)
    lines.push(`Sitemap: ${sitemap}`);
  return lines.join("\n");
}
function createPatternMap() {
  const patternMap = /* @__PURE__ */ new Map();
  for (const def of BOT_MAP) {
    for (const bot of def.bots) {
      const patterns = [bot.pattern, ...bot.secondaryPatterns || []];
      for (const pattern of patterns) {
        patternMap.set(pattern.toLowerCase(), {
          botName: bot.name,
          botCategory: def.type,
          trusted: def.trusted
        });
      }
    }
  }
  return patternMap;
}
function robotsDirectivesFromObject(obj) {
  const directives = [];
  for (const [key, value] of Object.entries(obj)) {
    if (value === false || value === null || value === void 0)
      continue;
    if (key in ROBOT_DIRECTIVE_VALUES && typeof value === "boolean" && value) {
      directives.push(ROBOT_DIRECTIVE_VALUES[key]);
    } else if (key === "max-image-preview" && typeof value === "string") {
      directives.push(formatMaxImagePreview(value));
    } else if (key === "max-snippet" && typeof value === "number") {
      directives.push(formatMaxSnippet(value));
    } else if (key === "max-video-preview" && typeof value === "number") {
      directives.push(formatMaxVideoPreview(value));
    }
  }
  return directives;
}
function normaliseRobotsRouteRule(config) {
  if (!config)
    return void 0;
  let allow;
  if (typeof config.robots === "boolean")
    allow = config.robots;
  else if (typeof config.robots === "object" && "indexable" in config.robots && typeof config.robots.indexable !== "undefined")
    allow = config.robots.indexable;
  let rule;
  if (typeof config.robots === "object" && config.robots !== null) {
    if ("rule" in config.robots && typeof config.robots.rule !== "undefined") {
      rule = config.robots.rule;
    } else if (!("indexable" in config.robots)) {
      const directives = robotsDirectivesFromObject(config.robots);
      if (directives.length > 0) {
        rule = directives.join(", ");
      }
    }
  } else if (typeof config.robots === "string") {
    rule = config.robots;
  }
  if (rule && typeof allow === "undefined") {
    const disallowIndicators = ["none", "noindex", "noai", "noimageai"];
    allow = !disallowIndicators.some(
      (indicator) => rule === indicator || rule.split(",").some((part) => part.trim() === indicator)
    );
  }
  if (typeof allow === "undefined" && typeof rule === "undefined")
    return;
  return {
    allow,
    rule
  };
}

function withoutQuery(path) {
  const queryIndex = path.indexOf("?");
  return queryIndex === -1 ? path : path.slice(0, queryIndex);
}
function createNitroRouteRuleMatcher(runtimeConfig) {
  const { nitro, app } = runtimeConfig;
  const baseURL = app?.baseURL || "/";
  const _routeRulesMatcher = toRouteMatcher(
    createRouter$1({
      routes: Object.fromEntries(
        Object.entries(nitro?.routeRules || {}).map(([path, rules]) => [withoutTrailingSlash(path), rules])
      )
    })
  );
  return (pathOrUrl) => {
    const path = pathOrUrl[0] === "/" ? pathOrUrl : parseURL(pathOrUrl, baseURL).pathname;
    return defu({}, ..._routeRulesMatcher.matchAll(
      withoutBase(withoutTrailingSlash(withoutQuery(path)), baseURL)
    ).reverse());
  };
}

function fetchWithEvent(event, request, options) {
  return event.$fetch(request, options)
}

function useRuntimeConfigNuxtRobots(event) {
  return useRuntimeConfig(event)["nuxt-robots"];
}

function parseSerializedRegExp(value) {
  const lastSlash = value.lastIndexOf("/");
  return new RegExp(value.slice(1, lastSlash), value.slice(lastSlash + 1));
}
function deserializeFilters(filters) {
  return filters.map((filter) => {
    if (filter instanceof RegExp || typeof filter === "string")
      return filter;
    if (typeof filter.regex === "string")
      return parseSerializedRegExp(filter.regex);
    if (typeof filter.source === "string")
      return new RegExp(filter.source, filter.flags || "");
    return filter;
  });
}
function createFilter(options = {}) {
  const include = deserializeFilters(options.include || []);
  const exclude = deserializeFilters(options.exclude || []);
  if (include.length === 0 && exclude.length === 0)
    return () => true;
  const excludeRegex = exclude.filter((r) => r instanceof RegExp);
  const includeRegex = include.filter((r) => r instanceof RegExp);
  const excludeStrings = exclude.filter((r) => typeof r === "string");
  const includeStrings = include.filter((r) => typeof r === "string");
  const excludeMatcher = excludeStrings.length > 0 ? toRouteMatcher(createRouter$1({
    routes: Object.fromEntries(excludeStrings.map((r) => [r, true])),
    strictTrailingSlash: false
  })) : null;
  const includeMatcher = includeStrings.length > 0 ? toRouteMatcher(createRouter$1({
    routes: Object.fromEntries(includeStrings.map((r) => [r, true])),
    strictTrailingSlash: false
  })) : null;
  const excludeExact = new Set(excludeStrings);
  const includeExact = new Set(includeStrings);
  return function(path) {
    if (excludeRegex.some((r) => r.test(path)))
      return false;
    if (excludeExact.has(path))
      return false;
    if (excludeMatcher && excludeMatcher.matchAll(path).length > 0)
      return false;
    if (includeRegex.some((r) => r.test(path)))
      return true;
    if (includeExact.has(path))
      return true;
    if (includeMatcher && includeMatcher.matchAll(path).length > 0)
      return true;
    return include.length === 0;
  };
}
function createModuleLogger(tag, debug) {
  return createConsola({ level: 3, defaults: { tag } });
}

const logger$1 = createModuleLogger("@nuxtjs/robots");

async function resolveRobotsTxtContext(e, nitro = useNitroApp()) {
  const { groups, sitemap: sitemaps } = useRuntimeConfigNuxtRobots(e);
  const generateRobotsTxtCtx = {
    event: e,
    context: e ? "robots.txt" : "init",
    errors: [],
    warnings: [],
    ...JSON.parse(JSON.stringify({ groups, sitemaps }))
  };
  await nitro.hooks.callHook("robots:config", generateRobotsTxtCtx);
  generateRobotsTxtCtx.groups = generateRobotsTxtCtx.groups.map(normalizeGroup);
  nitro._robots.ctx = generateRobotsTxtCtx;
  return generateRobotsTxtCtx;
}

const _hrBoskkSqmD9HWUwlwzULqx0VW6intigAoncC978E = defineNitroPlugin(async (nitroApp) => {
  const { isNuxtContentV2, robotsDisabledValue, botDetection } = useRuntimeConfigNuxtRobots();
  if (botDetection !== false) {
    nitroApp._robotsPatternMap = createPatternMap();
  }
  nitroApp._robots = {};
  await resolveRobotsTxtContext(void 0, nitroApp);
  const nuxtContentUrls = /* @__PURE__ */ new Set();
  if (isNuxtContentV2) {
    let urls;
    try {
      urls = await (await nitroApp.localFetch("/__robots__/nuxt-content.json", {})).json();
    } catch (e) {
      logger$1.error("Failed to read robot rules from content files.", e);
    }
    if (urls && Array.isArray(urls) && urls.length) {
      urls.forEach((url) => nuxtContentUrls.add(withoutTrailingSlash(url)));
    }
  }
  if (nuxtContentUrls.size) {
    nitroApp._robots.nuxtContentUrls = nuxtContentUrls;
  }
});

const script = "\"use strict\";(()=>{const o=window,e=document.documentElement,c=[\"dark\",\"light\"],s=getStorageValue(\"localStorage\",\"nuxt-color-mode\")||\"dark\";let r=s===\"system\"?f():s;const l=e.getAttribute(\"data-color-mode-forced\");l&&(r=l),i(r),o[\"__NUXT_COLOR_MODE__\"]={preference:s,value:r,getColorScheme:f,addColorScheme:i,removeColorScheme:d};function i(t){const a=\"\"+t+\"\",n=\"\";e.classList?e.classList.add(a):e.className+=\" \"+a,n&&e.setAttribute(\"data-\"+n,t)}function d(t){const a=\"\"+t+\"\",n=\"\";e.classList?e.classList.remove(a):e.className=e.className.replace(new RegExp(a,\"g\"),\"\"),n&&e.removeAttribute(\"data-\"+n)}function u(t){return o.matchMedia(\"(prefers-color-scheme\"+t+\")\")}function f(){if(o.matchMedia&&u(\"\").media!==\"not all\"){for(const t of c)if(u(\":\"+t).matches)return t}return\"dark\"}})();function getStorageValue(o,e){switch(o){case\"localStorage\":try{return window.localStorage.getItem(e)}catch{return null}case\"sessionStorage\":try{return window.sessionStorage.getItem(e)}catch{return null}case\"cookie\":try{return getCookie(e)}catch{return null}default:return null}}function getCookie(o){const c=(\"; \"+window.document.cookie).split(\"; \"+o+\"=\");if(c.length===2){const s=c.pop();return s?s.split(\";\").shift():null}}";

const _UT7B4hXzhhYUTnLi2iPLn2qoF4_BnykmYBs3eZoag2Q = (function(nitro) {
  nitro.hooks.hook("render:html", (htmlContext) => {
    htmlContext.head.push(`<script>${script}<\/script>`);
  });
});

const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_$";
const unsafeChars = /[<>\b\f\n\r\t\0\u2028\u2029]/g;
const reserved = /^(?:do|if|in|for|int|let|new|try|var|byte|case|char|else|enum|goto|long|this|void|with|await|break|catch|class|const|final|float|short|super|throw|while|yield|delete|double|export|import|native|return|switch|throws|typeof|boolean|default|extends|finally|package|private|abstract|continue|debugger|function|volatile|interface|protected|transient|implements|instanceof|synchronized)$/;
const escaped = {
  "<": "\\u003C",
  ">": "\\u003E",
  "/": "\\u002F",
  "\\": "\\\\",
  "\b": "\\b",
  "\f": "\\f",
  "\n": "\\n",
  "\r": "\\r",
  "	": "\\t",
  "\0": "\\0",
  "\u2028": "\\u2028",
  "\u2029": "\\u2029"
};
const objectProtoOwnPropertyNames = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function devalue(value) {
  const counts = /* @__PURE__ */ new Map();
  let logNum = 0;
  function log(message) {
    if (logNum < 100) {
      console.warn(message);
      logNum += 1;
    }
  }
  function walk(thing) {
    if (typeof thing === "function") {
      log(`Cannot stringify a function ${thing.name}`);
      return;
    }
    if (counts.has(thing)) {
      counts.set(thing, counts.get(thing) + 1);
      return;
    }
    counts.set(thing, 1);
    if (!isPrimitive(thing)) {
      const type = getType(thing);
      switch (type) {
        case "Number":
        case "String":
        case "Boolean":
        case "Date":
        case "RegExp":
          return;
        case "Array":
          thing.forEach(walk);
          break;
        case "Set":
        case "Map":
          Array.from(thing).forEach(walk);
          break;
        default:
          const proto = Object.getPrototypeOf(thing);
          if (proto !== Object.prototype && proto !== null && Object.getOwnPropertyNames(proto).sort().join("\0") !== objectProtoOwnPropertyNames) {
            if (typeof thing.toJSON !== "function") {
              log(`Cannot stringify arbitrary non-POJOs ${thing.constructor.name}`);
            }
          } else if (Object.getOwnPropertySymbols(thing).length > 0) {
            log(`Cannot stringify POJOs with symbolic keys ${Object.getOwnPropertySymbols(thing).map((symbol) => symbol.toString())}`);
          } else {
            Object.keys(thing).forEach((key) => walk(thing[key]));
          }
      }
    }
  }
  walk(value);
  const names = /* @__PURE__ */ new Map();
  Array.from(counts).filter((entry) => entry[1] > 1).sort((a, b) => b[1] - a[1]).forEach((entry, i) => {
    names.set(entry[0], getName(i));
  });
  function stringify(thing) {
    if (names.has(thing)) {
      return names.get(thing);
    }
    if (isPrimitive(thing)) {
      return stringifyPrimitive(thing);
    }
    const type = getType(thing);
    switch (type) {
      case "Number":
      case "String":
      case "Boolean":
        return `Object(${stringify(thing.valueOf())})`;
      case "RegExp":
        return thing.toString();
      case "Date":
        return `new Date(${thing.getTime()})`;
      case "Array":
        const members = thing.map((v, i) => i in thing ? stringify(v) : "");
        const tail = thing.length === 0 || thing.length - 1 in thing ? "" : ",";
        return `[${members.join(",")}${tail}]`;
      case "Set":
      case "Map":
        return `new ${type}([${Array.from(thing).map(stringify).join(",")}])`;
      default:
        if (thing.toJSON) {
          let json = thing.toJSON();
          if (getType(json) === "String") {
            try {
              json = JSON.parse(json);
            } catch (e) {
            }
          }
          return stringify(json);
        }
        if (Object.getPrototypeOf(thing) === null) {
          if (Object.keys(thing).length === 0) {
            return "Object.create(null)";
          }
          return `Object.create(null,{${Object.keys(thing).map((key) => `${safeKey(key)}:{writable:true,enumerable:true,value:${stringify(thing[key])}}`).join(",")}})`;
        }
        return `{${Object.keys(thing).map((key) => `${safeKey(key)}:${stringify(thing[key])}`).join(",")}}`;
    }
  }
  const str = stringify(value);
  if (names.size) {
    const params = [];
    const statements = [];
    const values = [];
    names.forEach((name, thing) => {
      params.push(name);
      if (isPrimitive(thing)) {
        values.push(stringifyPrimitive(thing));
        return;
      }
      const type = getType(thing);
      switch (type) {
        case "Number":
        case "String":
        case "Boolean":
          values.push(`Object(${stringify(thing.valueOf())})`);
          break;
        case "RegExp":
          values.push(thing.toString());
          break;
        case "Date":
          values.push(`new Date(${thing.getTime()})`);
          break;
        case "Array":
          values.push(`Array(${thing.length})`);
          thing.forEach((v, i) => {
            statements.push(`${name}[${i}]=${stringify(v)}`);
          });
          break;
        case "Set":
          values.push("new Set");
          statements.push(`${name}.${Array.from(thing).map((v) => `add(${stringify(v)})`).join(".")}`);
          break;
        case "Map":
          values.push("new Map");
          statements.push(`${name}.${Array.from(thing).map(([k, v]) => `set(${stringify(k)}, ${stringify(v)})`).join(".")}`);
          break;
        default:
          values.push(Object.getPrototypeOf(thing) === null ? "Object.create(null)" : "{}");
          Object.keys(thing).forEach((key) => {
            statements.push(`${name}${safeProp(key)}=${stringify(thing[key])}`);
          });
      }
    });
    statements.push(`return ${str}`);
    return `(function(${params.join(",")}){${statements.join(";")}}(${values.join(",")}))`;
  } else {
    return str;
  }
}
function getName(num) {
  let name = "";
  do {
    name = chars[num % chars.length] + name;
    num = ~~(num / chars.length) - 1;
  } while (num >= 0);
  return reserved.test(name) ? `${name}0` : name;
}
function isPrimitive(thing) {
  return Object(thing) !== thing;
}
function stringifyPrimitive(thing) {
  if (typeof thing === "string") {
    return stringifyString(thing);
  }
  if (thing === void 0) {
    return "void 0";
  }
  if (thing === 0 && 1 / thing < 0) {
    return "-0";
  }
  const str = String(thing);
  if (typeof thing === "number") {
    return str.replace(/^(-)?0\./, "$1.");
  }
  return str;
}
function getType(thing) {
  return Object.prototype.toString.call(thing).slice(8, -1);
}
function escapeUnsafeChar(c) {
  return escaped[c] || c;
}
function escapeUnsafeChars(str) {
  return str.replace(unsafeChars, escapeUnsafeChar);
}
function safeKey(key) {
  return /^[_$a-zA-Z][_$a-zA-Z0-9]*$/.test(key) ? key : escapeUnsafeChars(JSON.stringify(key));
}
function safeProp(key) {
  return /^[_$a-zA-Z][_$a-zA-Z0-9]*$/.test(key) ? `.${key}` : `[${escapeUnsafeChars(JSON.stringify(key))}]`;
}
function stringifyString(str) {
  let result = '"';
  for (let i = 0; i < str.length; i += 1) {
    const char = str.charAt(i);
    const code = char.charCodeAt(0);
    if (char === '"') {
      result += '\\"';
    } else if (char in escaped) {
      result += escaped[char];
    } else if (code >= 55296 && code <= 57343) {
      const next = str.charCodeAt(i + 1);
      if (code <= 56319 && (next >= 56320 && next <= 57343)) {
        result += char + str[++i];
      } else {
        result += `\\u${code.toString(16).toUpperCase()}`;
      }
    } else {
      result += char;
    }
  }
  result += '"';
  return result;
}

const SiteConfigPriority = {
  nitro: -4,
  runtime: 0
};

function toValue(source) {
  if (typeof source === "function")
    return source();
  if (source && source.__v_isRef === true)
    return source.value;
  return source;
}
const NUXT_SITE_PREFIX = "NUXT_SITE_";
const NUXT_PUBLIC_SITE_PREFIX = "NUXT_PUBLIC_SITE_";
function envSiteConfig(env = {}) {
  const config = {};
  for (const key of Object.keys(env)) {
    const prefixLength = key.startsWith(NUXT_SITE_PREFIX) ? NUXT_SITE_PREFIX.length : key.startsWith(NUXT_PUBLIC_SITE_PREFIX) ? NUXT_PUBLIC_SITE_PREFIX.length : 0;
    if (!prefixLength)
      continue;
    const segments = key.slice(prefixLength).split("_");
    let configKey = segments[0].toLowerCase();
    for (let i = 1; i < segments.length; i++) {
      const segment = segments[i];
      configKey += segment[0]?.toUpperCase() + segment.slice(1).toLowerCase();
    }
    config[configKey] = env[key];
  }
  return config;
}

function normalizeSiteConfig(config) {
  if (typeof config.indexable !== "undefined")
    config.indexable = String(config.indexable) !== "false";
  if (typeof config.trailingSlash !== "undefined" && !config.trailingSlash)
    config.trailingSlash = String(config.trailingSlash) !== "false";
  if (config.url && !hasProtocol(String(config.url), { acceptRelative: true, strict: false }))
    config.url = withHttps(String(config.url));
  const keys = Object.keys(config).sort((a, b) => a.localeCompare(b));
  const newConfig = {};
  for (const k of keys)
    newConfig[k] = config[k];
  return newConfig;
}
function createSiteConfigStack(options) {
  const debug = options?.debug || false;
  const stack = [];
  function push(input) {
    if (!input || typeof input !== "object" || Object.keys(input).length === 0) {
      return () => {
      };
    }
    if (!input._context && debug) {
      let lastFunctionName = new Error("tmp").stack?.split("\n")[2]?.split(" ")[5];
      if (lastFunctionName?.includes("/"))
        lastFunctionName = "anonymous";
      input._context = lastFunctionName;
    }
    const entry = {};
    for (const k in input) {
      const val = input[k];
      if (typeof val !== "undefined" && val !== "")
        entry[k] = val;
    }
    if (!Object.keys(entry).some((k) => !k.startsWith("_"))) {
      return () => {
      };
    }
    stack.push(entry);
    return () => {
      const idx = stack.indexOf(entry);
      if (idx !== -1)
        stack.splice(idx, 1);
    };
  }
  function get(options2) {
    const siteConfig = {};
    if (options2?.debug)
      siteConfig._context = {};
    siteConfig._priority = {};
    for (const o in stack.sort((a, b) => (a._priority || 0) - (b._priority || 0))) {
      for (const k in stack[o]) {
        const key = k;
        const val = options2?.resolveRefs ? toValue(stack[o][k]) : stack[o][k];
        if (!k.startsWith("_") && typeof val !== "undefined" && val !== "") {
          siteConfig[k] = val;
          if (typeof stack[o]._priority !== "undefined" && stack[o]._priority !== -1) {
            siteConfig._priority[key] = stack[o]._priority;
          }
          if (options2?.debug)
            siteConfig._context[key] = stack[o]._context?.[key] || stack[o]._context || "anonymous";
        }
      }
    }
    return options2?.skipNormalize ? siteConfig : normalizeSiteConfig(siteConfig);
  }
  return {
    stack,
    push,
    get
  };
}

function getSiteRouteRules(event) {
  const nitroRouteRules = getRouteRules$1(event);
  const routeRules = nitroRouteRules;
  return {
    site: routeRules.site,
    // Nitro 3 removes matched false rules, while Nuxt treats a missing ssr rule as no-SSR.
    ssr: routeRules.ssr ?? false
  };
}

function getSiteConfig(e, _options) {
  e.context.siteConfig = e.context.siteConfig || createSiteConfigStack();
  const options = defu(_options, useRuntimeConfig(e)["nuxt-site-config"], { debug: false });
  return e.context.siteConfig.get(options);
}

const _hM6JODD8sea1Yr6RtGpBg25um6zKYSm1t4McUKKgmQ = defineNitroPlugin(async (nitroApp) => {
  nitroApp.hooks.hook("render:html", async (ctx, { event }) => {
    const routeOptions = getSiteRouteRules(event);
    const isIsland = process.env.NUXT_COMPONENT_ISLANDS && event.path.startsWith("/__nuxt_island");
    event.path;
    const noSSR = !!process.env.NUXT_NO_SSR || event.context.nuxt?.noSSR || routeOptions.ssr === false && !isIsland || (false);
    if (noSSR) {
      const siteConfig = Object.fromEntries(
        Object.entries(getSiteConfig(event)).map(([k, v]) => [k, toValue(v)])
      );
      ctx.body.push(`<script>window.__NUXT_SITE_CONFIG__=${devalue(siteConfig)}<\/script>`);
    }
  });
});

/*!
  * shared v11.4.16
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
/**
 * Original Utilities
 * written by kazuya kawaguchi
 */
const _create = Object.create;
const create = (obj = null) => _create(obj);
/**
 * Useful Utilities By Evan you
 * Modified by kazuya kawaguchi
 * MIT License
 * https://github.com/vuejs/vue-next/blob/master/packages/shared/src/index.ts
 * https://github.com/vuejs/vue-next/blob/master/packages/shared/src/codeframe.ts
 */
const isArray = Array.isArray;
const isFunction = (val) => typeof val === 'function';
const isString = (val) => typeof val === 'string';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const isObject = (val) => val !== null && typeof val === 'object';
const objectToString = Object.prototype.toString;
const toTypeString = (value) => objectToString.call(value);

const isNotObjectOrIsArray = (val) => !isObject(val) || isArray(val);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function deepCopy(src, des) {
    // src and des should both be objects, and none of them can be a array.
    // des can't be `Object.prototype` either: copying into it would pollute
    // every object
    if (isNotObjectOrIsArray(src) ||
        isNotObjectOrIsArray(des) ||
        des === Object.prototype) {
        throw new Error('Invalid value');
    }
    const stack = [{ src, des }];
    while (stack.length) {
        const { src, des } = stack.pop();
        // using `Object.keys` which skips prototype properties
        Object.keys(src).forEach(key => {
            if (key === '__proto__') {
                return;
            }
            const value = src[key];
            if (isArray(value)) {
                // replace arrays instead of merging them, without retaining source references
                const copied = [];
                copied.length = value.length;
                des[key] = copied;
                stack.push({ src: value, des: copied });
            }
            else if (isObject(value)) {
                if (!isObject(des[key]) || isArray(des[key])) {
                    des[key] = create();
                }
                stack.push({ src: value, des: des[key] });
            }
            else {
                des[key] = value;
            }
        });
    }
}

const __nuxtMock = { runWithContext: async (fn) => await fn() };
function cloneDeep(value) {
  if (value == null || typeof value !== "object") {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map(cloneDeep);
  }
  const out = create(null);
  for (const key of Object.keys(value)) {
    out[key] = cloneDeep(value[key]);
  }
  return out;
}
const merger$1 = createDefu((obj, key, value) => {
  if (key === "messages" || key === "datetimeFormats" || key === "numberFormats") {
    obj[key] ??= create(null);
    deepCopy(value, obj[key]);
    return true;
  }
});
async function loadVueI18nOptions(vueI18nConfigs) {
  const nuxtApp = __nuxtMock;
  let vueI18nOptions = { messages: create(null) };
  for (const configFile of vueI18nConfigs) {
    const resolver = await configFile().then((x) => isModule(x) ? x.default : x);
    const resolved = isFunction(resolver) ? await nuxtApp.runWithContext(() => resolver()) : resolver;
    vueI18nOptions = merger$1(create(null), resolved, vueI18nOptions);
  }
  vueI18nOptions.fallbackLocale ??= false;
  return vueI18nOptions;
}
const isModule = (val) => toTypeString(val) === "[object Module]";
async function getLocaleMessages(locale, loader) {
  const nuxtApp = __nuxtMock;
  try {
    const getter = await nuxtApp.runWithContext(loader.load).then((x) => isModule(x) ? x.default : x);
    return isFunction(getter) ? await nuxtApp.runWithContext(() => getter(locale)) : getter;
  } catch (e) {
    throw new Error(`Failed loading locale (${locale}): ` + e.message, { cause: e });
  }
}
async function getLocaleMessagesMerged(locale, loaders = []) {
  const nuxtApp = __nuxtMock;
  const messages = await Promise.all(
    loaders.map((loader) => nuxtApp.runWithContext(() => getLocaleMessages(locale, loader)))
  );
  const merged = {};
  for (const message of messages) {
    deepCopy(message, merged);
  }
  return merged;
}

const parsed = /* @__PURE__ */ new Map();
function readI18nAsset(key) {
  if (!parsed.has(key)) {
    const promise = useStorage("assets/i18n").getItemRaw(key).then((raw) => {
      if (raw == null) {
        throw new Error(`Missing messages asset '${key}' - the server build may be stale, try rebuilding.`);
      }
      return JSON.parse(typeof raw === "string" ? raw : new TextDecoder().decode(raw));
    });
    parsed.set(key, promise);
    promise.catch(() => parsed.delete(key));
  }
  return parsed.get(key);
}

const config_i18n_46config_46ts_0e157793 = () => ({ fallbackLocale: "zh-CN" });

// @ts-nocheck
const localeCodes =  [
  "zh-CN",
  "en"
];
const localeLoaders = {
  "zh-CN": [
    {
      key: "locale_common_46json_cf78715a",
      load: () => readI18nAsset("cf78715a.json"),
      cache: true
    },
    {
      key: "locale_layout_46json_104a5591",
      load: () => readI18nAsset("104a5591.json"),
      cache: true
    },
    {
      key: "locale_theme_46json_636a0c40",
      load: () => readI18nAsset("636a0c40.json"),
      cache: true
    },
    {
      key: "locale_article_46json_7f4c96f7",
      load: () => readI18nAsset("7f4c96f7.json"),
      cache: true
    },
    {
      key: "locale_flash_45moment_46json_5fd8f36a",
      load: () => readI18nAsset("5fd8f36a.json"),
      cache: true
    },
    {
      key: "locale_interaction_46json_de46a1a9",
      load: () => readI18nAsset("de46a1a9.json"),
      cache: true
    },
    {
      key: "locale_misc_46json_13cd2862",
      load: () => readI18nAsset("13cd2862.json"),
      cache: true
    },
    {
      key: "locale_admin_45content_46json_a2354099",
      load: () => readI18nAsset("a2354099.json"),
      cache: true
    },
    {
      key: "locale_admin_45media_46json_e830a6ce",
      load: () => readI18nAsset("e830a6ce.json"),
      cache: true
    },
    {
      key: "locale_admin_45system_46json_41c3ab6b",
      load: () => readI18nAsset("41c3ab6b.json"),
      cache: true
    }
  ],
  en: [
    {
      key: "locale_common_46json_63575a76",
      load: () => readI18nAsset("63575a76.json"),
      cache: true
    },
    {
      key: "locale_layout_46json_3aafbc8a",
      load: () => readI18nAsset("3aafbc8a.json"),
      cache: true
    },
    {
      key: "locale_theme_46json_b003008f",
      load: () => readI18nAsset("b003008f.json"),
      cache: true
    },
    {
      key: "locale_article_46json_de1adb12",
      load: () => readI18nAsset("de1adb12.json"),
      cache: true
    },
    {
      key: "locale_flash_45moment_46json_323787b3",
      load: () => readI18nAsset("323787b3.json"),
      cache: true
    },
    {
      key: "locale_interaction_46json_f6cb9b54",
      load: () => readI18nAsset("f6cb9b54.json"),
      cache: true
    },
    {
      key: "locale_misc_46json_c36bcc02",
      load: () => readI18nAsset("c36bcc02.json"),
      cache: true
    },
    {
      key: "locale_admin_45content_46json_ea9b212c",
      load: () => readI18nAsset("ea9b212c.json"),
      cache: true
    },
    {
      key: "locale_admin_45media_46json_7c6667f5",
      load: () => readI18nAsset("7c6667f5.json"),
      cache: true
    },
    {
      key: "locale_admin_45system_46json_23962b2c",
      load: () => readI18nAsset("23962b2c.json"),
      cache: true
    }
  ]
};
const vueI18nConfigs = [
  () => Promise.resolve(config_i18n_46config_46ts_0e157793)
];
const normalizedLocales = [
  {
    code: "zh-CN",
    language: "zh-CN",
    name: "简体中文",
    domains: [],
    defaultForDomains: []
  },
  {
    code: "en",
    language: "en",
    name: "English",
    domains: [],
    defaultForDomains: []
  }
];

const setupVueI18nOptions = async (defaultLocale) => {
  const options = await loadVueI18nOptions(vueI18nConfigs);
  options.locale = defaultLocale || options.locale || "en-US";
  options.defaultLocale = defaultLocale;
  options.fallbackLocale ??= false;
  options.messages ??= {};
  for (const locale of localeCodes) {
    options.messages[locale] ??= {};
  }
  return options;
};

function defineNitroPlugin(def) {
  return def;
}

function defineRenderHandler(render) {
  const runtimeConfig = useRuntimeConfig();
  return eventHandler(async (event) => {
    const nitroApp = useNitroApp();
    const ctx = { event, render, response: void 0 };
    await nitroApp.hooks.callHook("render:before", ctx);
    if (!ctx.response) {
      if (event.path === `${runtimeConfig.app.baseURL}favicon.ico`) {
        setResponseHeader(event, "Content-Type", "image/x-icon");
        return send(
          event,
          "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
        );
      }
      ctx.response = await ctx.render(event);
      if (!ctx.response) {
        const _currentStatus = getResponseStatus(event);
        setResponseStatus(event, _currentStatus === 200 ? 500 : _currentStatus);
        return send(
          event,
          "No response returned from render handler: " + event.path
        );
      }
    }
    await nitroApp.hooks.callHook("render:response", ctx.response, ctx);
    if (ctx.response.headers) {
      setResponseHeaders(event, ctx.response.headers);
    }
    if (ctx.response.statusCode || ctx.response.statusMessage) {
      setResponseStatus(
        event,
        ctx.response.statusCode,
        ctx.response.statusMessage
      );
    }
    return ctx.response.body;
  });
}

const E=globalThis.process?.env||Object.create(null),I=globalThis.process||{env:E},O=void 0!==I&&I.env&&I.env.NODE_ENV||void 0;I.platform||"";!!I.stdout?.isTTY;!!E.DEBUG;"test"===O||!!E.TEST;"production"===O||"production"===E.MODE;const c="dev"===O||"development"===O||"development"===E.MODE,d=(I.versions?.node||"").replace(/^v/,"")||null;Number(d?.split(".")[0])||null;const f=!!I?.versions?.node;!!I?.versions?.nub;const g="Bun"in globalThis,Y="Deno"in globalThis,p="fastly"in globalThis,b="Netlify"in globalThis,m="EdgeRuntime"in globalThis,v="Cloudflare-Workers"===globalThis.navigator?.userAgent,V=[[b,"netlify"],[m,"edge-light"],[v,"workerd"],[p,"fastly"],[Y,"deno"],[g,"bun"],[f,"node"]];const H=function(){const E=V.find(E=>E[0]);if(E)return {name:E[1]}}();H?.name||"";

// src/runtime/utils/paths.ts
function baseURL() {
	return useRuntimeConfig().app.baseURL;
}
function buildAssetsDir() {
	return useRuntimeConfig().app.buildAssetsDir;
}
function buildAssetsURL(...path) {
	return joinRelativeURL(publicAssetsURL(), buildAssetsDir(), ...path);
}
function publicAssetsURL(...path) {
	const app = useRuntimeConfig().app;
	const publicBase = app.cdnURL || app.baseURL;
	return path.length ? joinRelativeURL(publicBase, ...path) : publicBase;
}

const PROTOCOL_RE = /^https?:\/\//;
const TRAILING_SLASH_RE = /\/$/;
function isLocalhostHost(host) {
  if (!host || host.startsWith("localhost") || host.startsWith("127.") || host.startsWith("0.0.0.0"))
    return true;
  const hostname = host.startsWith("[") ? host.slice(0, host.indexOf("]") + 1) : host;
  return hostname === "[::1]" || hostname === "::1" || hostname === "[::]" || hostname === "::";
}
function extractHostname(host) {
  if (host.startsWith("[")) {
    const close = host.indexOf("]");
    return close !== -1 ? host.slice(0, close + 1) : host;
  }
  const colonCount = host.split(":").length - 1;
  return colonCount === 1 ? host.slice(0, host.indexOf(":")) : host;
}
function splitHostPort(host) {
  if (host.startsWith("[")) {
    const close = host.indexOf("]");
    const hostname = close !== -1 ? host.slice(0, close + 1) : host;
    const port = close !== -1 && host[close + 1] === ":" ? host.slice(close + 2) : "";
    const normalized = hostname === "[::1]" || hostname === "[::]" ? "localhost" : hostname;
    return { host: normalized, port };
  }
  if (host === "0.0.0.0" || host.startsWith("0.0.0.0:")) {
    const i = host.indexOf(":");
    return { host: "localhost", port: i !== -1 ? host.slice(i + 1) : "" };
  }
  const colonCount = host.split(":").length - 1;
  if (colonCount === 1) {
    const i = host.indexOf(":");
    return { host: host.slice(0, i), port: host.slice(i + 1) };
  }
  if (colonCount > 1) {
    const normalized = host === "::1" || host === "::" ? "localhost" : `[${host}]`;
    return { host: normalized, port: "" };
  }
  return { host, port: "" };
}
function getNitroOrigin$1(ctx = {}) {
  const isDev = ctx.isDev ?? c;
  const isPrerender = ctx.isPrerender ?? false;
  let host = "";
  let port = "";
  let protocol = process.env.NITRO_SSL_CERT && process.env.NITRO_SSL_KEY ? "https" : "http";
  if (isDev || isPrerender) {
    const devEnv = process.env.__NUXT_DEV__ || process.env.NUXT_VITE_NODE_OPTIONS;
    if (devEnv) {
      const parsed = JSON.parse(devEnv);
      const origin = parsed.proxy?.url || parsed.baseURL?.replace("/__nuxt_vite_node__", "");
      host = origin.replace(PROTOCOL_RE, "").replace(TRAILING_SLASH_RE, "");
      protocol = origin.startsWith("https") ? "https" : "http";
    }
  }
  if (isDev && isLocalhostHost(host) && ctx.requestHost) {
    const reqHost = extractHostname(ctx.requestHost);
    if (reqHost && !isLocalhostHost(reqHost)) {
      host = ctx.requestHost;
      protocol = ctx.requestProtocol || protocol;
    }
  }
  if (!host && ctx.requestHost) {
    host = ctx.requestHost;
    protocol = ctx.requestProtocol || protocol;
  }
  if (!host) {
    host = process.env.NITRO_HOST || process.env.HOST || "";
    if (isDev)
      port = process.env.NITRO_PORT || process.env.PORT || "3000";
  }
  const split = splitHostPort(host);
  host = split.host;
  if (split.port)
    port = split.port;
  host = process.env.NUXT_SITE_HOST_OVERRIDE || host;
  port = process.env.NUXT_SITE_PORT_OVERRIDE || port;
  if (host.startsWith("http://") || host.startsWith("https://")) {
    protocol = host.startsWith("https://") ? "https" : "http";
    host = host.replace(PROTOCOL_RE, "");
  } else if (!isDev && (!host || !isLocalhostHost(host))) {
    protocol = "https";
  }
  return `${protocol}://${host}${port ? `:${port}` : ""}/`;
}

function getNitroOrigin(e) {
  return getNitroOrigin$1({
    isDev: false,
    isPrerender: false,
    requestHost: e ? getRequestHost(e, { xForwardedHost: true }) : void 0,
    requestProtocol: e ? getRequestProtocol(e, { xForwardedProto: true }) : void 0
  });
}

function getSiteIndexable(e) {
  const { env, indexable } = getSiteConfig(e);
  if (typeof indexable !== "undefined")
    return String(indexable) === "true";
  return env === "production";
}

const FILE_EXT_RE = /\.[0-9a-z]+$/i;
function resolveSitePath(pathOrUrl, options) {
  let path = pathOrUrl;
  if (hasProtocol(pathOrUrl, { strict: false, acceptRelative: true })) {
    const parsed = parseURL(pathOrUrl);
    path = parsed.pathname;
  }
  const base = withLeadingSlash(options.base || "/");
  if (base !== "/" && path.startsWith(base)) {
    path = path.slice(base.length);
  }
  let origin = withoutTrailingSlash(options.absolute ? options.siteUrl : "");
  if (base !== "/" && origin.endsWith(base)) {
    origin = origin.slice(0, origin.indexOf(base));
  }
  const baseWithOrigin = options.withBase ? withBase(base, origin || "/") : origin;
  const resolvedUrl = withBase(path, baseWithOrigin);
  return path === "/" && !options.withBase ? withTrailingSlash(resolvedUrl) : fixSlashes(options.trailingSlash, resolvedUrl);
}
const fileExtensions = [
  // Images
  "jpg",
  "jpeg",
  "png",
  "gif",
  "bmp",
  "webp",
  "svg",
  "ico",
  // Documents
  "pdf",
  "doc",
  "docx",
  "xls",
  "xlsx",
  "ppt",
  "pptx",
  "txt",
  "md",
  "markdown",
  // Archives
  "zip",
  "rar",
  "7z",
  "tar",
  "gz",
  // Audio
  "mp3",
  "wav",
  "flac",
  "ogg",
  "opus",
  "m4a",
  "aac",
  "midi",
  "mid",
  // Video
  "mp4",
  "avi",
  "mkv",
  "mov",
  "wmv",
  "flv",
  "webm",
  // Web
  "html",
  "css",
  "js",
  "json",
  "xml",
  "tsx",
  "jsx",
  "ts",
  "vue",
  "svelte",
  "xsl",
  "rss",
  "atom",
  // Programming
  "php",
  "py",
  "rb",
  "java",
  "c",
  "cpp",
  "h",
  "go",
  // Data formats
  "csv",
  "tsv",
  "sql",
  "yaml",
  "yml",
  // Fonts
  "woff",
  "woff2",
  "ttf",
  "otf",
  "eot",
  // Executables/Binaries
  "exe",
  "msi",
  "apk",
  "ipa",
  "dmg",
  "iso",
  "bin",
  // Scripts/Config
  "bat",
  "cmd",
  "sh",
  "env",
  "htaccess",
  "conf",
  "toml",
  "ini",
  // Package formats
  "deb",
  "rpm",
  "jar",
  "war",
  // E-books
  "epub",
  "mobi",
  // Common temporary/backup files
  "log",
  "tmp",
  "bak",
  "old",
  "sav"
];
function isPathFile(path) {
  const lastSegment = path.split("/").pop();
  const ext = (lastSegment || path).match(FILE_EXT_RE)?.[0];
  return !!(ext && fileExtensions.includes(ext.replace(".", "")));
}
function fixSlashes(trailingSlash, pathOrUrl) {
  const $url = parseURL(pathOrUrl);
  if (isPathFile($url.pathname))
    return pathOrUrl;
  const fixedPath = trailingSlash ? withTrailingSlash($url.pathname) : withoutTrailingSlash($url.pathname);
  return `${$url.protocol ? `${$url.protocol}//` : ""}${$url.host || ""}${fixedPath}${$url.search || ""}${$url.hash || ""}`;
}

function createSitePathResolver(e, options = {}) {
  const siteConfig = getSiteConfig(e);
  const nitroOrigin = getNitroOrigin(e);
  const nuxtBase = useRuntimeConfig(e).app.baseURL || "/";
  return (path) => {
    return resolveSitePath(path, {
      ...options,
      siteUrl: options.canonical !== false || false ? siteConfig.url : nitroOrigin,
      trailingSlash: siteConfig.trailingSlash,
      base: nuxtBase
    });
  };
}
function withSiteUrl(e, path, options = {}) {
  const siteConfig = e.context.siteConfig?.get();
  let siteUrl = e.context.siteConfigNitroOrigin;
  if ((options.canonical !== false || false) && siteConfig.url)
    siteUrl = siteConfig.url;
  return resolveSitePath(path, {
    absolute: true,
    siteUrl,
    trailingSlash: siteConfig.trailingSlash,
    base: e.context.nitro.baseURL,
    withBase: options.withBase
  });
}

function isUnlocalizedLocalePage(page) {
  return page._tag === "unlocalized" && typeof page.path === "string";
}
function matchesUnlocalizedLocalePage(page, path) {
  if (matchPagePattern(page.path, path))
    return true;
  if (!page.subtree)
    return false;
  const subtreePattern = `${page.path === "/" ? "" : page.path.replace(/\/$/, "")}/[...__nuxtSeoSubtree]`;
  return !!matchPagePattern(subtreePattern, path);
}
function normalizeHost(value) {
  return value.trim().toLowerCase().replace(/^[a-z][a-z\d+.-]*:\/\//, "").split("/")[0];
}
function localeDomains(locale) {
  return locale.domains?.length ? locale.domains : locale.domain ? [locale.domain] : [];
}
function resolveLocaleFromHost(host, i18n) {
  if (!host)
    return void 0;
  const normalizedHost = normalizeHost(host);
  const domainDefault = i18n.locales.find(
    (locale) => locale.defaultForDomains?.some((domain) => normalizeHost(domain) === normalizedHost)
  );
  if (domainDefault)
    return domainDefault;
  const matches = i18n.locales.filter(
    (locale) => localeDomains(locale).some((domain) => normalizeHost(domain) === normalizedHost)
  );
  return matches.length === 1 ? matches[0] : matches.find((locale) => locale.code === i18n.defaultLocale);
}
function firstLocaleDomain(locale) {
  return locale?.defaultForDomains?.[0] || locale?.domain || locale?.domains?.[0];
}
function resolveCanonicalLocaleDomain(locale, defaultLocale) {
  return firstLocaleDomain(locale) || firstLocaleDomain(defaultLocale);
}
function splitRouteSuffix(route) {
  const suffixIndex = route.search(/[?#]/);
  const rawPathname = suffixIndex === -1 ? route : route.slice(0, suffixIndex);
  return {
    pathname: rawPathname ? rawPathname.startsWith("/") ? rawPathname : `/${rawPathname}` : "/",
    suffix: suffixIndex === -1 ? "" : route.slice(suffixIndex)
  };
}
function resolveLocaleFromRoute(route, i18n, context = {}) {
  const { pathname, suffix } = splitRouteSuffix(route);
  if (i18n.strategy !== "no_prefix") {
    const segments = pathname.split("/").filter(Boolean);
    const first = segments[0];
    const matched = first ? i18n.locales.find((l) => l.code === first) : void 0;
    if (matched) {
      const rest = segments.slice(1).join("/");
      const trailingSlash = rest && pathname.endsWith("/") ? "/" : "";
      return { locale: matched.code, basePath: `${rest ? `/${rest}${trailingSlash}` : "/"}${suffix}` };
    }
  }
  const contextLocale = context.locale ? i18n.locales.find((locale) => locale.code === context.locale) : void 0;
  const domainLocale = resolveLocaleFromHost(context.host, i18n);
  return { locale: contextLocale?.code || domainLocale?.code || i18n.defaultLocale, basePath: `${pathname}${suffix}` };
}
function localePath(basePath, locale, i18n, context = {}) {
  const { pathname, suffix } = splitRouteSuffix(basePath);
  if (i18n.strategy === "no_prefix")
    return `${pathname}${suffix}`;
  const isDefault = locale === i18n.defaultLocale;
  const localeConfig = i18n.locales.find((item) => item.code === locale);
  const normalizedHost = context.host ? normalizeHost(context.host) : void 0;
  const matchesDomainDefault = !!normalizedHost && !!localeConfig?.defaultForDomains?.some((domain) => normalizeHost(domain) === normalizedHost);
  const isDomainDefault = i18n.differentDomains || matchesDomainDefault;
  if (i18n.strategy === "prefix_except_default" && (isDefault || isDomainDefault))
    return `${pathname}${suffix}`;
  if (i18n.strategy === "prefix_and_default" && isDomainDefault)
    return `${pathname}${suffix}`;
  if (pathname === "/")
    return `/${locale}${suffix}`;
  return `/${locale}${pathname}${suffix}`;
}
function toSegments(path) {
  return path.split("/").filter(Boolean);
}
const PAGE_PARAM_PATTERN = /\[\[(\.\.\.)?([^[\]]+)\]\]|\[(\.\.\.)?([^[\]]+)\]|:(\w+)(?:\((\.\*)?\))?([?*+]?)/g;
function parsePageSegment(segment) {
  const tokens = [];
  let offset = 0;
  for (const match of segment.matchAll(PAGE_PARAM_PATTERN)) {
    const index = match.index;
    if (index > offset)
      tokens.push({ _tag: "static", value: segment.slice(offset, index) });
    if (match[2]) {
      tokens.push({ _tag: "param", param: { name: match[2], catchAll: !!match[1], optional: true } });
    } else if (match[4]) {
      tokens.push({ _tag: "param", param: { name: match[4], catchAll: !!match[3], optional: false } });
    } else {
      const modifier = match[7];
      const routePattern = match[6];
      tokens.push({
        _tag: "param",
        param: {
          name: match[5],
          catchAll: !!routePattern?.includes(".*") || modifier === "*" || modifier === "+",
          optional: modifier === "?" || modifier === "*"
        }
      });
    }
    offset = index + match[0].length;
  }
  if (offset < segment.length)
    tokens.push({ _tag: "static", value: segment.slice(offset) });
  return tokens.length ? tokens : [{ _tag: "static", value: segment }];
}
function wholeSegmentParam(tokens) {
  return tokens.length === 1 && tokens[0]?._tag === "param" ? tokens[0].param : null;
}
function segmentRanks(pattern) {
  return toSegments(pattern).map((segment) => {
    const tokens = parsePageSegment(segment);
    const params = tokens.filter((token) => token._tag === "param");
    if (!params.length)
      return 6;
    const hasStatic = tokens.some((token) => token._tag === "static");
    if (hasStatic)
      return params.some((token) => token.param.optional) ? 3 : 4;
    const param = params[0].param;
    if (param.catchAll)
      return param.optional ? -1 : 0;
    return param.optional ? 1 : 2;
  });
}
function compareSpecificity(a, b) {
  const length = Math.min(a.length, b.length);
  for (let i = 0; i < length; i++) {
    const diff = b[i] - a[i];
    if (diff !== 0)
      return diff;
  }
  return a.length - b.length;
}
function matchSegmentTokens(tokens, path) {
  const failedStates = /* @__PURE__ */ new Set();
  function visit(index, offset, params) {
    const state = index * (path.length + 1) + offset;
    if (failedStates.has(state))
      return null;
    if (index === tokens.length) {
      if (offset === path.length)
        return params;
      failedStates.add(state);
      return null;
    }
    const token = tokens[index];
    if (token._tag === "static") {
      const matched = path.startsWith(token.value, offset) ? visit(index + 1, offset + token.value.length, params) : null;
      if (!matched)
        failedStates.add(state);
      return matched;
    }
    const minimumEnd = token.param.optional ? offset : offset + 1;
    for (let end = minimumEnd; end <= path.length; end++) {
      const value = path.slice(offset, end);
      const nextParams = value ? { ...params, [token.param.name]: value } : params;
      const matched = visit(index + 1, end, nextParams);
      if (matched)
        return matched;
    }
    failedStates.add(state);
    return null;
  }
  return visit(0, 0, {});
}
function matchPagePattern(pattern, path) {
  const patternSegments = toSegments(pattern);
  const pathSegments = toSegments(path);
  const failedStates = /* @__PURE__ */ new Set();
  function visit(patternIndex, pathIndex, params) {
    const state = patternIndex * (pathSegments.length + 1) + pathIndex;
    if (failedStates.has(state))
      return null;
    if (patternIndex === patternSegments.length) {
      if (pathIndex === pathSegments.length)
        return params;
      failedStates.add(state);
      return null;
    }
    const tokens = parsePageSegment(patternSegments[patternIndex]);
    const param = wholeSegmentParam(tokens);
    if (param?.catchAll) {
      const minimumEnd = param.optional ? pathIndex : pathIndex + 1;
      for (let end = pathSegments.length; end >= minimumEnd; end--) {
        const value = pathSegments.slice(pathIndex, end).join("/");
        const nextParams = value ? { ...params, [param.name]: value } : params;
        const matched2 = visit(patternIndex + 1, end, nextParams);
        if (matched2)
          return matched2;
      }
      failedStates.add(state);
      return null;
    }
    const segment = pathSegments[pathIndex];
    if (segment !== void 0) {
      const segmentParams = matchSegmentTokens(tokens, segment);
      if (segmentParams) {
        const matched2 = visit(patternIndex + 1, pathIndex + 1, { ...params, ...segmentParams });
        if (matched2)
          return matched2;
      }
    }
    const matched = param?.optional ? visit(patternIndex + 1, pathIndex, params) : null;
    if (!matched)
      failedStates.add(state);
    return matched;
  }
  return visit(0, 0, {});
}
function fillPagePattern(pattern, params) {
  const filled = [];
  for (const segment of toSegments(pattern)) {
    const tokens = parsePageSegment(segment);
    let value = "";
    for (const token of tokens) {
      if (token._tag === "static") {
        value += token.value;
        continue;
      }
      const paramValue = params[token.param.name];
      if (paramValue === void 0) {
        if (token.param.optional)
          continue;
        return null;
      }
      value += paramValue;
    }
    if (value)
      filled.push(value);
  }
  if (!filled.length)
    return "/";
  return `/${filled.join("/")}${pattern.endsWith("/") ? "/" : ""}`;
}
function alternatesForEntry(localePaths, params, i18n, context) {
  const untranslated = localePaths[i18n.defaultLocale];
  const alternates = [];
  const defaultLocale = i18n.locales.find((locale) => locale.code === i18n.defaultLocale);
  for (const l of i18n.locales) {
    const pattern = localePaths[l.code] ?? untranslated;
    if (localePaths[l.code] === false)
      continue;
    if (typeof pattern !== "string")
      continue;
    const path = fillPagePattern(pattern, params);
    if (path === null)
      continue;
    const domain = resolveCanonicalLocaleDomain(l, defaultLocale);
    alternates.push({
      code: l.code,
      hreflang: l.hreflang || l.code,
      path: localePath(path, l.code, i18n, { host: domain || context.host }),
      ...domain ? { domain } : {}
    });
  }
  return alternates.length ? alternates : null;
}
function alternatesFromPages(basePath, routePath, locale, i18n, context) {
  const pages = i18n.pages;
  const hasDomainLocales = i18n.differentDomains || i18n.multiDomainLocales;
  const hasContextLocale = !!context.locale && i18n.locales.some((locale2) => locale2.code === context.locale);
  if (!pages)
    return null;
  const allowLocalized = i18n.strategy !== "no_prefix" || hasDomainLocales || hasContextLocale;
  const matches = [];
  for (const page of Object.values(pages)) {
    if (!page)
      continue;
    if (isUnlocalizedLocalePage(page)) {
      if (matchesUnlocalizedLocalePage(page, routePath))
        matches.push({ _tag: "unlocalized", ranks: segmentRanks(page.path) });
      continue;
    }
    if (!allowLocalized)
      continue;
    const pattern = page[locale];
    if (!pattern)
      continue;
    const params = matchPagePattern(pattern, basePath);
    if (params)
      matches.push({ _tag: "localized", ranks: segmentRanks(pattern), localePaths: page, params });
  }
  matches.sort((a, b) => compareSpecificity(a.ranks, b.ranks));
  for (const match of matches) {
    if (match._tag === "unlocalized") {
      const defaultLocale = i18n.locales.find((locale2) => locale2.code === i18n.defaultLocale);
      if (defaultLocale) {
        const domain = resolveCanonicalLocaleDomain(defaultLocale);
        return [{
          code: defaultLocale.code,
          hreflang: defaultLocale.hreflang || defaultLocale.code,
          path: routePath,
          ...domain ? { domain } : {}
        }];
      }
      continue;
    }
    const alternates = alternatesForEntry(match.localePaths, match.params, i18n, context);
    if (alternates)
      return alternates;
  }
  return null;
}
function resolveLocaleAlternates(route, i18n, context = {}) {
  const { locale, basePath } = resolveLocaleFromRoute(route, i18n, context);
  const { pathname, suffix } = splitRouteSuffix(basePath);
  const { pathname: routePathname } = splitRouteSuffix(route);
  const translated = alternatesFromPages(pathname, routePathname, locale, i18n, context);
  if (translated) {
    return {
      _tag: "pages",
      alternates: translated.map((alternate) => ({ ...alternate, path: `${alternate.path}${suffix}` }))
    };
  }
  const defaultLocale = i18n.locales.find((locale2) => locale2.code === i18n.defaultLocale);
  return {
    _tag: "strategy",
    alternates: i18n.locales.map((l) => {
      const domain = resolveCanonicalLocaleDomain(l, defaultLocale);
      return {
        code: l.code,
        hreflang: l.hreflang || l.code,
        path: localePath(basePath, l.code, i18n, { host: domain || context.host }),
        ...domain ? { domain } : {}
      };
    })
  };
}
function computeLocaleAlternates(route, i18n, context = {}) {
  return resolveLocaleAlternates(route, i18n, context).alternates;
}

function getSiteRobotConfig(e) {
  const query = getQuery(e);
  const hints = [];
  const { groups, debug } = useRuntimeConfigNuxtRobots(e);
  let indexable = getSiteIndexable(e);
  const queryIndexableEnabled = String(query.mockProductionEnv) === "true" || query.mockProductionEnv === "";
  if (debug || false) {
    const { _context } = getSiteConfig(e, { debug: debug || false });
    if (queryIndexableEnabled) {
      indexable = true;
      hints.push("You are mocking a production enviroment with ?mockProductionEnv query.");
    } else if (!indexable && _context.indexable === "nuxt-robots:config") {
      hints.push("You are blocking indexing with your Nuxt Robots config.");
    } else if (!queryIndexableEnabled && !_context.indexable) {
      hints.push(`Indexing is blocked in development. You can mock a production environment with ?mockProductionEnv query.`);
    } else if (!indexable && !queryIndexableEnabled) {
      hints.push(`Indexing is blocked by site config set by ${_context.indexable}.`);
    } else if (indexable && !queryIndexableEnabled) {
      hints.push(`Indexing is enabled from ${_context.indexable}.`);
    }
  }
  if (groups.some((g) => g.userAgent.includes("*") && g.disallow.includes("/"))) {
    indexable = false;
    hints.push("You are blocking all user agents with a wildcard `Disallow /`.");
  } else if (groups.some((g) => g.disallow.includes("/"))) {
    hints.push("You are blocking specific user agents with `Disallow /`.");
  }
  return { indexable, hints };
}

const i18nStrategies = /* @__PURE__ */ new Set(["no_prefix", "prefix_except_default", "prefix", "prefix_and_default"]);
function parseRuntimeI18nConfig(input) {
  if (!input || typeof input !== "object")
    return null;
  const config = input;
  if (!Array.isArray(config.locales))
    return null;
  const locales = config.locales.flatMap((locale) => {
    const code = typeof locale === "string" ? locale : locale && typeof locale === "object" && typeof locale.code === "string" ? locale.code : null;
    return code ? [{ code, hreflang: code }] : [];
  });
  if (!locales.length)
    return null;
  const defaultLocale = typeof config.defaultLocale === "string" ? config.defaultLocale : locales[0].code;
  const strategy = typeof config.strategy === "string" && i18nStrategies.has(config.strategy) ? config.strategy : "prefix";
  return { defaultLocale, locales, strategy };
}
function getPathRobotConfig(e, options) {
  const runtimeConfig = useRuntimeConfig(e);
  const { robotsDisabledValue, robotsEnabledValue, isNuxtContentV2 } = useRuntimeConfigNuxtRobots(e);
  if (!options?.skipSiteIndexable) {
    if (!getSiteRobotConfig(e).indexable) {
      return {
        rule: robotsDisabledValue,
        indexable: false,
        debug: {
          source: "Site Config"
        }
      };
    }
  }
  const path = options?.path || e.path;
  let userAgent = options?.userAgent;
  if (!userAgent) {
    try {
      userAgent = getRequestHeader(e, "User-Agent");
    } catch {
    }
  }
  const nitroApp = useNitroApp();
  const groups = [
    // run explicit user agent matching first
    ...nitroApp._robots.ctx.groups.filter((g) => {
      if (userAgent) {
        return g.userAgent.some((ua) => !!ua && userAgent.toLowerCase().includes(ua.toLowerCase()));
      }
      return false;
    }),
    // run wildcard matches second
    ...nitroApp._robots.ctx.groups.filter((g) => g.userAgent.includes("*"))
  ];
  for (const group of groups) {
    if (!options?.skipSiteIndexable && group._indexable === false) {
      return {
        indexable: false,
        rule: robotsDisabledValue,
        debug: {
          source: "/robots.txt",
          line: JSON.stringify(group)
        }
      };
    }
    const rules = options?.skipSiteIndexable ? (group._rules || []).filter((r) => r.pattern !== "/") : group._rules || [];
    const robotsTxtRule = matchPathToRule(path, rules);
    if (robotsTxtRule) {
      if (!robotsTxtRule.allow) {
        return {
          indexable: false,
          rule: robotsDisabledValue,
          debug: {
            source: "/robots.txt",
            line: `Disallow: ${robotsTxtRule.pattern}`
          }
        };
      }
      break;
    }
  }
  if (isNuxtContentV2 && nitroApp._robots?.nuxtContentUrls?.has(withoutTrailingSlash(path))) {
    return {
      indexable: false,
      rule: robotsDisabledValue,
      debug: {
        source: "Nuxt Content"
      }
    };
  }
  const { pageMetaRobots } = useRuntimeConfigNuxtRobots(e);
  const pageMetaRule = pageMetaRobots?.[withoutTrailingSlash(path)];
  if (typeof pageMetaRule !== "undefined") {
    const normalised = normaliseRobotsRouteRule({ robots: pageMetaRule });
    if (normalised && (typeof normalised.allow !== "undefined" || typeof normalised.rule !== "undefined")) {
      return {
        indexable: normalised.allow ?? false,
        rule: normalised.rule || (normalised.allow ? robotsEnabledValue : robotsDisabledValue),
        debug: {
          source: "Page Meta"
        }
      };
    }
  }
  nitroApp._robotsRuleMatcher = nitroApp._robotsRuleMatcher || createNitroRouteRuleMatcher(runtimeConfig);
  let robotRouteRules = nitroApp._robotsRuleMatcher(path);
  let routeRulesPath = path;
  const i18nConfig = parseRuntimeI18nConfig(runtimeConfig.public?.i18n);
  if (i18nConfig && typeof robotRouteRules.robots === "undefined") {
    const resolvedRoute = resolveLocaleFromRoute(routeRulesPath, i18nConfig);
    if (resolvedRoute.basePath !== routeRulesPath) {
      routeRulesPath = resolvedRoute.basePath;
      robotRouteRules = nitroApp._robotsRuleMatcher(routeRulesPath);
    }
  }
  const routeRules = normaliseRobotsRouteRule(robotRouteRules);
  if (routeRules && (typeof routeRules.allow !== "undefined" || typeof routeRules.rule !== "undefined")) {
    return {
      indexable: routeRules.allow ?? false,
      rule: routeRules.rule || (routeRules.allow ? robotsEnabledValue : robotsDisabledValue),
      debug: {
        source: "Route Rules"
      }
    };
  }
  return {
    indexable: true,
    rule: robotsEnabledValue
  };
}

const AUTH_VERSION_COOKIE = "tixxin_rv";
function stripAuthVersionCookie(header) {
  if (!header || !header.includes(AUTH_VERSION_COOKIE)) return header;
  const kept = header.split(";").filter((part) => part.trim().split("=")[0] !== AUTH_VERSION_COOKIE);
  const value = kept.map((part) => part.trim()).filter(Boolean).join("; ");
  return value || void 0;
}

function scriptOrigin(url) {
  if (!url) return "";
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.origin : "";
  } catch {
    return "";
  }
}
function appendCspSource(policy, directives, source) {
  if (!source) return policy;
  const parts = policy.split(";").map((part) => part.trim()).filter(Boolean);
  for (const directive of directives) {
    const index = parts.findIndex((part) => part.split(/\s+/)[0] === directive);
    if (index === -1) {
      parts.push(`${directive} 'self' ${source}`);
      continue;
    }
    const tokens = parts[index].split(/\s+/);
    if (!tokens.includes(source)) parts[index] = [...tokens, source].join(" ");
  }
  return parts.join("; ");
}

const MARKDOWN_FALLBACK_LABELS = {
  "article.markdown.code": "\u4EE3\u7801",
  "article.markdown.plainText": "\u6587\u672C",
  "article.markdown.viewImage": "\u67E5\u770B\u5927\u56FE",
  "article.markdown.viewImageWithAlt": "\u67E5\u770B\u5927\u56FE\uFF1A{alt}",
  "article.markdown.newWindow": "\uFF08\u5728\u65B0\u7A97\u53E3\u6253\u5F00\uFF09"
};
function markdownLabel(t, key, params) {
  const text = t?.(key, params);
  if (text && text !== key) return text;
  const fallback = MARKDOWN_FALLBACK_LABELS[key] ?? key;
  return fallback.replace(
    /\{(\w+)\}/g,
    (match, name) => params && name in params ? String(params[name]) : match
  );
}

const languageLoaders = {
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
const aliases = {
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
const displayNames = {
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
const plainLanguages = /* @__PURE__ */ new Set(["", "text", "txt", "plain", "plaintext"]);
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

const MANAGED_IMAGE_WIDTHS = [320, 640, 960, 1280];
const MANAGED_MEDIA = /^(?:https?:\/\/[^/]+)?\/api\/v1\/media\/[0-9a-f-]{36}\.webp$/i;
let staticVariants = false;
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
  const widths = MANAGED_IMAGE_WIDTHS.filter((width) => true);
  const candidates = widths.map((width) => `${managedImageUrl(src, width)} ${width}w`);
  return candidates.join(", ");
}

function newWindowHint(escape, t) {
  return `<span class="markdown-link__icon iconify i-lucide:external-link" aria-hidden="true"></span><span class="sr-only">${escape(markdownLabel(t, "article.markdown.newWindow"))}</span>`;
}
function isExternalLink(href, siteUrl) {
  let site;
  try {
    const candidate = new URL(siteUrl ?? "");
    if (/^https?:$/.test(candidate.protocol)) site = candidate;
  } catch {
  }
  try {
    const base = site ?? new URL("https://markdown.invalid");
    const link = new URL(href, base);
    return /^https?:$/.test(link.protocol) && (link.origin !== base.origin || !site && /^(?:https?:|\/\/)/i.test(href));
  } catch {
    return false;
  }
}
function attrText(token, name) {
  const value = token.attrGet(name);
  return value === null ? "" : String(value);
}
function markdownLinks(md) {
  md.core.ruler.push("markdown-links", (state) => {
    const { siteUrl, ugc = false, t } = state.env.markdownLinks ?? {};
    let hintHtml;
    for (const block of state.tokens) {
      if (block.type !== "inline" || !block.children) continue;
      const children = [];
      const newWindows = [];
      for (const token of block.children) {
        if (token.type === "link_open") {
          const external = isExternalLink(attrText(token, "href"), siteUrl);
          if (external) token.attrSet("target", "_blank");
          const newWindow = attrText(token, "target") === "_blank";
          if (external || newWindow) {
            const rel = new Set(attrText(token, "rel").toLowerCase().split(/\s+/).filter(Boolean));
            rel.delete("opener");
            for (const value of ["noopener", "noreferrer", ...ugc ? ["nofollow", "ugc"] : []]) rel.add(value);
            token.attrSet("rel", [...rel].join(" "));
          }
          newWindows.push(newWindow);
        } else if (token.type === "link_close" && newWindows.pop()) {
          const hint = new state.Token("html_inline", "", 0);
          hint.content = hintHtml ??= newWindowHint(md.utils.escapeHtml, t);
          children.push(hint);
        }
        children.push(token);
      }
      block.children = children;
    }
  });
}

const parser = new MarkdownIt({ html: false, linkify: true }).use(markdownLinks);
parser.linkify.set({ fuzzyLink: true });
const escapeHtml = parser.utils.escapeHtml;
const normalize = (value) => value.replace(/\s+/g, " ").trim();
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
  const highlighted = resolved ? environment.highlighter?.highlight(code, resolved) : null;
  const body = highlighted ?? `<pre class="article-code__plain" tabindex="0"><code>${escapeHtml(code)}</code></pre>`;
  const t = environment.markdownLinks?.t;
  const label = codeLanguageLabel(language, t) || markdownLabel(t, "article.markdown.code");
  return `<div class="article-code" data-language="${escapeHtml(resolved ?? "text")}"><div class="article-code__header"><span class="article-code__lang">${escapeHtml(label)}</span><span class="article-code__actions"></span></div>${body}</div>
`;
};
function insideLink(tokens, index) {
  let depth = 0;
  for (let cursor = 0; cursor < index; cursor++) {
    if (tokens[cursor]?.type === "link_open") depth++;
    else if (tokens[cursor]?.type === "link_close") depth--;
  }
  return depth > 0;
}
const defaultImage = parser.renderer.rules.image;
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
  const label = alt ? markdownLabel(t, "article.markdown.viewImageWithAlt", { alt }) : markdownLabel(t, "article.markdown.viewImage");
  return `<button type="button" class="article-image" data-article-image aria-label="${escapeHtml(label)}">${image}</button>`;
};
const allowedStyle = /^\s*(?:(?:--shiki-[a-z-]+\s*:\s*[#\w.%-]+|text-align\s*:\s*(?:left|right|center))\s*(?:;\s*|$))+$/i;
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
    return DOMPurify.sanitize(html, { ADD_ATTR: ["loading", "decoding", "target", "rel"] });
  } finally {
    DOMPurify.removeHook("uponSanitizeAttribute", filterStyle);
  }
}

function articlePath(post) {
  return `/articles/${encodeURIComponent(post.slug || String(post.id))}`;
}

const SUPPORTED_LOCALES = ["zh-CN", "en"];
const FALLBACK_LOCALE = "zh-CN";
const LOCALE_COOKIE_KEY = "blog-locale";
function isSupportedLocale$1(value) {
  return typeof value === "string" && SUPPORTED_LOCALES.includes(value);
}
function resolveDefaultLocale$1(value) {
  const normalized = typeof value === "string" ? value.trim() : value;
  return isSupportedLocale$1(normalized) ? normalized : FALLBACK_LOCALE;
}

async function publicApi(event, path) {
  const base = String(useRuntimeConfig(event).apiBaseUrl).replace(/\/$/, "");
  if (!/^https?:\/\//.test(base)) throw createError$1({ statusCode: 503, message: "\u516C\u5F00\u5185\u5BB9\u670D\u52A1\u5C1A\u672A\u914D\u7F6E" });
  try {
    const response = await $fetch(`${base}${path}`, {
      method: "GET",
      credentials: "omit",
      cache: "no-store",
      timeout: 1e4,
      retry: 0
    });
    if (response.code !== 0) throw new Error("upstream");
    return response.data;
  } catch {
    throw createError$1({ statusCode: 503, message: "\u516C\u5F00\u5185\u5BB9\u6682\u65F6\u65E0\u6CD5\u52A0\u8F7D" });
  }
}
const publicPosts = (event) => publicApi(event, "/posts?pageSize=20&pinnedFirst=false");
const publicSiteSettings = (event) => publicApi(event, "/site");
const publicMetadata = (event) => publicApi(event, "/posts/metadata");
async function publicFlashes(event) {
  const data = await publicApi(event, "/flashes?pageSize=30");
  return data.items.filter((note) => !note.isDraft && !note.isArchived);
}
async function publicMoments(event) {
  const data = await publicApi(event, "/moments?pageSize=30&pinnedFirst=false");
  return data.items.filter((note) => (!("status" in note) || note.status === "published") && !("deletedAt" in note && note.deletedAt)).slice(0, 30);
}
async function publicPagedItems(event, path, pageSize, maxPages = 20) {
  const items = [];
  for (let page = 1; page <= maxPages; page += 1) {
    const separator = path.includes("?") ? "&" : "?";
    const data = await publicApi(
      event,
      `${path}${separator}page=${page}&pageSize=${pageSize}`
    );
    items.push(...data.items);
    if (data.items.length < pageSize || items.length >= data.total) break;
  }
  return items;
}
const cachedArticleFeedContent = defineCachedFunction(
  async (event, id) => {
    const detail = await publicApi(event, `/posts/${encodeURIComponent(id)}`);
    return {
      html: detail.contentRaw ? renderArticleMarkdown(detail.contentRaw, detail.title) : "",
      updatedAt: detail.updatedAt
    };
  },
  { name: "feed-article-content", maxAge: 600, getKey: (_event, id) => id }
);
async function publicArticleFeedContent(event, id, articleUrl) {
  try {
    const content = await cachedArticleFeedContent(event, id);
    return { html: absolutizeHtml(content.html, articleUrl), updatedAt: content.updatedAt };
  } catch {
    return void 0;
  }
}
async function publicArticleFeed(event) {
  setResponseHeader(event, "cache-control", "no-store");
  assertMethod(event, ["GET", "HEAD"]);
  const site = publicSiteUrl(event);
  const [{ items }, settings] = await Promise.all([publicPosts(event), publicSiteSettings(event)]);
  const entries = await mapLimit(items, 4, async (post) => {
    const url = `${site}${articlePath(post)}`;
    const content = await publicArticleFeedContent(event, String(post.id), url);
    const published = latestDate([post.date]).toISOString();
    const modified = content?.updatedAt ? latestDate([post.date, content.updatedAt]).toISOString() : void 0;
    return {
      post,
      // 标识与 slug 解耦，文章改名后阅读器仍识别为同一条目。
      id: `${site}/articles/${post.id}`,
      url,
      html: content?.html ?? "",
      published,
      modified,
      updated: modified ?? published
    };
  });
  return {
    site,
    settings,
    creator: settings.ownerName || settings.name,
    entries,
    updated: latestDate([settings.updatedAt, ...entries.map((entry) => entry.updated)])
  };
}
function absolutizeHtml(html, base) {
  const absoluteUrl = (value) => {
    const raw = value.replace(/&amp;/g, "&");
    try {
      const url = new URL(raw, base);
      if (!["http:", "https:"].includes(url.protocol)) return value;
      return url.href.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
    } catch {
      return value;
    }
  };
  return html.replace(/(\s(?:src|href|srcset))="([^"]*)"/g, (_match, attribute, value) => {
    if (attribute.trim() !== "srcset") return `${attribute}="${absoluteUrl(value)}"`;
    let remaining = value;
    let result = "";
    while (remaining) {
      const prefix = remaining.match(/^[\s,]*/)[0];
      result += prefix;
      remaining = remaining.slice(prefix.length);
      if (!remaining) break;
      const token = remaining.match(/^\S+/)[0];
      const url = token.replace(/,+$/, "");
      result += absoluteUrl(url) + token.slice(url.length);
      remaining = remaining.slice(token.length);
      if (url === token) {
        const descriptor = remaining.match(/^[^,]*(?:,|$)/)[0];
        result += descriptor;
        remaining = remaining.slice(descriptor.length);
      }
    }
    return `${attribute}="${result}"`;
  });
}
async function mapLimit(items, limit, task) {
  const results = new Array(items.length);
  let cursor = 0;
  async function worker() {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await task(items[index]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}
function latestDate(values) {
  const times = values.map((value) => value ? Date.parse(value) : NaN).filter((time) => Number.isFinite(time));
  return new Date(times.length ? Math.max(...times) : 0);
}
function sendFeed(event, body, lastModified, contentType = "application/rss+xml") {
  const etag = `W/"${createHash("sha1").update(body).digest("base64url")}"`;
  setResponseHeaders(event, {
    "content-type": `${contentType}; charset=utf-8`,
    "cache-control": "public, max-age=300",
    etag,
    "last-modified": lastModified.toUTCString()
  });
  const ifNoneMatch = getRequestHeader(event, "if-none-match");
  const ifModifiedSince = getRequestHeader(event, "if-modified-since");
  const strip = (tag) => tag.trim().replace(/^W\//, "");
  const notModified = ifNoneMatch ? ifNoneMatch.split(",").some((tag) => tag.trim() === "*" || strip(tag) === strip(etag)) : Boolean(ifModifiedSince) && Math.floor(lastModified.getTime() / 1e3) <= Math.floor(Date.parse(ifModifiedSince) / 1e3);
  if (notModified) {
    setResponseStatus(event, 304);
    return "";
  }
  return body;
}
function publicFeedUrl(value, site) {
  if (!value) return void 0;
  try {
    const url = new URL(value, site + "/");
    return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password ? url.href : void 0;
  } catch {
    return void 0;
  }
}
function escapeXml(value) {
  return Array.from(value).filter((character) => {
    const point = character.codePointAt(0);
    return point === 9 || point === 10 || point === 13 || point >= 32 && point <= 55295 || point >= 57344 && point <= 65533 || point >= 65536 && point <= 1114111;
  }).join("").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function publicSiteUrl(event) {
  return String(useRuntimeConfig(event).public.siteUrl).replace(/\/$/, "");
}
function feedLocale(event) {
  return resolveDefaultLocale$1(
    useRuntimeConfig(event).public.i18n?.defaultLocale
  );
}
const FLASH_FEED_TEXT = {
  "zh-CN": { title: (site) => `${site} \u95EA\u5FF5`, description: "\u516C\u5F00\u7684\u7075\u611F\u788E\u7247" },
  en: { title: (site) => `${site} Flash notes`, description: "Public fragments of ideas" }
};

const RELEASE_LIMIT = 20;
const NOTES_LIMIT = 2e4;
const VERSION_PATTERN = /^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$/;
function parseVersion(value) {
  const match = VERSION_PATTERN.exec(value.trim());
  if (!match) return null;
  return { core: [Number(match[1]), Number(match[2]), Number(match[3])], pre: match[4]?.split(".") ?? [] };
}
function compareIdentifier(x, y) {
  const nx = /^\d+$/.test(x) ? Number(x) : null;
  const ny = /^\d+$/.test(y) ? Number(y) : null;
  if (nx !== null && ny !== null) return nx - ny;
  if (nx !== null || ny !== null) return nx !== null ? -1 : 1;
  return x === y ? 0 : x < y ? -1 : 1;
}
function comparePrerelease(left, right) {
  if (!left.length || !right.length) return right.length - left.length;
  for (let i = 0; i < Math.max(left.length, right.length); i++) {
    const x = left[i];
    const y = right[i];
    if (x === void 0 || y === void 0) return x === void 0 ? -1 : 1;
    const result = compareIdentifier(x, y);
    if (result) return result;
  }
  return 0;
}
function compareVersions(a, b) {
  const left = parseVersion(a);
  const right = parseVersion(b);
  if (!left || !right) return left ? 1 : right ? -1 : 0;
  for (let i = 0; i < 3; i++) if (left.core[i] !== right.core[i]) return left.core[i] - right.core[i];
  return comparePrerelease(left.pre, right.pre);
}
function mentionsMigration(notes) {
  return /含[^，。；\n]{0,8}项数据库迁移/.test(notes);
}
function absolutizeLinks(notes, repository, tag) {
  return notes.replace(
    /\]\((?![a-z][a-z0-9+.-]*:|#|\/)([^)\s]+)\)/gi,
    (_, path) => `](https://github.com/${repository}/blob/${tag}/${path.replace(/^\.\//, "")})`
  );
}
function summarizeReleases(releases, current, options = {}) {
  const { checkedAt = null, error = false, repository = "TixXin/TixXinBlog" } = options;
  const channel = current && parseVersion(current)?.pre.length ? "beta" : "stable";
  const items = releases.filter((release) => !release.draft && parseVersion(release.tag_name)).map((release) => {
    const version = release.tag_name.replace(/^v/, "");
    const notes = absolutizeLinks((release.body ?? "").slice(0, NOTES_LIMIT), repository, release.tag_name);
    return {
      version,
      prerelease: Boolean(release.prerelease) || Boolean(parseVersion(version)?.pre.length),
      publishedAt: release.published_at ?? null,
      url: release.html_url ?? "",
      notes,
      migration: mentionsMigration(notes),
      current: current !== null && compareVersions(version, current) === 0,
      newer: current !== null && compareVersions(version, current) > 0
    };
  }).filter((item) => item.current || channel === "beta" || !item.prerelease).sort((a, b) => compareVersions(b.version, a.version)).slice(0, RELEASE_LIMIT);
  return { current, channel, items, latest: items.find((item) => item.newer)?.version ?? null, checkedAt, error };
}

function createProxyTrust(config) {
  const blockList = new BlockList();
  for (const entry of config.split(",").map((value) => value.trim()).filter(Boolean)) {
    const [address = "", prefix, extra] = entry.split("/");
    const family = isIP(address);
    if (!family || extra !== void 0 || prefix !== void 0 && (!/^\d+$/.test(prefix) || Number(prefix) > (family === 4 ? 32 : 128))) {
      throw new Error("NUXT_TRUSTED_PROXY_CIDRS \u5FC5\u987B\u662F\u9017\u53F7\u5206\u9694\u7684 IP \u5730\u5740\u6216 CIDR");
    }
    const type = family === 4 ? "ipv4" : "ipv6";
    if (prefix === void 0) blockList.addAddress(address, type);
    else blockList.addSubnet(address, Number(prefix), type);
  }
  return (address) => {
    const family = isIP(address);
    return Boolean(family && blockList.check(address, family === 4 ? "ipv4" : "ipv6"));
  };
}
function resolveProxyClientIp(remoteAddress, forwardedFor, trust) {
  const remote = remoteAddress && isIP(remoteAddress) ? remoteAddress : "";
  if (!remote || !trust(remote) || !forwardedFor) return remote;
  const hops = forwardedFor.split(",").map((value) => value.trim());
  if (hops.some((value) => !isIP(value))) return remote;
  let client = remote;
  for (const hop of hops.reverse()) {
    if (!trust(client)) break;
    client = hop;
  }
  return client;
}
const OG_CARD_PATH = /^og\/(?:nexus|aurora|dock)\/(?:zh-CN|en)\/(?:site|post\/[1-9][0-9]{0,9}|(?:flash|moment)\/[A-Za-z0-9_-]{1,64})\.png$/;
function canCacheMediaResponse(path, method, status) {
  return ["GET", "HEAD"].includes(method) && [200, 304].includes(status) && (/^media\/[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.webp$/i.test(path) || OG_CARD_PATH.test(path));
}

const storage$2 = new AsyncLocalStorage();
let proxyTrustConfig;
let proxyTrust = createProxyTrust("");
function enterRequestIdentity(identity) {
  storage$2.enterWith(identity);
}
function currentRequestIdentity() {
  return storage$2.getStore();
}
function isInternalRequest(remoteAddress) {
  return !remoteAddress;
}
function resolveEventClientIp(event) {
  const trustConfig = String(useRuntimeConfig(event).trustedProxyCidrs || "");
  if (proxyTrustConfig !== trustConfig) {
    proxyTrust = createProxyTrust(trustConfig);
    proxyTrustConfig = trustConfig;
  }
  return resolveProxyClientIp(event.node.req.socket?.remoteAddress, getHeader(event, "x-forwarded-for"), proxyTrust);
}
function clientIpForUpstream(event) {
  if (!isInternalRequest(event.node.req.socket?.remoteAddress)) return resolveEventClientIp(event);
  return currentRequestIdentity()?.clientIp ?? "";
}

const API_LOCALE_HEADER = "x-blog-locale";
const storage$1 = new AsyncLocalStorage();
function enterRequestLocale(locale) {
  storage$1.enterWith(locale);
}
function currentRequestLocale() {
  return storage$1.getStore();
}
function siteDefaultLocale(event) {
  const config = useRuntimeConfig(event);
  return resolveDefaultLocale$1(config.public?.i18n?.defaultLocale);
}
function resolveEventLocale(event) {
  const explicit = getHeader(event, API_LOCALE_HEADER);
  if (isSupportedLocale$1(explicit)) return explicit;
  const cookie = getCookie(event, LOCALE_COOKIE_KEY);
  if (isSupportedLocale$1(cookie)) return cookie;
  return siteDefaultLocale(event);
}
function localeForUpstream(event) {
  if (isInternalRequest(event.node.req.socket?.remoteAddress)) {
    const explicit = getHeader(event, API_LOCALE_HEADER);
    if (isSupportedLocale$1(explicit)) return explicit;
    return currentRequestLocale() ?? resolveEventLocale(event);
  }
  return resolveEventLocale(event);
}

const SITE_INDEXING_TTL_MS = 6e4;
const SITE_INDEXING_RETRY_MS = 5e3;
function searchIndexingOf(settings) {
  return settings?.searchIndexing !== false;
}
function skipsSiteIndexing(path) {
  const pathname = path.split(/[?#]/)[0] ?? path;
  return /^\/(?:api\/|_nuxt\/|_ipx\/|_i18n\/|__)/.test(pathname);
}
function createSiteIndexingLookup(fetchValue, options = {}) {
  const now = options.now ?? Date.now;
  const ttlMs = options.ttlMs ?? SITE_INDEXING_TTL_MS;
  const retryMs = options.retryMs ?? SITE_INDEXING_RETRY_MS;
  let known;
  let expiresAt = 0;
  let generation = 0;
  let pending = null;
  async function get(context) {
    if (now() < expiresAt) return known ?? true;
    if (pending) return pending;
    const started = generation;
    const request = fetchValue(context).then((value) => {
      if (started === generation) {
        known = value;
        expiresAt = now() + ttlMs;
      }
      return value;
    }).catch(() => {
      if (started === generation) expiresAt = now() + retryMs;
      return known ?? true;
    }).finally(() => {
      if (pending === request) pending = null;
    });
    pending = request;
    return request;
  }
  function invalidate() {
    expiresAt = 0;
    generation += 1;
    pending = null;
  }
  return { get, invalidate };
}
const lookup = createSiteIndexingLookup(async (event) => searchIndexingOf(await publicSiteSettings(event)));
function siteSearchIndexing(event) {
  return lookup.get(event);
}
function invalidateSiteSearchIndexing() {
  lookup.invalidate();
}

const IGNORED = [/\/view$/, /\/like$/, /^\/api\/v1\/auth\//, /^\/api\/v1\/admin\/posts\/\d+\/preview-link$/];
function shouldPurgeSsrCache(method, path) {
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") return false;
  const pathname = path.split("?")[0] ?? path;
  if (!pathname.startsWith("/api/v1/")) return false;
  if (method === "POST" && /^\/api\/v1\/client-errors\/?$/.test(pathname)) return false;
  if (method === "POST" && /^\/api\/v1\/presence(?:\/leave)?\/?$/.test(pathname)) return false;
  return !IGNORED.some((pattern) => pattern.test(pathname));
}
async function purgeSsrCache() {
  const storage = useStorage();
  const keys = await storage.getKeys("cache:nitro");
  await Promise.all(keys.map((key) => storage.removeItem(key)));
  return keys.length;
}

const SSR_CACHED_PAGES = [
  "/",
  "/archive",
  "/moments",
  "/moments/**",
  "/projects",
  "/gallery",
  "/flash",
  "/flash/**",
  "/links",
  "/guestbook",
  "/about",
  "/prompts",
  "/subscriptions",
  "/tabs",
  "/articles/**",
  "/tags/**",
  "/categories/**"
];
const SSR_PAGE_BROWSER_CACHE_CONTROL = "no-cache";
function isSsrCachedPage(path) {
  const pathname = path.split(/[?#]/)[0] || "/";
  return SSR_CACHED_PAGES.some(
    (pattern) => pattern.endsWith("/**") ? pathname.startsWith(pattern.slice(0, -2)) : pathname === pattern
  );
}
function prepareSsrCachedPageRevalidation(req, res) {
  delete req.headers["if-modified-since"];
  const setHeader = res.setHeader.bind(res);
  res.setHeader = ((name, value) => setHeader(
    name,
    name.toLowerCase() === "cache-control" ? SSR_PAGE_BROWSER_CACHE_CONTROL : value
  ));
}

function useRuntimeI18n(nuxtApp, event) {
  {
    const getRuntimeConfig = useRuntimeConfig;
    return getRuntimeConfig(event).public.i18n;
  }
}
function useI18nDetection(nuxtApp) {
  const detectBrowserLanguage = useRuntimeI18n().detectBrowserLanguage;
  const detect = detectBrowserLanguage || {};
  return {
    ...detect,
    enabled: !!detectBrowserLanguage,
    cookieKey: detect.cookieKey || "i18n_redirected"
  };
}
function resolveRootRedirect(config) {
  if (!config) {
    return void 0;
  }
  return {
    path: "/" + (isString(config) ? config : config.path).replace(/^\//, ""),
    code: !isString(config) && config.statusCode || 302
  };
}

const normalizeDomain = (domain = "") => domain.replace(/^https?:\/\//i, "").toLowerCase();

function createLocaleConfigs(fallbackLocale) {
  const localeConfigs = {};
  for (const locale of localeCodes) {
    const fallbacks = getFallbackLocaleCodes(fallbackLocale, [locale]);
    const cacheable = isLocaleWithFallbacksCacheable(locale, fallbacks);
    localeConfigs[locale] = { fallbacks, cacheable };
  }
  return localeConfigs;
}
function getFallbackLocaleCodes(fallback, locales) {
  if (fallback === false) {
    return [];
  }
  if (isArray(fallback)) {
    return fallback;
  }
  let fallbackLocales = [];
  if (isString(fallback)) {
    if (locales.every((locale) => locale !== fallback)) {
      fallbackLocales.push(fallback);
    }
    return fallbackLocales;
  }
  const targets = [...locales, "default"];
  for (const locale of targets) {
    if (locale in fallback == false) {
      continue;
    }
    fallbackLocales = [...fallbackLocales, ...fallback[locale].filter(Boolean)];
  }
  return fallbackLocales;
}
function isLocaleCacheable(locale) {
  return localeLoaders[locale] != null && localeLoaders[locale].every((loader) => loader.cache !== false);
}
function isLocaleWithFallbacksCacheable(locale, fallbackLocales) {
  return isLocaleCacheable(locale) && fallbackLocales.every((fallbackLocale) => isLocaleCacheable(fallbackLocale));
}
function getDefaultLocaleForDomain(host, locales = normalizedLocales) {
  return locales.find((l) => l.defaultForDomains.some((domain) => normalizeDomain(domain) === host))?.code;
}
function resolveDefaultLocale(host, defaultLocale, locales = normalizedLocales) {
  const resolved = getDefaultLocaleForDomain(host, locales) || defaultLocale;
  if (resolved) {
    return resolved;
  }
  return (locales.some((l) => l.domains.length) ? locales[0]?.code : "") || "";
}
const isSupportedLocale = (locale) => localeCodes.includes(locale || "");

const storage = prefixStorage(useStorage(), "i18n");
function deepFreeze(value) {
  if (value == null || typeof value !== "object" || Object.isFrozen(value)) {
    return value;
  }
  for (const key of Object.keys(value)) {
    deepFreeze(value[key]);
  }
  return Object.freeze(value);
}
function cachedFunctionI18n(fn, opts) {
  opts = { maxAge: 1, ...opts };
  const pending = {};
  async function get(key, resolver) {
    const isPending = pending[key];
    if (!isPending) {
      pending[key] = Promise.resolve(resolver());
    }
    try {
      return await pending[key];
    } finally {
      delete pending[key];
    }
  }
  return async (...args) => {
    const key = [opts.name, opts.getKey(...args)].join(":").replace(/:\/$/, ":index");
    const maxAge = opts.maxAge ?? 1;
    const isCacheable = !opts.shouldBypassCache(...args) && maxAge >= 0;
    const cache = isCacheable && await storage.getItemRaw(key);
    if (!cache || cache.ttl < Date.now()) {
      pending[key] = Promise.resolve(fn(...args));
      const value = await get(key, () => fn(...args));
      if (isCacheable) {
        deepFreeze(value);
        await storage.setItemRaw(key, { ttl: Date.now() + maxAge * 1e3, value, mtime: Date.now() });
      }
      return value;
    }
    return cache.value;
  };
}

const _getMessages = async (locale) => {
  return { [locale]: await getLocaleMessagesMerged(locale, localeLoaders[locale]) };
};
const _getMessagesCached = cachedFunctionI18n(_getMessages, {
  name: "messages",
  maxAge: 60 * 60 * 24,
  getKey: (locale) => locale,
  shouldBypassCache: (locale) => !isLocaleCacheable(locale)
});
const getMessages = _getMessagesCached;
function appContextHint(e) {
  if (!/ is not defined|Nuxt instance unavailable/.test(e.message)) {
    return "";
  }
  return ". Locale loaders run outside the Nuxt app when the server produces messages, so Nuxt app composables (`useNuxtApp`, `useState`, `useCookie`, ...) are unavailable - call them in the locale file itself to have the build keep that locale in the app instead.";
}
const _getMergedMessages = async (locale, fallbackLocales) => {
  try {
    if (fallbackLocales.length === 0) {
      return await getMessages(locale) ?? {};
    }
    const merged = {};
    const messages = await Promise.all(fallbackLocales.map(getMessages));
    for (const message of messages) {
      deepCopy(message, merged);
    }
    deepCopy(await getMessages(locale), merged);
    return merged;
  } catch (e) {
    throw new Error("Failed to merge messages: " + e.message + appContextHint(e), { cause: e });
  }
};
const getMergedMessages = cachedFunctionI18n(_getMergedMessages, {
  name: "merged-single",
  maxAge: 60 * 60 * 24,
  getKey: (locale, fallbackLocales) => `${locale}-[${[...new Set(fallbackLocales)].sort().join("-")}]`,
  shouldBypassCache: (locale, fallbackLocales) => !isLocaleWithFallbacksCacheable(locale, fallbackLocales)
});

function useI18nContext(event) {
  if (event.context.nuxtI18n == null) {
    throw new Error("Nuxt I18n server context has not been set up yet.");
  }
  return event.context.nuxtI18n;
}
function tryUseI18nContext(event) {
  return event.context.nuxtI18n;
}
const getHost = (event) => getRequestURL(event, { xForwardedHost: true }).host;
async function initializeI18nContext(event) {
  const runtimeI18n = useRuntimeI18n(void 0, event);
  const defaultLocale = runtimeI18n.defaultLocale || "";
  const options = await setupVueI18nOptions(resolveDefaultLocale(getHost(event), defaultLocale));
  const localeConfigs = createLocaleConfigs(options.fallbackLocale);
  const ctx = createI18nContext();
  ctx.vueI18nOptions = options;
  ctx.localeConfigs = localeConfigs;
  event.context.nuxtI18n = ctx;
  return ctx;
}
function createI18nContext() {
  return {
    messages: {},
    slp: {},
    localeConfigs: {},
    trackMap: {},
    vueI18nOptions: void 0,
    trackKey(key, locale) {
      this.trackMap[locale] ??= /* @__PURE__ */ new Set();
      this.trackMap[locale].add(key);
    },
    async loadMessages(locale) {
      const messages = await getMergedMessages(locale, this.localeConfigs?.[locale]?.fallbacks ?? []) ?? {};
      return this.vueI18nOptions?.flatJson ? cloneDeep(messages) : messages;
    }
  };
}

const createTrailingSlashFormatter = (trailingSlash) => trailingSlash ? withTrailingSlash : withoutTrailingSlash;

function createLocaleDetector(config) {
  const { detection} = config;
  const isSupported = config.isSupportedLocale ?? isSupportedLocale;
  function skipDetect(path, pathLocale) {
    {
      return false;
    }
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
      if (detecting) {
        yield onHost(detection.fallbackLocale);
      }
    }
    for (const detected of detect()) {
      if (detected && isSupported(detected)) {
        return detected;
      }
    }
    return "";
  };
}

// Generated by @nuxtjs/i18n
const localizedPaths = [];
const pathToI18nConfig = {};
const i18nPathToPath = {};
const disabledPaths = [];

const emptyRoute = { path: "/", name: "", matched: [], params: {}, meta: {} };
function createPathMatcher(resources, config) {
  const matcher = createRouterMatcher([], {});
  for (const path of [...resources.localizedPaths, ...Object.keys(resources.i18nPathToPath)]) {
    matcher.addRoute({ path, component: () => "", meta: {} });
  }
  const disabledI18nMatcher = createRouterMatcher([], {});
  for (const path of resources.disabledPaths) {
    disabledI18nMatcher.addRoute({ path, component: () => "", meta: {} });
  }
  const formatTrailingSlash = createTrailingSlashFormatter(config.trailingSlash);
  const getI18nPathToI18nPath = (path, locale) => {
    if (!path || !locale) {
      return;
    }
    const plainPath = resources.i18nPathToPath[path] ?? path;
    const i18nConfig = resources.pathToI18nConfig[plainPath];
    if (i18nConfig == null || !(locale in i18nConfig)) {
      return plainPath;
    }
    return i18nConfig[locale] || void 0;
  };
  function isExistingNuxtRoute2(path) {
    if (path === "") {
      return;
    }
    if (path.endsWith("/__nuxt_error")) {
      return;
    }
    if (disabledI18nMatcher.resolve({ path }, emptyRoute).matched.length > 0) {
      return;
    }
    const resolvedMatch = matcher.resolve({ path }, emptyRoute);
    return resolvedMatch.matched.length > 0 ? resolvedMatch : void 0;
  }
  function matchLocalized2(path, locale, defaultLocale) {
    if (path === "") {
      return;
    }
    const parsed = parsePath(path);
    const resolvedMatch = matcher.resolve({ path: parsed.pathname || "/" }, emptyRoute);
    if (resolvedMatch.matched.length === 0) {
      return;
    }
    const alternate = getI18nPathToI18nPath(resolvedMatch.matched[0].path, locale);
    if (!alternate) {
      return;
    }
    const match = matcher.resolve({ params: resolvedMatch.params }, { ...emptyRoute, path: alternate });
    return formatTrailingSlash(withLeadingSlash(joinURL("", match.path)), true);
  }
  return { isExistingNuxtRoute: isExistingNuxtRoute2, matchLocalized: matchLocalized2 };
}
const { matchLocalized } = createPathMatcher(
  { localizedPaths, i18nPathToPath, pathToI18nConfig, disabledPaths },
  { trailingSlash: false }
);

function createRedirectResolver(config) {
  const { detection, rootRedirect, matchLocalized} = config;
  const isSupported = config.isSupportedLocale ?? isSupportedLocale;
  const detectLocale = createLocaleDetector({ detection, isSupportedLocale: isSupported});
  return function resolveRedirectPath(fullPath, path, pathLocale, defaultLocale, detectors, relocate) {
    let locale = detectLocale(detectors, fullPath, true) || defaultLocale;
    function getLocalizedMatch(locale2) {
      const res = matchLocalized(path || "/", locale2, defaultLocale);
      if (res && res !== fullPath) {
        return res;
      }
    }
    let resolvedPath = void 0;
    let redirectCode = 302;
    const pathname = parsePath(fullPath).pathname;
    if (rootRedirect && pathname === "/") {
      locale = detection.enabled && locale || defaultLocale;
      resolvedPath = isSupported(detectors.route(rootRedirect.path)) && rootRedirect.path || matchLocalized(rootRedirect.path, locale, defaultLocale);
      redirectCode = rootRedirect.code;
    } else if (config.redirectStatusCode) {
      redirectCode = config.redirectStatusCode;
    }
    switch (detection.redirectOn) {
      case "root":
        if (pathname !== "/") {
          break;
        }
      // fallthrough (root has no prefix)
      case "no prefix":
        if (pathLocale) {
          break;
        }
      // fallthrough to resolve
      case "all":
        resolvedPath ??= getLocalizedMatch(locale);
        break;
    }
    return { path: resolvedPath, code: redirectCode, locale };
  };
}

const _87EndCSmXMGUCneG8IYPZO2WOfMrgnA18RzeJ6WRVBM = defineNitroPlugin(async (nitro) => {
  const runtimeI18n = useRuntimeI18n();
  const rootRedirect = resolveRootRedirect(runtimeI18n.rootRedirect);
  runtimeI18n.defaultLocale || "";
  try {
    const cacheStorage = useStorage("cache");
    const cachedKeys = await cacheStorage.getKeys("nitro:handlers:i18n");
    await Promise.all(cachedKeys.map((key) => cacheStorage.removeItem(key)));
  } catch {
  }
  const detection = useI18nDetection();
  ({
    domain: detection.cookieDomain || void 0,
    secure: detection.cookieSecure
  });
  isFunction(runtimeI18n.baseUrl);
  createRedirectResolver({
    detection,
    rootRedirect,
    redirectStatusCode: runtimeI18n.redirectStatusCode,
    matchLocalized});
  nitro.hooks.hook("request", async (event) => {
    await initializeI18nContext(event);
  });
  nitro.hooks.hook("render:before", async (context) => {
    {
      return;
    }
  });
  nitro.hooks.hook("render:html", (htmlContext, { event }) => {
    tryUseI18nContext(event);
  });
});

const MIN_BYTES = 1024;
const MAX_IN_MEMORY_BYTES = 512 * 1024;
const COMPRESSIBLE_MIME_TYPES = /* @__PURE__ */ new Set([
  "text/html",
  "text/css",
  "text/plain",
  "text/xml",
  "text/javascript",
  "application/xml",
  "application/atom+xml",
  "application/rss+xml",
  "application/json",
  "application/javascript",
  "image/svg+xml"
]);
function acceptsEncoding(header, token) {
  let wildcard = false;
  for (const segment of header.split(",")) {
    const [rawName, ...params] = segment.trim().toLowerCase().split(";");
    const name = rawName?.trim();
    if (!name) continue;
    const qParam = params.find((param) => param.trim().startsWith("q="));
    const q = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1;
    if (!Number.isNaN(q) && q <= 0) continue;
    if (name === token) return true;
    if (name === "*") wildcard = true;
  }
  return wildcard;
}
function compressibleMime(contentType) {
  const mime = (contentType ?? "").split(";")[0]?.trim().toLowerCase() ?? "";
  return COMPRESSIBLE_MIME_TYPES.has(mime) ? mime : void 0;
}
function compress(source, acceptEncoding) {
  const useBrotli = acceptsEncoding(acceptEncoding, "br");
  const useGzip = !useBrotli && acceptsEncoding(acceptEncoding, "gzip");
  if (!useBrotli && !useGzip) return void 0;
  try {
    const data = useBrotli ? brotliCompressSync(source, {
      params: {
        [constants.BROTLI_PARAM_QUALITY]: 5,
        [constants.BROTLI_PARAM_SIZE_HINT]: source.byteLength
      }
    }) : gzipSync(source, { level: 6 });
    if (data.byteLength >= source.byteLength) return void 0;
    return { data, encoding: useBrotli ? "br" : "gzip" };
  } catch {
    return void 0;
  }
}
async function compressWebResponse(upstream, acceptEncoding) {
  if (!compressibleMime(upstream.headers.get("content-type"))) return void 0;
  if (upstream.body === null) return void 0;
  const declaredLength = Number(upstream.headers.get("content-length") ?? 0);
  if (!declaredLength || declaredLength < MIN_BYTES || declaredLength > MAX_IN_MEMORY_BYTES) return void 0;
  const source = Buffer.from(await upstream.arrayBuffer());
  const result = compress(source, acceptEncoding);
  if (!result) return void 0;
  const headers = new Headers(upstream.headers);
  headers.set("content-encoding", result.encoding);
  headers.set("content-length", String(result.data.byteLength));
  headers.append("vary", "Accept-Encoding");
  return new Response(result.data, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers
  });
}
function compressEventBody(event, body, acceptEncoding) {
  if (!compressibleMime(getResponseHeader(event, "content-type"))) return void 0;
  const source = typeof body === "string" ? Buffer.from(body, "utf8") : Buffer.isBuffer(body) ? body : void 0;
  if (!source || source.byteLength < MIN_BYTES) return void 0;
  const result = compress(source, acceptEncoding);
  if (!result) return void 0;
  setResponseHeader(event, "content-encoding", result.encoding);
  appendResponseHeader(event, "vary", "Accept-Encoding");
  setResponseHeader(event, "content-length", String(result.data.byteLength));
  return result.data;
}
const _16p3Dq5Wfo6WqnxC6Cz6P8Iydp5qRAt0rfDi1Xj3ogk = defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook("beforeResponse", async (event, response) => {
    if (event.method !== "GET" && event.method !== "HEAD") return;
    if (getResponseHeader(event, "content-encoding")) return;
    const acceptEncoding = getRequestHeader(event, "accept-encoding") ?? "";
    if (!acceptEncoding) return;
    if (typeof Response !== "undefined" && response.body instanceof Response) {
      const replacement = await compressWebResponse(response.body, acceptEncoding);
      if (replacement) response.body = replacement;
      return;
    }
    const compressed = compressEventBody(event, response.body, acceptEncoding);
    if (compressed) response.body = compressed;
  });
});

const _DPeHf3VgffUJYhiWlakDjctIjug54HQzF45g8PTPg = defineNitroPlugin((nitroApp) => {
  const analytics = useRuntimeConfig().public.analytics;
  const origin = analytics?.provider ? scriptOrigin(analytics.scriptUrl) : "";
  if (!origin) return;
  nitroApp.hooks.hook("beforeResponse", (event) => {
    const policy = getResponseHeader(event, "content-security-policy");
    if (typeof policy !== "string") return;
    setResponseHeader(event, "content-security-policy", appendCspSource(policy, ["script-src", "connect-src"], origin));
  });
});

const _5nDDhsCyJCz8DYd_psKLeSCvJhE2XaiL6S8POaIk0lU = defineNitroPlugin(() => {
  const configured = process.env.NUXT_PUBLIC_DEFAULT_LOCALE;
  if (configured === void 0) return;
  process.env.NUXT_PUBLIC_I18N_DEFAULT_LOCALE = resolveDefaultLocale$1(configured);
});

const SITE_SETTINGS_PRIORITY = 1;
const _jOv1ejfyN4NaLhGUjR2ryYwkry5mWo2ibsoW0QaawU = defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook("site-config:init", async ({ event, siteConfig }) => {
    if (skipsSiteIndexing(event.path)) return;
    if (await siteSearchIndexing(event)) return;
    siteConfig.push({ _context: "site-settings:searchIndexing", _priority: SITE_SETTINGS_PRIORITY, indexable: false });
  });
  nitroApp.hooks.hook("sitemap:resolved", async (ctx) => {
    if (!await siteSearchIndexing(ctx.event)) ctx.urls.length = 0;
  });
});

const _YS_GssMC5_coOjQ1iSDBeY7_H3b1cuz072bmq2h1Pg = defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook("request", (event) => {
    if (event.method !== "GET" && event.method !== "HEAD") return;
    if (!isSsrCachedPage(event.path)) return;
    prepareSsrCachedPageRevalidation(event.node.req, event.node.res);
  });
});

const _CPPxJBzh1VV1ekavkN2mVMkgUuGODvQPImZgV02Omw = defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook("afterResponse", (event) => {
    if (!shouldPurgeSsrCache(event.method, event.path)) return;
    invalidateSiteSearchIndexing();
    void purgeSsrCache().catch(() => {
    });
  });
});

const _IDByvEl7XhtrCqI4eLBgh3huYHrh03rEp09tXejNL0 = defineNitroPlugin(() => {
  if (useRuntimeConfig().public.staticSite) enableStaticImageVariants(true);
});

const plugins = [
  route_rules_default,
_hrBoskkSqmD9HWUwlwzULqx0VW6intigAoncC978E,
_UT7B4hXzhhYUTnLi2iPLn2qoF4_BnykmYBs3eZoag2Q,
_hM6JODD8sea1Yr6RtGpBg25um6zKYSm1t4McUKKgmQ,
_87EndCSmXMGUCneG8IYPZO2WOfMrgnA18RzeJ6WRVBM,
_16p3Dq5Wfo6WqnxC6Cz6P8Iydp5qRAt0rfDi1Xj3ogk,
_DPeHf3VgffUJYhiWlakDjctIjug54HQzF45g8PTPg,
_5nDDhsCyJCz8DYd_psKLeSCvJhE2XaiL6S8POaIk0lU,
_jOv1ejfyN4NaLhGUjR2ryYwkry5mWo2ibsoW0QaawU,
_YS_GssMC5_coOjQ1iSDBeY7_H3b1cuz072bmq2h1Pg,
_CPPxJBzh1VV1ekavkN2mVMkgUuGODvQPImZgV02Omw,
_IDByvEl7XhtrCqI4eLBgh3huYHrh03rEp09tXejNL0
];

const assets = {
  "/_robots.txt": {
    "type": "text/plain; charset=utf-8",
    "etag": "\"18-j8OIsL9qGDmNZ+lHhp2tyH4XtaE\"",
    "mtime": "2026-12-09T01:38:50.647Z",
    "size": 24,
    "path": "../public/_robots.txt"
  },
  "/avatar-photo.webp": {
    "type": "image/webp",
    "etag": "\"14a0-bZoG6dRDNalU6wkjT8rShLHYkzY\"",
    "mtime": "2026-12-09T01:38:50.647Z",
    "size": 5280,
    "path": "../public/avatar-photo.webp"
  },
  "/favicon.ico": {
    "type": "image/vnd.microsoft.icon",
    "etag": "\"69e-wY7GHUNkQdzd1MbSN46U/1JZuBg\"",
    "mtime": "2026-12-09T01:38:50.647Z",
    "size": 1694,
    "path": "../public/favicon.ico"
  },
  "/apple-touch-icon.png": {
    "type": "image/png",
    "etag": "\"5ef-A+Bv3sAsAdjOLStIHCfxLpx2cvU\"",
    "mtime": "2026-12-09T01:38:50.647Z",
    "size": 1519,
    "path": "../public/apple-touch-icon.png"
  },
  "/icon-192.png": {
    "type": "image/png",
    "etag": "\"c6c-gEmYxIkB4rW6BJaipbCnkmCtFF8\"",
    "mtime": "2026-12-09T01:38:50.647Z",
    "size": 3180,
    "path": "../public/icon-192.png"
  },
  "/icon-maskable-512.png": {
    "type": "image/png",
    "etag": "\"13dc-9gGi/CXMVpyeSEkeQp3oqMREbYI\"",
    "mtime": "2026-12-09T01:38:50.647Z",
    "size": 5084,
    "path": "../public/icon-maskable-512.png"
  },
  "/avatar.svg": {
    "type": "image/svg+xml",
    "etag": "\"124-E9Lqhkkajf0oai/5mrvO9yHsUvQ\"",
    "mtime": "2026-12-09T01:38:50.647Z",
    "size": 292,
    "path": "../public/avatar.svg"
  },
  "/icon.svg": {
    "type": "image/svg+xml",
    "etag": "\"1db-fJoH/LzmOq86gkPGs/BQb22z0LM\"",
    "mtime": "2026-12-09T01:38:50.647Z",
    "size": 475,
    "path": "../public/icon.svg"
  },
  "/site.webmanifest": {
    "type": "application/manifest+json",
    "etag": "\"231-l/liwYSd/2+fx9IGGNK9IVdViJM\"",
    "mtime": "2026-12-09T01:38:50.647Z",
    "size": 561,
    "path": "../public/site.webmanifest"
  },
  "/startup-guard.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"4d5-YFGup55SY+IqKc6ZMNe2+ysazPY\"",
    "mtime": "2026-12-09T01:38:50.647Z",
    "size": 1237,
    "path": "../public/startup-guard.js"
  },
  "/startup-guard.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1ea-PXDLBsy5sdBO9Q0Z2roggNF0WA0\"",
    "mtime": "2026-12-09T01:38:50.867Z",
    "size": 490,
    "path": "../public/startup-guard.js.br"
  },
  "/startup-guard.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"26c-Szeg/WOcnGEk6vvQIRP0it2lQHA\"",
    "mtime": "2026-12-09T01:38:50.867Z",
    "size": 620,
    "path": "../public/startup-guard.js.gz"
  },
  "/_nuxt/0TaRyUGw.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1827-wZ3X6iZ2SgwvheZ46gd2fcyg2Kg\"",
    "mtime": "2026-12-09T01:38:50.337Z",
    "size": 6183,
    "path": "../public/_nuxt/0TaRyUGw.js"
  },
  "/_nuxt/0TaRyUGw.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"8fb-kZPAIFQOVCa32LVq/cuz/a/QAH0\"",
    "mtime": "2026-12-09T01:38:50.867Z",
    "size": 2299,
    "path": "../public/_nuxt/0TaRyUGw.js.br"
  },
  "/_nuxt/0TaRyUGw.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"a08-GHz6wwlGMhn6gA5Yhq+Q1sI+4ms\"",
    "mtime": "2026-12-09T01:38:50.867Z",
    "size": 2568,
    "path": "../public/_nuxt/0TaRyUGw.js.gz"
  },
  "/_nuxt/0wfy7LDK.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"61f7-zCa4glZ2qLbEevd2n3Hp1DCi/GQ\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 25079,
    "path": "../public/_nuxt/0wfy7LDK.js"
  },
  "/_nuxt/0wfy7LDK.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2730-ul8TBWAF/H0Npfb2JASS7DTXJPM\"",
    "mtime": "2026-12-09T01:38:50.867Z",
    "size": 10032,
    "path": "../public/_nuxt/0wfy7LDK.js.gz"
  },
  "/_nuxt/1UzIgQG8.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1eaa-iZ/lSU2/rpZ2wwEBihXeokt+POE\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 7850,
    "path": "../public/_nuxt/1UzIgQG8.js"
  },
  "/_nuxt/1UzIgQG8.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"9a4-ky2os/pP7EYqib3qWgZYC3SQUdM\"",
    "mtime": "2026-12-09T01:38:50.867Z",
    "size": 2468,
    "path": "../public/_nuxt/1UzIgQG8.js.br"
  },
  "/icon-512.png": {
    "type": "image/png",
    "etag": "\"2626-uPZB2uGIBbnpl4ZiDjSVYd3X+NU\"",
    "mtime": "2026-12-09T01:38:50.647Z",
    "size": 9766,
    "path": "../public/icon-512.png"
  },
  "/_nuxt/1UzIgQG8.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"ab7-XrQZ3zlleUdLLx98E/s53Tixmws\"",
    "mtime": "2026-12-09T01:38:50.867Z",
    "size": 2743,
    "path": "../public/_nuxt/1UzIgQG8.js.gz"
  },
  "/_nuxt/3lmY1y2U.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"8d8f-2tFKvvL9zapz6qminjskK9G4RWA\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 36239,
    "path": "../public/_nuxt/3lmY1y2U.js"
  },
  "/_nuxt/0wfy7LDK.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2216-Eg3i2AGWRIH/xV4vrpClauBnUSs\"",
    "mtime": "2026-12-09T01:38:50.907Z",
    "size": 8726,
    "path": "../public/_nuxt/0wfy7LDK.js.br"
  },
  "/_nuxt/3lmY1y2U.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2773-OrjRJmH16ThvigNV34TCYOUtsqs\"",
    "mtime": "2026-12-09T01:38:50.927Z",
    "size": 10099,
    "path": "../public/_nuxt/3lmY1y2U.js.br"
  },
  "/_nuxt/36VlWvjl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"35c-Aeky3fmkEp6TEbCzRtczt+bvXEk\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 860,
    "path": "../public/_nuxt/36VlWvjl.js"
  },
  "/_nuxt/3lmY1y2U.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2c36-qO65meovxy9Z4aB5Fe0l/Ita6Mg\"",
    "mtime": "2026-12-09T01:38:50.867Z",
    "size": 11318,
    "path": "../public/_nuxt/3lmY1y2U.js.gz"
  },
  "/_nuxt/4zIr7-wN.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"348f-QOMxo1YPxUikrLB/9TfvjG4LOu4\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 13455,
    "path": "../public/_nuxt/4zIr7-wN.js"
  },
  "/_nuxt/4zIr7-wN.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1225-rPDnY8h09mmMGM772Y3bHelwMgg\"",
    "mtime": "2026-12-09T01:38:50.867Z",
    "size": 4645,
    "path": "../public/_nuxt/4zIr7-wN.js.gz"
  },
  "/_nuxt/697cs22I.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"7718-6tCtyjxSTeETHM7otYoRf/dKZp0\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 30488,
    "path": "../public/_nuxt/697cs22I.js"
  },
  "/_nuxt/697cs22I.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1c80-u/PoRY9RriKBWXfvEpnJUqbSFVw\"",
    "mtime": "2026-12-09T01:38:50.927Z",
    "size": 7296,
    "path": "../public/_nuxt/697cs22I.js.br"
  },
  "/_nuxt/4zIr7-wN.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"101d-dx/WGb2UlN0op4QTmcI606QFOIk\"",
    "mtime": "2026-12-09T01:38:50.867Z",
    "size": 4125,
    "path": "../public/_nuxt/4zIr7-wN.js.br"
  },
  "/_nuxt/697cs22I.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2074-BLksN7FuEoMqnR42muRQUtYBoVo\"",
    "mtime": "2026-12-09T01:38:50.877Z",
    "size": 8308,
    "path": "../public/_nuxt/697cs22I.js.gz"
  },
  "/_nuxt/82nJGcr4.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"49f-SsO4fP/DfdiqT3ewThdsM5m5+HM\"",
    "mtime": "2026-12-09T01:38:50.877Z",
    "size": 1183,
    "path": "../public/_nuxt/82nJGcr4.js.br"
  },
  "/_nuxt/82nJGcr4.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"c0b-YMxmjbR4EjvGQOHpnaOLD8q6838\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 3083,
    "path": "../public/_nuxt/82nJGcr4.js"
  },
  "/_nuxt/82nJGcr4.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"525-lub6nuXc2+y2PSYcPlYcwnXWEQQ\"",
    "mtime": "2026-12-09T01:38:50.877Z",
    "size": 1317,
    "path": "../public/_nuxt/82nJGcr4.js.gz"
  },
  "/_nuxt/8BhlS34s.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"327-XtGv8wK5e8C48JbfTMrtu6oDxtk\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 807,
    "path": "../public/_nuxt/8BhlS34s.js"
  },
  "/_nuxt/8CbQiZBh.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"4633-7Liplto42MKpma/vS+M3uQMZ+RI\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 17971,
    "path": "../public/_nuxt/8CbQiZBh.js"
  },
  "/_nuxt/8CbQiZBh.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"10f1-+25IC55Q7RKgVTYZmyFrbU3uvL4\"",
    "mtime": "2026-12-09T01:38:50.907Z",
    "size": 4337,
    "path": "../public/_nuxt/8CbQiZBh.js.br"
  },
  "/_nuxt/8CbQiZBh.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"12d0-+2Tjjcx6XDqnqhWuQhBcjc4Mg+s\"",
    "mtime": "2026-12-09T01:38:50.907Z",
    "size": 4816,
    "path": "../public/_nuxt/8CbQiZBh.js.gz"
  },
  "/_nuxt/9ycZeaSf.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"3ecf-qD+H7l4WtZCghdycrkQL3e47c9k\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 16079,
    "path": "../public/_nuxt/9ycZeaSf.js"
  },
  "/_nuxt/9ycZeaSf.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"15d4-2YKMNGj8nPvEEBtGexILaN4nhdk\"",
    "mtime": "2026-12-09T01:38:50.907Z",
    "size": 5588,
    "path": "../public/_nuxt/9ycZeaSf.js.gz"
  },
  "/_nuxt/ActionBar.uHbwNYWN.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"276-iLqebWG4IUU/aVYPeuBNLkonW1Q\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 630,
    "path": "../public/_nuxt/ActionBar.uHbwNYWN.css"
  },
  "/_nuxt/9ycZeaSf.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"137b-NznEt2LCLGglT7p3mhgrzLuanbc\"",
    "mtime": "2026-12-09T01:38:50.917Z",
    "size": 4987,
    "path": "../public/_nuxt/9ycZeaSf.js.br"
  },
  "/_nuxt/ArticleContent.Cdraf8tl.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"c1d-KKLAv5Rd4CY57WiZgSXBr1RN8kU\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 3101,
    "path": "../public/_nuxt/ArticleContent.Cdraf8tl.css"
  },
  "/_nuxt/ArticleContent.Cdraf8tl.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"369-tMbQHJRuRQDVSoYCgU0+C0cRSDw\"",
    "mtime": "2026-12-09T01:38:50.927Z",
    "size": 873,
    "path": "../public/_nuxt/ArticleContent.Cdraf8tl.css.gz"
  },
  "/_nuxt/ArticleContent.Cdraf8tl.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"2c8-HH8edbN6xKzLy8+5Xlrywezcqyw\"",
    "mtime": "2026-12-09T01:38:50.947Z",
    "size": 712,
    "path": "../public/_nuxt/ArticleContent.Cdraf8tl.css.br"
  },
  "/_nuxt/AuthModal.BpewG7Zm.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"625-ZubWErc5W277xrNC5Tf4AeH298M\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 1573,
    "path": "../public/_nuxt/AuthModal.BpewG7Zm.css"
  },
  "/_nuxt/AuthModal.BpewG7Zm.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1a4-b9DNwSLe1YqUzBeGPjEGJmoO++w\"",
    "mtime": "2026-12-09T01:38:50.937Z",
    "size": 420,
    "path": "../public/_nuxt/AuthModal.BpewG7Zm.css.br"
  },
  "/_nuxt/AuthModal.BpewG7Zm.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1f0-hJtYMVaWcPUZJDUL8X/HIcsqzhM\"",
    "mtime": "2026-12-09T01:38:50.937Z",
    "size": 496,
    "path": "../public/_nuxt/AuthModal.BpewG7Zm.css.gz"
  },
  "/_nuxt/B-64sBMz.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"2dcb-I7O/kwyZbX7AcalQFdS22kRpzdo\"",
    "mtime": "2026-12-09T01:38:50.547Z",
    "size": 11723,
    "path": "../public/_nuxt/B-64sBMz.js"
  },
  "/_nuxt/B-64sBMz.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"caf-hObqGLObi/9XyCNl4Yr6ZWIk3cg\"",
    "mtime": "2026-12-09T01:38:50.957Z",
    "size": 3247,
    "path": "../public/_nuxt/B-64sBMz.js.br"
  },
  "/_nuxt/B-64sBMz.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"e23-5mrU6+10Do1gp7PuLAwfAX8KuYk\"",
    "mtime": "2026-12-09T01:38:50.937Z",
    "size": 3619,
    "path": "../public/_nuxt/B-64sBMz.js.gz"
  },
  "/_nuxt/B-f3Z_Kr.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"26e4-LoZok94+5oF/03lgA5c2iab03eI\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 9956,
    "path": "../public/_nuxt/B-f3Z_Kr.js"
  },
  "/_nuxt/B-f3Z_Kr.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"baf-Pk8xg8txdr5+fBn/JRh0h2ClXX8\"",
    "mtime": "2026-12-09T01:38:50.957Z",
    "size": 2991,
    "path": "../public/_nuxt/B-f3Z_Kr.js.br"
  },
  "/_nuxt/B-f3Z_Kr.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"d00-REbD7PhQ3oeBZCWqhPDlESvod7k\"",
    "mtime": "2026-12-09T01:38:50.937Z",
    "size": 3328,
    "path": "../public/_nuxt/B-f3Z_Kr.js.gz"
  },
  "/_nuxt/B-uFCJrR.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"3485-MzgM+LaL4hTbR/mj9/7vmvG75dk\"",
    "mtime": "2026-12-09T01:38:51.017Z",
    "size": 13445,
    "path": "../public/_nuxt/B-uFCJrR.js.br"
  },
  "/_nuxt/B-uFCJrR.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3a09-YoBgT3xqCTYk7s5A+LcUrr8/vA4\"",
    "mtime": "2026-12-09T01:38:50.957Z",
    "size": 14857,
    "path": "../public/_nuxt/B-uFCJrR.js.gz"
  },
  "/_nuxt/B-uFCJrR.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"ad0e-zRHRQCRtGePlep5t8C6RzxggHg4\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 44302,
    "path": "../public/_nuxt/B-uFCJrR.js"
  },
  "/_nuxt/B-ybZQiI.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"5bf7-0uvffmS6MCzN33mHUcilRe4pPmM\"",
    "mtime": "2026-12-09T01:38:50.417Z",
    "size": 23543,
    "path": "../public/_nuxt/B-ybZQiI.js"
  },
  "/_nuxt/B-ybZQiI.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1d36-IZTQti0NcrK7oxMmhIU8f1LW/7c\"",
    "mtime": "2026-12-09T01:38:50.957Z",
    "size": 7478,
    "path": "../public/_nuxt/B-ybZQiI.js.gz"
  },
  "/_nuxt/B0rFMG-B.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"6bcc-V1TC08QHDd8q+jISBET23E1gDLs\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 27596,
    "path": "../public/_nuxt/B0rFMG-B.js"
  },
  "/_nuxt/B0rFMG-B.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"21b8-qGv22nU9Ck8EjTAw41EbhTSbEz4\"",
    "mtime": "2026-12-09T01:38:51.007Z",
    "size": 8632,
    "path": "../public/_nuxt/B0rFMG-B.js.br"
  },
  "/_nuxt/B-ybZQiI.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1a30-GpeKQjQOnUrVG0ZpS2W4nBoyrn8\"",
    "mtime": "2026-12-09T01:38:50.987Z",
    "size": 6704,
    "path": "../public/_nuxt/B-ybZQiI.js.br"
  },
  "/_nuxt/B0rFMG-B.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2567-PzQRS5tsHNAkgXt79p0Agpe7I8M\"",
    "mtime": "2026-12-09T01:38:50.957Z",
    "size": 9575,
    "path": "../public/_nuxt/B0rFMG-B.js.gz"
  },
  "/_nuxt/B1NWXseP.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"6e0-ev0iSDhSYv58nIR6GDmG4Nw+nJ4\"",
    "mtime": "2026-12-09T01:38:50.977Z",
    "size": 1760,
    "path": "../public/_nuxt/B1NWXseP.js.br"
  },
  "/_nuxt/B1NWXseP.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"810-BHAVk+VMzpKn7UOknq/ulBEseWg\"",
    "mtime": "2026-12-09T01:38:50.977Z",
    "size": 2064,
    "path": "../public/_nuxt/B1NWXseP.js.gz"
  },
  "/_nuxt/B1rkJ4AS.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"6766-LsaD68gWXxuYQq8XYZZuOmnIAFA\"",
    "mtime": "2026-12-09T01:38:50.417Z",
    "size": 26470,
    "path": "../public/_nuxt/B1rkJ4AS.js"
  },
  "/_nuxt/B1NWXseP.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"123d-PqkHtqJdvIjLTZxMhN/mPhRAG78\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 4669,
    "path": "../public/_nuxt/B1NWXseP.js"
  },
  "/_nuxt/B1rkJ4AS.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1fc4-ENI8+Qb/WZ87ZUM1FO3/AoEgduI\"",
    "mtime": "2026-12-09T01:38:51.027Z",
    "size": 8132,
    "path": "../public/_nuxt/B1rkJ4AS.js.br"
  },
  "/_nuxt/B1rkJ4AS.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"24cb-mgOJLlgDdZOtviLxXdEm/ZJdEc4\"",
    "mtime": "2026-12-09T01:38:50.987Z",
    "size": 9419,
    "path": "../public/_nuxt/B1rkJ4AS.js.gz"
  },
  "/_nuxt/B2t2S-bW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"314-KUVUL1OlQhFxz5EaiuMASFooVW0\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 788,
    "path": "../public/_nuxt/B2t2S-bW.js"
  },
  "/_nuxt/B2xYB44l.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"28c9-wDnanOl8YeL/AlXbpij/0QbtL9A\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 10441,
    "path": "../public/_nuxt/B2xYB44l.js"
  },
  "/_nuxt/B2xYB44l.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"f0b-LWaBNAXpr+WAzx4qL3Zmbpi7o7k\"",
    "mtime": "2026-12-09T01:38:51.007Z",
    "size": 3851,
    "path": "../public/_nuxt/B2xYB44l.js.gz"
  },
  "/_nuxt/B3ZvdltY.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"471-5fvojlLAF38ytMU9YOZbSbfJGyY\"",
    "mtime": "2026-12-09T01:38:50.527Z",
    "size": 1137,
    "path": "../public/_nuxt/B3ZvdltY.js"
  },
  "/_nuxt/B2xYB44l.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"dae-eEcACosx1wfqpqdPlsVoVhbVdCo\"",
    "mtime": "2026-12-09T01:38:51.007Z",
    "size": 3502,
    "path": "../public/_nuxt/B2xYB44l.js.br"
  },
  "/_nuxt/B3ZvdltY.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"22f-scVZ+hwbE6fAR8PV13QhaAj+9as\"",
    "mtime": "2026-12-09T01:38:51.007Z",
    "size": 559,
    "path": "../public/_nuxt/B3ZvdltY.js.br"
  },
  "/_nuxt/B3ZvdltY.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"29a-vM1n9EycgbCuKwFRoq/xHU27Ths\"",
    "mtime": "2026-12-09T01:38:51.007Z",
    "size": 666,
    "path": "../public/_nuxt/B3ZvdltY.js.gz"
  },
  "/_nuxt/B4QW8FHl.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"2688-BAEwdWDBtOCD1833Rv+6AIP2xh8\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 9864,
    "path": "../public/_nuxt/B4QW8FHl.js"
  },
  "/_nuxt/B4QW8FHl.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"e62-ohrGWdzI6wKwqZyPvbF3Q4UPfGE\"",
    "mtime": "2026-12-09T01:38:51.007Z",
    "size": 3682,
    "path": "../public/_nuxt/B4QW8FHl.js.gz"
  },
  "/_nuxt/B4QW8FHl.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"cb6-7jbBs6yHfc9JtLGhI7AmuHUuyR4\"",
    "mtime": "2026-12-09T01:38:51.007Z",
    "size": 3254,
    "path": "../public/_nuxt/B4QW8FHl.js.br"
  },
  "/_nuxt/B5FQvNwG.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"d61b-LBGGfV2vy8723q7Gie4NXkFDfbs\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 54811,
    "path": "../public/_nuxt/B5FQvNwG.js"
  },
  "/_nuxt/B5FQvNwG.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3ede-JzVSMb2ZDVpuYrjj1WgOWbZIKgg\"",
    "mtime": "2026-12-09T01:38:51.007Z",
    "size": 16094,
    "path": "../public/_nuxt/B5FQvNwG.js.gz"
  },
  "/_nuxt/B5FhrWNU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"242-zNmQ1P89UgA5jlI2LbEu6Y0yk98\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 578,
    "path": "../public/_nuxt/B5FhrWNU.js"
  },
  "/_nuxt/BCkqw3Xg.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"3b93-mq9/sIy2gY8XdSeFVgD/yHQRJcE\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 15251,
    "path": "../public/_nuxt/BCkqw3Xg.js"
  },
  "/_nuxt/B79c4KcD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8c-1ITVZNj1I4Wu1AnuGj2gj/0eKWA\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 140,
    "path": "../public/_nuxt/B79c4KcD.js"
  },
  "/_nuxt/BCkqw3Xg.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"10ea-jqRi6nRmDhPIUDBoswFD1hhEZ5U\"",
    "mtime": "2026-12-09T01:38:51.087Z",
    "size": 4330,
    "path": "../public/_nuxt/BCkqw3Xg.js.br"
  },
  "/_nuxt/BCkqw3Xg.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"12b1-OkC6RmgxqXTUoDZWKtbHWNfGHUE\"",
    "mtime": "2026-12-09T01:38:51.017Z",
    "size": 4785,
    "path": "../public/_nuxt/BCkqw3Xg.js.gz"
  },
  "/_nuxt/BEGzVs8z.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"581-T0AUjzpp05368nbaLWi7CnEWAxc\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 1409,
    "path": "../public/_nuxt/BEGzVs8z.js"
  },
  "/_nuxt/BEGzVs8z.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"260-wyb/qeJnTW231j6e4atNEFVepr0\"",
    "mtime": "2026-12-09T01:38:51.027Z",
    "size": 608,
    "path": "../public/_nuxt/BEGzVs8z.js.br"
  },
  "/_nuxt/BEGzVs8z.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2ba-VYQzjpqhr81FfXCjit/7y3GoRc0\"",
    "mtime": "2026-12-09T01:38:51.027Z",
    "size": 698,
    "path": "../public/_nuxt/BEGzVs8z.js.gz"
  },
  "/_nuxt/BJZ4B_bH.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"65f1-VVRkpuBI8Yw9WetpEchN/UHzboo\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 26097,
    "path": "../public/_nuxt/BJZ4B_bH.js"
  },
  "/_nuxt/BF74oK8s.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"382-2MDlpOf9nQ4DCYeD1PLAeTuauBk\"",
    "mtime": "2026-12-09T01:38:50.347Z",
    "size": 898,
    "path": "../public/_nuxt/BF74oK8s.js"
  },
  "/_nuxt/B5FQvNwG.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"3819-8yrWcnm7YeuK+CV3useru1apOPw\"",
    "mtime": "2026-12-09T01:38:51.097Z",
    "size": 14361,
    "path": "../public/_nuxt/B5FQvNwG.js.br"
  },
  "/_nuxt/BJZ4B_bH.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"b94-+TJH1ZLdmWieeBisx3d6+8YvDIA\"",
    "mtime": "2026-12-09T01:38:51.087Z",
    "size": 2964,
    "path": "../public/_nuxt/BJZ4B_bH.js.br"
  },
  "/_nuxt/BKPS93sI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"384-ObcUAi11tGuyALbrBlfR+iHcjKE\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 900,
    "path": "../public/_nuxt/BKPS93sI.js"
  },
  "/_nuxt/BJZ4B_bH.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"d20-xPy+Lem1ZMlyy8VBhOI/vuzIkK0\"",
    "mtime": "2026-12-09T01:38:51.057Z",
    "size": 3360,
    "path": "../public/_nuxt/BJZ4B_bH.js.gz"
  },
  "/_nuxt/BN8vgI9M.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"3269-9Nlgt/tANp+notRlQd1vyw9tsG8\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 12905,
    "path": "../public/_nuxt/BN8vgI9M.js"
  },
  "/_nuxt/BMKvCIzG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"22c-972NnTKtZMzG3eWHJ8ymAfo+XwA\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 556,
    "path": "../public/_nuxt/BMKvCIzG.js"
  },
  "/_nuxt/BN8vgI9M.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"11a1-XPSGbjtaidl/IBSDDYT24K/F7R0\"",
    "mtime": "2026-12-09T01:38:51.087Z",
    "size": 4513,
    "path": "../public/_nuxt/BN8vgI9M.js.gz"
  },
  "/_nuxt/BN8vgI9M.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"fcf-SX/+AAEg4oipflZbWdBIBVsVG2M\"",
    "mtime": "2026-12-09T01:38:51.087Z",
    "size": 4047,
    "path": "../public/_nuxt/BN8vgI9M.js.br"
  },
  "/_nuxt/BNSBku-o.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"2ab2e-SE9QBfk4i+W6mZYraLIh8W4gPX4\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 174894,
    "path": "../public/_nuxt/BNSBku-o.js"
  },
  "/_nuxt/BNSBku-o.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2ee7-AoelRdTY5rPt+sVlOPme12qH/pg\"",
    "mtime": "2026-12-09T01:38:51.237Z",
    "size": 12007,
    "path": "../public/_nuxt/BNSBku-o.js.br"
  },
  "/_nuxt/BNSBku-o.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3f3d-8eVd0wkZnvX3PfsZklreB3y7XZk\"",
    "mtime": "2026-12-09T01:38:51.087Z",
    "size": 16189,
    "path": "../public/_nuxt/BNSBku-o.js.gz"
  },
  "/_nuxt/BNmnEVK5.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"596-Uia2Wub3OsYu3Povf6OKzngPZg8\"",
    "mtime": "2026-12-09T01:38:50.417Z",
    "size": 1430,
    "path": "../public/_nuxt/BNmnEVK5.js"
  },
  "/_nuxt/BNmnEVK5.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"261-uB3YEbALR9afFuw8a2Y/ZKDfpro\"",
    "mtime": "2026-12-09T01:38:51.087Z",
    "size": 609,
    "path": "../public/_nuxt/BNmnEVK5.js.br"
  },
  "/_nuxt/BNmnEVK5.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2bc-Zfxe3B1a+FnH6IzgJox9cNFHr/Y\"",
    "mtime": "2026-12-09T01:38:51.087Z",
    "size": 700,
    "path": "../public/_nuxt/BNmnEVK5.js.gz"
  },
  "/_nuxt/BQIFa_cM.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"43a6-1g61e7Ms/9ow9bWZGhBaGljmvU0\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 17318,
    "path": "../public/_nuxt/BQIFa_cM.js"
  },
  "/_nuxt/BQIFa_cM.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"18b3-OlmlJLOuDKXlFW9fMrPgYvA/1LI\"",
    "mtime": "2026-12-09T01:38:51.087Z",
    "size": 6323,
    "path": "../public/_nuxt/BQIFa_cM.js.gz"
  },
  "/_nuxt/BQIFa_cM.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1658-69U1SLT80wa1mkza8c3SG3hb64c\"",
    "mtime": "2026-12-09T01:38:51.107Z",
    "size": 5720,
    "path": "../public/_nuxt/BQIFa_cM.js.br"
  },
  "/_nuxt/BQpNfeu0.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"52e-A/ruIvRpOG38ehxzNNj7Q3UsmC4\"",
    "mtime": "2026-12-09T01:38:51.097Z",
    "size": 1326,
    "path": "../public/_nuxt/BQpNfeu0.js.br"
  },
  "/_nuxt/BQpNfeu0.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"5d1-Bx54SnwZRV4bW33TeSfvcd1NibU\"",
    "mtime": "2026-12-09T01:38:51.097Z",
    "size": 1489,
    "path": "../public/_nuxt/BQpNfeu0.js.gz"
  },
  "/_nuxt/BRceoKPU.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"619-d44p0uo36qlvRYF/aYn10bsGxb8\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 1561,
    "path": "../public/_nuxt/BRceoKPU.js"
  },
  "/_nuxt/BRceoKPU.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2dd-ngrEUypFszqirP7epRtS6+W5NV4\"",
    "mtime": "2026-12-09T01:38:51.097Z",
    "size": 733,
    "path": "../public/_nuxt/BRceoKPU.js.br"
  },
  "/_nuxt/BRceoKPU.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"336-CJKjBB8e5X9KIVqSPNXPg5f4jfk\"",
    "mtime": "2026-12-09T01:38:51.097Z",
    "size": 822,
    "path": "../public/_nuxt/BRceoKPU.js.gz"
  },
  "/_nuxt/BTn-5xIn.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"5e29-3q1mB90iQHEss+cYWzFxWgRlZmc\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 24105,
    "path": "../public/_nuxt/BTn-5xIn.js"
  },
  "/_nuxt/BTn-5xIn.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1ca3-jY/1/zxPZBWSswbwAknCaxv3qFk\"",
    "mtime": "2026-12-09T01:38:51.147Z",
    "size": 7331,
    "path": "../public/_nuxt/BTn-5xIn.js.br"
  },
  "/_nuxt/BTn-5xIn.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"200f-lbKAzvQFX/IPeZyNv1eQqbwxJ2M\"",
    "mtime": "2026-12-09T01:38:51.097Z",
    "size": 8207,
    "path": "../public/_nuxt/BTn-5xIn.js.gz"
  },
  "/_nuxt/BUVh-_t9.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"286-3GEZHsaVAod4Qiz1pfioutarMjo\"",
    "mtime": "2026-12-09T01:38:51.127Z",
    "size": 646,
    "path": "../public/_nuxt/BUVh-_t9.js.br"
  },
  "/_nuxt/BQpNfeu0.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"b61-Re4uTVnMnN9jZzZ/eHD50GKe/6g\"",
    "mtime": "2026-12-09T01:38:50.377Z",
    "size": 2913,
    "path": "../public/_nuxt/BQpNfeu0.js"
  },
  "/_nuxt/BUVh-_t9.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"a7c-23TuYSrip1huVz3LOGK9JaHJa8E\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 2684,
    "path": "../public/_nuxt/BUVh-_t9.js"
  },
  "/_nuxt/BUVh-_t9.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2eb-B7gj70AX/4IwIDQ+N2vH4U+3B0M\"",
    "mtime": "2026-12-09T01:38:51.127Z",
    "size": 747,
    "path": "../public/_nuxt/BUVh-_t9.js.gz"
  },
  "/_nuxt/BUp_ante.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"94d-Y1aPrAVO91L0EpuyYSuc7GJ/DUk\"",
    "mtime": "2026-12-09T01:38:51.127Z",
    "size": 2381,
    "path": "../public/_nuxt/BUp_ante.js.gz"
  },
  "/_nuxt/BUp_ante.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"874-Tw1107aOTTUw0nK0kpUzta1RWis\"",
    "mtime": "2026-12-09T01:38:51.127Z",
    "size": 2164,
    "path": "../public/_nuxt/BUp_ante.js.br"
  },
  "/_nuxt/BUp_ante.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"15ea-ROb9LSU57sBs+OSHEoY/4KZjjpc\"",
    "mtime": "2026-12-09T01:38:50.537Z",
    "size": 5610,
    "path": "../public/_nuxt/BUp_ante.js"
  },
  "/_nuxt/BUqUdX9n.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"525a-sIlbawzZhG8olfHV05DKGBIcDm0\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 21082,
    "path": "../public/_nuxt/BUqUdX9n.js"
  },
  "/_nuxt/BUqUdX9n.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"14a5-AXuz8e5KNSxkiRDGT0kqEaK65eE\"",
    "mtime": "2026-12-09T01:38:51.157Z",
    "size": 5285,
    "path": "../public/_nuxt/BUqUdX9n.js.br"
  },
  "/_nuxt/BUqUdX9n.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1702-PV4LOIbPkL4nYUcrXHsUymrYVMc\"",
    "mtime": "2026-12-09T01:38:51.127Z",
    "size": 5890,
    "path": "../public/_nuxt/BUqUdX9n.js.gz"
  },
  "/_nuxt/BVMG2XoY.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"740-Q9UggyihaUJEp3Ry+2WQ+0gj+RA\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 1856,
    "path": "../public/_nuxt/BVMG2XoY.js"
  },
  "/_nuxt/BVMG2XoY.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"216-hdVXlexBvDSzlkCtg7Qp3yxIdaA\"",
    "mtime": "2026-12-09T01:38:51.127Z",
    "size": 534,
    "path": "../public/_nuxt/BVMG2XoY.js.br"
  },
  "/_nuxt/BVMG2XoY.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"297-dBvHafQq0vyUvt1+r5tS/qvoChU\"",
    "mtime": "2026-12-09T01:38:51.127Z",
    "size": 663,
    "path": "../public/_nuxt/BVMG2XoY.js.gz"
  },
  "/_nuxt/BWeCh68o.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1a35-1tV2VtaH8EGhkuC4b0gPgz+R7N4\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 6709,
    "path": "../public/_nuxt/BWeCh68o.js"
  },
  "/_nuxt/BWeCh68o.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"850-t/swjeZO1VfwLvocnG1/bTCr350\"",
    "mtime": "2026-12-09T01:38:51.147Z",
    "size": 2128,
    "path": "../public/_nuxt/BWeCh68o.js.br"
  },
  "/_nuxt/BWeCh68o.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"93f-4yhqSb/MkSJ0vSahC9rmkx7jCds\"",
    "mtime": "2026-12-09T01:38:51.147Z",
    "size": 2367,
    "path": "../public/_nuxt/BWeCh68o.js.gz"
  },
  "/_nuxt/BWpKSoqH.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"22c6-dvbSj117fBAmsuDffCI73bW8KA0\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 8902,
    "path": "../public/_nuxt/BWpKSoqH.js"
  },
  "/_nuxt/BWpKSoqH.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"b2d-NDQeDhWyuvmj/rqBoEJYalRA3SM\"",
    "mtime": "2026-12-09T01:38:51.157Z",
    "size": 2861,
    "path": "../public/_nuxt/BWpKSoqH.js.br"
  },
  "/_nuxt/BXECYtZw.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"84f-cMvmvb42F1bl6li8NOc78JbEI14\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 2127,
    "path": "../public/_nuxt/BXECYtZw.js"
  },
  "/_nuxt/BWpKSoqH.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"c8d-DAdRBd8dzClzhhCikWzEP5Oxj4I\"",
    "mtime": "2026-12-09T01:38:51.147Z",
    "size": 3213,
    "path": "../public/_nuxt/BWpKSoqH.js.gz"
  },
  "/_nuxt/BXECYtZw.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"390-kHT1S/5SIgSW+tukgN8cEs7yOMI\"",
    "mtime": "2026-12-09T01:38:51.147Z",
    "size": 912,
    "path": "../public/_nuxt/BXECYtZw.js.br"
  },
  "/_nuxt/BXECYtZw.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3fa-uasblr9zG/EZ1oWS0cQGLGzwajY\"",
    "mtime": "2026-12-09T01:38:51.147Z",
    "size": 1018,
    "path": "../public/_nuxt/BXECYtZw.js.gz"
  },
  "/_nuxt/BXu4E7e9.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"106b-NJHLF/zVO3YI26+gb8CJDede39Q\"",
    "mtime": "2026-12-09T01:38:50.437Z",
    "size": 4203,
    "path": "../public/_nuxt/BXu4E7e9.js"
  },
  "/_nuxt/BXu4E7e9.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"6e8-fpIeXrYgLA/MYm6SsTaXjJx7IWs\"",
    "mtime": "2026-12-09T01:38:51.147Z",
    "size": 1768,
    "path": "../public/_nuxt/BXu4E7e9.js.gz"
  },
  "/_nuxt/B_1M-r00.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8c-gWFGa6A2RIAz73OWKZDfByDsexg\"",
    "mtime": "2026-12-09T01:38:50.367Z",
    "size": 140,
    "path": "../public/_nuxt/B_1M-r00.js"
  },
  "/_nuxt/BatchBar.BF5ixA2a.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"3b2-iYZG2tQFGxScXOk+sM3D+8PbigI\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 946,
    "path": "../public/_nuxt/BatchBar.BF5ixA2a.css"
  },
  "/_nuxt/BbqYNTAG.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2531-pG0eV9N6cDSCcSkO9dfh5dYB9VE\"",
    "mtime": "2026-12-09T01:38:51.217Z",
    "size": 9521,
    "path": "../public/_nuxt/BbqYNTAG.js.br"
  },
  "/_nuxt/BbqYNTAG.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"7c8d-DeR5FjW2nKehmA1VVHoUlbkNqJU\"",
    "mtime": "2026-12-09T01:38:50.397Z",
    "size": 31885,
    "path": "../public/_nuxt/BbqYNTAG.js"
  },
  "/_nuxt/BXu4E7e9.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"628-cfoVmnupUtbAQZxh2UpHSteEk1s\"",
    "mtime": "2026-12-09T01:38:51.167Z",
    "size": 1576,
    "path": "../public/_nuxt/BXu4E7e9.js.br"
  },
  "/_nuxt/BbqYNTAG.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"29a1-WzFVxnsyS64PLXErS85uSdrGXhQ\"",
    "mtime": "2026-12-09T01:38:51.167Z",
    "size": 10657,
    "path": "../public/_nuxt/BbqYNTAG.js.gz"
  },
  "/_nuxt/BflmbiDS.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"a27a-bkv5lF8zq4jBHL/9lzApKapk7RE\"",
    "mtime": "2026-12-09T01:38:50.357Z",
    "size": 41594,
    "path": "../public/_nuxt/BflmbiDS.js"
  },
  "/_nuxt/BflmbiDS.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1533-DT4wYmHZdC0OvVQmJIkT/LkxiLs\"",
    "mtime": "2026-12-09T01:38:51.247Z",
    "size": 5427,
    "path": "../public/_nuxt/BflmbiDS.js.br"
  },
  "/_nuxt/Bc0fSyr1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1a6-hEiIfnLNC6JghBggWZvLxyiEiDg\"",
    "mtime": "2026-12-09T01:38:50.377Z",
    "size": 422,
    "path": "../public/_nuxt/Bc0fSyr1.js"
  },
  "/_nuxt/BflmbiDS.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"17db-4bOyieycGfPN2O8+brZ9m6vq/38\"",
    "mtime": "2026-12-09T01:38:51.187Z",
    "size": 6107,
    "path": "../public/_nuxt/BflmbiDS.js.gz"
  },
  "/_nuxt/Bg7c914-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"86-W6U6ckXT2V71wjsf4aBhd3VDQew\"",
    "mtime": "2026-12-09T01:38:50.377Z",
    "size": 134,
    "path": "../public/_nuxt/Bg7c914-.js"
  },
  "/_nuxt/Bg7x8hSb.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"21f-xKG9Ai6yxaQm67jLnlOfR+xXUNY\"",
    "mtime": "2026-12-09T01:38:51.217Z",
    "size": 543,
    "path": "../public/_nuxt/Bg7x8hSb.js.br"
  },
  "/_nuxt/Bg7x8hSb.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"4ad-eVhQ3KISdwh1wk1ETW5+X1I4mfk\"",
    "mtime": "2026-12-09T01:38:50.367Z",
    "size": 1197,
    "path": "../public/_nuxt/Bg7x8hSb.js"
  },
  "/_nuxt/Bg7x8hSb.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"264-v2VAdGskZ4vpkiUeGQ6PCGRZd30\"",
    "mtime": "2026-12-09T01:38:51.217Z",
    "size": 612,
    "path": "../public/_nuxt/Bg7x8hSb.js.gz"
  },
  "/_nuxt/BhoxKrzF.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"b4b-it5cWV3LejwDjeFsb/NHfRyURY0\"",
    "mtime": "2026-12-09T01:38:50.367Z",
    "size": 2891,
    "path": "../public/_nuxt/BhoxKrzF.js"
  },
  "/_nuxt/BhoxKrzF.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2b3-kWOIn3YtcSgjn7o+PlrbRDxHJL8\"",
    "mtime": "2026-12-09T01:38:51.217Z",
    "size": 691,
    "path": "../public/_nuxt/BhoxKrzF.js.br"
  },
  "/_nuxt/BhoxKrzF.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"339-zrY2G5VOalfhY5ih1Yqw6PF2orM\"",
    "mtime": "2026-12-09T01:38:51.217Z",
    "size": 825,
    "path": "../public/_nuxt/BhoxKrzF.js.gz"
  },
  "/_nuxt/BiAVYooG.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1f74-3xbx0jGCQc8sdCZNGrJSbZp4xQQ\"",
    "mtime": "2026-12-09T01:38:50.437Z",
    "size": 8052,
    "path": "../public/_nuxt/BiAVYooG.js"
  },
  "/_nuxt/BiAVYooG.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"9a9-XLxAziMrkUWCslS/7F4mRJWwwhw\"",
    "mtime": "2026-12-09T01:38:51.217Z",
    "size": 2473,
    "path": "../public/_nuxt/BiAVYooG.js.br"
  },
  "/_nuxt/BiAVYooG.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"aad-KpGW1ui1Yf6GIy8PKx+Vh/87NVI\"",
    "mtime": "2026-12-09T01:38:51.217Z",
    "size": 2733,
    "path": "../public/_nuxt/BiAVYooG.js.gz"
  },
  "/_nuxt/BjOvGA-4.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1c86-L+ICrn0K+MAUQjoPa6yk+Ns4q+w\"",
    "mtime": "2026-12-09T01:38:50.397Z",
    "size": 7302,
    "path": "../public/_nuxt/BjOvGA-4.js"
  },
  "/_nuxt/BjOvGA-4.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"a07-f28CKxJ5kY0ViOOr3qsp6JHGjYA\"",
    "mtime": "2026-12-09T01:38:51.227Z",
    "size": 2567,
    "path": "../public/_nuxt/BjOvGA-4.js.br"
  },
  "/_nuxt/BjOvGA-4.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"b01-e2SuBdxZG9OOtiI+dhRSMk2oFeY\"",
    "mtime": "2026-12-09T01:38:51.217Z",
    "size": 2817,
    "path": "../public/_nuxt/BjOvGA-4.js.gz"
  },
  "/_nuxt/BjuRXJHm.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1c74-+asjRe06gdYvvjSNJ8sZ+AxGEtw\"",
    "mtime": "2026-12-09T01:38:50.367Z",
    "size": 7284,
    "path": "../public/_nuxt/BjuRXJHm.js"
  },
  "/_nuxt/BjuRXJHm.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"9d4-t2uqRQa7V17p0lTVg1S5GbqekKc\"",
    "mtime": "2026-12-09T01:38:51.237Z",
    "size": 2516,
    "path": "../public/_nuxt/BjuRXJHm.js.br"
  },
  "/_nuxt/BjuRXJHm.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"ae5-rQ6oxJjdbqmmUZmwEqCt6LtT6BI\"",
    "mtime": "2026-12-09T01:38:51.217Z",
    "size": 2789,
    "path": "../public/_nuxt/BjuRXJHm.js.gz"
  },
  "/_nuxt/BjxEjeiS.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"6d1e-H7JRbHAIoE7eL0JY6yDvPB2NsNo\"",
    "mtime": "2026-12-09T01:38:50.367Z",
    "size": 27934,
    "path": "../public/_nuxt/BjxEjeiS.js"
  },
  "/_nuxt/BjxEjeiS.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2484-9b0jPYJbb8N3HP7fSRIc4XW1ap0\"",
    "mtime": "2026-12-09T01:38:51.277Z",
    "size": 9348,
    "path": "../public/_nuxt/BjxEjeiS.js.br"
  },
  "/_nuxt/BjxEjeiS.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"280e-He32UKANlWQHjlX6LKmmHighgrQ\"",
    "mtime": "2026-12-09T01:38:51.237Z",
    "size": 10254,
    "path": "../public/_nuxt/BjxEjeiS.js.gz"
  },
  "/_nuxt/BkkiLWSO.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"493-+sn7pssWr5WU5G4rrtLfxdRzaYU\"",
    "mtime": "2026-12-09T01:38:51.247Z",
    "size": 1171,
    "path": "../public/_nuxt/BkkiLWSO.js.br"
  },
  "/_nuxt/BkkiLWSO.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"b8a-1Jvxkwbu9SPZ8w4QrhlUE3k0/BM\"",
    "mtime": "2026-12-09T01:38:50.377Z",
    "size": 2954,
    "path": "../public/_nuxt/BkkiLWSO.js"
  },
  "/_nuxt/Bl9n3kb7.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"6ac-B4/ltNAktwxWHSfSw2BAtQ3T4YA\"",
    "mtime": "2026-12-09T01:38:50.367Z",
    "size": 1708,
    "path": "../public/_nuxt/Bl9n3kb7.js"
  },
  "/_nuxt/Bl9n3kb7.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2cb-vy550iS2sqn392b9nIvj0Ab6HXY\"",
    "mtime": "2026-12-09T01:38:51.267Z",
    "size": 715,
    "path": "../public/_nuxt/Bl9n3kb7.js.br"
  },
  "/_nuxt/BkkiLWSO.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"51e-8wup56ro0USbqkJ4DpBlsGC4L7Q\"",
    "mtime": "2026-12-09T01:38:51.237Z",
    "size": 1310,
    "path": "../public/_nuxt/BkkiLWSO.js.gz"
  },
  "/_nuxt/Bl9n3kb7.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"337-YJJbIjtkzKg/0dQW//PMkcq0u5s\"",
    "mtime": "2026-12-09T01:38:51.267Z",
    "size": 823,
    "path": "../public/_nuxt/Bl9n3kb7.js.gz"
  },
  "/_nuxt/Bme7XjBZ.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"e806-r6NzgiYd1VwiOXMB9rDEfsRkSLc\"",
    "mtime": "2026-12-09T01:38:50.367Z",
    "size": 59398,
    "path": "../public/_nuxt/Bme7XjBZ.js"
  },
  "/_nuxt/Bme7XjBZ.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"48f0-HQDwUq+ht1AK6YmEqZkOfN19KZ0\"",
    "mtime": "2026-12-09T01:38:51.397Z",
    "size": 18672,
    "path": "../public/_nuxt/Bme7XjBZ.js.br"
  },
  "/_nuxt/BnFFV_G0.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"198d-hSt2/ixtNfktD+fIpLjDQIa5ZFQ\"",
    "mtime": "2026-12-09T01:38:50.367Z",
    "size": 6541,
    "path": "../public/_nuxt/BnFFV_G0.js"
  },
  "/_nuxt/Bme7XjBZ.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"52b6-gMRpxdublrGbat1FnXDTl3w9Y7E\"",
    "mtime": "2026-12-09T01:38:51.277Z",
    "size": 21174,
    "path": "../public/_nuxt/Bme7XjBZ.js.gz"
  },
  "/_nuxt/BnFFV_G0.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"4a9-VAmgFCyvYqkQOt2bUBx2RDwqHJ0\"",
    "mtime": "2026-12-09T01:38:51.267Z",
    "size": 1193,
    "path": "../public/_nuxt/BnFFV_G0.js.br"
  },
  "/_nuxt/BnMYbOlg.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"264-WwDAly088nUZDuzqxiGU2lHPoYg\"",
    "mtime": "2026-12-09T01:38:50.367Z",
    "size": 612,
    "path": "../public/_nuxt/BnMYbOlg.js"
  },
  "/_nuxt/BnFFV_G0.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"53e-Dfi3cIB4zdEjsqK+BpD4Vosm6F4\"",
    "mtime": "2026-12-09T01:38:51.267Z",
    "size": 1342,
    "path": "../public/_nuxt/BnFFV_G0.js.gz"
  },
  "/_nuxt/BnVXMfe2.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"8f0-6wZJQWxIyuhAM0aSHTg0t1aSA4M\"",
    "mtime": "2026-12-09T01:38:50.367Z",
    "size": 2288,
    "path": "../public/_nuxt/BnVXMfe2.js"
  },
  "/_nuxt/BnVXMfe2.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"351-Izai0L5C2g/z3SZGwOVL3CCDHds\"",
    "mtime": "2026-12-09T01:38:51.267Z",
    "size": 849,
    "path": "../public/_nuxt/BnVXMfe2.js.br"
  },
  "/_nuxt/BnVXMfe2.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3ca-9MWMc0Y+o4jRfQlYm3KsXO3sjzw\"",
    "mtime": "2026-12-09T01:38:51.267Z",
    "size": 970,
    "path": "../public/_nuxt/BnVXMfe2.js.gz"
  },
  "/_nuxt/BpHP8jEw.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"2436-6f9iEpNQBaPTMH3NrrRr4k4gqZU\"",
    "mtime": "2026-12-09T01:38:50.367Z",
    "size": 9270,
    "path": "../public/_nuxt/BpHP8jEw.js"
  },
  "/_nuxt/BpHP8jEw.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"d91-JiIST2isACfTR0kPIoE3XkpuY9Y\"",
    "mtime": "2026-12-09T01:38:51.297Z",
    "size": 3473,
    "path": "../public/_nuxt/BpHP8jEw.js.br"
  },
  "/_nuxt/BpHP8jEw.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"ef7-nYGu9m72Yv5o0k/sGGv/6Ax3k54\"",
    "mtime": "2026-12-09T01:38:51.277Z",
    "size": 3831,
    "path": "../public/_nuxt/BpHP8jEw.js.gz"
  },
  "/_nuxt/Bpe7XEm3.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"514-BIED4mqfKC8R86gxeQ72XKnElKU\"",
    "mtime": "2026-12-09T01:38:50.367Z",
    "size": 1300,
    "path": "../public/_nuxt/Bpe7XEm3.js"
  },
  "/_nuxt/Bpe7XEm3.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"265-ACvjMxlWkb+HPIG9XHX0wAeq1Qw\"",
    "mtime": "2026-12-09T01:38:51.287Z",
    "size": 613,
    "path": "../public/_nuxt/Bpe7XEm3.js.br"
  },
  "/_nuxt/Bpe7XEm3.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2dc-E+hiU/kXB4S0enUcubC86dFVg+U\"",
    "mtime": "2026-12-09T01:38:51.287Z",
    "size": 732,
    "path": "../public/_nuxt/Bpe7XEm3.js.gz"
  },
  "/_nuxt/Bpqrlwxw.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"2b12e-Vc/x9xA5i3spgIUQyFLBxZ/irl4\"",
    "mtime": "2026-12-09T01:38:50.367Z",
    "size": 176430,
    "path": "../public/_nuxt/Bpqrlwxw.js"
  },
  "/_nuxt/Bpqrlwxw.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"e136-mHfguOy+K5dNMpM4NjPMMcepiK4\"",
    "mtime": "2026-12-09T01:38:51.767Z",
    "size": 57654,
    "path": "../public/_nuxt/Bpqrlwxw.js.br"
  },
  "/_nuxt/Bpqrlwxw.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"fcf1-EQoOnJ0RbM6utJnk7v67VlpYySo\"",
    "mtime": "2026-12-09T01:38:51.357Z",
    "size": 64753,
    "path": "../public/_nuxt/Bpqrlwxw.js.gz"
  },
  "/_nuxt/Bq1v0Lgm.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"362b-7gP4V/60ElXNU7z5KeAElQm2xd8\"",
    "mtime": "2026-12-09T01:38:51.397Z",
    "size": 13867,
    "path": "../public/_nuxt/Bq1v0Lgm.js.br"
  },
  "/_nuxt/Bq1v0Lgm.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3d3f-GHOEgmXK7a/jfSsZywUzakYbh1w\"",
    "mtime": "2026-12-09T01:38:51.307Z",
    "size": 15679,
    "path": "../public/_nuxt/Bq1v0Lgm.js.gz"
  },
  "/_nuxt/Bq1v0Lgm.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"f2a6-GyBFXkjC/B3724bFBhFIM1kZMXo\"",
    "mtime": "2026-12-09T01:38:50.367Z",
    "size": 62118,
    "path": "../public/_nuxt/Bq1v0Lgm.js"
  },
  "/_nuxt/Bq3eII43.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"125-OF2ojFfDzBegXMIqOaJjt/lL8tU\"",
    "mtime": "2026-12-09T01:38:50.377Z",
    "size": 293,
    "path": "../public/_nuxt/Bq3eII43.js"
  },
  "/_nuxt/BqG67-EN.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1cc6-yuFH8bzqwEjQlSk39b71QByAiAU\"",
    "mtime": "2026-12-09T01:38:50.467Z",
    "size": 7366,
    "path": "../public/_nuxt/BqG67-EN.js"
  },
  "/_nuxt/BqG67-EN.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"b3e-zdLR9GsS0cc5wNDSH6GX/ofAAAM\"",
    "mtime": "2026-12-09T01:38:51.337Z",
    "size": 2878,
    "path": "../public/_nuxt/BqG67-EN.js.br"
  },
  "/_nuxt/BqG67-EN.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"c66-77N9DDoZKeyt0EiOu8P8bG+pCZ4\"",
    "mtime": "2026-12-09T01:38:51.337Z",
    "size": 3174,
    "path": "../public/_nuxt/BqG67-EN.js.gz"
  },
  "/_nuxt/BugLbgZi.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1950-w5ZPQ2gb77lUb6DuBnRSzbWbPWg\"",
    "mtime": "2026-12-09T01:38:50.377Z",
    "size": 6480,
    "path": "../public/_nuxt/BugLbgZi.js"
  },
  "/_nuxt/BugLbgZi.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"6ba-xHU8r8hfbnOJDoq2p3fHX2dEsO8\"",
    "mtime": "2026-12-09T01:38:51.337Z",
    "size": 1722,
    "path": "../public/_nuxt/BugLbgZi.js.br"
  },
  "/_nuxt/BugLbgZi.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"783-4luRVpxGk9h9yFk3xHvNqBwrLpQ\"",
    "mtime": "2026-12-09T01:38:51.337Z",
    "size": 1923,
    "path": "../public/_nuxt/BugLbgZi.js.gz"
  },
  "/_nuxt/BvoXZTbK.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1715-zICaQZ4IUsY3LnJeo0+YrAoiP7o\"",
    "mtime": "2026-12-09T01:38:50.377Z",
    "size": 5909,
    "path": "../public/_nuxt/BvoXZTbK.js"
  },
  "/_nuxt/BvoXZTbK.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"852-tIheWcHPJ2skEaFpF/h5lPEimBw\"",
    "mtime": "2026-12-09T01:38:51.347Z",
    "size": 2130,
    "path": "../public/_nuxt/BvoXZTbK.js.br"
  },
  "/_nuxt/BvoXZTbK.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"928-QvbLfgaOI6dQo5botfT5wgRSr0Q\"",
    "mtime": "2026-12-09T01:38:51.337Z",
    "size": 2344,
    "path": "../public/_nuxt/BvoXZTbK.js.gz"
  },
  "/_nuxt/Bwb11LOU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"52-neo1ClomofOHRoki/dMDo+vC8iQ\"",
    "mtime": "2026-12-09T01:38:50.377Z",
    "size": 82,
    "path": "../public/_nuxt/Bwb11LOU.js"
  },
  "/_nuxt/BwghQF6h.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"219-JMWi7Z7rkmMeVdKYv0VyczwsXfc\"",
    "mtime": "2026-12-09T01:38:50.377Z",
    "size": 537,
    "path": "../public/_nuxt/BwghQF6h.js"
  },
  "/_nuxt/BxPGjAmi.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1a52-m73D/f/x4/hr96ecT32joOtH7cg\"",
    "mtime": "2026-12-09T01:38:50.377Z",
    "size": 6738,
    "path": "../public/_nuxt/BxPGjAmi.js"
  },
  "/_nuxt/Bw_nP0Wv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"30a-xlbeVelWyEdAGP0VJbcMj82il2M\"",
    "mtime": "2026-12-09T01:38:50.437Z",
    "size": 778,
    "path": "../public/_nuxt/Bw_nP0Wv.js"
  },
  "/_nuxt/BxPGjAmi.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"951-sKWrYyaVn5HQJ0Vqk4se1aMd3lg\"",
    "mtime": "2026-12-09T01:38:51.387Z",
    "size": 2385,
    "path": "../public/_nuxt/BxPGjAmi.js.br"
  },
  "/_nuxt/BzdJctQY.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1be72-xIW0W9SYs49Wn9hQ80lS9m8+PzQ\"",
    "mtime": "2026-12-09T01:38:50.377Z",
    "size": 114290,
    "path": "../public/_nuxt/BzdJctQY.js"
  },
  "/_nuxt/BxPGjAmi.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"a4d-/Jvws/YkF22nyi/Vk2ktPmc7iy4\"",
    "mtime": "2026-12-09T01:38:51.387Z",
    "size": 2637,
    "path": "../public/_nuxt/BxPGjAmi.js.gz"
  },
  "/_nuxt/BzdJctQY.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"7be6-MInIKhyXqU6xNEtsk7a8BuII5EQ\"",
    "mtime": "2026-12-09T01:38:51.647Z",
    "size": 31718,
    "path": "../public/_nuxt/BzdJctQY.js.br"
  },
  "/_nuxt/C-1oKPM0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"13c-OEouKyZ+Io3U0dZ/WmkjP0B/Rt4\"",
    "mtime": "2026-12-09T01:38:50.377Z",
    "size": 316,
    "path": "../public/_nuxt/C-1oKPM0.js"
  },
  "/_nuxt/C-2cn0pA.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"4f31-SmQsnsFJ2vYSnHG/CKe9Kw/L8mE\"",
    "mtime": "2026-12-09T01:38:50.377Z",
    "size": 20273,
    "path": "../public/_nuxt/C-2cn0pA.js"
  },
  "/_nuxt/C-2cn0pA.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"dd3-wELEgaKptvt/iwy8sgt44EczUyo\"",
    "mtime": "2026-12-09T01:38:51.467Z",
    "size": 3539,
    "path": "../public/_nuxt/C-2cn0pA.js.br"
  },
  "/_nuxt/C-2cn0pA.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1015-Qa0NLuQv1MB0fOqvaWu/shZEu+o\"",
    "mtime": "2026-12-09T01:38:51.397Z",
    "size": 4117,
    "path": "../public/_nuxt/C-2cn0pA.js.gz"
  },
  "/_nuxt/C-EnA4nP.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"401-Fh/wUq82rxzvjS9mhRLhhtvkYdY\"",
    "mtime": "2026-12-09T01:38:50.377Z",
    "size": 1025,
    "path": "../public/_nuxt/C-EnA4nP.js"
  },
  "/_nuxt/BzdJctQY.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"8ce0-bYS7WcnNzczTYIIY0UjuAlhU2Ho\"",
    "mtime": "2026-12-09T01:38:51.467Z",
    "size": 36064,
    "path": "../public/_nuxt/BzdJctQY.js.gz"
  },
  "/_nuxt/C-EnA4nP.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"217-CIOMPm39GzreJTI5+BVRO/OppcA\"",
    "mtime": "2026-12-09T01:38:51.397Z",
    "size": 535,
    "path": "../public/_nuxt/C-EnA4nP.js.br"
  },
  "/_nuxt/C-EnA4nP.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"250-yY31WSewQuuNQmJG98roMiyrb7k\"",
    "mtime": "2026-12-09T01:38:51.397Z",
    "size": 592,
    "path": "../public/_nuxt/C-EnA4nP.js.gz"
  },
  "/_nuxt/C0lmPmmP.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"5a6-HFkyQB7KlTTuJQZ+IXva79S3jXo\"",
    "mtime": "2026-12-09T01:38:50.377Z",
    "size": 1446,
    "path": "../public/_nuxt/C0lmPmmP.js"
  },
  "/_nuxt/C0lmPmmP.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"274-jZ5eY2znAz4LlnetFyHAJL+zx+s\"",
    "mtime": "2026-12-09T01:38:51.467Z",
    "size": 628,
    "path": "../public/_nuxt/C0lmPmmP.js.br"
  },
  "/_nuxt/C0lmPmmP.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2d2-T+B4EAgH+D8vdCfrfYy0nHineuw\"",
    "mtime": "2026-12-09T01:38:51.467Z",
    "size": 722,
    "path": "../public/_nuxt/C0lmPmmP.js.gz"
  },
  "/_nuxt/C21ibrpB.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"b755-WGjmN4137XMwXWoKkw8fQEcXXbA\"",
    "mtime": "2026-12-09T01:38:50.477Z",
    "size": 46933,
    "path": "../public/_nuxt/C21ibrpB.js"
  },
  "/_nuxt/C21ibrpB.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1193-xIdRzeoCFPbmYeS22hDptwIU5dI\"",
    "mtime": "2026-12-09T01:38:51.487Z",
    "size": 4499,
    "path": "../public/_nuxt/C21ibrpB.js.br"
  },
  "/_nuxt/C21ibrpB.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1403-95KyxAZrvB4vwrymC8NvgnTS2gI\"",
    "mtime": "2026-12-09T01:38:51.467Z",
    "size": 5123,
    "path": "../public/_nuxt/C21ibrpB.js.gz"
  },
  "/_nuxt/C2feDuwW.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"7fc0-Ht6y35jSx6U59AuyjarBC6Cby5Q\"",
    "mtime": "2026-12-09T01:38:50.377Z",
    "size": 32704,
    "path": "../public/_nuxt/C2feDuwW.js"
  },
  "/_nuxt/C2feDuwW.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1208-+fkW6E+I3EY01px/CiRAZ4OhcQ4\"",
    "mtime": "2026-12-09T01:38:51.477Z",
    "size": 4616,
    "path": "../public/_nuxt/C2feDuwW.js.br"
  },
  "/_nuxt/C2feDuwW.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1442-EBdK5z5wjBBZUa+oZGkhgpYKvBI\"",
    "mtime": "2026-12-09T01:38:51.467Z",
    "size": 5186,
    "path": "../public/_nuxt/C2feDuwW.js.gz"
  },
  "/_nuxt/C6XMsXn_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"290-93AvCZGRo4oSTsr0nd/7H5BVXAs\"",
    "mtime": "2026-12-09T01:38:50.387Z",
    "size": 656,
    "path": "../public/_nuxt/C6XMsXn_.js"
  },
  "/_nuxt/C6qHWy8c.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"4c06-wejobOPW6zliPaGguX/n1DhfMI0\"",
    "mtime": "2026-12-09T01:38:51.737Z",
    "size": 19462,
    "path": "../public/_nuxt/C6qHWy8c.js.br"
  },
  "/_nuxt/C6qHWy8c.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"12d58-9f8/CTgo4J+ZjlNAnB9xDN/6IX0\"",
    "mtime": "2026-12-09T01:38:50.377Z",
    "size": 77144,
    "path": "../public/_nuxt/C6qHWy8c.js"
  },
  "/_nuxt/C6qHWy8c.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"557a-hZabF9gKd5GBegBwwyvJz2FZA8I\"",
    "mtime": "2026-12-09T01:38:51.597Z",
    "size": 21882,
    "path": "../public/_nuxt/C6qHWy8c.js.gz"
  },
  "/_nuxt/C72AwEeg.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"262-R91CyJfjBAIdHvLACZ4HG7T+M6g\"",
    "mtime": "2026-12-09T01:38:51.507Z",
    "size": 610,
    "path": "../public/_nuxt/C72AwEeg.js.br"
  },
  "/_nuxt/C72AwEeg.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"4b3-ljOcXTJjHQBPex8MgNAaXoVeySY\"",
    "mtime": "2026-12-09T01:38:50.377Z",
    "size": 1203,
    "path": "../public/_nuxt/C72AwEeg.js"
  },
  "/_nuxt/C72AwEeg.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2ab-EbMIonXPa9p6L9sCI7JaJXvYBLk\"",
    "mtime": "2026-12-09T01:38:51.507Z",
    "size": 683,
    "path": "../public/_nuxt/C72AwEeg.js.gz"
  },
  "/_nuxt/C8NjV2qN.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"238-ht0JM14hIe6qUROr/yi3NVAi0OM\"",
    "mtime": "2026-12-09T01:38:51.577Z",
    "size": 568,
    "path": "../public/_nuxt/C8NjV2qN.js.br"
  },
  "/_nuxt/C8NjV2qN.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"4b0-tkMiDHxzooZna6FUMVRPQtg0xUI\"",
    "mtime": "2026-12-09T01:38:50.537Z",
    "size": 1200,
    "path": "../public/_nuxt/C8NjV2qN.js"
  },
  "/_nuxt/C8NjV2qN.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"280-Gablh1oRnQYw4QlcsYEXlTzfabo\"",
    "mtime": "2026-12-09T01:38:51.577Z",
    "size": 640,
    "path": "../public/_nuxt/C8NjV2qN.js.gz"
  },
  "/_nuxt/C9xEEBD8.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1fa8-+fQGQ9V2dL8JFBMqq2A3S274RNA\"",
    "mtime": "2026-12-09T01:38:50.397Z",
    "size": 8104,
    "path": "../public/_nuxt/C9xEEBD8.js"
  },
  "/_nuxt/C9xEEBD8.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"c09-hNfK14yMIM07EYjY/5dnxnT7jMc\"",
    "mtime": "2026-12-09T01:38:51.577Z",
    "size": 3081,
    "path": "../public/_nuxt/C9xEEBD8.js.br"
  },
  "/_nuxt/C9xEEBD8.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"d79-kCgvX6yKiYzxu6vW5vjszx4PWXE\"",
    "mtime": "2026-12-09T01:38:51.577Z",
    "size": 3449,
    "path": "../public/_nuxt/C9xEEBD8.js.gz"
  },
  "/_nuxt/CCbfbj3b.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2f7-rBcPFId/LHwMbGfCVxQGhy9G/Vo\"",
    "mtime": "2026-12-09T01:38:50.407Z",
    "size": 759,
    "path": "../public/_nuxt/CCbfbj3b.js"
  },
  "/_nuxt/CDF5165v.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"8921-5WMYIOHz0lFHJ2IjDPOI8nnyyJA\"",
    "mtime": "2026-12-09T01:38:50.407Z",
    "size": 35105,
    "path": "../public/_nuxt/CDF5165v.js"
  },
  "/_nuxt/CDF5165v.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2b33-LSaboOmldxg2LBjJnG+MoZYAICk\"",
    "mtime": "2026-12-09T01:38:51.597Z",
    "size": 11059,
    "path": "../public/_nuxt/CDF5165v.js.br"
  },
  "/_nuxt/CDF5165v.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3299-omOjaE2h+tdXyGg/4GC1cSZaE+Q\"",
    "mtime": "2026-12-09T01:38:51.597Z",
    "size": 12953,
    "path": "../public/_nuxt/CDF5165v.js.gz"
  },
  "/_nuxt/CDhEqmCD.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"251f-ZREvNSb2G+Vgy2i+OtZ79307+zE\"",
    "mtime": "2026-12-09T01:38:50.557Z",
    "size": 9503,
    "path": "../public/_nuxt/CDhEqmCD.js"
  },
  "/_nuxt/CDhEqmCD.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"b53-7LMPJSobfa9PkhD9+TsDBbwiYxQ\"",
    "mtime": "2026-12-09T01:38:51.597Z",
    "size": 2899,
    "path": "../public/_nuxt/CDhEqmCD.js.br"
  },
  "/_nuxt/CEO9A4QH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a4-+c9rm9cCNoIG7IGIpYkxTLGuOKM\"",
    "mtime": "2026-12-09T01:38:50.547Z",
    "size": 164,
    "path": "../public/_nuxt/CEO9A4QH.js"
  },
  "/_nuxt/CF2UDnsJ.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"58e6-1eQMxNK2MK0V2LdEylts8r74YI4\"",
    "mtime": "2026-12-09T01:38:50.387Z",
    "size": 22758,
    "path": "../public/_nuxt/CF2UDnsJ.js"
  },
  "/_nuxt/CF2UDnsJ.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1900-dLt2vgprAwkgSqdZQbU6yYgu+hM\"",
    "mtime": "2026-12-09T01:38:51.647Z",
    "size": 6400,
    "path": "../public/_nuxt/CF2UDnsJ.js.br"
  },
  "/_nuxt/CF2UDnsJ.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1c13-XqGrBZFBpRVYuESp4qAlidU8Ynk\"",
    "mtime": "2026-12-09T01:38:51.627Z",
    "size": 7187,
    "path": "../public/_nuxt/CF2UDnsJ.js.gz"
  },
  "/_nuxt/CGkR09lG.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"a82-7pb11sk0l4AcFJr610dtBxSon0Y\"",
    "mtime": "2026-12-09T01:38:51.627Z",
    "size": 2690,
    "path": "../public/_nuxt/CGkR09lG.js.br"
  },
  "/_nuxt/CGkR09lG.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"bbc-hFfiEqyZ2GOwAOOAv5Zg2XZEGGU\"",
    "mtime": "2026-12-09T01:38:51.627Z",
    "size": 3004,
    "path": "../public/_nuxt/CGkR09lG.js.gz"
  },
  "/_nuxt/CGkR09lG.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1f5b-geEAcgB9W5dYqKjT5kWo8QNenik\"",
    "mtime": "2026-12-09T01:38:50.487Z",
    "size": 8027,
    "path": "../public/_nuxt/CGkR09lG.js"
  },
  "/_nuxt/CDhEqmCD.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"ccf-kN2AVFK+ZQgREo48r9/ZyFa3V0w\"",
    "mtime": "2026-12-09T01:38:51.597Z",
    "size": 3279,
    "path": "../public/_nuxt/CDhEqmCD.js.gz"
  },
  "/_nuxt/CJF-PXPX.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"760-W115urB7qcQMjiQkiW9RFsG2VqI\"",
    "mtime": "2026-12-09T01:38:50.387Z",
    "size": 1888,
    "path": "../public/_nuxt/CJF-PXPX.js"
  },
  "/_nuxt/CJF-PXPX.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"364-fuEttTmoiF1VLbyvuUcLdaf2N3o\"",
    "mtime": "2026-12-09T01:38:51.647Z",
    "size": 868,
    "path": "../public/_nuxt/CJF-PXPX.js.gz"
  },
  "/_nuxt/CJSUfyDl.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"cdff-FOQ8bCaGRqEN3QJzHzvC1k+b/60\"",
    "mtime": "2026-12-09T01:38:50.387Z",
    "size": 52735,
    "path": "../public/_nuxt/CJSUfyDl.js"
  },
  "/_nuxt/CJF-PXPX.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2e5-zMfjet+F8kFwm7H7uNaBPn1Wjws\"",
    "mtime": "2026-12-09T01:38:51.647Z",
    "size": 741,
    "path": "../public/_nuxt/CJF-PXPX.js.br"
  },
  "/_nuxt/CJSUfyDl.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"3b29-csPefq0qsk6+pn4Bb6gKhdS6vz4\"",
    "mtime": "2026-12-09T01:38:51.737Z",
    "size": 15145,
    "path": "../public/_nuxt/CJSUfyDl.js.br"
  },
  "/_nuxt/CKpmei7_.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"bf74-nWytiJXKLiHdKHh5tgh1YEG4ejM\"",
    "mtime": "2026-12-09T01:38:50.387Z",
    "size": 49012,
    "path": "../public/_nuxt/CKpmei7_.js"
  },
  "/_nuxt/CJSUfyDl.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"417b-Hy+W/GBfDfX6XHo4dtrpLmioi9c\"",
    "mtime": "2026-12-09T01:38:51.737Z",
    "size": 16763,
    "path": "../public/_nuxt/CJSUfyDl.js.gz"
  },
  "/_nuxt/CKpmei7_.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4707-Ms416bsUmsNrSzOqnKsrLI99IG8\"",
    "mtime": "2026-12-09T01:38:51.737Z",
    "size": 18183,
    "path": "../public/_nuxt/CKpmei7_.js.gz"
  },
  "/_nuxt/CLZFmDDT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3b0-or4N/bnLT5TCutXDVUZ0zntvFT8\"",
    "mtime": "2026-12-09T01:38:50.387Z",
    "size": 944,
    "path": "../public/_nuxt/CLZFmDDT.js"
  },
  "/_nuxt/CKpmei7_.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"3f9c-3RAicl0wZf1V3m3/w0PwIivFNn8\"",
    "mtime": "2026-12-09T01:38:51.767Z",
    "size": 16284,
    "path": "../public/_nuxt/CKpmei7_.js.br"
  },
  "/_nuxt/CLaeLcyj.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"292e-pgALS2RJWDekdXaHAhv/RnpmsKc\"",
    "mtime": "2026-12-09T01:38:51.767Z",
    "size": 10542,
    "path": "../public/_nuxt/CLaeLcyj.js.br"
  },
  "/_nuxt/CLaeLcyj.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"dff8-p2K/7cnvoTCCEDjLoctKNwOZ7oA\"",
    "mtime": "2026-12-09T01:38:50.387Z",
    "size": 57336,
    "path": "../public/_nuxt/CLaeLcyj.js"
  },
  "/_nuxt/CLaeLcyj.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2d9c-sAwnHtLAUjw9npRhr/Wlw45CYFs\"",
    "mtime": "2026-12-09T01:38:51.737Z",
    "size": 11676,
    "path": "../public/_nuxt/CLaeLcyj.js.gz"
  },
  "/_nuxt/CN41WV3O.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"27bb5-OfcdoFgx3S+p3jZA1P2OIeh99Zc\"",
    "mtime": "2026-12-09T01:38:50.397Z",
    "size": 162741,
    "path": "../public/_nuxt/CN41WV3O.js"
  },
  "/_nuxt/CN41WV3O.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"9d3e-iI0uOxkkp42G3BF4MjK4kBiTgBY\"",
    "mtime": "2026-12-09T01:38:52.107Z",
    "size": 40254,
    "path": "../public/_nuxt/CN41WV3O.js.br"
  },
  "/_nuxt/CN41WV3O.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"baae-7T3yS6MW4i2tppfXwro3J63jZpc\"",
    "mtime": "2026-12-09T01:38:51.767Z",
    "size": 47790,
    "path": "../public/_nuxt/CN41WV3O.js.gz"
  },
  "/_nuxt/CNMJZMKo.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"2029-fKX5ZdGG5M1ybCnIUZXE/aQ7qhg\"",
    "mtime": "2026-12-09T01:38:50.387Z",
    "size": 8233,
    "path": "../public/_nuxt/CNMJZMKo.js"
  },
  "/_nuxt/CNMJZMKo.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"ab1-u6uwJWq8yjg5S7exn0SYQphL9pY\"",
    "mtime": "2026-12-09T01:38:51.767Z",
    "size": 2737,
    "path": "../public/_nuxt/CNMJZMKo.js.br"
  },
  "/_nuxt/CNMJZMKo.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"be4-pLprGH9zuDSCY5ocLnE8ubDPtkA\"",
    "mtime": "2026-12-09T01:38:51.767Z",
    "size": 3044,
    "path": "../public/_nuxt/CNMJZMKo.js.gz"
  },
  "/_nuxt/CQTLRGnN.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"df58-FrGsrbrDYi3WIHKymQWwk47PW+w\"",
    "mtime": "2026-12-09T01:38:50.387Z",
    "size": 57176,
    "path": "../public/_nuxt/CQTLRGnN.js"
  },
  "/_nuxt/CQTLRGnN.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"39d6-+OUTwlXgOk6NX7QW3xTi+1mYjo4\"",
    "mtime": "2026-12-09T01:38:51.877Z",
    "size": 14806,
    "path": "../public/_nuxt/CQTLRGnN.js.br"
  },
  "/_nuxt/CQp5C2HF.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"4c3-SrrfXO2U6r5QNTz130KSuNxgOfc\"",
    "mtime": "2026-12-09T01:38:50.387Z",
    "size": 1219,
    "path": "../public/_nuxt/CQp5C2HF.js"
  },
  "/_nuxt/CQp5C2HF.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"21c-Oc9RS6eMfo4vd4WHl0oaF4svpPE\"",
    "mtime": "2026-12-09T01:38:51.767Z",
    "size": 540,
    "path": "../public/_nuxt/CQp5C2HF.js.br"
  },
  "/_nuxt/CQp5C2HF.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"253-v3OK8TkJFe+sHNLazKQJ7fsq3E8\"",
    "mtime": "2026-12-09T01:38:51.767Z",
    "size": 595,
    "path": "../public/_nuxt/CQp5C2HF.js.gz"
  },
  "/_nuxt/CQuv2QL8.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"3b5-7Zh5oxicPzyWHby6RQ8q6OGgkgU\"",
    "mtime": "2026-12-09T01:38:51.787Z",
    "size": 949,
    "path": "../public/_nuxt/CQuv2QL8.js.br"
  },
  "/_nuxt/CQuv2QL8.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"418-tNY+CMPuMkb4Z5tIvzCmxn+Q3pw\"",
    "mtime": "2026-12-09T01:38:51.767Z",
    "size": 1048,
    "path": "../public/_nuxt/CQuv2QL8.js.gz"
  },
  "/_nuxt/CQuv2QL8.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"88d-mVXore4jfFllUw2ISw7l4Hh7mZQ\"",
    "mtime": "2026-12-09T01:38:50.387Z",
    "size": 2189,
    "path": "../public/_nuxt/CQuv2QL8.js"
  },
  "/_nuxt/CQTLRGnN.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"40c8-fxNeANQxDAFutfBsEVQ3VT2qR70\"",
    "mtime": "2026-12-09T01:38:51.767Z",
    "size": 16584,
    "path": "../public/_nuxt/CQTLRGnN.js.gz"
  },
  "/_nuxt/CRs1YJs4.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"260b-5vIj2IGgKpE9Ff1B4mwo3dPdNjs\"",
    "mtime": "2026-12-09T01:38:50.387Z",
    "size": 9739,
    "path": "../public/_nuxt/CRs1YJs4.js"
  },
  "/_nuxt/CRs1YJs4.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"cbe-va7AogdUyk9Sk0PWx1/7yaglMBw\"",
    "mtime": "2026-12-09T01:38:51.807Z",
    "size": 3262,
    "path": "../public/_nuxt/CRs1YJs4.js.br"
  },
  "/_nuxt/CRs1YJs4.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"e18-6IL3kZJSEAk4ZBm/0BrbPZ2P4Sw\"",
    "mtime": "2026-12-09T01:38:51.787Z",
    "size": 3608,
    "path": "../public/_nuxt/CRs1YJs4.js.gz"
  },
  "/_nuxt/CSYkG6Ax.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"3f6c-drb/4vEC7ZF5G9LdFgHg7M817HI\"",
    "mtime": "2026-12-09T01:38:50.387Z",
    "size": 16236,
    "path": "../public/_nuxt/CSYkG6Ax.js"
  },
  "/_nuxt/CSYkG6Ax.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"13dc-7II7Akf8YP6TEbphshYPikP9Ihg\"",
    "mtime": "2026-12-09T01:38:51.837Z",
    "size": 5084,
    "path": "../public/_nuxt/CSYkG6Ax.js.br"
  },
  "/_nuxt/CTiXvoBV.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"99dd-0zCFFYHHxUSusYouicd//a+/IPo\"",
    "mtime": "2026-12-09T01:38:50.387Z",
    "size": 39389,
    "path": "../public/_nuxt/CTiXvoBV.js"
  },
  "/_nuxt/CTiXvoBV.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2b7e-ZUxj3V/4MMjl2PCeUEC8fPS9His\"",
    "mtime": "2026-12-09T01:38:51.877Z",
    "size": 11134,
    "path": "../public/_nuxt/CTiXvoBV.js.br"
  },
  "/_nuxt/CTiXvoBV.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"30fa-2CdNg/eq14PI3vF2cD/BjqdPsqk\"",
    "mtime": "2026-12-09T01:38:51.837Z",
    "size": 12538,
    "path": "../public/_nuxt/CTiXvoBV.js.gz"
  },
  "/_nuxt/CUG2PJWh.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"aa8-/hI4H0vid2icmr6YU7bl8Sny0FQ\"",
    "mtime": "2026-12-09T01:38:50.387Z",
    "size": 2728,
    "path": "../public/_nuxt/CUG2PJWh.js"
  },
  "/_nuxt/CUG2PJWh.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"464-xiHIXylgeGpSw23zf3iDBm05eO4\"",
    "mtime": "2026-12-09T01:38:51.877Z",
    "size": 1124,
    "path": "../public/_nuxt/CUG2PJWh.js.br"
  },
  "/_nuxt/CSYkG6Ax.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1628-yN8ExKTYm19rmqaPGYsTY48bClM\"",
    "mtime": "2026-12-09T01:38:51.807Z",
    "size": 5672,
    "path": "../public/_nuxt/CSYkG6Ax.js.gz"
  },
  "/_nuxt/CUG2PJWh.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4df-EoALv8Vbt3baTCVaf1Pypvct8mM\"",
    "mtime": "2026-12-09T01:38:51.877Z",
    "size": 1247,
    "path": "../public/_nuxt/CUG2PJWh.js.gz"
  },
  "/_nuxt/CUlY3z37.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"346e-G/+aOzqLiIkE2HmNbIfRDYekvjE\"",
    "mtime": "2026-12-09T01:38:51.937Z",
    "size": 13422,
    "path": "../public/_nuxt/CUlY3z37.js.br"
  },
  "/_nuxt/CUlY3z37.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"b81b-o677H9Nj1+HgLGk8siYwlUMFUHY\"",
    "mtime": "2026-12-09T01:38:50.397Z",
    "size": 47131,
    "path": "../public/_nuxt/CUlY3z37.js"
  },
  "/_nuxt/CUlY3z37.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3a77-iHnjAsQRKKlQ2uhRz/Y71TmW4xg\"",
    "mtime": "2026-12-09T01:38:51.877Z",
    "size": 14967,
    "path": "../public/_nuxt/CUlY3z37.js.gz"
  },
  "/_nuxt/CVwnuGc3.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1a82-04lfzKqr4odShquVz/3b8ikjaoI\"",
    "mtime": "2026-12-09T01:38:51.877Z",
    "size": 6786,
    "path": "../public/_nuxt/CVwnuGc3.js.gz"
  },
  "/_nuxt/CVwnuGc3.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"17ce-as4kSjUJ8OjMwKkWRH2BjJdYq4k\"",
    "mtime": "2026-12-09T01:38:51.877Z",
    "size": 6094,
    "path": "../public/_nuxt/CVwnuGc3.js.br"
  },
  "/_nuxt/CVwnuGc3.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"4a96-obmtx499ALEfsrz9HCmUoS9dnlo\"",
    "mtime": "2026-12-09T01:38:50.387Z",
    "size": 19094,
    "path": "../public/_nuxt/CVwnuGc3.js"
  },
  "/_nuxt/CW2mAFi9.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1db4-CQUBWaKPepGBQJ+uheWxvJg962Q\"",
    "mtime": "2026-12-09T01:38:50.387Z",
    "size": 7604,
    "path": "../public/_nuxt/CW2mAFi9.js"
  },
  "/_nuxt/CW2mAFi9.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"b94-6YRebpOHmc6h2xtjqMxLvCtgqzU\"",
    "mtime": "2026-12-09T01:38:51.877Z",
    "size": 2964,
    "path": "../public/_nuxt/CW2mAFi9.js.gz"
  },
  "/_nuxt/CW2mAFi9.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"a85-5jtkvhvOeQc9Iw2nkAvK08fD+Hk\"",
    "mtime": "2026-12-09T01:38:51.937Z",
    "size": 2693,
    "path": "../public/_nuxt/CW2mAFi9.js.br"
  },
  "/_nuxt/C_eVE69v.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3dd-aTLCwiGEZcos5ikFkO3NyaX3Mqc\"",
    "mtime": "2026-12-09T01:38:50.397Z",
    "size": 989,
    "path": "../public/_nuxt/C_eVE69v.js"
  },
  "/_nuxt/CbeZBdXW.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"bc3-m0V7cfaoACb80Z6tuU0EtABjrsA\"",
    "mtime": "2026-12-09T01:38:50.397Z",
    "size": 3011,
    "path": "../public/_nuxt/CbeZBdXW.js"
  },
  "/_nuxt/CbeZBdXW.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"53e-PZRKVn4AsgrZtE8eQqIT8LmczJA\"",
    "mtime": "2026-12-09T01:38:51.887Z",
    "size": 1342,
    "path": "../public/_nuxt/CbeZBdXW.js.br"
  },
  "/_nuxt/CbeZBdXW.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"5c7-CzdCvfoENNPvOP3vg+QL7w8EfOg\"",
    "mtime": "2026-12-09T01:38:51.887Z",
    "size": 1479,
    "path": "../public/_nuxt/CbeZBdXW.js.gz"
  },
  "/_nuxt/CeFlDeAU.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"217d3-6rLWVEL/bkUizypimBmqLbSHN+o\"",
    "mtime": "2026-12-09T01:38:50.397Z",
    "size": 137171,
    "path": "../public/_nuxt/CeFlDeAU.js"
  },
  "/_nuxt/CdAg6yFF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"37a-V77AR0+XvpqGdTRMbyRjVydI8yY\"",
    "mtime": "2026-12-09T01:38:50.397Z",
    "size": 890,
    "path": "../public/_nuxt/CdAg6yFF.js"
  },
  "/_nuxt/CeFlDeAU.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"bcac-9tKe5gLhF48VvWfij4/03kDoLVQ\"",
    "mtime": "2026-12-09T01:38:51.977Z",
    "size": 48300,
    "path": "../public/_nuxt/CeFlDeAU.js.gz"
  },
  "/_nuxt/CeHG0Uui.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"bfd9-6f0J5tnylvAMCk5KHvivUrNDhd0\"",
    "mtime": "2026-12-09T01:38:50.397Z",
    "size": 49113,
    "path": "../public/_nuxt/CeHG0Uui.js"
  },
  "/_nuxt/CeHG0Uui.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"29b3-SY1+tEwsfqtur3kRt8T/euvFcsY\"",
    "mtime": "2026-12-09T01:38:51.987Z",
    "size": 10675,
    "path": "../public/_nuxt/CeHG0Uui.js.br"
  },
  "/_nuxt/CeHG0Uui.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2e6b-1eJ/EfHT5g4VAbrAGnVo9roInz0\"",
    "mtime": "2026-12-09T01:38:51.937Z",
    "size": 11883,
    "path": "../public/_nuxt/CeHG0Uui.js.gz"
  },
  "/_nuxt/CexV5HXS.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1d8f-hJylkUAik/JBFOnonUJ1L0Wk2as\"",
    "mtime": "2026-12-09T01:38:50.397Z",
    "size": 7567,
    "path": "../public/_nuxt/CexV5HXS.js"
  },
  "/_nuxt/CexV5HXS.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"c6e-T86efk9/WeBpNWrlPcis9PbhGMw\"",
    "mtime": "2026-12-09T01:38:51.967Z",
    "size": 3182,
    "path": "../public/_nuxt/CexV5HXS.js.br"
  },
  "/_nuxt/CexV5HXS.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"dc0-jEUmwZnn20ia6k0DpYnBJwS5/5M\"",
    "mtime": "2026-12-09T01:38:51.967Z",
    "size": 3520,
    "path": "../public/_nuxt/CexV5HXS.js.gz"
  },
  "/_nuxt/CeFlDeAU.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"a64c-xG3D43iwlbJ1tmgkvAxx1spqNAI\"",
    "mtime": "2026-12-09T01:38:52.257Z",
    "size": 42572,
    "path": "../public/_nuxt/CeFlDeAU.js.br"
  },
  "/_nuxt/CfjqHz3k.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"995-Si6VmG9TQjBqvYIQTnoK3qYyV8g\"",
    "mtime": "2026-12-09T01:38:50.407Z",
    "size": 2453,
    "path": "../public/_nuxt/CfjqHz3k.js"
  },
  "/_nuxt/CfjqHz3k.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"383-Kuy5b0Ell5WQ93GXQoXA5Plxy+k\"",
    "mtime": "2026-12-09T01:38:51.967Z",
    "size": 899,
    "path": "../public/_nuxt/CfjqHz3k.js.br"
  },
  "/_nuxt/Chart.C6lEgXpu.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"4a-S2Vz66PvOl8j369wZDQq/fmnx8c\"",
    "mtime": "2026-12-09T01:38:50.397Z",
    "size": 74,
    "path": "../public/_nuxt/Chart.C6lEgXpu.css"
  },
  "/_nuxt/CfjqHz3k.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3ec-gQe6ExGQpd7XZMqMFnWXs9rxxBM\"",
    "mtime": "2026-12-09T01:38:51.967Z",
    "size": 1004,
    "path": "../public/_nuxt/CfjqHz3k.js.gz"
  },
  "/_nuxt/ChhWQjJx.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"3619-xvKBMbxWN86+9NZp9SA4zEL8kFc\"",
    "mtime": "2026-12-09T01:38:50.407Z",
    "size": 13849,
    "path": "../public/_nuxt/ChhWQjJx.js"
  },
  "/_nuxt/ChhWQjJx.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"108e-GuFLR65Sytd8k8dmtlHauEoceEs\"",
    "mtime": "2026-12-09T01:38:51.967Z",
    "size": 4238,
    "path": "../public/_nuxt/ChhWQjJx.js.br"
  },
  "/_nuxt/ChhWQjJx.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1296-2OeA+26mTIZ40gfGxxlPyb+7BwA\"",
    "mtime": "2026-12-09T01:38:51.967Z",
    "size": 4758,
    "path": "../public/_nuxt/ChhWQjJx.js.gz"
  },
  "/_nuxt/Cm1d027I.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"99-icgx6NLS2hB9Ki3Lrq+KVqrCvS0\"",
    "mtime": "2026-12-09T01:38:50.397Z",
    "size": 153,
    "path": "../public/_nuxt/Cm1d027I.js"
  },
  "/_nuxt/CollectionItem.nXhYN_PB.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"350-UfE03ZsEJiejD5yxJ5+cZvRrde0\"",
    "mtime": "2026-12-09T01:38:50.397Z",
    "size": 848,
    "path": "../public/_nuxt/CollectionItem.nXhYN_PB.css"
  },
  "/_nuxt/CollectionPagination.CNMLSQ1H.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"69-GZyAZg8dV2ywj0sQygD7p2RBLpw\"",
    "mtime": "2026-12-09T01:38:50.407Z",
    "size": 105,
    "path": "../public/_nuxt/CollectionPagination.CNMLSQ1H.css"
  },
  "/_nuxt/CpbcfDth.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"668-h8l/kDaeAVyPVJnVqIEblmRvKH0\"",
    "mtime": "2026-12-09T01:38:50.397Z",
    "size": 1640,
    "path": "../public/_nuxt/CpbcfDth.js"
  },
  "/_nuxt/CpbcfDth.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1d4-hN29QtvELqKo2qq0X1jis1tlnLk\"",
    "mtime": "2026-12-09T01:38:52.077Z",
    "size": 468,
    "path": "../public/_nuxt/CpbcfDth.js.br"
  },
  "/_nuxt/CpbcfDth.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"233-x+ZRIyyJucBGCnN1DtngFi3LvpU\"",
    "mtime": "2026-12-09T01:38:52.077Z",
    "size": 563,
    "path": "../public/_nuxt/CpbcfDth.js.gz"
  },
  "/_nuxt/CpgOAg47.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"6ea-c5NRRrU5smqg5Zz0lxOSv0iPCHo\"",
    "mtime": "2026-12-09T01:38:52.087Z",
    "size": 1770,
    "path": "../public/_nuxt/CpgOAg47.js.br"
  },
  "/_nuxt/CpgOAg47.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"7b6-MLMw+bzirh1rneeejlLLl9ZTUik\"",
    "mtime": "2026-12-09T01:38:52.077Z",
    "size": 1974,
    "path": "../public/_nuxt/CpgOAg47.js.gz"
  },
  "/_nuxt/CpgOAg47.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"128f-5P0rDT+IK0T6mqPEkyiTTNSWVkk\"",
    "mtime": "2026-12-09T01:38:50.497Z",
    "size": 4751,
    "path": "../public/_nuxt/CpgOAg47.js"
  },
  "/_nuxt/Cq1Omhps.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1e0d1-RSiHgSsi+f3IbKeRILaD2FPjjj0\"",
    "mtime": "2026-12-09T01:38:50.547Z",
    "size": 123089,
    "path": "../public/_nuxt/Cq1Omhps.js"
  },
  "/_nuxt/Cq1Omhps.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"3949-n2FLJ+gZDgaV/7AIlS06mXH/T7M\"",
    "mtime": "2026-12-09T01:38:52.177Z",
    "size": 14665,
    "path": "../public/_nuxt/Cq1Omhps.js.br"
  },
  "/_nuxt/Cq1Omhps.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4436-mkNEAiTLXZI85Uco8KaoixKPb4M\"",
    "mtime": "2026-12-09T01:38:52.087Z",
    "size": 17462,
    "path": "../public/_nuxt/Cq1Omhps.js.gz"
  },
  "/_nuxt/CuKn45cJ.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"903a-fzCEv0nb7mdIDDAC3DogEBgeMuM\"",
    "mtime": "2026-12-09T01:38:50.407Z",
    "size": 36922,
    "path": "../public/_nuxt/CuKn45cJ.js"
  },
  "/_nuxt/CuKn45cJ.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3552-IrVCudunpkIEl1RCuVryZIIvhwM\"",
    "mtime": "2026-12-09T01:38:52.087Z",
    "size": 13650,
    "path": "../public/_nuxt/CuKn45cJ.js.gz"
  },
  "/_nuxt/CuTvsRuZ.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1021-CYD76BcQWpFzrQascvXfV16OwAc\"",
    "mtime": "2026-12-09T01:38:50.407Z",
    "size": 4129,
    "path": "../public/_nuxt/CuTvsRuZ.js"
  },
  "/_nuxt/CuKn45cJ.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"308b-I2FjDtGesQQkg/yFZU/men5zqzM\"",
    "mtime": "2026-12-09T01:38:52.087Z",
    "size": 12427,
    "path": "../public/_nuxt/CuKn45cJ.js.br"
  },
  "/_nuxt/CuTvsRuZ.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"6f5-v2HYBLZcv8TtIVGG+SXtTYh4lSg\"",
    "mtime": "2026-12-09T01:38:52.087Z",
    "size": 1781,
    "path": "../public/_nuxt/CuTvsRuZ.js.br"
  },
  "/_nuxt/CuTvsRuZ.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"7ac-Y3803QKYmkRAL3+mYiJK/Rb4WVk\"",
    "mtime": "2026-12-09T01:38:52.087Z",
    "size": 1964,
    "path": "../public/_nuxt/CuTvsRuZ.js.gz"
  },
  "/_nuxt/CuscEugr.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"8b5-EXDfkakAdoKxEjXjlCdSK0Ix+ak\"",
    "mtime": "2026-12-09T01:38:50.407Z",
    "size": 2229,
    "path": "../public/_nuxt/CuscEugr.js"
  },
  "/_nuxt/CuscEugr.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"352-biSfH7jSkXwRjUD0sz3hyvoLXHc\"",
    "mtime": "2026-12-09T01:38:52.087Z",
    "size": 850,
    "path": "../public/_nuxt/CuscEugr.js.br"
  },
  "/_nuxt/CuscEugr.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3a5-3d4pkr4eErAMTZtr9x0GR9v+IJY\"",
    "mtime": "2026-12-09T01:38:52.087Z",
    "size": 933,
    "path": "../public/_nuxt/CuscEugr.js.gz"
  },
  "/_nuxt/CwHE8n3v.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"297d-7e8KBnKzCN+WBoMv/5DPcZ/9PXI\"",
    "mtime": "2026-12-09T01:38:50.407Z",
    "size": 10621,
    "path": "../public/_nuxt/CwHE8n3v.js"
  },
  "/_nuxt/CwHE8n3v.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"804-34LLjv92+bTI7a236p3zvz1baxw\"",
    "mtime": "2026-12-09T01:38:52.107Z",
    "size": 2052,
    "path": "../public/_nuxt/CwHE8n3v.js.br"
  },
  "/_nuxt/CwHE8n3v.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"918-QfhJtsgcyByHtWSrZMrdU1YUBpI\"",
    "mtime": "2026-12-09T01:38:52.087Z",
    "size": 2328,
    "path": "../public/_nuxt/CwHE8n3v.js.gz"
  },
  "/_nuxt/CwtFeyIB.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"cf3a-jor6YgCwYy30vgMBvSHvRuCGHUA\"",
    "mtime": "2026-12-09T01:38:50.407Z",
    "size": 53050,
    "path": "../public/_nuxt/CwtFeyIB.js"
  },
  "/_nuxt/CwtFeyIB.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"4263-XfhetA+OEq9yecaRQ1M29+nX7mk\"",
    "mtime": "2026-12-09T01:38:52.227Z",
    "size": 16995,
    "path": "../public/_nuxt/CwtFeyIB.js.br"
  },
  "/_nuxt/CwtFeyIB.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4a35-2g7tFJKuK1oWrJel3yqv+2q7q6k\"",
    "mtime": "2026-12-09T01:38:52.167Z",
    "size": 18997,
    "path": "../public/_nuxt/CwtFeyIB.js.gz"
  },
  "/_nuxt/Cy4zwXeh.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"ef6-K0lUohVXdfIrp0vOzJmlyOJN+Yc\"",
    "mtime": "2026-12-09T01:38:52.177Z",
    "size": 3830,
    "path": "../public/_nuxt/Cy4zwXeh.js.br"
  },
  "/_nuxt/Cy4zwXeh.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"108f-IrPVm/2/zERRQT9/ML3o+DfqKBs\"",
    "mtime": "2026-12-09T01:38:52.177Z",
    "size": 4239,
    "path": "../public/_nuxt/Cy4zwXeh.js.gz"
  },
  "/_nuxt/Cy4zwXeh.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"6ac3-Z0zPn+5gAypPcSH9XHk9BY3Rgho\"",
    "mtime": "2026-12-09T01:38:50.407Z",
    "size": 27331,
    "path": "../public/_nuxt/Cy4zwXeh.js"
  },
  "/_nuxt/Cz5OgZN5.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"64f-4Sa3gz+cOKFZN1LrZuJXbN9M/6g\"",
    "mtime": "2026-12-09T01:38:50.407Z",
    "size": 1615,
    "path": "../public/_nuxt/Cz5OgZN5.js"
  },
  "/_nuxt/Cz5OgZN5.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"285-J9SkWewIxoza8hwJikNhKwdLAEM\"",
    "mtime": "2026-12-09T01:38:52.177Z",
    "size": 645,
    "path": "../public/_nuxt/Cz5OgZN5.js.br"
  },
  "/_nuxt/Cz5OgZN5.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2e9-3yakxsshc/dYJNERoBWJr+q6pUU\"",
    "mtime": "2026-12-09T01:38:52.177Z",
    "size": 745,
    "path": "../public/_nuxt/Cz5OgZN5.js.gz"
  },
  "/_nuxt/D-_-uMSc.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"c98-a5Ebw2YrRqu1NIFmDeZqsTX43xI\"",
    "mtime": "2026-12-09T01:38:50.457Z",
    "size": 3224,
    "path": "../public/_nuxt/D-_-uMSc.js"
  },
  "/_nuxt/D-_-uMSc.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"35b-PgCfRd+bLU4RcblJm8I6zfcy3aw\"",
    "mtime": "2026-12-09T01:38:52.177Z",
    "size": 859,
    "path": "../public/_nuxt/D-_-uMSc.js.gz"
  },
  "/_nuxt/D0cSt3EU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"17a-OXAFghY6bPuTLK+zPn24SDOfDaY\"",
    "mtime": "2026-12-09T01:38:50.407Z",
    "size": 378,
    "path": "../public/_nuxt/D0cSt3EU.js"
  },
  "/_nuxt/D-_-uMSc.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2d4-GY2/LrgukYVs/CbB/2H2BKlCidk\"",
    "mtime": "2026-12-09T01:38:52.177Z",
    "size": 724,
    "path": "../public/_nuxt/D-_-uMSc.js.br"
  },
  "/_nuxt/D4gacSc1.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"ab42-pDMd/61r/FJvGL1RW54oLFBCJyI\"",
    "mtime": "2026-12-09T01:38:50.417Z",
    "size": 43842,
    "path": "../public/_nuxt/D4gacSc1.js"
  },
  "/_nuxt/D4gacSc1.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3a21-zR/MIdMTAQD21it8/VbY1DpIOL4\"",
    "mtime": "2026-12-09T01:38:52.207Z",
    "size": 14881,
    "path": "../public/_nuxt/D4gacSc1.js.gz"
  },
  "/_nuxt/D4gacSc1.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"33b5-5l+FlGFlzRw/XmfrDsntFiSISQE\"",
    "mtime": "2026-12-09T01:38:52.257Z",
    "size": 13237,
    "path": "../public/_nuxt/D4gacSc1.js.br"
  },
  "/_nuxt/D7hwUGkb.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2efe-0K0DQTue9VyIlxvUmAI2uJTLfrA\"",
    "mtime": "2026-12-09T01:38:52.417Z",
    "size": 12030,
    "path": "../public/_nuxt/D7hwUGkb.js.br"
  },
  "/_nuxt/D7hwUGkb.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3fb6-Sje5oAisjy/Ms5a3Gi0gY2G7MzI\"",
    "mtime": "2026-12-09T01:38:52.217Z",
    "size": 16310,
    "path": "../public/_nuxt/D7hwUGkb.js.gz"
  },
  "/_nuxt/D8ywcY0_.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"b64-Keuy0lCsRI13rLdsKWbjLpPtfXk\"",
    "mtime": "2026-12-09T01:38:52.227Z",
    "size": 2916,
    "path": "../public/_nuxt/D8ywcY0_.js.br"
  },
  "/_nuxt/D8ywcY0_.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"223c-JTh6rLfv3MM5vgq1Sk0CFLafU0E\"",
    "mtime": "2026-12-09T01:38:50.407Z",
    "size": 8764,
    "path": "../public/_nuxt/D8ywcY0_.js"
  },
  "/_nuxt/D7hwUGkb.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"2b6f3-lhKN5zjl4z2p6QmtUTrP5nq+cpc\"",
    "mtime": "2026-12-09T01:38:50.407Z",
    "size": 177907,
    "path": "../public/_nuxt/D7hwUGkb.js"
  },
  "/_nuxt/D8ywcY0_.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"c80-s9jQVHygPfT4/RiQAucRXffSnus\"",
    "mtime": "2026-12-09T01:38:52.227Z",
    "size": 3200,
    "path": "../public/_nuxt/D8ywcY0_.js.gz"
  },
  "/_nuxt/D9O8PvZT.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"999-/ABkfvYs9bAuIlXABQc1V9T/Pes\"",
    "mtime": "2026-12-09T01:38:50.417Z",
    "size": 2457,
    "path": "../public/_nuxt/D9O8PvZT.js"
  },
  "/_nuxt/D9O8PvZT.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"460-gMEYmjn7Bz8O58SKoV5HqolAJHM\"",
    "mtime": "2026-12-09T01:38:52.227Z",
    "size": 1120,
    "path": "../public/_nuxt/D9O8PvZT.js.br"
  },
  "/_nuxt/D9O8PvZT.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4da-jRZUHHgS2kYF1ndp+0t6ANCJAO4\"",
    "mtime": "2026-12-09T01:38:52.227Z",
    "size": 1242,
    "path": "../public/_nuxt/D9O8PvZT.js.gz"
  },
  "/_nuxt/D9_CaQYP.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"9a8-QbIdKC8d4jCl6ATZFVCvUsIxN6M\"",
    "mtime": "2026-12-09T01:38:50.417Z",
    "size": 2472,
    "path": "../public/_nuxt/D9_CaQYP.js"
  },
  "/_nuxt/D9_CaQYP.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"3e7-UUOnB4RpIXC/9S+D9YOU00fHDpU\"",
    "mtime": "2026-12-09T01:38:52.257Z",
    "size": 999,
    "path": "../public/_nuxt/D9_CaQYP.js.br"
  },
  "/_nuxt/D9_CaQYP.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"460-XM5oA80cW8Fi1QYq2Bv/9iXYfVE\"",
    "mtime": "2026-12-09T01:38:52.257Z",
    "size": 1120,
    "path": "../public/_nuxt/D9_CaQYP.js.gz"
  },
  "/_nuxt/DBn_BHr1.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2d04-EWEKvfDRaHvrFC0o38g0legPJp8\"",
    "mtime": "2026-12-09T01:38:52.457Z",
    "size": 11524,
    "path": "../public/_nuxt/DBn_BHr1.js.br"
  },
  "/_nuxt/DBn_BHr1.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"2c39b-oCNx1oTb+HvoAIcoJlJowsgUZlM\"",
    "mtime": "2026-12-09T01:38:50.417Z",
    "size": 181147,
    "path": "../public/_nuxt/DBn_BHr1.js"
  },
  "/_nuxt/DBn_BHr1.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3d84-Jvp0/3fvrJCOVr/VS+kXGsj2MUU\"",
    "mtime": "2026-12-09T01:38:52.257Z",
    "size": 15748,
    "path": "../public/_nuxt/DBn_BHr1.js.gz"
  },
  "/_nuxt/D9lk31rp.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"292-D1B0yh28RfmSNWCjt9iPUAyzeMo\"",
    "mtime": "2026-12-09T01:38:50.417Z",
    "size": 658,
    "path": "../public/_nuxt/D9lk31rp.js"
  },
  "/_nuxt/DCtfL72v.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"3351c-2DYr7QHpB8I/PvHRqiN+N4+w4N0\"",
    "mtime": "2026-12-09T01:38:50.417Z",
    "size": 210204,
    "path": "../public/_nuxt/DCtfL72v.js"
  },
  "/_nuxt/DCtfL72v.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"d2e8-f+QV+PzsV9nYWFPKSg0eZKOG1+o\"",
    "mtime": "2026-12-09T01:38:52.857Z",
    "size": 53992,
    "path": "../public/_nuxt/DCtfL72v.js.br"
  },
  "/_nuxt/DDwPQDc-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"30c-xhwS2rx4jshdRMGvwp2rhe1SoaU\"",
    "mtime": "2026-12-09T01:38:50.417Z",
    "size": 780,
    "path": "../public/_nuxt/DDwPQDc-.js"
  },
  "/_nuxt/DGa2LfHD.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"148b-FSvm+PVolUMXUJAQT15HGpEMJ/s\"",
    "mtime": "2026-12-09T01:38:50.417Z",
    "size": 5259,
    "path": "../public/_nuxt/DGa2LfHD.js"
  },
  "/_nuxt/DCtfL72v.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"ffa5-OznlDY7bq9bRJalnEEJJdJS5XTo\"",
    "mtime": "2026-12-09T01:38:52.407Z",
    "size": 65445,
    "path": "../public/_nuxt/DCtfL72v.js.gz"
  },
  "/_nuxt/DGa2LfHD.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"4fb-EUVoj5SQUzuyj9zcMoYXfYYnxoE\"",
    "mtime": "2026-12-09T01:38:52.317Z",
    "size": 1275,
    "path": "../public/_nuxt/DGa2LfHD.js.br"
  },
  "/_nuxt/DGvmcoia.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"7b9-dOsmQVT08aS1w1PwvlAVIkjrB9A\"",
    "mtime": "2026-12-09T01:38:50.417Z",
    "size": 1977,
    "path": "../public/_nuxt/DGvmcoia.js"
  },
  "/_nuxt/DGvmcoia.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"378-1da/JzB0EPN0qSV43mC3fc27wY8\"",
    "mtime": "2026-12-09T01:38:52.337Z",
    "size": 888,
    "path": "../public/_nuxt/DGvmcoia.js.br"
  },
  "/_nuxt/DGvmcoia.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3d5-6Nfj0NtpbktZ+x2MYllnkHbWyNU\"",
    "mtime": "2026-12-09T01:38:52.337Z",
    "size": 981,
    "path": "../public/_nuxt/DGvmcoia.js.gz"
  },
  "/_nuxt/DH0v33yo.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"668c-nWYm5FfBsBxdtxuFvMK8rvXa0+8\"",
    "mtime": "2026-12-09T01:38:50.527Z",
    "size": 26252,
    "path": "../public/_nuxt/DH0v33yo.js"
  },
  "/_nuxt/DGa2LfHD.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"5a9-H46YCl7TlPRTshhdtA9HbJwViz4\"",
    "mtime": "2026-12-09T01:38:52.317Z",
    "size": 1449,
    "path": "../public/_nuxt/DGa2LfHD.js.gz"
  },
  "/_nuxt/DJQBl4ad.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"3606-BeiSTaLKsJ29zdziDGR/lfyXbdU\"",
    "mtime": "2026-12-09T01:38:50.417Z",
    "size": 13830,
    "path": "../public/_nuxt/DJQBl4ad.js"
  },
  "/_nuxt/DH0v33yo.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1dd1-tDIcmr7rypir6igx8bzI8CFeNy4\"",
    "mtime": "2026-12-09T01:38:52.337Z",
    "size": 7633,
    "path": "../public/_nuxt/DH0v33yo.js.gz"
  },
  "/_nuxt/DH0v33yo.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1aa5-5faS6Y3B59vRoDpwOp6j7WARgh0\"",
    "mtime": "2026-12-09T01:38:52.337Z",
    "size": 6821,
    "path": "../public/_nuxt/DH0v33yo.js.br"
  },
  "/_nuxt/DJQBl4ad.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"e7a-M+3voTeIMgf9msq/OxewsiaykHU\"",
    "mtime": "2026-12-09T01:38:52.337Z",
    "size": 3706,
    "path": "../public/_nuxt/DJQBl4ad.js.br"
  },
  "/_nuxt/DJQBl4ad.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1013-drfkzyptL0fy+GoV+oF6CX058Is\"",
    "mtime": "2026-12-09T01:38:52.337Z",
    "size": 4115,
    "path": "../public/_nuxt/DJQBl4ad.js.gz"
  },
  "/_nuxt/DJmExOz2.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"675-EvXAVxDuFF2eNUAne/tzOvyPfHI\"",
    "mtime": "2026-12-09T01:38:50.417Z",
    "size": 1653,
    "path": "../public/_nuxt/DJmExOz2.js"
  },
  "/_nuxt/DJmExOz2.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"29c-/Shmu88CXbwIlroTyb9mh2cf0Kk\"",
    "mtime": "2026-12-09T01:38:52.417Z",
    "size": 668,
    "path": "../public/_nuxt/DJmExOz2.js.br"
  },
  "/_nuxt/DJmExOz2.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"301-6o68fCjIqfF+/LLNOqDiYtTs134\"",
    "mtime": "2026-12-09T01:38:52.417Z",
    "size": 769,
    "path": "../public/_nuxt/DJmExOz2.js.gz"
  },
  "/_nuxt/DMJYeqpT.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"352d-hFknDc7MBN03sCfrl3HC4KmNdzU\"",
    "mtime": "2026-12-09T01:38:52.417Z",
    "size": 13613,
    "path": "../public/_nuxt/DMJYeqpT.js.br"
  },
  "/_nuxt/DMJYeqpT.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3ad2-SfU1+oC5/1hrrdVCbYaLOLUQ9Xs\"",
    "mtime": "2026-12-09T01:38:52.417Z",
    "size": 15058,
    "path": "../public/_nuxt/DMJYeqpT.js.gz"
  },
  "/_nuxt/DN4lp-Fe.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"298a-Fkr4bzuC3LQ+6wHP9oDxdI/b42M\"",
    "mtime": "2026-12-09T01:38:50.527Z",
    "size": 10634,
    "path": "../public/_nuxt/DN4lp-Fe.js"
  },
  "/_nuxt/DMJYeqpT.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"9b0d-0uLqZz4KoVISjPHRbDJUOsI+3Y0\"",
    "mtime": "2026-12-09T01:38:50.417Z",
    "size": 39693,
    "path": "../public/_nuxt/DMJYeqpT.js"
  },
  "/_nuxt/DN4lp-Fe.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"d93-T1TFaow43ieB94ryx/Podl1u/ig\"",
    "mtime": "2026-12-09T01:38:52.447Z",
    "size": 3475,
    "path": "../public/_nuxt/DN4lp-Fe.js.br"
  },
  "/_nuxt/DN4lp-Fe.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"f06-9AJ4dllo3b2fIbpEMXvJ4+3DTmc\"",
    "mtime": "2026-12-09T01:38:52.417Z",
    "size": 3846,
    "path": "../public/_nuxt/DN4lp-Fe.js.gz"
  },
  "/_nuxt/DNgGfddr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2b4-30/m/TxkGCSUGSZ9a5LXQ0/NC78\"",
    "mtime": "2026-12-09T01:38:50.417Z",
    "size": 692,
    "path": "../public/_nuxt/DNgGfddr.js"
  },
  "/_nuxt/DQbmnYmH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8c-DqilD/ntKn4DA/Ifq6VaFoSywxk\"",
    "mtime": "2026-12-09T01:38:50.497Z",
    "size": 140,
    "path": "../public/_nuxt/DQbmnYmH.js"
  },
  "/_nuxt/DTGWIu9d.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"264-iObeRJNSKliTSem9NHVYkY3KuUs\"",
    "mtime": "2026-12-09T01:38:52.437Z",
    "size": 612,
    "path": "../public/_nuxt/DTGWIu9d.js.br"
  },
  "/_nuxt/DTGWIu9d.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"4cb-2JLd5pXVE03DcC/PkWJ0QfTDuOg\"",
    "mtime": "2026-12-09T01:38:50.417Z",
    "size": 1227,
    "path": "../public/_nuxt/DTGWIu9d.js"
  },
  "/_nuxt/DTGWIu9d.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2b5-kwDNru9DypVB5WSmngAJs446lH0\"",
    "mtime": "2026-12-09T01:38:52.437Z",
    "size": 693,
    "path": "../public/_nuxt/DTGWIu9d.js.gz"
  },
  "/_nuxt/DWMpu0hu.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"4d2-02ORCpLtViWmALOXkSXpLN5dL/Q\"",
    "mtime": "2026-12-09T01:38:50.427Z",
    "size": 1234,
    "path": "../public/_nuxt/DWMpu0hu.js"
  },
  "/_nuxt/DUF3Mzi9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"371-KZHUj3TxCuP5Je2G2Jn77r4kaKg\"",
    "mtime": "2026-12-09T01:38:50.427Z",
    "size": 881,
    "path": "../public/_nuxt/DUF3Mzi9.js"
  },
  "/_nuxt/DWMpu0hu.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"267-PwP314AYEaaY4sPS/Q4A7BcxNpM\"",
    "mtime": "2026-12-09T01:38:52.437Z",
    "size": 615,
    "path": "../public/_nuxt/DWMpu0hu.js.br"
  },
  "/_nuxt/DWMpu0hu.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2bb-3omZOFMyf0Sn1ksM9zMbfLyF6f4\"",
    "mtime": "2026-12-09T01:38:52.437Z",
    "size": 699,
    "path": "../public/_nuxt/DWMpu0hu.js.gz"
  },
  "/_nuxt/DYRqgtWK.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"260-Kh8FcN8zTjN418BfamUXfvH7OX4\"",
    "mtime": "2026-12-09T01:38:52.447Z",
    "size": 608,
    "path": "../public/_nuxt/DYRqgtWK.js.br"
  },
  "/_nuxt/DYRqgtWK.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"584-+bjfAIsqX8R3c5n9vJ4SrueanRA\"",
    "mtime": "2026-12-09T01:38:50.427Z",
    "size": 1412,
    "path": "../public/_nuxt/DYRqgtWK.js"
  },
  "/_nuxt/DYRqgtWK.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2bb-wBzbPe+JkNb2ExZubsFQ5FCNIXU\"",
    "mtime": "2026-12-09T01:38:52.447Z",
    "size": 699,
    "path": "../public/_nuxt/DYRqgtWK.js.gz"
  },
  "/_nuxt/DYg9Y8eB.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"850-wxRWPd7AC3hxegjj6GEmOb+ifyQ\"",
    "mtime": "2026-12-09T01:38:52.447Z",
    "size": 2128,
    "path": "../public/_nuxt/DYg9Y8eB.js.br"
  },
  "/_nuxt/DYg9Y8eB.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"15a9-aC5cYBKQ9FHvJqabaGrrFcnS/Xc\"",
    "mtime": "2026-12-09T01:38:50.427Z",
    "size": 5545,
    "path": "../public/_nuxt/DYg9Y8eB.js"
  },
  "/_nuxt/DYg9Y8eB.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"932-LFeesJpILJb2DbYF0NDzC11yqlw\"",
    "mtime": "2026-12-09T01:38:52.447Z",
    "size": 2354,
    "path": "../public/_nuxt/DYg9Y8eB.js.gz"
  },
  "/_nuxt/DYiGjKbx.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"463-hD0w1jSwrUHkzVQ6U4ckn8/JCJY\"",
    "mtime": "2026-12-09T01:38:50.427Z",
    "size": 1123,
    "path": "../public/_nuxt/DYiGjKbx.js"
  },
  "/_nuxt/DYiGjKbx.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2b2-meQ5G9LEvrbrHVeLxHOfhOiQVhA\"",
    "mtime": "2026-12-09T01:38:52.447Z",
    "size": 690,
    "path": "../public/_nuxt/DYiGjKbx.js.gz"
  },
  "/_nuxt/D_NjQIni.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"4144-p0todk0o0HI9dVEbDx8rGEJ0pjI\"",
    "mtime": "2026-12-09T01:38:50.427Z",
    "size": 16708,
    "path": "../public/_nuxt/D_NjQIni.js"
  },
  "/_nuxt/D_NjQIni.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"14a0-SjB7tzcqrsNWvTjKzr0CLUBdZaY\"",
    "mtime": "2026-12-09T01:38:52.487Z",
    "size": 5280,
    "path": "../public/_nuxt/D_NjQIni.js.br"
  },
  "/_nuxt/DYiGjKbx.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"265-u8tM7pTC9ndZXx34RzUmbC0s3PU\"",
    "mtime": "2026-12-09T01:38:52.447Z",
    "size": 613,
    "path": "../public/_nuxt/DYiGjKbx.js.br"
  },
  "/_nuxt/D_NjQIni.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"16de-GUvL17OUqd/6wGHKpgBKz36Lfjs\"",
    "mtime": "2026-12-09T01:38:52.447Z",
    "size": 5854,
    "path": "../public/_nuxt/D_NjQIni.js.gz"
  },
  "/_nuxt/D_gJUJa9.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2707-UO5nNYPTnuJ7G3yW8Xs5EhVld4w\"",
    "mtime": "2026-12-09T01:38:52.507Z",
    "size": 9991,
    "path": "../public/_nuxt/D_gJUJa9.js.br"
  },
  "/_nuxt/D_gJUJa9.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"8bb6-o0fijHmuNCN3sZhGAa/NWtOAdUc\"",
    "mtime": "2026-12-09T01:38:50.427Z",
    "size": 35766,
    "path": "../public/_nuxt/D_gJUJa9.js"
  },
  "/_nuxt/D_gJUJa9.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2c04-qt+pXg4exw50rHIofLlOg4eOjIE\"",
    "mtime": "2026-12-09T01:38:52.457Z",
    "size": 11268,
    "path": "../public/_nuxt/D_gJUJa9.js.gz"
  },
  "/_nuxt/DacP4cQL.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"10dc-CY6tI1XTCIQ5qCq/NjbZNj8QNSE\"",
    "mtime": "2026-12-09T01:38:50.427Z",
    "size": 4316,
    "path": "../public/_nuxt/DacP4cQL.js"
  },
  "/_nuxt/DacP4cQL.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"708-q0d9h+c+GXHx5xuQfCHR+UShqjQ\"",
    "mtime": "2026-12-09T01:38:52.477Z",
    "size": 1800,
    "path": "../public/_nuxt/DacP4cQL.js.br"
  },
  "/_nuxt/DacP4cQL.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"7e8-HO+Zqu6qZUI8E8irdCFVRkM1Owc\"",
    "mtime": "2026-12-09T01:38:52.477Z",
    "size": 2024,
    "path": "../public/_nuxt/DacP4cQL.js.gz"
  },
  "/_nuxt/DatePicker.D0jlLVj2.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"1637-cboLdE2O2DiWXZTcEtkhIbo30Cw\"",
    "mtime": "2026-12-09T01:38:50.427Z",
    "size": 5687,
    "path": "../public/_nuxt/DatePicker.D0jlLVj2.css"
  },
  "/_nuxt/DatePicker.D0jlLVj2.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"42c-rJuGwYNfpQO0xOcoQD/9b/f+pp4\"",
    "mtime": "2026-12-09T01:38:52.497Z",
    "size": 1068,
    "path": "../public/_nuxt/DatePicker.D0jlLVj2.css.br"
  },
  "/_nuxt/DatePicker.D0jlLVj2.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4e4-jfj+xHZZ16WIf3BF+2w+87fqXx8\"",
    "mtime": "2026-12-09T01:38:52.487Z",
    "size": 1252,
    "path": "../public/_nuxt/DatePicker.D0jlLVj2.css.gz"
  },
  "/_nuxt/DbsxBQiD.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"b9f3-r+d5g1uc6q4t6btgRud33rSxNHA\"",
    "mtime": "2026-12-09T01:38:50.457Z",
    "size": 47603,
    "path": "../public/_nuxt/DbsxBQiD.js"
  },
  "/_nuxt/DbsxBQiD.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"3168-pOm4U/EvRxN+ybaZQkaPZkXWjAk\"",
    "mtime": "2026-12-09T01:38:52.577Z",
    "size": 12648,
    "path": "../public/_nuxt/DbsxBQiD.js.br"
  },
  "/_nuxt/DcIP-njb.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"582-Wx8L38gqxkQXXuftHGqXev+5zlc\"",
    "mtime": "2026-12-09T01:38:50.427Z",
    "size": 1410,
    "path": "../public/_nuxt/DcIP-njb.js"
  },
  "/_nuxt/DcIP-njb.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"25d-EHzLtVDLpd+xH4zERSXHk8ofrzM\"",
    "mtime": "2026-12-09T01:38:52.507Z",
    "size": 605,
    "path": "../public/_nuxt/DcIP-njb.js.br"
  },
  "/_nuxt/DbsxBQiD.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"37a1-/T9nrXzXVclw1ZZ7URx8rCh+7r0\"",
    "mtime": "2026-12-09T01:38:52.497Z",
    "size": 14241,
    "path": "../public/_nuxt/DbsxBQiD.js.gz"
  },
  "/_nuxt/DcIP-njb.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2ba-l69Y26PVQcdMu1YMd8QmziQ2490\"",
    "mtime": "2026-12-09T01:38:52.507Z",
    "size": 698,
    "path": "../public/_nuxt/DcIP-njb.js.gz"
  },
  "/_nuxt/DckhNSf9.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"73c-+/1X33fXiihJlC7y0TVABEN5Wdg\"",
    "mtime": "2026-12-09T01:38:50.517Z",
    "size": 1852,
    "path": "../public/_nuxt/DckhNSf9.js"
  },
  "/_nuxt/DckhNSf9.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2ac-jWNK/lvvzfQUvmVPRSfd4EPDBnM\"",
    "mtime": "2026-12-09T01:38:52.507Z",
    "size": 684,
    "path": "../public/_nuxt/DckhNSf9.js.br"
  },
  "/_nuxt/DckhNSf9.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"30a-XtH3Um1nHARYc+0tu8pLKPHDpnM\"",
    "mtime": "2026-12-09T01:38:52.507Z",
    "size": 778,
    "path": "../public/_nuxt/DckhNSf9.js.gz"
  },
  "/_nuxt/DdJOrDGp.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"4b0-ET+QC7AuFeKB+Qgs0RXpZlAEuik\"",
    "mtime": "2026-12-09T01:38:50.427Z",
    "size": 1200,
    "path": "../public/_nuxt/DdJOrDGp.js"
  },
  "/_nuxt/DdJOrDGp.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"202-e3J5Lkcgt1UY5poyX+dUW4E2cQ4\"",
    "mtime": "2026-12-09T01:38:52.507Z",
    "size": 514,
    "path": "../public/_nuxt/DdJOrDGp.js.br"
  },
  "/_nuxt/DdJOrDGp.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"242-BUsCKwhWZNu1cNIxBw/Qsi5wWV0\"",
    "mtime": "2026-12-09T01:38:52.507Z",
    "size": 578,
    "path": "../public/_nuxt/DdJOrDGp.js.gz"
  },
  "/_nuxt/DfIDlDgf.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"3b50-i4kftQt4yay2zvh47cHZ3I81W1g\"",
    "mtime": "2026-12-09T01:38:50.427Z",
    "size": 15184,
    "path": "../public/_nuxt/DfIDlDgf.js"
  },
  "/_nuxt/DfIDlDgf.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"ac1-i8+wlmOZOzCecfJmcAx3lOyNZSE\"",
    "mtime": "2026-12-09T01:38:52.507Z",
    "size": 2753,
    "path": "../public/_nuxt/DfIDlDgf.js.gz"
  },
  "/_nuxt/DftcQbPW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"339-ejbP2sickxa8f3DPmr30/bt8rHc\"",
    "mtime": "2026-12-09T01:38:50.437Z",
    "size": 825,
    "path": "../public/_nuxt/DftcQbPW.js"
  },
  "/_nuxt/DfIDlDgf.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"9a2-ahuxi+M38yWY2qSsQ/E2rfKruCU\"",
    "mtime": "2026-12-09T01:38:52.527Z",
    "size": 2466,
    "path": "../public/_nuxt/DfIDlDgf.js.br"
  },
  "/_nuxt/DfxQlzA1.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"c0b-6WmWgsrnccVoD/x4YV63xlOUeoc\"",
    "mtime": "2026-12-09T01:38:50.437Z",
    "size": 3083,
    "path": "../public/_nuxt/DfxQlzA1.js"
  },
  "/_nuxt/DfxQlzA1.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"5e2-0Ful3ysT/wwLzzkuN3L0Pj96f/Y\"",
    "mtime": "2026-12-09T01:38:52.527Z",
    "size": 1506,
    "path": "../public/_nuxt/DfxQlzA1.js.gz"
  },
  "/_nuxt/DfxQlzA1.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"560-r155dNIHRFk+N4Omx47ij9LiQ/4\"",
    "mtime": "2026-12-09T01:38:52.557Z",
    "size": 1376,
    "path": "../public/_nuxt/DfxQlzA1.js.br"
  },
  "/_nuxt/DgIcGitQ.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"2c21-sXHXaMEbOZAYeKQ8yWonwJCpUVA\"",
    "mtime": "2026-12-09T01:38:50.427Z",
    "size": 11297,
    "path": "../public/_nuxt/DgIcGitQ.js"
  },
  "/_nuxt/DgIcGitQ.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"8b0-bQYVMa+YRgRlvtRxxpWqZvPLZSw\"",
    "mtime": "2026-12-09T01:38:52.577Z",
    "size": 2224,
    "path": "../public/_nuxt/DgIcGitQ.js.br"
  },
  "/_nuxt/DgIcGitQ.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"9fb-+mMQN30MRaLEvu9AJbfm6dKQpMY\"",
    "mtime": "2026-12-09T01:38:52.557Z",
    "size": 2555,
    "path": "../public/_nuxt/DgIcGitQ.js.gz"
  },
  "/_nuxt/DjEdYlsW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"26f-3ddbxcAvXb7Yk0ejuPNjsjDuNYA\"",
    "mtime": "2026-12-09T01:38:50.427Z",
    "size": 623,
    "path": "../public/_nuxt/DjEdYlsW.js"
  },
  "/_nuxt/DjNLlY34.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8c-SHMi2KQyDOY459jd4iNfWYfDXR4\"",
    "mtime": "2026-12-09T01:38:50.427Z",
    "size": 140,
    "path": "../public/_nuxt/DjNLlY34.js"
  },
  "/_nuxt/DkqTdysF.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"550c-N7jXtrtAwvKzltBaC1SfN9Fhbkk\"",
    "mtime": "2026-12-09T01:38:50.427Z",
    "size": 21772,
    "path": "../public/_nuxt/DkqTdysF.js"
  },
  "/_nuxt/DkqTdysF.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1be0-at38bcKqwMg159KK3X5VMAn7Dwo\"",
    "mtime": "2026-12-09T01:38:52.577Z",
    "size": 7136,
    "path": "../public/_nuxt/DkqTdysF.js.br"
  },
  "/_nuxt/DkqTdysF.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1f88-mofvg/QaNj0aphxAPVsPYiFOROo\"",
    "mtime": "2026-12-09T01:38:52.577Z",
    "size": 8072,
    "path": "../public/_nuxt/DkqTdysF.js.gz"
  },
  "/_nuxt/Dl04hPPT.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1ecf-fAvxjD1gIb3EZkeKf8mcixiu3m8\"",
    "mtime": "2026-12-09T01:38:50.437Z",
    "size": 7887,
    "path": "../public/_nuxt/Dl04hPPT.js"
  },
  "/_nuxt/Dl04hPPT.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"9df-1KEV+/d4stsB2bOqUth3bc7039E\"",
    "mtime": "2026-12-09T01:38:52.577Z",
    "size": 2527,
    "path": "../public/_nuxt/Dl04hPPT.js.br"
  },
  "/_nuxt/Dl04hPPT.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"b10-7uBSmocYSWPMDAtaF1LcGzy+Of0\"",
    "mtime": "2026-12-09T01:38:52.577Z",
    "size": 2832,
    "path": "../public/_nuxt/Dl04hPPT.js.gz"
  },
  "/_nuxt/Dld-Gglk.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"2635-0WrwMPEYa2tJvy7T9wNoG+P4eao\"",
    "mtime": "2026-12-09T01:38:50.437Z",
    "size": 9781,
    "path": "../public/_nuxt/Dld-Gglk.js"
  },
  "/_nuxt/Dld-Gglk.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"c43-ZM3kHQts/M+KhnV2DONViY0Z5zw\"",
    "mtime": "2026-12-09T01:38:52.577Z",
    "size": 3139,
    "path": "../public/_nuxt/Dld-Gglk.js.br"
  },
  "/_nuxt/Dld-Gglk.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"d8e-/ajNQ5N/3z/2lgNWYxzqIo1mfMQ\"",
    "mtime": "2026-12-09T01:38:52.577Z",
    "size": 3470,
    "path": "../public/_nuxt/Dld-Gglk.js.gz"
  },
  "/_nuxt/Dn3-mr8g.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"234-K8bXSpqVWBv/zRLfB5vzke1Vquw\"",
    "mtime": "2026-12-09T01:38:50.487Z",
    "size": 564,
    "path": "../public/_nuxt/Dn3-mr8g.js"
  },
  "/_nuxt/DnG3ayU1.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"d589-IRb/SVz5a1L2Z04ToES9RorHlvY\"",
    "mtime": "2026-12-09T01:38:50.437Z",
    "size": 54665,
    "path": "../public/_nuxt/DnG3ayU1.js"
  },
  "/_nuxt/DnG3ayU1.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"450b-EVj8X79j4J0ABBuyBbvWVvb0XHg\"",
    "mtime": "2026-12-09T01:38:52.777Z",
    "size": 17675,
    "path": "../public/_nuxt/DnG3ayU1.js.br"
  },
  "/_nuxt/DnG3ayU1.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4c40-uLtohA5wA7agqfIzdlE6XidODnc\"",
    "mtime": "2026-12-09T01:38:52.587Z",
    "size": 19520,
    "path": "../public/_nuxt/DnG3ayU1.js.gz"
  },
  "/_nuxt/DnKZQlhQ.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"4a0c-a6LnujbFk7Z6Tt/6VaxWEINLi+8\"",
    "mtime": "2026-12-09T01:38:52.777Z",
    "size": 18956,
    "path": "../public/_nuxt/DnKZQlhQ.js.br"
  },
  "/_nuxt/DnKZQlhQ.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"10f05-AKkV6piXQ2AzhY5hA3Rj1ubPRsw\"",
    "mtime": "2026-12-09T01:38:50.437Z",
    "size": 69381,
    "path": "../public/_nuxt/DnKZQlhQ.js"
  },
  "/_nuxt/DntCCzWb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8c-QFYn5qtALUBV9C2rengGt8vvSp8\"",
    "mtime": "2026-12-09T01:38:50.437Z",
    "size": 140,
    "path": "../public/_nuxt/DntCCzWb.js"
  },
  "/_nuxt/DnKZQlhQ.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"54fd-Sgo9ZmbeA7UkjJXJyqZn/1QC75s\"",
    "mtime": "2026-12-09T01:38:52.687Z",
    "size": 21757,
    "path": "../public/_nuxt/DnKZQlhQ.js.gz"
  },
  "/_nuxt/DnvjOOfO.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"2ae23-m6RcPLCK2WR5vOQB9Z+ELwiTKHA\"",
    "mtime": "2026-12-09T01:38:50.487Z",
    "size": 175651,
    "path": "../public/_nuxt/DnvjOOfO.js"
  },
  "/_nuxt/DnvjOOfO.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3f55-9A/4mH2XUp/X+OUtpQqiqFULEPc\"",
    "mtime": "2026-12-09T01:38:52.707Z",
    "size": 16213,
    "path": "../public/_nuxt/DnvjOOfO.js.gz"
  },
  "/_nuxt/DnvjOOfO.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2ed4-pleAcirY19VCzxDdaJEfqCYF9qg\"",
    "mtime": "2026-12-09T01:38:52.857Z",
    "size": 11988,
    "path": "../public/_nuxt/DnvjOOfO.js.br"
  },
  "/_nuxt/DonateCard.lkCS2vMA.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"5f5-oNUWeqbwOlM89OwAajYYC4iqSaw\"",
    "mtime": "2026-12-09T01:38:50.437Z",
    "size": 1525,
    "path": "../public/_nuxt/DonateCard.lkCS2vMA.css"
  },
  "/_nuxt/DonateCard.lkCS2vMA.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1b4-PXvi06VNnOV5Mdts7bNFeNUZ68E\"",
    "mtime": "2026-12-09T01:38:52.757Z",
    "size": 436,
    "path": "../public/_nuxt/DonateCard.lkCS2vMA.css.br"
  },
  "/_nuxt/DonateCard.lkCS2vMA.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"234-tMA4rTulei+xUQfhecNx0gL3uvw\"",
    "mtime": "2026-12-09T01:38:52.757Z",
    "size": 564,
    "path": "../public/_nuxt/DonateCard.lkCS2vMA.css.gz"
  },
  "/_nuxt/DphgTuCy.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"34bc-o7tT5vU8N4e4B0OpqFVzcCycgZE\"",
    "mtime": "2026-12-09T01:38:50.437Z",
    "size": 13500,
    "path": "../public/_nuxt/DphgTuCy.js"
  },
  "/_nuxt/DphgTuCy.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"11a5-1uxKt/uFX/0YXYfxT8y3qQ2FVnw\"",
    "mtime": "2026-12-09T01:38:52.777Z",
    "size": 4517,
    "path": "../public/_nuxt/DphgTuCy.js.br"
  },
  "/_nuxt/DsSD1vQv.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"717-hcWpZ1HIVuQsTxCilKhT+eFYAxQ\"",
    "mtime": "2026-12-09T01:38:50.437Z",
    "size": 1815,
    "path": "../public/_nuxt/DsSD1vQv.js"
  },
  "/_nuxt/DphgTuCy.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1389-3R3teQZ8ZBzXsRdq+XFHSoXDfLQ\"",
    "mtime": "2026-12-09T01:38:52.777Z",
    "size": 5001,
    "path": "../public/_nuxt/DphgTuCy.js.gz"
  },
  "/_nuxt/DsSD1vQv.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"316-w2fj/j1UTbiqZoVlpL22ICM4sGU\"",
    "mtime": "2026-12-09T01:38:52.777Z",
    "size": 790,
    "path": "../public/_nuxt/DsSD1vQv.js.br"
  },
  "/_nuxt/DsSD1vQv.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"384-gX3u/McQSaR3tMXDzQOw9ASkdbI\"",
    "mtime": "2026-12-09T01:38:52.777Z",
    "size": 900,
    "path": "../public/_nuxt/DsSD1vQv.js.gz"
  },
  "/_nuxt/DtAXQnHI.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"137df-AmioHt9NjPyjCuuMfqvRGZ5JhdY\"",
    "mtime": "2026-12-09T01:38:50.437Z",
    "size": 79839,
    "path": "../public/_nuxt/DtAXQnHI.js"
  },
  "/_nuxt/DtAXQnHI.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"5c50-Ij91V3TB8bLLT6QKZWsTq0acVo8\"",
    "mtime": "2026-12-09T01:38:52.877Z",
    "size": 23632,
    "path": "../public/_nuxt/DtAXQnHI.js.br"
  },
  "/_nuxt/DtAXQnHI.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"6b9a-EEhGNmXNJrvDs7kBQYTrCMD/SGY\"",
    "mtime": "2026-12-09T01:38:52.777Z",
    "size": 27546,
    "path": "../public/_nuxt/DtAXQnHI.js.gz"
  },
  "/_nuxt/Dv2l2eQD.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"479d-Ok55RkseYCkOnsM2ZBjDkzibrxY\"",
    "mtime": "2026-12-09T01:38:50.437Z",
    "size": 18333,
    "path": "../public/_nuxt/Dv2l2eQD.js"
  },
  "/_nuxt/Dv2l2eQD.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"19f5-sNAMR1+N0NTfFzDaylu1IxOXsQk\"",
    "mtime": "2026-12-09T01:38:52.777Z",
    "size": 6645,
    "path": "../public/_nuxt/Dv2l2eQD.js.br"
  },
  "/_nuxt/Dv2l2eQD.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1ccc-J6/oV7xIkHIPzR6cGeKZvMvHvUs\"",
    "mtime": "2026-12-09T01:38:52.777Z",
    "size": 7372,
    "path": "../public/_nuxt/Dv2l2eQD.js.gz"
  },
  "/_nuxt/DvrUCBwV.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"c7e9-apcYkV2zjPMz5a/2c1A31xr5qTQ\"",
    "mtime": "2026-12-09T01:38:50.437Z",
    "size": 51177,
    "path": "../public/_nuxt/DvrUCBwV.js"
  },
  "/_nuxt/DvrUCBwV.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"45a4-BgKMwBlpQl23EAVygD+h38U6cio\"",
    "mtime": "2026-12-09T01:38:52.887Z",
    "size": 17828,
    "path": "../public/_nuxt/DvrUCBwV.js.br"
  },
  "/_nuxt/DwEmnSj9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a2-qEESdzMHoyym05f83CCyfn+CQ1Q\"",
    "mtime": "2026-12-09T01:38:50.457Z",
    "size": 162,
    "path": "../public/_nuxt/DwEmnSj9.js"
  },
  "/_nuxt/Dx6MgE3H.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1e5d-wq0Urxd4trtdwKtejQ7LpCzOlp0\"",
    "mtime": "2026-12-09T01:38:50.437Z",
    "size": 7773,
    "path": "../public/_nuxt/Dx6MgE3H.js"
  },
  "/_nuxt/Dx6MgE3H.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"977-572cDDVqK0FZMCPkONRPkBDKmHY\"",
    "mtime": "2026-12-09T01:38:52.857Z",
    "size": 2423,
    "path": "../public/_nuxt/Dx6MgE3H.js.br"
  },
  "/_nuxt/DvrUCBwV.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4e9e-z/Lu42TnRXP7xLlaeEjq5O8qPnY\"",
    "mtime": "2026-12-09T01:38:52.787Z",
    "size": 20126,
    "path": "../public/_nuxt/DvrUCBwV.js.gz"
  },
  "/_nuxt/Dx6MgE3H.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"a65-mnL+9b5opmuAloCsFc46CX9KdPQ\"",
    "mtime": "2026-12-09T01:38:52.857Z",
    "size": 2661,
    "path": "../public/_nuxt/Dx6MgE3H.js.gz"
  },
  "/_nuxt/DyTz-acQ.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"61f7-QYgXVW/jScSxI+x9hi9a9q88Xtw\"",
    "mtime": "2026-12-09T01:38:50.437Z",
    "size": 25079,
    "path": "../public/_nuxt/DyTz-acQ.js"
  },
  "/_nuxt/DyTz-acQ.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1ee6-qrWK3kef8/pPlG3ftbxrGk02LV0\"",
    "mtime": "2026-12-09T01:38:52.857Z",
    "size": 7910,
    "path": "../public/_nuxt/DyTz-acQ.js.gz"
  },
  "/_nuxt/Dyi6r3Tl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"284-rsHeTW+kNw2JhBmMIgvr2rwvO6A\"",
    "mtime": "2026-12-09T01:38:50.447Z",
    "size": 644,
    "path": "../public/_nuxt/Dyi6r3Tl.js"
  },
  "/_nuxt/DyTz-acQ.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1b97-In1dAbalaRlmQMxVNB4TtJXdj/4\"",
    "mtime": "2026-12-09T01:38:52.877Z",
    "size": 7063,
    "path": "../public/_nuxt/DyTz-acQ.js.br"
  },
  "/_nuxt/DzkoVxhO.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"18dd-RPopuOaPbJzR1v/wV4ppvxVaT0I\"",
    "mtime": "2026-12-09T01:38:50.447Z",
    "size": 6365,
    "path": "../public/_nuxt/DzkoVxhO.js"
  },
  "/_nuxt/DzkoVxhO.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"890-Ze0ZQYKPMYfFQgd58CXTYSGadM8\"",
    "mtime": "2026-12-09T01:38:52.867Z",
    "size": 2192,
    "path": "../public/_nuxt/DzkoVxhO.js.br"
  },
  "/_nuxt/DzkoVxhO.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"98d-+hQa8noOstZ4Vdn86FIwRKCEYe0\"",
    "mtime": "2026-12-09T01:38:52.867Z",
    "size": 2445,
    "path": "../public/_nuxt/DzkoVxhO.js.gz"
  },
  "/_nuxt/E2w7lYze.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"37ca-BdM0zuWCC6ju+wDng+LPkmTyacs\"",
    "mtime": "2026-12-09T01:38:50.447Z",
    "size": 14282,
    "path": "../public/_nuxt/E2w7lYze.js"
  },
  "/_nuxt/E2w7lYze.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1553-+774w+KUA2CcDSmWT0Mhd9Yg4Wg\"",
    "mtime": "2026-12-09T01:38:52.887Z",
    "size": 5459,
    "path": "../public/_nuxt/E2w7lYze.js.br"
  },
  "/_nuxt/DzURbb4q.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3f9-/M8BwukBt2nCFNIt+ZeJRKOtKwY\"",
    "mtime": "2026-12-09T01:38:50.447Z",
    "size": 1017,
    "path": "../public/_nuxt/DzURbb4q.js"
  },
  "/_nuxt/E2w7lYze.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"173b-yYHaLGS1y0LcWLxXJxM/ZscTiNQ\"",
    "mtime": "2026-12-09T01:38:52.867Z",
    "size": 5947,
    "path": "../public/_nuxt/E2w7lYze.js.gz"
  },
  "/_nuxt/Editor.MO1zn9wi.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"23be-DnybCbrdjrXe7DXUMYD/gS1C1uM\"",
    "mtime": "2026-12-09T01:38:50.457Z",
    "size": 9150,
    "path": "../public/_nuxt/Editor.MO1zn9wi.css"
  },
  "/_nuxt/Editor.MO1zn9wi.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"3e9-njgMk1n8InGpaBfDdzM2zr4i058\"",
    "mtime": "2026-12-09T01:38:52.887Z",
    "size": 1001,
    "path": "../public/_nuxt/Editor.MO1zn9wi.css.br"
  },
  "/_nuxt/Editor.MO1zn9wi.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4e3-Hr1l+MT6q9gvTMU8J90S07teJ9o\"",
    "mtime": "2026-12-09T01:38:52.867Z",
    "size": 1251,
    "path": "../public/_nuxt/Editor.MO1zn9wi.css.gz"
  },
  "/_nuxt/Ewd29YBC.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"978-/4V3qGq8lsKh8glYWZh/gySvp2g\"",
    "mtime": "2026-12-09T01:38:50.447Z",
    "size": 2424,
    "path": "../public/_nuxt/Ewd29YBC.js"
  },
  "/_nuxt/Ewd29YBC.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"3fb-L93+6lR+fp6CHPyVNzCqj589ZcE\"",
    "mtime": "2026-12-09T01:38:52.877Z",
    "size": 1019,
    "path": "../public/_nuxt/Ewd29YBC.js.br"
  },
  "/_nuxt/Ewd29YBC.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"470-yW0k6CeZTBSRD67PMpGLry6/CY4\"",
    "mtime": "2026-12-09T01:38:52.877Z",
    "size": 1136,
    "path": "../public/_nuxt/Ewd29YBC.js.gz"
  },
  "/_nuxt/FlashEditor.kn8-O-Mo.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"1e9c-Dw8QHrhgLjRPwQKrIOkPQKDocjw\"",
    "mtime": "2026-12-09T01:38:50.447Z",
    "size": 7836,
    "path": "../public/_nuxt/FlashEditor.kn8-O-Mo.css"
  },
  "/_nuxt/FlashEditor.kn8-O-Mo.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"587-rSLuN6Hy/LJxjs53QDE8GfG8jrk\"",
    "mtime": "2026-12-09T01:38:52.917Z",
    "size": 1415,
    "path": "../public/_nuxt/FlashEditor.kn8-O-Mo.css.br"
  },
  "/_nuxt/FlashEditor.kn8-O-Mo.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"697-8VNn5OnmA9kNUYzMPKaoGbz0hms\"",
    "mtime": "2026-12-09T01:38:52.897Z",
    "size": 1687,
    "path": "../public/_nuxt/FlashEditor.kn8-O-Mo.css.gz"
  },
  "/_nuxt/G54s41pX.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"277-JMbkVgUAUzspGeWFdg1e3FurmT8\"",
    "mtime": "2026-12-09T01:38:52.907Z",
    "size": 631,
    "path": "../public/_nuxt/G54s41pX.js.br"
  },
  "/_nuxt/G54s41pX.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2d2-FePlE1ezoLpFmX55mlA08ahmM3A\"",
    "mtime": "2026-12-09T01:38:52.907Z",
    "size": 722,
    "path": "../public/_nuxt/G54s41pX.js.gz"
  },
  "/_nuxt/GearCard.Cfm4CuOU.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"42c-WvrX/s5XfC4AnfAu/TCt7M1QkVM\"",
    "mtime": "2026-12-09T01:38:50.487Z",
    "size": 1068,
    "path": "../public/_nuxt/GearCard.Cfm4CuOU.css"
  },
  "/_nuxt/G54s41pX.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"5a5-+qIkS0OUTUqNlI7tjSuIVeZIDQQ\"",
    "mtime": "2026-12-09T01:38:50.447Z",
    "size": 1445,
    "path": "../public/_nuxt/G54s41pX.js"
  },
  "/_nuxt/GearCard.Cfm4CuOU.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"152-/eTNReu4wYgGa5b/nTrKtYyTozs\"",
    "mtime": "2026-12-09T01:38:52.907Z",
    "size": 338,
    "path": "../public/_nuxt/GearCard.Cfm4CuOU.css.br"
  },
  "/_nuxt/I42wkcLC.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1e6b-StTM4FOoe0+OFE93bYFRbz6CG/c\"",
    "mtime": "2026-12-09T01:38:52.957Z",
    "size": 7787,
    "path": "../public/_nuxt/I42wkcLC.js.br"
  },
  "/_nuxt/I42wkcLC.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2189-xyK3Uoq6BmdyFJ36pfoEm2xrBzQ\"",
    "mtime": "2026-12-09T01:38:52.907Z",
    "size": 8585,
    "path": "../public/_nuxt/I42wkcLC.js.gz"
  },
  "/_nuxt/IFDEn21P.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1f89-/y2pwOvKCmSnKVK0jLRuRNjL3d0\"",
    "mtime": "2026-12-09T01:38:50.447Z",
    "size": 8073,
    "path": "../public/_nuxt/IFDEn21P.js"
  },
  "/_nuxt/I42wkcLC.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"7ac2-U9bkZoUbJzRtQXQ3kdu0MTOTIGc\"",
    "mtime": "2026-12-09T01:38:50.447Z",
    "size": 31426,
    "path": "../public/_nuxt/I42wkcLC.js"
  },
  "/_nuxt/IFDEn21P.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"a6f-P6pZ9YTlZfylONUIIcnSLuOfoKU\"",
    "mtime": "2026-12-09T01:38:52.937Z",
    "size": 2671,
    "path": "../public/_nuxt/IFDEn21P.js.br"
  },
  "/_nuxt/ImageLightbox.Cg7iaxxC.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"7b9-GcSoQ44gHrtNArOYwshMqI5N8Nc\"",
    "mtime": "2026-12-09T01:38:50.447Z",
    "size": 1977,
    "path": "../public/_nuxt/ImageLightbox.Cg7iaxxC.css"
  },
  "/_nuxt/ImageLightbox.Cg7iaxxC.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"246-CpeAQGlYSZQiiAqyCwL0hMYDVBA\"",
    "mtime": "2026-12-09T01:38:52.927Z",
    "size": 582,
    "path": "../public/_nuxt/ImageLightbox.Cg7iaxxC.css.br"
  },
  "/_nuxt/IFDEn21P.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"b9d-Rs3EmLlO9w7HFhET/EV8gUYaF+I\"",
    "mtime": "2026-12-09T01:38:52.917Z",
    "size": 2973,
    "path": "../public/_nuxt/IFDEn21P.js.gz"
  },
  "/_nuxt/GearCard.Cfm4CuOU.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1a3-EvwxNjNg7P0PcK/ejFVo+2gQoGc\"",
    "mtime": "2026-12-09T01:38:52.907Z",
    "size": 419,
    "path": "../public/_nuxt/GearCard.Cfm4CuOU.css.gz"
  },
  "/_nuxt/ImageLightbox.Cg7iaxxC.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2ee-jgZA/UBoMp5QYyd54W5ZbRJ92wA\"",
    "mtime": "2026-12-09T01:38:52.927Z",
    "size": 750,
    "path": "../public/_nuxt/ImageLightbox.Cg7iaxxC.css.gz"
  },
  "/_nuxt/KeyboardShortcutsHelp.DT8MOaM_.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"8fe-SAjMHTgah+o458o8d6wHdngwCxw\"",
    "mtime": "2026-12-09T01:38:50.447Z",
    "size": 2302,
    "path": "../public/_nuxt/KeyboardShortcutsHelp.DT8MOaM_.css"
  },
  "/_nuxt/KeyboardShortcutsHelp.DT8MOaM_.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"22d-xuH+VYc+JuCyLnx3v+vB6fZCfAA\"",
    "mtime": "2026-12-09T01:38:52.937Z",
    "size": 557,
    "path": "../public/_nuxt/KeyboardShortcutsHelp.DT8MOaM_.css.br"
  },
  "/_nuxt/KeyboardShortcutsHelp.DT8MOaM_.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2ac-6+1k+OMyIGMIqmIxp8mOGP6kBr4\"",
    "mtime": "2026-12-09T01:38:52.927Z",
    "size": 684,
    "path": "../public/_nuxt/KeyboardShortcutsHelp.DT8MOaM_.css.gz"
  },
  "/_nuxt/KrAcZJoe.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"19e-lmYojO9Uyycz3QKV74Hr/5GGUEY\"",
    "mtime": "2026-12-09T01:38:50.467Z",
    "size": 414,
    "path": "../public/_nuxt/KrAcZJoe.js"
  },
  "/_nuxt/LinkRules.rM13Y2fJ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"31d-4qx+wB+o0upp5yFZrvacms8ltWs\"",
    "mtime": "2026-12-09T01:38:50.447Z",
    "size": 797,
    "path": "../public/_nuxt/LinkRules.rM13Y2fJ.css"
  },
  "/_nuxt/M1eOKfOk.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"19a8-VE6p6YF1hLvrT4RixHTTKe8Muyc\"",
    "mtime": "2026-12-09T01:38:52.977Z",
    "size": 6568,
    "path": "../public/_nuxt/M1eOKfOk.js.br"
  },
  "/_nuxt/M1eOKfOk.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"602b-0gBCUvI7D3CXt7bGD5xeHgOReqk\"",
    "mtime": "2026-12-09T01:38:50.447Z",
    "size": 24619,
    "path": "../public/_nuxt/M1eOKfOk.js"
  },
  "/_nuxt/M1eOKfOk.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1c85-gxtWd3JuFkDQhKP7D0SahxRTPCY\"",
    "mtime": "2026-12-09T01:38:52.937Z",
    "size": 7301,
    "path": "../public/_nuxt/M1eOKfOk.js.gz"
  },
  "/_nuxt/Markdown.CjZpt5KG.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"14ac-tlBJeuBTBn+3TJE2/iZvH02izhw\"",
    "mtime": "2026-12-09T01:38:50.447Z",
    "size": 5292,
    "path": "../public/_nuxt/Markdown.CjZpt5KG.css"
  },
  "/_nuxt/Markdown.CjZpt5KG.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"404-RHiIEO7ktKFVRSG34jaT+OSSCbY\"",
    "mtime": "2026-12-09T01:38:52.957Z",
    "size": 1028,
    "path": "../public/_nuxt/Markdown.CjZpt5KG.css.br"
  },
  "/_nuxt/Markdown.CjZpt5KG.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4d6-G1xEpYOYA+OlUD/dxs+LNL30wrM\"",
    "mtime": "2026-12-09T01:38:52.957Z",
    "size": 1238,
    "path": "../public/_nuxt/Markdown.CjZpt5KG.css.gz"
  },
  "/_nuxt/MayJa23g.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1425-cV0wBiiN5Q0dE4k6ZV5qfchJvjY\"",
    "mtime": "2026-12-09T01:38:52.967Z",
    "size": 5157,
    "path": "../public/_nuxt/MayJa23g.js.br"
  },
  "/_nuxt/MayJa23g.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"42d0-hCrdkglKT3YyxKv35xVr4LT/7Zo\"",
    "mtime": "2026-12-09T01:38:50.447Z",
    "size": 17104,
    "path": "../public/_nuxt/MayJa23g.js"
  },
  "/_nuxt/MediaPicker.TTEldRhr.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"567-S0Bhn7So1M+n47zXxmHmykgfbQ4\"",
    "mtime": "2026-12-09T01:38:50.447Z",
    "size": 1383,
    "path": "../public/_nuxt/MediaPicker.TTEldRhr.css"
  },
  "/_nuxt/MayJa23g.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"165c-88xP85Yhg0O/GwONIHVL/BMn47g\"",
    "mtime": "2026-12-09T01:38:52.957Z",
    "size": 5724,
    "path": "../public/_nuxt/MayJa23g.js.gz"
  },
  "/_nuxt/MediaPicker.TTEldRhr.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"19d-+lqrAj9eeToKiIgJcDSzwmzDbSw\"",
    "mtime": "2026-12-09T01:38:52.957Z",
    "size": 413,
    "path": "../public/_nuxt/MediaPicker.TTEldRhr.css.br"
  },
  "/_nuxt/MediaWorkspace.CUS-_-7z.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"3b8-q65L/rrHJIh/2kBLP1ZhZS2eQsQ\"",
    "mtime": "2026-12-09T01:38:52.957Z",
    "size": 952,
    "path": "../public/_nuxt/MediaWorkspace.CUS-_-7z.css.br"
  },
  "/_nuxt/MediaWorkspace.CUS-_-7z.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"48c-+1vRECI9oRtsvNiWjM9ufAcuiSk\"",
    "mtime": "2026-12-09T01:38:52.957Z",
    "size": 1164,
    "path": "../public/_nuxt/MediaWorkspace.CUS-_-7z.css.gz"
  },
  "/_nuxt/MomentLinkCard.ou3eSmzt.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"9fc-hPgKSHD9ZQVMTEtEuqTC9it6Cp4\"",
    "mtime": "2026-12-09T01:38:50.457Z",
    "size": 2556,
    "path": "../public/_nuxt/MomentLinkCard.ou3eSmzt.css"
  },
  "/_nuxt/MediaWorkspace.CUS-_-7z.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"1919-w1FCJ6BLk0asT3Poo1tlEyWcdpU\"",
    "mtime": "2026-12-09T01:38:50.457Z",
    "size": 6425,
    "path": "../public/_nuxt/MediaWorkspace.CUS-_-7z.css"
  },
  "/_nuxt/MomentLinkCard.ou3eSmzt.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"24a-Sh9VMCU4NCWZ12Ukhk9v9m27A1E\"",
    "mtime": "2026-12-09T01:38:52.967Z",
    "size": 586,
    "path": "../public/_nuxt/MomentLinkCard.ou3eSmzt.css.br"
  },
  "/_nuxt/PostTabs.B58OjMzM.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1df-T5yUf0yPDN/rxskgOAQUMPzk5UU\"",
    "mtime": "2026-12-09T01:38:50.447Z",
    "size": 479,
    "path": "../public/_nuxt/PostTabs.B58OjMzM.css"
  },
  "/_nuxt/MomentLinkCard.ou3eSmzt.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2e0-HSL7RrN8S/2ZiH4qvq0VePFaLMI\"",
    "mtime": "2026-12-09T01:38:52.957Z",
    "size": 736,
    "path": "../public/_nuxt/MomentLinkCard.ou3eSmzt.css.gz"
  },
  "/_nuxt/PostWorkspace.CqUAhDCV.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"5514-iB3VzBBZHp64E9mSwVYZKAsrUmc\"",
    "mtime": "2026-12-09T01:38:50.457Z",
    "size": 21780,
    "path": "../public/_nuxt/PostWorkspace.CqUAhDCV.css"
  },
  "/_nuxt/PostWorkspace.CqUAhDCV.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"702-81vd9tfJYozgWTLVM6n2mKBCdfc\"",
    "mtime": "2026-12-09T01:38:53.027Z",
    "size": 1794,
    "path": "../public/_nuxt/PostWorkspace.CqUAhDCV.css.br"
  },
  "/_nuxt/ProfileContent.Dm4VmRRV.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"dd5-O9A5FEg2fPj4cxNMY9pyOuvaz38\"",
    "mtime": "2026-12-09T01:38:50.457Z",
    "size": 3541,
    "path": "../public/_nuxt/ProfileContent.Dm4VmRRV.css"
  },
  "/_nuxt/ProfileContent.Dm4VmRRV.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"334-UVh9PwKHTYW5Fc/Z1g8uuFSLHLQ\"",
    "mtime": "2026-12-09T01:38:52.987Z",
    "size": 820,
    "path": "../public/_nuxt/ProfileContent.Dm4VmRRV.css.br"
  },
  "/_nuxt/PostWorkspace.CqUAhDCV.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"90e-xwMZQbmS7cfzK+9/6D6oU4VLZI0\"",
    "mtime": "2026-12-09T01:38:52.977Z",
    "size": 2318,
    "path": "../public/_nuxt/PostWorkspace.CqUAhDCV.css.gz"
  },
  "/_nuxt/ProfileContent.Dm4VmRRV.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3df-A4xSPkqnNVrer4OLxgUwCDlB4QI\"",
    "mtime": "2026-12-09T01:38:52.977Z",
    "size": 991,
    "path": "../public/_nuxt/ProfileContent.Dm4VmRRV.css.gz"
  },
  "/_nuxt/MediaPicker.TTEldRhr.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"20a-t4AW87DOSVxleI4NpmgNTXi2aSc\"",
    "mtime": "2026-12-09T01:38:52.957Z",
    "size": 522,
    "path": "../public/_nuxt/MediaPicker.TTEldRhr.css.gz"
  },
  "/_nuxt/QDM7NI5B.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"28b5-1WBWPAhxLwgPhJ2+7rXLP0/Zr0g\"",
    "mtime": "2026-12-09T01:38:50.457Z",
    "size": 10421,
    "path": "../public/_nuxt/QDM7NI5B.js"
  },
  "/_nuxt/QDM7NI5B.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"f23-DtzviXe1u1lkZpq7NZ032p2nu0A\"",
    "mtime": "2026-12-09T01:38:52.987Z",
    "size": 3875,
    "path": "../public/_nuxt/QDM7NI5B.js.gz"
  },
  "/_nuxt/QDM7NI5B.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"db1-fia1nPum/5WWHj5jYYnBPbR5Yao\"",
    "mtime": "2026-12-09T01:38:52.997Z",
    "size": 3505,
    "path": "../public/_nuxt/QDM7NI5B.js.br"
  },
  "/_nuxt/RssSubscribeModal.BFIxYZlL.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"13cb-luqeC99QtU5Vf3dOJSt1FkKKbtE\"",
    "mtime": "2026-12-09T01:38:50.537Z",
    "size": 5067,
    "path": "../public/_nuxt/RssSubscribeModal.BFIxYZlL.css"
  },
  "/_nuxt/RssSubscribeModal.BFIxYZlL.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"40d-Ous9iNtNnaHJewzf6DjCcYTH3KE\"",
    "mtime": "2026-12-09T01:38:52.997Z",
    "size": 1037,
    "path": "../public/_nuxt/RssSubscribeModal.BFIxYZlL.css.br"
  },
  "/_nuxt/RssSubscribeModal.BFIxYZlL.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4cf-Oe5h6yR8QSS54CNW/wlbVXNP2UY\"",
    "mtime": "2026-12-09T01:38:52.987Z",
    "size": 1231,
    "path": "../public/_nuxt/RssSubscribeModal.BFIxYZlL.css.gz"
  },
  "/_nuxt/S1gRNif9.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"668-ga9FusEtJxzv+I+0N7DeK206kpg\"",
    "mtime": "2026-12-09T01:38:50.457Z",
    "size": 1640,
    "path": "../public/_nuxt/S1gRNif9.js"
  },
  "/_nuxt/S1gRNif9.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"303-5C77f/yl2cwFh5nKlNx2w+ywtWU\"",
    "mtime": "2026-12-09T01:38:52.987Z",
    "size": 771,
    "path": "../public/_nuxt/S1gRNif9.js.gz"
  },
  "/_nuxt/SearchHighlight.CNRB9JXD.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"6c-um8wUmJgjaYDcenMdgq2jwGq5nA\"",
    "mtime": "2026-12-09T01:38:50.537Z",
    "size": 108,
    "path": "../public/_nuxt/SearchHighlight.CNRB9JXD.css"
  },
  "/_nuxt/SearchModal.BVfzjph6.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"157f-dmDiFBax9zhqPrKEyxmJAr3w4Ic\"",
    "mtime": "2026-12-09T01:38:50.457Z",
    "size": 5503,
    "path": "../public/_nuxt/SearchModal.BVfzjph6.css"
  },
  "/_nuxt/SearchModal.BVfzjph6.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"44e-VnvcLLqpblrFpsuKhHRRaqLsoE8\"",
    "mtime": "2026-12-09T01:38:53.007Z",
    "size": 1102,
    "path": "../public/_nuxt/SearchModal.BVfzjph6.css.br"
  },
  "/_nuxt/SearchModal.BVfzjph6.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"515-Qn8sYymAi0TpbqiI6+rcX2QGhl8\"",
    "mtime": "2026-12-09T01:38:52.997Z",
    "size": 1301,
    "path": "../public/_nuxt/SearchModal.BVfzjph6.css.gz"
  },
  "/_nuxt/SiteSettingsPreview.BKP3J_4h.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"300-UMisisk50z0ouWV6CXtDvzHxcrg\"",
    "mtime": "2026-12-09T01:38:50.457Z",
    "size": 768,
    "path": "../public/_nuxt/SiteSettingsPreview.BKP3J_4h.css"
  },
  "/_nuxt/S1gRNif9.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2a0-IBMKeI2VOjq7Xpbt06Z4NowOHmU\"",
    "mtime": "2026-12-09T01:38:52.987Z",
    "size": 672,
    "path": "../public/_nuxt/S1gRNif9.js.br"
  },
  "/_nuxt/StickyHeader.B23j5jvv.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1c8-O+RZ4nx/QCcd0jHrGHrDIPIrbLI\"",
    "mtime": "2026-12-09T01:38:53.007Z",
    "size": 456,
    "path": "../public/_nuxt/StickyHeader.B23j5jvv.css.br"
  },
  "/_nuxt/StickyHeader.B23j5jvv.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"699-Jd+WzmTXDlR2L5sIyKbsB1DnbHQ\"",
    "mtime": "2026-12-09T01:38:50.487Z",
    "size": 1689,
    "path": "../public/_nuxt/StickyHeader.B23j5jvv.css"
  },
  "/_nuxt/StickyHeader.B23j5jvv.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"244-ZGlN+usnORDWOyuYooyYNUxg3+4\"",
    "mtime": "2026-12-09T01:38:53.007Z",
    "size": 580,
    "path": "../public/_nuxt/StickyHeader.B23j5jvv.css.gz"
  },
  "/_nuxt/TrafficMap.ChA1ELe1.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"176-R4ug7OQBmqyKrLsn5uwI+Y4JZoc\"",
    "mtime": "2026-12-09T01:38:53.017Z",
    "size": 374,
    "path": "../public/_nuxt/TrafficMap.ChA1ELe1.css.br"
  },
  "/_nuxt/TrafficMap.ChA1ELe1.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"4ea-Mx2FJmHu00y/VsXrJjpwVNYdmjo\"",
    "mtime": "2026-12-09T01:38:50.467Z",
    "size": 1258,
    "path": "../public/_nuxt/TrafficMap.ChA1ELe1.css"
  },
  "/_nuxt/TrafficMap.ChA1ELe1.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1e3-Ja8klk75XLRxzYFX0HAuLBb62zE\"",
    "mtime": "2026-12-09T01:38:53.007Z",
    "size": 483,
    "path": "../public/_nuxt/TrafficMap.ChA1ELe1.css.gz"
  },
  "/_nuxt/TrendBars.CPkMofF8.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"373-wmpdOimFPOq80k8Rh4Wt7OGv8+c\"",
    "mtime": "2026-12-09T01:38:50.527Z",
    "size": 883,
    "path": "../public/_nuxt/TrendBars.CPkMofF8.css"
  },
  "/_nuxt/UDAoOKhL.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"e20-1Bnc+Gh7eDS5gOznt6cKRITNyPE\"",
    "mtime": "2026-12-09T01:38:53.037Z",
    "size": 3616,
    "path": "../public/_nuxt/UDAoOKhL.js.br"
  },
  "/_nuxt/UDAoOKhL.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"2b70-ZhAO+7XViZzyQqIa/8kdntldjKk\"",
    "mtime": "2026-12-09T01:38:50.457Z",
    "size": 11120,
    "path": "../public/_nuxt/UDAoOKhL.js"
  },
  "/_nuxt/UDAoOKhL.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"f9f-HARf8nMu0E3aXQpFTjnbCskVgZM\"",
    "mtime": "2026-12-09T01:38:53.017Z",
    "size": 3999,
    "path": "../public/_nuxt/UDAoOKhL.js.gz"
  },
  "/_nuxt/VK7z0fqW.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"111b3-paomE3d5Mdo6dM/T2VJ6kB6pybw\"",
    "mtime": "2026-12-09T01:38:50.467Z",
    "size": 70067,
    "path": "../public/_nuxt/VK7z0fqW.js"
  },
  "/_nuxt/VK7z0fqW.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1df8-32F2+o2Xpp+xRRhG/D7ZHoWOWFA\"",
    "mtime": "2026-12-09T01:38:53.147Z",
    "size": 7672,
    "path": "../public/_nuxt/VK7z0fqW.js.br"
  },
  "/_nuxt/VK7z0fqW.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"239f-0UilQmDipkYLMps6vs96Ipi9yKM\"",
    "mtime": "2026-12-09T01:38:53.027Z",
    "size": 9119,
    "path": "../public/_nuxt/VK7z0fqW.js.gz"
  },
  "/_nuxt/W51bs_LS.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"578-93tXsA5vMC1fSFnRjLLMWQ54Bts\"",
    "mtime": "2026-12-09T01:38:50.467Z",
    "size": 1400,
    "path": "../public/_nuxt/W51bs_LS.js"
  },
  "/_nuxt/W51bs_LS.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2ba-40yH2VQBy/DZBn1b41bEsmTkvwM\"",
    "mtime": "2026-12-09T01:38:53.027Z",
    "size": 698,
    "path": "../public/_nuxt/W51bs_LS.js.br"
  },
  "/_nuxt/W51bs_LS.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"314-7d4PT+BEp2A5I9d7T2+42KMTGyA\"",
    "mtime": "2026-12-09T01:38:53.027Z",
    "size": 788,
    "path": "../public/_nuxt/W51bs_LS.js.gz"
  },
  "/_nuxt/Yc3sfsTR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"213-PqAW/pZfP9Fz/tMYKvwpRSvfk1s\"",
    "mtime": "2026-12-09T01:38:50.467Z",
    "size": 531,
    "path": "../public/_nuxt/Yc3sfsTR.js"
  },
  "/_nuxt/_id_.4kwukFwJ.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"4d43-m7fdAmGrKHLWPdu3D2A3371VfgU\"",
    "mtime": "2026-12-09T01:38:50.467Z",
    "size": 19779,
    "path": "../public/_nuxt/_id_.4kwukFwJ.css"
  },
  "/_nuxt/_id_.4kwukFwJ.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"b21-pL44uRaVk0mvfszOJDSXF5s9n+Y\"",
    "mtime": "2026-12-09T01:38:53.067Z",
    "size": 2849,
    "path": "../public/_nuxt/_id_.4kwukFwJ.css.br"
  },
  "/_nuxt/_id_.4kwukFwJ.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"cb3-LqD0mJfYHOJwvaKKhxlliw/CdXo\"",
    "mtime": "2026-12-09T01:38:53.037Z",
    "size": 3251,
    "path": "../public/_nuxt/_id_.4kwukFwJ.css.gz"
  },
  "/_nuxt/_id_.BizJO95n.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"ab9-3OO0M4zf7csIGM3QMiXWAI6GnbU\"",
    "mtime": "2026-12-09T01:38:50.467Z",
    "size": 2745,
    "path": "../public/_nuxt/_id_.BizJO95n.css"
  },
  "/_nuxt/_id_.BizJO95n.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"296-T5Kb7aoymWxPMmU2HP1isSIikag\"",
    "mtime": "2026-12-09T01:38:53.047Z",
    "size": 662,
    "path": "../public/_nuxt/_id_.BizJO95n.css.br"
  },
  "/_nuxt/_id_.BizJO95n.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"332-CcaBba31neHJVR/vNjArryZm/dM\"",
    "mtime": "2026-12-09T01:38:53.037Z",
    "size": 818,
    "path": "../public/_nuxt/_id_.BizJO95n.css.gz"
  },
  "/_nuxt/_id_.D0vo5rLD.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"a3d-Yd5T9H6BcsM9t5WJolDmY+GBSUM\"",
    "mtime": "2026-12-09T01:38:50.467Z",
    "size": 2621,
    "path": "../public/_nuxt/_id_.D0vo5rLD.css"
  },
  "/_nuxt/_id_.D0vo5rLD.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"24b-D8HLDWO21VIJIBBAsEZcbMwu0JA\"",
    "mtime": "2026-12-09T01:38:53.047Z",
    "size": 587,
    "path": "../public/_nuxt/_id_.D0vo5rLD.css.br"
  },
  "/_nuxt/_id_.D0vo5rLD.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2ca-2Z1MJygJIZ10L2J8/d7/AlBdIGs\"",
    "mtime": "2026-12-09T01:38:53.047Z",
    "size": 714,
    "path": "../public/_nuxt/_id_.D0vo5rLD.css.gz"
  },
  "/_nuxt/_id_.DSqE2edS.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"9c4-wfIGEVniyweXRVd3tzwl1JH34EI\"",
    "mtime": "2026-12-09T01:38:50.467Z",
    "size": 2500,
    "path": "../public/_nuxt/_id_.DSqE2edS.css"
  },
  "/_nuxt/_id_.DSqE2edS.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"2b8-me8hO+GEdmWZDoLJ5JBHiJgafi4\"",
    "mtime": "2026-12-09T01:38:53.057Z",
    "size": 696,
    "path": "../public/_nuxt/_id_.DSqE2edS.css.br"
  },
  "/_nuxt/_id_.DSytcppk.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"d90-AslGQOl7fuZyIyP7s3ObXYXOV0U\"",
    "mtime": "2026-12-09T01:38:50.467Z",
    "size": 3472,
    "path": "../public/_nuxt/_id_.DSytcppk.css"
  },
  "/_nuxt/_id_.DSytcppk.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"30a-6e7fsIScEkqP4+ONaONU71fb/a0\"",
    "mtime": "2026-12-09T01:38:53.057Z",
    "size": 778,
    "path": "../public/_nuxt/_id_.DSytcppk.css.br"
  },
  "/_nuxt/_id_.DSqE2edS.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"367-iDwNyWgn5KncVLhtBxUytP3OExU\"",
    "mtime": "2026-12-09T01:38:53.047Z",
    "size": 871,
    "path": "../public/_nuxt/_id_.DSqE2edS.css.gz"
  },
  "/_nuxt/_id_.DSytcppk.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3ab-3sDQH555q+9i/6zCAplFwIlk22M\"",
    "mtime": "2026-12-09T01:38:53.047Z",
    "size": 939,
    "path": "../public/_nuxt/_id_.DSytcppk.css.gz"
  },
  "/_nuxt/_name_.B9XTpE3q.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"772-qRuNxCtLjuzZVBAxFAvP7wxYuYw\"",
    "mtime": "2026-12-09T01:38:50.487Z",
    "size": 1906,
    "path": "../public/_nuxt/_name_.B9XTpE3q.css"
  },
  "/_nuxt/_name_.B9XTpE3q.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"216-zZOxnlPZ1L/9kHuJke20nymjPuk\"",
    "mtime": "2026-12-09T01:38:53.057Z",
    "size": 534,
    "path": "../public/_nuxt/_name_.B9XTpE3q.css.br"
  },
  "/_nuxt/_name_.B9XTpE3q.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"27d-IiEJOYW3r9haU/1KlUYx0bRL2ts\"",
    "mtime": "2026-12-09T01:38:53.057Z",
    "size": 637,
    "path": "../public/_nuxt/_name_.B9XTpE3q.css.gz"
  },
  "/_nuxt/about.JJ2e1xd3.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"10e0-cjDrxjO3cFSgnjnPejdrFDNou9s\"",
    "mtime": "2026-12-09T01:38:50.467Z",
    "size": 4320,
    "path": "../public/_nuxt/about.JJ2e1xd3.css"
  },
  "/_nuxt/about.JJ2e1xd3.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"36b-zUE/bySrkCB54/83EFuVK4b+300\"",
    "mtime": "2026-12-09T01:38:53.067Z",
    "size": 875,
    "path": "../public/_nuxt/about.JJ2e1xd3.css.br"
  },
  "/_nuxt/about.JJ2e1xd3.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"41e-+HHSg+lRZvpFIN8YaXPoIobVWpM\"",
    "mtime": "2026-12-09T01:38:53.057Z",
    "size": 1054,
    "path": "../public/_nuxt/about.JJ2e1xd3.css.gz"
  },
  "/_nuxt/account.BgyCX8w6.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"531-ZkDSIg/vtyVGIwpEk/lfCK4gXJ8\"",
    "mtime": "2026-12-09T01:38:50.467Z",
    "size": 1329,
    "path": "../public/_nuxt/account.BgyCX8w6.css"
  },
  "/_nuxt/account.BgyCX8w6.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1e6-XFAGZ/QbsaynbuppQlHbhL3Ocqs\"",
    "mtime": "2026-12-09T01:38:53.067Z",
    "size": 486,
    "path": "../public/_nuxt/account.BgyCX8w6.css.gz"
  },
  "/_nuxt/account.BgyCX8w6.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"187-fMMWyt0mGezrkyGPDTpaUAAaLAQ\"",
    "mtime": "2026-12-09T01:38:53.067Z",
    "size": 391,
    "path": "../public/_nuxt/account.BgyCX8w6.css.br"
  },
  "/_nuxt/admin.C1OMOeG5.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"2e71-qsvgjLX8mnnywQN1LU/AChqe9bM\"",
    "mtime": "2026-12-09T01:38:50.467Z",
    "size": 11889,
    "path": "../public/_nuxt/admin.C1OMOeG5.css"
  },
  "/_nuxt/admin.C1OMOeG5.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"71a-K37Lk9bvR621oBDY+WmW+dig0Ew\"",
    "mtime": "2026-12-09T01:38:53.087Z",
    "size": 1818,
    "path": "../public/_nuxt/admin.C1OMOeG5.css.br"
  },
  "/_nuxt/admin.berMewPd.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"4662-+OxC72rGS9UVLcDzlyZkcBX3MTc\"",
    "mtime": "2026-12-09T01:38:50.477Z",
    "size": 18018,
    "path": "../public/_nuxt/admin.berMewPd.css"
  },
  "/_nuxt/admin.C1OMOeG5.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"846-RLxII26ORaLMdplH256vjMivTQ8\"",
    "mtime": "2026-12-09T01:38:53.067Z",
    "size": 2118,
    "path": "../public/_nuxt/admin.C1OMOeG5.css.gz"
  },
  "/_nuxt/admin.berMewPd.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"b68-E4jswah0t5gCTGprJfAc568N5XU\"",
    "mtime": "2026-12-09T01:38:53.117Z",
    "size": 2920,
    "path": "../public/_nuxt/admin.berMewPd.css.br"
  },
  "/_nuxt/admin.berMewPd.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"cf9-KNEdEuGrFqXrEcCmefBJAjf41lE\"",
    "mtime": "2026-12-09T01:38:53.067Z",
    "size": 3321,
    "path": "../public/_nuxt/admin.berMewPd.css.gz"
  },
  "/_nuxt/albums.Bc-4ga_z.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"20a-O2th6H1DkKtUpxsxmwDJi7473Ns\"",
    "mtime": "2026-12-09T01:38:53.087Z",
    "size": 522,
    "path": "../public/_nuxt/albums.Bc-4ga_z.css.br"
  },
  "/_nuxt/albums.Bc-4ga_z.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"27d-INh15Ec7YEnQch2zoEe+ZYdsgww\"",
    "mtime": "2026-12-09T01:38:53.077Z",
    "size": 637,
    "path": "../public/_nuxt/albums.Bc-4ga_z.css.gz"
  },
  "/_nuxt/albums.D-fThQba.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"8c3-t/zKBccjGTK2I2PpSVTnJdu4kO4\"",
    "mtime": "2026-12-09T01:38:50.477Z",
    "size": 2243,
    "path": "../public/_nuxt/albums.D-fThQba.css"
  },
  "/_nuxt/albums.Bc-4ga_z.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"7fb-XW60cN5sGqnUHEsEv59oaXH9H3A\"",
    "mtime": "2026-12-09T01:38:50.477Z",
    "size": 2043,
    "path": "../public/_nuxt/albums.Bc-4ga_z.css"
  },
  "/_nuxt/albums.D-fThQba.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"287-/BUtStP4sKw82ilpLo4NK4tLdYk\"",
    "mtime": "2026-12-09T01:38:53.087Z",
    "size": 647,
    "path": "../public/_nuxt/albums.D-fThQba.css.br"
  },
  "/_nuxt/applications.C_y-Wiky.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"5d6-ogRACnJ9SmsrwB6nnTqHEPWeiKA\"",
    "mtime": "2026-12-09T01:38:50.477Z",
    "size": 1494,
    "path": "../public/_nuxt/applications.C_y-Wiky.css"
  },
  "/_nuxt/applications.C_y-Wiky.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1cb-Jzyqh1obltSgtJ9ScshceDZta00\"",
    "mtime": "2026-12-09T01:38:53.097Z",
    "size": 459,
    "path": "../public/_nuxt/applications.C_y-Wiky.css.br"
  },
  "/_nuxt/applications.C_y-Wiky.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"211-eYrGk6D1blOpJecqB4uf3ZIpyEk\"",
    "mtime": "2026-12-09T01:38:53.087Z",
    "size": 529,
    "path": "../public/_nuxt/applications.C_y-Wiky.css.gz"
  },
  "/_nuxt/archive.CW6GbX4s.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"1844-UwCWZADg8lHPUY60TiGH2MjoAM8\"",
    "mtime": "2026-12-09T01:38:50.477Z",
    "size": 6212,
    "path": "../public/_nuxt/archive.CW6GbX4s.css"
  },
  "/_nuxt/albums.D-fThQba.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"342-pX3Acpkj/dZJkyIjTZyhC0itzOQ\"",
    "mtime": "2026-12-09T01:38:53.087Z",
    "size": 834,
    "path": "../public/_nuxt/albums.D-fThQba.css.gz"
  },
  "/_nuxt/archive.CW6GbX4s.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"59f-uoT7+PB/BcAin9EWsQtKKT2Ry1Q\"",
    "mtime": "2026-12-09T01:38:53.097Z",
    "size": 1439,
    "path": "../public/_nuxt/archive.CW6GbX4s.css.gz"
  },
  "/_nuxt/archive.CW6GbX4s.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"4b6-xdDZ6zs3aG7zLivtsCDzS72+mqE\"",
    "mtime": "2026-12-09T01:38:53.117Z",
    "size": 1206,
    "path": "../public/_nuxt/archive.CW6GbX4s.css.br"
  },
  "/_nuxt/audit.BLjZ1iVG.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"4b5-pFLMd0F8+j/S6B755Y897GS2LnY\"",
    "mtime": "2026-12-09T01:38:50.527Z",
    "size": 1205,
    "path": "../public/_nuxt/audit.BLjZ1iVG.css"
  },
  "/_nuxt/audit.BLjZ1iVG.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"178-IfVNr4Xi+nplQUU4RqpyJKsZleM\"",
    "mtime": "2026-12-09T01:38:53.097Z",
    "size": 376,
    "path": "../public/_nuxt/audit.BLjZ1iVG.css.br"
  },
  "/_nuxt/audit.BLjZ1iVG.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1da-dAoV3LFs1ZB1YukicPvwaWg8Qw0\"",
    "mtime": "2026-12-09T01:38:53.097Z",
    "size": 474,
    "path": "../public/_nuxt/audit.BLjZ1iVG.css.gz"
  },
  "/_nuxt/b0UxiEg5.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"20fa-Pt23Zf9at3hfxgT26M69yKAV8Ek\"",
    "mtime": "2026-12-09T01:38:50.477Z",
    "size": 8442,
    "path": "../public/_nuxt/b0UxiEg5.js"
  },
  "/_nuxt/b0UxiEg5.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"b15-ueKK1eBZ4olKm9fMRU1adWljWwo\"",
    "mtime": "2026-12-09T01:38:53.137Z",
    "size": 2837,
    "path": "../public/_nuxt/b0UxiEg5.js.br"
  },
  "/_nuxt/b0UxiEg5.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"c5e-2Cs7bB6ytEs3/6SyT3USLV2aEi4\"",
    "mtime": "2026-12-09T01:38:53.117Z",
    "size": 3166,
    "path": "../public/_nuxt/b0UxiEg5.js.gz"
  },
  "/_nuxt/bd_DtobO.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"218d-qu/B71TArdlvHa0ann13lvLBkdA\"",
    "mtime": "2026-12-09T01:38:53.187Z",
    "size": 8589,
    "path": "../public/_nuxt/bd_DtobO.js.br"
  },
  "/_nuxt/bd_DtobO.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"7fd8-TvabAEKJ6xvJprm/yJFE5bm3MLE\"",
    "mtime": "2026-12-09T01:38:50.477Z",
    "size": 32728,
    "path": "../public/_nuxt/bd_DtobO.js"
  },
  "/_nuxt/bd_DtobO.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2588-WwFOqv2yD5qGj0bXWF7XNkHroN4\"",
    "mtime": "2026-12-09T01:38:53.117Z",
    "size": 9608,
    "path": "../public/_nuxt/bd_DtobO.js.gz"
  },
  "/_nuxt/bug3O2un.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"38b6-2aI7JqldTqADNlqZVeOaEwzxpPs\"",
    "mtime": "2026-12-09T01:38:50.477Z",
    "size": 14518,
    "path": "../public/_nuxt/bug3O2un.js"
  },
  "/_nuxt/bug3O2un.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"ef9-EnxuONIC5prOEBsJ6HFBOtlqwAk\"",
    "mtime": "2026-12-09T01:38:53.147Z",
    "size": 3833,
    "path": "../public/_nuxt/bug3O2un.js.br"
  },
  "/_nuxt/bug3O2un.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"10bb-9uf6xMfSq0OKMyN+yneqAE/o8fg\"",
    "mtime": "2026-12-09T01:38:53.137Z",
    "size": 4283,
    "path": "../public/_nuxt/bug3O2un.js.gz"
  },
  "/_nuxt/cDRNpE4r.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"e83a-9mJhDjm58E24G1+QKdGrRaEjVqY\"",
    "mtime": "2026-12-09T01:38:50.477Z",
    "size": 59450,
    "path": "../public/_nuxt/cDRNpE4r.js"
  },
  "/_nuxt/cDRNpE4r.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1252-3XkUOyyE/MGL4F0PJSZEmRJUUuM\"",
    "mtime": "2026-12-09T01:38:53.197Z",
    "size": 4690,
    "path": "../public/_nuxt/cDRNpE4r.js.br"
  },
  "/_nuxt/cDRNpE4r.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"162d-DtKgZVC7dqLvyREEVt1WnDopkWA\"",
    "mtime": "2026-12-09T01:38:53.147Z",
    "size": 5677,
    "path": "../public/_nuxt/cDRNpE4r.js.gz"
  },
  "/_nuxt/comments.B65JscRb.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"ed5-PjcGh/0AYALbye04Yix3Oc822HI\"",
    "mtime": "2026-12-09T01:38:50.477Z",
    "size": 3797,
    "path": "../public/_nuxt/comments.B65JscRb.css"
  },
  "/_nuxt/comments.B65JscRb.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"2e3-IOI+pA0c7FeJ+2P9YzWgXbmdbK8\"",
    "mtime": "2026-12-09T01:38:53.147Z",
    "size": 739,
    "path": "../public/_nuxt/comments.B65JscRb.css.br"
  },
  "/_nuxt/comments.B65JscRb.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"384-Jq1v403LaBiMEM+FrK9IoWYw3pU\"",
    "mtime": "2026-12-09T01:38:53.147Z",
    "size": 900,
    "path": "../public/_nuxt/comments.B65JscRb.css.gz"
  },
  "/_nuxt/common.CMjohZjG.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"6e25-Xlx7ktPUwGdBF/kSGfpkWUtDrSE\"",
    "mtime": "2026-12-09T01:38:50.477Z",
    "size": 28197,
    "path": "../public/_nuxt/common.CMjohZjG.css"
  },
  "/_nuxt/common.CMjohZjG.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"101a-zaLoKz7oN6B9gbU2gqeUPSYCH5Y\"",
    "mtime": "2026-12-09T01:38:53.207Z",
    "size": 4122,
    "path": "../public/_nuxt/common.CMjohZjG.css.br"
  },
  "/_nuxt/common.CMjohZjG.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"123d-ItdW2kWEm1bYX+sForMoW5b8/aE\"",
    "mtime": "2026-12-09T01:38:53.147Z",
    "size": 4669,
    "path": "../public/_nuxt/common.CMjohZjG.css.gz"
  },
  "/_nuxt/display.BvWswHY6.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"4af-7iVM3A9sGofC2JbR4wkIlE5+zrI\"",
    "mtime": "2026-12-09T01:38:53.167Z",
    "size": 1199,
    "path": "../public/_nuxt/display.BvWswHY6.css.br"
  },
  "/_nuxt/display.BvWswHY6.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"17ed-xMDLsmoAzzCx84s9xItnS4UOKSc\"",
    "mtime": "2026-12-09T01:38:50.477Z",
    "size": 6125,
    "path": "../public/_nuxt/display.BvWswHY6.css"
  },
  "/_nuxt/display.BvWswHY6.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"581-zK3VdC8t7umuv4/BxBjpNeMHwUg\"",
    "mtime": "2026-12-09T01:38:53.167Z",
    "size": 1409,
    "path": "../public/_nuxt/display.BvWswHY6.css.gz"
  },
  "/_nuxt/entry.CYxJ0w63.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"107a2-XXJk1y0lezPb7X+Ug19+jbc4qHE\"",
    "mtime": "2026-12-09T01:38:50.527Z",
    "size": 67490,
    "path": "../public/_nuxt/entry.CYxJ0w63.css"
  },
  "/_nuxt/entry.CYxJ0w63.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"26b5-Dl2b3YYQDMczP4VEUvyRbyNmT/0\"",
    "mtime": "2026-12-09T01:38:53.277Z",
    "size": 9909,
    "path": "../public/_nuxt/entry.CYxJ0w63.css.br"
  },
  "/_nuxt/entry.CYxJ0w63.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2c24-w+5jT6wYw/Aq3n0DmV0GXilDDxc\"",
    "mtime": "2026-12-09T01:38:53.187Z",
    "size": 11300,
    "path": "../public/_nuxt/entry.CYxJ0w63.css.gz"
  },
  "/_nuxt/flash-comments.DPTBlrtG.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"65c-AWxYqwij9Ugr1eGXtnQicxTVfII\"",
    "mtime": "2026-12-09T01:38:50.487Z",
    "size": 1628,
    "path": "../public/_nuxt/flash-comments.DPTBlrtG.css"
  },
  "/_nuxt/flash-comments.DPTBlrtG.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"19f-aOpYMRtq1AdslP2aY+WGOygxXcw\"",
    "mtime": "2026-12-09T01:38:53.187Z",
    "size": 415,
    "path": "../public/_nuxt/flash-comments.DPTBlrtG.css.br"
  },
  "/_nuxt/flash-comments.DPTBlrtG.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"201-S8UiKNk6FYsuQgWLRSFJ1Mt5Bbg\"",
    "mtime": "2026-12-09T01:38:53.187Z",
    "size": 513,
    "path": "../public/_nuxt/flash-comments.DPTBlrtG.css.gz"
  },
  "/_nuxt/flash.DfsgJZ65.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"c5b-0g1BMpF3nS80lzp8DMC6PSFPaqo\"",
    "mtime": "2026-12-09T01:38:53.217Z",
    "size": 3163,
    "path": "../public/_nuxt/flash.DfsgJZ65.css.br"
  },
  "/_nuxt/flash.DfsgJZ65.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"5686-CNIp5CtrZArAMdwtq7n/S8uksEE\"",
    "mtime": "2026-12-09T01:38:50.487Z",
    "size": 22150,
    "path": "../public/_nuxt/flash.DfsgJZ65.css"
  },
  "/_nuxt/flash.DfsgJZ65.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"e06-cXaGex+K/89FEm/qDvFNRP8m9vM\"",
    "mtime": "2026-12-09T01:38:53.197Z",
    "size": 3590,
    "path": "../public/_nuxt/flash.DfsgJZ65.css.gz"
  },
  "/_nuxt/flashes.WuVwjk2p.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1a4-YXGEMwZhg79MQ9129kAZgQLbjbs\"",
    "mtime": "2026-12-09T01:38:53.207Z",
    "size": 420,
    "path": "../public/_nuxt/flashes.WuVwjk2p.css.br"
  },
  "/_nuxt/flashes.WuVwjk2p.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"597-YJbX1v0wCpCdKY5gayBXXh3LcCM\"",
    "mtime": "2026-12-09T01:38:50.487Z",
    "size": 1431,
    "path": "../public/_nuxt/flashes.WuVwjk2p.css"
  },
  "/_nuxt/flashes.WuVwjk2p.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"207-HQXxnv7NuQc8sU1FbNCqewLKaxU\"",
    "mtime": "2026-12-09T01:38:53.207Z",
    "size": 519,
    "path": "../public/_nuxt/flashes.WuVwjk2p.css.gz"
  },
  "/_nuxt/fsBS05R0.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"12e3-8VjrpqwhlPozhnYQ93BFZEPceSg\"",
    "mtime": "2026-12-09T01:38:50.487Z",
    "size": 4835,
    "path": "../public/_nuxt/fsBS05R0.js"
  },
  "/_nuxt/fsBS05R0.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"5f7-cx9ZPgY9XBqOLqtea++Xnlcb4qo\"",
    "mtime": "2026-12-09T01:38:53.207Z",
    "size": 1527,
    "path": "../public/_nuxt/fsBS05R0.js.br"
  },
  "/_nuxt/fsBS05R0.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"6c9-+45nCPShAeMFl/pn08gOUVceKeo\"",
    "mtime": "2026-12-09T01:38:53.207Z",
    "size": 1737,
    "path": "../public/_nuxt/fsBS05R0.js.gz"
  },
  "/_nuxt/gallery.BqYPlDsP.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"54e-1lNI+EI15ieNV4ipbO6ESiwYoDE\"",
    "mtime": "2026-12-09T01:38:53.217Z",
    "size": 1358,
    "path": "../public/_nuxt/gallery.BqYPlDsP.css.br"
  },
  "/_nuxt/gallery.BqYPlDsP.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"1911-L3KcDYFSUqaA4dJ4dp2dGCewYQU\"",
    "mtime": "2026-12-09T01:38:50.487Z",
    "size": 6417,
    "path": "../public/_nuxt/gallery.BqYPlDsP.css"
  },
  "/_nuxt/gallery.BqYPlDsP.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"641-bPf0H9dEY6xf9t7m42kZUrzRrUE\"",
    "mtime": "2026-12-09T01:38:53.207Z",
    "size": 1601,
    "path": "../public/_nuxt/gallery.BqYPlDsP.css.gz"
  },
  "/_nuxt/gallery.YvmWiUnG.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"239-2MDpIYrD3JxPKGeywj/2gRdV8EI\"",
    "mtime": "2026-12-09T01:38:50.487Z",
    "size": 569,
    "path": "../public/_nuxt/gallery.YvmWiUnG.css"
  },
  "/_nuxt/guestbook.CA6aeIdg.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"968-3femOTjviM5N7/Z4i8UjaHFAgbQ\"",
    "mtime": "2026-12-09T01:38:50.537Z",
    "size": 2408,
    "path": "../public/_nuxt/guestbook.CA6aeIdg.css"
  },
  "/_nuxt/guestbook.CA6aeIdg.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"201-tb/sxQBqMw0+Rvaj1wTak6Tq/jQ\"",
    "mtime": "2026-12-09T01:38:53.227Z",
    "size": 513,
    "path": "../public/_nuxt/guestbook.CA6aeIdg.css.br"
  },
  "/_nuxt/guestbook.DHxypf-6.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"6afe-Xa9ewOsSjnQXn5Jm5oE6D85gAo4\"",
    "mtime": "2026-12-09T01:38:50.497Z",
    "size": 27390,
    "path": "../public/_nuxt/guestbook.DHxypf-6.css"
  },
  "/_nuxt/guestbook.CA6aeIdg.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"279-8P/OnkZPHpGOQNSukaBggfc8s9A\"",
    "mtime": "2026-12-09T01:38:53.217Z",
    "size": 633,
    "path": "../public/_nuxt/guestbook.CA6aeIdg.css.gz"
  },
  "/_nuxt/guestbook.DHxypf-6.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"ffc-l/IupXe6A4ozXSXlHfj1EHhJMqk\"",
    "mtime": "2026-12-09T01:38:53.277Z",
    "size": 4092,
    "path": "../public/_nuxt/guestbook.DHxypf-6.css.br"
  },
  "/_nuxt/guestbook.DHxypf-6.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"11f9-CDgE7FfD9S0EJSxndxNGUpQhRxY\"",
    "mtime": "2026-12-09T01:38:53.227Z",
    "size": 4601,
    "path": "../public/_nuxt/guestbook.DHxypf-6.css.gz"
  },
  "/_nuxt/hO2zd0o9.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"6f9b-/G6OZ0eGTc31DBNDBx7x5al1rwo\"",
    "mtime": "2026-12-09T01:38:50.527Z",
    "size": 28571,
    "path": "../public/_nuxt/hO2zd0o9.js"
  },
  "/_nuxt/hO2zd0o9.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"217f-dO8dP5WgU2OyqZ4UbfetSdLFtss\"",
    "mtime": "2026-12-09T01:38:53.287Z",
    "size": 8575,
    "path": "../public/_nuxt/hO2zd0o9.js.br"
  },
  "/_nuxt/hO2zd0o9.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"24f2-y+TtC77I8HM2u048PgyZsWl5CjQ\"",
    "mtime": "2026-12-09T01:38:53.227Z",
    "size": 9458,
    "path": "../public/_nuxt/hO2zd0o9.js.gz"
  },
  "/_nuxt/j0UE5Zyl.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"84a-P+JAtMaIEJ48xNNjB8iiqzdL2jk\"",
    "mtime": "2026-12-09T01:38:50.487Z",
    "size": 2122,
    "path": "../public/_nuxt/j0UE5Zyl.js"
  },
  "/_nuxt/highlightCode.BBWNQrOK.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"2e4-OXgrmbnUGzc4xDxEaaDR5zC2T18\"",
    "mtime": "2026-12-09T01:38:50.487Z",
    "size": 740,
    "path": "../public/_nuxt/highlightCode.BBWNQrOK.css"
  },
  "/_nuxt/j0UE5Zyl.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"410-lVgk08jS30GYmKn9KhE6yMT7C5g\"",
    "mtime": "2026-12-09T01:38:53.247Z",
    "size": 1040,
    "path": "../public/_nuxt/j0UE5Zyl.js.br"
  },
  "/_nuxt/j0UE5Zyl.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"470-YGU2oqZQ9+DxurxmaVoXwrRCz9w\"",
    "mtime": "2026-12-09T01:38:53.247Z",
    "size": 1136,
    "path": "../public/_nuxt/j0UE5Zyl.js.gz"
  },
  "/_nuxt/j1JY089s.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"190-HX/XNOtXVfmmN1/V3yKxTCTMIh4\"",
    "mtime": "2026-12-09T01:38:50.487Z",
    "size": 400,
    "path": "../public/_nuxt/j1JY089s.js"
  },
  "/_nuxt/j5kF4EZ2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1aa-PKyJcyYWDLOqrBApocUcstCSOIc\"",
    "mtime": "2026-12-09T01:38:50.487Z",
    "size": 426,
    "path": "../public/_nuxt/j5kF4EZ2.js"
  },
  "/_nuxt/jpjTHx_U.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1799-RVSpwmFlWr304155DeHw/tJHj9Y\"",
    "mtime": "2026-12-09T01:38:50.497Z",
    "size": 6041,
    "path": "../public/_nuxt/jpjTHx_U.js"
  },
  "/_nuxt/jpjTHx_U.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"99a-HXamAzueofTsYhd9Aun0U2INFx4\"",
    "mtime": "2026-12-09T01:38:53.257Z",
    "size": 2458,
    "path": "../public/_nuxt/jpjTHx_U.js.br"
  },
  "/_nuxt/l2dvSKsk.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"10bb-hwtw5uSyabbDXHhL/Zp3/KgpxeI\"",
    "mtime": "2026-12-09T01:38:50.487Z",
    "size": 4283,
    "path": "../public/_nuxt/l2dvSKsk.js"
  },
  "/_nuxt/l2dvSKsk.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"5f7-M1KIZY7y0m/QfvJ3XWJm2UurTO8\"",
    "mtime": "2026-12-09T01:38:53.267Z",
    "size": 1527,
    "path": "../public/_nuxt/l2dvSKsk.js.br"
  },
  "/_nuxt/l2dvSKsk.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"76f-lo78uXBlbOoc/abyJh6yPCu9B2Y\"",
    "mtime": "2026-12-09T01:38:53.267Z",
    "size": 1903,
    "path": "../public/_nuxt/l2dvSKsk.js.gz"
  },
  "/_nuxt/links.BCFz2uKZ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"278-bxrblUEwrDPO1ZgWh5SGqEQysVU\"",
    "mtime": "2026-12-09T01:38:50.487Z",
    "size": 632,
    "path": "../public/_nuxt/links.BCFz2uKZ.css"
  },
  "/_nuxt/jpjTHx_U.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"a9c-4Bp7DSCNI3lZkHR3Wqo0wAflTLY\"",
    "mtime": "2026-12-09T01:38:53.257Z",
    "size": 2716,
    "path": "../public/_nuxt/jpjTHx_U.js.gz"
  },
  "/_nuxt/links.BJVSbpbU.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"3346-UEGBtc+FiAGS5ChXOlez7s9z16c\"",
    "mtime": "2026-12-09T01:38:50.497Z",
    "size": 13126,
    "path": "../public/_nuxt/links.BJVSbpbU.css"
  },
  "/_nuxt/links.BJVSbpbU.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"967-uKk+ALUqEu+vtdjllR7sb7rhBGU\"",
    "mtime": "2026-12-09T01:38:53.277Z",
    "size": 2407,
    "path": "../public/_nuxt/links.BJVSbpbU.css.gz"
  },
  "/_nuxt/login.BtA-wvdP.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"840-PkJlCBHBDQZPNiyP4iMlBX/4C4M\"",
    "mtime": "2026-12-09T01:38:50.527Z",
    "size": 2112,
    "path": "../public/_nuxt/login.BtA-wvdP.css"
  },
  "/_nuxt/links.BJVSbpbU.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"817-WCAfx308TvyjLXncXggmIeEAuLY\"",
    "mtime": "2026-12-09T01:38:53.297Z",
    "size": 2071,
    "path": "../public/_nuxt/links.BJVSbpbU.css.br"
  },
  "/_nuxt/login.BtA-wvdP.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"235-nvKddILjAxNW+1Ljoq8t+OQLTGM\"",
    "mtime": "2026-12-09T01:38:53.277Z",
    "size": 565,
    "path": "../public/_nuxt/login.BtA-wvdP.css.br"
  },
  "/_nuxt/login.BtA-wvdP.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2a8-ewKapd+OiRLyZeVVLJiOqek7QSw\"",
    "mtime": "2026-12-09T01:38:53.277Z",
    "size": 680,
    "path": "../public/_nuxt/login.BtA-wvdP.css.gz"
  },
  "/_nuxt/maintenance.BMS8aDW0.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"37c3-cksdo5z034oBG0QAD2OuAEX0Ba8\"",
    "mtime": "2026-12-09T01:38:50.537Z",
    "size": 14275,
    "path": "../public/_nuxt/maintenance.BMS8aDW0.css"
  },
  "/_nuxt/maintenance.BMS8aDW0.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"504-J2IrPYG3t/Gp5dCuiFsYMRraqr8\"",
    "mtime": "2026-12-09T01:38:53.277Z",
    "size": 1284,
    "path": "../public/_nuxt/maintenance.BMS8aDW0.css.gz"
  },
  "/_nuxt/media.FfP_SlDh.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"74-98wE3PYIdUyKfc3FVUcG0tdRP3Y\"",
    "mtime": "2026-12-09T01:38:50.497Z",
    "size": 116,
    "path": "../public/_nuxt/media.FfP_SlDh.css"
  },
  "/_nuxt/moment-comments.CUCGCuOG.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"4b4-ArXR866wYdG4KpytwQ/0fLZUlkY\"",
    "mtime": "2026-12-09T01:38:50.497Z",
    "size": 1204,
    "path": "../public/_nuxt/moment-comments.CUCGCuOG.css"
  },
  "/_nuxt/maintenance.BMS8aDW0.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"369-duuvt4yv7P2bkWP6hm7P8BnIfIA\"",
    "mtime": "2026-12-09T01:38:53.317Z",
    "size": 873,
    "path": "../public/_nuxt/maintenance.BMS8aDW0.css.br"
  },
  "/_nuxt/moment-comments.CUCGCuOG.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1cb-jQE8pB76pP3NtYXvQAzkNkfzPQc\"",
    "mtime": "2026-12-09T01:38:53.287Z",
    "size": 459,
    "path": "../public/_nuxt/moment-comments.CUCGCuOG.css.gz"
  },
  "/_nuxt/moments.Bty6qy4E.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"1d9b-W3g2zClnYDOogzB5HHp9egKgeyo\"",
    "mtime": "2026-12-09T01:38:50.537Z",
    "size": 7579,
    "path": "../public/_nuxt/moments.Bty6qy4E.css"
  },
  "/_nuxt/moments.Bty6qy4E.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"57e-LYV5CkyVoWRLAL/8S6/nuUS38h0\"",
    "mtime": "2026-12-09T01:38:53.307Z",
    "size": 1406,
    "path": "../public/_nuxt/moments.Bty6qy4E.css.br"
  },
  "/_nuxt/moment-comments.CUCGCuOG.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"179-OomQMt43yznxTz10b2Y3Pj+37yI\"",
    "mtime": "2026-12-09T01:38:53.287Z",
    "size": 377,
    "path": "../public/_nuxt/moment-comments.CUCGCuOG.css.br"
  },
  "/_nuxt/moments.Bty6qy4E.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"685-Bmxl1HDFa2hA1ER7OoFW7lQFybM\"",
    "mtime": "2026-12-09T01:38:53.287Z",
    "size": 1669,
    "path": "../public/_nuxt/moments.Bty6qy4E.css.gz"
  },
  "/_nuxt/moments.CBWGa3LP.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"19f5-8O4A1bwYScyn9KayGuXlxWM655w\"",
    "mtime": "2026-12-09T01:38:50.497Z",
    "size": 6645,
    "path": "../public/_nuxt/moments.CBWGa3LP.css"
  },
  "/_nuxt/moments.CBWGa3LP.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"2b0-dylYbmRbqjiAi55kUnMLDIHKuN8\"",
    "mtime": "2026-12-09T01:38:53.307Z",
    "size": 688,
    "path": "../public/_nuxt/moments.CBWGa3LP.css.br"
  },
  "/_nuxt/moments.CBWGa3LP.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"389-tXhr9fHn/cyL6Ic9tpLb6uFMDG0\"",
    "mtime": "2026-12-09T01:38:53.297Z",
    "size": 905,
    "path": "../public/_nuxt/moments.CBWGa3LP.css.gz"
  },
  "/_nuxt/nQL69U0D.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"18f-l4DEMH0UtKS0QPuu3GFFbXeKKBo\"",
    "mtime": "2026-12-09T01:38:50.497Z",
    "size": 399,
    "path": "../public/_nuxt/nQL69U0D.js"
  },
  "/_nuxt/new.DSAUk5b8.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"101-tnOm3XGWxBNr7Bo327siBq0LR8w\"",
    "mtime": "2026-12-09T01:38:50.507Z",
    "size": 257,
    "path": "../public/_nuxt/new.DSAUk5b8.css"
  },
  "/_nuxt/notifications.DMXPSWs1.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"11e6-KOVcK5xLY5RbRQTsIRLKS1NAyxI\"",
    "mtime": "2026-12-09T01:38:50.497Z",
    "size": 4582,
    "path": "../public/_nuxt/notifications.DMXPSWs1.css"
  },
  "/_nuxt/notifications.DMXPSWs1.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"2ef-JEwfdT1vEhNS6J+n0aodwvyUpaw\"",
    "mtime": "2026-12-09T01:38:53.327Z",
    "size": 751,
    "path": "../public/_nuxt/notifications.DMXPSWs1.css.br"
  },
  "/_nuxt/notifications.DMXPSWs1.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"39c-h6HPV5lbedrpxEj02AlEHqVr80s\"",
    "mtime": "2026-12-09T01:38:53.307Z",
    "size": 924,
    "path": "../public/_nuxt/notifications.DMXPSWs1.css.gz"
  },
  "/_nuxt/operations.BvR0QSoP.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"355-tCzx2+jwUi3V3pfEufwL2DVuTDc\"",
    "mtime": "2026-12-09T01:38:50.497Z",
    "size": 853,
    "path": "../public/_nuxt/operations.BvR0QSoP.css"
  },
  "/_nuxt/pZoeg1md.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"3974-ALva4oLmMbkMv0wGyNN1Rcb++8U\"",
    "mtime": "2026-12-09T01:38:50.507Z",
    "size": 14708,
    "path": "../public/_nuxt/pZoeg1md.js"
  },
  "/_nuxt/pZoeg1md.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"c35-XGip0KG+HR9BXaUt/pVgAvT7sjI\"",
    "mtime": "2026-12-09T01:38:53.317Z",
    "size": 3125,
    "path": "../public/_nuxt/pZoeg1md.js.gz"
  },
  "/_nuxt/pages.CHli1b21.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"26a5-9Zq12eqoI21hCqisUIUkLJADRDs\"",
    "mtime": "2026-12-09T01:38:50.497Z",
    "size": 9893,
    "path": "../public/_nuxt/pages.CHli1b21.css"
  },
  "/_nuxt/pZoeg1md.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"a98-1KHIIGgRaGs1C+HRzb4gpLKwpLE\"",
    "mtime": "2026-12-09T01:38:53.337Z",
    "size": 2712,
    "path": "../public/_nuxt/pZoeg1md.js.br"
  },
  "/_nuxt/pages.CHli1b21.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"7e0-Fdflk7WGpNCq19leU76lfOBvvLY\"",
    "mtime": "2026-12-09T01:38:53.317Z",
    "size": 2016,
    "path": "../public/_nuxt/pages.CHli1b21.css.gz"
  },
  "/_nuxt/pf2z5xps.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1fee-8GAipIoLK89a2iOPwerGxE/v3k0\"",
    "mtime": "2026-12-09T01:38:53.357Z",
    "size": 8174,
    "path": "../public/_nuxt/pf2z5xps.js.br"
  },
  "/_nuxt/pages.CHli1b21.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"6cd-VvnXeVBojU/BIN2oG5iPf4fqYHM\"",
    "mtime": "2026-12-09T01:38:53.327Z",
    "size": 1741,
    "path": "../public/_nuxt/pages.CHli1b21.css.br"
  },
  "/_nuxt/pf2z5xps.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"6ca5-EcyfyERoQbXXiLc2HPlYh+Z06PE\"",
    "mtime": "2026-12-09T01:38:50.517Z",
    "size": 27813,
    "path": "../public/_nuxt/pf2z5xps.js"
  },
  "/_nuxt/pf2z5xps.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2400-I71SxHWYADIWkjhFm3+2p0s6e+4\"",
    "mtime": "2026-12-09T01:38:53.327Z",
    "size": 9216,
    "path": "../public/_nuxt/pf2z5xps.js.gz"
  },
  "/_nuxt/posts.B1XkE1Z7.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"dea-s4P2fRdbXLLV6ncURflsFkkYTX4\"",
    "mtime": "2026-12-09T01:38:50.497Z",
    "size": 3562,
    "path": "../public/_nuxt/posts.B1XkE1Z7.css"
  },
  "/_nuxt/posts.B1XkE1Z7.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"357-uVt6UMnH6lHacr7STUfxwuXSMVw\"",
    "mtime": "2026-12-09T01:38:53.327Z",
    "size": 855,
    "path": "../public/_nuxt/posts.B1XkE1Z7.css.br"
  },
  "/_nuxt/posts.B1XkE1Z7.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3fe-HvNDFwJQPWNiOKcRhOqk3xfN4Pw\"",
    "mtime": "2026-12-09T01:38:53.327Z",
    "size": 1022,
    "path": "../public/_nuxt/posts.B1XkE1Z7.css.gz"
  },
  "/_nuxt/preview.ivcJKBJ0.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"463-VaFVqSH/zctlyegKUYarIeGTnS4\"",
    "mtime": "2026-12-09T01:38:50.497Z",
    "size": 1123,
    "path": "../public/_nuxt/preview.ivcJKBJ0.css"
  },
  "/_nuxt/preview.ivcJKBJ0.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"160-/t5zo8vgVmccDE8IM9nUxEHySQE\"",
    "mtime": "2026-12-09T01:38:53.327Z",
    "size": 352,
    "path": "../public/_nuxt/preview.ivcJKBJ0.css.br"
  },
  "/_nuxt/preview.ivcJKBJ0.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1bc-jL+uljCxDLmmU8eeaWY/pas1xOc\"",
    "mtime": "2026-12-09T01:38:53.327Z",
    "size": 444,
    "path": "../public/_nuxt/preview.ivcJKBJ0.css.gz"
  },
  "/_nuxt/projects.D1SLvOWY.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"1d3d-8xmRcPOLzr0c/GTM38gKXtcWPpY\"",
    "mtime": "2026-12-09T01:38:50.507Z",
    "size": 7485,
    "path": "../public/_nuxt/projects.D1SLvOWY.css"
  },
  "/_nuxt/projects.D1SLvOWY.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"68f-cAGpjA6+s2CVkXgCR20riV3MemY\"",
    "mtime": "2026-12-09T01:38:53.327Z",
    "size": 1679,
    "path": "../public/_nuxt/projects.D1SLvOWY.css.gz"
  },
  "/_nuxt/projects.D1SLvOWY.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"59d-ynnYul5jv5A3zM/CivB+kfdlDqk\"",
    "mtime": "2026-12-09T01:38:53.347Z",
    "size": 1437,
    "path": "../public/_nuxt/projects.D1SLvOWY.css.br"
  },
  "/_nuxt/projects.DoBSm568.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"307-UR+7jMAsjL3z5I8np27Y2bTcsyg\"",
    "mtime": "2026-12-09T01:38:50.497Z",
    "size": 775,
    "path": "../public/_nuxt/projects.DoBSm568.css"
  },
  "/_nuxt/prompts.BdpeSlOs.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"6a22-E3tDLeBiFMbglLEw4zGGjUXMAv0\"",
    "mtime": "2026-12-09T01:38:50.507Z",
    "size": 27170,
    "path": "../public/_nuxt/prompts.BdpeSlOs.css"
  },
  "/_nuxt/prompts.BdpeSlOs.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"ffc-QjrTgHx2FN6Rag1/RSj/hpC+Fgw\"",
    "mtime": "2026-12-09T01:38:53.397Z",
    "size": 4092,
    "path": "../public/_nuxt/prompts.BdpeSlOs.css.br"
  },
  "/_nuxt/qUrQZn3s.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"2e4b-a7DSsP3OS/ytwbAUu6jjDQMzEkY\"",
    "mtime": "2026-12-09T01:38:50.507Z",
    "size": 11851,
    "path": "../public/_nuxt/qUrQZn3s.js"
  },
  "/_nuxt/prompts.BdpeSlOs.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"123b-xlFcGDpHzv8YYo+gIpqET+7WKq8\"",
    "mtime": "2026-12-09T01:38:53.347Z",
    "size": 4667,
    "path": "../public/_nuxt/prompts.BdpeSlOs.css.gz"
  },
  "/_nuxt/qUrQZn3s.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"fa7-ITpTqg7PLBMkXH0K308NIMid/Js\"",
    "mtime": "2026-12-09T01:38:53.387Z",
    "size": 4007,
    "path": "../public/_nuxt/qUrQZn3s.js.br"
  },
  "/_nuxt/qUrQZn3s.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1183-zAVr+lVbO+SOi+4MEwjJdG3AuQ8\"",
    "mtime": "2026-12-09T01:38:53.347Z",
    "size": 4483,
    "path": "../public/_nuxt/qUrQZn3s.js.gz"
  },
  "/_nuxt/query.BIlUz71s.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"b03-TgvKBiI0V7Zbk7WgS6e7pMos5wc\"",
    "mtime": "2026-12-09T01:38:50.507Z",
    "size": 2819,
    "path": "../public/_nuxt/query.BIlUz71s.css"
  },
  "/_nuxt/query.BIlUz71s.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2e9-2b1EdtQrK8Yl6KPdJN7NRJA8UMU\"",
    "mtime": "2026-12-09T01:38:53.347Z",
    "size": 745,
    "path": "../public/_nuxt/query.BIlUz71s.css.gz"
  },
  "/_nuxt/rrCkPE3N.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1f2-+xpzoDbOkJ5+th+DDB8cU2h3Whg\"",
    "mtime": "2026-12-09T01:38:50.507Z",
    "size": 498,
    "path": "../public/_nuxt/rrCkPE3N.js"
  },
  "/_nuxt/search.DL7FvX-A.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"a9f-29wnBRMQPltgdaInVNkfnIaVnX4\"",
    "mtime": "2026-12-09T01:38:50.507Z",
    "size": 2719,
    "path": "../public/_nuxt/search.DL7FvX-A.css"
  },
  "/_nuxt/search.DL7FvX-A.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"22a-WPYuvx1xIvJ5GirebqIlduDTUas\"",
    "mtime": "2026-12-09T01:38:53.377Z",
    "size": 554,
    "path": "../public/_nuxt/search.DL7FvX-A.css.br"
  },
  "/_nuxt/query.BIlUz71s.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"270-77ki2+fLAVQeuRpnGYeaCnumNjQ\"",
    "mtime": "2026-12-09T01:38:53.347Z",
    "size": 624,
    "path": "../public/_nuxt/query.BIlUz71s.css.br"
  },
  "/_nuxt/search.DL7FvX-A.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2a5-iNk2ye6jDhk9JzspFwizDlV6aTo\"",
    "mtime": "2026-12-09T01:38:53.357Z",
    "size": 677,
    "path": "../public/_nuxt/search.DL7FvX-A.css.gz"
  },
  "/_nuxt/settings.DmypgUUZ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1f4-1zrfJtWqVOeGYZH+NEuWLgfJ0S8\"",
    "mtime": "2026-12-09T01:38:50.507Z",
    "size": 500,
    "path": "../public/_nuxt/settings.DmypgUUZ.css"
  },
  "/_nuxt/setup.D1vdAVr9.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"412b-bUB08gpIPijqXWbMUwPnEKB5kyc\"",
    "mtime": "2026-12-09T01:38:50.507Z",
    "size": 16683,
    "path": "../public/_nuxt/setup.D1vdAVr9.css"
  },
  "/_nuxt/settings.CM5q3WiL.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1a0-rS+31SUD+7W5ibnzfd72iCZ3Kx4\"",
    "mtime": "2026-12-09T01:38:50.507Z",
    "size": 416,
    "path": "../public/_nuxt/settings.CM5q3WiL.css"
  },
  "/_nuxt/setup.D1vdAVr9.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"a4a-QSt2NPYYfFhWpy3HX1n6ZVd/hmI\"",
    "mtime": "2026-12-09T01:38:53.397Z",
    "size": 2634,
    "path": "../public/_nuxt/setup.D1vdAVr9.css.br"
  },
  "/_nuxt/setup.D1vdAVr9.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"bc5-mhDWt2hf41ksxXUOwh1V330NWsI\"",
    "mtime": "2026-12-09T01:38:53.377Z",
    "size": 3013,
    "path": "../public/_nuxt/setup.D1vdAVr9.css.gz"
  },
  "/_nuxt/shell-components.DyAIvf9T.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"d96f-VMWsJqNUoAM3UB6RIFZCUGCtI+Q\"",
    "mtime": "2026-12-09T01:38:50.507Z",
    "size": 55663,
    "path": "../public/_nuxt/shell-components.DyAIvf9T.css"
  },
  "/_nuxt/shell-components.DyAIvf9T.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1e1b-wIy8IlVs9pQJ0pYFe4Ig1aHH/gA\"",
    "mtime": "2026-12-09T01:38:53.487Z",
    "size": 7707,
    "path": "../public/_nuxt/shell-components.DyAIvf9T.css.br"
  },
  "/_nuxt/shell-components.DyAIvf9T.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"21f9-qJdQ4JcyiMhciodg8vDS+iUA0Kg\"",
    "mtime": "2026-12-09T01:38:53.387Z",
    "size": 8697,
    "path": "../public/_nuxt/shell-components.DyAIvf9T.css.gz"
  },
  "/_nuxt/site.bYG6bewK.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"3018-I9CwBnswafp0MXHNFdl8GoKcoMA\"",
    "mtime": "2026-12-09T01:38:50.517Z",
    "size": 12312,
    "path": "../public/_nuxt/site.bYG6bewK.css"
  },
  "/_nuxt/site.bYG6bewK.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"671-rSnh2QH7tgm/sRz42VoHlwrxNdA\"",
    "mtime": "2026-12-09T01:38:53.397Z",
    "size": 1649,
    "path": "../public/_nuxt/site.bYG6bewK.css.gz"
  },
  "/_nuxt/subscriptions.7XYpipoK.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"177a-JVJIzGVyfUXRtq+3DSON/nSRn3Y\"",
    "mtime": "2026-12-09T01:38:50.507Z",
    "size": 6010,
    "path": "../public/_nuxt/subscriptions.7XYpipoK.css"
  },
  "/_nuxt/site.bYG6bewK.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"529-spQAkgjM99w6CP5l8eItVrU3nfI\"",
    "mtime": "2026-12-09T01:38:53.397Z",
    "size": 1321,
    "path": "../public/_nuxt/site.bYG6bewK.css.br"
  },
  "/_nuxt/subscriptions.7XYpipoK.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"324-RQMSd9yON+RiKVIHJ2srfOqHFww\"",
    "mtime": "2026-12-09T01:38:53.397Z",
    "size": 804,
    "path": "../public/_nuxt/subscriptions.7XYpipoK.css.br"
  },
  "/_nuxt/subscriptions.7XYpipoK.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3d9-ZXkNAtYTm0/r7VV0VOjxx2WIskc\"",
    "mtime": "2026-12-09T01:38:53.397Z",
    "size": 985,
    "path": "../public/_nuxt/subscriptions.7XYpipoK.css.gz"
  },
  "/_nuxt/subscriptions.DN2drOXe.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"a05a-60Kk6NvKBplu2lpDHRAIiOch3mw\"",
    "mtime": "2026-12-09T01:38:50.517Z",
    "size": 41050,
    "path": "../public/_nuxt/subscriptions.DN2drOXe.css"
  },
  "/_nuxt/subscriptions.DN2drOXe.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1415-TA8zjh3aKC7DIxeWHaWaWuHx8ao\"",
    "mtime": "2026-12-09T01:38:53.397Z",
    "size": 5141,
    "path": "../public/_nuxt/subscriptions.DN2drOXe.css.gz"
  },
  "/_nuxt/subscriptions.DN2drOXe.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"105f-mT3s6qhQ/OUQw6K1dmV/XD/3w1I\"",
    "mtime": "2026-12-09T01:38:53.497Z",
    "size": 4191,
    "path": "../public/_nuxt/subscriptions.DN2drOXe.css.br"
  },
  "/_nuxt/tabs.B6JLkL0E.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"1fb9a-V4Lw0BWJ4FQ4ug8PnWBoI4i/+Lw\"",
    "mtime": "2026-12-09T01:38:50.517Z",
    "size": 129946,
    "path": "../public/_nuxt/tabs.B6JLkL0E.css"
  },
  "/_nuxt/tabs.B6JLkL0E.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"216a-3mIvC9Yh00tpzbsuKQi6KJHGxdQ\"",
    "mtime": "2026-12-09T01:38:53.727Z",
    "size": 8554,
    "path": "../public/_nuxt/tabs.B6JLkL0E.css.br"
  },
  "/_nuxt/tabs.B6JLkL0E.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2c07-Boir8/EEgsh/U1Xo0T6NRFpmAcg\"",
    "mtime": "2026-12-09T01:38:53.427Z",
    "size": 11271,
    "path": "../public/_nuxt/tabs.B6JLkL0E.css.gz"
  },
  "/_nuxt/taxonomy.CRByMs4K.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"6e5-oYRcqxfAq8MUEf+QMvTA0G3CIho\"",
    "mtime": "2026-12-09T01:38:50.517Z",
    "size": 1765,
    "path": "../public/_nuxt/taxonomy.CRByMs4K.css"
  },
  "/_nuxt/taxonomy.CRByMs4K.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1c6-1yApWVBpDGCVeA2S48XsoEWSuCw\"",
    "mtime": "2026-12-09T01:38:53.427Z",
    "size": 454,
    "path": "../public/_nuxt/taxonomy.CRByMs4K.css.br"
  },
  "/_nuxt/taxonomy.CRByMs4K.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"234-IhA/0p2v0u3e5Etlnfk3SoXhVXo\"",
    "mtime": "2026-12-09T01:38:53.427Z",
    "size": 564,
    "path": "../public/_nuxt/taxonomy.CRByMs4K.css.gz"
  },
  "/_nuxt/theme-aurora.D3UXcLZI.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"27ce-mvLHS9ZwryjTwYuObXckBqYKlhA\"",
    "mtime": "2026-12-09T01:38:50.517Z",
    "size": 10190,
    "path": "../public/_nuxt/theme-aurora.D3UXcLZI.css"
  },
  "/_nuxt/theme-aurora.D3UXcLZI.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"859-p6AEIAmuy9f1RhBO5i5KfYUL2j0\"",
    "mtime": "2026-12-09T01:38:53.467Z",
    "size": 2137,
    "path": "../public/_nuxt/theme-aurora.D3UXcLZI.css.gz"
  },
  "/_nuxt/theme-aurora.D3UXcLZI.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"753-CZnHqEXQjzV9uwcW2rK+JRIgO4I\"",
    "mtime": "2026-12-09T01:38:53.467Z",
    "size": 1875,
    "path": "../public/_nuxt/theme-aurora.D3UXcLZI.css.br"
  },
  "/_nuxt/theme-dock.BBGGyuXT.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"c74-9WaBOJogGScmdB7LZC/2ls+X4/E\"",
    "mtime": "2026-12-09T01:38:50.517Z",
    "size": 3188,
    "path": "../public/_nuxt/theme-dock.BBGGyuXT.css"
  },
  "/_nuxt/theme-dock.BBGGyuXT.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"37f-CUv7b7i0FgNtbEBghWq5znaH/ls\"",
    "mtime": "2026-12-09T01:38:53.487Z",
    "size": 895,
    "path": "../public/_nuxt/theme-dock.BBGGyuXT.css.br"
  },
  "/_nuxt/theme-dock.BBGGyuXT.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"416-Sx/Jx/zr9Bf0DdEkgmdtkRCtt5o\"",
    "mtime": "2026-12-09T01:38:53.477Z",
    "size": 1046,
    "path": "../public/_nuxt/theme-dock.BBGGyuXT.css.gz"
  },
  "/_nuxt/theme-nexus.qFDXNv_K.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"765a-+48NXKSUYgFr1co/Gl+f3guoZf0\"",
    "mtime": "2026-12-09T01:38:50.517Z",
    "size": 30298,
    "path": "../public/_nuxt/theme-nexus.qFDXNv_K.css"
  },
  "/_nuxt/theme-nexus.qFDXNv_K.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"119f-A0T5lhdEdO0sidtNXfawqB0H3gQ\"",
    "mtime": "2026-12-09T01:38:53.487Z",
    "size": 4511,
    "path": "../public/_nuxt/theme-nexus.qFDXNv_K.css.br"
  },
  "/_nuxt/theme-nexus.qFDXNv_K.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"13da-IZStx4GZyzw5NVGAWWW5N/tdYrg\"",
    "mtime": "2026-12-09T01:38:53.487Z",
    "size": 5082,
    "path": "../public/_nuxt/theme-nexus.qFDXNv_K.css.gz"
  },
  "/_nuxt/traffic.DuQie0jl.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"102b-IqYLMoUva5Qm5nMVrWWJZy5JyZ4\"",
    "mtime": "2026-12-09T01:38:50.517Z",
    "size": 4139,
    "path": "../public/_nuxt/traffic.DuQie0jl.css"
  },
  "/_nuxt/traffic.DuQie0jl.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"36d-e6ddLRYwyINgT1hnk7zm4NAiFBw\"",
    "mtime": "2026-12-09T01:38:53.487Z",
    "size": 877,
    "path": "../public/_nuxt/traffic.DuQie0jl.css.br"
  },
  "/_nuxt/traffic.DuQie0jl.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"41a-kBKh/KQy+ob1PXOPDpoZkpH+wCY\"",
    "mtime": "2026-12-09T01:38:53.487Z",
    "size": 1050,
    "path": "../public/_nuxt/traffic.DuQie0jl.css.gz"
  },
  "/_nuxt/useAdminAlbumEditor.BcNDviXS.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"47c-gQSBxSsfsOKds6chPQWvm0kEvVY\"",
    "mtime": "2026-12-09T01:38:50.517Z",
    "size": 1148,
    "path": "../public/_nuxt/useAdminAlbumEditor.BcNDviXS.css"
  },
  "/_nuxt/useAdminAlbumEditor.BcNDviXS.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"154-RRsMDFZqtSTkwcJ78iEknis3I2I\"",
    "mtime": "2026-12-09T01:38:53.487Z",
    "size": 340,
    "path": "../public/_nuxt/useAdminAlbumEditor.BcNDviXS.css.br"
  },
  "/_nuxt/useAdminAlbumEditor.BcNDviXS.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1b0-UETunFM4ZktMoq3y9YIB7prAuPY\"",
    "mtime": "2026-12-09T01:38:53.487Z",
    "size": 432,
    "path": "../public/_nuxt/useAdminAlbumEditor.BcNDviXS.css.gz"
  },
  "/_nuxt/useAdminGalleryEditor.BH9RwMMi.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"d1a-l+5WV9Nh7E11VCb65MHZAyGQcJY\"",
    "mtime": "2026-12-09T01:38:50.517Z",
    "size": 3354,
    "path": "../public/_nuxt/useAdminGalleryEditor.BH9RwMMi.css"
  },
  "/_nuxt/useAdminGalleryEditor.BH9RwMMi.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1f3-CSrKkRRz2AzBhzRSr2gCP2fZFkI\"",
    "mtime": "2026-12-09T01:38:53.497Z",
    "size": 499,
    "path": "../public/_nuxt/useAdminGalleryEditor.BH9RwMMi.css.br"
  },
  "/_nuxt/useAdminGalleryEditor.BH9RwMMi.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"292-usGJ1cNvpkmMR2Fwc4DzD1K0b9w\"",
    "mtime": "2026-12-09T01:38:53.487Z",
    "size": 658,
    "path": "../public/_nuxt/useAdminGalleryEditor.BH9RwMMi.css.gz"
  },
  "/_nuxt/useAdminLinkEditor.Dwz3_4QM.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"177-1ZANVoQ+TQmgwKUtPU4bqtenpfs\"",
    "mtime": "2026-12-09T01:38:53.517Z",
    "size": 375,
    "path": "../public/_nuxt/useAdminLinkEditor.Dwz3_4QM.css.br"
  },
  "/_nuxt/useAdminLinkEditor.Dwz3_4QM.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1d3-UbRbedEtkc3dNgANm0rNMzzbyHQ\"",
    "mtime": "2026-12-09T01:38:53.497Z",
    "size": 467,
    "path": "../public/_nuxt/useAdminLinkEditor.Dwz3_4QM.css.gz"
  },
  "/_nuxt/useAdminMomentEditor.DR4M8eO0.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"2cb-F7mzRVpl2SUwfCGGfGkLo27yoAg\"",
    "mtime": "2026-12-09T01:38:53.527Z",
    "size": 715,
    "path": "../public/_nuxt/useAdminMomentEditor.DR4M8eO0.css.br"
  },
  "/_nuxt/useAdminMomentEditor.DR4M8eO0.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3d8-zTeBkbpGBivV2WwnI/F+8TGRDzw\"",
    "mtime": "2026-12-09T01:38:53.527Z",
    "size": 984,
    "path": "../public/_nuxt/useAdminMomentEditor.DR4M8eO0.css.gz"
  },
  "/_nuxt/useAdminProjectEditor.CvvJbAWb.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"16bd-OvDUunyehBCu3L6DdIYJUaAT1mo\"",
    "mtime": "2026-12-09T01:38:50.517Z",
    "size": 5821,
    "path": "../public/_nuxt/useAdminProjectEditor.CvvJbAWb.css"
  },
  "/_nuxt/useAdminLinkEditor.Dwz3_4QM.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"513-GO7Lt+utCeqS3J7Ysq5Y3kZlsvY\"",
    "mtime": "2026-12-09T01:38:50.517Z",
    "size": 1299,
    "path": "../public/_nuxt/useAdminLinkEditor.Dwz3_4QM.css"
  },
  "/_nuxt/useAdminProjectEditor.CvvJbAWb.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"278-GaVVZ4Ci6jNlnfJ87mSoq6/A4d8\"",
    "mtime": "2026-12-09T01:38:53.557Z",
    "size": 632,
    "path": "../public/_nuxt/useAdminProjectEditor.CvvJbAWb.css.br"
  },
  "/_nuxt/useAdminProjectEditor.CvvJbAWb.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"374-s7F8Z9cblwYt9x60LBWTWnDS600\"",
    "mtime": "2026-12-09T01:38:53.537Z",
    "size": 884,
    "path": "../public/_nuxt/useAdminProjectEditor.CvvJbAWb.css.gz"
  },
  "/_nuxt/useContentRelationPicker.uSka9yG1.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"352-bZkuZZQwgLX4fzjhND+7qI5aYFk\"",
    "mtime": "2026-12-09T01:38:50.517Z",
    "size": 850,
    "path": "../public/_nuxt/useContentRelationPicker.uSka9yG1.css"
  },
  "/_nuxt/useAdminMomentEditor.DR4M8eO0.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"1a31-V6ZUcfq1vIbXO5lvdyw+SIOMQtM\"",
    "mtime": "2026-12-09T01:38:50.537Z",
    "size": 6705,
    "path": "../public/_nuxt/useAdminMomentEditor.DR4M8eO0.css"
  },
  "/_nuxt/useFlashNotes.Cip6nhlc.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"3617-kvaNO6H4YCMKHHU0nCxXeVKHcAE\"",
    "mtime": "2026-12-09T01:38:50.517Z",
    "size": 13847,
    "path": "../public/_nuxt/useFlashNotes.Cip6nhlc.css"
  },
  "/_nuxt/useFlashNotes.Cip6nhlc.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"b07-06C+1yqw7LeKUXGnIxZzGyz8p3k\"",
    "mtime": "2026-12-09T01:38:53.547Z",
    "size": 2823,
    "path": "../public/_nuxt/useFlashNotes.Cip6nhlc.css.gz"
  },
  "/_nuxt/useFlashNotes.Cip6nhlc.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"9b7-wZwHVloRQMoWVB45KtuVuA6mfto\"",
    "mtime": "2026-12-09T01:38:53.577Z",
    "size": 2487,
    "path": "../public/_nuxt/useFlashNotes.Cip6nhlc.css.br"
  },
  "/_nuxt/useMomentFeed.Gx0kEAYu.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"63f-hSwIvR/OfvTLiblyyIVb+UbvPxs\"",
    "mtime": "2026-12-09T01:38:50.527Z",
    "size": 1599,
    "path": "../public/_nuxt/useMomentFeed.Gx0kEAYu.css"
  },
  "/_nuxt/useMomentFeed.Gx0kEAYu.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1eb-LuFfRlnS7cIKqOEafTxDee5kRtc\"",
    "mtime": "2026-12-09T01:38:53.547Z",
    "size": 491,
    "path": "../public/_nuxt/useMomentFeed.Gx0kEAYu.css.br"
  },
  "/_nuxt/useMomentFeed.Gx0kEAYu.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"255-46IjRIzuv2AEckD4CX413FvZ2Pk\"",
    "mtime": "2026-12-09T01:38:53.547Z",
    "size": 597,
    "path": "../public/_nuxt/useMomentFeed.Gx0kEAYu.css.gz"
  },
  "/_nuxt/useMomentSidebarPlacement.Bstdp4g8.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"517a-Xg/OfMB4vI9NKNRQ1sb67migF6U\"",
    "mtime": "2026-12-09T01:38:50.527Z",
    "size": 20858,
    "path": "../public/_nuxt/useMomentSidebarPlacement.Bstdp4g8.css"
  },
  "/_nuxt/useMomentSidebarPlacement.Bstdp4g8.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"ce3-+jq2TVrJ56W5yiqbTfmEDDXHWA4\"",
    "mtime": "2026-12-09T01:38:53.587Z",
    "size": 3299,
    "path": "../public/_nuxt/useMomentSidebarPlacement.Bstdp4g8.css.br"
  },
  "/_nuxt/useMomentSidebarPlacement.Bstdp4g8.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"e96-Bwj8thbuLWZITTgkyGl7K+5iPKE\"",
    "mtime": "2026-12-09T01:38:53.547Z",
    "size": 3734,
    "path": "../public/_nuxt/useMomentSidebarPlacement.Bstdp4g8.css.gz"
  },
  "/_nuxt/usePostTaxonomyRoute.BiGnbNbZ.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"17f-o8vd1FiJJc2iCTSz2vttgWQdT/Q\"",
    "mtime": "2026-12-09T01:38:50.517Z",
    "size": 383,
    "path": "../public/_nuxt/usePostTaxonomyRoute.BiGnbNbZ.css"
  },
  "/_nuxt/useSubscriptionRepository.emV_JSDA.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"2a8-V/30MAlaY/uDzWEOW4r1WgkUI3o\"",
    "mtime": "2026-12-09T01:38:53.577Z",
    "size": 680,
    "path": "../public/_nuxt/useSubscriptionRepository.emV_JSDA.css.br"
  },
  "/_nuxt/useSubscriptionRepository.emV_JSDA.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"330-uF6RJcZLajv8Llqn/ttr787klzE\"",
    "mtime": "2026-12-09T01:38:53.577Z",
    "size": 816,
    "path": "../public/_nuxt/useSubscriptionRepository.emV_JSDA.css.gz"
  },
  "/_nuxt/vQ0YR70n.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"e46c-wtSL6g55afejQeloyzYpFSp/Cw4\"",
    "mtime": "2026-12-09T01:38:50.527Z",
    "size": 58476,
    "path": "../public/_nuxt/vQ0YR70n.js"
  },
  "/_nuxt/useSubscriptionRepository.emV_JSDA.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"c47-D0BxQUbDg+Q93OtCu2h7L6j17xw\"",
    "mtime": "2026-12-09T01:38:50.527Z",
    "size": 3143,
    "path": "../public/_nuxt/useSubscriptionRepository.emV_JSDA.css"
  },
  "/_nuxt/vQ0YR70n.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4b00-L100Hq8wlhggWltGdSH3RaEmvrc\"",
    "mtime": "2026-12-09T01:38:53.587Z",
    "size": 19200,
    "path": "../public/_nuxt/vQ0YR70n.js.gz"
  },
  "/_nuxt/w0An6b45.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1f6b3-RnPCM3KdhrnAmDYNPCrsdklnoiU\"",
    "mtime": "2026-12-09T01:38:50.527Z",
    "size": 128691,
    "path": "../public/_nuxt/w0An6b45.js"
  },
  "/_nuxt/w0An6b45.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"b4bc-DOWSkgyoAd32yfux27bIwR+/Nzg\"",
    "mtime": "2026-12-09T01:38:53.857Z",
    "size": 46268,
    "path": "../public/_nuxt/w0An6b45.js.br"
  },
  "/_nuxt/vQ0YR70n.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"43cf-6FCaLtMgtQbcYlGWJ2kNQP4Z4+s\"",
    "mtime": "2026-12-09T01:38:53.727Z",
    "size": 17359,
    "path": "../public/_nuxt/vQ0YR70n.js.br"
  },
  "/_nuxt/xdGoFhqY.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"aed-NfpwGmxV6eSx4msKjn2f5/d9FTk\"",
    "mtime": "2026-12-09T01:38:50.527Z",
    "size": 2797,
    "path": "../public/_nuxt/xdGoFhqY.js"
  },
  "/_nuxt/w0An6b45.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"cc13-AIK0zNkBCuFRWnZmN2G3HtxrmeY\"",
    "mtime": "2026-12-09T01:38:53.727Z",
    "size": 52243,
    "path": "../public/_nuxt/w0An6b45.js.gz"
  },
  "/_nuxt/xdGoFhqY.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"3c8-dN7/7HfJ08ywzgCjDk8itimbW1k\"",
    "mtime": "2026-12-09T01:38:53.587Z",
    "size": 968,
    "path": "../public/_nuxt/xdGoFhqY.js.br"
  },
  "/_nuxt/xpW2fo-J.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"5a8-sbVshFxmKwbzCYHT5y+ldCFO7/8\"",
    "mtime": "2026-12-09T01:38:50.527Z",
    "size": 1448,
    "path": "../public/_nuxt/xpW2fo-J.js"
  },
  "/_nuxt/xpW2fo-J.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"277-ODO/MUiwfYx3sd7ynqO5nDpDt0Q\"",
    "mtime": "2026-12-09T01:38:53.587Z",
    "size": 631,
    "path": "../public/_nuxt/xpW2fo-J.js.br"
  },
  "/_nuxt/xpW2fo-J.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2d2-3PKafLInNcukx8AgdeuZe19qFds\"",
    "mtime": "2026-12-09T01:38:53.587Z",
    "size": 722,
    "path": "../public/_nuxt/xpW2fo-J.js.gz"
  },
  "/_nuxt/yxOG5ZOj.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"e450-226gafQ4PHxy74lVVCwcJJighfo\"",
    "mtime": "2026-12-09T01:38:50.537Z",
    "size": 58448,
    "path": "../public/_nuxt/yxOG5ZOj.js"
  },
  "/_nuxt/yxOG5ZOj.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"4815-dOq7LsgtyIIY0ZdoUw1u2M+GaoQ\"",
    "mtime": "2026-12-09T01:38:53.737Z",
    "size": 18453,
    "path": "../public/_nuxt/yxOG5ZOj.js.br"
  },
  "/_nuxt/yxOG5ZOj.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4ef1-owkEX1Bi5bbYtwXHR2R1pjlgUbQ\"",
    "mtime": "2026-12-09T01:38:53.727Z",
    "size": 20209,
    "path": "../public/_nuxt/yxOG5ZOj.js.gz"
  },
  "/_nuxt/xdGoFhqY.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"446-kFoJWfRsm/Ll8KBxucgM4cMThHI\"",
    "mtime": "2026-12-09T01:38:53.587Z",
    "size": 1094,
    "path": "../public/_nuxt/xdGoFhqY.js.gz"
  },
  "/_nuxt/zc1lxl1X.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"206e-UEk6+aZyzA75dqhZZekxnfNYiS0\"",
    "mtime": "2026-12-09T01:38:50.527Z",
    "size": 8302,
    "path": "../public/_nuxt/zc1lxl1X.js"
  },
  "/_nuxt/zc1lxl1X.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"b77-w7Qwq7Goj7XRk6bSOp8LtfFqaMw\"",
    "mtime": "2026-12-09T01:38:53.727Z",
    "size": 2935,
    "path": "../public/_nuxt/zc1lxl1X.js.br"
  },
  "/_nuxt/zc1lxl1X.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"cc2-cm6xRNpm3Sbcl1HCAUyEl60rTpE\"",
    "mtime": "2026-12-09T01:38:53.727Z",
    "size": 3266,
    "path": "../public/_nuxt/zc1lxl1X.js.gz"
  },
  "/geo/world.json": {
    "type": "application/json",
    "encoding": null,
    "etag": "\"6f15c-7JUy1nO0pW2eVbRp+3Akin6uweI\"",
    "mtime": "2026-12-09T01:38:50.637Z",
    "size": 455004,
    "path": "../public/geo/world.json"
  },
  "/geo/world.json.br": {
    "type": "application/json",
    "encoding": "br",
    "etag": "\"c46e-ZolaksqQjK24zpVKC6DxrjYZ/uE\"",
    "mtime": "2026-12-09T01:38:54.667Z",
    "size": 50286,
    "path": "../public/geo/world.json.br"
  },
  "/geo/world.json.gz": {
    "type": "application/json",
    "encoding": "gzip",
    "etag": "\"126bc-+HtoyBqMSimIlqadwAokRaSJTck\"",
    "mtime": "2026-12-09T01:38:53.747Z",
    "size": 75452,
    "path": "../public/geo/world.json.gz"
  },
  "/_nuxt/builds/latest.json": {
    "type": "application/json",
    "etag": "\"47-7NBrwWTG7atrbKrNjdTPHbzSBeI\"",
    "mtime": "2026-12-09T01:38:49.677Z",
    "size": 71,
    "path": "../public/_nuxt/builds/latest.json"
  },
  "/_nuxt/fonts/OhR5S0ncIzgvAtO5rHqhwjIw4r0MYoTM70tYt8e0boQ-Q5wut5D81VVqpTZmNy5Uh_Uv8zjVb6JXwYdeELzsN5o.woff2": {
    "type": "font/woff2",
    "etag": "\"5c70-aPZFxrb/EuJcVLE9TtEZ5jHcuyY\"",
    "mtime": "2026-12-09T01:38:49.737Z",
    "size": 23664,
    "path": "../public/_nuxt/fonts/OhR5S0ncIzgvAtO5rHqhwjIw4r0MYoTM70tYt8e0boQ-Q5wut5D81VVqpTZmNy5Uh_Uv8zjVb6JXwYdeELzsN5o.woff2"
  },
  "/_nuxt/fonts/BZLR_pm0fbEan_RENrE5nuqfQ2IFyLRwvoFwOhHazQk-5CmXd7zS_tkRq4EO5QRiAbYV8jsQXG9d8PyXip6fD1Y.woff2": {
    "type": "font/woff2",
    "etag": "\"5f84-4NYfbcUR1koHKy9NyU4VXs8btvY\"",
    "mtime": "2026-12-09T01:38:49.717Z",
    "size": 24452,
    "path": "../public/_nuxt/fonts/BZLR_pm0fbEan_RENrE5nuqfQ2IFyLRwvoFwOhHazQk-5CmXd7zS_tkRq4EO5QRiAbYV8jsQXG9d8PyXip6fD1Y.woff2"
  },
  "/_nuxt/fonts/Prw4TdwbHfCMOnZh6VybkgaWMhbZyUKGQV3JQrPZVlQ-Fdc1VGRs5rkYdUXV7_QRzZh8LmZo_UqVp8MjzOndaZE.woff2": {
    "type": "font/woff2",
    "etag": "\"88b8-G/H4NxekwCldh2+r75P8W7SzF98\"",
    "mtime": "2026-12-09T01:38:49.727Z",
    "size": 35000,
    "path": "../public/_nuxt/fonts/Prw4TdwbHfCMOnZh6VybkgaWMhbZyUKGQV3JQrPZVlQ-Fdc1VGRs5rkYdUXV7_QRzZh8LmZo_UqVp8MjzOndaZE.woff2"
  },
  "/_nuxt/fonts/VakTZR7KUeAkZ6pwzrkaY-ApH2s7l5yRRFge9A28_FU-1iwWHtH3q7BZPsNRukSW508LttxHNL_W2tWEp4HRIWk.woff2": {
    "type": "font/woff2",
    "etag": "\"8d20-a9fRYLOE2E0Dc7x6te5NBhmCEzs\"",
    "mtime": "2026-12-09T01:38:49.737Z",
    "size": 36128,
    "path": "../public/_nuxt/fonts/VakTZR7KUeAkZ6pwzrkaY-ApH2s7l5yRRFge9A28_FU-1iwWHtH3q7BZPsNRukSW508LttxHNL_W2tWEp4HRIWk.woff2"
  },
  "/_nuxt/fonts/XRVnIZZMNuZ5YS7yy0TPWGwf4GJ0wtOZ0h0I814VDz8-Wv13H27TpPXkaC1YirTM2rpygNddvSk5jIqfp1d19Z8.woff2": {
    "type": "font/woff2",
    "etag": "\"5f24-UZenrrIkVBEKofPvPtTJjKfvG6E\"",
    "mtime": "2026-12-09T01:38:49.737Z",
    "size": 24356,
    "path": "../public/_nuxt/fonts/XRVnIZZMNuZ5YS7yy0TPWGwf4GJ0wtOZ0h0I814VDz8-Wv13H27TpPXkaC1YirTM2rpygNddvSk5jIqfp1d19Z8.woff2"
  },
  "/_nuxt/fonts/bU7sp7ouZo_-SSFw2r_hyrT3ejKdmwhxsP3IHW3UxAA-ti34S3VbN_ZVwKExAXg3cF936eAP-lsLE1tmxaGBzNY.woff2": {
    "type": "font/woff2",
    "etag": "\"8cb8-ncqRX/i2leXjDT1PI3s6qVpmf6g\"",
    "mtime": "2026-12-09T01:38:49.727Z",
    "size": 36024,
    "path": "../public/_nuxt/fonts/bU7sp7ouZo_-SSFw2r_hyrT3ejKdmwhxsP3IHW3UxAA-ti34S3VbN_ZVwKExAXg3cF936eAP-lsLE1tmxaGBzNY.woff2"
  },
  "/_nuxt/fonts/dZzJpLYqqGPhvG6j_ma4pD4ZO5WGhrScdHAmxpAL-LQ-ri7L7jQ1Jgko71A1_oSpeejPP6utOCkU2SvxbMl8Yoc.woff2": {
    "type": "font/woff2",
    "etag": "\"5f50-IH7F4V9VLmEQwxM+y33NeDbUL/4\"",
    "mtime": "2026-12-09T01:38:49.727Z",
    "size": 24400,
    "path": "../public/_nuxt/fonts/dZzJpLYqqGPhvG6j_ma4pD4ZO5WGhrScdHAmxpAL-LQ-ri7L7jQ1Jgko71A1_oSpeejPP6utOCkU2SvxbMl8Yoc.woff2"
  },
  "/_nuxt/fonts/kmbnkdz0sii2eu8jpT6YRj2b8Wv9YsYlGvU6E_0UnXU-gcRiGqa_pDiR2pv8byTwpSgJvv1I3RVD3oUa2GZUZhQ.woff2": {
    "type": "font/woff2",
    "etag": "\"8da4-7QGAEIYrxx26VfuVX2p4gRkHOKo\"",
    "mtime": "2026-12-09T01:38:49.717Z",
    "size": 36260,
    "path": "../public/_nuxt/fonts/kmbnkdz0sii2eu8jpT6YRj2b8Wv9YsYlGvU6E_0UnXU-gcRiGqa_pDiR2pv8byTwpSgJvv1I3RVD3oUa2GZUZhQ.woff2"
  },
  "/_nuxt/fonts/nA5blw--PKl2e-9JO6fx1syXj6jmLfDg7XGvZI1dRZ8-XcDpYdYRWDCKNy4GdRbTq_qHRsGb1kdwXwhSv9iep7s.woff2": {
    "type": "font/woff2",
    "etag": "\"8d94-yNVVBni5SnCMi1iBd7oIoQ4VttA\"",
    "mtime": "2026-12-09T01:38:49.727Z",
    "size": 36244,
    "path": "../public/_nuxt/fonts/nA5blw--PKl2e-9JO6fx1syXj6jmLfDg7XGvZI1dRZ8-XcDpYdYRWDCKNy4GdRbTq_qHRsGb1kdwXwhSv9iep7s.woff2"
  },
  "/_nuxt/fonts/q8-C7R5x0GrJv0EKCWpkOHSbgVaJc1Svfta0KsNjuM4-0avF22bOMAB4M7WZMIvm7FrxU9YAFYtMgq4qo6DN_ao.woff2": {
    "type": "font/woff2",
    "etag": "\"5ed0-a2bHQb+Lw84kivBLIFGmSKODkdY\"",
    "mtime": "2026-12-09T01:38:49.727Z",
    "size": 24272,
    "path": "../public/_nuxt/fonts/q8-C7R5x0GrJv0EKCWpkOHSbgVaJc1Svfta0KsNjuM4-0avF22bOMAB4M7WZMIvm7FrxU9YAFYtMgq4qo6DN_ao.woff2"
  },
  "/_nuxt/builds/meta/6d3f6c50-786e-4c8f-823b-0685e1f42f8e.json": {
    "type": "application/json",
    "etag": "\"58-OmtYB5ZQsBa7N1Q0RRIJmivAYTA\"",
    "mtime": "2026-12-09T01:38:49.637Z",
    "size": 88,
    "path": "../public/_nuxt/builds/meta/6d3f6c50-786e-4c8f-823b-0685e1f42f8e.json"
  }
};

const _DRIVE_LETTER_START_RE = /^[A-Za-z]:\//;
function normalizeWindowsPath(input = "") {
  if (!input) {
    return input;
  }
  return input.replace(/\\/g, "/").replace(_DRIVE_LETTER_START_RE, (r) => r.toUpperCase());
}
const _IS_ABSOLUTE_RE = /^[/\\](?![/\\])|^[/\\]{2}(?!\.)|^[A-Za-z]:[/\\]/;
const _DRIVE_LETTER_RE = /^[A-Za-z]:$/;
const _ROOT_FOLDER_RE = /^\/([A-Za-z]:)?$/;
function cwd() {
  if (typeof process !== "undefined" && typeof process.cwd === "function") {
    return process.cwd().replace(/\\/g, "/");
  }
  return "/";
}
const resolve$1 = function(...arguments_) {
  arguments_ = arguments_.map((argument) => normalizeWindowsPath(argument));
  let resolvedPath = "";
  let resolvedAbsolute = false;
  for (let index = arguments_.length - 1; index >= -1 && !resolvedAbsolute; index--) {
    const path = index >= 0 ? arguments_[index] : cwd();
    if (!path || path.length === 0) {
      continue;
    }
    resolvedPath = `${path}/${resolvedPath}`;
    resolvedAbsolute = isAbsolute(path);
  }
  resolvedPath = normalizeString(resolvedPath, !resolvedAbsolute);
  if (resolvedAbsolute && !isAbsolute(resolvedPath)) {
    return `/${resolvedPath}`;
  }
  return resolvedPath.length > 0 ? resolvedPath : ".";
};
function normalizeString(path, allowAboveRoot) {
  let res = "";
  let lastSegmentLength = 0;
  let lastSlash = -1;
  let dots = 0;
  let char = null;
  for (let index = 0; index <= path.length; ++index) {
    if (index < path.length) {
      char = path[index];
    } else if (char === "/") {
      break;
    } else {
      char = "/";
    }
    if (char === "/") {
      if (lastSlash === index - 1 || dots === 1) ; else if (dots === 2) {
        if (res.length < 2 || lastSegmentLength !== 2 || res[res.length - 1] !== "." || res[res.length - 2] !== ".") {
          if (res.length > 2) {
            const lastSlashIndex = res.lastIndexOf("/");
            if (lastSlashIndex === -1) {
              res = "";
              lastSegmentLength = 0;
            } else {
              res = res.slice(0, lastSlashIndex);
              lastSegmentLength = res.length - 1 - res.lastIndexOf("/");
            }
            lastSlash = index;
            dots = 0;
            continue;
          } else if (res.length > 0) {
            res = "";
            lastSegmentLength = 0;
            lastSlash = index;
            dots = 0;
            continue;
          }
        }
        if (allowAboveRoot) {
          res += res.length > 0 ? "/.." : "..";
          lastSegmentLength = 2;
        }
      } else {
        if (res.length > 0) {
          res += `/${path.slice(lastSlash + 1, index)}`;
        } else {
          res = path.slice(lastSlash + 1, index);
        }
        lastSegmentLength = index - lastSlash - 1;
      }
      lastSlash = index;
      dots = 0;
    } else if (char === "." && dots !== -1) {
      ++dots;
    } else {
      dots = -1;
    }
  }
  return res;
}
const isAbsolute = function(p) {
  return _IS_ABSOLUTE_RE.test(p);
};
const relative = function(from, to) {
  const _from = resolve$1(from).replace(_ROOT_FOLDER_RE, "$1").split("/");
  const _to = resolve$1(to).replace(_ROOT_FOLDER_RE, "$1").split("/");
  if (_to[0][1] === ":" && _from[0][1] === ":" && _from[0] !== _to[0]) {
    return _to.join("/");
  }
  const _fromCopy = [..._from];
  for (const segment of _fromCopy) {
    if (_to[0] !== segment) {
      break;
    }
    _from.shift();
    _to.shift();
  }
  return [..._from.map(() => ".."), ..._to].join("/");
};
const dirname = function(p) {
  const segments = normalizeWindowsPath(p).replace(/\/$/, "").split("/").slice(0, -1);
  if (segments.length === 1 && _DRIVE_LETTER_RE.test(segments[0])) {
    segments[0] += "/";
  }
  return segments.join("/") || (isAbsolute(p) ? "/" : ".");
};

function readAsset (id) {
  const serverDir = dirname(fileURLToPath(globalThis._importMeta_.url));
  // Public dirs might be pruned after the build (uploaded to a CDN, sourcemaps
  // stripped), so a manifest entry with no file behind it reads as absent, not broken.
  return promises.readFile(resolve$1(serverDir, assets[id].path)).catch((error) => {
    if (error?.code !== 'ENOENT') { throw error }
  })
}

const publicAssetBases = {"/_nuxt/builds/meta/":{"maxAge":31536000},"/_nuxt/builds/":{"maxAge":1},"/_nuxt/fonts/":{"maxAge":31536000},"/_nuxt/":{"maxAge":31536000}};

function isPublicAssetURL(id = '') {
  if (assets[id]) {
    return true
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) { return true }
  }
  return false
}

function getAsset (id) {
  return assets[id]
}

const METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
const EncodingMap = { gzip: ".gz", br: ".br" };
const _DFqGq4 = eventHandler((event) => {
  if (event.method && !METHODS.has(event.method)) {
    return;
  }
  let id = decodePath(
    withLeadingSlash(withoutTrailingSlash(parseURL(event.path).pathname))
  );
  let asset;
  const encodingHeader = String(
    getRequestHeader(event, "accept-encoding") || ""
  );
  const encodings = [
    ...encodingHeader.split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(),
    ""
  ];
  for (const encoding of encodings) {
    for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
      const _asset = getAsset(_id);
      if (_asset) {
        asset = _asset;
        id = _id;
        break;
      }
    }
  }
  if (!asset) {
    if (isPublicAssetURL(id)) {
      removeResponseHeader(event, "Cache-Control");
      throw createError$1({ statusCode: 404 });
    }
    return;
  }
  if (asset.encoding !== void 0) {
    appendResponseHeader(event, "Vary", "Accept-Encoding");
  }
  const ifNotMatch = getRequestHeader(event, "if-none-match") === asset.etag;
  if (ifNotMatch) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  const ifModifiedSinceH = getRequestHeader(event, "if-modified-since");
  const mtimeDate = new Date(asset.mtime);
  if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  if (asset.type && !getResponseHeader(event, "Content-Type")) {
    setResponseHeader(event, "Content-Type", asset.type);
  }
  if (asset.etag && !getResponseHeader(event, "ETag")) {
    setResponseHeader(event, "ETag", asset.etag);
  }
  if (asset.mtime && !getResponseHeader(event, "Last-Modified")) {
    setResponseHeader(event, "Last-Modified", mtimeDate.toUTCString());
  }
  if (asset.encoding && !getResponseHeader(event, "Content-Encoding")) {
    setResponseHeader(event, "Content-Encoding", asset.encoding);
  }
  if (asset.size > 0 && !getResponseHeader(event, "Content-Length")) {
    setResponseHeader(event, "Content-Length", asset.size);
  }
  const data = readAsset(id);
  return typeof data?.then === "function" ? data.then(
    (resolved) => assertAssetData(event, resolved)
  ) : assertAssetData(event, data);
});
function assertAssetData(event, data) {
  if (data === null || data === void 0) {
    removeResponseHeader(event, "Cache-Control");
    throw createError$1({ statusCode: 404 });
  }
  return data;
}

const _TuqI9t = defineEventHandler((event) => {
  if (isInternalRequest(event.node.req.socket?.remoteAddress)) return;
  enterRequestIdentity({ clientIp: resolveEventClientIp(event) });
  enterRequestLocale(resolveEventLocale(event));
});

const _00_bAP = defineEventHandler((event) => {
  const headers = event.node.req.headers;
  const stripped = stripAuthVersionCookie(headers.cookie);
  if (stripped === headers.cookie) return;
  if (stripped === void 0) delete headers.cookie;
  else headers.cookie = stripped;
});

const _RsCe8U = defineEventHandler((event) => {
  const version = String(useRuntimeConfig(event).releaseVersion || "").trim();
  if (version) setResponseHeader(event, "x-tixxin-release", version);
});

const options = {"iconifyApiEndpoint":"https://api.iconify.design"};

const collections = {
  'lucide': () => import('../_/icons.mjs').then(m => m.default),
};

const _Uy93UQ = defineCachedEventHandler(async (event) => {
  const collectionName = event.context.params?.collection?.replace(/\.json$/, "");
  const collection = collectionName && Object.hasOwn(collections, collectionName) ? await collections[collectionName]?.() : null;
  const apiEndPoint = options.iconifyApiEndpoint;
  const icons = String(parseQuery(parsePath(event.path).search).icons || "").split(",");
  if (!collectionName) return createError$1({ status: 400, message: "No collection specified" });
  if (!icons.length) return createError$1({ status: 400, message: "No icons specified" });
  if (collection) {
    const data = getIcons(
      collection,
      icons
    );
    consola.debug(`[Icon] serving ${icons.map((i) => "`" + collectionName + ":" + i + "`").join(",")} from bundled collection`);
    return data;
  }
  {
    const apiUrl = new URL(`./${collectionName}.json?icons=${icons.join(",")}`, apiEndPoint);
    consola.debug(`[Icon] fetching ${icons.map((i) => "`" + collectionName + ":" + i + "`").join(",")} from iconify api`);
    if (apiUrl.host !== new URL(apiEndPoint).host) {
      return createError$1({ status: 400, message: "Invalid icon request" });
    }
    try {
      const response = await fetch(apiUrl);
      if (!response.ok) {
        return response.status === 404 ? createError$1({ status: 404 }) : createError$1({ status: 500, message: "Failed to fetch fallback icon" });
      }
      return response.json();
    } catch (e) {
      consola.error(e);
      return createError$1({ status: 500, message: "Failed to fetch fallback icon" });
    }
  }
  return createError$1({ status: 404 });
}, {
  group: "nuxt",
  name: "icon",
  getKey(event) {
    const collection = event.context.params?.collection?.replace(/\.json$/, "") || "unknown";
    const icons = String(parseQuery(parsePath(event.path).search).icons || "").split(",");
    return `${collection}_${icons[0]}_${icons.length}_${hash$1(icons.join(","))}`;
  },
  swr: true,
  maxAge: 60 * 60 * 24 * 7
  // 1 week
});

const PORT_SUFFIX_RE = /:\d+$/;
const serverEnvSiteConfig = envSiteConfig(globalThis._importMeta_.env || {});
const _K6CjsD = eventHandler(async (e) => {
  if (e.context._initedSiteConfig)
    return;
  const runtimeConfig = useRuntimeConfig(e);
  const config = runtimeConfig["nuxt-site-config"];
  const nitroApp = useNitroApp();
  const siteConfig = e.context.siteConfig || createSiteConfigStack({
    debug: config.debug
  });
  const nitroOrigin = getNitroOrigin(e);
  e.context.siteConfigNitroOrigin = nitroOrigin;
  {
    siteConfig.push({
      _context: "nitro:init",
      _priority: SiteConfigPriority.nitro,
      url: nitroOrigin
    });
  }
  siteConfig.push({
    _context: "runtimeEnv",
    _priority: SiteConfigPriority.runtime,
    ...runtimeConfig.site || {},
    ...runtimeConfig.public.site || {},
    ...serverEnvSiteConfig
  });
  const buildStack = config.stack || [];
  buildStack.forEach((c) => siteConfig.push(c));
  const routeRules = getSiteRouteRules(e);
  if (routeRules.site) {
    siteConfig.push({
      _context: "route-rules",
      ...routeRules.site
    });
  }
  if (config.multiTenancy) {
    const host = parseURL(nitroOrigin).host?.replace(PORT_SUFFIX_RE, "") || "";
    const tenant = config.multiTenancy?.find((t) => t.hosts.includes(host));
    if (tenant) {
      siteConfig.push({
        _context: `multi-tenancy:${host}`,
        _priority: SiteConfigPriority.runtime,
        ...tenant.config
      });
    }
  }
  const ctx = { siteConfig, event: e };
  await nitroApp.hooks.callHook("site-config:init", ctx);
  e.context.siteConfig = ctx.siteConfig;
  e.context._initedSiteConfig = true;
});

const staticConfig = {"isI18nMapped":false,"sitemapName":"sitemap.xml","isMultiSitemap":false,"excludeAppSources":[],"cacheMaxAgeSeconds":0,"experimentalStreaming":false,"autoLastmod":false,"defaultSitemapsChunkSize":1000,"minify":false,"sortEntries":true,"discoverImages":true,"discoverVideos":true,"sitemapsPathPrefix":"/__sitemap__/","isNuxtContentDocumentDriven":true,"xsl":false,"xslTips":true,"xslColumns":[{"label":"URL","width":"50%"},{"label":"Images","width":"25%","select":"count(image:image)"},{"label":"Last Updated","width":"25%","select":"concat(substring(sitemap:lastmod,0,11),concat(' ', substring(sitemap:lastmod,12,5)),concat(' ', substring(sitemap:lastmod,20,6)))"}],"credits":true,"version":"8.5.0","sitemaps":{"sitemap.xml":{"sitemapName":"sitemap.xml","route":"sitemap.xml","defaults":{},"include":[],"exclude":["/admin","/admin/**","/_theme-engine-devtools","/search","/tabs","/posts/preview","/setup","/_**","/_nuxt/**"],"includeAppSources":true}}};

const logger = createModuleLogger("@nuxt/sitemap");
const XML_ENTITIES = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;"
};
const XML_SPECIAL_CHARS_RE = /[&<>"']/g;
const HAS_XML_SPECIAL_CHARS_RE = /[&<>"']/;
function xmlEscape(value) {
  const input = String(value);
  return HAS_XML_SPECIAL_CHARS_RE.test(input) ? input.replace(XML_SPECIAL_CHARS_RE, (char) => XML_ENTITIES[char]) : input;
}
const merger = createDefu((obj, key, value) => {
  if (Array.isArray(obj[key]) && Array.isArray(value))
    obj[key] = Array.from(/* @__PURE__ */ new Set([...obj[key], ...value]));
  return obj[key];
});
function mergeOnKey(arr, key, onMerge) {
  if (arr.length < 2)
    return arr;
  const seen = /* @__PURE__ */ new Map();
  let resultLength = 0;
  for (const item of arr) {
    const k = item[key];
    if (seen.has(k)) {
      const existingIndex = seen.get(k);
      onMerge?.(item[key]);
      arr[existingIndex] = merger(item, arr[existingIndex]);
    } else {
      seen.set(k, resultLength);
      arr[resultLength++] = item;
    }
  }
  arr.length = resultLength;
  return arr;
}
function splitForLocales(path, locales) {
  const start = path.charCodeAt(0) === 47 ? 1 : 0;
  const end = path.indexOf("/", start);
  const prefix = path.slice(start, end === -1 ? path.length : end);
  const hasLocale = locales instanceof Set ? locales.has(prefix) : locales.includes(prefix);
  if (prefix && hasLocale) {
    const prefixEnd = start + prefix.length;
    return [prefix, start === 1 ? path.slice(prefixEnd) : path];
  }
  return [null, path];
}
function toRuntimeI18nConfig(i18n) {
  return {
    ...i18n,
    // Sitemap transforms keep the unprefixed default URL alongside Nuxt's prefixed route.
    strategy: i18n.strategy === "prefix_and_default" ? "prefix_except_default" : i18n.strategy,
    pages: i18n.pages && Object.fromEntries(
      Object.entries(i18n.pages).map(([pageName, pageLocales]) => [
        pageName,
        Object.fromEntries(i18n.locales.map((locale) => {
          const configuredPath = pageLocales[locale.code];
          return [locale.code, configuredPath === void 0 ? withLeadingSlash(pageName) : configuredPath];
        }))
      ])
    ),
    locales: i18n.locales.map((locale) => ({
      ...locale,
      hreflang: locale._hreflang
    }))
  };
}
function localeAlternateHref(alternate) {
  return alternate.domain ? joinURL(withHttps(alternate.domain), alternate.path) : alternate.path;
}
function resolveI18nRouteEntries(route, i18n, includeHref = () => true) {
  const runtimeConfig = toRuntimeI18nConfig(i18n);
  const currentLocale = resolveLocaleFromRoute(route, runtimeConfig).locale;
  const alternates = computeLocaleAlternates(route, runtimeConfig, { locale: currentLocale });
  const localizedAlternates = alternates.map((alternate) => ({
    alternate,
    href: localeAlternateHref(alternate)
  }));
  const defaultHref = localizedAlternates.find(({ alternate }) => alternate.code === i18n.defaultLocale)?.href;
  const sitemapAlternatives = [
    ...defaultHref && includeHref(defaultHref) ? [{ hreflang: "x-default", href: defaultHref }] : [],
    ...localizedAlternates.filter(({ href }) => includeHref(href)).map(({ alternate, href }) => ({ hreflang: alternate.hreflang, href }))
  ];
  return localizedAlternates.flatMap(({ alternate, href }) => {
    const locale = i18n.locales.find((locale2) => locale2.code === alternate.code);
    return locale ? [{ locale, loc: href, alternatives: sitemapAlternatives }] : [];
  });
}
function resolveI18nSitemapLocaleKey(sitemapName, localeSitemapKeys) {
  let best = null;
  for (const key of localeSitemapKeys) {
    if (sitemapName === key || sitemapName.startsWith(`${key}-`)) {
      if (best === null || key.length > best.length)
        best = key;
    }
  }
  return best;
}
const StringifiedRegExpPattern = /\/(.*?)\/([gimsuy]*)$/;
function normalizeRuntimeFilters(input) {
  return (input || []).map((rule) => {
    if (rule instanceof RegExp || typeof rule === "string")
      return rule;
    const match = rule.regex.match(StringifiedRegExpPattern);
    if (match)
      return new RegExp(match[1], match[2]);
    return false;
  }).filter(Boolean);
}
function createPathFilter(options = {}, baseURL) {
  const urlFilter = createFilter({
    include: normalizeRuntimeFilters(options.include),
    exclude: normalizeRuntimeFilters(options.exclude)
  });
  const hasBase = baseURL !== "/";
  return (loc, pathname) => {
    let path = pathname;
    if (typeof path !== "string") {
      try {
        path = parseURL(loc).pathname;
      } catch {
        return false;
      }
    }
    if (hasBase)
      path = withoutBase(path, baseURL);
    return urlFilter(withLeadingSlash(path));
  };
}

const SERVER_CACHE_MAX_AGE$3 = 60 * 10;
function dynamicRuntimeConfig(e) {
  return useRuntimeConfig(e).sitemap;
}
function copyStaticSitemaps() {
  return Object.fromEntries(
    Object.entries(staticConfig.sitemaps).map(([name, sitemap]) => [name, {
      ...sitemap,
      include: normalizeRuntimeFilters("include" in sitemap ? sitemap.include : void 0),
      exclude: normalizeRuntimeFilters("exclude" in sitemap ? sitemap.exclude : void 0)
    }])
  );
}
function serializeFilters(filters) {
  if (!filters?.length)
    return void 0;
  return filters.map((f) => {
    if (f instanceof RegExp)
      return { regex: `/${f.source}/${f.flags}` };
    return f;
  });
}
async function resolveSitemapSitemaps(e, nitro) {
  const ctx = { sitemaps: copyStaticSitemaps(), event: e };
  await nitro.hooks.callHook("sitemap:sitemaps-resolved", ctx);
  const sitemaps = { ...ctx.sitemaps };
  for (const name of Object.keys(sitemaps)) {
    const sitemap = { ...sitemaps[name] };
    if (typeof sitemap.urls === "function")
      sitemap.urls = await sitemap.urls();
    sitemap.include = serializeFilters(sitemap.include);
    sitemap.exclude = serializeFilters(sitemap.exclude);
    sitemaps[name] = sitemap;
  }
  return sitemaps;
}
const resolveSitemapSitemapsCached = defineCachedFunction(
  resolveSitemapSitemaps,
  {
    name: "sitemap:runtime-sitemaps",
    group: "sitemap",
    maxAge: SERVER_CACHE_MAX_AGE$3,
    base: "sitemap",
    // nitro calls getKey with the full fn args (event, nitro)
    getKey: (e) => {
      const host = e && (getHeader(e, "host") || getHeader(e, "x-forwarded-host")) || "";
      const proto = e && getHeader(e, "x-forwarded-proto") || "https";
      return `runtime-sitemaps-${proto}-${host}`;
    },
    swr: true
  }
);
async function useResolvedSitemapRuntimeConfig(e) {
  const maxAge = dynamicRuntimeConfig(e)?.cacheMaxAgeSeconds ?? staticConfig.cacheMaxAgeSeconds;
  const shouldCache = typeof maxAge === "number" && maxAge > 0;
  const sitemaps = shouldCache ? await resolveSitemapSitemapsCached(e, useNitroApp()) : await resolveSitemapSitemaps(e, useNitroApp());
  return Object.freeze({
    ...staticConfig,
    sitemaps,
    ...dynamicRuntimeConfig(e)
  });
}

const DEFAULT_XML_STREAM_CHUNK_SIZE = 64 * 1024;
function createChunkedXmlStream(chunks, targetChunkSize = DEFAULT_XML_STREAM_CHUNK_SIZE) {
  const iterator = chunks[Symbol.iterator]();
  const encoder = new TextEncoder();
  const chunkSize = Math.max(1, Math.floor(targetChunkSize));
  let complete = false;
  let pending;
  let pendingOffset = 0;
  return new ReadableStream({
    pull(controller) {
      if (complete)
        return;
      let output = "";
      while (output.length < chunkSize) {
        if (!pending) {
          const next = iterator.next();
          if (next.done) {
            complete = true;
            break;
          }
          pending = next.value;
          pendingOffset = 0;
          if (!pending)
            continue;
        }
        const remaining = chunkSize - output.length;
        let end = Math.min(pending.length, pendingOffset + remaining);
        if (end < pending.length && end > pendingOffset && pending.charCodeAt(end - 1) >= 55296 && pending.charCodeAt(end - 1) <= 56319) {
          end--;
          if (end === pendingOffset) {
            if (output)
              break;
            end = Math.min(pending.length, pendingOffset + 2);
          }
        }
        output += pending.slice(pendingOffset, end);
        pendingOffset = end;
        if (pendingOffset === pending.length)
          pending = void 0;
      }
      if (output)
        controller.enqueue(encoder.encode(output));
      if (complete)
        controller.close();
    },
    cancel() {
      complete = true;
      iterator.return?.();
    }
  });
}

function escapeValueForXml(value) {
  if (value === true || value === false)
    return value ? "yes" : "no";
  return xmlEscape(String(value));
}
function yesNo(v) {
  return v === "yes" || v === true ? "yes" : "no";
}
const URLSET_OPENING_TAG = '<urlset xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd http://www.google.com/schemas/sitemap-image/1.1 http://www.google.com/schemas/sitemap-image/1.1/sitemap-image.xsd" xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
function buildUrlXml(url, NL, I1, I2, I3, I4) {
  let xml = `${I1}<url>${NL}`;
  if (url.loc)
    xml += `${I2}<loc>${xmlEscape(url.loc)}</loc>${NL}`;
  if (url.lastmod)
    xml += `${I2}<lastmod>${xmlEscape(url.lastmod)}</lastmod>${NL}`;
  if (url.changefreq)
    xml += `${I2}<changefreq>${xmlEscape(url.changefreq)}</changefreq>${NL}`;
  if (url.priority !== void 0) {
    const p = typeof url.priority === "number" ? url.priority : Number.parseFloat(url.priority);
    xml += `${I2}<priority>${p.toFixed(1)}</priority>${NL}`;
  }
  if (url.alternatives) {
    for (const alt of url.alternatives) {
      let attrs = "";
      for (const k in alt) {
        if (Object.hasOwn(alt, k))
          attrs += ` ${k}="${xmlEscape(String(alt[k]))}"`;
      }
      xml += `${I2}<xhtml:link rel="alternate"${attrs} />${NL}`;
    }
  }
  if (url.images) {
    for (const img of url.images) {
      xml += `${I2}<image:image>${NL}${I3}<image:loc>${xmlEscape(img.loc)}</image:loc>${NL}`;
      if (img.title)
        xml += `${I3}<image:title>${xmlEscape(img.title)}</image:title>${NL}`;
      if (img.caption)
        xml += `${I3}<image:caption>${xmlEscape(img.caption)}</image:caption>${NL}`;
      if (img.geo_location)
        xml += `${I3}<image:geo_location>${xmlEscape(img.geo_location)}</image:geo_location>${NL}`;
      if (img.license)
        xml += `${I3}<image:license>${xmlEscape(img.license)}</image:license>${NL}`;
      xml += `${I2}</image:image>${NL}`;
    }
  }
  if (url.videos) {
    for (const video of url.videos) {
      xml += `${I2}<video:video>${NL}${I3}<video:title>${xmlEscape(video.title)}</video:title>${NL}`;
      if (video.thumbnail_loc)
        xml += `${I3}<video:thumbnail_loc>${xmlEscape(video.thumbnail_loc)}</video:thumbnail_loc>${NL}`;
      xml += `${I3}<video:description>${xmlEscape(video.description)}</video:description>${NL}`;
      if (video.content_loc)
        xml += `${I3}<video:content_loc>${xmlEscape(video.content_loc)}</video:content_loc>${NL}`;
      if (video.player_loc)
        xml += `${I3}<video:player_loc>${xmlEscape(video.player_loc)}</video:player_loc>${NL}`;
      if (video.duration !== void 0)
        xml += `${I3}<video:duration>${escapeValueForXml(video.duration)}</video:duration>${NL}`;
      if (video.expiration_date)
        xml += `${I3}<video:expiration_date>${xmlEscape(video.expiration_date)}</video:expiration_date>${NL}`;
      if (video.rating !== void 0)
        xml += `${I3}<video:rating>${escapeValueForXml(video.rating)}</video:rating>${NL}`;
      if (video.view_count !== void 0)
        xml += `${I3}<video:view_count>${escapeValueForXml(video.view_count)}</video:view_count>${NL}`;
      if (video.publication_date)
        xml += `${I3}<video:publication_date>${xmlEscape(video.publication_date)}</video:publication_date>${NL}`;
      if (video.family_friendly !== void 0)
        xml += `${I3}<video:family_friendly>${yesNo(video.family_friendly)}</video:family_friendly>${NL}`;
      if (video.restriction)
        xml += `${I3}<video:restriction relationship="${xmlEscape(video.restriction.relationship || "allow")}">${xmlEscape(video.restriction.restriction)}</video:restriction>${NL}`;
      if (video.platform)
        xml += `${I3}<video:platform relationship="${xmlEscape(video.platform.relationship || "allow")}">${xmlEscape(video.platform.platform)}</video:platform>${NL}`;
      if (video.requires_subscription !== void 0)
        xml += `${I3}<video:requires_subscription>${yesNo(video.requires_subscription)}</video:requires_subscription>${NL}`;
      if (video.price) {
        for (const price of video.price) {
          const c = price.currency ? ` currency="${xmlEscape(price.currency)}"` : "";
          const t = price.type ? ` type="${xmlEscape(price.type)}"` : "";
          xml += `${I3}<video:price${c}${t}>${xmlEscape(String(price.price ?? ""))}</video:price>${NL}`;
        }
      }
      if (video.uploader) {
        const info = video.uploader.info ? ` info="${xmlEscape(video.uploader.info)}"` : "";
        xml += `${I3}<video:uploader${info}>${xmlEscape(video.uploader.uploader)}</video:uploader>${NL}`;
      }
      if (video.live !== void 0)
        xml += `${I3}<video:live>${yesNo(video.live)}</video:live>${NL}`;
      if (video.tag) {
        const tags = Array.isArray(video.tag) ? video.tag : [video.tag];
        for (const t of tags) xml += `${I3}<video:tag>${xmlEscape(t)}</video:tag>${NL}`;
      }
      if (video.category)
        xml += `${I3}<video:category>${xmlEscape(video.category)}</video:category>${NL}`;
      if (video.gallery_loc)
        xml += `${I3}<video:gallery_loc>${xmlEscape(video.gallery_loc)}</video:gallery_loc>${NL}`;
      xml += `${I2}</video:video>${NL}`;
    }
  }
  if (url.news) {
    xml += `${I2}<news:news>${NL}${I3}<news:publication>${NL}`;
    xml += `${I4}<news:name>${xmlEscape(url.news.publication.name)}</news:name>${NL}`;
    xml += `${I4}<news:language>${xmlEscape(url.news.publication.language)}</news:language>${NL}`;
    xml += `${I3}</news:publication>${NL}`;
    if (url.news.title)
      xml += `${I3}<news:title>${xmlEscape(url.news.title)}</news:title>${NL}`;
    if (url.news.publication_date)
      xml += `${I3}<news:publication_date>${xmlEscape(url.news.publication_date)}</news:publication_date>${NL}`;
    xml += `${I2}</news:news>${NL}`;
  }
  xml += `${I1}</url>`;
  return xml;
}
function resolveXmlRenderContext(resolvers, { xsl, minify }, errorInfo) {
  let xslHref = xsl ? resolvers.relativeBaseUrlResolver(xsl) : false;
  if (xslHref && errorInfo?.messages.length) {
    xslHref = withQuery(xslHref, {
      errors: "true",
      error_messages: errorInfo.messages,
      error_urls: errorInfo.urls
    });
  }
  const NL = minify ? "" : "\n";
  return {
    xslHref,
    NL,
    I1: minify ? "" : "    ",
    I2: minify ? "" : "        ",
    I3: minify ? "" : "            ",
    I4: minify ? "" : "                "
  };
}
function* renderSitemapXmlChunks(urls, resolvers, config, errorInfo) {
  const { version, credits } = config;
  const { xslHref, NL, I1, I2, I3, I4 } = resolveXmlRenderContext(resolvers, config, errorInfo);
  yield xslHref ? `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="${escapeValueForXml(xslHref)}"?>${NL}` : `<?xml version="1.0" encoding="UTF-8"?>${NL}`;
  yield URLSET_OPENING_TAG + NL;
  for (const url of urls) {
    yield buildUrlXml(url, NL, I1, I2, I3, I4) + NL;
  }
  yield "</urlset>";
  if (credits) {
    yield `${NL}<!-- XML Sitemap generated by @nuxtjs/sitemap v${version} at ${(/* @__PURE__ */ new Date()).toISOString()} -->`;
  }
}
function urlsToXml(urls, resolvers, config, errorInfo) {
  const { version, credits } = config;
  const { xslHref, NL, I1, I2, I3, I4 } = resolveXmlRenderContext(resolvers, config, errorInfo);
  let xml = xslHref ? `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="${escapeValueForXml(xslHref)}"?>${NL}` : `<?xml version="1.0" encoding="UTF-8"?>${NL}`;
  xml += URLSET_OPENING_TAG + NL;
  for (const url of urls)
    xml += buildUrlXml(url, NL, I1, I2, I3, I4) + NL;
  xml += "</urlset>";
  if (credits)
    xml += `${NL}<!-- XML Sitemap generated by @nuxtjs/sitemap v${version} at ${(/* @__PURE__ */ new Date()).toISOString()} -->`;
  return xml;
}
function urlsToXmlStream(urls, resolvers, config, errorInfo) {
  return createChunkedXmlStream(renderSitemapXmlChunks(urls, resolvers, config, errorInfo));
}

function resolve(s, resolvers) {
  if (typeof s === "undefined")
    return void 0;
  const str = typeof s === "string" ? s : s.toString();
  if (!resolvers)
    return str;
  if (hasProtocol(str, { acceptRelative: true, strict: false }))
    return resolvers.fixSlashes(str);
  return resolvers.canonicalUrlResolver(str);
}
function removeTrailingSlash(s) {
  let pathEnd = s.length;
  const queryIndex = s.indexOf("?");
  if (queryIndex !== -1)
    pathEnd = queryIndex;
  const hashIndex = s.indexOf("#");
  if (hashIndex !== -1 && hashIndex < pathEnd)
    pathEnd = hashIndex;
  return pathEnd > 0 && s.charCodeAt(pathEnd - 1) === 47 ? s.slice(0, pathEnd - 1) + s.slice(pathEnd) : s;
}
function preNormalizeEntry(_e, resolvers) {
  const input = typeof _e === "string" ? { loc: _e } : { ..._e };
  if (input.url && !input.loc) {
    input.loc = input.url;
  }
  delete input.url;
  if (typeof input.loc !== "string") {
    input.loc = "";
  }
  const skipEncoding = input._encoded === true;
  const e = input;
  e.loc = removeTrailingSlash(e.loc);
  e._abs = hasProtocol(e.loc, { acceptRelative: false, strict: false });
  try {
    e._path = e._abs ? parseURL(e.loc) : parsePath(e.loc);
  } catch {
    e._path = null;
  }
  if (e._path) {
    const search = e._path.search;
    const qs = search && search.length > 1 ? stringifyQuery(parseQuery(search)) : "";
    const pathname = skipEncoding ? e._path.pathname : encodePath(e._path.pathname);
    e._relativeLoc = `${pathname}${qs.length ? `?${qs}` : ""}`;
    if (e._path.host) {
      e.loc = stringifyParsedURL(e._path);
    } else {
      e.loc = e._relativeLoc;
    }
  } else if (!skipEncoding && !isEncoded(e.loc)) {
    e.loc = encodeURI(e.loc);
  }
  if (e.loc === "")
    e.loc = `/`;
  e.loc = resolve(e.loc, resolvers);
  e._key = `${e._sitemap || ""}${withoutTrailingSlash(e.loc)}`;
  return e;
}
function isEncoded(url) {
  try {
    return url !== decodeURIComponent(url);
  } catch {
    return false;
  }
}
function normaliseEntry(_e, defaults, resolvers, cache) {
  const e = defaults ? defu(_e, defaults) : { ..._e };
  if (e.lastmod) {
    const date = cache?.lastmodInput === e.lastmod ? cache.lastmodOutput : normaliseDate(e.lastmod);
    if (cache && cache.lastmodInput !== e.lastmod) {
      cache.lastmodInput = e.lastmod;
      cache.lastmodOutput = date;
    }
    if (date)
      e.lastmod = date;
    else
      delete e.lastmod;
  }
  if (!e.lastmod)
    delete e.lastmod;
  e.loc = resolve(e.loc, resolvers);
  if (e.alternatives) {
    const alternatives = e.alternatives.map((a) => ({ ...a }));
    for (const alt of alternatives) {
      if (typeof alt.href === "string") {
        alt.href = resolve(alt.href, resolvers);
      } else if (typeof alt.href === "object" && alt.href) {
        alt.href = resolve(alt.href.href, resolvers);
      }
    }
    e.alternatives = mergeOnKey(alternatives, "hreflang");
  }
  if (e.images) {
    const images = e.images.map((i) => ({ ...i }));
    for (const img of images) {
      img.loc = resolve(img.loc, resolvers);
    }
    e.images = mergeOnKey(images, "loc");
  }
  if (e.videos) {
    const videos = e.videos.map((v) => ({ ...v }));
    for (const video of videos) {
      if (video.content_loc) {
        video.content_loc = resolve(video.content_loc, resolvers);
      }
    }
    e.videos = mergeOnKey(videos, "content_loc");
  }
  return e;
}
const IS_VALID_W3C_DATE = [
  /^\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z)$/,
  /^\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)$/,
  /^\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)$/,
  /^\d{4}-[01]\d-[0-3]\d$/,
  /^\d{4}-[01]\d$/,
  /^\d{4}$/
];
function isValidW3CDate(d) {
  if (!IS_VALID_W3C_DATE.some((r) => r.test(d)))
    return false;
  const [year, month, day] = d.slice(0, 10).split("-").map(Number);
  if (month !== void 0 && (month < 1 || month > 12))
    return false;
  if (day !== void 0 && (day < 1 || day > new Date(year, month, 0).getDate()))
    return false;
  return true;
}
function normaliseDate(d) {
  if (typeof d === "string") {
    const tIdx = d.indexOf("T");
    if (tIdx !== -1) {
      const t = d.slice(tIdx + 1);
      if (!t.includes("+") && !t.includes("-") && !t.includes("Z")) {
        d += "Z";
      }
    }
    if (!isValidW3CDate(d))
      return false;
    d = new Date(d);
    d.setMilliseconds(0);
    if (Number.isNaN(d.getTime()))
      return false;
  }
  const z = (n) => `0${n}`.slice(-2);
  const date = `${d.getUTCFullYear()}-${z(d.getUTCMonth() + 1)}-${z(d.getUTCDate())}`;
  if (d.getUTCHours() > 0 || d.getUTCMinutes() > 0 || d.getUTCSeconds() > 0) {
    return `${date}T${z(d.getUTCHours())}:${z(d.getUTCMinutes())}:${z(d.getUTCSeconds())}Z`;
  }
  return date;
}

function parseChunkInfo(sitemapName, sitemaps, defaultChunkSize) {
  defaultChunkSize = defaultChunkSize || 1e3;
  if (typeof sitemaps.chunks !== "undefined" && !Number.isNaN(Number(sitemapName))) {
    return {
      isChunked: true,
      baseSitemapName: "sitemap",
      chunkIndex: Number(sitemapName),
      chunkSize: defaultChunkSize
    };
  }
  if (sitemapName.includes("-")) {
    const parts = sitemapName.split("-");
    const lastPart = parts.pop();
    if (!Number.isNaN(Number(lastPart))) {
      const baseSitemapName = parts.join("-");
      const baseSitemap = sitemaps[baseSitemapName];
      if (baseSitemap && (baseSitemap.chunks || baseSitemap._isChunking)) {
        const chunkSize = typeof baseSitemap.chunks === "number" ? baseSitemap.chunks : baseSitemap.chunkSize || defaultChunkSize;
        return {
          isChunked: true,
          baseSitemapName,
          chunkIndex: Number(lastPart),
          chunkSize
        };
      }
    }
  }
  return {
    isChunked: false,
    baseSitemapName: sitemapName,
    chunkIndex: void 0,
    chunkSize: defaultChunkSize
  };
}
function sliceUrlsForChunk(urls, sitemapName, sitemaps, defaultChunkSize = 1e3) {
  const chunkInfo = parseChunkInfo(sitemapName, sitemaps, defaultChunkSize);
  if (chunkInfo.isChunked && chunkInfo.chunkIndex !== void 0) {
    const startIndex = chunkInfo.chunkIndex * chunkInfo.chunkSize;
    const endIndex = (chunkInfo.chunkIndex + 1) * chunkInfo.chunkSize;
    return urls.slice(startIndex, endIndex);
  }
  return urls;
}

const naturalCompare = new Intl.Collator(void 0, { numeric: true }).compare;
function countPathSegments(loc) {
  let segments = 1;
  for (let i = 0; i < loc.length; i++) {
    if (loc.charCodeAt(i) === 47)
      segments++;
  }
  return segments;
}
function sortInPlace(urls) {
  urls.sort((a, b) => {
    const aLoc = typeof a === "string" ? a : a.loc;
    const bLoc = typeof b === "string" ? b : b.loc;
    const aSegments = countPathSegments(aLoc);
    const bSegments = countPathSegments(bLoc);
    if (aSegments !== bSegments) {
      return aSegments - bSegments;
    }
    return naturalCompare(aLoc, bLoc);
  });
  return urls;
}

const changeFrequencies = /* @__PURE__ */ new Set([
  "always",
  "hourly",
  "daily",
  "weekly",
  "monthly",
  "yearly",
  "never"
]);
function readerEntryToSitemapInput(entry) {
  const priority = entry.priority === void 0 ? void 0 : Number.parseFloat(entry.priority);
  const changefreq = entry.changefreq && changeFrequencies.has(entry.changefreq) ? entry.changefreq : void 0;
  return {
    loc: entry.loc,
    ...entry.lastmod ? { lastmod: entry.lastmod } : {},
    ...changefreq ? { changefreq } : {},
    ...priority !== void 0 && Number.isFinite(priority) ? { priority } : {},
    ...entry.extensions?.alternatives ? { alternatives: entry.extensions.alternatives.map(({ hreflang, href }) => ({ hreflang, href })) } : {},
    ...entry.extensions?.images ? {
      images: entry.extensions.images.map((image) => ({
        loc: image.loc,
        ...image.caption ? { caption: image.caption } : {},
        ...image.geoLocation ? { geo_location: image.geoLocation } : {},
        ...image.title ? { title: image.title } : {},
        ...image.license ? { license: image.license } : {}
      }))
    } : {},
    ...entry.extensions?.videos ? { videos: entry.extensions.videos } : {},
    ...entry.extensions?.news ? { news: entry.extensions.news } : {}
  };
}
function normalizeSourceInput(source) {
  if (typeof source === "string") {
    return { context: { name: "hook" }, fetch: source };
  }
  if (Array.isArray(source)) {
    return { context: { name: "hook" }, fetch: source };
  }
  return source;
}
async function tryFetchWithFallback(url, options, event) {
  const isExternalUrl = !url.startsWith("/");
  if (isExternalUrl) {
    const strategies = [
      // Strategy 1: Use globalThis.$fetch (original approach)
      () => globalThis.$fetch(url, options),
      // Strategy 2: If event is available, try using event context even for external URLs
      event ? () => fetchWithEvent(event, url, options) : null,
      // Strategy 3: Use native fetch as last resort
      () => $fetch$1(url, options)
    ].filter(Boolean);
    let lastError = null;
    for (const strategy of strategies) {
      try {
        return await strategy();
      } catch (error) {
        lastError = error;
        continue;
      }
    }
    throw lastError;
  }
  return event ? await fetchWithEvent(event, url, options) : await globalThis.$fetch(url, options);
}
const SOURCE_FETCH_MEMO_KEY = "_sitemapSourceFetches";
const SERVER_CACHE_MAX_AGE$2 = 60 * 10;
function useSourceFetchMemo(event) {
  const context = event?.context;
  if (!context)
    return void 0;
  const existing = context[SOURCE_FETCH_MEMO_KEY];
  if (existing)
    return existing;
  const memo = /* @__PURE__ */ new Map();
  context[SOURCE_FETCH_MEMO_KEY] = memo;
  return memo;
}
function hashCacheKey(key) {
  let h1 = 3735928559;
  let h2 = 1103547991;
  for (let i = 0; i < key.length; i++) {
    const ch = key.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507) ^ Math.imul(h2 ^ h2 >>> 13, 3266489909);
  h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507) ^ Math.imul(h1 ^ h1 >>> 13, 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}
const fetchSourceUrlsCached = defineCachedFunction(
  (event, _key, url, options) => fetchSourceUrls(url, options, event),
  {
    name: "sitemap:source-urls",
    group: "sitemap",
    base: "sitemap",
    maxAge: SERVER_CACHE_MAX_AGE$2,
    getKey: (event, key) => {
      const host = getHeader(event, "host") || getHeader(event, "x-forwarded-host") || "";
      const proto = getHeader(event, "x-forwarded-proto") || "https";
      return `source-${proto}-${host}-${hashCacheKey(key)}`;
    },
    swr: true,
    // A failed fetch must never be served again, otherwise one outage empties the sitemap for a
    // whole cache window.
    validate: (entry) => {
      const value = entry.value;
      return value !== void 0 && !value._isFailure;
    }
  }
);
function isSourceCacheEnabled() {
  const cacheMaxAgeSeconds = staticConfig.cacheMaxAgeSeconds;
  return cacheMaxAgeSeconds > 0;
}
async function fetchDataSource(input, event) {
  const context = typeof input.context === "string" ? { name: input.context } : input.context || { name: "fetch" };
  const url = typeof input.fetch === "string" ? input.fetch : input.fetch[0];
  const options = typeof input.fetch === "string" ? {} : input.fetch[1];
  const memo = useSourceFetchMemo(event);
  const key = `${url}::${JSON.stringify(options || {})}`;
  let request = memo?.get(key);
  if (!request) {
    request = event && isSourceCacheEnabled() ? fetchSourceUrlsCached(event, key, url, options) : fetchSourceUrls(url, options, event);
    memo?.set(key, request);
  }
  const result = await request;
  if (result._isFailure)
    memo?.delete(key);
  return { ...input, context, ...result };
}
async function fetchSourceUrls(url, options, event) {
  const start = Date.now();
  const isExternalUrl = !url.startsWith("/");
  const timeout = isExternalUrl ? 1e4 : options.timeout || 5e3;
  const timeoutController = new AbortController();
  const abortRequestTimeout = setTimeout(() => timeoutController.abort(), timeout);
  try {
    let isMaybeErrorResponse = false;
    const pathname = parseURL(url).pathname.toLowerCase();
    const isGzUrl = pathname.endsWith(".gz");
    const isXmlRequest = pathname.endsWith(".xml") || isGzUrl;
    const mergedHeaders = defu(
      options?.headers,
      {
        Accept: isXmlRequest ? "text/xml" : "application/json"
      },
      event && !isExternalUrl ? { host: getRequestHost(event, { xForwardedHost: true }) } : {}
    );
    const fetchOptions = {
      ...options,
      // Fetch XML sources as raw bytes so we can detect and decompress a gzip body
      // (either a `.gz` URL, or a server that serves gzip without Content-Encoding)
      // before it's mangled by a UTF-8 text decode.
      responseType: isXmlRequest ? "arrayBuffer" : "json",
      signal: timeoutController.signal,
      headers: mergedHeaders,
      // Use ofetch's built-in retry for external sources
      ...isExternalUrl && {
        retry: 2,
        retryDelay: 200
      },
      // @ts-expect-error untyped
      onResponse({ response }) {
        if (typeof response._data === "string" && response._data.startsWith("<!DOCTYPE html>"))
          isMaybeErrorResponse = true;
      }
    };
    const res = await tryFetchWithFallback(url, fetchOptions, event);
    const timeTakenMs = Date.now() - start;
    if (isMaybeErrorResponse) {
      return {
        urls: [],
        timeTakenMs,
        error: "Received HTML response instead of JSON",
        // An HTML page is usually an outage or an auth wall, both transient. Treat it like a
        // failed fetch so the empty result is never cached.
        _isFailure: true
      };
    }
    let urls = [];
    if (isXmlRequest) {
      const bytes = res instanceof Uint8Array ? res : new Uint8Array(res);
      const result = await collectSitemap(bytes);
      if (result._tag !== "document")
        throw new Error(result.issues.map((issue) => issue.message).join("; ") || "Invalid sitemap document");
      if (result.document._tag !== "urlset")
        throw new Error("Sitemap URL source must be a URL set, not a sitemap index");
      urls = result.document.entries.map(readerEntryToSitemapInput);
    } else if (typeof res === "object") {
      urls = res.urls || res;
    }
    return {
      timeTakenMs,
      urls
    };
  } catch (_err) {
    const error = _err;
    if (isExternalUrl) {
      const errorInfo = {
        url,
        timeout,
        error: error.message,
        statusCode: error.response?.status,
        statusText: error.response?.statusText,
        method: options?.method || "GET"
      };
      logger.error("Failed to fetch external source.", errorInfo);
    } else {
      logger.error("Failed to fetch source.", { url, error: error.message });
    }
    return {
      urls: [],
      error: error.message,
      _isFailure: true
      // Mark as failure to prevent caching
    };
  } finally {
    if (abortRequestTimeout) {
      clearTimeout(abortRequestTimeout);
    }
  }
}
async function globalSitemapSources() {
  const m = await import('../virtual/global-sources.mjs');
  return [...m.sources];
}
async function childSitemapSources(definition) {
  if (definition?.sources?.length)
    return [...definition.sources];
  if (definition?.urls) {
    const urls = typeof definition.urls === "function" ? await definition.urls() : definition.urls;
    return [{
      context: { name: `sitemaps:${definition.sitemapName}:urls`, description: "Set with the sitemap definition `urls`." },
      urls
    }];
  }
  if (!definition?._hasSourceChunk)
    return [];
  const m = await import('../virtual/child-sources.mjs');
  return [...m.sources[definition.sitemapName] || []];
}
async function resolveSitemapSources(sources, event) {
  return await Promise.all(
    sources.map((source) => {
      const normalized = normalizeSourceInput(source);
      if ("urls" in normalized) {
        return {
          timeTakenMs: 0,
          ...normalized,
          urls: normalized.urls
        };
      }
      if (normalized.fetch)
        return fetchDataSource(normalized, event);
      return {
        ...normalized,
        error: "Invalid source"
      };
    })
  );
}

function resolveSitemapEntries(sitemap, urls, runtimeConfig, resolvers, baseURL) {
  const {
    autoI18n,
    isI18nMapped
  } = runtimeConfig;
  const hasFilters = !!sitemap.include?.length || !!sitemap.exclude?.length;
  const filterPath = hasFilters ? createPathFilter({
    include: sitemap.include,
    exclude: sitemap.exclude
  }, baseURL || "/") : void 0;
  const _urls = [];
  for (const _e of urls) {
    const e = preNormalizeEntry(_e, resolvers);
    if (e.loc && (!filterPath || filterPath(e.loc, e._path?.pathname)))
      _urls.push(e);
  }
  const withoutPrefixPaths = {};
  if (autoI18n && autoI18n.strategy !== "no_prefix") {
    const localeCodes = new Set(autoI18n.locales.map((l) => l.code));
    const localeByCode = new Map(autoI18n.locales.map((l) => [l.code, l]));
    const defaultLocale = autoI18n.defaultLocale;
    const hasDifferentDomains = !!autoI18n.differentDomains;
    const validI18nUrlsForTransform = [];
    for (let i = 0; i < _urls.length; i++) {
      const _e = _urls[i];
      if (_e._abs)
        continue;
      const split = splitForLocales(_e._relativeLoc, localeCodes);
      let localeCode = split[0];
      const pathWithoutPrefix = split[1];
      if (!localeCode)
        localeCode = defaultLocale;
      const e = _e;
      e._pathWithoutPrefix = pathWithoutPrefix;
      const locale = localeByCode.get(localeCode);
      if (!locale)
        continue;
      e._locale = locale;
      e._index = i;
      e._key = `${e._sitemap || ""}${e._path?.pathname || "/"}${e._path?.search || ""}`;
      withoutPrefixPaths[pathWithoutPrefix] = withoutPrefixPaths[pathWithoutPrefix] || [];
      if (!withoutPrefixPaths[pathWithoutPrefix].some((e2) => e2._locale.code === locale.code))
        withoutPrefixPaths[pathWithoutPrefix].push(e);
      validI18nUrlsForTransform.push(e);
    }
    for (const e of validI18nUrlsForTransform) {
      if (!e._i18nTransform && !e.alternatives?.length) {
        const alternatives = [];
        for (const u of withoutPrefixPaths[e._pathWithoutPrefix] || []) {
          if (u._locale.code === defaultLocale) {
            alternatives.push({
              href: u.loc,
              hreflang: "x-default"
            });
          }
          alternatives.push({
            href: u.loc,
            hreflang: u._locale._hreflang || defaultLocale
          });
        }
        if (alternatives.length)
          e.alternatives = alternatives;
      } else if (e._i18nTransform) {
        delete e._i18nTransform;
        const routeEntries = resolveI18nRouteEntries(e._relativeLoc, autoI18n, (href) => !filterPath || filterPath(href));
        if (hasDifferentDomains) {
          e.alternatives = routeEntries[0]?.alternatives;
        } else {
          for (const { alternatives, locale: l, loc } of routeEntries) {
            const _sitemap = isI18nMapped ? l._sitemap : void 0;
            const { _index: _, ...rest } = e;
            const newEntry = preNormalizeEntry({
              _sitemap,
              ...rest,
              _key: `${_sitemap || ""}${loc || "/"}`,
              _locale: l,
              loc,
              alternatives
            }, resolvers);
            if (e._locale.code === newEntry._locale.code) {
              _urls[e._index] = newEntry;
              e._index = void 0;
            } else {
              _urls.push(newEntry);
            }
          }
        }
      }
      if (isI18nMapped) {
        e._sitemap = e._sitemap || e._locale._sitemap;
        e._key = `${e._sitemap || ""}${e.loc || "/"}${e._path?.search || ""}`;
      }
      if (e._index)
        _urls[e._index] = e;
    }
  }
  return _urls;
}

const SERVER_CACHE_MAX_AGE$1 = 60 * 10;
async function buildResolvedSitemapUrls(effectiveSitemap, matchName, isChunked, resolvers, runtimeConfig, nitro) {
  const { sitemaps, autoI18n, isI18nMapped, isMultiSitemap, sortEntries } = runtimeConfig;
  let sourcesInput = effectiveSitemap.includeAppSources ? [...await globalSitemapSources(), ...await childSitemapSources(effectiveSitemap)] : await childSitemapSources(effectiveSitemap);
  if (nitro && resolvers.event) {
    const ctx = {
      event: resolvers.event,
      sitemapName: matchName,
      sources: sourcesInput
    };
    await nitro.hooks.callHook("sitemap:sources", ctx);
    sourcesInput = ctx.sources;
  }
  const sources = await resolveSitemapSources(sourcesInput, resolvers.event);
  const failedSources = sources.filter((source) => source.error && source._isFailure).map((source) => ({
    url: typeof source.fetch === "string" ? source.fetch : source.fetch?.[0] || "unknown",
    error: source.error || "Unknown error"
  }));
  const resolvedCtx = {
    urls: sources.flatMap((s) => s.urls),
    sitemapName: matchName,
    event: resolvers.event
  };
  await nitro?.hooks.callHook("sitemap:input", resolvedCtx);
  const enhancedUrls = resolveSitemapEntries(effectiveSitemap, resolvedCtx.urls, { autoI18n, isI18nMapped }, resolvers, useRuntimeConfig().app.baseURL);
  const localeSitemapKeys = isI18nMapped && autoI18n ? autoI18n.locales.map((l) => l._sitemap) : [];
  if (isMultiSitemap) {
    const sitemapNames = Object.keys(sitemaps).filter((k) => k !== "index");
    const validSitemapNames = new Set(sitemapNames);
    if (isI18nMapped) {
      for (const name of sitemapNames) {
        const localeKey = resolveI18nSitemapLocaleKey(name, localeSitemapKeys);
        if (localeKey)
          validSitemapNames.add(localeKey);
      }
    }
    const warnedSitemaps = nitro?._sitemapWarnedSitemaps || /* @__PURE__ */ new Set();
    for (const e of enhancedUrls) {
      const hasMatchingSitemap = typeof e._sitemap === "string" && validSitemapNames.has(e._sitemap);
      if (typeof e._sitemap === "string" && !hasMatchingSitemap) {
        if (!warnedSitemaps.has(e._sitemap)) {
          warnedSitemaps.add(e._sitemap);
          logger.error(`Sitemap \`${e._sitemap}\` not found in sitemap config. Available sitemaps: ${sitemapNames.join(", ")}. Either add it to the sitemap config or register it with the sitemap:sitemaps-resolved hook. Entry \`${e.loc}\` will be omitted.`);
        }
      }
    }
    if (nitro) {
      nitro._sitemapWarnedSitemaps = warnedSitemaps;
    }
  }
  const matchedLocaleSitemap = isI18nMapped ? resolveI18nSitemapLocaleKey(matchName, localeSitemapKeys) : null;
  const filteredUrls = enhancedUrls.filter((e) => {
    if (e._sitemap === false)
      return false;
    if (isMultiSitemap && e._sitemap && matchName) {
      if (isChunked)
        return e._sitemap === matchName;
      if (e._sitemap === matchName)
        return true;
      if (isI18nMapped)
        return e._sitemap === matchedLocaleSitemap;
      return false;
    }
    return true;
  });
  const urls = sortEntries ? sortInPlace(filteredUrls) : filteredUrls;
  return { urls, failedSources };
}
const buildResolvedSitemapUrlsCached = defineCachedFunction(
  async (_event, effectiveSitemap, matchName, isChunked, resolvers, runtimeConfig, nitro) => buildResolvedSitemapUrls(effectiveSitemap, matchName, isChunked, resolvers, runtimeConfig, nitro),
  {
    name: "sitemap:resolved-urls",
    group: "sitemap",
    base: "sitemap",
    maxAge: SERVER_CACHE_MAX_AGE$1,
    getKey: (event, _effectiveSitemap, matchName, isChunked) => {
      const host = getHeader(event, "host") || getHeader(event, "x-forwarded-host") || "";
      const proto = getHeader(event, "x-forwarded-proto") || "https";
      return `resolved-${isChunked ? "chunked-" : ""}${matchName}-${proto}-${host}`;
    },
    swr: true,
    // A build with failed sources is never cached: one outage must not pin an empty sitemap
    // for a whole cache window. The next request retries the sources instead.
    validate: (entry) => {
      const value = entry.value;
      return value !== void 0 && !value.failedSources?.length;
    }
  }
);
async function getResolvedSitemapUrls(effectiveSitemap, matchName, isChunked, resolvers, runtimeConfig, nitro) {
  const event = resolvers.event;
  const shouldCache = typeof runtimeConfig.cacheMaxAgeSeconds === "number" && runtimeConfig.cacheMaxAgeSeconds > 0;
  if (shouldCache && event) {
    return buildResolvedSitemapUrlsCached(event, effectiveSitemap, matchName, isChunked, resolvers, runtimeConfig, nitro);
  }
  return buildResolvedSitemapUrls(effectiveSitemap, matchName, isChunked, resolvers, runtimeConfig, nitro);
}
async function buildSitemapUrls(sitemap, resolvers, runtimeConfig, nitro) {
  const { sitemaps, autoI18n, defaultSitemapsChunkSize } = runtimeConfig;
  const chunkSize = defaultSitemapsChunkSize || void 0;
  const chunkInfo = parseChunkInfo(sitemap.sitemapName, sitemaps, chunkSize);
  if (autoI18n?.differentDomains) {
    const domain = autoI18n.locales.find((e) => e.language === sitemap.sitemapName || e.code === sitemap.sitemapName)?.domain;
    if (domain) {
      const _tester = resolvers.canonicalUrlResolver;
      resolvers.canonicalUrlResolver = (path) => resolveSitePath(path, {
        absolute: true,
        withBase: false,
        siteUrl: withHttps(domain),
        trailingSlash: _tester("/test/").endsWith("/"),
        base: "/"
      });
    }
  }
  let effectiveSitemap = sitemap;
  const baseSitemapName = chunkInfo.baseSitemapName;
  if (chunkInfo.isChunked && baseSitemapName !== sitemap.sitemapName && sitemaps[baseSitemapName]) {
    effectiveSitemap = sitemaps[baseSitemapName];
  }
  const matchName = chunkInfo.isChunked ? baseSitemapName : sitemap.sitemapName;
  const resolved = await getResolvedSitemapUrls(effectiveSitemap, matchName, chunkInfo.isChunked, resolvers, runtimeConfig, nitro);
  const urls = sliceUrlsForChunk(resolved.urls, sitemap.sitemapName, sitemaps, chunkSize);
  return { urls, failedSources: resolved.failedSources };
}

const SERVER_CACHE_MAX_AGE = 60 * 10;
function useNitroUrlResolvers(e) {
  const canonicalQuery = getQuery(e).canonical;
  const isShowingCanonical = typeof canonicalQuery !== "undefined" && canonicalQuery !== "false";
  const siteConfig = getSiteConfig(e);
  return {
    event: e,
    fixSlashes: (path) => fixSlashes(siteConfig.trailingSlash, path),
    // we need these as they depend on the nitro event
    canonicalUrlResolver: createSitePathResolver(e, {
      canonical: isShowingCanonical || true,
      absolute: true,
      withBase: true
    }),
    relativeBaseUrlResolver: createSitePathResolver(e, { absolute: false, withBase: true })
  };
}
async function buildSitemapRenderPlan(event, definition, resolvers, runtimeConfig) {
  const { sitemapName } = definition;
  const nitro = useNitroApp();
  const { urls: resolvedSitemapUrls, failedSources } = await buildSitemapUrls(definition, resolvers, runtimeConfig, nitro);
  const sitemapUrls = resolvedSitemapUrls.slice();
  const routeRuleMatcher = createNitroRouteRuleMatcher(useRuntimeConfig(event));
  const { autoI18n } = runtimeConfig;
  const localeCodes = autoI18n?.locales && autoI18n.strategy !== "no_prefix" ? new Set(autoI18n.locales.map((l) => l.code)) : void 0;
  sitemapUrls.length;
  let validCount = 0;
  for (let i = 0; i < sitemapUrls.length; i++) {
    const u = sitemapUrls[i];
    const path = u._path?.pathname || u.loc;
    if (!getPathRobotConfig(event, { path, skipSiteIndexable: true }).indexable)
      continue;
    let routeRules = routeRuleMatcher(path);
    if (localeCodes) {
      const match = splitForLocales(path, localeCodes);
      const pathWithoutPrefix = match[1];
      if (pathWithoutPrefix && pathWithoutPrefix !== path)
        routeRules = defu(routeRules, routeRuleMatcher(pathWithoutPrefix));
    }
    if (routeRules.sitemap === false)
      continue;
    if (typeof routeRules.robots !== "undefined" && !routeRules.robots)
      continue;
    let hasRobotsDisabled = false;
    const headers = routeRules.headers;
    if (headers) {
      for (const name in headers) {
        if (name.toLowerCase() === "x-robots-tag" && headers[name].toLowerCase().includes("noindex")) {
          hasRobotsDisabled = true;
          break;
        }
      }
    }
    if (routeRules.redirect || hasRobotsDisabled)
      continue;
    sitemapUrls[validCount++] = routeRules.sitemap ? defu(u, routeRules.sitemap) : u;
  }
  sitemapUrls.length = validCount;
  const locSize = sitemapUrls.length;
  const resolvedCtx = {
    urls: sitemapUrls,
    sitemapName,
    event
  };
  await nitro.hooks.callHook("sitemap:resolved", resolvedCtx);
  if (resolvedCtx.urls.length !== locSize) {
    for (let i = 0; i < resolvedCtx.urls.length; i++)
      resolvedCtx.urls[i] = preNormalizeEntry(resolvedCtx.urls[i], resolvers);
  }
  const maybeSort = (urls2) => runtimeConfig.sortEntries ? sortInPlace(urls2) : urls2;
  const defaults = definition.defaults;
  const normalizedPreDedupe = resolvedCtx.urls;
  const firstLastmod = normalizedPreDedupe[0]?.lastmod ?? defaults?.lastmod;
  let cacheLastmod = normalizedPreDedupe.length > 1 && !!firstLastmod;
  for (let i = 1; cacheLastmod && i < Math.min(normalizedPreDedupe.length, 8); i++)
    cacheLastmod = (normalizedPreDedupe[i].lastmod ?? defaults?.lastmod) === firstLastmod;
  const normaliseCache = cacheLastmod ? {} : void 0;
  for (let i = 0; i < normalizedPreDedupe.length; i++)
    normalizedPreDedupe[i] = normaliseEntry(normalizedPreDedupe[i], defaults, resolvers, normaliseCache);
  const duplicateKeys = /* @__PURE__ */ new Set();
  const urls = mergeOnKey(normalizedPreDedupe, "_key", (key) => duplicateKeys.add(key));
  if (duplicateKeys.size) {
    for (let i = 0; i < urls.length; i++) {
      if (duplicateKeys.has(urls[i]._key))
        urls[i] = normaliseEntry(urls[i], defaults, resolvers, normaliseCache);
    }
  }
  maybeSort(urls);
  if (definition._isChunking && definition.sitemapName.includes("-")) {
    const parts = definition.sitemapName.split("-");
    const lastPart = parts.pop();
    if (!Number.isNaN(Number(lastPart))) {
      const chunkIndex = Number(lastPart);
      const baseSitemapName = parts.join("-");
      if (urls.length === 0 && chunkIndex > 0) {
        throw createError$1({
          statusCode: 404,
          message: `Sitemap chunk ${chunkIndex} for "${baseSitemapName}" does not exist.`
        });
      }
    }
  }
  const errorInfo = failedSources.length > 0 ? {
    messages: failedSources.map((f) => f.error),
    urls: failedSources.map((f) => f.url)
  } : void 0;
  return { errorInfo, sitemapName, urls };
}
async function renderSitemapOutput(nitro, event, sitemapName, renderString, renderStream, shouldStream, debug) {
  let buffered = false;
  let sitemap;
  const ctx = { sitemapName, event };
  Object.defineProperty(ctx, "sitemap", {
    configurable: true,
    enumerable: true,
    get() {
      buffered = true;
      sitemap ??= renderString();
      return sitemap;
    },
    set(value) {
      buffered = true;
      sitemap = value;
    }
  });
  await nitro.hooks.callHook("sitemap:output", ctx);
  if (debug)
    setHeader(event, "X-Sitemap-Render-Mode", buffered ? "buffered-hook" : "stream");
  return buffered ? createChunkedXmlStream([sitemap]) : renderStream();
}
async function buildSitemapXml(event, definition, resolvers, runtimeConfig) {
  const { errorInfo, sitemapName, urls } = await buildSitemapRenderPlan(event, definition, resolvers, runtimeConfig);
  const sitemap = urlsToXml(urls, resolvers, runtimeConfig, errorInfo);
  const ctx = { sitemap, sitemapName, event };
  await useNitroApp().hooks.callHook("sitemap:output", ctx);
  return ctx.sitemap;
}
function getSitemapCacheKey(event, definition) {
  const host = getHeader(event, "host") || getHeader(event, "x-forwarded-host") || "";
  const proto = getHeader(event, "x-forwarded-proto") || "https";
  const sitemapName = definition.sitemapName || "default";
  return `${sitemapName}-${proto}-${host}`;
}
const buildSitemapRenderPlanCached = defineCachedFunction(
  buildSitemapRenderPlan,
  {
    name: "sitemap:render-plan",
    group: "sitemap",
    maxAge: SERVER_CACHE_MAX_AGE,
    base: "sitemap",
    getKey: getSitemapCacheKey,
    swr: true
  }
);
const buildSitemapXmlCached = defineCachedFunction(
  buildSitemapXml,
  {
    name: "sitemap:xml",
    group: "sitemap",
    maxAge: SERVER_CACHE_MAX_AGE,
    base: "sitemap",
    // Use the sitemap storage
    getKey: getSitemapCacheKey,
    swr: true
    // Enable stale-while-revalidate
  }
);
function setSitemapResponseHeaders(event, runtimeConfig) {
  setHeader(event, "Content-Type", "text/xml; charset=UTF-8");
  if (runtimeConfig.cacheMaxAgeSeconds) {
    setHeader(event, "Cache-Control", `public, max-age=${runtimeConfig.cacheMaxAgeSeconds}, s-maxage=${runtimeConfig.cacheMaxAgeSeconds}, stale-while-revalidate=3600`);
    const now = /* @__PURE__ */ new Date();
    setHeader(event, "X-Sitemap-Generated", now.toISOString());
    setHeader(event, "X-Sitemap-Cache-Duration", `${runtimeConfig.cacheMaxAgeSeconds}s`);
    const expiryTime = new Date(now.getTime() + runtimeConfig.cacheMaxAgeSeconds * 1e3);
    setHeader(event, "X-Sitemap-Cache-Expires", expiryTime.toISOString());
    const remainingSeconds = Math.floor((expiryTime.getTime() - now.getTime()) / 1e3);
    setHeader(event, "X-Sitemap-Cache-Remaining", `${remainingSeconds}s`);
  } else {
    setHeader(event, "Cache-Control", `no-cache, no-store`);
  }
  event.context._isSitemap = true;
}
async function createSitemap(event, definition, runtimeConfig) {
  const resolvers = useNitroUrlResolvers(event);
  const shouldStream = !!runtimeConfig.experimentalStreaming && true;
  const shouldCache = typeof runtimeConfig.cacheMaxAgeSeconds === "number" && runtimeConfig.cacheMaxAgeSeconds > 0;
  let xml;
  if (shouldStream) {
    const { errorInfo, sitemapName, urls } = shouldCache ? await buildSitemapRenderPlanCached(event, definition, resolvers, runtimeConfig) : await buildSitemapRenderPlan(event, definition, resolvers, runtimeConfig);
    xml = await renderSitemapOutput(
      useNitroApp(),
      event,
      sitemapName,
      () => urlsToXml(urls, resolvers, runtimeConfig, errorInfo),
      () => urlsToXmlStream(urls, resolvers, runtimeConfig, errorInfo),
      true,
      runtimeConfig.debug
    );
  } else {
    xml = shouldCache ? await buildSitemapXmlCached(event, definition, resolvers, runtimeConfig) : await buildSitemapXml(event, definition, resolvers, runtimeConfig);
  }
  setSitemapResponseHeaders(event, runtimeConfig);
  return xml;
}

async function sitemapXmlEventHandler(e) {
  const runtimeConfig = await useResolvedSitemapRuntimeConfig(e);
  const { sitemaps } = runtimeConfig;
  if ("index" in sitemaps)
    return sendRedirect(e, withBase("/sitemap_index.xml", useRuntimeConfig().app.baseURL), 301);
  return createSitemap(e, Object.values(sitemaps)[0], runtimeConfig);
}

const _rwkhjq = defineEventHandler(sitemapXmlEventHandler);

const _vX_5sS = defineEventHandler(async (e) => {
  const nitroApp = useNitroApp();
  const { indexable} = getSiteRobotConfig(e);
  const { credits, isNuxtContentV2, cacheControl } = useRuntimeConfigNuxtRobots(e);
  let robotsTxtCtx = {
    sitemaps: [],
    groups: [
      {
        allow: [],
        comment: [],
        userAgent: ["*"],
        disallow: ["/"]
      }
    ]
  };
  if (indexable) {
    robotsTxtCtx = await resolveRobotsTxtContext(e);
    robotsTxtCtx.sitemaps = [...new Set(
      asArray(robotsTxtCtx.sitemaps).map((s) => !s.startsWith("http") ? withSiteUrl(e, s, { withBase: true}) : s)
    )];
    if (isNuxtContentV2) {
      const contentWithRobotRules = await fetchWithEvent(e, "/__robots__/nuxt-content.json", {
        headers: {
          Accept: "application/json"
        }
      });
      if (String(contentWithRobotRules).trim().startsWith("<!DOCTYPE")) {
        logger$1.error("Invalid HTML returned from /__robots__/nuxt-content.json, skipping.");
      } else {
        for (const group of robotsTxtCtx.groups) {
          if (group.userAgent.includes("*")) {
            group.disallow.push(...contentWithRobotRules);
            group.disallow = group.disallow.filter(Boolean);
          }
        }
      }
    }
  }
  let robotsTxt = generateRobotsTxt(robotsTxtCtx);
  if (credits) {
    robotsTxt = [
      `# START nuxt-robots (${indexable ? "indexable" : "indexing disabled"})`,
      robotsTxt,
      "# END nuxt-robots"
    ].filter(Boolean).join("\n");
  }
  setHeader(e, "Content-Type", "text/plain; charset=utf-8");
  setHeader(e, "Cache-Control", !cacheControl ? "no-store" : cacheControl);
  const hookCtx = { robotsTxt, e };
  await nitroApp.hooks.callHook("robots:robots-txt", hookCtx);
  return hookCtx.robotsTxt;
});

const _HxhVk0 = defineEventHandler(async (e) => {
  if (e.path === "/robots.txt" || e.path.startsWith("/__") || e.path.startsWith("/api") || e.path.startsWith("/_nuxt"))
    return;
  const nuxtRobotsConfig = useRuntimeConfigNuxtRobots(e);
  if (nuxtRobotsConfig) {
    const { header } = nuxtRobotsConfig;
    const robotConfig = getPathRobotConfig(e, { skipSiteIndexable: Boolean(getQuery(e)?.mockProductionEnv) });
    if (header) {
      setHeader(e, "X-Robots-Tag", robotConfig.rule);
    }
    e.context.robots = robotConfig;
  }
});

const _messagesHandler = defineEventHandler(async (event) => {
  const locale = getRouterParam(event, "locale");
  if (!locale) {
    throw createError$1({ status: 400, message: "Locale not specified." });
  }
  const ctx = useI18nContext(event);
  if (ctx.localeConfigs && locale in ctx.localeConfigs === false) {
    throw createError$1({ status: 404, message: `Locale '${locale}' not found.` });
  }
  const messages = await ctx.loadMessages(locale);
  return messages;
});
const getCacheKey = (event) => [getRouterParam(event, "locale") ?? "null", getRouterParam(event, "hash") ?? "null"].join("-");
async function shouldBypassCache(event) {
  const locale = getRouterParam(event, "locale");
  if (locale == null) {
    return false;
  }
  const ctx = tryUseI18nContext(event) || await initializeI18nContext(event);
  return !ctx.localeConfigs?.[locale]?.cacheable;
}
const _cachedMessageLoader = defineCachedFunction(_messagesHandler, {
  name: "i18n:messages-internal",
  maxAge: 60 * 60 * 24,
  getKey: getCacheKey,
  shouldBypassCache
});
const _messagesHandlerCached = defineCachedEventHandler(_cachedMessageLoader, {
  name: "i18n:messages",
  maxAge: 10,
  swr: false,
  getKey: getCacheKey,
  shouldBypassCache
});
const _ixooe0 = _messagesHandlerCached;

const _SxA8c9 = defineEventHandler(() => {});

const _CoN8mG = lazyEventHandler(() => {
  const opts = useRuntimeConfig().ipx || {};
  const fsDir = opts?.fs?.dir ? (Array.isArray(opts.fs.dir) ? opts.fs.dir : [opts.fs.dir]).map((dir) => isAbsolute(dir) ? dir : fileURLToPath(new URL(dir, globalThis._importMeta_.url))) : void 0;
  const fsStorage = opts.fs?.dir ? ipxFSStorage({ ...opts.fs, dir: fsDir }) : void 0;
  const httpStorage = opts.http?.domains ? ipxHttpStorage({ ...opts.http }) : void 0;
  if (!fsStorage && !httpStorage) {
    throw new Error("IPX storage is not configured!");
  }
  const ipxOptions = {
    ...opts,
    storage: fsStorage || httpStorage,
    httpStorage
  };
  const baseURL = (opts.baseURL || "/_ipx").replace(/\/+$/, "");
  const ipx = createIPX(ipxOptions);
  const nodeHandler = createIPXNodeHandler(ipx, {
    parseURL(url) {
      const parsedURL = new URL(url);
      let pathname = parsedURL.pathname;
      if (baseURL && (pathname === baseURL || pathname.startsWith(`${baseURL}/`))) {
        pathname = pathname.slice(baseURL.length) || "/";
      }
      return parseIPXURL(parsedURL.origin + pathname + parsedURL.search);
    }
  });
  return fromNodeMiddleware(nodeHandler);
});

const _lazy_Sp6W9J = () => import('../routes/api/__sitemap__/urls.mjs');
const _lazy_EQdxAd = () => import('../routes/api/v1/_...path_.mjs');
const _lazy_HM_KRA = () => import('../routes/__dev/data-source.get.mjs');
const _lazy_4uSD0b = () => import('../routes/__dev/identity.get.mjs');
const _lazy_gOYfLT = () => import('../routes/api/flash.json.mjs');
const _lazy_8jUKO5 = () => import('../routes/api/moments.json.mjs');
const _lazy_iJDfoM = () => import('../routes/api/releases.json.mjs');
const _lazy_LfK9t9 = () => import('../routes/atom.xml.mjs');
const _lazy_hFDfTh = () => import('../routes/feed.json.mjs');
const _lazy_19HE5f = () => import('../routes/flash.xml.mjs');
const _lazy_xpgXyn = () => import('../routes/moments.xml.mjs');
const _lazy_af0kuo = () => import('../routes/rss.xml.mjs');
const _lazy_AlL_Z0 = () => import('../routes/renderer.mjs');

const handlers = [
  { route: '', handler: _DFqGq4, lazy: false, middleware: true, method: undefined },
  { route: '', handler: _TuqI9t, lazy: false, middleware: true, method: undefined },
  { route: '', handler: _00_bAP, lazy: false, middleware: true, method: undefined },
  { route: '', handler: _RsCe8U, lazy: false, middleware: true, method: undefined },
  { route: '/api/__sitemap__/urls', handler: _lazy_Sp6W9J, lazy: true, middleware: false, method: undefined },
  { route: '/api/v1/**:path', handler: _lazy_EQdxAd, lazy: true, middleware: false, method: undefined },
  { route: '/__dev/data-source', handler: _lazy_HM_KRA, lazy: true, middleware: false, method: "get" },
  { route: '/__dev/identity', handler: _lazy_4uSD0b, lazy: true, middleware: false, method: "get" },
  { route: '/api/flash.json', handler: _lazy_gOYfLT, lazy: true, middleware: false, method: undefined },
  { route: '/api/moments.json', handler: _lazy_8jUKO5, lazy: true, middleware: false, method: undefined },
  { route: '/api/releases.json', handler: _lazy_iJDfoM, lazy: true, middleware: false, method: undefined },
  { route: '/atom.xml', handler: _lazy_LfK9t9, lazy: true, middleware: false, method: undefined },
  { route: '/feed.json', handler: _lazy_hFDfTh, lazy: true, middleware: false, method: undefined },
  { route: '/flash.xml', handler: _lazy_19HE5f, lazy: true, middleware: false, method: undefined },
  { route: '/moments.xml', handler: _lazy_xpgXyn, lazy: true, middleware: false, method: undefined },
  { route: '/rss.xml', handler: _lazy_af0kuo, lazy: true, middleware: false, method: undefined },
  { route: '/__nuxt_error', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined },
  { route: '/api/_nuxt_icon/:collection', handler: _Uy93UQ, lazy: false, middleware: false, method: undefined },
  { route: '', handler: _K6CjsD, lazy: false, middleware: true, method: undefined },
  { route: '/sitemap.xml', handler: _rwkhjq, lazy: false, middleware: false, method: undefined },
  { route: '/robots.txt', handler: _vX_5sS, lazy: false, middleware: false, method: undefined },
  { route: '', handler: _HxhVk0, lazy: false, middleware: true, method: undefined },
  { route: '/_i18n/:hash/:locale/messages.json', handler: _ixooe0, lazy: false, middleware: false, method: undefined },
  { route: '/__nuxt_island/**', handler: _SxA8c9, lazy: false, middleware: false, method: undefined },
  { route: '/_ipx/**', handler: _CoN8mG, lazy: false, middleware: false, method: undefined },
  { route: '/articles', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined },
  { route: '/', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined },
  { route: '/archive', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined },
  { route: '/moments', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined },
  { route: '/moments/**', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined },
  { route: '/projects', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined },
  { route: '/gallery', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined },
  { route: '/flash', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined },
  { route: '/flash/**', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined },
  { route: '/links', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined },
  { route: '/guestbook', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined },
  { route: '/about', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined },
  { route: '/prompts', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined },
  { route: '/subscriptions', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined },
  { route: '/tabs', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined },
  { route: '/articles/**', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined },
  { route: '/tags/**', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined },
  { route: '/categories/**', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined },
  { route: '/**', handler: _lazy_AlL_Z0, lazy: true, middleware: false, method: undefined }
];

function createNitroApp() {
  const config = useRuntimeConfig();
  const hooks = createHooks();
  const captureError = (error, context = {}) => {
    const promise = hooks.callHookParallel("error", error, context).catch((error_) => {
      console.error("Error while capturing another error", error_);
    });
    if (context.event && isEvent(context.event)) {
      const errors = context.event.context.nitro?.errors;
      if (errors) {
        errors.push({ error, context });
      }
      if (context.event.waitUntil) {
        context.event.waitUntil(promise);
      }
    }
  };
  const h3App = createApp({
    debug: destr(false),
    onError: (error, event) => {
      captureError(error, { event, tags: ["request"] });
      return errorHandler(error, event);
    },
    onRequest: async (event) => {
      event.context.nitro = event.context.nitro || { errors: [] };
      const fetchContext = event.node.req?.__unenv__;
      if (fetchContext?._platform) {
        event.context = {
          _platform: fetchContext?._platform,
          // #3335
          ...fetchContext._platform,
          ...event.context
        };
      }
      if (!event.context.waitUntil && fetchContext?.waitUntil) {
        event.context.waitUntil = fetchContext.waitUntil;
      }
      event.fetch = (req, init) => fetchWithEvent$1(event, req, init, { fetch: localFetch });
      event.$fetch = (req, init) => fetchWithEvent$1(event, req, init, {
        fetch: $fetch
      });
      event.waitUntil = (promise) => {
        if (!event.context.nitro._waitUntilPromises) {
          event.context.nitro._waitUntilPromises = [];
        }
        event.context.nitro._waitUntilPromises.push(promise);
        if (event.context.waitUntil) {
          event.context.waitUntil(promise);
        }
      };
      event.captureError = (error, context) => {
        captureError(error, { event, ...context });
      };
      await nitroApp$1.hooks.callHook("request", event).catch((error) => {
        captureError(error, { event, tags: ["request"] });
      });
    },
    onBeforeResponse: async (event, response) => {
      await nitroApp$1.hooks.callHook("beforeResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    },
    onAfterResponse: async (event, response) => {
      await nitroApp$1.hooks.callHook("afterResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    }
  });
  const router = createRouter({
    preemptive: true
  });
  const nodeHandler = toNodeListener(h3App);
  const localCall = (aRequest) => b$1(
    nodeHandler,
    aRequest
  );
  const localFetch = (input, init) => {
    if (!input.toString().startsWith("/")) {
      return globalThis.fetch(input, init);
    }
    return C(
      nodeHandler,
      input,
      init
    ).then((response) => normalizeFetchResponse(response));
  };
  const $fetch = createFetch({
    fetch: localFetch,
    Headers: Headers$1,
    defaults: { baseURL: config.app.baseURL }
  });
  globalThis.$fetch = $fetch;
  h3App.use(createRouteRulesHandler({ localFetch }));
  for (const h of handlers) {
    let handler = h.lazy ? lazyEventHandler(h.handler) : h.handler;
    if (h.middleware || !h.route) {
      const middlewareBase = (config.app.baseURL + (h.route || "/")).replace(
        /\/+/g,
        "/"
      );
      h3App.use(middlewareBase, handler);
    } else {
      const routeRules = getRouteRulesForPath(
        h.route.replace(/:\w+|\*\*/g, "_")
      );
      if (routeRules.cache) {
        handler = cachedEventHandler(handler, {
          group: "nitro/routes",
          ...routeRules.cache
        });
      }
      router.use(h.route, handler, h.method);
    }
  }
  h3App.use(config.app.baseURL, router.handler);
  const app = {
    hooks,
    h3App,
    router,
    localCall,
    localFetch,
    captureError
  };
  return app;
}
function runNitroPlugins(nitroApp2) {
  for (const plugin of plugins) {
    try {
      plugin(nitroApp2);
    } catch (error) {
      nitroApp2.captureError(error, { tags: ["plugin"] });
      throw error;
    }
  }
}
const nitroApp$1 = createNitroApp();
function useNitroApp() {
  return nitroApp$1;
}
runNitroPlugins(nitroApp$1);

const debug = (...args) => {
};
function GracefulShutdown(server, opts) {
  opts = opts || {};
  const options = Object.assign(
    {
      signals: "SIGINT SIGTERM",
      timeout: 3e4,
      development: false,
      forceExit: true,
      onShutdown: (signal) => Promise.resolve(signal),
      preShutdown: (signal) => Promise.resolve(signal)
    },
    opts
  );
  let isShuttingDown = false;
  const connections = {};
  let connectionCounter = 0;
  const secureConnections = {};
  let secureConnectionCounter = 0;
  let failed = false;
  let finalRun = false;
  function onceFactory() {
    let called = false;
    return (emitter, events, callback) => {
      function call() {
        if (!called) {
          called = true;
          return Reflect.apply(callback, this, arguments);
        }
      }
      for (const e of events) {
        emitter.on(e, call);
      }
    };
  }
  const signals = options.signals.split(" ").map((s) => s.trim()).filter((s) => s.length > 0);
  const once = onceFactory();
  once(process, signals, (signal) => {
    debug("received shut down signal", signal);
    shutdown(signal).then(() => {
      if (options.forceExit) {
        process.exit(failed ? 1 : 0);
      }
    }).catch((error) => {
      debug("server shut down error occurred", error);
      process.exit(1);
    });
  });
  function isFunction(functionToCheck) {
    const getType = Object.prototype.toString.call(functionToCheck);
    return /^\[object\s([A-Za-z]+)?Function]$/.test(getType);
  }
  function destroy(socket, force = false) {
    if (socket._isIdle && isShuttingDown || force) {
      socket.destroy();
      if (socket.server instanceof Bt.Server) {
        delete connections[socket._connectionId];
      } else {
        delete secureConnections[socket._connectionId];
      }
    }
  }
  function destroyAllConnections(force = false) {
    debug("Destroy Connections : " + (force ? "forced close" : "close"));
    let counter = 0;
    let secureCounter = 0;
    for (const key of Object.keys(connections)) {
      const socket = connections[key];
      const serverResponse = socket._httpMessage;
      if (serverResponse && !force) {
        if (!serverResponse.headersSent) {
          serverResponse.setHeader("connection", "close");
        }
      } else {
        counter++;
        destroy(socket);
      }
    }
    debug("Connections destroyed : " + counter);
    debug("Connection Counter    : " + connectionCounter);
    for (const key of Object.keys(secureConnections)) {
      const socket = secureConnections[key];
      const serverResponse = socket._httpMessage;
      if (serverResponse && !force) {
        if (!serverResponse.headersSent) {
          serverResponse.setHeader("connection", "close");
        }
      } else {
        secureCounter++;
        destroy(socket);
      }
    }
    debug("Secure Connections destroyed : " + secureCounter);
    debug("Secure Connection Counter    : " + secureConnectionCounter);
  }
  server.on("request", (req, res) => {
    req.socket._isIdle = false;
    if (isShuttingDown && !res.headersSent) {
      res.setHeader("connection", "close");
    }
    res.on("finish", () => {
      req.socket._isIdle = true;
      destroy(req.socket);
    });
  });
  server.on("connection", (socket) => {
    if (isShuttingDown) {
      socket.destroy();
    } else {
      const id = connectionCounter++;
      socket._isIdle = true;
      socket._connectionId = id;
      connections[id] = socket;
      socket.once("close", () => {
        delete connections[socket._connectionId];
      });
    }
  });
  server.on("secureConnection", (socket) => {
    if (isShuttingDown) {
      socket.destroy();
    } else {
      const id = secureConnectionCounter++;
      socket._isIdle = true;
      socket._connectionId = id;
      secureConnections[id] = socket;
      socket.once("close", () => {
        delete secureConnections[socket._connectionId];
      });
    }
  });
  process.on("close", () => {
    debug("closed");
  });
  function shutdown(sig) {
    function cleanupHttp() {
      destroyAllConnections();
      debug("Close http server");
      return new Promise((resolve, reject) => {
        server.close((err) => {
          if (err) {
            return reject(err);
          }
          return resolve(true);
        });
      });
    }
    debug("shutdown signal - " + sig);
    if (options.development) {
      debug("DEV-Mode - immediate forceful shutdown");
      return process.exit(0);
    }
    function finalHandler() {
      if (!finalRun) {
        finalRun = true;
        if (options.finally && isFunction(options.finally)) {
          debug("executing finally()");
          options.finally();
        }
      }
      return Promise.resolve();
    }
    function waitForReadyToShutDown(totalNumInterval) {
      debug(`waitForReadyToShutDown... ${totalNumInterval}`);
      if (totalNumInterval === 0) {
        debug(
          `Could not close connections in time (${options.timeout}ms), will forcefully shut down`
        );
        return Promise.resolve(true);
      }
      const allConnectionsClosed = Object.keys(connections).length === 0 && Object.keys(secureConnections).length === 0;
      if (allConnectionsClosed) {
        debug("All connections closed. Continue to shutting down");
        return Promise.resolve(false);
      }
      debug("Schedule the next waitForReadyToShutdown");
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(waitForReadyToShutDown(totalNumInterval - 1));
        }, 250);
      });
    }
    if (isShuttingDown) {
      return Promise.resolve();
    }
    debug("shutting down");
    return options.preShutdown(sig).then(() => {
      isShuttingDown = true;
      cleanupHttp();
    }).then(() => {
      const pollIterations = options.timeout ? Math.round(options.timeout / 250) : 0;
      return waitForReadyToShutDown(pollIterations);
    }).then((force) => {
      debug("Do onShutdown now");
      if (force) {
        destroyAllConnections(force);
      }
      return options.onShutdown(sig);
    }).then(finalHandler).catch((error) => {
      const errString = typeof error === "string" ? error : JSON.stringify(error);
      debug(errString);
      failed = true;
      throw errString;
    });
  }
  function shutdownManual() {
    return shutdown("manual");
  }
  return shutdownManual;
}

function getGracefulShutdownConfig() {
  return {
    disabled: !!process.env.NITRO_SHUTDOWN_DISABLED,
    signals: (process.env.NITRO_SHUTDOWN_SIGNALS || "SIGTERM SIGINT").split(" ").map((s) => s.trim()),
    timeout: Number.parseInt(process.env.NITRO_SHUTDOWN_TIMEOUT || "", 10) || 3e4,
    forceExit: !process.env.NITRO_SHUTDOWN_NO_FORCE_EXIT
  };
}
function setupGracefulShutdown(listener, nitroApp) {
  const shutdownConfig = getGracefulShutdownConfig();
  if (shutdownConfig.disabled) {
    return;
  }
  GracefulShutdown(listener, {
    signals: shutdownConfig.signals.join(" "),
    timeout: shutdownConfig.timeout,
    forceExit: shutdownConfig.forceExit,
    onShutdown: async () => {
      await new Promise((resolve) => {
        const timeout = setTimeout(() => {
          console.warn("Graceful shutdown timeout, force exiting...");
          resolve();
        }, shutdownConfig.timeout);
        nitroApp.hooks.callHook("close").catch((error) => {
          console.error(error);
        }).finally(() => {
          clearTimeout(timeout);
          resolve();
        });
      });
    }
  });
}

const cert = process.env.NITRO_SSL_CERT;
const key = process.env.NITRO_SSL_KEY;
const nitroApp = useNitroApp();
const server = cert && key ? new Server({ key, cert }, toNodeListener(nitroApp.h3App)) : new Server$1(toNodeListener(nitroApp.h3App));
const _port = destr(process.env.NITRO_PORT || process.env.PORT);
const port = _port === 0 ? 0 : _port || 3e3;
const host = process.env.NITRO_HOST || process.env.HOST;
const path = process.env.NITRO_UNIX_SOCKET;
const listener = server.listen(path ? { path } : { port, host }, (err) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  const protocol = cert && key ? "https" : "http";
  const addressInfo = listener.address();
  if (typeof addressInfo === "string") {
    console.log(`Listening on unix socket ${addressInfo}`);
    return;
  }
  const baseURL = (useRuntimeConfig().app.baseURL || "").replace(/\/$/, "");
  const url = `${protocol}://${addressInfo.family === "IPv6" ? `[${addressInfo.address}]` : addressInfo.address}:${addressInfo.port}${baseURL}`;
  console.log(`Listening on ${url}`);
});
trapUnhandledNodeErrors();
setupGracefulShutdown(listener, nitroApp);
const nodeServer = {};

export { NUXT_PAGE_PATTERNS as $, publicMetadata as A, publicPagedItems as B, publicApi as C, articlePath as D, appRootTag as E, FLASH_FEED_TEXT as F, appRootAttrs as G, appSpaLoaderTag as H, appSpaLoaderAttrs as I, buildAssetsURL as J, writeEarlyHints as K, useNitroApp as L, getRouteRules as M, createHead as N, NUXT_PRERENDER_NO_SSR_ROUTES as O, unheadOptions as P, appId as Q, getQuery$1 as R, appHead as S, destr as T, NUXT_SSR_STREAMING as U, renderSSRHeadOptions as V, appTeleportAttrs as W, NUXT_NO_SCRIPTS_PATTERNS as X, relative as Y, joinURL as Z, appTeleportTag as _, getRequestURL as a, defineRenderHandler as a0, toRequestEvent as a1, baseURL as a2, nodeServer as a3, getHeader as b, createError$1 as c, defineEventHandler as d, clientIpForUpstream as e, canCacheMediaResponse as f, getRouterParam as g, getRequestIP as h, publicSiteUrl as i, publicFlashes as j, publicSiteSettings as k, localeForUpstream as l, feedLocale as m, assertMethod as n, publicMoments as o, proxyRequest as p, publicFeedUrl as q, summarizeReleases as r, setResponseHeader as s, getQuery as t, useRuntimeConfig as u, publicArticleFeed as v, escapeXml as w, sendFeed as x, latestDate as y, publicAssetsURL as z };
//# sourceMappingURL=nitro.mjs.map
