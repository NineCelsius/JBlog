"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.linkUrl = linkUrl;
exports.linkLogoUrl = linkLogoUrl;
exports.linkId = linkId;
exports.linkValues = linkValues;
const common_1 = require("@nestjs/common");
const media_references_1 = require("../media/media-references");
const i18n_1 = require("../../common/i18n");
function linkUrl(value) {
    const input = value.trim();
    if (!/^https?:\/\/[^/]/i.test(input) ||
        /[\\\s]/u.test(input) ||
        [...input].some((character) => character.charCodeAt(0) < 32 || character.charCodeAt(0) === 127))
        throw new common_1.BadRequestException((0, i18n_1.msg)('link.urlMalformed'));
    let normalized;
    try {
        const url = new URL(input);
        if (!['http:', 'https:'].includes(url.protocol) || !url.hostname || url.username || url.password)
            throw new Error('invalid');
        normalized = url.toString();
    }
    catch {
        throw new common_1.BadRequestException((0, i18n_1.msg)('link.urlInvalid'));
    }
    if (normalized.length > 2048)
        throw new common_1.BadRequestException((0, i18n_1.msg)('link.urlTooLong'));
    return normalized;
}
function linkLogoUrl(value) {
    const normalized = linkUrl(value);
    if (!normalized.startsWith('https:'))
        throw new common_1.BadRequestException((0, i18n_1.msg)('link.logoRequiresHttps'));
    if ((0, media_references_1.managedMediaIds)([normalized]).length)
        throw new common_1.BadRequestException((0, i18n_1.msg)('link.logoManaged'));
    return normalized;
}
function linkId(id) {
    if (!Number.isSafeInteger(id) || id < 1 || id > 2147483647)
        throw new common_1.BadRequestException((0, i18n_1.msg)('link.idInvalid'));
}
function linkValues(input) {
    const values = Object.fromEntries(Object.entries(input).filter(([name, value]) => !['requestId', 'revision'].includes(name) && value !== undefined));
    if (input.url !== undefined)
        values.url = linkUrl(input.url);
    if (input.logoUrl !== undefined)
        values.logoUrl = input.logoUrl === null ? null : linkLogoUrl(input.logoUrl);
    if (values.logoMediaId && values.logoUrl)
        throw new common_1.BadRequestException((0, i18n_1.msg)('link.logoExclusive'));
    return values;
}
//# sourceMappingURL=link-values.js.map