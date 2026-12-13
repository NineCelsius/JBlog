"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.importMediaAssets = importMediaAssets;
exports.importTaxonomies = importTaxonomies;
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const post_folder_entity_1 = require("../../entities/post-folder.entity");
const post_tag_entity_1 = require("../../entities/post-tag.entity");
const taxonomy_aliases_1 = require("../post/taxonomy-aliases");
async function importMediaAssets(em, storage, current, payload, written, result) {
    for (const plan of current.media) {
        if (plan.skip)
            continue;
        const source = payload.media.find((asset) => asset.id === plan.id);
        if (!source)
            continue;
        if (plan.writeFile && source.base64) {
            await storage.put(`${source.id}.webp`, Buffer.from(source.base64, 'base64'));
            written.push(`${source.id}.webp`);
            result.files += 1;
        }
        if (plan.create) {
            em.create(media_asset_entity_1.MediaAsset, {
                id: source.id,
                originalName: source.name,
                storageKey: `${source.id}.webp`,
                mimeType: 'image/webp',
                byteSize: source.byteSize,
                width: source.width,
                height: source.height,
                sha256: source.sha256,
                alt: source.alt,
                description: source.description ?? '',
                createdAt: new Date(source.createdAt),
                deletedAt: source.deleted ? new Date() : undefined,
            });
            result.media += 1;
        }
    }
    await em.flush();
}
async function importTaxonomies(em, payload) {
    for (const folder of payload.folders) {
        const label = await (0, taxonomy_aliases_1.canonicalTaxonomyLabel)(em, 'folders', folder);
        if (!(await em.findOne(post_folder_entity_1.PostFolder, { label })))
            em.create(post_folder_entity_1.PostFolder, { label });
    }
    for (const tag of payload.tags) {
        const label = await (0, taxonomy_aliases_1.canonicalTaxonomyLabel)(em, 'tags', tag.label);
        if (!(await em.findOne(post_tag_entity_1.PostTag, { label })))
            em.create(post_tag_entity_1.PostTag, { label, slug: label, color: tag.color, count: 0 });
    }
    await em.flush();
}
//# sourceMappingURL=content-import-media.js.map