"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildGalleryPlans = buildGalleryPlans;
exports.buildProjectPlans = buildProjectPlans;
exports.buildLinkPlans = buildLinkPlans;
exports.buildPromptPlans = buildPromptPlans;
exports.buildSubscriptionPlans = buildSubscriptionPlans;
const i18n_1 = require("../../common/i18n");
const content_import_hashes_1 = require("./content-import-hashes");
function buildGalleryPlans(gallery, strategy, existingGallery, incomingHash, requiredValues) {
    return gallery.map((source) => {
        const hash = incomingHash('gallery', source.sourceId);
        const skip = source.deleted || (strategy === 'skip' && existingGallery.has(hash));
        if (!skip) {
            existingGallery.add(hash);
            if (source.values.mediaId)
                requiredValues.push(`/api/v1/media/${source.values.mediaId}.webp`);
        }
        return {
            sourceId: source.sourceId,
            title: source.values.title,
            skip,
            reason: (0, i18n_1.zh)(source.deleted
                ? 'backup.planGallerySkipDeleted'
                : skip
                    ? 'backup.planGallerySkipSame'
                    : 'backup.planGalleryCreate'),
        };
    });
}
function buildProjectPlans(projects, strategy, existingProjects, incomingHash, requiredValues) {
    return projects.map((source) => {
        const hash = incomingHash('project', source.sourceId);
        const skip = source.deleted || (strategy === 'skip' && existingProjects.has(hash));
        if (!skip) {
            existingProjects.add(hash);
            if (source.values.coverMediaId)
                requiredValues.push(`/api/v1/media/${source.values.coverMediaId}.webp`);
        }
        return {
            sourceId: source.sourceId,
            title: source.values.title,
            skip,
            reason: (0, i18n_1.zh)(source.deleted
                ? 'backup.planProjectSkipDeleted'
                : skip
                    ? 'backup.planProjectSkipSame'
                    : 'backup.planProjectCreate'),
        };
    });
}
function buildLinkPlans(links, strategy, occupiedLinks, requiredValues) {
    return links.map((source) => {
        const duplicate = occupiedLinks.has(source.values.url);
        const skip = source.deleted || (strategy === 'skip' && duplicate);
        if (!skip) {
            occupiedLinks.add(source.values.url);
            if (source.values.logoMediaId)
                requiredValues.push(`/api/v1/media/${source.values.logoMediaId}.webp`);
        }
        return {
            sourceId: source.sourceId,
            title: source.values.name,
            skip,
            reason: (0, i18n_1.zh)(source.deleted
                ? 'backup.planLinkSkipDeleted'
                : skip
                    ? 'backup.planLinkSkipSame'
                    : duplicate
                        ? 'backup.planLinkCopy'
                        : 'backup.planLinkCreate'),
        };
    });
}
function buildPromptPlans(prompts, strategy, existingPrompts, requiredValues) {
    return prompts.map((source) => {
        const hash = (0, content_import_hashes_1.promptContentHash)(source.values);
        const skip = strategy === 'skip' && existingPrompts.has(hash);
        if (!skip) {
            existingPrompts.add(hash);
            if (source.values.mediaId)
                requiredValues.push(`/api/v1/media/${source.values.mediaId}.webp`);
        }
        return {
            sourceId: source.sourceId,
            title: source.values.title,
            skip,
            reason: (0, i18n_1.zh)(skip ? 'backup.planPromptSkipSame' : 'backup.planPromptCreate'),
        };
    });
}
function buildSubscriptionPlans(subscriptions, strategy, existingSubscriptions, requiredValues) {
    return subscriptions.map((source) => {
        const hash = (0, content_import_hashes_1.subscriptionContentHash)(source.values);
        const skip = source.deleted || (strategy === 'skip' && existingSubscriptions.has(hash));
        if (!skip) {
            existingSubscriptions.add(hash);
            if (source.values.iconMediaId)
                requiredValues.push(`/api/v1/media/${source.values.iconMediaId}.webp`);
        }
        return {
            sourceId: source.sourceId,
            title: source.values.name,
            skip,
            reason: (0, i18n_1.zh)(source.deleted
                ? 'backup.planSubscriptionSkipDeleted'
                : skip
                    ? 'backup.planSubscriptionSkipSame'
                    : 'backup.planSubscriptionCreate'),
        };
    });
}
//# sourceMappingURL=content-import-item-plans.js.map