"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SORT_FIELD_MAP = exports.POST_NOT_FOUND = void 0;
exports.contentUpdatedAt = contentUpdatedAt;
exports.buildPostWhere = buildPostWhere;
exports.toPostItemDto = toPostItemDto;
exports.POST_NOT_FOUND = 1001;
function contentUpdatedAt(publishedAt, revisedAt) {
    return revisedAt && revisedAt > publishedAt ? revisedAt : publishedAt;
}
exports.SORT_FIELD_MAP = { date: 'publishedAt', views: 'views', likes: 'likes' };
function buildPostWhere(query) {
    const where = { status: 'published', deletedAt: null };
    if (query.category && query.category !== 'all')
        where.category = query.category;
    if (query.pinned !== undefined)
        where.pinned = query.pinned;
    if (query.folder)
        where.folder = query.folder;
    if (query.tag)
        where.tags = { slug: query.tag };
    if (query.search) {
        const kw = '%' + query.search.replace(/[\\%_]/g, (char) => '\\' + char) + '%';
        where.$or = [
            { title: { $ilike: kw } },
            { summary: { $ilike: kw } },
            { contentRaw: { $ilike: kw } },
            { tags: { label: { $ilike: kw } } },
        ];
    }
    return where;
}
function toPostItemDto(post) {
    return {
        id: post.id,
        slug: post.slug,
        title: post.title,
        summary: post.summary,
        cover: post.cover ?? undefined,
        tags: post.tags.getItems().map((t) => ({ label: t.label, color: t.color })),
        category: post.category,
        readTime: post.readTimeMinutes,
        likes: post.likes,
        views: post.views,
        comments: post.commentCount,
        date: post.publishedAt.toISOString(),
        folder: post.folder,
        pinned: post.pinned,
    };
}
//# sourceMappingURL=post-query.js.map