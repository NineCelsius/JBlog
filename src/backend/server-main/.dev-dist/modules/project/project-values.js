"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectUrl = projectUrl;
exports.projectId = projectId;
exports.projectValues = projectValues;
const common_1 = require("@nestjs/common");
const content_relations_1 = require("../content-relations/content-relations");
const i18n_1 = require("../../common/i18n");
function projectUrl(value) {
    const input = value.trim();
    if (/[\\\s]/u.test(input) ||
        [...input].some((character) => character.charCodeAt(0) < 32 || character.charCodeAt(0) === 127))
        throw new common_1.BadRequestException((0, i18n_1.msg)('project.linkMalformed'));
    let normalized;
    try {
        if (!/^https?:\/\/[^/]/i.test(input))
            throw new Error('invalid');
        const url = new URL(input);
        if (!['http:', 'https:'].includes(url.protocol) || !url.hostname || url.username || url.password)
            throw new Error('invalid');
        normalized = url.toString();
    }
    catch {
        throw new common_1.BadRequestException((0, i18n_1.msg)('project.linkInvalid'));
    }
    if (normalized.length > 2048)
        throw new common_1.BadRequestException((0, i18n_1.msg)('project.linkTooLong'));
    return normalized;
}
function projectId(id) {
    if (!Number.isSafeInteger(id) || id < 1 || id > 2147483647)
        throw new common_1.BadRequestException((0, i18n_1.msg)('project.idInvalid'));
}
function projectValues(input) {
    const values = Object.fromEntries(Object.entries(input).filter(([name, value]) => !['requestId', 'revision'].includes(name) && value !== undefined));
    if (input.tags) {
        const seen = new Set();
        values.tags = input.tags
            .map((tag) => ({ label: tag.label.trim(), color: tag.color }))
            .filter((tag) => {
            const key = tag.label.toLowerCase();
            if (!key)
                throw new common_1.BadRequestException((0, i18n_1.msg)('project.tagEmpty'));
            if (seen.has(key))
                return false;
            seen.add(key);
            return true;
        });
    }
    if (input.relatedContent !== undefined)
        values.relatedContent = (0, content_relations_1.normalizeContentRelations)(input.relatedContent);
    if (input.links) {
        if (new Set(input.links.map((link) => link.kind)).size !== input.links.length)
            throw new common_1.BadRequestException((0, i18n_1.msg)('project.linkKindDuplicate'));
        values.links = input.links.map((link) => ({ kind: link.kind, href: projectUrl(link.href) }));
    }
    return values;
}
//# sourceMappingURL=project-values.js.map