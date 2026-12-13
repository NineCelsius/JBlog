"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.importGuestbook = importGuestbook;
const node_crypto_1 = require("node:crypto");
const common_1 = require("@nestjs/common");
const guestbook_message_entity_1 = require("../../entities/guestbook-message.entity");
const i18n_1 = require("../../common/i18n");
const media_references_1 = require("../media/media-references");
async function importGuestbook(em, payload, plan, result) {
    const map = new Map(), created = new Map();
    const plans = new Map((plan.guestbook ?? []).map((item) => [item.sourceId, item]));
    for (const source of payload.guestbook ?? []) {
        const target = plans.get(source.sourceId);
        if (!target)
            throw new common_1.ConflictException((0, i18n_1.msg)('backup.guestbookPlanMissing'));
        if (target.skip) {
            if (target.targetId !== undefined)
                map.set(source.sourceId, target.targetId);
            continue;
        }
        const note = em.create(guestbook_message_entity_1.GuestbookMessage, {
            author: source.author,
            avatar: source.avatar,
            content: source.content,
            isOwner: source.isOwner,
            status: source.status === 'hidden' ? 'hidden' : 'pending',
            isPinned: false,
            createdAt: new Date(source.createdAt),
            deletedAt: source.deleted ? new Date() : null,
            browser: source.browser || null,
            region: source.region || null,
            visitorIdHash: (0, node_crypto_1.createHash)('sha256').update((0, node_crypto_1.randomUUID)()).digest('hex'),
        });
        created.set(source.sourceId, note);
    }
    await em.flush();
    for (const [sourceId, note] of created) {
        map.set(sourceId, note.id);
        result.guestbook.push({ sourceId, id: note.id });
    }
    for (const target of plans.values()) {
        if (target.duplicateOf !== undefined) {
            const id = map.get(target.duplicateOf);
            if (!id)
                throw new common_1.ConflictException((0, i18n_1.msg)('backup.guestbookDuplicateUnmapped'));
            map.set(target.sourceId, id);
        }
    }
    for (const source of payload.guestbook ?? []) {
        const note = created.get(source.sourceId);
        if (!note)
            continue;
        if (source.replyToId !== null) {
            const parent = map.get(source.replyToId);
            if (!parent)
                throw new common_1.ConflictException((0, i18n_1.msg)('backup.guestbookParentUnmapped'));
            note.replyTo = em.getReference(guestbook_message_entity_1.GuestbookMessage, parent);
        }
        if (!note.deletedAt)
            await (0, media_references_1.synchronizeMediaReferences)(em, `guestbook:${note.id}`, 'guestbook', [note.avatar], {
                guestbookMessage: note,
            });
    }
    await em.flush();
}
//# sourceMappingURL=content-import-guestbook.js.map