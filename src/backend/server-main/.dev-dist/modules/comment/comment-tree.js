"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildCommentTree = buildCommentTree;
function buildCommentTree(rows) {
    const nodes = new Map();
    const roots = [];
    for (const row of rows) {
        nodes.set(row.id, {
            id: row.id,
            author: row.authorName,
            avatar: row.authorAvatar,
            content: row.content,
            time: row.createdAt.toISOString(),
            likes: row.likes,
            liked: row.liked ?? false,
            isOwner: row.isOwner,
            replies: [],
        });
    }
    for (const row of rows) {
        const node = nodes.get(row.id);
        if (!node)
            continue;
        const parent = row.parentId === null ? undefined : nodes.get(row.parentId);
        if (parent)
            parent.replies.push(node);
        else
            roots.push(node);
    }
    return roots;
}
//# sourceMappingURL=comment-tree.js.map