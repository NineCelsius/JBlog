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
exports.AdminCommentService = void 0;
const core_1 = require("@mikro-orm/core");
const postgresql_1 = require("@mikro-orm/postgresql");
const common_1 = require("@nestjs/common");
const comment_entity_1 = require("../../entities/comment.entity");
const post_entity_1 = require("../../entities/post.entity");
const visitor_id_1 = require("../../common/utils/visitor-id");
const comment_service_1 = require("./comment.service");
const comment_moderation_service_1 = require("./comment-moderation.service");
const comment_visibility_1 = require("./comment-visibility");
const site_time_zone_1 = require("../site/site-time-zone");
const i18n_1 = require("../../common/i18n");
let AdminCommentService = class AdminCommentService {
    em;
    comments;
    moderation;
    constructor(em, comments, moderation) {
        this.em = em;
        this.comments = comments;
        this.moderation = moderation;
    }
    async list(query) {
        const where = {};
        if (query.from && query.to && query.from > query.to)
            throw new common_1.BadRequestException((0, i18n_1.msg)('comment.dateRangeInvalid'));
        if (query.postId)
            where.post = query.postId;
        if (query.search)
            where.content = { $ilike: `%${query.search}%` };
        if (query.status)
            where.status = query.status;
        if (query.from || query.to)
            where.createdAt = (0, site_time_zone_1.siteDayRange)(query.from, query.to, await (0, site_time_zone_1.readSiteTimeZone)(this.em));
        if (query.unanswered === 'true') {
            where.$and = [
                { [(0, core_1.raw)((alias) => `${alias}.id in (select c.id from comment c where ${(0, comment_visibility_1.unansweredCommentSql)('c')})`)]: true },
            ];
        }
        const [items, total] = await this.em.findAndCount(comment_entity_1.Comment, where, {
            populate: ['post'],
            fields: ['*', 'post.id', 'post.title', 'post.status', 'post.deletedAt'],
            orderBy: { createdAt: 'desc', id: 'desc' },
            limit: query.pageSize,
            offset: (query.page - 1) * query.pageSize,
        });
        const visible = new Set((items.length
            ? await this.em.find(comment_entity_1.Comment, {
                id: { $in: items.map((item) => item.id) },
                ...(0, comment_visibility_1.visibleCommentWhere)(),
                post: { status: 'published', deletedAt: null },
            }, { fields: ['id'] })
            : []).map((item) => item.id));
        return {
            items: items.map((comment) => ({
                id: comment.id,
                status: comment.status,
                revision: comment.revision,
                visible: visible.has(comment.id),
                author: comment.authorSnapshot.name,
                content: comment.content,
                postId: comment.post.id,
                postTitle: comment.post.title,
                postStatus: comment.post.status,
                postDeleted: !!comment.post.deletedAt,
                parentId: comment.parent?.id ?? null,
                depth: comment.depth,
                isOwner: comment.isOwner,
                createdAt: comment.createdAt.toISOString(),
            })),
            total,
            page: query.page,
            pageSize: query.pageSize,
        };
    }
    async articles() {
        return this.em
            .getConnection()
            .execute('select p.id, p.title from post p where exists(select 1 from comment c where c.post_id=p.id) order by p.title, p.id');
    }
    async subtreeCount(em, id) {
        const [result] = await em.getConnection().execute(`with recursive tree as (
      select id from comment where id=? union all select c.id from comment c join tree t on c.parent_id=t.id
    ) select count(*)::int as count from tree`, [id]);
        return result?.count ?? 0;
    }
    async context(id, page) {
        const target = await this.em.findOne(comment_entity_1.Comment, { id }, { populate: ['post'], fields: ['*', 'post.id', 'post.title', 'post.status'] });
        if (!target)
            throw new common_1.NotFoundException((0, i18n_1.msg)('comment.notFound'));
        const ancestors = [];
        let cursor = target;
        while (cursor.parent && ancestors.length < 3) {
            const parent = await this.em.findOne(comment_entity_1.Comment, { id: cursor.parent.id });
            if (!parent)
                break;
            ancestors.unshift(parent);
            cursor = parent;
        }
        const [children, total] = await this.em.findAndCount(comment_entity_1.Comment, { parent: id }, {
            orderBy: { createdAt: 'asc', id: 'asc' },
            limit: 20,
            offset: (page - 1) * 20,
        });
        const serialize = (comment) => ({
            id: comment.id,
            status: comment.status,
            revision: comment.revision,
            author: comment.authorSnapshot.name,
            content: comment.content,
            depth: comment.depth,
            isOwner: comment.isOwner,
            createdAt: comment.createdAt.toISOString(),
        });
        const scope = await this.moderation.scope(this.em, id);
        return {
            target: serialize(target),
            ancestors: ancestors.map(serialize),
            replies: children.map(serialize),
            total,
            page,
            pageSize: 20,
            deleteTotal: scope.total,
            deleteFingerprint: scope.fingerprint,
            visibleTotal: scope.visibleTotal,
            approvedVisibleTotal: scope.approvedVisibleTotal,
            visible: scope.visible,
            post: { id: target.post.id, title: target.post.title, status: target.post.status },
        };
    }
    async remove(id, expectedTotal, expectedFingerprint) {
        const target = await this.em.findOne(comment_entity_1.Comment, { id });
        if (!target)
            throw new common_1.NotFoundException((0, i18n_1.msg)('comment.notFound'));
        return this.em.transactional(async (em) => {
            const post = await em.findOne(post_entity_1.Post, { id: target.post.id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!post)
                throw new common_1.NotFoundException((0, i18n_1.msg)('post.notFound'));
            const scope = await this.moderation.scope(em, id);
            if (scope.fingerprint !== expectedFingerprint)
                throw new common_1.ConflictException((0, i18n_1.msg)('comment.scopeChanged'));
            const deleteTotal = await this.subtreeCount(em, id);
            if (!deleteTotal)
                throw new common_1.NotFoundException((0, i18n_1.msg)('comment.notFound'));
            if (expectedTotal !== undefined && expectedTotal !== deleteTotal) {
                throw new common_1.ConflictException((0, i18n_1.msg)('comment.replyCountChanged'));
            }
            await em.nativeDelete(comment_entity_1.Comment, { id });
            post.commentCount = await em.count(comment_entity_1.Comment, { post, ...(0, comment_visibility_1.visibleCommentWhere)() });
            await em.flush();
            return { ok: true, deleted: deleteTotal };
        });
    }
    async lockSelection(em, items) {
        const ids = items.map((item) => item.id);
        const located = await em.find(comment_entity_1.Comment, { id: { $in: ids } }, { fields: ['id', 'post'] });
        const postIds = [...new Set(located.map((comment) => comment.post.id))].sort((a, b) => a - b);
        const posts = postIds.length
            ? await em.find(post_entity_1.Post, { id: { $in: postIds } }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, orderBy: { id: 'asc' }, refresh: true })
            : [];
        const comments = await em.find(comment_entity_1.Comment, { id: { $in: ids } }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, orderBy: { id: 'asc' }, refresh: true });
        return { posts, comments: new Map(comments.map((comment) => [comment.id, comment])) };
    }
    check(item, comment) {
        if (!comment)
            return { id: item.id, ok: false, reason: 'not_found' };
        if (comment.revision !== item.revision)
            return { id: item.id, ok: false, reason: 'conflict', revision: comment.revision };
        return { id: item.id, ok: true, revision: comment.revision };
    }
    async recount(em, posts) {
        for (const post of posts)
            post.commentCount = await em.count(comment_entity_1.Comment, { post, ...(0, comment_visibility_1.visibleCommentWhere)() });
        await em.flush();
    }
    summary(results) {
        const successCount = results.filter((item) => item.ok).length;
        return { successCount, failedCount: results.length - successCount, results };
    }
    async batchModerate(status, items) {
        return this.em.transactional(async (em) => {
            const { posts, comments } = await this.lockSelection(em, items);
            const moderatedAt = new Date();
            const results = items.map((item) => {
                const comment = comments.get(item.id);
                const result = this.check(item, comment);
                if (!result.ok || !comment || comment.status === status)
                    return result;
                comment.status = status;
                comment.revision += 1;
                comment.moderatedAt = moderatedAt;
                return { ...result, revision: comment.revision };
            });
            await em.flush();
            await this.recount(em, posts);
            return { ok: true, status, ...this.summary(results) };
        });
    }
    async batchRemove(items) {
        return this.em.transactional(async (em) => {
            const { posts, comments } = await this.lockSelection(em, items);
            const results = items.map((item) => this.check(item, comments.get(item.id)));
            const ids = results.filter((item) => item.ok).map((item) => item.id);
            let deleted = 0;
            if (ids.length) {
                const [row] = await em.execute(`with recursive tree as (
          select id from comment where id in (?) union
          select c.id from comment c join tree t on c.parent_id=t.id
        ) select count(*)::int as count from tree`, [ids]);
                deleted = row?.count ?? 0;
                await em.nativeDelete(comment_entity_1.Comment, { id: { $in: ids } });
            }
            await this.recount(em, posts);
            return { ok: true, deleted, ...this.summary(results) };
        });
    }
    async reply(id, raw, admin) {
        const target = await this.em.findOne(comment_entity_1.Comment, { id });
        if (!target)
            throw new common_1.NotFoundException((0, i18n_1.msg)('comment.notFound'));
        const content = raw.trim();
        if (!content)
            throw new common_1.BadRequestException((0, i18n_1.msg)('comment.replyEmpty'));
        return this.comments.create(target.post.id, { content, author: admin.username, parentId: id }, (0, visitor_id_1.hashVisitorId)(`admin:${admin.id}`), true);
    }
};
exports.AdminCommentService = AdminCommentService;
exports.AdminCommentService = AdminCommentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        comment_service_1.CommentService,
        comment_moderation_service_1.CommentModerationService])
], AdminCommentService);
//# sourceMappingURL=admin-comment.service.js.map