"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.importMoments = importMoments;
const node_crypto_1 = require("node:crypto");
const common_1 = require("@nestjs/common");
const moment_entity_1 = require("../../entities/moment.entity");
const moment_comment_entity_1 = require("../../entities/moment-comment.entity");
const post_entity_1 = require("../../entities/post.entity");
const i18n_1 = require("../../common/i18n");
const media_references_1 = require("../media/media-references");
async function importMoments(em, payload, plan, result) {
    for (const source of payload.moments ?? []) {
        const target = plan.moments.find((note) => note.sourceId === source.sourceId);
        if (target.skip)
            continue;
        const { linkedArticleId: sourcePostId, ...values } = source.values;
        const postId = sourcePostId
            ? (result.posts.find((post) => post.sourceId === sourcePostId)?.id ?? target.linkedArticleId)
            : null;
        if (sourcePostId && !postId)
            throw new common_1.ConflictException((0, i18n_1.msg)('backup.momentPostUnmapped'));
        const note = em.create(moment_entity_1.Moment, {
            ...values,
            content: values.content,
            status: 'draft',
            linkedArticle: postId ? em.getReference(post_entity_1.Post, postId) : null,
            publishedAt: source.publishedAt ? new Date(source.publishedAt) : null,
            createdAt: new Date(source.createdAt),
        });
        await em.flush();
        await (0, media_references_1.synchronizeMediaReferences)(em, `moment:${note.id}`, 'moment', [note.content, note.images, note.linkedLink], {
            moment: note,
        });
        result.comments += await importMomentComments(em, note, source.comments);
        result.moments.push({ sourceId: source.sourceId, id: note.id });
    }
}
async function importMomentComments(em, note, comments) {
    const created = new Map();
    for (const comment of comments) {
        if (comment.deleted)
            continue;
        const value = em.create(moment_comment_entity_1.MomentComment, {
            moment: note,
            content: comment.content,
            author: comment.author,
            avatar: comment.avatar || '/avatar.svg',
            isOwner: comment.isOwner,
            status: comment.status,
            createdAt: new Date(comment.createdAt),
            visitorIdHash: (0, node_crypto_1.createHash)('sha256').update((0, node_crypto_1.randomUUID)()).digest('hex'),
        });
        await em.flush();
        await (0, media_references_1.synchronizeMediaReferences)(em, `moment-comment:${value.id}`, 'moment-comment', [value.avatar], {
            moment: note,
            momentComment: value,
        });
        created.set(comment.sourceId, value);
    }
    for (const comment of comments) {
        const reply = comment.replyToId ? created.get(comment.replyToId) : undefined;
        const own = created.get(comment.sourceId);
        if (reply && own)
            own.replyTo = reply;
    }
    await em.flush();
    return created.size;
}
//# sourceMappingURL=content-import-moments.js.map