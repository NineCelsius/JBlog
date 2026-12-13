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
exports.AdminFlashCommentService = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@mikro-orm/core");
const postgresql_1 = require("@mikro-orm/postgresql");
const flash_comment_entity_1 = require("../../entities/flash-comment.entity");
const flash_note_entity_1 = require("../../entities/flash-note.entity");
const site_1 = require("../../common/constants/site");
const media_references_1 = require("../media/media-references");
const flash_service_1 = require("./flash.service");
const i18n_1 = require("../../common/i18n");
const EXCERPT = 160;
let AdminFlashCommentService = class AdminFlashCommentService {
    em;
    flashes;
    constructor(em, flashes) {
        this.em = em;
        this.flashes = flashes;
    }
    managed(comment) {
        const note = comment.flashNote;
        return {
            ...this.flashes.commentDto(comment),
            flashId: note.id,
            flashContent: note.content.slice(0, EXCERPT),
            flashStatus: note.isArchived ? 'archived' : note.isDraft ? 'draft' : 'published',
        };
    }
    async list(query) {
        const where = { flashNote: { userId: site_1.SITE_OWNER_ID } };
        if (query.status !== 'all')
            where.status = query.status;
        if (query.commentId)
            where.id = query.commentId;
        const [items, total] = await this.em.findAndCount(flash_comment_entity_1.FlashComment, where, {
            populate: ['flashNote'],
            orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
            limit: query.pageSize,
            offset: (query.page - 1) * query.pageSize,
        });
        return { items: items.map((item) => this.managed(item)), total, page: query.page, pageSize: query.pageSize };
    }
    async lockRows(em, ids) {
        const rows = await em.find(flash_comment_entity_1.FlashComment, { id: { $in: ids } }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, orderBy: { id: 'asc' }, refresh: true });
        const owned = rows.length
            ? await em.find(flash_note_entity_1.FlashNote, { id: { $in: rows.map((row) => row.flashNote.id) }, userId: site_1.SITE_OWNER_ID })
            : [];
        const notes = new Set(owned.map((note) => note.id));
        return new Map(rows.filter((row) => notes.has(row.flashNote.id)).map((row) => [row.id, row]));
    }
    summary(results) {
        const successCount = results.filter((item) => item.ok).length;
        return { successCount, failedCount: results.length - successCount, results };
    }
    async moderate(flashId, commentId, status, expectedStatus) {
        return this.em.transactional(async (em) => {
            const rows = await this.lockRows(em, [commentId]);
            const comment = rows.get(commentId);
            if (!comment || comment.flashNote.id !== flashId)
                throw new common_1.NotFoundException((0, i18n_1.msg)('comment.notFound'));
            if (comment.status !== expectedStatus && comment.status !== status)
                throw new common_1.ConflictException((0, i18n_1.msg)('flash.commentStatusChanged'));
            comment.status = status;
            await em.flush();
            await em.populate(comment, ['flashNote']);
            return { ...this.managed(comment), status };
        });
    }
    async batchModerate(status, items) {
        return this.em.transactional(async (em) => {
            const rows = await this.lockRows(em, items.map((item) => item.id));
            const results = items.map((item) => {
                const comment = rows.get(item.id);
                if (!comment)
                    return { id: item.id, ok: false, reason: 'not_found' };
                if (comment.status !== item.expectedStatus && comment.status !== status)
                    return { id: item.id, ok: false, reason: 'conflict', moderationStatus: comment.status };
                comment.status = status;
                return { id: item.id, ok: true, moderationStatus: status };
            });
            await em.flush();
            return { ok: true, status, ...this.summary(results) };
        });
    }
    async batchRemove(items) {
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const rows = await this.lockRows(em, items.map((item) => item.id));
            const removed = [];
            const results = items.map((item) => {
                const comment = rows.get(item.id);
                if (!comment)
                    return { id: item.id, ok: false, reason: 'not_found' };
                if (comment.status !== item.expectedStatus)
                    return { id: item.id, ok: false, reason: 'conflict', moderationStatus: comment.status };
                removed.push(comment.id);
                return { id: item.id, ok: true };
            });
            if (removed.length)
                await em.nativeDelete(flash_comment_entity_1.FlashComment, { id: { $in: removed } });
            return { ok: true, deleted: removed.length, ...this.summary(results) };
        });
    }
};
exports.AdminFlashCommentService = AdminFlashCommentService;
exports.AdminFlashCommentService = AdminFlashCommentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        flash_service_1.FlashService])
], AdminFlashCommentService);
//# sourceMappingURL=admin-flash-comment.service.js.map