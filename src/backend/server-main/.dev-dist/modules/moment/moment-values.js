"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.publicMoments = void 0;
exports.momentWhere = momentWhere;
exports.momentUrl = momentUrl;
exports.assertSecureEmbeds = assertSecureEmbeds;
exports.momentValues = momentValues;
exports.submissionHash = submissionHash;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const core_1 = require("@mikro-orm/core");
const i18n_1 = require("../../common/i18n");
const site_time_zone_1 = require("../site/site-time-zone");
exports.publicMoments = { status: 'published', deletedAt: null };
function momentWhere(query, admin = false, timeZone = site_time_zone_1.DEFAULT_SITE_TIME_ZONE) {
    const where = admin ? { deletedAt: null } : { ...exports.publicMoments };
    if (query.topic)
        where.topics = { $contains: [query.topic] };
    if (query.location)
        where.location = query.location;
    if (query.date)
        where.publishedAt = (0, site_time_zone_1.siteDayRange)(query.date, query.date, timeZone);
    if (query.q) {
        const value = `%${query.q.replace(/[\\%_]/g, (character) => '\\' + character)}%`;
        where.$or = [
            { content: { $ilike: value } },
            { location: { $ilike: value } },
            { [(0, core_1.raw)((alias) => `${alias}.topics::text`)]: { $ilike: value } },
        ];
    }
    return where;
}
function momentUrl(value, allowMedia = false, allowAvatar = false) {
    const input = value.trim();
    if (allowAvatar && (!input || ['/avatar.svg', '/avatar-photo.webp'].includes(input)))
        return input;
    if (allowMedia &&
        /^\/api\/v1\/media\/[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.webp$/i.test(input))
        return input.toLowerCase();
    try {
        const url = new URL(input);
        if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password)
            throw new Error('invalid URL');
        return url.toString();
    }
    catch {
        throw new common_1.BadRequestException((0, i18n_1.msg)('moment.linkInvalid'));
    }
}
function assertSecureEmbeds(values, existing) {
    const kept = new Set([
        ...(existing?.images ?? []),
        ...[existing?.linkedLink?.image, existing?.linkedLink?.favicon].filter((value) => !!value),
    ]);
    const embeds = [...(values.images ?? []), values.linkedLink?.image, values.linkedLink?.favicon];
    for (const url of embeds)
        if (url && url.startsWith('http:') && !kept.has(url))
            throw new common_1.BadRequestException((0, i18n_1.msg)('moment.imageInsecure'));
}
function momentValues(input) {
    const values = Object.fromEntries(Object.entries(input).filter(([name, value]) => !['requestId', 'revision', 'publishedAt'].includes(name) && value !== undefined));
    if (input.publishedAt !== undefined)
        values.publishedAt = input.publishedAt ? new Date(input.publishedAt) : null;
    if (input.topics)
        values.topics = [...new Set(input.topics.map((topic) => topic.trim().replace(/^#+/, '').trim()).filter(Boolean))];
    if (input.images)
        values.images = [...new Set(input.images.map((url) => momentUrl(url, true)))];
    if (input.linkedLink) {
        values.linkedLink = {
            ...input.linkedLink,
            url: momentUrl(input.linkedLink.url),
            image: input.linkedLink.image ? momentUrl(input.linkedLink.image, true) : undefined,
            favicon: input.linkedLink.favicon ? momentUrl(input.linkedLink.favicon, true) : undefined,
        };
    }
    if (values.linkedArticleId && values.linkedLink)
        throw new common_1.BadRequestException((0, i18n_1.msg)('moment.referenceExclusive'));
    return values;
}
function submissionHash(value) {
    return (0, node_crypto_1.createHash)('sha256')
        .update(JSON.stringify(value, (_key, entry) => entry && typeof entry === 'object' && !Array.isArray(entry)
        ? Object.fromEntries(Object.entries(entry).sort(([a], [b]) => a.localeCompare(b)))
        : entry))
        .digest('hex');
}
//# sourceMappingURL=moment-values.js.map