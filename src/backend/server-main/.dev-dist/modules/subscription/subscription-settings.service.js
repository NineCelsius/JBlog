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
exports.SubscriptionSettingsService = void 0;
exports.calendarHost = calendarHost;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const core_1 = require("@mikro-orm/core");
const node_crypto_1 = require("node:crypto");
const subscription_domain_1 = require("@tixxin/subscription-domain");
const i18n_1 = require("../../common/i18n");
const subscription_settings_entity_1 = require("../../entities/subscription-settings.entity");
const subscription_entity_1 = require("../../entities/subscription.entity");
const site_time_zone_1 = require("../site/site-time-zone");
const subscription_calendar_1 = require("./subscription-calendar");
const ID = 'default';
function calendarHost(siteUrl = process.env.NOTIFICATION_SITE_URL) {
    try {
        const host = siteUrl ? new URL(siteUrl).hostname : '';
        return /^[a-z0-9.-]+$/i.test(host) ? host.toLowerCase() : 'tixxin-blog';
    }
    catch {
        return 'tixxin-blog';
    }
}
const hashToken = (token) => (0, node_crypto_1.createHash)('sha256').update(token, 'utf8').digest('hex');
let SubscriptionSettingsService = class SubscriptionSettingsService {
    em;
    constructor(em) {
        this.em = em;
    }
    publicView(row) {
        return {
            baseCurrency: row?.baseCurrency ?? null,
            rates: row?.baseCurrency ? (row.rates ?? {}) : {},
            ratesUpdatedAt: row?.baseCurrency ? (row.ratesUpdatedAt ?? null) : null,
        };
    }
    adminView(row) {
        return { ...this.publicView(row), revision: row?.revision ?? 0, calendarEnabled: !!row?.calendarTokenHash };
    }
    async read() {
        return this.publicView(await this.em.findOne(subscription_settings_entity_1.SubscriptionSettings, { id: ID }));
    }
    async adminRead() {
        return this.adminView(await this.em.findOne(subscription_settings_entity_1.SubscriptionSettings, { id: ID }));
    }
    async locked(em) {
        await em.execute(`insert into "subscription_settings" ("id", "rates", "revision", "updated_at") values (?, '{}', 0, now()) on conflict ("id") do nothing`, [ID]);
        return em.findOneOrFail(subscription_settings_entity_1.SubscriptionSettings, { id: ID }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
    }
    async saveRates(input) {
        let rates = {};
        if (input.baseCurrency) {
            try {
                rates = (0, subscription_domain_1.validateRates)({ base: input.baseCurrency, rates: input.rates }).rates;
            }
            catch {
                throw new common_1.BadRequestException((0, i18n_1.msg)('subscription.ratesInvalid'));
            }
        }
        else if (Object.keys(input.rates ?? {}).length)
            throw new common_1.BadRequestException((0, i18n_1.msg)('subscription.ratesInvalid'));
        if (input.ratesUpdatedAt !== null && !(0, subscription_domain_1.isDate)(input.ratesUpdatedAt))
            throw new common_1.BadRequestException((0, i18n_1.msg)('subscription.dateInvalid'));
        return this.em.transactional(async (em) => {
            const row = await this.locked(em);
            if (row.revision !== input.revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('subscription.settingsChanged'));
            row.baseCurrency = input.baseCurrency;
            row.rates = rates;
            row.ratesUpdatedAt = input.baseCurrency ? input.ratesUpdatedAt : null;
            row.revision++;
            row.updatedAt = new Date();
            await em.flush();
            return this.adminView(row);
        });
    }
    async rotateCalendarToken() {
        const token = (0, node_crypto_1.randomBytes)(32).toString('base64url');
        return this.em.transactional(async (em) => {
            const row = await this.locked(em);
            row.calendarTokenHash = hashToken(token);
            row.revision++;
            row.updatedAt = new Date();
            await em.flush();
            return { ...this.adminView(row), token };
        });
    }
    async disableCalendar() {
        return this.em.transactional(async (em) => {
            const row = await this.locked(em);
            row.calendarTokenHash = null;
            row.revision++;
            row.updatedAt = new Date();
            await em.flush();
            return this.adminView(row);
        });
    }
    async calendar(token) {
        const row = await this.em.findOne(subscription_settings_entity_1.SubscriptionSettings, { id: ID });
        const expected = row?.calendarTokenHash ? Buffer.from(row.calendarTokenHash, 'hex') : null;
        const actual = Buffer.from(hashToken(token), 'hex');
        if (!expected || expected.length !== actual.length || !(0, node_crypto_1.timingSafeEqual)(expected, actual))
            throw new common_1.NotFoundException((0, i18n_1.msg)('subscription.calendarTokenInvalid'));
        const items = await this.em.find(subscription_entity_1.Subscription, { deletedAt: null, status: { $ne: 'withdrawn' } }, { orderBy: { sortOrder: 'DESC', id: 'DESC' } });
        const records = items.map((item) => ({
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
            description: item.description,
        }));
        return (0, subscription_calendar_1.buildCalendar)(records, (0, subscription_domain_1.todayDate)(await (0, site_time_zone_1.readSiteTimeZone)(this.em)), new Date(), calendarHost());
    }
};
exports.SubscriptionSettingsService = SubscriptionSettingsService;
exports.SubscriptionSettingsService = SubscriptionSettingsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], SubscriptionSettingsService);
//# sourceMappingURL=subscription-settings.service.js.map