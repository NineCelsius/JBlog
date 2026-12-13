"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.normalizeContentRelations = normalizeContentRelations;
exports.resolveContentRelations = resolveContentRelations;
exports.validateContentRelations = validateContentRelations;
exports.searchContentRelations = searchContentRelations;
const common_1 = require("@nestjs/common");
const content_relation_1 = require("../../common/types/content-relation");
const i18n_1 = require("../../common/i18n");
const relationTables = { post: 'post', project: 'project', gallery: 'gallery_photo' };
function normalizeContentRelations(value, source) {
    if (!Array.isArray(value) || value.length > 12)
        throw new common_1.BadRequestException((0, i18n_1.msg)('common.relationsTooMany'));
    const seen = new Set();
    return value
        .map((item) => {
        const relation = item;
        if (!relation ||
            !content_relation_1.CONTENT_RELATION_TYPES.includes(relation.type) ||
            !Number.isSafeInteger(relation.id) ||
            relation.id < 1 ||
            relation.id > 2147483647)
            throw new common_1.BadRequestException((0, i18n_1.msg)('common.relationInvalid'));
        if (source && source.type === relation.type && source.id === relation.id)
            throw new common_1.BadRequestException((0, i18n_1.msg)('common.relationSelf'));
        return { type: relation.type, id: relation.id };
    })
        .filter((relation) => {
        const key = `${relation.type}:${relation.id}`;
        if (seen.has(key))
            return false;
        seen.add(key);
        return true;
    });
}
async function resolveContentRelations(em, related, admin = false, locale = i18n_1.DEFAULT_API_LOCALE) {
    if (!related.length)
        return [];
    const rows = new Map();
    const queries = [], parameters = [];
    for (const type of content_relation_1.CONTENT_RELATION_TYPES) {
        const ids = related.filter((item) => item.type === type).map((item) => item.id);
        if (!ids.length)
            continue;
        queries.push(`select '${type}' as type,id,title,status::text,deleted_at,${type === 'post' ? 'slug' : 'null as slug'} from ${relationTables[type]} where id in (${ids.map(() => '?').join(',')})`);
        parameters.push(...ids);
    }
    const targets = await em.execute(queries.join(' union all '), parameters);
    for (const target of targets)
        rows.set(`${target.type}:${target.id}`, target);
    return related.flatMap((relation) => {
        const target = rows.get(`${relation.type}:${relation.id}`);
        const available = !!target && !target.deleted_at;
        if (!admin && (!available || target.status !== 'published'))
            return [];
        const url = relation.type === 'post'
            ? `/articles/${target?.slug ? encodeURIComponent(target.slug) : relation.id}`
            : relation.type === 'project'
                ? `/projects?project=${relation.id}`
                : `/gallery?photo=${relation.id}`;
        return [
            {
                ...relation,
                title: target?.title ?? (0, i18n_1.translate)(locale, 'common.relationFallbackTitle', { id: relation.id }),
                url,
                ...(admin ? { status: !target ? 'missing' : target.deleted_at ? 'deleted' : target.status, available } : {}),
            },
        ];
    });
}
async function validateContentRelations(em, value, previous, source) {
    const next = normalizeContentRelations(value, source);
    const existing = new Set(previous.map((item) => `${item.type}:${item.id}`));
    const targets = await resolveContentRelations(em, next, true);
    if (targets.some((item) => !item.available && !existing.has(`${item.type}:${item.id}`)))
        throw new common_1.BadRequestException((0, i18n_1.msg)('common.relationTargetMissing'));
    return next;
}
async function searchContentRelations(em, type, q = '', page = 1) {
    const pattern = '%' + q.replace(/[\\%_]/g, (char) => '\\' + char) + '%';
    const where = 'deleted_at is null and title ilike ?';
    const [count] = await em.execute(`select count(*)::int as total from ${relationTables[type]} where ${where}`, [pattern]);
    const items = await em.execute(`select id,title,status from ${relationTables[type]} where ${where} order by updated_at desc,id desc limit 12 offset ?`, [pattern, (page - 1) * 12]);
    return {
        items: items.map((item) => ({ type, ...item, available: true })),
        total: count?.total ?? 0,
        page,
        pageSize: 12,
    };
}
//# sourceMappingURL=content-relations.js.map