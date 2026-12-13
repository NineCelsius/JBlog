"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.parsePackageTaxonomies = parsePackageTaxonomies;
exports.parsePackageSiteSettings = parsePackageSiteSettings;
exports.parsePackageMedia = parsePackageMedia;
const common_1 = require("@nestjs/common");
const class_validator_1 = require("class-validator");
const node_crypto_1 = require("node:crypto");
const sharp_1 = __importDefault(require("sharp"));
const site_settings_dto_1 = require("../site/site-settings.dto");
const site_navigation_1 = require("../site/site-navigation");
const about_settings_1 = require("../site/about-settings");
const post_tag_entity_1 = require("../../entities/post-tag.entity");
const i18n_1 = require("../../common/i18n");
const content_package_helpers_1 = require("./content-package-helpers");
const content_package_types_1 = require("./content-package.types");
const SITE_EXTRA_KEYS = ['navigation', 'footerLinks', 'quotes', 'icpNumber', 'icpUrl', 'copyright'];
function parsePackageTaxonomies(rawFolders, rawTags) {
    const folders = (0, content_package_helpers_1.array)(rawFolders, 'folders', 1000).map((value) => (0, content_package_helpers_1.text)(value, 'package.fieldFolderName', 64, 1).trim());
    const tags = (0, content_package_helpers_1.array)(rawTags, 'tags', 3000).map((value) => {
        const tag = (0, content_package_helpers_1.record)(value, 'package.fieldTag', ['label', 'color']);
        if (!post_tag_entity_1.POST_TAG_COLORS.includes(tag.color))
            (0, content_package_helpers_1.fail)('package.fieldTagColor');
        return { label: (0, content_package_helpers_1.text)(tag.label, 'package.fieldTagLabel', 64, 1).trim(), color: tag.color };
    });
    if (folders.some((value) => !value) ||
        tags.some((tag) => !tag.label) ||
        new Set(folders).size !== folders.length ||
        new Set(tags.map((tag) => tag.label)).size !== tags.length)
        (0, content_package_helpers_1.fail)('package.fieldFolderOrTagDuplicate');
    return { folders, tags };
}
function assertAboutVersion(rawSite, version) {
    if (version < 17 &&
        rawSite &&
        typeof rawSite === 'object' &&
        (0, about_settings_1.aboutUsesV17Fields)(rawSite.about))
        (0, content_package_helpers_1.fail)('package.fieldSite');
}
function assertAboutWorkVersion(rawSite, version) {
    if (version < 21 &&
        rawSite &&
        typeof rawSite === 'object' &&
        (0, about_settings_1.aboutUsesV21Fields)(rawSite.about))
        (0, content_package_helpers_1.fail)('package.fieldSite');
}
function parsePackageSiteSettings(rawSite, version) {
    assertAboutVersion(rawSite, version);
    assertAboutWorkVersion(rawSite, version);
    const siteData = (0, content_package_helpers_1.dto)(site_settings_dto_1.SaveSiteSettingsDto, {
        ...(0, content_package_helpers_1.record)(rawSite, 'site', [
            'name',
            'description',
            'ownerName',
            'ownerTitle',
            'avatar',
            'avatarAlt',
            'seoTitle',
            'seoDescription',
            'announcement',
            'socials',
            ...(version >= 8 ? ['about'] : []),
            ...(version >= 11 ? ['presenceLabel', 'presenceSignature', 'presenceStatus', 'launchedAt'] : []),
            ...(version >= 12 ? SITE_EXTRA_KEYS : []),
            ...(version >= 14 ? ['searchIndexing'] : []),
            ...(version >= 15 ? ['presenceExpiresAt'] : []),
            ...(version >= 16 ? ['timeZone'] : []),
            ...(version >= 22 ? ['tabIcon'] : []),
        ]),
        revision: 0,
    }, 'package.fieldSite');
    const { revision: ignoredRevision, ...site } = siteData;
    try {
        Object.assign(site, (0, site_navigation_1.normalizeSiteExtrasInput)(site));
    }
    catch (error) {
        if (error instanceof site_navigation_1.SiteExtrasError)
            (0, content_package_helpers_1.fail)('package.fieldSiteNavigation');
        throw error;
    }
    if (site.about && new Set(site.about.sections.map((section) => section.kind)).size !== site.about.sections.length)
        (0, content_package_helpers_1.fail)('package.fieldAboutSectionDuplicate');
    if (ignoredRevision !== 0 || !(0, content_package_helpers_1.packageImageUrl)(site.avatar))
        (0, content_package_helpers_1.fail)('package.fieldSiteAvatar');
    if (site.tabIcon && !(0, content_package_helpers_1.packageImageUrl)(site.tabIcon))
        (0, content_package_helpers_1.fail)('package.fieldSite');
    if (site.about?.support?.methods.some((method) => !(0, content_package_helpers_1.packageImageUrl)(method.image)))
        (0, content_package_helpers_1.fail)('package.fieldSite');
    for (const social of site.socials) {
        let valid = /^mailto:[^\s?@]+@[^\s?@]+\.[^\s?@]+$/.test(social.href);
        try {
            const url = new URL(social.href);
            valid ||= ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password;
        }
        catch {
        }
        if (!valid)
            (0, content_package_helpers_1.fail)('package.fieldSiteSocial');
    }
    return site;
}
async function parsePackageMedia(rawMedia, version, mediaIncluded) {
    const media = [];
    let decodedPixels = 0;
    for (const value of (0, content_package_helpers_1.array)(rawMedia, 'media', 300)) {
        const item = (0, content_package_helpers_1.record)(value, 'package.fieldMedia', [
            'id',
            ...(version >= 9 ? ['description'] : []),
            'name',
            'alt',
            'sha256',
            'byteSize',
            'width',
            'height',
            'createdAt',
            'deleted',
            'base64',
        ]);
        const id = (0, content_package_helpers_1.text)(item.id, 'package.fieldMediaId', 36);
        const name = (0, content_package_helpers_1.text)(item.name, 'package.fieldMediaName', 240, 1);
        const sha256 = (0, content_package_helpers_1.text)(item.sha256, 'package.fieldMediaSha256', 64);
        const byteSize = (0, content_package_helpers_1.number)(item.byteSize, 'package.fieldMediaByteSize');
        const width = (0, content_package_helpers_1.number)(item.width, 'package.fieldMediaWidth'), height = (0, content_package_helpers_1.number)(item.height, 'package.fieldMediaHeight');
        if (!(0, class_validator_1.isUUID)(id, '4') ||
            !/^[0-9a-f]{64}$/.test(sha256) ||
            /[\\/\u202a-\u202e\u2066-\u2069]/.test(name) ||
            [...name].some((char) => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127) ||
            !/\.(?:jpe?g|png|webp)$/i.test(name) ||
            byteSize > 32 * 1024 * 1024 ||
            width > 4096 ||
            height > 4096)
            (0, content_package_helpers_1.fail)('package.fieldMediaAttributes');
        const base64 = item.base64 === undefined ? undefined : (0, content_package_helpers_1.text)(item.base64, 'package.fieldMediaBase64', content_package_types_1.MAX_PACKAGE_BYTES);
        if (mediaIncluded !== (base64 !== undefined))
            (0, content_package_helpers_1.fail)('package.fieldMediaIncludedMismatch');
        if (base64 !== undefined) {
            decodedPixels += width * height;
            if (decodedPixels > 100000000)
                throw new common_1.PayloadTooLargeException((0, i18n_1.msg)('package.pixelsTooLarge'));
            if (base64.length % 4 || !/^[a-zA-Z0-9+/]*={0,2}$/.test(base64))
                (0, content_package_helpers_1.fail)('package.fieldMediaEncoding');
            const bytes = Buffer.from(base64, 'base64');
            if (bytes.length !== byteSize ||
                (0, node_crypto_1.createHash)('sha256').update(bytes).digest('hex') !== sha256 ||
                bytes.length < 12 ||
                bytes.toString('ascii', 0, 4) !== 'RIFF' ||
                bytes.toString('ascii', 8, 12) !== 'WEBP' ||
                bytes.readUInt32LE(4) + 8 !== bytes.length)
                (0, content_package_helpers_1.fail)('package.fieldMediaIntegrity');
            try {
                const image = (0, sharp_1.default)(bytes, { limitInputPixels: 4096 * 4096, failOn: 'warning' });
                const info = await image.metadata();
                if (info.format !== 'webp' ||
                    info.width !== width ||
                    info.height !== height ||
                    (info.pages ?? 1) > 1 ||
                    info.exif ||
                    info.xmp ||
                    info.iptc)
                    (0, content_package_helpers_1.fail)('package.fieldMediaMetadata');
                await image.timeout({ seconds: 8 }).stats();
            }
            catch {
                (0, content_package_helpers_1.fail)('package.fieldMediaDecode');
            }
        }
        media.push({
            id: id.toLowerCase(),
            description: version >= 9 ? (0, content_package_helpers_1.text)(item.description, 'package.fieldMediaDescription', 1000) : '',
            name,
            alt: (0, content_package_helpers_1.text)(item.alt, 'package.fieldMediaAlt', 300),
            sha256,
            byteSize,
            width,
            height,
            createdAt: (0, content_package_helpers_1.date)(item.createdAt, 'package.fieldMediaCreatedAt'),
            deleted: (0, content_package_helpers_1.boolean)(item.deleted, 'package.fieldMediaDeleted'),
            ...(base64 === undefined ? {} : { base64 }),
        });
    }
    if (new Set(media.map((item) => item.id)).size !== media.length)
        (0, content_package_helpers_1.fail)('package.fieldMediaIdDuplicate');
    return media;
}
//# sourceMappingURL=content-package-site-media.js.map