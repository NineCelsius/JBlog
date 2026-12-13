"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.importFlashes = importFlashes;
const node_crypto_1 = require("node:crypto");
const flash_note_entity_1 = require("../../entities/flash-note.entity");
const flash_comment_entity_1 = require("../../entities/flash-comment.entity");
const media_references_1 = require("../media/media-references");
async function importFlashes(em, flashes, current, payload, result) {
    for (const source of payload.flashes) {
        if (current.flashes.find((flash) => flash.sourceId === source.sourceId).skip)
            continue;
        const saved = await flashes.save(null, { ...source.values, isDraft: true, isArchived: false });
        const note = await em.findOneOrFail(flash_note_entity_1.FlashNote, { id: saved.id });
        note.createdAt = new Date(source.createdAt);
        for (const comment of source.comments) {
            const created = em.create(flash_comment_entity_1.FlashComment, {
                flashNote: note,
                authorId: (0, node_crypto_1.createHash)('sha256').update((0, node_crypto_1.randomUUID)()).digest('hex'),
                authorName: comment.author,
                authorAvatar: comment.avatar || '/avatar.svg',
                content: comment.content,
                status: comment.status ?? 'published',
                createdAt: new Date(comment.createdAt),
            });
            await em.flush();
            await (0, media_references_1.synchronizeMediaReferences)(em, `flash-comment:${created.id}`, 'flash-comment', [created.authorAvatar], {
                flashNote: note,
                flashComment: created,
            });
            result.comments += 1;
        }
        result.flashes.push({ sourceId: source.sourceId, id: saved.id });
    }
}
//# sourceMappingURL=content-import-flashes.js.map