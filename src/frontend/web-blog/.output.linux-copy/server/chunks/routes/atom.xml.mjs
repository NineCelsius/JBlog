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

const atom_xml = defineEventHandler(async (event) => {
  const { site, settings, creator, entries, updated } = await publicArticleFeed(event);
  const items = entries.map(({ post, id, url, html, published, updated: updated2 }) => {
    const content = html ? `<content type="html">${escapeXml(html)}</content>` : "";
    const categories = [post.folder, ...(post.tags ?? []).map((tag) => tag.label)].map((category) => `<category term="${escapeXml(category)}" />`).join("");
    return `<entry><id>${escapeXml(id)}</id><title>${escapeXml(post.title)}</title>
<link rel="alternate" type="text/html" href="${escapeXml(url)}" />
<published>${published}</published><updated>${updated2}</updated>
<summary>${escapeXml(post.summary)}</summary>${content}${categories}</entry>`;
  }).join("\n");
  return sendFeed(
    event,
    `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${feedLocale(event)}">
<id>${escapeXml(site + "/")}</id><title>${escapeXml(settings.name)}</title>
<subtitle>${escapeXml(settings.description)}</subtitle><updated>${updated.toISOString()}</updated>
<link rel="alternate" type="text/html" href="${escapeXml(site + "/")}" />
<link rel="self" type="application/atom+xml" href="${escapeXml(site + "/atom.xml")}" />
<author><name>${escapeXml(creator)}</name></author>
${items}
</feed>`,
    updated,
    "application/atom+xml"
  );
});

export { atom_xml as default };
//# sourceMappingURL=atom.xml.mjs.map
