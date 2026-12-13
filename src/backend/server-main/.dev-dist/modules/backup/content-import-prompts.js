"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.importPrompts = importPrompts;
const common_1 = require("@nestjs/common");
const image_prompt_entity_1 = require("../../entities/image-prompt.entity");
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const i18n_1 = require("../../common/i18n");
const media_references_1 = require("../media/media-references");
async function importPrompts(em, payload, plan, result) {
    for (const source of payload.prompts ?? []) {
        const target = plan.prompts?.find((prompt) => prompt.sourceId === source.sourceId);
        if (!target)
            throw new common_1.ConflictException((0, i18n_1.msg)('backup.promptPlanMissing'));
        if (target.skip)
            continue;
        const { mediaId, ...values } = source.values;
        const prompt = em.create(image_prompt_entity_1.ImagePrompt, {
            ...values,
            status: 'draft',
            media: mediaId ? em.getReference(media_asset_entity_1.MediaAsset, mediaId) : null,
            createdAt: new Date(source.createdAt),
            publishedAt: source.publishedAt ? new Date(source.publishedAt) : null,
        });
        await em.flush();
        await (0, media_references_1.synchronizeMediaReferences)(em, `image-prompt:${prompt.id}`, 'image-prompt', mediaId ? [(0, media_references_1.mediaUrl)(mediaId)] : [], {
            imagePrompt: prompt,
        });
        result.prompts ??= [];
        result.prompts.push({ sourceId: source.sourceId, id: prompt.id });
    }
}
//# sourceMappingURL=content-import-prompts.js.map