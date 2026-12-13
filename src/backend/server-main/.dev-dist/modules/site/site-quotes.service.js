"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SiteQuotesService = void 0;
exports.quoteApiUrl = quoteApiUrl;
exports.fetchQuoteApi = fetchQuoteApi;
const common_1 = require("@nestjs/common");
const promises_1 = require("node:dns/promises");
const node_https_1 = require("node:https");
const i18n_1 = require("../../common/i18n");
const public_address_1 = require("../../common/utils/public-address");
const site_navigation_1 = require("./site-navigation");
const site_quotes_1 = require("./site-quotes");
const site_settings_service_1 = require("./site-settings.service");
const MAX_BYTES = 256 * 1024;
const TIMEOUT_MS = 6000;
const CACHE_TTL = 5 * 60 * 1000;
const STALE_TTL = 30 * 60 * 1000;
const CACHE_QUOTES = 20;
function quoteApiUrl(url) {
    try {
        const parsed = new URL(url);
        if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password || /[\s\\]/.test(url))
            return null;
        return parsed;
    }
    catch {
        return null;
    }
}
async function resolveHost(host) {
    let timer;
    try {
        const addresses = await Promise.race([
            (0, promises_1.lookup)(host, { all: true }),
            new Promise((_resolve, reject) => {
                timer = setTimeout(() => reject(new Error('一言接口解析超时')), 3000);
            }),
        ]);
        if (!addresses.length || addresses.some((item) => !(0, public_address_1.publicAddress)(item.address)))
            throw new Error('一言接口地址不安全');
        return addresses.find((item) => item.family === 4) ?? addresses[0];
    }
    finally {
        if (timer)
            clearTimeout(timer);
    }
}
function requestText(target, chosen) {
    return new Promise((resolveText, reject) => {
        const req = (0, node_https_1.request)({
            hostname: target.hostname,
            servername: target.hostname,
            port: target.port || 443,
            path: `${target.pathname}${target.search}`,
            method: 'GET',
            family: chosen.family,
            lookup: (_host, _options, callback) => callback(null, chosen.address, chosen.family),
            agent: false,
            headers: { Accept: 'application/json', 'User-Agent': 'TixXinBlog-Quotes/1.0' },
            signal: AbortSignal.timeout(TIMEOUT_MS),
        }, (response) => {
            const type = String(response.headers['content-type'] ?? '');
            if (response.statusCode !== 200 ||
                !/(?:application\/(?:[a-z0-9.+-]*\+)?json|text\/json)/i.test(type) ||
                Number(response.headers['content-length'] ?? 0) > MAX_BYTES) {
                response.destroy();
                reject(new Error('一言接口响应不合法'));
                return;
            }
            const chunks = [];
            let size = 0;
            response.on('data', (chunk) => {
                size += chunk.length;
                if (size > MAX_BYTES) {
                    response.destroy();
                    reject(new Error('一言接口响应过大'));
                    return;
                }
                chunks.push(chunk);
            });
            response.on('error', reject);
            response.on('end', () => resolveText(Buffer.concat(chunks).toString('utf8')));
        });
        req.on('error', reject);
        req.end();
    });
}
async function fetchQuoteApi(url, field) {
    const target = quoteApiUrl(url);
    if (!target)
        throw new common_1.BadRequestException((0, i18n_1.msg)('site.quoteApiUrlInvalid'));
    const chosen = await resolveHost(target.hostname);
    const body = await requestText(target, chosen);
    return (0, site_quotes_1.normalizeQuoteTexts)((0, site_quotes_1.parseQuoteResponse)(body, field), site_navigation_1.QUOTE_API_TEXT_LIMIT);
}
function pickQuote(quotes, random = Math.random) {
    if (!quotes.length)
        return '';
    return quotes[Math.floor(random() * quotes.length)] ?? '';
}
let SiteQuotesService = class SiteQuotesService {
    settings;
    cache = new Map();
    pending = new Map();
    constructor(settings) {
        this.settings = settings;
    }
    key(url, field) {
        return `${url}|${field}`;
    }
    async preview(url, field) {
        const quotes = await this.load(url, field, true);
        if (!quotes.length)
            throw new common_1.BadRequestException((0, i18n_1.msg)('site.quoteApiNoText'));
        return { samples: quotes.slice(0, site_quotes_1.QUOTE_API_SAMPLE_LIMIT), total: quotes.length };
    }
    async load(url, field, force = false) {
        const key = this.key(url, field);
        const cached = this.cache.get(key);
        if (!force && cached && Date.now() - cached.at < CACHE_TTL)
            return cached.quotes;
        const running = this.pending.get(key);
        if (running && !force)
            return running;
        const task = (async () => {
            try {
                const quotes = (await fetchQuoteApi(url, field)).slice(0, CACHE_QUOTES);
                this.cache.set(key, { at: Date.now(), quotes });
                return quotes;
            }
            catch (error) {
                if (cached && Date.now() - cached.at < STALE_TTL)
                    return cached.quotes;
                throw error instanceof common_1.BadRequestException ? error : new common_1.ServiceUnavailableException((0, i18n_1.msg)('site.quoteApiFailed'));
            }
        })();
        this.pending.set(key, task);
        try {
            return await task;
        }
        finally {
            this.pending.delete(key);
        }
    }
    async current(random = Math.random) {
        const settings = await this.settings.get(false);
        const local = (Array.isArray(settings.quotes) ? settings.quotes : []).filter(Boolean);
        const source = settings.quoteSource ?? 'local';
        const url = (settings.quoteApiUrl ?? '').trim();
        if (source === 'local' || !url)
            return { text: pickQuote(local, random), source: 'local' };
        const remote = await this.load(url, settings.quoteApiField ?? '', true).catch(() => []);
        if (source === 'api') {
            const text = pickQuote(remote, random);
            return text ? { text, source: 'api' } : { text: pickQuote(local, random), source: 'local' };
        }
        const pool = [...local, ...remote];
        const index = pool.length ? Math.floor(random() * pool.length) : -1;
        const text = index >= 0 ? (pool[index] ?? '') : '';
        return { text, source: index >= local.length ? 'api' : 'local' };
    }
};
exports.SiteQuotesService = SiteQuotesService;
exports.SiteQuotesService = SiteQuotesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [site_settings_service_1.SiteSettingsService])
], SiteQuotesService);
//# sourceMappingURL=site-quotes.service.js.map