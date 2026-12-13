import { d as defineEventHandler, i as publicSiteUrl, j as publicFlashes, k as publicSiteSettings, s as setResponseHeader, F as FLASH_FEED_TEXT, m as feedLocale } from '../../nitro/nitro.mjs';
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

const flash_json = defineEventHandler(async (event) => {
  const site = publicSiteUrl(event);
  const [notes, settings] = await Promise.all([publicFlashes(event), publicSiteSettings(event)]);
  setResponseHeader(event, "access-control-allow-origin", "*");
  setResponseHeader(event, "cache-control", "no-store");
  return {
    site: { name: settings.name, url: site },
    feed: { name: FLASH_FEED_TEXT[feedLocale(event)].title(settings.name), url: `${site}/flash` },
    generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    count: notes.length,
    notes: notes.map((note) => ({ ...note, url: `${site}/flash/${encodeURIComponent(note.id)}` }))
  };
});

export { flash_json as default };
//# sourceMappingURL=flash.json.mjs.map
