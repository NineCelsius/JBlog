"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.subscriptionContentHash = exports.promptContentHash = void 0;
exports.normalizedPost = normalizedPost;
exports.makeContentPlan = makeContentPlan;
const post_address_entity_1 = require("../../entities/post-address.entity");
const taxonomy_alias_entity_1 = require("../../entities/taxonomy-alias.entity");
const site_settings_entity_1 = require("../../entities/site-settings.entity");
const comment_policy_entity_1 = require("../../entities/comment-policy.entity");
const content_context_entity_1 = require("../../entities/content-context.entity");
const gallery_settings_entity_1 = require("../../entities/gallery-settings.entity");
const link_settings_entity_1 = require("../../entities/link-settings.entity");
const taxonomy_aliases_1 = require("../post/taxonomy-aliases");
const content_relation_plan_1 = require("./content-relation-plan");
const i18n_1 = require("../../common/i18n");
const content_import_hashes_1 = require("./content-import-hashes");
Object.defineProperty(exports, "promptContentHash", { enumerable: true, get: function () { return content_import_hashes_1.promptContentHash; } });
Object.defineProperty(exports, "subscriptionContentHash", { enumerable: true, get: function () { return content_import_hashes_1.subscriptionContentHash; } });
const content_import_media_plan_1 = require("./content-import-media-plan");
const content_import_plan_rows_1 = require("./content-import-plan-rows");
const content_import_plan_summary_1 = require("./content-import-plan-summary");
async function normalizedPost(em, values) {
    return {
        ...values,
        folder: await (0, taxonomy_aliases_1.canonicalTaxonomyLabel)(em, 'folders', values.folder.trim()),
        tags: [
            ...new Set(await Promise.all(values.tags.map((tag) => (0, taxonomy_aliases_1.canonicalTaxonomyLabel)(em, 'tags', tag.trim())))),
        ].sort(),
    };
}
async function makeContentPlan(params) {
    const { em, storage, input, includeSettings } = params;
    const context = await loadPlanContext(params);
    const errors = [];
    const requiredValues = [];
    const rowInput = { params, context, errors, requiredValues };
    const social = await (0, content_import_plan_rows_1.buildSocialRowPlans)(rowInput);
    const showcase = (0, content_import_plan_rows_1.buildShowcaseRowPlans)(rowInput);
    const media = await (0, content_import_media_plan_1.makeMediaImportPlan)(input, context.current, requiredValues, storage, includeSettings, errors);
    await checkTaxonomyLabels(em, input, errors);
    const relations = (0, content_relation_plan_1.makeRelationMapping)(context.current, input, { post: social.posts.postPlans, project: showcase.projects, gallery: showcase.gallery }, context.currentHash, (type, id) => (type === 'post' ? social.sourcePostHashes.get(id) : context.incomingHash(type, id)));
    errors.push(...relations.errors);
    return (0, content_import_plan_summary_1.assembleContentPlan)({ context, social, showcase, media, relations, errors, includeSettings });
}
async function loadPlanContext({ em, exporter, input, includeSettings }) {
    const current = await exporter.snapshot(false, em);
    const hashBase = (type, values) => type === 'post'
        ? (0, content_import_hashes_1.postContentHash)(values)
        : type === 'project'
            ? (0, content_import_hashes_1.projectContentHash)(values)
            : (0, content_import_hashes_1.galleryContentHash)(values);
    const currentHash = (0, content_relation_plan_1.createRelationHasher)(current, hashBase), incomingHash = (0, content_relation_plan_1.createRelationHasher)(input, hashBase);
    const [addresses, aliases, site, policy, context, gallerySettings, linkSettings] = await Promise.all([
        em.find(post_address_entity_1.PostAddress, {}, { orderBy: { slug: 'asc' } }),
        em.find(taxonomy_alias_entity_1.TaxonomyAlias, {}, { orderBy: { kind: 'asc', alias: 'asc' } }),
        em.findOneOrFail(site_settings_entity_1.SiteSettings, { id: 'default' }),
        em.findOneOrFail(comment_policy_entity_1.CommentPolicy, { id: 'default' }),
        em.findOneOrFail(content_context_entity_1.ContentContext, { id: 'default' }),
        em.findOneOrFail(gallery_settings_entity_1.GallerySettings, { id: 'default' }),
        em.findOneOrFail(link_settings_entity_1.LinkSettings, { id: 'default' }),
    ]);
    const basis = (0, content_import_hashes_1.calculateImportBasis)({
        generation: context.generation,
        current,
        aliases,
        addresses,
        includeSettings,
        site,
        policy,
        input,
        gallerySettings,
        linkSettings,
    });
    return { current, currentHash, incomingHash, addresses, site, policy, gallerySettings, linkSettings, basis };
}
async function checkTaxonomyLabels(em, input, errors) {
    for (const label of input.folders) {
        try {
            await (0, taxonomy_aliases_1.canonicalTaxonomyLabel)(em, 'folders', label);
        }
        catch {
            errors.push((0, i18n_1.zh)('backup.planFolderUnmapped', { label }));
        }
    }
    for (const tag of input.tags) {
        try {
            await (0, taxonomy_aliases_1.canonicalTaxonomyLabel)(em, 'tags', tag.label);
        }
        catch {
            errors.push((0, i18n_1.zh)('backup.planTagUnmapped', { label: tag.label }));
        }
    }
}
//# sourceMappingURL=content-import-plan.js.map