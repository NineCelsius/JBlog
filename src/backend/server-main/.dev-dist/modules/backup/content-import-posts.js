"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.importPosts = importPosts;
const post_entity_1 = require("../../entities/post.entity");
const comment_entity_1 = require("../../entities/comment.entity");
const media_references_1 = require("../media/media-references");
const comment_visibility_1 = require("../comment/comment-visibility");
const content_import_plan_1 = require("./content-import-plan");
const i18n_1 = require("../../common/i18n");
async function importPosts(em, posts, current, payload, result) {
    for (const source of payload.posts) {
        const plan = current.posts.find((post) => post.sourceId === source.sourceId);
        if (plan.skip)
            continue;
        const saved = await posts.save(null, { ...(await (0, content_import_plan_1.normalizedPost)(em, source.values)), relatedContent: [], slug: plan.slug, status: 'draft' }, (0, i18n_1.zh)('post.revisionReason.import'));
        const post = await em.findOneOrFail(post_entity_1.Post, { id: saved.id });
        post.createdAt = new Date(source.createdAt);
        post.publishedAt = new Date(source.publishedAt);
        const map = new Map();
        const sourceComments = new Map(source.comments.map((comment) => [comment.sourceId, comment]));
        const depth = (comment) => comment.parentId === null ? 0 : sourceComments.get(comment.parentId)?.parentId === null ? 1 : 2;
        const ordered = [...source.comments].sort((a, b) => depth(a) - depth(b) || a.sourceId - b.sourceId);
        for (const comment of ordered) {
            const parent = comment.parentId === null ? undefined : map.get(comment.parentId);
            const created = em.create(comment_entity_1.Comment, {
                post,
                parent,
                depth: parent ? parent.depth + 1 : 0,
                authorSnapshot: { name: comment.author, avatar: comment.avatar || '/avatar.svg' },
                content: comment.content,
                isOwner: comment.isOwner,
                status: comment.status,
                likes: 0,
                createdAt: new Date(comment.createdAt),
            });
            map.set(comment.sourceId, created);
            result.comments += 1;
        }
        await em.flush();
        for (const comment of map.values())
            await (0, media_references_1.synchronizeMediaReferences)(em, `comment:${comment.id}`, 'comment', [comment.authorSnapshot.avatar], {
                post,
                comment,
            });
        post.commentCount = await em.count(comment_entity_1.Comment, { post, ...(0, comment_visibility_1.visibleCommentWhere)() });
        await em.flush();
        result.posts.push({ sourceId: source.sourceId, id: post.id });
    }
}
//# sourceMappingURL=content-import-posts.js.map