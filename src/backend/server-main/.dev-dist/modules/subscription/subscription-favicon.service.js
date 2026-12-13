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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubscriptionFaviconService = exports.publicAddress = void 0;
exports.faviconKey = faviconKey;
exports.faviconUrl = faviconUrl;
exports.providerPath = providerPath;
exports.downloadFavicon = downloadFavicon;
exports.normalizeFavicon = normalizeFavicon;
const common_1 = require("@nestjs/common");
const i18n_1 = require("../../common/i18n");
const config_1 = require("@nestjs/config");
const node_crypto_1 = require("node:crypto");
const promises_1 = require("node:dns/promises");
const node_https_1 = require("node:https");
const promises_2 = require("node:fs/promises");
const node_path_1 = require("node:path");
const sharp_1 = __importDefault(require("sharp"));
const public_address_1 = require("../../common/utils/public-address");
Object.defineProperty(exports, "publicAddress", { enumerable: true, get: function () { return public_address_1.publicAddress; } });
const media_image_1 = require("../media/media-image");
const subscription_values_1 = require("./subscription-values");
const PROVIDER = 't3.gstatic.com';
const MAX_BYTES = 256 * 1024;
const SUCCESS_TTL = 7 * 24 * 60 * 60 * 1000;
const FAILURE_TTL = 5 * 60 * 1000;
function faviconKey(domain) {
    return (0, node_crypto_1.createHash)('sha256').update(domain).digest('hex');
}
function faviconUrl(domain) {
    return `/api/v1/subscriptions/favicons/${faviconKey(domain)}.webp`;
}
function providerPath(domain) {
    return `/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=${encodeURIComponent(`https://${domain}`)}&size=64`;
}
async function downloadFavicon(domain) {
    let timer;
    try {
        const addresses = await Promise.race([
            (0, promises_1.lookup)(PROVIDER, { all: true }),
            new Promise((_resolve, reject) => {
                timer = setTimeout(() => reject(new Error('图标解析超时')), 3000);
            }),
        ]);
        if (!addresses.length || addresses.some((item) => !(0, public_address_1.publicAddress)(item.address)))
            throw new Error('图标供应商地址不安全');
        const chosen = addresses.find((item) => item.family === 4) ?? addresses[0];
        return await new Promise((resolveResult, reject) => {
            const req = (0, node_https_1.request)({
                hostname: PROVIDER,
                servername: PROVIDER,
                port: 443,
                path: providerPath(domain),
                method: 'GET',
                family: chosen.family,
                lookup: (_host, _options, callback) => callback(null, chosen.address, chosen.family),
                agent: false,
                headers: { Accept: 'image/png,image/webp,image/jpeg', 'User-Agent': 'TixXinBlog-Favicon/1.0' },
                signal: AbortSignal.timeout(5000),
            }, (response) => {
                if (response.statusCode !== 200 ||
                    !/^image\/(?:png|webp|jpeg)(?:;|$)/i.test(String(response.headers['content-type'] ?? '')) ||
                    Number(response.headers['content-length'] ?? 0) > MAX_BYTES) {
                    response.destroy();
                    reject(new Error('图标响应不合法'));
                    return;
                }
                const chunks = [];
                let size = 0;
                response.on('data', (chunk) => {
                    size += chunk.length;
                    if (size > MAX_BYTES) {
                        response.destroy(new Error('图标体积过大'));
                        return;
                    }
                    chunks.push(chunk);
                });
                response.on('error', reject);
                response.on('end', () => resolveResult(Buffer.concat(chunks)));
            });
            req.on('error', reject);
            req.end();
        });
    }
    finally {
        if (timer)
            clearTimeout(timer);
    }
}
async function normalizeFavicon(bytes) {
    if (!bytes.length || bytes.length > MAX_BYTES)
        throw new Error('图标体积不合法');
    const metadata = await (0, sharp_1.default)(bytes, { limitInputPixels: 512 * 512, failOn: 'warning' }).metadata();
    if (!['png', 'jpeg', 'webp'].includes(metadata.format ?? '') ||
        !metadata.width ||
        !metadata.height ||
        metadata.width > 512 ||
        metadata.height > 512 ||
        (metadata.pages ?? 1) !== 1)
        throw new Error('图标内容不合法');
    const result = await (0, media_image_1.normalizeImage)({
        buffer: bytes,
        size: bytes.length,
        originalname: `favicon.${metadata.format}`,
        mimetype: `image/${metadata.format}`,
    });
    return result.buffer;
}
let SubscriptionFaviconService = class SubscriptionFaviconService {
    root;
    failures = new Map();
    pending = new Map();
    constructor(config) {
        const media = config.get('MEDIA_DIRECTORY');
        if (config.get('NODE_ENV') === 'test' && !media)
            throw new Error('测试图标必须使用独立媒体目录');
        this.root = (0, node_path_1.resolve)(media || './var/media', '.subscription-favicons');
    }
    async read(key) {
        if (!/^[a-f0-9]{64}\.webp$/.test(key))
            throw new common_1.NotFoundException((0, i18n_1.msg)('subscription.faviconCacheNotFound'));
        try {
            return await (0, promises_2.readFile)((0, node_path_1.resolve)(this.root, key));
        }
        catch (error) {
            if (error.code === 'ENOENT')
                throw new common_1.NotFoundException((0, i18n_1.msg)('subscription.faviconCacheNotFound'));
            throw error;
        }
    }
    async fetch(url, force = false) {
        const domain = (0, subscription_values_1.faviconDomain)(url);
        const key = faviconKey(domain);
        const pending = this.pending.get(key);
        if (pending)
            return pending;
        const operation = this.fetchDomain(domain, key, force);
        this.pending.set(key, operation);
        try {
            return await operation;
        }
        finally {
            this.pending.delete(key);
        }
    }
    async fetchDomain(domain, key, force) {
        const path = (0, node_path_1.resolve)(this.root, `${key}.webp`);
        const ready = { faviconUrl: faviconUrl(domain), domain, state: 'ready' };
        if (!force) {
            try {
                if (Date.now() - (await (0, promises_2.stat)(path)).mtimeMs < SUCCESS_TTL)
                    return ready;
            }
            catch {
            }
            if ((this.failures.get(key) ?? 0) > Date.now())
                return { faviconUrl: null, domain, state: 'failed' };
        }
        try {
            const image = await normalizeFavicon(await downloadFavicon(domain));
            await (0, promises_2.mkdir)(this.root, { recursive: true });
            const temporary = `${path}.${(0, node_crypto_1.randomUUID)()}.tmp`;
            try {
                await (0, promises_2.writeFile)(temporary, image, { flag: 'wx', mode: 0o600 });
                await (0, promises_2.rename)(temporary, path);
            }
            finally {
                await (0, promises_2.unlink)(temporary).catch(() => undefined);
            }
            this.failures.delete(key);
            return ready;
        }
        catch {
            for (const [entry, until] of this.failures)
                if (until <= Date.now())
                    this.failures.delete(entry);
            if (this.failures.size >= 1000)
                this.failures.delete(this.failures.keys().next().value);
            this.failures.set(key, Date.now() + FAILURE_TTL);
            try {
                await (0, promises_2.stat)(path);
                return ready;
            }
            catch {
                return { faviconUrl: null, domain, state: 'failed' };
            }
        }
    }
};
exports.SubscriptionFaviconService = SubscriptionFaviconService;
exports.SubscriptionFaviconService = SubscriptionFaviconService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], SubscriptionFaviconService);
//# sourceMappingURL=subscription-favicon.service.js.map