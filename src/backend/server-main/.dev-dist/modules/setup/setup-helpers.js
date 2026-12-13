"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LOCALIZABLE_FIELDS = exports.SETUP_CLOSED_MESSAGE = void 0;
exports.setupTokenMatches = setupTokenMatches;
exports.isSafeHttpsUrl = isSafeHttpsUrl;
exports.isSafeHttpUrl = isSafeHttpUrl;
exports.cravatarUrl = cravatarUrl;
exports.decodeAvatarImage = decodeAvatarImage;
exports.setupProfilePatch = setupProfilePatch;
const node_crypto_1 = require("node:crypto");
const common_1 = require("@nestjs/common");
const i18n_1 = require("../../common/i18n");
const initial_profile_1 = require("../site/initial-profile");
exports.SETUP_CLOSED_MESSAGE = 'Cannot POST /api/v1/setup';
function setupTokenMatches(candidate, expected) {
    if (typeof candidate !== 'string' || !expected)
        return false;
    const digest = (value) => (0, node_crypto_1.createHash)('sha256').update(value, 'utf8').digest();
    return (0, node_crypto_1.timingSafeEqual)(digest(candidate), digest(expected));
}
function isSafeHttpsUrl(value) {
    try {
        const url = new URL(value);
        return url.protocol === 'https:' && !url.username && !url.password;
    }
    catch {
        return false;
    }
}
function isSafeHttpUrl(value) {
    try {
        const url = new URL(value);
        return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password;
    }
    catch {
        return false;
    }
}
function cravatarUrl(email) {
    const hash = (0, node_crypto_1.createHash)('md5').update(email.trim().toLowerCase(), 'utf8').digest('hex');
    return `https://cn.cravatar.com/avatar/${hash}?s=512&d=identicon`;
}
function decodeAvatarImage(value) {
    const match = /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(value ?? '');
    if (!match)
        throw new common_1.BadRequestException((0, i18n_1.msg)('setup.avatarInvalid'));
    const extension = match[1] === 'jpeg' ? 'jpg' : match[1];
    const buffer = Buffer.from(match[2], 'base64');
    return { buffer, originalname: `avatar.${extension}`, mimetype: `image/${match[1]}`, size: buffer.length };
}
exports.LOCALIZABLE_FIELDS = ['ownerName', 'avatarAlt'];
function setupProfilePatch(values, input, avatar) {
    const next = {};
    if (input.siteName)
        next.name = input.siteName;
    if (input.locale) {
        const target = (0, initial_profile_1.initialSiteProfile)(input.locale).values;
        for (const field of exports.LOCALIZABLE_FIELDS) {
            const untouched = [initial_profile_1.SAFE_INITIAL_SITE_VALUES[field], initial_profile_1.SAFE_INITIAL_SITE_VALUES_EN[field]].includes(values[field]);
            if (untouched)
                next[field] = target[field];
        }
    }
    if (input.ownerName)
        next.ownerName = input.ownerName;
    if (input.ownerTitle)
        next.ownerTitle = input.ownerTitle;
    if (input.description)
        next.description = input.description;
    if (input.launchedAt)
        next.launchedAt = input.launchedAt;
    if (avatar)
        next.avatar = avatar;
    const socials = [
        ...(input.email
            ? [{ label: input.locale === 'en' ? 'Email' : '邮箱', href: `mailto:${input.email}`, icon: 'lucide:mail' }]
            : []),
        ...(input.socials ?? []),
    ];
    if (socials.length)
        next.socials = socials;
    if (typeof input.searchIndexing === 'boolean')
        next.searchIndexing = input.searchIndexing;
    const patch = {};
    for (const [field, value] of Object.entries(next)) {
        if (JSON.stringify(values[field]) !== JSON.stringify(value))
            Object.assign(patch, { [field]: value });
    }
    return patch;
}
//# sourceMappingURL=setup-helpers.js.map