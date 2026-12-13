import { d as defineEventHandler, n as assertMethod, u as useRuntimeConfig, s as setResponseHeader, r as summarizeReleases, t as getQuery } from '../../nitro/nitro.mjs';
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

const SUCCESS_TTL = 6 * 60 * 60 * 1e3;
const FAILURE_TTL = 30 * 60 * 1e3;
const MANUAL_MIN_INTERVAL = 5 * 60 * 1e3;
const DEFAULT_REPOSITORY = "TixXin/TixXinBlog";
let cached = null;
let pending = null;
function repository() {
  const value = (process.env.NUXT_RELEASE_REPOSITORY || "").trim();
  return /^[\w.-]+\/[\w.-]+$/.test(value) ? value : DEFAULT_REPOSITORY;
}
async function refresh() {
  try {
    const releases = await $fetch(`https://api.github.com/repos/${repository()}/releases`, {
      query: { per_page: 40 },
      headers: { accept: "application/vnd.github+json", "user-agent": "TixXinBlog-release-check" },
      timeout: 1e4,
      retry: 0
    });
    const now = Date.now();
    cached = {
      releases,
      checkedAt: new Date(now).toISOString(),
      error: false,
      expiresAt: now + SUCCESS_TTL,
      attemptedAt: now
    };
  } catch {
    cached = {
      releases: cached?.releases ?? [],
      checkedAt: cached?.checkedAt ?? null,
      error: true,
      expiresAt: Date.now() + FAILURE_TTL,
      attemptedAt: Date.now()
    };
  }
}
const releases_json = defineEventHandler(async (event) => {
  assertMethod(event, ["GET", "HEAD"]);
  const current = String(useRuntimeConfig(event).releaseVersion || "").trim() || null;
  setResponseHeader(event, "cache-control", "private, max-age=300");
  if (!current) return summarizeReleases([], null);
  const manual = getQuery(event).refresh === "1" && !!cached && Date.now() - cached.attemptedAt >= MANUAL_MIN_INTERVAL;
  if (!cached || cached.expiresAt <= Date.now() || manual) {
    pending ??= refresh().finally(() => pending = null);
    await pending;
  }
  return summarizeReleases(cached.releases, current, {
    checkedAt: cached.checkedAt,
    error: cached.error,
    repository: repository()
  });
});

export { releases_json as default };
//# sourceMappingURL=releases.json.mjs.map
