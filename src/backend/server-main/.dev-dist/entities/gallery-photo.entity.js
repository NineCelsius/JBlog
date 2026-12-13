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
exports.GalleryPhoto = exports.GALLERY_STATUSES = void 0;
const core_1 = require("@mikro-orm/core");
const media_asset_entity_1 = require("./media-asset.entity");
exports.GALLERY_STATUSES = ['draft', 'published', 'withdrawn'];
let GalleryPhoto = class GalleryPhoto {
    [core_1.OptionalProps];
    relatedContent = [];
    id;
    media;
    externalUrl;
    title;
    description = '';
    category = '';
    takenOn;
    location = '';
    device = '';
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
exports.GalleryPhoto = GalleryPhoto;
__decorate([
    (0, core_1.Property)({ type: 'json', defaultRaw: "'[]'::jsonb" }),
    __metadata("design:type", Array)
], GalleryPhoto.prototype, "relatedContent", void 0);
__decorate([
    (0, core_1.PrimaryKey)({ type: 'integer', autoincrement: true }),
    __metadata("design:type", Number)
], GalleryPhoto.prototype, "id", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => media_asset_entity_1.MediaAsset, deleteRule: 'restrict', nullable: true }),
    __metadata("design:type", Object)
], GalleryPhoto.prototype, "media", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], GalleryPhoto.prototype, "externalUrl", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], GalleryPhoto.prototype, "title", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], GalleryPhoto.prototype, "description", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], GalleryPhoto.prototype, "category", void 0);
__decorate([
    (0, core_1.Property)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], GalleryPhoto.prototype, "takenOn", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], GalleryPhoto.prototype, "location", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], GalleryPhoto.prototype, "device", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: 'draft' }),
    __metadata("design:type", String)
], GalleryPhoto.prototype, "status", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], GalleryPhoto.prototype, "sortOrder", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], GalleryPhoto.prototype, "revision", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], GalleryPhoto.prototype, "requestId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], GalleryPhoto.prototype, "requestHash", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], GalleryPhoto.prototype, "publishedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], GalleryPhoto.prototype, "deletedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], GalleryPhoto.prototype, "createdAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', onUpdate: () => new Date() }),
    __metadata("design:type", Date)
], GalleryPhoto.prototype, "updatedAt", void 0);
exports.GalleryPhoto = GalleryPhoto = __decorate([
    (0, core_1.Entity)({ tableName: 'gallery_photo' }),
    (0, core_1.Index)({ name: 'gallery_visibility_order_idx', properties: ['status', 'deletedAt', 'sortOrder', 'id'] }),
    (0, core_1.Unique)({ properties: ['requestId'] }),
    (0, core_1.Check)({
        name: 'gallery_photo_source_check',
        expression: '(media_id is not null and external_url is null) or (media_id is null and external_url is not null and length(external_url) > 0)',
    })
], GalleryPhoto);
//# sourceMappingURL=gallery-photo.entity.js.map