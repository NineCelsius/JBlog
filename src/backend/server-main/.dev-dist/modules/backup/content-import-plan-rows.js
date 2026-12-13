"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSocialRowPlans = buildSocialRowPlans;
exports.buildShowcaseRowPlans = buildShowcaseRowPlans;
const content_guestbook_plan_1 = require("./content-guestbook-plan");
const content_import_hashes_1 = require("./content-import-hashes");
const content_import_social_plans_1 = require("./content-import-social-plans");
const content_import_item_plans_1 = require("./content-import-item-plans");
async function buildSocialRowPlans({ params, context, errors, requiredValues }) {
    const { em, input, strategy, ticket } = params;
    const { current, currentHash, incomingHash, addresses } = context;
    const existingPosts = new Set(current.posts.map((post) => currentHash('post', post.sourceId)));
    const existingFlashes = new Set(current.flashes.map((flash) => (0, content_import_hashes_1.flashContentHash)(flash.values)));
    const currentPostHashes = new Map(current.posts.map((post) => [post.sourceId, currentHash('post', post.sourceId)]));
    const sourcePostHashes = new Map();
    const existingMoments = new Set(current.moments
        .filter((note) => !note.deleted)
        .map((note) => (0, content_import_hashes_1.momentContentHash)(note.values, note.values.linkedArticleId ? (currentPostHashes.get(note.values.linkedArticleId) ?? null) : null)));
    const occupiedSlugs = new Set(addresses.map((address) => address.slug));
    const posts = await (0, content_import_social_plans_1.buildPostPlans)(em, input.posts, incomingHash, existingPosts, occupiedSlugs, strategy, ticket, errors, requiredValues, sourcePostHashes);
    const flashes = (0, content_import_social_plans_1.buildFlashPlans)(input.flashes, strategy, existingFlashes, requiredValues);
    const moments = (0, content_import_social_plans_1.buildMomentPlans)(input.moments ?? [], strategy, existingMoments, sourcePostHashes, currentPostHashes, current.posts, posts.postPlans, requiredValues, errors);
    const guestbook = guestbookRowPlans(current, input, strategy, requiredValues);
    return { posts, flashes, moments, guestbook, sourcePostHashes };
}
function guestbookRowPlans(current, input, strategy, requiredValues) {
    const guestbookPlans = (0, content_guestbook_plan_1.guestbookImportPlan)(current.guestbook, input.guestbook ?? [], strategy);
    const guestbookById = new Map((input.guestbook ?? []).map((message) => [message.sourceId, message]));
    for (const plan of guestbookPlans) {
        const source = guestbookById.get(plan.sourceId);
        if (!plan.skip && !source.deleted)
            requiredValues.push(source.avatar);
    }
    return guestbookPlans;
}
function buildShowcaseRowPlans({ params, context, requiredValues }) {
    const { input, strategy } = params;
    const { current, currentHash, incomingHash } = context;
    const existingGallery = new Set(current.gallery.filter((photo) => !photo.deleted).map((photo) => currentHash('gallery', photo.sourceId)));
    const gallery = (0, content_import_item_plans_1.buildGalleryPlans)(input.gallery ?? [], strategy, existingGallery, incomingHash, requiredValues);
    const existingProjects = new Set(current.projects.filter((project) => !project.deleted).map((project) => currentHash('project', project.sourceId)));
    const projects = (0, content_import_item_plans_1.buildProjectPlans)(input.projects ?? [], strategy, existingProjects, incomingHash, requiredValues);
    const occupiedLinks = new Set(current.links.filter((link) => !link.deleted).map((link) => link.values.url));
    const links = (0, content_import_item_plans_1.buildLinkPlans)(input.links ?? [], strategy, occupiedLinks, requiredValues);
    const existingPrompts = new Set((current.prompts ?? []).map((prompt) => (0, content_import_hashes_1.promptContentHash)(prompt.values)));
    const prompts = (0, content_import_item_plans_1.buildPromptPlans)(input.prompts ?? [], strategy, existingPrompts, requiredValues);
    const existingSubscriptions = new Set((current.subscriptions ?? []).map((subscription) => (0, content_import_hashes_1.subscriptionContentHash)(subscription.values)));
    const subscriptions = (0, content_import_item_plans_1.buildSubscriptionPlans)(input.subscriptions ?? [], strategy, existingSubscriptions, requiredValues);
    return { gallery, projects, links, prompts, subscriptions };
}
//# sourceMappingURL=content-import-plan-rows.js.map