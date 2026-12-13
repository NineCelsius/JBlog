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
exports.CommentService = void 0;
const core_1 = require("@mikro-orm/core");
const postgresql_1 = require("@mikro-orm/postgresql");
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const comment_submission_entity_1 = require("../../entities/comment-submission.entity");
const owner_events_1 = require("../operations/owner-events");
const error_codes_1 = require("../../common/constants/error-codes");
const business_exception_1 = require("../../common/exceptions/business.exception");
const comment_entity_1 = require("../../entities/comment.entity");
const comment_like_entity_1 = require("../../entities/comment-like.entity");
const post_entity_1 = require("../../entities/post.entity");
const comment_tree_1 = require("./comment-tree");
const comment_policy_entity_1 = require("../../entities/comment-policy.entity");
const comment_visibility_1 = require("./comment-visibility");
const media_references_1 = require("../media/media-references");
const moment_values_1 = require("../moment/moment-values");
const i18n_1 = require("../../common/i18n");
const POST_NOT_FOUND = 1001;
const POST_ARCHIVED = 1002;
const COMMENT_DEPTH_EXCEEDED = 1003;
const DEFAULT_AVATAR = '/avatar.svg';
let CommentService = class CommentService {
    em;
    constructor(em) {
        this.em = em;
    }
    async getTree(postId, visitorIdHash = '') {
        const post = await this.em.findOne(post_entity_1.Post, { id: postId }, { fields: ['id', 'status', 'deletedAt'] });
        if (!post || post.status !== 'published' || post.deletedAt)
            throw new business_exception_1.BusinessException(POST_NOT_FOUND, (0, i18n_1.msg)('post.notFound'), common_1.HttpStatus.NOT_FOUND);
        const comments = await this.em.find(comment_entity_1.Comment, { post, ...(0, comment_visibility_1.visibleCommentWhere)() }, { orderBy: { createdAt: 'asc', id: 'asc' }, populate: ['parent'] });
        const likedRows = visitorIdHash && comments.length
            ? await this.em.find(comment_like_entity_1.CommentLike, { comment: { $in: comments.map((c) => c.id) }, visitorIdHash })
            : [];
        const likedIds = new Set(likedRows.map((like) => like.comment.id));
        const rows = comments.map((c) => ({
            id: c.id,
            parentId: c.parent?.id ?? null,
            authorName: c.authorSnapshot.name,
            authorAvatar: c.authorSnapshot.avatar,
            content: c.content,
            likes: c.likes,
            liked: likedIds.has(c.id),
            isOwner: c.isOwner,
            createdAt: c.createdAt,
        }));
        return { items: (0, comment_tree_1.buildCommentTree)(rows), total: rows.length };
    }
    async create(postId, dto, visitorIdHash, isOwner = false) {
        const avatar = (0, moment_values_1.momentUrl)(dto.avatar ?? DEFAULT_AVATAR, true, true);
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const post = await em.findOne(post_entity_1.Post, { id: postId }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!post || post.status === 'draft' || post.deletedAt) {
                throw new business_exception_1.BusinessException(POST_NOT_FOUND, (0, i18n_1.msg)('post.notFound'), common_1.HttpStatus.NOT_FOUND);
            }
            if (post.status === 'archived') {
                throw new business_exception_1.BusinessException(POST_ARCHIVED, (0, i18n_1.msg)('comment.postArchived'), common_1.HttpStatus.UNPROCESSABLE_ENTITY);
            }
            const digest = (value) => (0, node_crypto_1.createHash)('sha256').update(JSON.stringify(value)).digest('hex');
            const submissionId = dto.requestId ? digest([postId, visitorIdHash, isOwner, dto.requestId]) : null;
            const requestHash = digest([dto.author, avatar, dto.content, dto.parentId ?? null]);
            if (submissionId) {
                const previous = await em.findOne(comment_submission_entity_1.CommentSubmission, { id: submissionId }, { populate: ['comment'] });
                if (previous) {
                    if (previous.requestHash !== requestHash ||
                        !previous.comment ||
                        ['hidden', 'spam'].includes(previous.comment.status))
                        throw new common_1.ConflictException((0, i18n_1.msg)('comment.submissionHandled'));
                    const saved = previous.comment;
                    return {
                        moderationStatus: saved.status,
                        id: saved.id,
                        author: saved.authorSnapshot.name,
                        avatar: saved.authorSnapshot.avatar,
                        content: saved.content,
                        time: saved.createdAt.toISOString(),
                        likes: saved.likes,
                        liked: false,
                        isOwner: saved.isOwner,
                        replies: [],
                    };
                }
            }
            let parent;
            if (dto.parentId) {
                parent = (await em.findOne(comment_entity_1.Comment, { id: dto.parentId, post, ...(0, comment_visibility_1.visibleCommentWhere)() })) ?? undefined;
                if (!parent) {
                    throw new business_exception_1.BusinessException(error_codes_1.ErrorCode.NotFound, (0, i18n_1.msg)('comment.parentNotFound'), common_1.HttpStatus.NOT_FOUND);
                }
                if (parent.depth >= comment_entity_1.COMMENT_MAX_DEPTH) {
                    throw new business_exception_1.BusinessException(COMMENT_DEPTH_EXCEEDED, (0, i18n_1.msg)('comment.depthExceeded'), common_1.HttpStatus.CONFLICT);
                }
            }
            const policy = await em.findOne(comment_policy_entity_1.CommentPolicy, { id: 'default' }, { refresh: true });
            const requiresApproval = !isOwner && !!policy?.requireApproval;
            const currentCount = await em.count(comment_entity_1.Comment, { post, ...(0, comment_visibility_1.visibleCommentWhere)() });
            const comment = em.create(comment_entity_1.Comment, {
                status: requiresApproval ? 'pending' : 'published',
                post,
                parent,
                depth: parent ? parent.depth + 1 : 0,
                authorSnapshot: { name: dto.author, avatar, visitorIdHash },
                content: dto.content,
                likes: 0,
                isOwner,
                createdAt: new Date(),
            });
            post.commentCount = currentCount + (requiresApproval ? 0 : 1);
            await em.flush();
            await (0, media_references_1.synchronizeMediaReferences)(em, `comment:${comment.id}`, 'comment', [comment.authorSnapshot.avatar], {
                post,
                comment,
            });
            if (submissionId)
                em.create(comment_submission_entity_1.CommentSubmission, { id: submissionId, requestHash, comment, createdAt: new Date() });
            await em.flush();
            if (!isOwner)
                await (0, owner_events_1.recordOwnerEvent)(em, 'comment', comment.id, requiresApproval ? 'pending_review' : 'new_comment');
            return {
                moderationStatus: requiresApproval ? 'pending' : 'published',
                id: comment.id,
                author: comment.authorSnapshot.name,
                avatar: comment.authorSnapshot.avatar,
                content: comment.content,
                time: comment.createdAt.toISOString(),
                likes: 0,
                liked: false,
                isOwner,
                replies: [],
            };
        });
    }
    async toggleLike(commentId, visitorIdHash) {
        return this.em.transactional(async (em) => {
            const target = await em.findOne(comment_entity_1.Comment, { id: commentId });
            if (!target)
                throw new business_exception_1.BusinessException(error_codes_1.ErrorCode.NotFound, (0, i18n_1.msg)('comment.notFound'), common_1.HttpStatus.NOT_FOUND);
            const post = await em.findOne(post_entity_1.Post, { id: target.post.id, status: 'published', deletedAt: null }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!post)
                throw new business_exception_1.BusinessException(error_codes_1.ErrorCode.NotFound, (0, i18n_1.msg)('comment.notFound'), common_1.HttpStatus.NOT_FOUND);
            const visible = await em.count(comment_entity_1.Comment, { id: commentId, ...(0, comment_visibility_1.visibleCommentWhere)() });
            if (!visible)
                throw new business_exception_1.BusinessException(error_codes_1.ErrorCode.NotFound, (0, i18n_1.msg)('comment.notFound'), common_1.HttpStatus.NOT_FOUND);
            const comment = await em.findOne(comment_entity_1.Comment, { id: commentId }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!comment)
                throw new business_exception_1.BusinessException(error_codes_1.ErrorCode.NotFound, (0, i18n_1.msg)('comment.notFound'), common_1.HttpStatus.NOT_FOUND);
            const existing = await em.findOne(comment_like_entity_1.CommentLike, { comment, visitorIdHash });
            if (existing) {
                em.remove(existing);
                comment.likes = Math.max(0, comment.likes - 1);
            }
            else {
                em.create(comment_like_entity_1.CommentLike, { comment, visitorIdHash, createdAt: new Date() });
                comment.likes += 1;
            }
            await em.flush();
            return { liked: !existing, likes: comment.likes };
        });
    }
};
exports.CommentService = CommentService;
exports.CommentService = CommentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], CommentService);
//# sourceMappingURL=comment.service.js.map