"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.relationSources = relationSources;
exports.createRelationHasher = createRelationHasher;
exports.makeRelationMapping = makeRelationMapping;
exports.mappedRelations = mappedRelations;
const content_package_1 = require("./content-package");
const i18n_1 = require("../../common/i18n");
const types = ['post', 'project', 'gallery'];
const key = (type, id) => `${type}:${id}`;
function relationSources(input, type) {
    return type === 'post' ? input.posts : type === 'project' ? input.projects : input.gallery;
}
function createRelationHasher(input, hashBase) {
    const base = new Map();
    for (const type of types)
        for (const row of relationSources(input, type))
            base.set(key(type, row.sourceId), hashBase(type, row.values));
    return (type, id, override) => {
        const row = relationSources(input, type).find((item) => item.sourceId === id);
        const own = override === undefined ? base.get(key(type, id)) : hashBase(type, override);
        const related = row.values.relatedContent ?? [];
        if (!related.length)
            return own;
        return (0, content_package_1.packageHash)({
            own,
            related: related.map((item) => [item.type, base.get(key(item.type, item.id)) ?? 'missing']),
        });
    };
}
function makeRelationMapping(current, incoming, plans, currentHash, incomingHash) {
    const mapping = {}, errors = [];
    let omitted = incoming.omittedRelations ?? 0;
    for (const type of types) {
        const known = new Map();
        for (const row of relationSources(current, type))
            if (!row.deleted && !known.has(currentHash(type, row.sourceId)))
                known.set(currentHash(type, row.sourceId), { type, existingId: row.sourceId });
        for (const row of relationSources(incoming, type)) {
            const hash = incomingHash(type, row.sourceId);
            const plan = plans[type].find((item) => item.sourceId === row.sourceId);
            const target = row.deleted ? null : plan.skip ? (known.get(hash) ?? null) : { type, copySourceId: row.sourceId };
            mapping[key(type, row.sourceId)] = target;
            if (target && !plan.skip)
                known.set(hash, target);
        }
    }
    for (const type of types)
        for (const row of relationSources(incoming, type)) {
            if (plans[type].find((item) => item.sourceId === row.sourceId)?.skip)
                continue;
            const own = mapping[key(type, row.sourceId)];
            for (const relation of row.values.relatedContent ?? []) {
                const target = mapping[key(relation.type, relation.id)];
                if (!target)
                    omitted++;
                else if (own && JSON.stringify(own) === JSON.stringify(target))
                    errors.push((0, i18n_1.zh)('backup.planRelationSelf', { type, sourceId: row.sourceId }));
            }
        }
    return { mapping, omitted, errors };
}
function mappedRelations(type, sourceId, related, mapping, created) {
    const own = created[type].find((item) => item.sourceId === sourceId)?.id;
    const result = [], seen = new Set();
    for (const relation of related) {
        const target = mapping[key(relation.type, relation.id)];
        if (!target)
            continue;
        const id = target.existingId ?? created[target.type].find((item) => item.sourceId === target.copySourceId)?.id;
        if (!id)
            throw new Error('关联目标映射未完成');
        if (type === target.type && own === id)
            throw new Error('关联映射出现自身引用');
        const identity = key(target.type, id);
        if (!seen.has(identity)) {
            result.push({ type: target.type, id });
            seen.add(identity);
        }
    }
    return result;
}
//# sourceMappingURL=content-relation-plan.js.map