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
exports.MomentWriteService = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@mikro-orm/core");
const postgresql_1 = require("@mikro-orm/postgresql");
const moment_entity_1 = require("../../entities/moment.entity");
const moment_comment_entity_1 = require("../../entities/moment-comment.entity");
const moment_like_entity_1 = require("../../entities/moment-like.entity");
const post_entity_1 = require("../../entities/post.entity");
const media_reference_entity_1 = require("../../entities/media-reference.entity");
const moment_reaction_entity_1 = require("../../entities/moment-reaction.entity");
const moment_read_service_1 = require("./moment-read.service");
const moment_values_1 = require("./moment-values");
const media_references_1 = require("../media/media-references");
const i18n_1 = require("../../common/i18n");
let MomentWriteService = class MomentWriteService {
    em;
    read;
    constructor(em, read) {
        this.em = em;
        this.read = read;
    }
    async save(id, input) {
        if (!id && (!input.content?.trim() || !input.requestId))
            throw new common_1.BadRequestException((0, i18n_1.msg)('moment.publishRequiresContent'));
        if (id && input.revision === undefined)
            throw new common_1.BadRequestException((0, i18n_1.msg)('moment.editRequiresRevision'));
        if (id && input.requestId !== undefined)
            throw new common_1.BadRequestException((0, i18n_1.msg)('moment.editRejectsRequestId'));
        const values = (0, moment_values_1.momentValues)(input);
        const hash = (0, moment_values_1.submissionHash)(values);
        const savedId = await this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            if (!id) {
                const existing = await em.findOne(moment_entity_1.Moment, { requestId: input.requestId });
                if (existing) {
                    if (existing.deletedAt || existing.requestHash !== hash)
                        throw new common_1.ConflictException((0, i18n_1.msg)('moment.submissionHandled'));
                    return existing.id;
                }
            }
            const note = id
                ? await em.findOne(moment_entity_1.Moment, { id, deletedAt: null }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE })
                : em.create(moment_entity_1.Moment, { content: input.content, requestId: input.requestId, requestHash: hash });
            if (!note)
                throw new common_1.NotFoundException((0, i18n_1.msg)('moment.notFoundOrDeleted'));
            if (id && note.revision !== input.revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('moment.updatedKeepInput'));
            (0, moment_values_1.assertSecureEmbeds)(values, id ? note : null);
            const { linkedArticleId, ...fields } = values;
            if (linkedArticleId !== undefined) {
                const unchanged = !!linkedArticleId && linkedArticleId === note.linkedArticle?.id;
                const post = unchanged
                    ? note.linkedArticle
                    : linkedArticleId
                        ? await em.findOne(post_entity_1.Post, { id: linkedArticleId, deletedAt: null, status: 'published' })
                        : null;
                if (linkedArticleId && !post)
                    throw new common_1.BadRequestException((0, i18n_1.msg)('moment.postNotPublic'));
                note.linkedArticle = post;
                if (post)
                    note.linkedLink = null;
            }
            Object.assign(note, fields);
            if (fields.linkedLink)
                note.linkedArticle = null;
            if (note.status === 'published' && !note.publishedAt)
                note.publishedAt = new Date();
            if (id)
                note.revision += 1;
            await em.flush();
            await (0, media_references_1.synchronizeMediaReferences)(em, `moment:${note.id}`, 'moment', [note.content, note.images, note.linkedLink], { moment: note });
            await em.flush();
            return note.id;
        });
        return this.read.detail(savedId, '', true);
    }
    async remove(id, revision) {
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const note = await em.findOne(moment_entity_1.Moment, { id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!note)
                throw new common_1.NotFoundException((0, i18n_1.msg)('moment.notFound'));
            if (note.deletedAt)
                return { ok: true };
            if (note.revision !== revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('moment.updatedBeforeDelete'));
            note.deletedAt = new Date();
            note.revision += 1;
            note.likes = 0;
            await em.nativeUpdate(moment_comment_entity_1.MomentComment, { moment: note, deletedAt: null }, { deletedAt: new Date() });
            await em.nativeDelete(moment_like_entity_1.MomentLike, { moment: note });
            await em.nativeDelete(moment_reaction_entity_1.MomentReaction, { moment: note });
            await em.nativeDelete(media_reference_entity_1.MediaReference, { moment: note });
            await em.flush();
            return { ok: true };
        });
    }
};
exports.MomentWriteService = MomentWriteService;
exports.MomentWriteService = MomentWriteService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        moment_read_service_1.MomentReadService])
], MomentWriteService);
//# sourceMappingURL=moment-write.service.js.map