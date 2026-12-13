"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toMediaDto = toMediaDto;
exports.buildMediaFilter = buildMediaFilter;
exports.formatMediaReference = formatMediaReference;
const core_1 = require("@mikro-orm/core");
const class_validator_1 = require("class-validator");
const i18n_1 = require("../../common/i18n");
const media_references_1 = require("./media-references");
function toMediaDto(asset) {
    return {
        id: asset.id,
        name: asset.originalName,
        url: (0, media_references_1.mediaUrl)(asset.id),
        alt: asset.alt,
        description: asset.description,
        width: asset.width,
        height: asset.height,
        byteSize: asset.byteSize,
        mimeType: asset.mimeType,
        createdAt: asset.createdAt.toISOString(),
        deleted: !!asset.deletedAt,
    };
}
function buildMediaFilter(query) {
    const conditions = [{ deletedAt: query.deleted ? { $ne: null } : null }];
    if (query.search) {
        const pattern = `%${query.search.replace(/[\\%_]/g, '\\$&')}%`;
        conditions.push({
            $or: [
                { originalName: { $ilike: pattern } },
                { alt: { $ilike: pattern } },
                { description: { $ilike: pattern } },
                ...((0, class_validator_1.isUUID)(query.search) ? [{ id: query.search }] : []),
            ],
        });
    }
    if (query.orientation) {
        const operator = { landscape: '>', portrait: '<', square: '=' }[query.orientation];
        conditions.push({ [(0, core_1.raw)((alias) => `(${alias}.width ${operator} ${alias}.height)`)]: true });
    }
    if (query.usage) {
        conditions.push({
            [(0, core_1.raw)((alias) => `(exists (select 1 from media_reference r where r.asset_id = ${alias}.id))`)]: query.usage === 'used',
        });
    }
    return { $and: conditions };
}
function formatMediaReference(item, locale) {
    const title = item.post?.title ??
        item.flashNote?.content.slice(0, 100) ??
        item.moment?.content.slice(0, 100) ??
        item.guestbookMessage?.content.slice(0, 100) ??
        item.galleryPhoto?.title ??
        item.albumPhoto?.album.title ??
        item.project?.title ??
        item.subscription?.name ??
        item.friendLink?.name ??
        item.imagePrompt?.title ??
        (0, i18n_1.translate)(locale, 'media.referenceSiteAvatar');
    let url = '/admin/site';
    if (item.momentComment && item.moment) {
        url = `/admin/moments?comments=${encodeURIComponent(item.moment.id)}&commentId=${encodeURIComponent(item.momentComment.id)}`;
    }
    else if (item.flashComment && item.flashNote) {
        url = `/admin/flashes?comments=${encodeURIComponent(item.flashNote.id)}&commentId=${encodeURIComponent(item.flashComment.id)}`;
    }
    else if (item.comment) {
        url = `/admin/comments?commentId=${item.comment.id}`;
    }
    else if (item.post) {
        url = `/admin/posts/${item.post.id}`;
    }
    else if (item.flashNote) {
        url = `/admin/flashes?edit=${encodeURIComponent(item.flashNote.id)}`;
    }
    else if (item.moment) {
        url = `/admin/moments/${encodeURIComponent(item.moment.id)}`;
    }
    else if (item.guestbookMessage) {
        url = `/admin/guestbook?focus=${item.guestbookMessage.id}`;
    }
    else if (item.galleryPhoto) {
        url = `/admin/gallery/${item.galleryPhoto.id}`;
    }
    else if (item.albumPhoto) {
        url = `/admin/albums/${item.albumPhoto.album.id}`;
    }
    else if (item.project) {
        url = `/admin/projects/${item.project.id}`;
    }
    else if (item.subscription) {
        url = `/admin/subscriptions/${item.subscription.id}`;
    }
    else if (item.friendLink) {
        url = `/admin/links/${item.friendLink.id}`;
    }
    else if (item.imagePrompt) {
        url = `/prompts?edit=${item.imagePrompt.id}`;
    }
    return {
        kind: item.kind,
        revision: item.revision,
        title,
        url,
    };
}
//# sourceMappingURL=media-query.js.map