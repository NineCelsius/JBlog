import { d as defineEventHandler, v as publicArticleFeed, x as sendFeed, q as publicFeedUrl, m as feedLocale } from '../nitro/nitro.mjs';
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

const feed_json = defineEventHandler(async (event) => {
  const { site, settings, creator, entries, updated } = await publicArticleFeed(event);
  return sendFeed(
    event,
    JSON.stringify({
      version: "https://jsonfeed.org/version/1.1",
      title: settings.name,
      home_page_url: site + "/",
      feed_url: site + "/feed.json",
      description: settings.description,
      language: feedLocale(event),
      authors: [{ name: creator }],
      items: entries.map(({ post, id, url, html, published, modified }) => ({
        id,
        url,
        title: post.title,
        summary: post.summary,
        ...html ? { content_html: html } : { content_text: post.summary },
        image: publicFeedUrl(post.cover, site),
        date_published: published,
        date_modified: modified,
        tags: [post.folder, ...(post.tags ?? []).map((tag) => tag.label)]
      }))
    }),
    updated,
    "application/feed+json"
  );
});

export { feed_json as default };
//# sourceMappingURL=feed.json.mjs.map
