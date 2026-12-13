"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubscriptionService = void 0;
const common_1 = require("@nestjs/common");
const i18n_1 = require("../../common/i18n");
const postgresql_1 = require("@mikro-orm/postgresql");
const core_1 = require("@mikro-orm/core");
const node_crypto_1 = require("node:crypto");
const subscription_domain_1 = require("@tixxin/subscription-domain");
const subscription_entity_1 = require("../../entities/subscription.entity");
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const media_reference_entity_1 = require("../../entities/media-reference.entity");
const media_references_1 = require("../media/media-references");
const moment_values_1 = require("../moment/moment-values");
const subscription_values_1 = require("./subscription-values");
const subscription_favicon_service_1 = require("./subscription-favicon.service");
const site_time_zone_1 = require("../site/site-time-zone");
const publicSubscriptions = { status: 'published', deletedAt: null };
function optionalFields(item) {
    return {
        url: item.url ?? null,
        platform: item.platform ?? null,
        planName: item.planName ?? null,
        startDate: item.startDate ?? null,
        nextBillingDate: item.nextBillingDate ?? null,
        trialEndDate: item.trialEndDate ?? null,
        endDate: item.endDate ?? null,
        pausedPeriods: item.pausedPeriods ?? [],
    };
}
function scheduleRecord(item) {
    return {
        id: item.id,
        name: item.name,
        category: item.category,
        currency: item.currency,
        amount: item.amount,
        billingCycle: item.billingCycle,
        subscriptionStatus: item.subscriptionStatus,
        startDate: item.startDate ?? null,
        nextBillingDate: item.nextBillingDate ?? null,
        trialEndDate: item.trialEndDate ?? null,
        endDate: item.endDate ?? null,
        pausedPeriods: item.pausedPeriods ?? [],
        priceHistory: item.priceHistory,
    };
}
let SubscriptionService = class SubscriptionService {
    em;
    constructor(em) {
        this.em = em;
    }
    serialize(item, admin = false) {
        const automaticIcon = item.faviconDomain ? (0, subscription_favicon_service_1.faviconUrl)(item.faviconDomain) : null;
        const result = {
            id: item.id,
            name: item.name,
            description: item.description,
            ...optionalFields(item),
            category: item.category,
            currency: item.currency,
            amount: item.amount,
            billingCycle: item.billingCycle,
            subscriptionStatus: item.subscriptionStatus,
            iconUrl: item.iconMedia ? (0, media_references_1.mediaUrl)(item.iconMedia.id) : automaticIcon,
            faviconUrl: automaticIcon,
            priceHistory: item.priceHistory,
            publishedAt: item.publishedAt?.toISOString() ?? null,
        };
        return admin
            ? {
                ...result,
                iconMediaId: item.iconMedia?.id ?? null,
                notes: item.notes,
                paymentMethod: item.paymentMethod ?? null,
                status: item.status,
                sortOrder: item.sortOrder,
                revision: item.revision,
                createdAt: item.createdAt.toISOString(),
                updatedAt: item.updatedAt.toISOString(),
            }
            : result;
    }
    where(query, admin = false) {
        const where = admin ? { deletedAt: null } : { ...publicSubscriptions };
        const status = query.status;
        if (admin && status && status !== 'all')
            where.status = status;
        if (query.category)
            where.category = query.category;
        if (query.currency)
            where.currency = query.currency;
        if (query.subscriptionStatus)
            where.subscriptionStatus = query.subscriptionStatus;
        if (query.q) {
            const pattern = `%${query.q.replace(/[\\%_]/g, '\\$&')}%`;
            where.$or = [
                { name: { $ilike: pattern } },
                { description: { $ilike: pattern } },
                { platform: { $ilike: pattern } },
            ];
        }
        return where;
    }
    async list(query, admin = false) {
        const orderBy = query.sort?.startsWith('amount-')
            ? { currency: 'ASC', amount: query.sort === 'amount-asc' ? 'ASC' : 'DESC', id: 'DESC' }
            : query.sort === 'name'
                ? { name: 'ASC', id: 'DESC' }
                : { sortOrder: 'DESC', id: 'DESC' };
        const [items, total] = await this.em.findAndCount(subscription_entity_1.Subscription, this.where(query, admin), {
            populate: ['iconMedia'],
            orderBy,
            limit: query.pageSize,
            offset: (query.page - 1) * query.pageSize,
        });
        return {
            items: items.map((item) => this.serialize(item, admin)),
            total,
            page: query.page,
            pageSize: query.pageSize,
        };
    }
    async stats(query) {
        const items = await this.em.find(subscription_entity_1.Subscription, this.where(query));
        const records = items.map((item) => scheduleRecord(item));
        const stats = (0, subscription_domain_1.statistics)(records, (0, subscription_domain_1.todayDate)(await (0, site_time_zone_1.readSiteTimeZone)(this.em)), { rollForward: true });
        return { ...stats, records };
    }
    async detail(id, admin = false) {
        (0, subscription_values_1.subscriptionId)(id);
        const item = await this.em.findOne(subscription_entity_1.Subscription, admin ? { id, deletedAt: null } : { id, ...publicSubscriptions }, {
            populate: ['iconMedia'],
        });
        if (!item)
            throw new common_1.NotFoundException((0, i18n_1.msg)('subscription.notFoundOrUnpublished'));
        return this.serialize(item, admin);
    }
    async submission(requestId) {
        const item = await this.em.findOne(subscription_entity_1.Subscription, { requestId }, { populate: ['iconMedia'] });
        if (!item)
            throw new common_1.NotFoundException((0, i18n_1.msg)('subscription.submissionNotFound'));
        return item.deletedAt ? { state: 'deleted', id: item.id } : { state: 'saved', item: this.serialize(item, true) };
    }
    async save(id, input) {
        if (id !== null)
            (0, subscription_values_1.subscriptionId)(id);
        if (id === null &&
            (!input.name ||
                !input.requestId ||
                input.amount === undefined ||
                !input.currency ||
                !input.billingCycle ||
                input.revision !== undefined))
            throw new common_1.BadRequestException((0, i18n_1.msg)('subscription.createRequiresFields'));
        if (id !== null && (input.revision === undefined || input.requestId !== undefined))
            throw new common_1.BadRequestException((0, i18n_1.msg)('subscription.editRequiresRevision'));
        const values = (0, subscription_values_1.subscriptionValues)(input);
        const hash = (0, moment_values_1.submissionHash)({ ...values, priceChangeReason: input.priceChangeReason?.trim() || '' });
        const savedId = await this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            if (id === null) {
                const prior = await em.findOne(subscription_entity_1.Subscription, { requestId: input.requestId });
                if (prior) {
                    if (prior.deletedAt || prior.requestHash !== hash)
                        throw new common_1.ConflictException((0, i18n_1.msg)('subscription.submissionConflict'));
                    return prior.id;
                }
            }
            const { iconMediaId, ...fields } = values;
            const media = iconMediaId ? await em.findOne(media_asset_entity_1.MediaAsset, { id: iconMediaId, deletedAt: null }) : null;
            if (iconMediaId && (!media || !media.mimeType.startsWith('image/') || media.width < 1 || media.height < 1))
                throw new common_1.BadRequestException((0, i18n_1.msg)('subscription.iconMediaInvalid'));
            const item = id === null
                ? em.create(subscription_entity_1.Subscription, {
                    name: input.name,
                    amount: input.amount,
                    currency: input.currency,
                    billingCycle: input.billingCycle,
                    requestId: input.requestId,
                    requestHash: hash,
                })
                : await em.findOne(subscription_entity_1.Subscription, { id, deletedAt: null }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!item)
                throw new common_1.NotFoundException((0, i18n_1.msg)('subscription.notFoundOrDeleted'));
            if (id !== null && item.revision !== input.revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('subscription.revisionConflict'));
            (0, subscription_values_1.validateSubscriptionDates)({ ...item, ...fields });
            let history;
            try {
                history = (0, subscription_domain_1.appendPriceHistory)(item.priceHistory, { ...item, ...fields }, {
                    id: (0, node_crypto_1.randomUUID)(),
                    recordedAt: new Date().toISOString(),
                    reason: input.priceChangeReason?.trim() || undefined,
                });
            }
            catch (error) {
                if (error instanceof RangeError)
                    throw new common_1.ConflictException((0, i18n_1.msg)('subscription.priceHistoryConflict'));
                throw error;
            }
            Object.assign(item, fields);
            item.priceHistory = history;
            if (iconMediaId !== undefined)
                item.iconMedia = media;
            if (fields.url !== undefined) {
                item.faviconDomain = null;
                if (fields.url) {
                    try {
                        item.faviconDomain = (0, subscription_values_1.faviconDomain)(fields.url);
                    }
                    catch {
                    }
                }
            }
            if (item.status === 'published' && !item.publishedAt)
                item.publishedAt = new Date();
            if (id !== null)
                item.revision++;
            await em.flush();
            await (0, media_references_1.synchronizeMediaReferences)(em, `subscription:${item.id}`, 'subscription', item.iconMedia ? [(0, media_references_1.mediaUrl)(item.iconMedia.id)] : [], { subscription: item });
            await em.flush();
            return item.id;
        });
        return this.detail(savedId, true);
    }
    async remove(id, revision) {
        (0, subscription_values_1.subscriptionId)(id);
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const item = await em.findOne(subscription_entity_1.Subscription, { id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!item)
                throw new common_1.NotFoundException((0, i18n_1.msg)('subscription.notFound'));
            if (item.deletedAt) {
                if (revision !== item.revision && revision !== item.revision - 1)
                    throw new common_1.ConflictException((0, i18n_1.msg)('subscription.changed'));
                return { ok: true };
            }
            if (item.revision !== revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('subscription.changedBeforeDelete'));
            item.deletedAt = new Date();
            item.revision++;
            await em.nativeDelete(media_reference_entity_1.MediaReference, { subscription: item });
            await em.flush();
            return { ok: true };
        });
    }
    async sort(input) {
        const ids = input.items.map((item) => item.id);
        if (new Set(ids).size !== ids.length)
            throw new common_1.BadRequestException((0, i18n_1.msg)('subscription.sortDuplicate'));
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const items = await em.find(subscription_entity_1.Subscription, { id: { $in: ids }, deletedAt: null }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, orderBy: { id: 'ASC' } });
            if (items.length !== ids.length)
                throw new common_1.NotFoundException((0, i18n_1.msg)('subscription.someNotFound'));
            const revisions = new Map(input.items.map((item) => [item.id, item]));
            for (const item of items) {
                const next = revisions.get(item.id);
                if (item.revision !== next.revision)
                    throw new common_1.ConflictException((0, i18n_1.msg)('subscription.changedBeforeSort'));
            }
            for (const item of items) {
                item.sortOrder = revisions.get(item.id).sortOrder;
                item.revision++;
            }
            await em.flush();
            return {
                ok: true,
                items: items.map((item) => ({ id: item.id, revision: item.revision, sortOrder: item.sortOrder })),
            };
        });
    }
};
exports.SubscriptionService = SubscriptionService;
exports.SubscriptionService = SubscriptionService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], SubscriptionService);
//# sourceMappingURL=subscription.service.js.map