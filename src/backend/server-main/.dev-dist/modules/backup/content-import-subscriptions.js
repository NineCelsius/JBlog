"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.importSubscriptions = importSubscriptions;
const common_1 = require("@nestjs/common");
const subscription_entity_1 = require("../../entities/subscription.entity");
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const i18n_1 = require("../../common/i18n");
const media_references_1 = require("../media/media-references");
async function importSubscriptions(em, payload, plan, result) {
    for (const source of payload.subscriptions ?? []) {
        const target = plan.subscriptions?.find((item) => item.sourceId === source.sourceId);
        if (!target)
            throw new common_1.ConflictException((0, i18n_1.msg)('backup.subscriptionPlanMissing'));
        if (target.skip)
            continue;
        const { iconMediaId, ...values } = source.values;
        const subscription = em.create(subscription_entity_1.Subscription, {
            ...values,
            priceHistory: structuredClone(values.priceHistory),
            status: 'draft',
            iconMedia: iconMediaId ? em.getReference(media_asset_entity_1.MediaAsset, iconMediaId) : null,
            createdAt: new Date(source.createdAt),
            publishedAt: source.publishedAt ? new Date(source.publishedAt) : null,
        });
        await em.flush();
        await (0, media_references_1.synchronizeMediaReferences)(em, `subscription:${subscription.id}`, 'subscription', iconMediaId ? [(0, media_references_1.mediaUrl)(iconMediaId)] : [], { subscription });
        result.subscriptions ??= [];
        result.subscriptions.push({ sourceId: source.sourceId, id: subscription.id });
    }
}
//# sourceMappingURL=content-import-subscriptions.js.map