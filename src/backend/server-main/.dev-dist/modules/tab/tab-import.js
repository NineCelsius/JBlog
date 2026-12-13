"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateImport = validateImport;
exports.importTabData = importTabData;
const common_1 = require("@nestjs/common");
const tab_bookmark_entity_1 = require("../../entities/tab-bookmark.entity");
const tab_category_entity_1 = require("../../entities/tab-category.entity");
const i18n_1 = require("../../common/i18n");
const tab_rules_1 = require("./tab.rules");
function validateImport(dto) {
    if (dto.categories.length > tab_rules_1.IMPORT_LIMITS.categories || dto.bookmarks.length > tab_rules_1.IMPORT_LIMITS.bookmarks) {
        throw new common_1.BadRequestException((0, i18n_1.msg)('tab.importTooMany', tab_rules_1.IMPORT_LIMITS));
    }
    const names = new Set(dto.categories.map((category) => category.name));
    if (names.size !== dto.categories.length)
        throw new common_1.BadRequestException((0, i18n_1.msg)('tab.importCategoryDuplicate'));
    for (const bookmark of dto.bookmarks) {
        if (!(0, tab_rules_1.isWebUrl)(bookmark.url))
            throw new common_1.BadRequestException((0, i18n_1.msg)('tab.urlInvalid'));
        if (!names.has(bookmark.categoryName))
            throw new common_1.BadRequestException((0, i18n_1.msg)('tab.importCategoryUnknown', { name: bookmark.name }));
    }
}
function addCategories(em, dto, existing) {
    const nameToId = new Map(existing.map((row) => [row.name, row.id]));
    let order = existing.reduce((max, row) => Math.max(max, row.sortOrder), 0);
    const rows = [...existing];
    for (const draft of dto.categories) {
        if (dto.mode === 'merge' && nameToId.has(draft.name))
            continue;
        const row = em.create(tab_category_entity_1.TabCategory, {
            name: draft.name,
            icon: draft.icon ?? '',
            color: draft.color ?? '',
            description: draft.description ?? '',
            sortOrder: ++order,
        });
        em.persist(row);
        nameToId.set(row.name, row.id);
        rows.push(row);
    }
    return { nameToId, rows };
}
function addBookmarks({ em, dto, nameToId, categories, existing }) {
    const categoryById = new Map(categories.map((row) => [row.id, row]));
    const orderByCategory = new Map();
    const knownUrls = new Set();
    for (const row of existing) {
        const key = row.category?.id ?? '';
        orderByCategory.set(key, Math.max(orderByCategory.get(key) ?? 0, row.sortOrder));
        knownUrls.add(`${key}\u0000${row.url}`);
    }
    const seen = new Set();
    for (const draft of dto.bookmarks) {
        const categoryId = nameToId.get(draft.categoryName);
        const key = `${categoryId}\u0000${draft.url}`;
        if (dto.mode === 'merge' && (knownUrls.has(key) || seen.has(key)))
            continue;
        seen.add(key);
        const order = (orderByCategory.get(categoryId) ?? 0) + 1;
        orderByCategory.set(categoryId, order);
        em.persist(em.create(tab_bookmark_entity_1.TabBookmark, {
            category: categoryById.get(categoryId),
            name: draft.name,
            url: draft.url,
            icon: draft.icon ?? '',
            color: draft.color ?? '',
            description: draft.description ?? '',
            sortOrder: order,
        }));
    }
}
async function importTabData(em, dto) {
    validateImport(dto);
    await em.transactional(async (tx) => {
        const replacing = dto.mode === 'replace';
        if (replacing) {
            await tx.nativeDelete(tab_bookmark_entity_1.TabBookmark, {});
            await tx.nativeDelete(tab_category_entity_1.TabCategory, {});
        }
        const { nameToId, rows } = addCategories(tx, dto, replacing ? [] : await tx.find(tab_category_entity_1.TabCategory, {}));
        const existing = replacing ? [] : await tx.find(tab_bookmark_entity_1.TabBookmark, {}, { populate: ['category'] });
        addBookmarks({ em: tx, dto, nameToId, categories: rows, existing });
        await tx.flush();
    });
}
//# sourceMappingURL=tab-import.js.map