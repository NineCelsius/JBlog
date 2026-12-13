"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.promptId = promptId;
exports.promptSourceUrl = promptSourceUrl;
exports.promptValues = promptValues;
exports.promptWhere = promptWhere;
const common_1 = require("@nestjs/common");
const i18n_1 = require("../../common/i18n");
const core_1 = require("@mikro-orm/core");
const gallery_values_1 = require("../gallery/gallery-values");
function promptId(id) {
    if (!Number.isSafeInteger(id) || id < 1 || id > 2147483647)
        throw new common_1.BadRequestException((0, i18n_1.msg)('prompt.idInvalid'));
}
function promptSourceUrl(value) {
    const input = value.trim();
    if (!input)
        return '';
    if (!/^https?:\/\/[^/]/i.test(input) ||
        /[\\\s]/u.test(input) ||
        [...input].some((character) => character.charCodeAt(0) < 32 || character.charCodeAt(0) === 127))
        throw new common_1.BadRequestException((0, i18n_1.msg)('prompt.sourceUrlMalformed'));
    try {
        const url = new URL(input);
        if (!['http:', 'https:'].includes(url.protocol) || !url.hostname || url.username || url.password)
            throw new Error('invalid');
        if (url.href.length > 2048)
            throw new Error('too long');
        return url.href;
    }
    catch {
        throw new common_1.BadRequestException((0, i18n_1.msg)('prompt.sourceUrlInvalid'));
    }
}
function promptValues(input) {
    const values = Object.fromEntries(Object.entries(input).filter(([name, value]) => !['requestId', 'revision'].includes(name) && value !== undefined));
    for (const key of ['title', 'description', 'prompt', 'negativePrompt', 'model', 'imageAlt'])
        if (values[key] !== undefined)
            values[key] = values[key].trim();
    if (values.title === '' || values.prompt === '')
        throw new common_1.BadRequestException((0, i18n_1.msg)('prompt.titleAndPromptRequired'));
    if (input.tags) {
        const seen = new Set();
        values.tags = input.tags
            .map((tag) => tag.trim())
            .filter((tag) => {
            if (!tag)
                throw new common_1.BadRequestException((0, i18n_1.msg)('prompt.tagEmpty'));
            const key = tag.toLowerCase();
            if (seen.has(key))
                return false;
            seen.add(key);
            return true;
        });
    }
    if (values.externalImageUrl !== undefined && values.externalImageUrl !== null)
        values.externalImageUrl = (0, gallery_values_1.galleryExternalUrl)(values.externalImageUrl);
    if (values.sourceUrl !== undefined)
        values.sourceUrl = promptSourceUrl(values.sourceUrl);
    return values;
}
function promptWhere(query, admin = false) {
    const where = admin ? {} : { status: 'published' };
    const status = query.status;
    if (admin && status && status !== 'all')
        where.status = status;
    if (query.model)
        where.model = { $ilike: query.model.replace(/[\\%_]/g, '\\$&') };
    if (query.tag)
        where.$and = [
            {
                [(0, core_1.raw)((alias) => `exists(select 1 from jsonb_array_elements_text(${alias}.tags) tag where lower(tag)=?)`, [query.tag.toLowerCase()])]: true,
            },
        ];
    if (query.q) {
        const pattern = `%${query.q.replace(/[\\%_]/g, '\\$&')}%`;
        where.$or = [
            { title: { $ilike: pattern } },
            { description: { $ilike: pattern } },
            { prompt: { $ilike: pattern } },
            { model: { $ilike: pattern } },
            { [(0, core_1.raw)((alias) => `${alias}.tags::text`)]: { $ilike: pattern } },
        ];
    }
    return where;
}
//# sourceMappingURL=prompts-values.js.map