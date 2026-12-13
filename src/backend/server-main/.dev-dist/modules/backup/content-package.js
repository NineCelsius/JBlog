"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.packageHash = exports.MAX_PACKAGE_BYTES = void 0;
exports.parseContentPackage = parseContentPackage;
const common_1 = require("@nestjs/common");
const i18n_1 = require("../../common/i18n");
const content_package_helpers_1 = require("./content-package-helpers");
Object.defineProperty(exports, "packageHash", { enumerable: true, get: function () { return content_package_helpers_1.packageHash; } });
const content_package_subscriptions_1 = require("./content-package-subscriptions");
const content_package_version_gate_1 = require("./content-package-version-gate");
const content_package_social_1 = require("./content-package-social");
const content_package_showcase_1 = require("./content-package-showcase");
const content_package_links_prompts_1 = require("./content-package-links-prompts");
const content_package_site_media_1 = require("./content-package-site-media");
const content_package_types_1 = require("./content-package.types");
Object.defineProperty(exports, "MAX_PACKAGE_BYTES", { enumerable: true, get: function () { return content_package_types_1.MAX_PACKAGE_BYTES; } });
async function parseContentPackage(buffer) {
    if (!buffer.length || buffer.length > content_package_types_1.MAX_PACKAGE_BYTES)
        throw new common_1.PayloadTooLargeException((0, i18n_1.msg)('package.tooLarge'));
    let input;
    try {
        input = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(buffer));
    }
    catch {
        throw new common_1.BadRequestException((0, i18n_1.msg)('package.invalidJson'));
    }
    (0, content_package_version_gate_1.checkPackageSafety)(input);
    const source = (0, content_package_version_gate_1.parsePackageRoot)(input);
    const omittedRelations = (0, content_package_version_gate_1.assertPackageVersionGates)(source);
    const version = Number(source.version);
    const relations = (value, path, type, id) => (0, content_package_version_gate_1.parsePackageRelations)(version, value, path, type, id);
    const subscriptions = (0, content_package_subscriptions_1.parsePackageSubscriptions)(version >= 11 ? source.subscriptions : [], version);
    const mediaIncluded = (0, content_package_helpers_1.boolean)(source.mediaIncluded, 'mediaIncluded');
    const { posts, commentsCount: postComments } = (0, content_package_social_1.parsePackagePosts)(source.posts, relations);
    const { flashes, commentsCount: flashComments } = (0, content_package_social_1.parsePackageFlashes)(source.flashes, version);
    const { moments, commentsCount: momentComments } = (0, content_package_social_1.parsePackageMoments)(source.moments, version, posts);
    const guestbook = (0, content_package_social_1.parsePackageGuestbook)(source.guestbook, version);
    if (postComments + flashComments + momentComments > 10000)
        (0, content_package_helpers_1.fail)('package.fieldCommentsTotalOrFlashIdDuplicate');
    const gallery = (0, content_package_showcase_1.parsePackageGallery)(source.gallery, version, relations);
    const gallerySettings = (0, content_package_showcase_1.parsePackageGallerySettings)(source.gallerySettings, version);
    const projects = (0, content_package_showcase_1.parsePackageProjects)(source.projects, version, relations);
    const links = (0, content_package_links_prompts_1.parsePackageLinks)(source.links, version);
    const linkSettings = (0, content_package_links_prompts_1.parsePackageLinkSettings)(source.linkSettings, version);
    const prompts = (0, content_package_links_prompts_1.parsePackagePrompts)(source.prompts, version);
    const { folders, tags } = (0, content_package_site_media_1.parsePackageTaxonomies)(source.folders, source.tags);
    const site = (0, content_package_site_media_1.parsePackageSiteSettings)(source.site, version);
    const media = await (0, content_package_site_media_1.parsePackageMedia)(source.media, version, mediaIncluded);
    (0, content_package_version_gate_1.assertRelationTargetsExist)(posts, projects, gallery);
    return {
        format: 'tixxin-content',
        version: 22,
        omittedRelations,
        exportedAt: (0, content_package_helpers_1.date)(source.exportedAt, 'package.fieldExportedAt'),
        mediaIncluded,
        posts,
        flashes,
        moments,
        guestbook,
        gallery,
        projects,
        links,
        prompts,
        subscriptions,
        linkSettings,
        gallerySettings,
        folders,
        tags,
        site,
        requireCommentApproval: (0, content_package_helpers_1.boolean)(source.requireCommentApproval, 'package.fieldRequireCommentApproval'),
        media,
    };
}
//# sourceMappingURL=content-package.js.map