import { d as defineEventHandler, s as setResponseHeader, n as assertMethod, i as publicSiteUrl, o as publicMoments, k as publicSiteSettings, q as publicFeedUrl } from '../../nitro/nitro.mjs';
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

const moments_json = defineEventHandler(async (event) => {
  setResponseHeader(event, "cache-control", "no-store");
  setResponseHeader(event, "access-control-allow-origin", "*");
  setResponseHeader(event, "access-control-allow-methods", "GET, HEAD");
  assertMethod(event, ["GET", "HEAD"]);
  const site = publicSiteUrl(event);
  const [items, settings] = await Promise.all([publicMoments(event), publicSiteSettings(event)]);
  const moments = items.map((moment) => ({
    id: moment.id,
    url: `${site}/moments/${encodeURIComponent(moment.id)}`,
    content: moment.content,
    date: moment.date,
    likes: moment.likes,
    topics: moment.topics ?? [],
    images: (moment.images ?? []).map((image) => publicFeedUrl(image, site)).filter((image) => image !== void 0),
    location: moment.location,
    isPinned: !!moment.isPinned,
    mood: moment.mood,
    linkedArticle: moment.linkedArticle && publicFeedUrl(moment.linkedArticle.url, site) ? { title: moment.linkedArticle.title, url: publicFeedUrl(moment.linkedArticle.url, site) } : null,
    linkedLink: moment.linkedLink && publicFeedUrl(moment.linkedLink.url, site) ? { title: moment.linkedLink.title, url: publicFeedUrl(moment.linkedLink.url, site) } : null
  }));
  setResponseHeader(event, "content-type", "application/json; charset=utf-8");
  return {
    site: { name: settings.name, url: site },
    generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    count: moments.length,
    moments
  };
});

export { moments_json as default };
//# sourceMappingURL=moments.json.mjs.map
