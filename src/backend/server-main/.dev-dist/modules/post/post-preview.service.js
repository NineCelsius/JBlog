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
exports.PostPreviewService = void 0;
const node_crypto_1 = require("node:crypto");
const postgresql_1 = require("@mikro-orm/postgresql");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const class_validator_1 = require("class-validator");
const content_context_entity_1 = require("../../entities/content-context.entity");
const post_entity_1 = require("../../entities/post.entity");
const auth_constants_1 = require("../auth/auth.constants");
const post_service_1 = require("./post.service");
const i18n_1 = require("../../common/i18n");
const PREVIEW_TTL_SECONDS = 7 * 24 * 60 * 60;
const PREVIEW_KEY_PURPOSE = 'tixxinblog:post-preview:v1';
let PostPreviewService = class PostPreviewService {
    em;
    posts;
    signingKey;
    constructor(em, config, posts) {
        this.em = em;
        this.posts = posts;
        this.signingKey = (0, node_crypto_1.createHmac)('sha256', (0, auth_constants_1.getAccessSecret)(config.get('JWT_ACCESS_SECRET')))
            .update(PREVIEW_KEY_PURPOSE)
            .digest();
    }
    async issue(id) {
        await this.findDraft(id);
        const context = await this.em.findOneOrFail(content_context_entity_1.ContentContext, { id: 'default' }, { refresh: true });
        const exp = Math.floor(Date.now() / 1000) + PREVIEW_TTL_SECONDS;
        const payload = { v: 1, postId: id, generation: context.generation, exp };
        const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
        return {
            token: `${encoded}.${this.signature(encoded).toString('base64url')}`,
            expiresAt: new Date(exp * 1000).toISOString(),
        };
    }
    async read(token) {
        const payload = this.verify(token);
        const context = await this.em.findOneOrFail(content_context_entity_1.ContentContext, { id: 'default' }, { refresh: true });
        if (payload.generation !== context.generation)
            throw this.unavailable();
        const post = await this.findDraft(payload.postId);
        return { ...(await this.posts.toArticleDetail(post)), commentEnabled: false, seoNoindex: true };
    }
    async findDraft(id) {
        const post = await this.em.findOne(post_entity_1.Post, { id, status: 'draft', deletedAt: null }, { populate: ['tags'], fields: ['*', 'tags.label', 'tags.color'] });
        if (!post)
            throw this.unavailable();
        return post;
    }
    verify(token) {
        if (typeof token !== 'string' || token.length > 1024 || !/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]{43}$/.test(token))
            throw this.unavailable();
        const [encoded, encodedSignature] = token.split('.');
        const signature = Buffer.from(encodedSignature, 'base64url');
        if (signature.toString('base64url') !== encodedSignature || !(0, node_crypto_1.timingSafeEqual)(signature, this.signature(encoded)))
            throw this.unavailable();
        try {
            const bytes = Buffer.from(encoded, 'base64url');
            if (bytes.toString('base64url') !== encoded)
                throw this.unavailable();
            const value = JSON.parse(bytes.toString('utf8'));
            if (!value || typeof value !== 'object' || Array.isArray(value))
                throw this.unavailable();
            const payload = value;
            if (payload.v !== 1 ||
                !Number.isSafeInteger(payload.postId) ||
                payload.postId <= 0 ||
                typeof payload.generation !== 'string' ||
                !(0, class_validator_1.isUUID)(payload.generation) ||
                !Number.isSafeInteger(payload.exp) ||
                payload.exp <= Math.floor(Date.now() / 1000))
                throw this.unavailable();
            return payload;
        }
        catch {
            throw this.unavailable();
        }
    }
    signature(encoded) {
        return (0, node_crypto_1.createHmac)('sha256', this.signingKey).update(encoded).digest();
    }
    unavailable() {
        return new common_1.NotFoundException((0, i18n_1.msg)('post.previewUnavailable'));
    }
};
exports.PostPreviewService = PostPreviewService;
exports.PostPreviewService = PostPreviewService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        config_1.ConfigService,
        post_service_1.PostService])
], PostPreviewService);
//# sourceMappingURL=post-preview.service.js.map