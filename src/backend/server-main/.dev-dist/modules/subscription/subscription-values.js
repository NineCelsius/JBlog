"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.subscriptionId = subscriptionId;
exports.subscriptionUrl = subscriptionUrl;
exports.faviconDomain = faviconDomain;
exports.validateSubscriptionDates = validateSubscriptionDates;
exports.subscriptionValues = subscriptionValues;
const common_1 = require("@nestjs/common");
const i18n_1 = require("../../common/i18n");
const node_net_1 = require("node:net");
const subscription_domain_1 = require("@tixxin/subscription-domain");
function subscriptionId(id) {
    if (!Number.isSafeInteger(id) || id < 1 || id > 2147483647)
        throw new common_1.BadRequestException((0, i18n_1.msg)('subscription.idInvalid'));
}
function subscriptionUrl(input) {
    if (typeof input !== 'string' ||
        input.length > 2048 ||
        /[\\\s]/u.test(input) ||
        [...input].some((character) => character.charCodeAt(0) < 32 || character.charCodeAt(0) === 127))
        throw new common_1.BadRequestException((0, i18n_1.msg)('subscription.urlMalformed'));
    try {
        const url = new URL(input);
        if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.port || !url.hostname)
            throw new Error('invalid');
        if (url.href.length > 2048)
            throw new Error('invalid');
        return url.href;
    }
    catch {
        throw new common_1.BadRequestException((0, i18n_1.msg)('subscription.urlInvalid'));
    }
}
function faviconDomain(input) {
    const domain = new URL(subscriptionUrl(input)).hostname.toLowerCase();
    if ((0, node_net_1.isIP)(domain) ||
        domain.startsWith('[') ||
        domain.length > 253 ||
        !domain.includes('.') ||
        domain.split('.').some((part) => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(part)) ||
        /(?:^|\.)(?:localhost|local|internal|invalid|test|example|onion)$/.test(domain) ||
        /^\d+(?:\.\d+)*$/.test(domain))
        throw new common_1.BadRequestException((0, i18n_1.msg)('subscription.faviconDomainInvalid'));
    return domain;
}
function validateSubscriptionDates(value) {
    for (const date of [value.startDate, value.nextBillingDate, value.trialEndDate, value.endDate])
        if (date !== undefined && date !== null && !(0, subscription_domain_1.isDate)(date))
            throw new common_1.BadRequestException((0, i18n_1.msg)('subscription.dateInvalid'));
    const start = value.startDate;
    for (const [date, key] of [
        [value.nextBillingDate, 'subscription.nextBillingBeforeStart'],
        [value.trialEndDate, 'subscription.trialEndBeforeStart'],
        [value.endDate, 'subscription.endBeforeStart'],
    ])
        if (start && date && date < start)
            throw new common_1.BadRequestException((0, i18n_1.msg)(key));
    if (value.pausedPeriods === undefined)
        return;
    try {
        (0, subscription_domain_1.validatePausedPeriods)(value.pausedPeriods, value.startDate ?? null);
    }
    catch {
        throw new common_1.BadRequestException((0, i18n_1.msg)('subscription.pausedPeriodsInvalid'));
    }
}
function subscriptionValues(input) {
    const values = Object.fromEntries(Object.entries(input).filter(([key, value]) => !['requestId', 'revision', 'priceChangeReason'].includes(key) && value !== undefined));
    if (values.url)
        values.url = subscriptionUrl(values.url);
    else if (values.url !== undefined)
        values.url = null;
    if (values.platform !== undefined)
        values.platform = values.platform?.trim() || null;
    if (values.planName !== undefined)
        values.planName = values.planName?.trim() || null;
    if (values.paymentMethod !== undefined)
        values.paymentMethod = values.paymentMethod?.trim() || null;
    validateSubscriptionDates(values);
    if (values.pausedPeriods !== undefined)
        values.pausedPeriods = (0, subscription_domain_1.validatePausedPeriods)(values.pausedPeriods);
    return values;
}
//# sourceMappingURL=subscription-values.js.map