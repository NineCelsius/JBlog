"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RECOLLECTION_FIELDS = exports.MOMENT_LOCATIONS_SQL = exports.LINKED_ARTICLE_FIELDS = void 0;
exports.replyProjection = replyProjection;
exports.recollectionDto = recollectionDto;
exports.formatReactions = formatReactions;
exports.momentCommentDto = momentCommentDto;
exports.formatCommentRow = formatCommentRow;
exports.formatMomentItem = formatMomentItem;
const media_references_1 = require("../media/media-references");
const moment_reaction_entity_1 = require("../../entities/moment-reaction.entity");
function replyProjection(target, admin = false) {
    if (!target)
        return null;
    const visible = admin || (target.status === 'published' && !target.deletedAt);
    return visible ? { id: target.id, author: target.author } : { id: null, author: null };
}
exports.LINKED_ARTICLE_FIELDS = [
    '*',
    'linkedArticle.id',
    'linkedArticle.slug',
    'linkedArticle.title',
    'linkedArticle.summary',
    'linkedArticle.cover',
    'linkedArticle.status',
    'linkedArticle.deletedAt',
];
exports.MOMENT_LOCATIONS_SQL = `select location as name,count(*)::int as count from moment
where status='published' and deleted_at is null and coalesce(location,'')<>''
group by location order by count desc,location asc limit 20`;
function recollectionDto(note) {
    return { id: note.id, content: note.content.slice(0, 300), date: (note.publishedAt ?? note.createdAt).toISOString() };
}
exports.RECOLLECTION_FIELDS = ['id', 'content', 'publishedAt', 'createdAt'];
function formatReactions(rows, momentId) {
    return moment_reaction_entity_1.MOMENT_REACTIONS.flatMap((emoji) => {
        const row = rows.find((item) => item.moment_id === momentId && item.emoji === emoji);
        return row && row.count > 0 ? [{ emoji, count: row.count, reacted: !!row.reacted }] : [];
    });
}
function momentCommentDto(comment, admin = false) {
    return {
        id: comment.id,
        author: comment.author,
        avatar: comment.avatar,
        content: comment.content,
        time: comment.createdAt.toISOString(),
        isOwner: comment.isOwner,
        moderationStatus: comment.status,
        replyTo: replyProjection(comment.replyTo, admin),
    };
}
function formatCommentRow(comment, admin = false) {
    return {
        id: comment.id,
        author: comment.author,
        avatar: comment.avatar,
        content: comment.content,
        time: new Date(comment.created_at).toISOString(),
        isOwner: comment.is_owner,
        moderationStatus: comment.status,
        replyTo: comment.reply_to_id
            ? (replyProjection(comment.reply_author === null || comment.reply_author === undefined
                ? null
                : {
                    id: comment.reply_to_id,
                    author: comment.reply_author,
                    status: comment.reply_status ?? 'hidden',
                    deletedAt: comment.reply_deleted_at,
                }, admin) ?? { id: null, author: null })
            : null,
    };
}
function formatMomentItem(note, comments, counts, liked, alts, admin, reactions = []) {
    const linked = note.linkedArticle;
    return {
        id: note.id,
        content: note.content,
        images: note.images,
        imageAlts: note.images.map((url) => alts.get((0, media_references_1.managedMediaIds)([url])[0] ?? '') ?? ''),
        date: (note.publishedAt ?? note.createdAt).toISOString(),
        location: note.location,
        device: note.device,
        mood: note.mood,
        topics: note.topics,
        likes: note.likes,
        isLiked: liked.has(note.id),
        reactions: formatReactions(reactions, note.id),
        isPinned: note.isPinned,
        commentCount: counts.find((count) => count.moment_id === note.id)?.count ?? 0,
        comments: comments
            .filter((comment) => comment.moment_id === note.id)
            .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime() || a.id.localeCompare(b.id))
            .map((comment) => formatCommentRow(comment, admin)),
        linkedArticle: linked && linked.status === 'published' && !linked.deletedAt
            ? {
                id: String(linked.id),
                title: linked.title,
                summary: linked.summary,
                cover: linked.cover,
                url: `/articles/${linked.slug || linked.id}`,
            }
            : null,
        linkedLink: note.linkedLink,
        ...(admin
            ? {
                status: note.status,
                revision: note.revision,
                linkedArticleId: linked?.id ?? null,
                publishedAt: note.publishedAt?.toISOString() ?? null,
                createdAt: note.createdAt.toISOString(),
                updatedAt: note.updatedAt.toISOString(),
            }
            : {}),
    };
}
//# sourceMappingURL=moment-query.js.map