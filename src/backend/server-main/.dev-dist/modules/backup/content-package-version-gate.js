"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkPackageSafety = checkPackageSafety;
exports.parsePackageRoot = parsePackageRoot;
exports.assertPackageVersionGates = assertPackageVersionGates;
exports.parsePackageRelations = parsePackageRelations;
exports.assertRelationTargetsExist = assertRelationTargetsExist;
const common_1 = require("@nestjs/common");
const i18n_1 = require("../../common/i18n");
const content_package_helpers_1 = require("./content-package-helpers");
const ROOT_KEYS = [
    'format',
    'version',
    'exportedAt',
    'mediaIncluded',
    'posts',
    'flashes',
    'moments',
    'guestbook',
    'gallery',
    'projects',
    'links',
    'prompts',
    'subscriptions',
    'linkSettings',
    'gallerySettings',
    'folders',
    'tags',
    'site',
    'requireCommentApproval',
    'media',
    'omittedRelations',
];
function checkPackageSafety(input) {
    let nodes = 0;
    const checkKeys = (value, depth = 0) => {
        if (++nodes > 1000000 || depth > 32)
            (0, content_package_helpers_1.fail)('package.fieldNestingOrCount');
        if (value && typeof value === 'object')
            for (const [key, child] of Object.entries(value)) {
                if (['__proto__', 'constructor', 'prototype'].includes(key))
                    (0, content_package_helpers_1.fail)('package.fieldUnsupportedKey');
                checkKeys(child, depth + 1);
            }
    };
    checkKeys(input);
}
function parsePackageRoot(input) {
    return (0, content_package_helpers_1.record)(input, 'package.fieldRoot', ROOT_KEYS);
}
function assertPackageVersionGates(source) {
    if (source.format !== 'tixxin-content' ||
        ![1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22].includes(Number(source.version)) ||
        typeof source.version !== 'number')
        throw new common_1.BadRequestException((0, i18n_1.msg)('package.unsupportedVersion'));
    if (Number(source.version) < 9 && source.omittedRelations !== undefined)
        (0, content_package_helpers_1.fail)('package.fieldLegacyOmittedRelations');
    const omittedRelations = Number(source.version) >= 9 ? source.omittedRelations : 0;
    if (!Number.isSafeInteger(omittedRelations) || omittedRelations < 0 || omittedRelations > 72000)
        (0, content_package_helpers_1.fail)('package.fieldOmittedRelations');
    if (source.version === 1 && source.moments !== undefined)
        (0, content_package_helpers_1.fail)('package.fieldV1Moments');
    if (Number(source.version) < 3 && source.guestbook !== undefined)
        (0, content_package_helpers_1.fail)('package.fieldV2Guestbook');
    if (Number(source.version) < 4 && (source.gallery !== undefined || source.gallerySettings !== undefined))
        (0, content_package_helpers_1.fail)('package.fieldV3Gallery');
    if (Number(source.version) < 5 && source.projects !== undefined)
        (0, content_package_helpers_1.fail)('package.fieldV4Projects');
    if (Number(source.version) < 6 && (source.links !== undefined || source.linkSettings !== undefined))
        (0, content_package_helpers_1.fail)('package.fieldV5Links');
    if (Number(source.version) < 10 && source.prompts !== undefined)
        (0, content_package_helpers_1.fail)('package.fieldV9Prompts');
    if (Number(source.version) < 11 && source.subscriptions !== undefined)
        (0, content_package_helpers_1.fail)('package.fieldV10Subscriptions');
    return omittedRelations;
}
function parsePackageRelations(version, value, path, type, id) {
    if (version < 9) {
        if (value !== undefined)
            (0, content_package_helpers_1.fail)('package.fieldLegacyRelations');
        return [];
    }
    const seen = new Set();
    return (0, content_package_helpers_1.array)(value, path, 12).map((item) => {
        const row = (0, content_package_helpers_1.record)(item, path, ['type', 'id']);
        if (!['post', 'project', 'gallery'].includes(String(row.type)))
            (0, content_package_helpers_1.fail)('package.fieldRelationType');
        const targetId = (0, content_package_helpers_1.number)(row.id, path + '.id');
        const key = `${row.type}:${targetId}`;
        if (seen.has(key) || (row.type === type && targetId === id))
            (0, content_package_helpers_1.fail)('package.fieldRelationDuplicateOrSelf');
        seen.add(key);
        return { type: row.type, id: targetId };
    });
}
function assertRelationTargetsExist(posts, projects, gallery) {
    const targets = new Set([
        ...posts.map((row) => `post:${row.sourceId}`),
        ...projects.map((row) => `project:${row.sourceId}`),
        ...gallery.map((row) => `gallery:${row.sourceId}`),
    ]);
    for (const row of [...posts, ...projects, ...gallery])
        for (const relation of row.values.relatedContent ?? [])
            if (!targets.has(`${relation.type}:${relation.id}`))
                (0, content_package_helpers_1.fail)('package.fieldRelationTargetMissing');
}
//# sourceMappingURL=content-package-version-gate.js.map