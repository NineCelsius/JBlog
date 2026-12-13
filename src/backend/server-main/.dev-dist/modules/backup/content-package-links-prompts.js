"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parsePackageLinks = parsePackageLinks;
exports.parsePackageLinkSettings = parsePackageLinkSettings;
exports.parsePackagePrompts = parsePackagePrompts;
const common_1 = require("@nestjs/common");
const class_validator_1 = require("class-validator");
const link_values_1 = require("../link/link-values");
const prompts_dto_1 = require("../prompts/prompts.dto");
const prompts_values_1 = require("../prompts/prompts-values");
const i18n_1 = require("../../common/i18n");
const content_package_helpers_1 = require("./content-package-helpers");
function parsePackageLinks(rawLinks, version) {
    const links = (0, content_package_helpers_1.array)(version >= 6 ? rawLinks : [], 'links', 2000).map((value, index) => {
        const path = `links[${index}]`;
        const row = (0, content_package_helpers_1.record)(value, path, ['sourceId', 'createdAt', 'publishedAt', 'deleted', 'values']);
        const values = (0, content_package_helpers_1.record)(row.values, `${path}.values`, [
            'name',
            'description',
            'url',
            'logoMediaId',
            'logoUrl',
            'status',
            'isFeatured',
            'sortOrder',
        ]);
        const logoMediaId = values.logoMediaId === null ? null : (0, content_package_helpers_1.text)(values.logoMediaId, `${path}.logoMediaId`, 36, 1);
        if (logoMediaId !== null && !(0, class_validator_1.isUUID)(logoMediaId, '4'))
            (0, content_package_helpers_1.fail)(`${path}.logoMediaId`);
        if (logoMediaId !== null && values.logoUrl !== null)
            throw new common_1.BadRequestException((0, i18n_1.msg)('package.imageSourceConflict', { path }));
        if (typeof values.status !== 'string' || !['draft', 'published', 'withdrawn'].includes(values.status))
            (0, content_package_helpers_1.fail)(`${path}.status`);
        if (!Number.isInteger(values.sortOrder) ||
            Number(values.sortOrder) < -1000000 ||
            Number(values.sortOrder) > 1000000)
            (0, content_package_helpers_1.fail)(`${path}.sortOrder`);
        return {
            sourceId: (0, content_package_helpers_1.number)(row.sourceId, `${path}.sourceId`),
            createdAt: (0, content_package_helpers_1.date)(row.createdAt, `${path}.createdAt`),
            publishedAt: row.publishedAt === null ? null : (0, content_package_helpers_1.date)(row.publishedAt, `${path}.publishedAt`),
            deleted: (0, content_package_helpers_1.boolean)(row.deleted, `${path}.deleted`),
            values: {
                name: (0, content_package_helpers_1.text)(values.name, `${path}.name`, 80, 1).trim(),
                description: (0, content_package_helpers_1.text)(values.description, `${path}.description`, 300).trim(),
                url: (0, link_values_1.linkUrl)((0, content_package_helpers_1.text)(values.url, `${path}.url`, 2048, 1)),
                logoMediaId: logoMediaId?.toLowerCase() ?? null,
                logoUrl: values.logoUrl === null ? null : (0, link_values_1.linkLogoUrl)((0, content_package_helpers_1.text)(values.logoUrl, `${path}.logoUrl`, 2048, 1)),
                status: values.status,
                isFeatured: (0, content_package_helpers_1.boolean)(values.isFeatured, `${path}.isFeatured`),
                sortOrder: Number(values.sortOrder),
            },
        };
    });
    if (new Set(links.map((link) => link.sourceId)).size !== links.length)
        (0, content_package_helpers_1.fail)('package.fieldLinkIdDuplicate');
    return links;
}
function parsePackageLinkSettings(rawSettings, version) {
    if (version < 6)
        return null;
    const settings = (0, content_package_helpers_1.record)(rawSettings, 'linkSettings', ['rules']);
    return {
        rules: (0, content_package_helpers_1.array)(settings.rules, 'linkSettings.rules', 12).map((value) => (0, content_package_helpers_1.text)(value, 'package.fieldLinkRule', 300, 1).trim()),
    };
}
function parsePackagePrompts(rawPrompts, version) {
    const prompts = (0, content_package_helpers_1.array)(version >= 10 ? rawPrompts : [], 'prompts', 3000).map((value, index) => {
        const path = `prompts[${index}]`;
        const row = (0, content_package_helpers_1.record)(value, path, ['sourceId', 'createdAt', 'publishedAt', 'values']);
        const keys = [
            'title',
            'description',
            'prompt',
            'negativePrompt',
            'model',
            'tags',
            'mediaId',
            'externalImageUrl',
            'imageAlt',
            'sourceUrl',
            'status',
        ];
        const raw = (0, content_package_helpers_1.record)(row.values, `${path}.values`, keys);
        if (keys.some((key) => raw[key] === undefined))
            (0, content_package_helpers_1.fail)(`${path}.values`);
        const values = (0, prompts_values_1.promptValues)((0, content_package_helpers_1.dto)(prompts_dto_1.SavePromptDto, raw, `${path}.values`));
        if (Boolean(values.mediaId) === Boolean(values.externalImageUrl))
            throw new common_1.BadRequestException((0, i18n_1.msg)('package.imageSourceConflict', { path }));
        values.mediaId = values.mediaId?.toLowerCase() ?? null;
        return {
            sourceId: (0, content_package_helpers_1.number)(row.sourceId, `${path}.sourceId`),
            createdAt: (0, content_package_helpers_1.date)(row.createdAt, `${path}.createdAt`),
            publishedAt: row.publishedAt === null ? null : (0, content_package_helpers_1.date)(row.publishedAt, `${path}.publishedAt`),
            values,
        };
    });
    if (new Set(prompts.map((prompt) => prompt.sourceId)).size !== prompts.length)
        (0, content_package_helpers_1.fail)('package.fieldPromptIdDuplicate');
    return prompts;
}
//# sourceMappingURL=content-package-links-prompts.js.map