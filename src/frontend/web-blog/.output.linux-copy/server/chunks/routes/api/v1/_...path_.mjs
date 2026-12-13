import { d as defineEventHandler, s as setResponseHeader, g as getRouterParam, c as createError, a as getRequestURL, u as useRuntimeConfig, b as getHeader, e as clientIpForUpstream, l as localeForUpstream, p as proxyRequest, f as canCacheMediaResponse } from '../../../nitro/nitro.mjs';
import 'unhead/server';
import 'vue';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'consola';
import 'vue-router';
import 'node:zlib';
import 'markdown-it';
import 'isomorphic-dompurify';
import 'node:url';
import 'node:async_hooks';
import 'node:net';
import '@iconify/utils';
import 'sitemapd/parse';
import 'ipx';

const ____path_ = defineEventHandler(async (event) => {
  setResponseHeader(event, "cache-control", "no-store");
  const path = getRouterParam(event, "path") ?? "";
  if (!/^(?:posts|comments|auth|admin|flashes|moments|guestbook|gallery|albums|prompts|projects|subscriptions|links|media|og|site|client-errors|setup|presence)(?:\/|$)/.test(
    path
  ) || path.split("/").some((part) => part === ".." || part === ".")) {
    throw createError({ statusCode: 404, message: "\u63A5\u53E3\u4E0D\u5B58\u5728" });
  }
  const requestUrl = getRequestURL(event);
  const config = useRuntimeConfig(event);
  const origin = getHeader(event, "origin");
  if (String(config.authAllowAnyOrigin) !== "true" && !["GET", "HEAD", "OPTIONS"].includes(event.method) && origin) {
    let sameOrigin = false;
    try {
      sameOrigin = new URL(origin).origin === requestUrl.origin;
    } catch {
    }
    if (!sameOrigin) throw createError({ statusCode: 403, message: "\u4E0D\u5141\u8BB8\u8DE8\u7AD9\u5199\u5165" });
  }
  const base = String(config.apiBaseUrl).replace(/\/$/, "");
  if (!/^https?:\/\//.test(base)) throw createError({ statusCode: 503, message: "\u540E\u7AEF\u8FDE\u63A5\u5C1A\u672A\u914D\u7F6E" });
  const clientIp = clientIpForUpstream(event);
  const locale = localeForUpstream(event);
  delete event.node.req.headers["x-blog-locale"];
  delete event.node.req.headers.forwarded;
  delete event.node.req.headers["x-real-ip"];
  delete event.node.req.headers["x-forwarded-for"];
  try {
    return await proxyRequest(event, `${base}/${path}${requestUrl.search}`, {
      headers: { "x-forwarded-for": clientIp, "accept-language": locale },
      fetchOptions: {
        signal: AbortSignal.timeout(
          path.startsWith("admin/backup/") || path === "admin/maintenance/media-check" ? 12e4 : ["admin/media", "admin/posts/batch/execute"].includes(path) && event.method === "POST" ? 6e4 : 1e4
        )
      },
      onResponse: (_event, response) => {
        if (!canCacheMediaResponse(path, event.method, response.status)) {
          setResponseHeader(event, "cache-control", "no-store");
        }
      }
    });
  } catch {
    throw createError({ statusCode: 502, message: "\u540E\u7AEF\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5" });
  }
});

export { ____path_ as default };
//# sourceMappingURL=_...path_.mjs.map
