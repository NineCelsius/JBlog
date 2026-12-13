import { d as defineEventHandler, s as setResponseHeader, n as assertMethod, i as publicSiteUrl, o as publicMoments, k as publicSiteSettings, w as escapeXml, m as feedLocale, q as publicFeedUrl, y as latestDate, x as sendFeed } from '../nitro/nitro.mjs';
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

const CHANNEL_TITLE = {
  "zh-CN": (site) => `${site} \u670B\u53CB\u5708`,
  en: (site) => `${site} Moments`
};
const imageTypes = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
  webp: "image/webp",
  avif: "image/avif"
};
const moments_xml = defineEventHandler(async (event) => {
  setResponseHeader(event, "cache-control", "no-store");
  assertMethod(event, ["GET", "HEAD"]);
  const site = publicSiteUrl(event);
  const [moments, settings] = await Promise.all([publicMoments(event), publicSiteSettings(event)]);
  const creator = escapeXml(settings.ownerName || settings.name);
  const locale = feedLocale(event);
  const items = moments.map((moment) => {
    const oneLine = moment.content.replace(/\s+/g, " ").trim();
    const title = oneLine.length > 40 ? `${oneLine.slice(0, 40)}\u2026` : oneLine;
    const link = `${site}/moments/${encodeURIComponent(moment.id)}`;
    const image = publicFeedUrl(moment.images?.[0], site);
    const imageType = image ? imageTypes[new URL(image).pathname.split(".").at(-1).toLowerCase()] : void 0;
    const enclosure = image && imageType ? `<enclosure url="${escapeXml(image)}" type="${imageType}" length="0" />` : "";
    const description = escapeXml(moment.content).replace(/\r?\n/g, "<br />") + (image ? `<p><img src="${escapeXml(image)}" alt="" /></p>` : "");
    const categories = (moment.topics ?? []).map((topic) => `<category>${escapeXml(topic)}</category>`).join("");
    return `<item><title>${escapeXml(title)}</title>
<link>${escapeXml(link)}</link><guid isPermaLink="true">${escapeXml(link)}</guid>
<description>${escapeXml(description)}</description><pubDate>${new Date(moment.date).toUTCString()}</pubDate>
<dc:creator>${creator}</dc:creator>${categories}${enclosure}</item>`;
  }).join("\n");
  const updated = latestDate([settings.updatedAt, ...moments.map((moment) => moment.date)]);
  return sendFeed(
    event,
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel>
<title>${escapeXml(CHANNEL_TITLE[locale](settings.name))}</title><link>${escapeXml(site + "/moments")}</link>
<description>${escapeXml(settings.description)}</description><language>${locale}</language>
<lastBuildDate>${updated.toUTCString()}</lastBuildDate>
<atom:link href="${escapeXml(site + "/moments.xml")}" rel="self" type="application/rss+xml" />
${items}
</channel></rss>`,
    updated
  );
});

export { moments_xml as default };
//# sourceMappingURL=moments.xml.mjs.map
