"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assembleContentPlan = assembleContentPlan;
const created = (rows) => rows.filter((item) => !item.skip).length;
const skipped = (rows) => rows.filter((item) => item.skip).length;
function planCounts({ social, showcase, media, includeSettings }) {
    const { posts, flashes, moments, guestbook } = social;
    const { gallery, projects, links, prompts, subscriptions } = showcase;
    const rows = [
        posts.postPlans,
        flashes.flashPlans,
        moments.momentPlans,
        guestbook,
        gallery,
        projects,
        links,
        prompts,
        subscriptions,
    ];
    return {
        posts: created(posts.postPlans),
        flashes: created(flashes.flashPlans),
        moments: created(moments.momentPlans),
        guestbook: created(guestbook),
        gallery: created(gallery),
        projects: created(projects),
        links: created(links),
        prompts: created(prompts),
        subscriptions: created(subscriptions),
        comments: posts.comments + flashes.comments + moments.comments,
        skipped: rows.reduce((sum, items) => sum + skipped(items), 0),
        media: media.filter((item) => item.create).length,
        files: media.filter((item) => item.writeFile).length,
        settings: includeSettings,
    };
}
function assembleContentPlan(input) {
    const { context, social, showcase, media, relations, errors } = input;
    return {
        basis: context.basis,
        relationMapping: relations.mapping,
        omittedRelations: relations.omitted,
        ready: errors.length === 0,
        errors: [...new Set(errors)],
        posts: social.posts.postPlans,
        flashes: social.flashes.flashPlans,
        moments: social.moments.momentPlans,
        guestbook: social.guestbook,
        gallery: showcase.gallery,
        projects: showcase.projects,
        links: showcase.links,
        prompts: showcase.prompts,
        subscriptions: showcase.subscriptions,
        media,
        counts: planCounts(input),
        siteRevision: context.site.revision,
        policyRevision: context.policy.revision,
        gallerySettingsRevision: context.gallerySettings.revision,
        linkSettingsRevision: context.linkSettings.revision,
    };
}
//# sourceMappingURL=content-import-plan-summary.js.map