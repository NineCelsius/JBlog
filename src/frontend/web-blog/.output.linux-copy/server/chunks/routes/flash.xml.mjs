import { d as defineEventHandler, s as setResponseHeader, n as assertMethod, i as publicSiteUrl, j as publicFlashes, k as publicSiteSettings, m as feedLocale, w as escapeXml, y as latestDate, x as sendFeed, F as FLASH_FEED_TEXT } from '../nitro/nitro.mjs';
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

function feedTitle(content, max = 60) {
  const characters = Array.from(content.replace(/\s+/g, " ").trim());
  return characters.length > max ? `${characters.slice(0, max).join("")}\u2026` : characters.join("");
}
const flash_xml = defineEventHandler(async (event) => {
  setResponseHeader(event, "cache-control", "no-store");
  assertMethod(event, ["GET", "HEAD"]);
  const site = publicSiteUrl(event);
  const [notes, settings] = await Promise.all([publicFlashes(event), publicSiteSettings(event)]);
  const creator = settings.ownerName || settings.name;
  const locale = feedLocale(event);
  const channel = FLASH_FEED_TEXT[locale];
  const entries = notes.map((note) => {
    const link = `${site}/flash/${encodeURIComponent(note.id)}`;
    const categories = (note.tags ?? []).map((tag) => `<category>${escapeXml(tag)}</category>`).join("");
    const description = escapeXml(note.content);
    return `<item><title>${escapeXml(feedTitle(note.content))}</title>
<link>${escapeXml(link)}</link><guid isPermaLink="true">${escapeXml(link)}</guid>
<description>${escapeXml(description)}</description><pubDate>${new Date(note.createdAt).toUTCString()}</pubDate>
<dc:creator>${escapeXml(creator)}</dc:creator>${categories}</item>`;
  }).join("\n");
  const updated = latestDate([settings.updatedAt, ...notes.map((note) => note.updatedAt || note.createdAt)]);
  return sendFeed(
    event,
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel>
<title>${escapeXml(channel.title(settings.name))}</title><link>${escapeXml(site + "/flash")}</link>
<description>${escapeXml(channel.description)}</description><language>${locale}</language>
<lastBuildDate>${updated.toUTCString()}</lastBuildDate>
<atom:link href="${escapeXml(site + "/flash.xml")}" rel="self" type="application/rss+xml" />
${entries}
</channel></rss>`,
    updated
  );
});

export { flash_xml as default };
//# sourceMappingURL=flash.xml.mjs.map
