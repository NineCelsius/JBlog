"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.importGallery = importGallery;
const gallery_photo_entity_1 = require("../../entities/gallery-photo.entity");
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const media_references_1 = require("../media/media-references");
async function importGallery(em, payload, plan, result) {
    for (const source of payload.gallery ?? []) {
        const target = plan.gallery.find((photo) => photo.sourceId === source.sourceId);
        if (target.skip)
            continue;
        const { mediaId, ...values } = source.values;
        const photo = em.create(gallery_photo_entity_1.GalleryPhoto, {
            ...values,
            relatedContent: [],
            status: 'draft',
            media: mediaId ? em.getReference(media_asset_entity_1.MediaAsset, mediaId) : null,
            createdAt: new Date(source.createdAt),
            publishedAt: source.publishedAt ? new Date(source.publishedAt) : null,
        });
        await em.flush();
        await (0, media_references_1.synchronizeMediaReferences)(em, `gallery:${photo.id}`, 'gallery', mediaId ? [`/api/v1/media/${mediaId}.webp`] : [], {
            galleryPhoto: photo,
        });
        result.gallery.push({ sourceId: source.sourceId, id: photo.id });
    }
}
//# sourceMappingURL=content-import-gallery.js.map