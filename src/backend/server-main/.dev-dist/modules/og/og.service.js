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
exports.OgService = exports.OG_CACHE_LIMIT = void 0;
const node_crypto_1 = require("node:crypto");
const common_1 = require("@nestjs/common");
const media_service_1 = require("../media/media.service");
const site_settings_service_1 = require("../site/site-settings.service");
const og_content_service_1 = require("./og-content.service");
const og_render_1 = require("./og-render");
const og_text_1 = require("./og-text");
exports.OG_CACHE_LIMIT = 200;
const MANAGED_AVATAR = /^\/api\/v1\/media\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.webp(?:\?.*)?$/i;
let OgService = class OgService {
    contents;
    site;
    media;
    cache = new Map();
    constructor(contents, site, media) {
        this.contents = contents;
        this.site = site;
        this.media = media;
    }
    async card(request) {
        const settings = await this.site.get(true);
        const siteName = (0, og_text_1.cleanText)(settings.name);
        const text = request.kind
            ? await this.contents.text(request.kind, request.id ?? '', request.locale)
            : {
                headline: (0, og_text_1.truncateText)(siteName, 40),
                headlineSize: 72,
                body: (0, og_text_1.truncateText)((0, og_text_1.cleanText)(settings.description ?? ''), 90) || undefined,
            };
        const avatar = await this.avatar(settings.avatar);
        const name = (0, og_text_1.truncateText)((0, og_text_1.cleanText)(request.kind ? siteName : settings.ownerName || siteName), 40);
        const content = {
            theme: request.theme,
            ...text,
            headline: text.headline || (0, og_text_1.truncateText)(siteName, 40),
            name,
            initial: (0, og_text_1.avatarInitial)(settings.ownerName || siteName),
            avatar: avatar?.content,
        };
        const key = (0, node_crypto_1.createHash)('sha256')
            .update(JSON.stringify({ ...content, avatar: avatar?.etag ?? null }))
            .digest('hex');
        return { etag: `"og-${key.slice(0, 32)}"`, png: await this.rendered(key, content) };
    }
    async avatar(url) {
        const id = url ? MANAGED_AVATAR.exec(url)?.[1] : undefined;
        if (!id)
            return undefined;
        try {
            const result = await this.media.read(id.toLowerCase(), { width: 320 });
            return result.content ? { content: result.content, etag: result.etag } : undefined;
        }
        catch {
            return undefined;
        }
    }
    async rendered(key, content) {
        const cached = this.cache.get(key);
        if (cached) {
            this.cache.delete(key);
            this.cache.set(key, cached);
            return cached;
        }
        const png = await (0, og_render_1.renderOgCard)(content);
        this.cache.set(key, png);
        if (this.cache.size > exports.OG_CACHE_LIMIT)
            this.cache.delete(this.cache.keys().next().value);
        return png;
    }
};
exports.OgService = OgService;
exports.OgService = OgService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [og_content_service_1.OgContentService,
        site_settings_service_1.SiteSettingsService,
        media_service_1.MediaService])
], OgService);
//# sourceMappingURL=og.service.js.map