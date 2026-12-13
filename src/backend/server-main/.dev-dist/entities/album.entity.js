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
exports.Album = exports.ALBUM_STATUSES = void 0;
const core_1 = require("@mikro-orm/core");
const media_asset_entity_1 = require("./media-asset.entity");
exports.ALBUM_STATUSES = ['draft', 'published', 'withdrawn'];
let Album = class Album {
    [core_1.OptionalProps];
    id;
    coverMedia;
    title;
    description = '';
    status = 'draft';
    sortOrder = 0;
    revision = 0;
    requestId;
    requestHash;
    publishedAt;
    deletedAt;
    createdAt = new Date();
    updatedAt = new Date();
};
exports.Album = Album;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'integer', autoincrement: true }),
    __metadata("design:type", Number)
], Album.prototype, "id", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => media_asset_entity_1.MediaAsset, deleteRule: 'restrict', nullable: true }),
    __metadata("design:type", Object)
], Album.prototype, "coverMedia", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], Album.prototype, "title", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], Album.prototype, "description", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: 'draft' }),
    __metadata("design:type", String)
], Album.prototype, "status", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], Album.prototype, "sortOrder", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], Album.prototype, "revision", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Album.prototype, "requestId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Album.prototype, "requestHash", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], Album.prototype, "publishedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], Album.prototype, "deletedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], Album.prototype, "createdAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', onUpdate: () => new Date() }),
    __metadata("design:type", Date)
], Album.prototype, "updatedAt", void 0);
exports.Album = Album = __decorate([
    (0, core_1.Entity)({ tableName: 'album' }),
    (0, core_1.Index)({ name: 'album_visibility_order_idx', properties: ['status', 'deletedAt', 'sortOrder', 'id'] }),
    (0, core_1.Unique)({ properties: ['requestId'] })
], Album);
//# sourceMappingURL=album.entity.js.map