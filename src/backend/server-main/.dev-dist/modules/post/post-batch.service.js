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
exports.PostBatchService = void 0;
const postgresql_1 = require("@mikro-orm/postgresql");
const core_1 = require("@mikro-orm/core");
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const post_entity_1 = require("../../entities/post.entity");
const post_revisions_service_1 = require("./post-revisions.service");
const taxonomy_lock_1 = require("./taxonomy-lock");
const media_references_1 = require("../media/media-references");
const batch_post_dto_1 = require("./dto/batch-post.dto");
const post_batch_operation_entity_1 = require("../../entities/post-batch-operation.entity");
const admin_user_entity_1 = require("../../entities/admin-user.entity");
const admin_session_entity_1 = require("../../entities/admin-session.entity");
const i18n_1 = require("../../common/i18n");
let PostBatchService = class PostBatchService {
    em;
    revisions;
    constructor(em, revisions) {
        this.em = em;
        this.revisions = revisions;
    }
    reason(post, action) {
        if (action === 'delete')
            return post.deletedAt ? '' : (0, i18n_1.zh)('post.batchDeleteOnlyTrashed');
        if (action === 'restore')
            return post.deletedAt || post.status === 'archived' ? '' : (0, i18n_1.zh)('post.batchRestoreOnlyTrashedOrArchived');
        if (post.deletedAt)
            return (0, i18n_1.zh)('post.trashedRestoreFirst');
        if (action === 'withdraw' && post.status !== 'published')
            return (0, i18n_1.zh)('post.batchWithdrawOnlyPublished');
        if (action === 'archive' && post.status === 'archived')
            return (0, i18n_1.zh)('post.batchAlreadyArchived');
        return '';
    }
    async impact(em, post) {
        const [row] = await em.execute(`select
      (select count(*)::int from comment where post_id=?) as comments,
      (select count(*)::int from comment_like l join comment c on c.id=l.comment_id where c.post_id=?) as "commentLikes",
      (select count(*)::int from post_revision where post_id=?) as revisions,
      (select count(*)::int from post_address where post_id=?) as addresses,
      (select count(*)::int from media_reference where post_id=?) as "mediaReferences",
      (select count(*)::int from post_like where post_id=?) as likes,
      (select count(*)::int from post_view where post_id=?) as views`, Array(7).fill(post.id));
        return row ?? { comments: 0, commentLikes: 0, revisions: 0, addresses: 0, mediaReferences: 0, likes: 0, views: 0 };
    }
    async fingerprint(em, post, action, impact) {
        const rows = action === 'delete'
            ? await em.execute(`select md5(coalesce(string_agg(fact, ',' order by fact), '')) as signature from (
      select 'comment:' || id::text || ':' || revision::text || ':' || status || ':' || md5(content) as fact from comment where post_id=?
      union all select 'comment-like:' || l.id::text from comment_like l join comment c on c.id=l.comment_id where c.post_id=?
      union all select 'revision:' || id::text from post_revision where post_id=?
      union all select 'address:' || slug from post_address where post_id=?
      union all select 'media:' || id::text from media_reference where post_id=?
      union all select 'like:' || id::text from post_like where post_id=?
      union all select 'view:' || id::text from post_view where post_id=?
    ) affected`, Array(7).fill(post.id))
            : [];
        return (0, node_crypto_1.createHash)('sha256')
            .update(JSON.stringify([
            post.id,
            post.title,
            post.revision,
            post.status,
            post.deletedAt?.toISOString(),
            action === 'delete' ? impact : null,
            rows[0]?.signature,
        ]))
            .digest('hex');
    }
    result(operation, locale) {
        return {
            preview: this.previewResult(operation, locale),
            ticket: operation.id,
            action: operation.action,
            results: operation.results.map((item) => ({ ...item, message: (0, i18n_1.translateStored)(locale, item.message) })),
            successCount: operation.results.filter((item) => item.success).length,
            failedCount: operation.results.filter((item) => !item.success).length,
            pendingCount: operation.plan.length - operation.results.length,
            completed: !!operation.finishedAt,
        };
    }
    previewResult(operation, locale) {
        return {
            ticket: operation.id,
            action: operation.action,
            items: operation.plan.map(({ fingerprint: _fingerprint, ...item }) => ({
                ...item,
                title: item.status ? item.title : (0, i18n_1.translateStored)(locale, item.title),
                reason: (0, i18n_1.translateStored)(locale, item.reason),
            })),
            allowedCount: operation.plan.filter((item) => item.allowed).length,
            expiresIn: Math.max(0, Math.floor((operation.expiresAt.getTime() - Date.now()) / 1000)),
        };
    }
    async recent(admin) {
        const operations = await this.em.find(post_batch_operation_entity_1.PostBatchOperation, { actorId: admin.id, startedAt: { $ne: null } }, { orderBy: { createdAt: 'desc', id: 'desc' }, limit: 10 });
        return operations.map((item) => ({
            ticket: item.id,
            action: item.action,
            createdAt: item.createdAt.toISOString(),
            count: item.plan.length,
            completed: !!item.finishedAt,
        }));
    }
    async preview(input, admin, locale = 'zh-CN') {
        const plan = [];
        for (const selected of input.items) {
            const post = await this.em.findOne(post_entity_1.Post, { id: selected.id }, { refresh: true });
            const impact = post
                ? await this.impact(this.em, post)
                : { comments: 0, commentLikes: 0, revisions: 0, addresses: 0, mediaReferences: 0, likes: 0, views: 0 };
            const reason = !post
                ? (0, i18n_1.zh)('post.notFound')
                : post.revision !== selected.revision
                    ? (0, i18n_1.zh)('post.batchListStale')
                    : this.reason(post, input.action);
            plan.push({
                id: selected.id,
                title: post?.title ?? (0, i18n_1.zh)('post.batchMissingTitle'),
                revision: selected.revision,
                status: post?.status ?? '',
                deleted: !!post?.deletedAt,
                allowed: !reason,
                reason,
                impact,
                fingerprint: post ? await this.fingerprint(this.em, post, input.action, impact) : '',
            });
        }
        const operation = this.em.create(post_batch_operation_entity_1.PostBatchOperation, {
            actorId: admin.id,
            actorName: admin.username ?? (0, i18n_1.zh)('audit.actor.admin'),
            sessionVersion: admin.sessionVersion,
            action: input.action,
            plan,
            results: [],
            expiresAt: new Date(Date.now() + 300000),
        });
        await this.em.flush();
        return this.previewResult(operation, locale);
    }
    async get(ticket, admin, locale = 'zh-CN') {
        const operation = await this.em.findOne(post_batch_operation_entity_1.PostBatchOperation, { id: ticket, actorId: admin.id }, { refresh: true });
        if (!operation)
            throw new common_1.NotFoundException((0, i18n_1.msg)('post.batchNotFound'));
        return this.result(operation, locale);
    }
    executeBatch(ticket, acknowledgement, admin, locale = 'zh-CN') {
        return this.execute(ticket, acknowledgement, admin, locale);
    }
    async execute(ticket, acknowledgement, admin, locale = 'zh-CN') {
        const initial = await this.em.findOne(post_batch_operation_entity_1.PostBatchOperation, { id: ticket, actorId: admin.id }, { refresh: true });
        if (!initial)
            throw new common_1.NotFoundException((0, i18n_1.msg)('post.batchNotFound'));
        if (initial.finishedAt)
            return this.result(initial, locale);
        if (initial.expiresAt <= new Date() || initial.sessionVersion !== admin.sessionVersion)
            throw new common_1.BadRequestException((0, i18n_1.msg)('post.batchPreviewExpired'));
        const action = initial.action;
        if (!batch_post_dto_1.POST_BATCH_ACTIONS.includes(action))
            throw new common_1.BadRequestException((0, i18n_1.msg)('post.batchActionInvalid'));
        if (action === 'delete' && acknowledgement !== '永久删除')
            throw new common_1.BadRequestException((0, i18n_1.msg)('post.batchDeleteConfirmRequired'));
        for (const item of initial.plan) {
            await this.em.transactional(async (em) => {
                const operation = await em.findOneOrFail(post_batch_operation_entity_1.PostBatchOperation, { id: ticket, actorId: admin.id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, refresh: true });
                if (operation.results.some((result) => result.id === item.id))
                    return;
                let result = { id: item.id, success: false, message: item.reason };
                if (item.allowed) {
                    try {
                        const user = await em.findOne(admin_user_entity_1.AdminUser, { id: admin.id }, { refresh: true });
                        if (!user || user.sessionVersion !== admin.sessionVersion)
                            throw new common_1.ConflictException((0, i18n_1.msg)('post.batchSignedOut'));
                        if (!(await em.count(admin_session_entity_1.AdminSession, {
                            id: admin.sessionId,
                            adminUser: admin.id,
                            revokedAt: null,
                            expiresAt: { $gt: new Date() },
                        })))
                            throw new common_1.ConflictException((0, i18n_1.msg)('post.batchSessionRevoked'));
                        await em.transactional(async (content) => {
                            await (0, taxonomy_lock_1.lockTaxonomy)(content);
                            await (0, media_references_1.lockMedia)(content);
                            const post = await content.findOne(post_entity_1.Post, { id: item.id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, refresh: true });
                            if (!post)
                                throw new common_1.NotFoundException((0, i18n_1.msg)('post.batchPostGone'));
                            const impact = await this.impact(content, post);
                            if (post.revision !== item.revision ||
                                (await this.fingerprint(content, post, action, impact)) !== item.fingerprint)
                                throw new common_1.ConflictException((0, i18n_1.msg)('post.batchPreviewStale'));
                            const reason = this.reason(post, action);
                            if (reason)
                                throw new common_1.ConflictException((0, i18n_1.rethrowable)(reason));
                            if (action === 'delete') {
                                await content.nativeDelete(post_entity_1.Post, { id: post.id });
                                return;
                            }
                            await content.populate(post, ['tags']);
                            await this.revisions.record(content, post, (0, i18n_1.zh)('post.revisionReason.beforeBatch'));
                            if (action === 'trash')
                                post.deletedAt = new Date();
                            if (action === 'restore')
                                post.deletedAt = undefined;
                            post.status = action === 'archive' ? 'archived' : 'draft';
                            post.revision += 1;
                            post.updatedAt = new Date();
                            const reasons = {
                                withdraw: 'post.revisionReason.batchWithdraw',
                                archive: 'post.revisionReason.batchArchive',
                                trash: 'post.revisionReason.trash',
                                restore: 'post.revisionReason.restoreDraft',
                                delete: 'post.revisionReason.delete',
                            };
                            await this.revisions.record(content, post, (0, i18n_1.zh)(reasons[action]));
                            await content.flush();
                        });
                        result = { id: item.id, success: true, message: (0, i18n_1.zh)('post.batchItemDone') };
                    }
                    catch (error) {
                        result.message = error instanceof common_1.HttpException ? error.message : (0, i18n_1.zh)('post.batchItemFailed');
                    }
                }
                operation.startedAt ??= new Date();
                operation.results = [...operation.results, result];
                if (operation.results.length === operation.plan.length)
                    operation.finishedAt = new Date();
                await em.flush();
            });
        }
        return this.get(ticket, admin, locale);
    }
};
exports.PostBatchService = PostBatchService;
exports.PostBatchService = PostBatchService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        post_revisions_service_1.PostRevisionsService])
], PostBatchService);
//# sourceMappingURL=post-batch.service.js.map