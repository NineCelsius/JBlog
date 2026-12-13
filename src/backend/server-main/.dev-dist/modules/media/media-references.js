"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mediaUrl = mediaUrl;
exports.lockMedia = lockMedia;
exports.managedMediaIds = managedMediaIds;
exports.synchronizeMediaReferences = synchronizeMediaReferences;
const i18n_1 = require("../../common/i18n");
const common_1 = require("@nestjs/common");
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const media_reference_entity_1 = require("../../entities/media-reference.entity");
function mediaUrl(id) {
    return `/api/v1/media/${id}.webp`;
}
async function lockMedia(em) {
    await em.execute('select pg_advisory_xact_lock(742912)');
}
function managedMediaIds(values) {
    let text = JSON.stringify(values).replace(/\\+\//g, '/');
    for (let i = 0; i < 2; i += 1)
        text = text.replace(/%([0-9a-f]{2})/gi, (_value, hex) => String.fromCharCode(Number.parseInt(hex, 16)));
    return [
        ...new Set([
            ...text.matchAll(/\/api\/v1\/media\/([0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})\.webp/gi),
        ].map((match) => match[1].toLowerCase())),
    ];
}
async function synchronizeMediaReferences(em, sourceKey, kind, values, owner) {
    const ids = managedMediaIds(values);
    if (ids.length && (await em.count(media_asset_entity_1.MediaAsset, { id: { $in: ids }, deletedAt: null })) !== ids.length)
        throw new common_1.ConflictException((0, i18n_1.msg)('media.referenceMissing'));
    await em.nativeDelete(media_reference_entity_1.MediaReference, { sourceKey });
    for (const id of ids)
        em.create(media_reference_entity_1.MediaReference, { asset: em.getReference(media_asset_entity_1.MediaAsset, id), sourceKey, kind, ...owner });
}
//# sourceMappingURL=media-references.js.map