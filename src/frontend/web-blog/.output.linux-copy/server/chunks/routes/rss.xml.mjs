import { d as defineEventHandler, v as publicArticleFeed, w as escapeXml, x as sendFeed, m as feedLocale } from '../nitro/nitro.mjs';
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

const rss_xml = defineEventHandler(async (event) => {
  const { site, settings, creator, entries, updated } = await publicArticleFeed(event);
  const items = entries.map(({ post, id, url, html, published }) => {
    const content = html ? `<content:encoded>${escapeXml(html)}</content:encoded>` : "";
    const tags = (post.tags ?? []).map((tag) => `<category>${escapeXml(tag.label)}</category>`).join("");
    const description = escapeXml(post.summary);
    return `<item><title>${escapeXml(post.title)}</title>
<link>${escapeXml(url)}</link><guid>${escapeXml(id)}</guid>
<description>${escapeXml(description)}</description>${content}
<pubDate>${new Date(published).toUTCString()}</pubDate><dc:creator>${escapeXml(creator)}</dc:creator>
<category>${escapeXml(post.folder)}</category>${tags}</item>`;
  }).join("\n");
  return sendFeed(
    event,
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel>
<title>${escapeXml(settings.name)}</title><link>${escapeXml(site + "/")}</link>
<description>${escapeXml(settings.description)}</description><language>${feedLocale(event)}</language>
<lastBuildDate>${updated.toUTCString()}</lastBuildDate>
<atom:link href="${escapeXml(site + "/rss.xml")}" rel="self" type="application/rss+xml" />
${items}
</channel></rss>`,
    updated
  );
});

export { rss_xml as default };
//# sourceMappingURL=rss.xml.mjs.map
