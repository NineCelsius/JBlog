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
exports.MomentInteractionService = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@mikro-orm/core");
const postgresql_1 = require("@mikro-orm/postgresql");
const moment_entity_1 = require("../../entities/moment.entity");
const moment_like_entity_1 = require("../../entities/moment-like.entity");
const moment_comment_entity_1 = require("../../entities/moment-comment.entity");
const comment_policy_entity_1 = require("../../entities/comment-policy.entity");
const site_settings_entity_1 = require("../../entities/site-settings.entity");
const media_reference_entity_1 = require("../../entities/media-reference.entity");
const moment_values_1 = require("./moment-values");
const moment_reaction_entity_1 = require("../../entities/moment-reaction.entity");
const moment_query_1 = require("./moment-query");
const moment_read_service_1 = require("./moment-read.service");
const media_references_1 = require("../media/media-references");
const owner_events_1 = require("../operations/owner-events");
const i18n_1 = require("../../common/i18n");
async function replyTarget(em, note, replyToId) {
    if (!replyToId)
        return null;
    const target = await em.findOne(moment_comment_entity_1.MomentComment, { id: replyToId, moment: note, status: 'published', deletedAt: null });
    if (!target)
        throw new common_1.BadRequestException((0, i18n_1.msg)('moment.replyTargetUnavailable'));
    return target;
}
let MomentInteractionService = class MomentInteractionService {
    em;
    constructor(em) {
        this.em = em;
    }
    async setLike(id, visitor, desired) {
        return this.em.transactional(async (em) => {
            const note = await em.findOne(moment_entity_1.Moment, { id, ...moment_values_1.publicMoments }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!note)
                throw new common_1.NotFoundException((0, i18n_1.msg)('moment.notFoundOrPrivate'));
            const existing = await em.findOne(moment_like_entity_1.MomentLike, { moment: note, visitorIdHash: visitor });
            if (desired && !existing)
                em.create(moment_like_entity_1.MomentLike, { moment: note, visitorIdHash: visitor });
            if (!desired && existing)
                em.remove(existing);
            await em.flush();
            note.likes = await em.count(moment_like_entity_1.MomentLike, { moment: note });
            await em.flush();
            return { isLiked: desired, likes: note.likes };
        });
    }
    async react(id, visitor, body) {
        return this.em.transactional(async (em) => {
            const note = await em.findOne(moment_entity_1.Moment, { id, ...moment_values_1.publicMoments }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!note)
                throw new common_1.NotFoundException((0, i18n_1.msg)('moment.notFoundOrPrivate'));
            const existing = await em.findOne(moment_reaction_entity_1.MomentReaction, { moment: note, visitorIdHash: visitor, emoji: body.emoji });
            if (body.reacted && !existing)
                em.create(moment_reaction_entity_1.MomentReaction, { moment: note, visitorIdHash: visitor, emoji: body.emoji });
            if (!body.reacted && existing)
                em.remove(existing);
            await em.flush();
            const rows = await em.execute('select moment_id,emoji,count(*)::int as count,bool_or(visitor_id_hash=?) as reacted from moment_reaction where moment_id=? group by moment_id,emoji', [visitor, note.id]);
            return { id: note.id, reactions: (0, moment_query_1.formatReactions)(rows, note.id) };
        });
    }
    async comment(id, body, visitor, adminId) {
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const note = await em.findOne(moment_entity_1.Moment, { id, ...moment_values_1.publicMoments }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!note)
                throw new common_1.NotFoundException((0, i18n_1.msg)('moment.notFoundOrPrivate'));
            const identity = adminId ? `admin:${adminId}` : visitor;
            const hash = (0, moment_values_1.submissionHash)(body);
            const existing = await em.findOne(moment_comment_entity_1.MomentComment, { moment: note, visitorIdHash: identity, requestId: body.requestId }, { populate: ['replyTo'] });
            if (existing) {
                if (existing.deletedAt || existing.requestHash !== hash || (!adminId && existing.status === 'hidden'))
                    throw new common_1.ConflictException((0, i18n_1.msg)('moment.commentSubmissionHandled'));
                return {
                    ...(0, moment_read_service_1.momentCommentDto)(existing),
                    commentCount: await em.count(moment_comment_entity_1.MomentComment, { moment: note, status: 'published', deletedAt: null }),
                };
            }
            const replyTo = await replyTarget(em, note, body.replyToId);
            const settings = adminId ? await em.findOneOrFail(site_settings_entity_1.SiteSettings, { id: 'default' }) : null;
            const policy = await em.findOne(comment_policy_entity_1.CommentPolicy, { id: 'default' }, { refresh: true });
            const author = settings ? settings.values.ownerName : body.author;
            const avatar = settings
                ? settings.values.avatar
                : (0, moment_values_1.momentUrl)(body.avatar ?? '', true, true);
            const comment = em.create(moment_comment_entity_1.MomentComment, {
                moment: note,
                visitorIdHash: identity,
                author,
                avatar,
                content: body.content,
                replyTo,
                isOwner: !!adminId,
                status: !adminId && policy?.requireApproval ? 'pending' : 'published',
                requestId: body.requestId,
                requestHash: hash,
            });
            await em.flush();
            await (0, media_references_1.synchronizeMediaReferences)(em, `moment-comment:${comment.id}`, 'moment-comment', [avatar], {
                moment: note,
                momentComment: comment,
            });
            await em.flush();
            if (!adminId)
                await (0, owner_events_1.recordOwnerEvent)(em, 'moment-comment', comment.id, comment.status === 'pending' ? 'pending_review' : 'new_comment');
            return {
                ...(0, moment_read_service_1.momentCommentDto)(comment),
                commentCount: await em.count(moment_comment_entity_1.MomentComment, { moment: note, status: 'published', deletedAt: null }),
            };
        });
    }
    async moderate(id, commentId, status, expectedStatus) {
        return this.em.transactional(async (em) => {
            const note = await em.findOne(moment_entity_1.Moment, { id, deletedAt: null }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!note)
                throw new common_1.NotFoundException((0, i18n_1.msg)('moment.notFound'));
            const comment = await em.findOne(moment_comment_entity_1.MomentComment, { id: commentId, moment: note, deletedAt: null });
            if (!comment)
                throw new common_1.NotFoundException((0, i18n_1.msg)('moment.commentNotFound'));
            if (comment.status !== expectedStatus && comment.status !== status)
                throw new common_1.ConflictException((0, i18n_1.msg)('moment.commentStatusChanged'));
            comment.status = status;
            await em.flush();
            return {
                ...(0, moment_read_service_1.momentCommentDto)(comment),
                commentCount: await em.count(moment_comment_entity_1.MomentComment, { moment: note, status: 'published', deletedAt: null }),
            };
        });
    }
    async removeComment(id, commentId) {
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const note = await em.findOne(moment_entity_1.Moment, { id, deletedAt: null }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!note)
                throw new common_1.NotFoundException((0, i18n_1.msg)('moment.notFound'));
            const comment = await em.findOne(moment_comment_entity_1.MomentComment, { id: commentId, moment: note });
            if (!comment)
                throw new common_1.NotFoundException((0, i18n_1.msg)('moment.commentNotFound'));
            comment.deletedAt ??= new Date();
            await em.nativeDelete(media_reference_entity_1.MediaReference, { momentComment: comment });
            await em.flush();
            return {
                ok: true,
                commentCount: await em.count(moment_comment_entity_1.MomentComment, { moment: note, status: 'published', deletedAt: null }),
            };
        });
    }
};
exports.MomentInteractionService = MomentInteractionService;
exports.MomentInteractionService = MomentInteractionService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], MomentInteractionService);
//# sourceMappingURL=moment-interaction.service.js.map