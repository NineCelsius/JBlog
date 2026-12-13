"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.importLinks = importLinks;
const friend_link_entity_1 = require("../../entities/friend-link.entity");
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const media_references_1 = require("../media/media-references");
async function importLinks(em, payload, plan, result) {
    for (const source of payload.links ?? []) {
        const target = plan.links.find((link) => link.sourceId === source.sourceId);
        if (target.skip)
            continue;
        const { logoMediaId, ...values } = source.values;
        const link = em.create(friend_link_entity_1.FriendLink, {
            ...values,
            status: 'draft',
            logoMedia: logoMediaId ? em.getReference(media_asset_entity_1.MediaAsset, logoMediaId) : null,
            createdAt: new Date(source.createdAt),
            publishedAt: source.publishedAt ? new Date(source.publishedAt) : null,
        });
        await em.flush();
        await (0, media_references_1.synchronizeMediaReferences)(em, `link:${link.id}`, 'link', logoMediaId ? [`/api/v1/media/${logoMediaId}.webp`] : [], { friendLink: link });
        result.links.push({ sourceId: source.sourceId, id: link.id });
    }
}
//# sourceMappingURL=content-import-links.js.map