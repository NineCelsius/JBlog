"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SUBSCRIPTION_PLAN_VERSION = exports.SUBSCRIPTION_SCHEDULE_VERSION = void 0;
exports.parsePackageSubscriptions = parsePackageSubscriptions;
const common_1 = require("@nestjs/common");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const subscription_domain_1 = require("@tixxin/subscription-domain");
const subscription_dto_1 = require("../subscription/subscription.dto");
const subscription_values_1 = require("../subscription/subscription-values");
const i18n_1 = require("../../common/i18n");
exports.SUBSCRIPTION_SCHEDULE_VERSION = 18;
const scheduleKeys = ['trialEndDate', 'endDate'];
exports.SUBSCRIPTION_PLAN_VERSION = 20;
const planKeys = ['pausedPeriods', 'planName', 'paymentMethod'];
function subscriptionKeys(version) {
    return [
        ...valueKeys,
        ...(version >= exports.SUBSCRIPTION_SCHEDULE_VERSION ? scheduleKeys : []),
        ...(version >= exports.SUBSCRIPTION_PLAN_VERSION ? planKeys : []),
    ];
}
const valueKeys = [
    'name',
    'description',
    'url',
    'platform',
    'category',
    'currency',
    'amount',
    'billingCycle',
    'startDate',
    'nextBillingDate',
    'subscriptionStatus',
    'notes',
    'iconMediaId',
    'faviconDomain',
    'priceHistory',
    'status',
    'sortOrder',
];
function fail(path) {
    throw new common_1.BadRequestException((0, i18n_1.msg)('package.invalidField', { path }));
}
function strictRecord(value, keys, path) {
    if (!value || typeof value !== 'object' || Array.isArray(value))
        return fail(path);
    const row = value;
    if (Object.keys(row).some((key) => !keys.includes(key)) || keys.some((key) => row[key] === undefined))
        return fail(path);
    return row;
}
function timestamp(value, path) {
    if (typeof value !== 'string' ||
        value.length > 40 ||
        !(0, class_validator_1.isISO8601)(value, { strict: true }) ||
        !Number.isFinite(Date.parse(value)))
        return fail(path);
    return new Date(value).toISOString();
}
function sourceId(value, seen, path) {
    const id = Number(value);
    if (!Number.isSafeInteger(value) || id < 1 || id > 2147483647 || seen.has(id))
        throw new common_1.BadRequestException((0, i18n_1.msg)('package.subscriptionIdInvalid', { path }));
    seen.add(id);
    return id;
}
function laterFields(values) {
    return {
        trialEndDate: values.trialEndDate ?? null,
        endDate: values.endDate ?? null,
        pausedPeriods: values.pausedPeriods ?? [],
        planName: values.planName ?? null,
        paymentMethod: values.paymentMethod ?? null,
    };
}
function parsePackageSubscriptions(input, version) {
    const keys = subscriptionKeys(version);
    if (!Array.isArray(input) || input.length > 3000)
        return fail('subscriptions');
    const seen = new Set();
    return input.map((value, index) => {
        const path = `subscriptions[${index}]`;
        const row = strictRecord(value, ['sourceId', 'createdAt', 'publishedAt', 'deleted', 'values'], path);
        const id = sourceId(row.sourceId, seen, path);
        if (typeof row.deleted !== 'boolean')
            fail(`${path}.deleted`);
        const raw = strictRecord(row.values, keys, `${path}.values`);
        const { priceHistory, faviconDomain: domain, ...editable } = raw;
        const dto = (0, class_transformer_1.plainToInstance)(subscription_dto_1.SaveSubscriptionDto, editable);
        if ((0, class_validator_1.validateSync)(dto, { whitelist: true, forbidNonWhitelisted: true }).length)
            fail(`${path}.values`);
        const normalized = (0, subscription_values_1.subscriptionValues)(dto);
        let history;
        try {
            history = (0, subscription_domain_1.validatePriceHistory)(priceHistory, normalized);
            if (domain !== null &&
                (typeof domain !== 'string' || !normalized.url || (0, subscription_values_1.faviconDomain)(normalized.url) !== domain))
                fail(`${path}.faviconDomain`);
        }
        catch {
            throw new common_1.BadRequestException((0, i18n_1.msg)('package.subscriptionHistoryInvalid', { path }));
        }
        return {
            sourceId: id,
            createdAt: timestamp(row.createdAt, `${path}.createdAt`),
            publishedAt: row.publishedAt === null ? null : timestamp(row.publishedAt, `${path}.publishedAt`),
            deleted: row.deleted,
            values: {
                ...normalized,
                ...laterFields(normalized),
                iconMediaId: normalized.iconMediaId?.toLowerCase() ?? null,
                priceHistory: history,
                faviconDomain: domain,
            },
        };
    });
}
//# sourceMappingURL=content-package-subscriptions.js.map