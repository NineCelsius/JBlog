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
exports.AdminGuestbookBatchService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const core_1 = require("@mikro-orm/core");
const guestbook_message_entity_1 = require("../../entities/guestbook-message.entity");
const guestbook_reaction_entity_1 = require("../../entities/guestbook-reaction.entity");
const media_reference_entity_1 = require("../../entities/media-reference.entity");
const media_references_1 = require("../media/media-references");
const guestbook_write_service_1 = require("./guestbook-write.service");
let AdminGuestbookBatchService = class AdminGuestbookBatchService {
    em;
    constructor(em) {
        this.em = em;
    }
    async lockRows(em, items) {
        const rows = await em.find(guestbook_message_entity_1.GuestbookMessage, { id: { $in: items.map((item) => item.id) } }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, orderBy: { id: 'asc' }, refresh: true });
        return new Map(rows.map((row) => [row.id, row]));
    }
    summary(results) {
        const successCount = results.filter((item) => item.ok).length;
        return { successCount, failedCount: results.length - successCount, results };
    }
    async moderate(status, items) {
        return this.em.transactional(async (em) => {
            await (0, guestbook_write_service_1.lockGuestbook)(em);
            const rows = await this.lockRows(em, items);
            const results = items.map((item) => {
                const note = rows.get(item.id);
                if (!note || note.deletedAt)
                    return { id: item.id, ok: false, reason: 'not_found' };
                if (note.revision !== item.revision)
                    return { id: item.id, ok: false, reason: 'conflict', revision: note.revision };
                const pinned = status === 'published' && note.isPinned;
                if (note.status !== status || note.isPinned !== pinned) {
                    note.status = status;
                    note.isPinned = pinned;
                    note.revision++;
                }
                return { id: item.id, ok: true, revision: note.revision };
            });
            await em.flush();
            return { ok: true, status, ...this.summary(results) };
        });
    }
    async remove(items) {
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            await (0, guestbook_write_service_1.lockGuestbook)(em);
            const rows = await this.lockRows(em, items);
            const removed = [];
            const deletedAt = new Date();
            const results = items.map((item) => {
                const note = rows.get(item.id);
                if (!note)
                    return { id: item.id, ok: false, reason: 'not_found' };
                if (note.deletedAt)
                    return { id: item.id, ok: true, revision: note.revision };
                if (note.revision !== item.revision)
                    return { id: item.id, ok: false, reason: 'conflict', revision: note.revision };
                note.deletedAt = deletedAt;
                note.isPinned = false;
                note.revision++;
                removed.push(note);
                return { id: item.id, ok: true, revision: note.revision };
            });
            if (removed.length) {
                await em.nativeDelete(guestbook_reaction_entity_1.GuestbookReaction, { message: { $in: removed } });
                await em.nativeDelete(media_reference_entity_1.MediaReference, { guestbookMessage: { $in: removed } });
            }
            await em.flush();
            return { ok: true, deleted: removed.length, ...this.summary(results) };
        });
    }
};
exports.AdminGuestbookBatchService = AdminGuestbookBatchService;
exports.AdminGuestbookBatchService = AdminGuestbookBatchService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], AdminGuestbookBatchService);
//# sourceMappingURL=admin-guestbook-batch.service.js.map