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
exports.PostRevisionsService = void 0;
const postgresql_1 = require("@mikro-orm/postgresql");
const common_1 = require("@nestjs/common");
const post_entity_1 = require("../../entities/post.entity");
const post_revision_entity_1 = require("../../entities/post-revision.entity");
const post_snapshot_1 = require("./post-snapshot");
const media_references_1 = require("../media/media-references");
const i18n_1 = require("../../common/i18n");
const REVISION_REASON_SCOPE = 'post.revisionReason.';
let PostRevisionsService = class PostRevisionsService {
    em;
    constructor(em) {
        this.em = em;
    }
    async record(em, post, reason) {
        if (await em.findOne(post_revision_entity_1.PostRevision, { post: post.id, revision: post.revision }))
            return;
        em.create(post_revision_entity_1.PostRevision, {
            post,
            revision: post.revision,
            snapshot: (0, post_snapshot_1.postSnapshot)(post),
            reason,
            createdAt: new Date(),
        });
        await (0, media_references_1.synchronizeMediaReferences)(em, `revision:${post.id}:${post.revision}`, 'revision', [post.cover, post.contentRaw, post.contentSections], { post, revision: post.revision });
    }
    async list(postId, page, locale = 'zh-CN') {
        if (!(await this.em.findOne(post_entity_1.Post, { id: postId }, { fields: ['id'] })))
            throw new common_1.NotFoundException((0, i18n_1.msg)('post.notFound'));
        const [items, total] = await this.em.findAndCount(post_revision_entity_1.PostRevision, { post: postId }, {
            fields: ['id', 'revision', 'reason', 'createdAt'],
            orderBy: { revision: 'desc' },
            limit: 20,
            offset: (page - 1) * 20,
        });
        return {
            items: items.map((item) => ({
                revision: item.revision,
                reason: (0, i18n_1.translateStored)(locale, item.reason, REVISION_REASON_SCOPE),
                createdAt: item.createdAt.toISOString(),
            })),
            total,
            page,
            pageSize: 20,
        };
    }
    async detail(postId, revision, locale = 'zh-CN') {
        const item = await this.em.findOne(post_revision_entity_1.PostRevision, { post: postId, revision });
        if (!item)
            throw new common_1.NotFoundException((0, i18n_1.msg)('post.revisionNotFound'));
        return {
            revision: item.revision,
            reason: (0, i18n_1.translateStored)(locale, item.reason, REVISION_REASON_SCOPE),
            createdAt: item.createdAt.toISOString(),
            snapshot: {
                ...item.snapshot,
                relatedContent: item.snapshot.relatedContent ?? [],
                contentRaw: item.snapshot.contentRaw || (0, post_snapshot_1.legacyMarkdown)(item.snapshot.contentSections),
            },
        };
    }
};
exports.PostRevisionsService = PostRevisionsService;
exports.PostRevisionsService = PostRevisionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], PostRevisionsService);
//# sourceMappingURL=post-revisions.service.js.map