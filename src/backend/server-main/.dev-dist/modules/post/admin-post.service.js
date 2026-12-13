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
exports.AdminPostService = void 0;
const core_1 = require("@mikro-orm/core");
const postgresql_1 = require("@mikro-orm/postgresql");
const common_1 = require("@nestjs/common");
const post_entity_1 = require("../../entities/post.entity");
const post_tag_entity_1 = require("../../entities/post-tag.entity");
const post_folder_entity_1 = require("../../entities/post-folder.entity");
const post_address_entity_1 = require("../../entities/post-address.entity");
const taxonomy_lock_1 = require("./taxonomy-lock");
const post_markdown_1 = require("./post-markdown");
const post_revisions_service_1 = require("./post-revisions.service");
const post_snapshot_1 = require("./post-snapshot");
const taxonomy_aliases_1 = require("./taxonomy-aliases");
const media_references_1 = require("../media/media-references");
const content_relations_1 = require("../content-relations/content-relations");
const i18n_1 = require("../../common/i18n");
let AdminPostService = class AdminPostService {
    em;
    revisions;
    constructor(em, revisions) {
        this.em = em;
        this.revisions = revisions;
    }
    async list(query) {
        const where = { deletedAt: query.status === 'trash' ? { $ne: null } : null };
        if (query.status && query.status !== 'trash')
            where.status = query.status;
        if (query.search)
            where.title = { $ilike: `%${query.search}%` };
        if (query.category)
            where.category = query.category;
        if (query.folder)
            where.folder = query.folder;
        if (query.tag)
            where.tags = { label: query.tag };
        const [items, total] = await this.em.findAndCount(post_entity_1.Post, where, {
            fields: [
                'id',
                'revision',
                'deletedAt',
                'title',
                'status',
                'updatedAt',
                'publishedAt',
                'commentCount',
                'category',
                'folder',
                'pinned',
                'tags.label',
            ],
            populate: ['tags'],
            orderBy: { [query.sort]: query.order, id: query.order },
            limit: query.pageSize,
            offset: (query.page - 1) * query.pageSize,
        });
        return {
            items: items.map((post) => ({
                id: post.id,
                revision: post.revision,
                deleted: !!post.deletedAt,
                title: post.title,
                status: post.status,
                updatedAt: post.updatedAt.toISOString(),
                publishedAt: post.publishedAt.toISOString(),
                comments: post.commentCount,
                category: post.category,
                folder: post.folder,
                pinned: post.pinned,
                tags: post.tags.getItems().map((tag) => tag.label),
            })),
            total,
            page: query.page,
            pageSize: query.pageSize,
        };
    }
    async detail(id) {
        const post = await this.em.findOne(post_entity_1.Post, { id }, { populate: ['tags'] });
        if (!post)
            throw new common_1.NotFoundException((0, i18n_1.msg)('post.notFound'));
        return this.toEditor(post);
    }
    async filters() {
        const folders = await this.em.find(post_folder_entity_1.PostFolder, {}, { orderBy: { label: 'asc' } });
        const tags = await this.em.find(post_tag_entity_1.PostTag, {}, { fields: ['label'], orderBy: { label: 'asc' } });
        return { folders: folders.map((item) => item.label), tags: tags.map((tag) => tag.label) };
    }
    async restore(id, revision) {
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const post = await em.findOne(post_entity_1.Post, { id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!post)
                throw new common_1.NotFoundException((0, i18n_1.msg)('post.notFound'));
            this.assertRevision(post, revision);
            await em.populate(post, ['tags']);
            await this.revisions.record(em, post, (0, i18n_1.zh)('post.revisionReason.previous'));
            if (post.status !== 'archived' && !post.deletedAt)
                throw new common_1.BadRequestException((0, i18n_1.msg)('post.restoreOnlyArchivedOrTrashed'));
            post.deletedAt = undefined;
            post.status = 'draft';
            post.revision += 1;
            post.updatedAt = new Date();
            await em.flush();
            await this.revisions.record(em, post, (0, i18n_1.zh)('post.revisionReason.restoreDraft'));
            await em.flush();
            return { ok: true };
        });
    }
    async save(id, input, reason, historicalRelations = []) {
        if (input.cover && !/^https?:\/\//i.test(input.cover) && !/^\/(?!\/)/.test(input.cover)) {
            throw new common_1.BadRequestException((0, i18n_1.msg)('post.coverUrlInvalid'));
        }
        if (input.status === 'published' && !input.contentRaw.trim())
            throw new common_1.BadRequestException((0, i18n_1.msg)('post.publishContentRequired'));
        return this.em.transactional(async (em) => {
            const now = new Date();
            await (0, taxonomy_lock_1.lockTaxonomy)(em);
            await (0, media_references_1.lockMedia)(em);
            input = {
                ...input,
                folder: await (0, taxonomy_aliases_1.canonicalTaxonomyLabel)(em, 'folders', input.folder),
                tags: [...new Set(await Promise.all(input.tags.map((tag) => (0, taxonomy_aliases_1.canonicalTaxonomyLabel)(em, 'tags', tag.trim()))))],
            };
            if (!(await em.findOne(post_folder_entity_1.PostFolder, { label: input.folder })))
                em.create(post_folder_entity_1.PostFolder, { label: input.folder });
            let post;
            if (id !== null) {
                const existing = await em.findOne(post_entity_1.Post, { id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
                if (!existing)
                    throw new common_1.NotFoundException((0, i18n_1.msg)('post.notFound'));
                if (existing.deletedAt)
                    throw new common_1.ConflictException((0, i18n_1.msg)('post.trashedRestoreBeforeEdit'));
                await em.populate(existing, ['tags']);
                this.assertRevision(existing, input.revision);
                await this.revisions.record(em, existing, (0, i18n_1.zh)('post.revisionReason.previous'));
                post = existing;
            }
            else {
                post = em.create(post_entity_1.Post, {
                    title: input.title,
                    summary: '',
                    category: input.category,
                    folder: input.folder,
                    readTimeMinutes: input.readTimeMinutes,
                    status: 'draft',
                    publishedAt: now,
                    createdAt: now,
                    updatedAt: now,
                    views: 0,
                    likes: 0,
                    commentCount: 0,
                    pinned: false,
                });
            }
            if (post.status !== 'published' && input.status === 'published')
                post.publishedAt = now;
            const slug = input.slug ?? post.slug ?? '';
            const address = slug ? await em.findOne(post_address_entity_1.PostAddress, { slug }) : null;
            if (address && address.post.id !== post.id)
                throw new common_1.ConflictException((0, i18n_1.msg)('post.slugTaken'));
            if (input.relatedContent !== undefined)
                post.relatedContent = await (0, content_relations_1.validateContentRelations)(em, input.relatedContent, [...post.relatedContent, ...historicalRelations], id === null ? undefined : { type: 'post', id });
            Object.assign(post, {
                slug: slug || undefined,
                coverAlt: input.coverAlt ?? post.coverAlt,
                seoTitle: input.seoTitle ?? post.seoTitle,
                seoDescription: input.seoDescription ?? post.seoDescription,
                seoNoindex: input.seoNoindex ?? post.seoNoindex,
                title: input.title,
                summary: input.summary,
                cover: input.cover || undefined,
                category: input.category,
                folder: input.folder,
                contentRaw: input.contentRaw,
                contentSections: (0, post_markdown_1.parsePostMarkdown)(input.contentRaw),
                readTimeMinutes: input.readTimeMinutes,
                status: input.status,
                pinned: input.pinned,
                updatedAt: now,
            });
            const tags = [];
            for (const label of [...new Set(input.tags.map((tag) => tag.trim()).filter(Boolean))].sort()) {
                const existing = await em.findOne(post_tag_entity_1.PostTag, { label });
                tags.push(existing ??
                    (await em.upsert(post_tag_entity_1.PostTag, { label, slug: label, color: 'sky', count: 0 }, { onConflictAction: 'ignore' })));
            }
            post.tags.set(tags);
            post.revision += 1;
            await em.flush();
            await (0, media_references_1.synchronizeMediaReferences)(em, `post:${post.id}`, 'post', [post.cover, post.contentRaw, post.contentSections], { post });
            if (slug && !address)
                em.create(post_address_entity_1.PostAddress, { slug, post });
            await this.revisions.record(em, post, reason ??
                (0, i18n_1.zh)(input.status === 'published'
                    ? 'post.revisionReason.savePublished'
                    : input.status === 'draft'
                        ? 'post.revisionReason.saveDraft'
                        : 'post.revisionReason.saveArchived'));
            await em.flush();
            return this.toEditor(post);
        });
    }
    async archive(id, revision) {
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const post = await em.findOne(post_entity_1.Post, { id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!post)
                throw new common_1.NotFoundException((0, i18n_1.msg)('post.notFound'));
            if (post.deletedAt)
                throw new common_1.ConflictException((0, i18n_1.msg)('post.trashedRestoreFirst'));
            this.assertRevision(post, revision);
            await em.populate(post, ['tags']);
            await this.revisions.record(em, post, (0, i18n_1.zh)('post.revisionReason.previous'));
            post.status = 'archived';
            post.revision += 1;
            post.updatedAt = new Date();
            await em.flush();
            await this.revisions.record(em, post, (0, i18n_1.zh)('post.revisionReason.archive'));
            await em.flush();
            return { ok: true };
        });
    }
    toEditor(post) {
        const snapshot = (0, post_snapshot_1.postSnapshot)(post);
        delete snapshot.contentSections;
        return {
            id: post.id,
            revision: post.revision,
            savedAt: post.updatedAt.toISOString(),
            deletedAt: post.deletedAt?.toISOString(),
            ...snapshot,
        };
    }
    async restoreRevision(id, historical, expected) {
        const revision = await this.revisions.detail(id, historical);
        const relatedContent = revision.snapshot.relatedContent ?? [];
        return this.save(id, { ...revision.snapshot, relatedContent, revision: expected, status: 'draft' }, (0, i18n_1.zh)('post.revisionReason.restoreRevision', { revision: historical }), relatedContent);
    }
    assertRevision(post, expected) {
        if (expected === undefined)
            throw new common_1.HttpException((0, i18n_1.msg)('post.revisionRequired'), common_1.HttpStatus.PRECONDITION_REQUIRED);
        if (post.revision !== expected)
            throw new common_1.ConflictException((0, i18n_1.msg)('post.revisionConflict'));
    }
};
exports.AdminPostService = AdminPostService;
exports.AdminPostService = AdminPostService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        post_revisions_service_1.PostRevisionsService])
], AdminPostService);
//# sourceMappingURL=admin-post.service.js.map