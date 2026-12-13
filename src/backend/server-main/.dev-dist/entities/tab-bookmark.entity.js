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
exports.TabBookmark = void 0;
const core_1 = require("@mikro-orm/core");
const node_crypto_1 = require("node:crypto");
const tab_category_entity_1 = require("./tab-category.entity");
let TabBookmark = class TabBookmark {
    [core_1.OptionalProps];
    id = (0, node_crypto_1.randomUUID)();
    category;
    name;
    url;
    icon = '';
    color = '';
    description = '';
    faviconUrl;
    faviconFailed = false;
    pinned = false;
    sortOrder = 0;
    createdAt = new Date();
    updatedAt = new Date();
};
exports.TabBookmark = TabBookmark;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'text' }),
    __metadata("design:type", String)
], TabBookmark.prototype, "id", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => tab_category_entity_1.TabCategory, deleteRule: 'cascade', nullable: true }),
    (0, core_1.Index)(),
    __metadata("design:type", Object)
], TabBookmark.prototype, "category", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], TabBookmark.prototype, "name", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], TabBookmark.prototype, "url", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], TabBookmark.prototype, "icon", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], TabBookmark.prototype, "color", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], TabBookmark.prototype, "description", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], TabBookmark.prototype, "faviconUrl", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], TabBookmark.prototype, "faviconFailed", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], TabBookmark.prototype, "pinned", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], TabBookmark.prototype, "sortOrder", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], TabBookmark.prototype, "createdAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', onUpdate: () => new Date() }),
    __metadata("design:type", Date)
], TabBookmark.prototype, "updatedAt", void 0);
exports.TabBookmark = TabBookmark = __decorate([
    (0, core_1.Entity)({ tableName: 'tab_bookmark' }),
    (0, core_1.Index)({ name: 'tab_bookmark_category_order_idx', properties: ['category', 'sortOrder', 'id'] })
], TabBookmark);
//# sourceMappingURL=tab-bookmark.entity.js.map