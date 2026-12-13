import { d as defineEventHandler, A as publicMetadata, B as publicPagedItems, C as publicApi, D as articlePath } from '../../../nitro/nitro.mjs';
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

function postTagPath(name) {
  return `/tags/${encodeURIComponent(name)}`;
}
function postCategoryPath(name) {
  return `/categories/${encodeURIComponent(name)}`;
}

const urls = defineEventHandler(async (event) => {
  const [data, flashes, moments, overview] = await Promise.all([
    publicMetadata(event),
    publicPagedItems(event, "/flashes", 100).catch(() => []),
    publicPagedItems(event, "/moments?pinnedFirst=false", 50).catch(() => []),
    publicApi(event, "/moments/overview").catch(() => null)
  ]);
  return [
    ...data.archive.filter((post) => !post.seoNoindex).map((post) => ({ loc: articlePath(post), lastmod: post.updatedAt || post.date })),
    // 路径段已由共用规则编码；告诉站点地图保留编码，避免中文和保留字符被二次编码。
    // 旧接口或部分降级响应可能缺少目录字段，按空目录处理，不让标签与专栏拖垮整个站点地图。
    ...(data.tags ?? []).filter((tag) => tag.count > 0).map((tag) => ({ loc: postTagPath(tag.label), _encoded: true })),
    ...(data.categories ?? []).filter((category) => category.count > 0).map((category) => ({ loc: postCategoryPath(category.name), _encoded: true })),
    ...flashes.filter((note) => !note.isDraft && !note.isArchived).map((note) => ({ loc: `/flash/${note.id}`, lastmod: note.updatedAt || note.createdAt })),
    ...moments.map((moment) => ({ loc: `/moments/${moment.id}` })),
    // 站点地图模块会自行编码 loc，这里传原始路径；含路径分隔或查询保留字符的话题无法安全表示，跳过
    ...(overview?.topics ?? []).filter((topic) => !/[/?#%]/.test(topic.name)).map((topic) => ({ loc: `/moments/topic/${topic.name}` }))
  ];
});

export { urls as default };
//# sourceMappingURL=urls.mjs.map
