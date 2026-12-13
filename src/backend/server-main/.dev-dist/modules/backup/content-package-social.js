"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parsePackagePosts = parsePackagePosts;
exports.parsePackageFlashes = parsePackageFlashes;
exports.parsePackageMoments = parsePackageMoments;
exports.parsePackageGuestbook = parsePackageGuestbook;
const save_post_dto_1 = require("../post/dto/save-post.dto");
const admin_flash_controller_1 = require("../flash/admin-flash.controller");
const moment_dto_1 = require("../moment/moment.dto");
const moment_values_1 = require("../moment/moment-values");
const moment_comment_entity_1 = require("../../entities/moment-comment.entity");
const flash_comment_entity_1 = require("../../entities/flash-comment.entity");
const guestbook_message_entity_1 = require("../../entities/guestbook-message.entity");
const comment_entity_1 = require("../../entities/comment.entity");
const content_package_helpers_1 = require("./content-package-helpers");
function parsePackagePosts(rawPosts, relations) {
    let commentsTotal = 0;
    const posts = (0, content_package_helpers_1.array)(rawPosts, 'posts', 1000).map((value, index) => {
        const path = `posts[${index}]`;
        const item = (0, content_package_helpers_1.record)(value, path, ['sourceId', 'createdAt', 'publishedAt', 'deleted', 'values', 'comments']);
        const values = (0, content_package_helpers_1.dto)(save_post_dto_1.SavePostDto, item.values, `${path}.values`);
        values.relatedContent = relations(item.values.relatedContent, `${path}.relatedContent`, 'post', (0, content_package_helpers_1.number)(item.sourceId, `${path}.sourceId`));
        if ('revision' in item.values ||
            (values.cover && !(0, content_package_helpers_1.packageImageUrl)(values.cover)) ||
            values.tags.some((tag) => !tag.trim()))
            (0, content_package_helpers_1.fail)(`${path}.values`);
        const comments = (0, content_package_helpers_1.array)(item.comments, `${path}.comments`, 10000).map((rowVal) => {
            const row = (0, content_package_helpers_1.record)(rowVal, `${path}.comments`, [
                'sourceId',
                'parentId',
                'author',
                'avatar',
                'content',
                'isOwner',
                'status',
                'createdAt',
            ]);
            const avatar = (0, content_package_helpers_1.text)(row.avatar, 'package.fieldCommentAvatar', 2048);
            if (!(0, content_package_helpers_1.packageImageUrl)(avatar) || !comment_entity_1.COMMENT_STATUSES.includes(row.status))
                (0, content_package_helpers_1.fail)('package.fieldCommentStatusOrAvatar');
            return {
                sourceId: (0, content_package_helpers_1.number)(row.sourceId, 'package.fieldCommentId'),
                parentId: row.parentId === null ? null : (0, content_package_helpers_1.number)(row.parentId, 'package.fieldCommentParentId'),
                author: (0, content_package_helpers_1.text)(row.author, 'package.fieldCommentAuthor', 80, 1),
                avatar,
                content: (0, content_package_helpers_1.text)(row.content, 'package.fieldCommentContent', 1000, 1),
                isOwner: (0, content_package_helpers_1.boolean)(row.isOwner, 'package.fieldCommentIsOwner'),
                status: row.status,
                createdAt: (0, content_package_helpers_1.date)(row.createdAt, 'package.fieldCommentCreatedAt'),
            };
        });
        commentsTotal += comments.length;
        const map = new Map(comments.map((comment) => [comment.sourceId, comment]));
        if (map.size !== comments.length)
            (0, content_package_helpers_1.fail)('package.fieldCommentIdDuplicate');
        for (const comment of comments) {
            let cursor = comment;
            let depth = 0;
            while (cursor.parentId !== null) {
                const parent = map.get(cursor.parentId);
                if (!parent || ++depth > 2)
                    (0, content_package_helpers_1.fail)('package.fieldCommentNesting');
                cursor = parent;
            }
        }
        return {
            sourceId: (0, content_package_helpers_1.number)(item.sourceId, `${path}.sourceId`),
            createdAt: (0, content_package_helpers_1.date)(item.createdAt, `${path}.createdAt`),
            publishedAt: (0, content_package_helpers_1.date)(item.publishedAt, `${path}.publishedAt`),
            deleted: (0, content_package_helpers_1.boolean)(item.deleted, `${path}.deleted`),
            values,
            comments,
        };
    });
    if (new Set(posts.map((post) => post.sourceId)).size !== posts.length)
        (0, content_package_helpers_1.fail)('package.fieldPostIdDuplicate');
    return { posts, commentsCount: commentsTotal };
}
function parsePackageFlashes(rawFlashes, version) {
    let commentsTotal = 0;
    const flashes = (0, content_package_helpers_1.array)(rawFlashes, 'flashes', 2000).map((value, index) => {
        const row = (0, content_package_helpers_1.record)(value, `flashes[${index}]`, ['sourceId', 'createdAt', 'values', 'comments']);
        const values = (0, content_package_helpers_1.dto)(admin_flash_controller_1.SaveFlashDto, row.values, 'package.fieldFlashValues');
        if (!values.content?.trim() ||
            (values.images ?? []).some((url) => !(0, content_package_helpers_1.packageImageUrl)(url)) ||
            (values.tags ?? []).some((tag) => !tag.trim()))
            (0, content_package_helpers_1.fail)('package.fieldFlashContent');
        const withStatus = version >= 13;
        const comments = (0, content_package_helpers_1.array)(row.comments, 'package.fieldFlashComment', 10000).map((commentVal) => {
            const comment = (0, content_package_helpers_1.record)(commentVal, 'package.fieldFlashComment', [
                'author',
                'avatar',
                'content',
                'createdAt',
                ...(withStatus ? ['status'] : []),
            ]);
            const avatar = (0, content_package_helpers_1.text)(comment.avatar, 'package.fieldFlashCommentAvatar', 2048);
            if (!(0, content_package_helpers_1.packageImageUrl)(avatar))
                (0, content_package_helpers_1.fail)('package.fieldFlashCommentAvatar');
            if (withStatus && !flash_comment_entity_1.FLASH_COMMENT_STATUSES.includes(comment.status))
                (0, content_package_helpers_1.fail)('package.fieldFlashCommentStatus');
            return {
                author: (0, content_package_helpers_1.text)(comment.author, 'package.fieldFlashCommentAuthor', 80, 1),
                avatar,
                content: (0, content_package_helpers_1.text)(comment.content, 'package.fieldFlashCommentContent', 1000, 1),
                status: withStatus ? comment.status : 'published',
                createdAt: (0, content_package_helpers_1.date)(comment.createdAt, 'package.fieldFlashCommentCreatedAt'),
            };
        });
        commentsTotal += comments.length;
        return {
            sourceId: (0, content_package_helpers_1.text)(row.sourceId, 'package.fieldFlashId', 120, 1),
            createdAt: (0, content_package_helpers_1.date)(row.createdAt, 'package.fieldFlashCreatedAt'),
            values,
            comments,
        };
    });
    if (new Set(flashes.map((flash) => flash.sourceId)).size !== flashes.length)
        (0, content_package_helpers_1.fail)('package.fieldCommentsTotalOrFlashIdDuplicate');
    return { flashes, commentsCount: commentsTotal };
}
function parsePackageMoments(rawMoments, version, posts) {
    let commentsTotal = 0;
    const moments = (0, content_package_helpers_1.array)(version === 1 ? [] : rawMoments, 'moments', 2000).map((value, index) => {
        const path = `moments[${index}]`;
        const row = (0, content_package_helpers_1.record)(value, path, ['sourceId', 'createdAt', 'publishedAt', 'deleted', 'values', 'comments']);
        const rawValues = (0, content_package_helpers_1.dto)(moment_dto_1.SaveMomentDto, row.values, `${path}.values`);
        if ('requestId' in row.values || 'revision' in row.values || !rawValues.content?.trim())
            (0, content_package_helpers_1.fail)(`${path}.values`);
        const values = (0, moment_values_1.momentValues)(rawValues);
        if (values.linkedArticleId && !posts.some((post) => post.sourceId === values.linkedArticleId))
            (0, content_package_helpers_1.fail)('package.fieldMomentArticleMissing');
        const comments = (0, content_package_helpers_1.array)(row.comments, `${path}.comments`, 10000).map((item) => parseMomentComment(item, version));
        if (new Set(comments.map((comment) => comment.sourceId)).size !== comments.length)
            (0, content_package_helpers_1.fail)('package.fieldMomentCommentIdDuplicate');
        assertMomentReplies(comments);
        commentsTotal += comments.length;
        return {
            sourceId: (0, content_package_helpers_1.text)(row.sourceId, 'package.fieldMomentId', 120, 1),
            createdAt: (0, content_package_helpers_1.date)(row.createdAt, 'package.fieldMomentCreatedAt'),
            publishedAt: row.publishedAt === null ? null : (0, content_package_helpers_1.date)(row.publishedAt, 'package.fieldMomentPublishedAt'),
            deleted: (0, content_package_helpers_1.boolean)(row.deleted, 'package.fieldMomentDeleted'),
            values,
            comments,
        };
    });
    if (new Set(moments.map((note) => note.sourceId)).size !== moments.length)
        (0, content_package_helpers_1.fail)('package.fieldMomentIdDuplicate');
    return { moments, commentsCount: commentsTotal };
}
function parseMomentComment(value, version) {
    const comment = (0, content_package_helpers_1.record)(value, 'package.fieldMomentComment', [
        'sourceId',
        'author',
        'avatar',
        'content',
        'isOwner',
        'status',
        'deleted',
        'createdAt',
        ...(version >= 19 ? ['replyToId'] : []),
    ]);
    if (version >= 19 && !('replyToId' in comment))
        (0, content_package_helpers_1.fail)('package.fieldMomentCommentReply');
    if (comment.replyToId !== undefined && comment.replyToId !== null && typeof comment.replyToId !== 'string')
        (0, content_package_helpers_1.fail)('package.fieldMomentCommentReply');
    if (!moment_comment_entity_1.MOMENT_COMMENT_STATUSES.includes(comment.status))
        (0, content_package_helpers_1.fail)('package.fieldMomentCommentStatus');
    return {
        sourceId: (0, content_package_helpers_1.text)(comment.sourceId, 'package.fieldMomentCommentId', 120, 1),
        author: (0, content_package_helpers_1.text)(comment.author, 'package.fieldMomentCommentAuthor', 80, 1),
        avatar: (0, moment_values_1.momentUrl)((0, content_package_helpers_1.text)(comment.avatar, 'package.fieldMomentCommentAvatar', 2048), true, true),
        content: (0, content_package_helpers_1.text)(comment.content, 'package.fieldMomentCommentContent', 1000, 1),
        isOwner: (0, content_package_helpers_1.boolean)(comment.isOwner, 'package.fieldMomentCommentIsOwner'),
        status: comment.status,
        deleted: (0, content_package_helpers_1.boolean)(comment.deleted, 'package.fieldMomentCommentDeleted'),
        createdAt: (0, content_package_helpers_1.date)(comment.createdAt, 'package.fieldMomentCommentCreatedAt'),
        replyToId: comment.replyToId ?? null,
    };
}
function assertMomentReplies(comments) {
    const targets = new Map(comments.map((comment) => [comment.sourceId, comment.replyToId]));
    for (const comment of comments) {
        const seen = new Set([comment.sourceId]);
        let next = comment.replyToId;
        while (next !== null) {
            if (!targets.has(next) || seen.has(next))
                (0, content_package_helpers_1.fail)('package.fieldMomentCommentReply');
            seen.add(next);
            next = targets.get(next) ?? null;
        }
    }
}
function parsePackageGuestbook(rawGuestbook, version) {
    const guestbook = (0, content_package_helpers_1.array)(version >= 3 ? rawGuestbook : [], 'guestbook', 2000).map((value, index) => {
        const path = `guestbook[${index}]`;
        const row = (0, content_package_helpers_1.record)(value, path, [
            'sourceId',
            'createdAt',
            'deleted',
            'author',
            'avatar',
            'content',
            'isOwner',
            'status',
            'isPinned',
            'replyToId',
            ...(version >= 11 ? ['browser', 'region'] : []),
        ]);
        const avatar = (0, content_package_helpers_1.text)(row.avatar, `${path}.avatar`, 2048);
        if (!(0, content_package_helpers_1.packageImageUrl)(avatar) || !guestbook_message_entity_1.GUESTBOOK_STATUSES.includes(row.status))
            (0, content_package_helpers_1.fail)(path);
        return {
            sourceId: (0, content_package_helpers_1.number)(row.sourceId, `${path}.sourceId`),
            createdAt: (0, content_package_helpers_1.date)(row.createdAt, `${path}.createdAt`),
            deleted: (0, content_package_helpers_1.boolean)(row.deleted, `${path}.deleted`),
            author: (0, content_package_helpers_1.text)(row.author, `${path}.author`, 80, 1),
            avatar,
            content: (0, content_package_helpers_1.text)(row.content, `${path}.content`, 500, 1),
            isOwner: (0, content_package_helpers_1.boolean)(row.isOwner, `${path}.isOwner`),
            status: row.status,
            isPinned: (0, content_package_helpers_1.boolean)(row.isPinned, `${path}.isPinned`),
            replyToId: row.replyToId === null ? null : (0, content_package_helpers_1.number)(row.replyToId, `${path}.replyToId`),
            ...(row.browser !== undefined ? { browser: (0, content_package_helpers_1.text)(row.browser, `${path}.browser`, 40) } : {}),
            ...(row.region !== undefined ? { region: (0, content_package_helpers_1.text)(row.region, `${path}.region`, 40) } : {}),
        };
    });
    const guestbookById = new Map(guestbook.map((message) => [message.sourceId, message]));
    if (guestbookById.size !== guestbook.length)
        (0, content_package_helpers_1.fail)('package.fieldGuestbookIdDuplicate');
    const checked = new Set();
    for (const message of guestbook) {
        const path = new Set();
        let id = message.sourceId;
        while (id !== null && !checked.has(id)) {
            const current = guestbookById.get(id);
            if (!current || path.has(id))
                (0, content_package_helpers_1.fail)('package.fieldGuestbookReplyLoop');
            path.add(id);
            id = current.replyToId;
        }
        for (const cycleId of path)
            checked.add(cycleId);
    }
    return guestbook;
}
//# sourceMappingURL=content-package-social.js.map