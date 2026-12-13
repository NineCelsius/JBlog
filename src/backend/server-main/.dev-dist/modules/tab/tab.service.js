"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TabService = exports.isWebUrl = exports.IMPORT_LIMITS = void 0;
exports.isWebUrlPlaceholderRemoved = isWebUrlPlaceholderRemoved;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const tab_bookmark_entity_1 = require("../../entities/tab-bookmark.entity");
const tab_category_entity_1 = require("../../entities/tab-category.entity");
const i18n_1 = require("../../common/i18n");
const tab_import_1 = require("./tab-import");
const tab_rules_1 = require("./tab.rules");
Object.defineProperty(exports, "IMPORT_LIMITS", { enumerable: true, get: function () { return tab_rules_1.IMPORT_LIMITS; } });
Object.defineProperty(exports, "isWebUrl", { enumerable: true, get: function () { return tab_rules_1.isWebUrl; } });
function isWebUrlPlaceholderRemoved() {
}
function categoryView(row) {
    return {
        id: row.id,
        name: row.name,
        icon: row.icon,
        color: row.color,
        description: row.description,
        sortOrder: row.sortOrder,
        collapsed: row.collapsed,
    };
}
function bookmarkView(row) {
    return {
        id: row.id,
        name: row.name,
        url: row.url,
        icon: row.icon,
        color: row.color,
        categoryId: row.category?.id ?? '',
        sortOrder: row.sortOrder,
        description: row.description,
        faviconUrl: row.faviconUrl ?? '',
        faviconFailed: row.faviconFailed,
        pinned: row.pinned,
        createdAt: row.createdAt.toISOString(),
        updatedAt: row.updatedAt.toISOString(),
    };
}
let TabService = class TabService {
    em;
    constructor(em) {
        this.em = em;
    }
    async list() {
        const [categories, bookmarks] = await Promise.all([
            this.em.find(tab_category_entity_1.TabCategory, {}, { orderBy: { sortOrder: 'asc', id: 'asc' } }),
            this.em.find(tab_bookmark_entity_1.TabBookmark, {}, { populate: ['category'], orderBy: { sortOrder: 'asc', id: 'asc' } }),
        ]);
        return { categories: categories.map(categoryView), bookmarks: bookmarks.map(bookmarkView) };
    }
    async createCategory(dto) {
        return this.em.transactional(async (em) => {
            const max = await em.findOne(tab_category_entity_1.TabCategory, {}, { orderBy: { sortOrder: 'desc' } });
            const row = em.create(tab_category_entity_1.TabCategory, {
                name: dto.name,
                icon: dto.icon ?? '',
                color: dto.color ?? '',
                description: dto.description ?? '',
                sortOrder: (max?.sortOrder ?? 0) + 1,
            });
            await em.persistAndFlush(row);
            return categoryView(row);
        });
    }
    async updateCategory(id, dto) {
        return this.em.transactional(async (em) => {
            const row = await this.findCategory(em, id);
            if (dto.name !== undefined)
                row.name = dto.name;
            if (dto.icon !== undefined)
                row.icon = dto.icon;
            if (dto.color !== undefined)
                row.color = dto.color;
            if (dto.description !== undefined)
                row.description = dto.description;
            if (dto.collapsed !== undefined)
                row.collapsed = dto.collapsed;
            if (dto.sortOrder !== undefined)
                row.sortOrder = dto.sortOrder;
            await em.flush();
            return categoryView(row);
        });
    }
    async removeCategory(id) {
        await this.em.transactional(async (em) => {
            const row = await this.findCategory(em, id);
            await em.removeAndFlush(row);
        });
    }
    async createBookmark(dto) {
        if (!(0, tab_rules_1.isWebUrl)(dto.url))
            throw new common_1.BadRequestException((0, i18n_1.msg)('tab.urlInvalid'));
        return this.em.transactional(async (em) => {
            const category = dto.categoryId ? await this.findCategory(em, dto.categoryId) : null;
            const max = await em.findOne(tab_bookmark_entity_1.TabBookmark, category ? { category: category.id } : { category: null }, { orderBy: { sortOrder: 'desc' } });
            const row = em.create(tab_bookmark_entity_1.TabBookmark, {
                category,
                name: dto.name,
                url: dto.url,
                icon: dto.icon ?? '',
                color: dto.color ?? '',
                description: dto.description ?? '',
                pinned: dto.pinned ?? false,
                sortOrder: (max?.sortOrder ?? 0) + 1,
            });
            await em.persistAndFlush(row);
            return bookmarkView(row);
        });
    }
    async updateBookmark(id, dto) {
        if (dto.url !== undefined && !(0, tab_rules_1.isWebUrl)(dto.url))
            throw new common_1.BadRequestException((0, i18n_1.msg)('tab.urlInvalid'));
        return this.em.transactional(async (em) => {
            const row = await this.findBookmark(em, id);
            if (dto.categoryId !== undefined) {
                row.category = dto.categoryId ? await this.findCategory(em, dto.categoryId) : null;
            }
            if (dto.name !== undefined)
                row.name = dto.name;
            if (dto.url !== undefined)
                row.url = dto.url;
            if (dto.icon !== undefined)
                row.icon = dto.icon;
            if (dto.color !== undefined)
                row.color = dto.color;
            if (dto.description !== undefined)
                row.description = dto.description;
            if (dto.faviconUrl !== undefined)
                row.faviconUrl = dto.faviconUrl || null;
            if (dto.faviconFailed !== undefined)
                row.faviconFailed = dto.faviconFailed;
            if (dto.pinned !== undefined)
                row.pinned = dto.pinned;
            if (dto.sortOrder !== undefined)
                row.sortOrder = dto.sortOrder;
            await em.flush();
            return bookmarkView(row);
        });
    }
    async removeBookmark(id) {
        await this.em.transactional(async (em) => {
            const row = await this.findBookmark(em, id);
            await em.removeAndFlush(row);
        });
    }
    async reorderBookmarks(dto) {
        await this.em.transactional(async (em) => {
            const rows = await em.find(tab_bookmark_entity_1.TabBookmark, { id: { $in: dto.updates.map((u) => u.id) } });
            const byId = new Map(rows.map((row) => [row.id, row]));
            if (byId.size !== new Set(dto.updates.map((u) => u.id)).size)
                throw new common_1.ConflictException((0, i18n_1.msg)('tab.reorderUnknown'));
            const categoryIds = [...new Set(dto.updates.map((u) => u.categoryId).filter(Boolean))];
            const categories = categoryIds.length
                ? await em.find(tab_category_entity_1.TabCategory, { id: { $in: categoryIds } })
                : [];
            const byCategory = new Map(categories.map((row) => [row.id, row]));
            if (byCategory.size !== categoryIds.length)
                throw new common_1.ConflictException((0, i18n_1.msg)('tab.reorderUnknown'));
            for (const update of dto.updates) {
                const row = byId.get(update.id);
                row.category = update.categoryId ? byCategory.get(update.categoryId) : null;
                row.sortOrder = update.sortOrder;
            }
            await em.flush();
        });
    }
    async reorderCategories(dto) {
        await this.em.transactional(async (em) => {
            const rows = await em.find(tab_category_entity_1.TabCategory, { id: { $in: dto.updates.map((u) => u.id) } });
            const byId = new Map(rows.map((row) => [row.id, row]));
            if (byId.size !== new Set(dto.updates.map((u) => u.id)).size)
                throw new common_1.ConflictException((0, i18n_1.msg)('tab.reorderUnknown'));
            for (const update of dto.updates)
                byId.get(update.id).sortOrder = update.sortOrder;
            await em.flush();
        });
    }
    async importBulk(dto) {
        await (0, tab_import_1.importTabData)(this.em, dto);
        return this.list();
    }
    async findCategory(em, id) {
        const row = await em.findOne(tab_category_entity_1.TabCategory, { id });
        if (!row)
            throw new common_1.NotFoundException((0, i18n_1.msg)('tab.categoryNotFound'));
        return row;
    }
    async findBookmark(em, id) {
        const row = await em.findOne(tab_bookmark_entity_1.TabBookmark, { id }, { populate: ['category'] });
        if (!row)
            throw new common_1.NotFoundException((0, i18n_1.msg)('tab.bookmarkNotFound'));
        return row;
    }
};
exports.TabService = TabService;
exports.TabService = TabService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], TabService);
//# sourceMappingURL=tab.service.js.map