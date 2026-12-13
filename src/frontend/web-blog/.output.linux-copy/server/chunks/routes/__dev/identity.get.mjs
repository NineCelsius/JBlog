import { d as defineEventHandler, h as getRequestIP, c as createError } from '../../nitro/nitro.mjs';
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

const identity_get = defineEventHandler((event) => {
  event.node.req.socket.remoteAddress ?? getRequestIP(event, { xForwardedFor: true });
  throw createError({ statusCode: 404 });
});

export { identity_get as default };
//# sourceMappingURL=identity.get.mjs.map
