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
exports.CommentModerationService = void 0;
const postgresql_1 = require("@mikro-orm/postgresql");
const core_1 = require("@mikro-orm/core");
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const comment_entity_1 = require("../../entities/comment.entity");
const comment_policy_entity_1 = require("../../entities/comment-policy.entity");
const post_entity_1 = require("../../entities/post.entity");
const comment_visibility_1 = require("./comment-visibility");
const media_references_1 = require("../media/media-references");
const i18n_1 = require("../../common/i18n");
let CommentModerationService = class CommentModerationService {
    em;
    constructor(em) {
        this.em = em;
    }
    async policy() {
        const value = await this.em.findOneOrFail(comment_policy_entity_1.CommentPolicy, { id: 'default' });
        return {
            requireApproval: value.requireApproval,
            revision: value.revision,
            updatedAt: value.updatedAt.toISOString(),
            notification: 'not_configured',
        };
    }
    async savePolicy(input) {
        await this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const policy = await em.findOneOrFail(comment_policy_entity_1.CommentPolicy, { id: 'default' }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, refresh: true });
            if (policy.revision !== input.revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('comment.policyUpdated'));
            policy.requireApproval = input.requireApproval;
            policy.revision += 1;
            policy.updatedAt = new Date();
            await em.flush();
        });
        return this.policy();
    }
    async scope(em, id) {
        const target = await em.findOne(comment_entity_1.Comment, { id }, { populate: ['post'], refresh: true });
        if (!target)
            throw new common_1.NotFoundException((0, i18n_1.msg)('comment.notFound'));
        const rows = await em.execute(`with recursive tree as (
      select id,parent_id,revision,status from comment where id=? union all
      select c.id,c.parent_id,c.revision,c.status from comment c join tree t on c.parent_id=t.id
    ) select id,parent_id as "parentId",revision,status from tree order by id`, [id]);
        if (!rows.length)
            throw new common_1.NotFoundException((0, i18n_1.msg)('comment.notFound'));
        const ancestors = [];
        let parentId = target.parent?.id;
        while (parentId && ancestors.length < 3) {
            const parent = await em.findOne(comment_entity_1.Comment, { id: parentId }, { refresh: true });
            if (!parent)
                break;
            ancestors.push({
                id: parent.id,
                parentId: parent.parent?.id ?? null,
                revision: parent.revision,
                status: parent.status,
            });
            parentId = parent.parent?.id;
        }
        const [likes] = await em.execute(`select md5(coalesce(string_agg(l.id::text, ',' order by l.id),'')) as signature from comment_like l where l.comment_id in (?)`, [rows.map((row) => row.id)]);
        const map = new Map([...rows, ...ancestors].map((row) => [row.id, row]));
        const visible = (row, status, depth = 0) => {
            if (depth > 2 || (row.id === id && status ? status : row.status) !== 'published')
                return false;
            if (row.parentId === null)
                return true;
            const parent = map.get(row.parentId);
            return !!parent && visible(parent, status, depth + 1);
        };
        const postPublic = target.post.status === 'published' && !target.post.deletedAt;
        return {
            target,
            fingerprint: (0, node_crypto_1.createHash)('sha256')
                .update(JSON.stringify([
                target.post.id,
                target.post.revision,
                target.post.deletedAt?.toISOString(),
                ancestors,
                rows,
                likes?.signature,
            ]))
                .digest('hex'),
            total: rows.length,
            visibleTotal: postPublic ? rows.filter((row) => visible(row)).length : 0,
            approvedVisibleTotal: postPublic ? rows.filter((row) => visible(row, 'published')).length : 0,
            visible: postPublic && visible(rows.find((row) => row.id === id)),
        };
    }
    async change(id, input) {
        return this.em.transactional(async (em) => {
            const target = await em.findOne(comment_entity_1.Comment, { id });
            if (!target)
                throw new common_1.NotFoundException((0, i18n_1.msg)('comment.notFound'));
            const post = await em.findOneOrFail(post_entity_1.Post, { id: target.post.id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, refresh: true });
            const scope = await this.scope(em, id);
            if (scope.fingerprint !== input.expectedFingerprint || scope.target.revision !== input.revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('comment.moderationScopeChanged'));
            scope.target.status = input.status;
            scope.target.revision += 1;
            scope.target.moderatedAt = new Date();
            await em.flush();
            post.commentCount = await em.count(comment_entity_1.Comment, { post, ...(0, comment_visibility_1.visibleCommentWhere)() });
            await em.flush();
            return {
                ok: true,
                status: scope.target.status,
                revision: scope.target.revision,
                publicComments: post.commentCount,
            };
        });
    }
};
exports.CommentModerationService = CommentModerationService;
exports.CommentModerationService = CommentModerationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], CommentModerationService);
//# sourceMappingURL=comment-moderation.service.js.map