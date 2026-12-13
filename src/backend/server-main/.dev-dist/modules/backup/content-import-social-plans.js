"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildPostPlans = buildPostPlans;
exports.buildFlashPlans = buildFlashPlans;
exports.buildMomentPlans = buildMomentPlans;
const i18n_1 = require("../../common/i18n");
const content_import_hashes_1 = require("./content-import-hashes");
const content_import_plan_1 = require("./content-import-plan");
async function buildPostPlans(em, posts, incomingHash, existingPosts, occupiedSlugs, strategy, ticket, errors, requiredValues, sourcePostHashes) {
    const postPlans = [];
    let comments = 0;
    for (const source of posts) {
        let values = source.values;
        try {
            values = await (0, content_import_plan_1.normalizedPost)(em, source.values);
        }
        catch {
            errors.push((0, i18n_1.zh)('backup.planPostFolderUnmapped', { sourceId: source.sourceId }));
        }
        const hash = incomingHash('post', source.sourceId, values);
        sourcePostHashes.set(source.sourceId, hash);
        const duplicate = existingPosts.has(hash);
        const skip = strategy === 'skip' && duplicate;
        let slug = source.values.slug ?? '';
        let reason = (0, i18n_1.zh)(skip ? 'backup.planSkipSameWithComments' : duplicate ? 'backup.planPostCopy' : 'backup.planPostCreate');
        if (!skip && slug && occupiedSlugs.has(slug)) {
            slug = `${slug.slice(0, 90).replace(/-+$/, '')}-import-${ticket.slice(0, 8)}-${source.sourceId}`;
            reason = (0, i18n_1.zh)(duplicate ? 'backup.planPostCopyNewSlug' : 'backup.planPostCreateNewSlug');
        }
        if (!skip) {
            if (slug && occupiedSlugs.has(slug))
                errors.push((0, i18n_1.zh)('backup.planPostSlugConflict', { sourceId: source.sourceId }));
            if (slug)
                occupiedSlugs.add(slug);
            existingPosts.add(hash);
            comments += source.comments.length;
            requiredValues.push(values.cover, values.contentRaw, source.comments.map((comment) => comment.avatar));
        }
        postPlans.push({ sourceId: source.sourceId, title: source.values.title, skip, slug, reason });
    }
    return { postPlans, comments };
}
function buildFlashPlans(flashes, strategy, existingFlashes, requiredValues) {
    let comments = 0;
    const flashPlans = flashes.map((source) => {
        const hash = (0, content_import_hashes_1.flashContentHash)(source.values);
        const skip = strategy === 'skip' && existingFlashes.has(hash);
        if (!skip) {
            existingFlashes.add(hash);
            comments += source.comments.length;
            requiredValues.push(source.values.content, source.values.images, source.comments.map((comment) => comment.avatar));
        }
        return {
            sourceId: source.sourceId,
            title: source.values.content?.slice(0, 100) ?? '',
            skip,
            reason: (0, i18n_1.zh)(skip ? 'backup.planSkipSameWithComments' : 'backup.planFlashCreate'),
        };
    });
    return { flashPlans, comments };
}
function buildMomentPlans(moments, strategy, existingMoments, sourcePostHashes, currentPostHashes, currentPosts, postPlans, requiredValues, errors) {
    let comments = 0;
    const momentPlans = moments.map((source) => {
        const articleHash = source.values.linkedArticleId
            ? (sourcePostHashes.get(source.values.linkedArticleId) ?? null)
            : null;
        const hash = (0, content_import_hashes_1.momentContentHash)(source.values, articleHash);
        const skip = strategy === 'skip' && existingMoments.has(hash);
        const linkedArticleId = articleHash
            ? (currentPosts.find((post) => !post.deleted && currentPostHashes.get(post.sourceId) === articleHash)?.sourceId ??
                null)
            : null;
        if (!skip) {
            existingMoments.add(hash);
            comments += source.comments.filter((comment) => !comment.deleted).length;
            requiredValues.push(source.values.content, source.values.images, source.values.linkedLink, source.comments.filter((comment) => !comment.deleted).map((comment) => comment.avatar));
            if (source.values.linkedArticleId &&
                postPlans.find((post) => post.sourceId === source.values.linkedArticleId)?.skip &&
                !linkedArticleId)
                errors.push((0, i18n_1.zh)('backup.planMomentPostDeleted', { sourceId: source.sourceId }));
        }
        return {
            sourceId: source.sourceId,
            title: source.values.content?.slice(0, 100) ?? '',
            skip,
            linkedArticleId,
            reason: (0, i18n_1.zh)(skip ? 'backup.planSkipSameWithComments' : 'backup.planMomentCreate'),
        };
    });
    return { momentPlans, comments };
}
//# sourceMappingURL=content-import-social-plans.js.map