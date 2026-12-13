"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.guestbookImportPlan = guestbookImportPlan;
const common_1 = require("@nestjs/common");
const content_package_1 = require("./content-package");
const i18n_1 = require("../../common/i18n");
function guestbookHashes(messages) {
    const byId = new Map(messages.map((message) => [message.sourceId, message]));
    const hashes = new Map();
    for (const message of messages) {
        const path = [], seen = new Set();
        let id = message.sourceId;
        while (id !== null && !hashes.has(id)) {
            const row = byId.get(id);
            if (!row || seen.has(id))
                throw new common_1.ConflictException((0, i18n_1.msg)('backup.guestbookRefIncomplete'));
            seen.add(id);
            path.push(row);
            id = row.replyToId;
        }
        for (const row of path.reverse()) {
            hashes.set(row.sourceId, (0, content_package_1.packageHash)({
                author: row.author,
                avatar: row.avatar,
                content: row.content,
                isOwner: row.isOwner,
                deleted: row.deleted,
                parent: row.replyToId === null ? null : hashes.get(row.replyToId),
            }));
        }
    }
    return hashes;
}
function guestbookImportPlan(current, input, strategy) {
    const existing = new Map();
    for (const [id, hash] of guestbookHashes(current))
        if (!existing.has(hash))
            existing.set(hash, id);
    const hashes = guestbookHashes(input), incoming = new Map();
    return input.map((source) => {
        const hash = hashes.get(source.sourceId), targetId = existing.get(hash), duplicateOf = incoming.get(hash);
        const skip = strategy === 'skip' && (targetId !== undefined || duplicateOf !== undefined);
        if (!skip)
            incoming.set(hash, source.sourceId);
        return {
            sourceId: source.sourceId,
            title: source.content.slice(0, 100),
            skip,
            ...(skip && targetId !== undefined ? { targetId } : skip ? { duplicateOf } : {}),
            reason: (0, i18n_1.zh)(skip
                ? 'backup.planGuestbookSkipSame'
                : source.deleted
                    ? 'backup.planGuestbookKeepDeleted'
                    : source.status === 'hidden'
                        ? 'backup.planGuestbookHidden'
                        : 'backup.planGuestbookPending'),
        };
    });
}
//# sourceMappingURL=content-guestbook-plan.js.map