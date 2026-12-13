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
exports.PostService = exports.contentUpdatedAt = void 0;
const core_1 = require("@mikro-orm/core");
const postgresql_1 = require("@mikro-orm/postgresql");
const common_1 = require("@nestjs/common");
const business_exception_1 = require("../../common/exceptions/business.exception");
const post_entity_1 = require("../../entities/post.entity");
const post_like_entity_1 = require("../../entities/post-like.entity");
const post_view_entity_1 = require("../../entities/post-view.entity");
const post_address_entity_1 = require("../../entities/post-address.entity");
const post_revision_entity_1 = require("../../entities/post-revision.entity");
const content_relations_1 = require("../content-relations/content-relations");
const i18n_1 = require("../../common/i18n");
const post_search_match_1 = require("./post-search-match");
const presence_store_1 = require("../presence/presence-store");
const post_query_1 = require("./post-query");
Object.defineProperty(exports, "contentUpdatedAt", { enumerable: true, get: function () { return post_query_1.contentUpdatedAt; } });
let PostService = class PostService {
    em;
    constructor(em) {
        this.em = em;
    }
    async findMany(query) {
        const [posts, total] = await this.em.findAndCount(post_entity_1.Post, (0, post_query_1.buildPostWhere)(query), {
            fields: [
                'id',
                'slug',
                'title',
                'summary',
                'cover',
                'category',
                'readTimeMinutes',
                'likes',
                'views',
                'commentCount',
                'publishedAt',
                'folder',
                'pinned',
                'tags.label',
                'tags.color',
            ],
            populate: ['tags'],
            orderBy: [
                ...(query.pinnedFirst ? [{ pinned: 'desc' }] : []),
                { [post_query_1.SORT_FIELD_MAP[query.sort]]: query.order },
                { id: query.order },
            ],
            limit: query.pageSize,
            offset: (query.page - 1) * query.pageSize,
        });
        return {
            items: await this.withContentMatches(posts.map(post_query_1.toPostItemDto), query.search),
            total,
            page: query.page,
            pageSize: query.pageSize,
        };
    }
    async withContentMatches(items, search) {
        if (!search?.trim() || !items.length)
            return items;
        const bodies = await this.em.find(post_entity_1.Post, { id: { $in: items.map((item) => item.id) } }, { fields: ['id', 'contentRaw'] });
        const raw = new Map(bodies.map((post) => [post.id, post.contentRaw]));
        return items.map((item) => {
            const contentMatch = (0, post_search_match_1.contentMatchWindow)(raw.get(item.id), search);
            return contentMatch ? { ...item, contentMatch } : item;
        });
    }
    async findDetail(id) {
        const post = await this.em.findOne(post_entity_1.Post, { id, status: 'published', deletedAt: null }, { populate: ['tags'], fields: ['*', 'tags.label', 'tags.color'] });
        if (!post)
            throw new business_exception_1.BusinessException(post_query_1.POST_NOT_FOUND, (0, i18n_1.msg)('post.notFound'), common_1.HttpStatus.NOT_FOUND);
        return this.toArticleDetail(post);
    }
    async toArticleDetail(post) {
        const [relatedContent, revision] = await Promise.all([
            (0, content_relations_1.resolveContentRelations)(this.em, post.relatedContent),
            this.em.findOne(post_revision_entity_1.PostRevision, { post: post.id, revision: post.revision }, { fields: ['createdAt'] }),
        ]);
        const sections = post.contentSections ?? [];
        const excerpt = post.summary
            ? undefined
            : sections.find((section) => section.type === 'paragraph' && section.text)?.text?.slice(0, 160);
        return {
            id: String(post.id),
            relatedContent,
            slug: post.slug,
            summary: post.summary,
            ...(excerpt ? { excerpt } : {}),
            coverAlt: post.coverAlt,
            seoTitle: post.seoTitle,
            seoDescription: post.seoDescription,
            seoNoindex: post.seoNoindex,
            title: post.title,
            cover: post.cover ?? '',
            date: post.publishedAt.toISOString(),
            updatedAt: (0, post_query_1.contentUpdatedAt)(post.publishedAt, revision?.createdAt).toISOString(),
            category: post.folder,
            tags: post.tags.getItems().map((tag) => ({ label: tag.label, color: tag.color })),
            readTime: `${post.readTimeMinutes} 分钟`,
            views: post.views,
            likes: post.likes,
            comments: post.commentCount,
            ...(post.contentRaw ? { contentRaw: post.contentRaw } : { content: sections }),
            toc: sections
                .filter((s) => s.type === 'heading' && s.id && s.text)
                .map((s) => ({ id: s.id, text: s.text, level: s.level ?? 2 })),
        };
    }
    async toggleLike(id, visitorIdHash) {
        return this.em.transactional(async (em) => {
            const post = await em.findOne(post_entity_1.Post, { id, status: 'published', deletedAt: null }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!post)
                throw new business_exception_1.BusinessException(post_query_1.POST_NOT_FOUND, (0, i18n_1.msg)('post.notFound'), common_1.HttpStatus.NOT_FOUND);
            const existing = await em.findOne(post_like_entity_1.PostLike, { post, visitorIdHash });
            if (existing) {
                em.remove(existing);
                post.likes = Math.max(0, noteLikes(post.likes - 1));
            }
            else {
                em.create(post_like_entity_1.PostLike, { post, visitorIdHash, createdAt: new Date() });
                post.likes += 1;
            }
            await em.flush();
            return { liked: !existing, likes: post.likes };
        });
    }
    async addView(id, visitorIdHash) {
        return this.em.transactional(async (em) => {
            const post = await em.findOne(post_entity_1.Post, { id, status: 'published', deletedAt: null }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!post)
                throw new business_exception_1.BusinessException(post_query_1.POST_NOT_FOUND, (0, i18n_1.msg)('post.notFound'), common_1.HttpStatus.NOT_FOUND);
            const now = new Date();
            const seen = await em.findOne(post_view_entity_1.PostView, { post, visitorIdHash, createdAt: { $gt: new Date(now.getTime() - presence_store_1.VIEW_DEDUPE_MS) } }, { fields: ['id'] });
            const like = await em.findOne(post_like_entity_1.PostLike, { post, visitorIdHash }, { fields: ['id'] });
            if (!seen) {
                em.create(post_view_entity_1.PostView, { post, visitorIdHash, createdAt: now });
                post.views += 1;
                await em.flush();
            }
            return { views: post.views, likes: post.likes, liked: !!like, counted: !seen };
        });
    }
    async interaction(id, visitorIdHash) {
        const post = await this.em.findOne(post_entity_1.Post, { id, status: 'published', deletedAt: null }, { fields: ['id', 'likes', 'views'] });
        if (!post)
            throw new business_exception_1.BusinessException(post_query_1.POST_NOT_FOUND, (0, i18n_1.msg)('post.notFound'), common_1.HttpStatus.NOT_FOUND);
        const like = visitorIdHash ? await this.em.findOne(post_like_entity_1.PostLike, { post, visitorIdHash }) : null;
        return { liked: !!like, likes: post.likes, views: post.views };
    }
    async findBySlug(slug) {
        const address = await this.em.findOne(post_address_entity_1.PostAddress, { slug, post: { status: 'published', deletedAt: null } });
        if (!address)
            throw new business_exception_1.BusinessException(post_query_1.POST_NOT_FOUND, (0, i18n_1.msg)('post.notFound'), common_1.HttpStatus.NOT_FOUND);
        return this.findDetail(address.post.id);
    }
};
exports.PostService = PostService;
exports.PostService = PostService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], PostService);
function noteLikes(value) {
    return Math.max(0, value);
}
//# sourceMappingURL=post.service.js.map