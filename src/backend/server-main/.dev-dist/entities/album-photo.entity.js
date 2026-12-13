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
exports.AlbumPhoto = exports.ALBUM_PHOTO_STATUSES = void 0;
const core_1 = require("@mikro-orm/core");
const media_asset_entity_1 = require("./media-asset.entity");
const album_entity_1 = require("./album.entity");
exports.ALBUM_PHOTO_STATUSES = ['draft', 'published', 'withdrawn'];
let AlbumPhoto = class AlbumPhoto {
    [core_1.OptionalProps];
    id;
    album;
    media;
    externalUrl;
    caption = '';
    takenOn;
    location = '';
    device = '';
    status = 'published';
    sortOrder = 0;
    revision = 0;
    requestId;
    requestHash;
    deletedAt;
    createdAt = new Date();
    updatedAt = new Date();
};
exports.AlbumPhoto = AlbumPhoto;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'integer', autoincrement: true }),
    __metadata("design:type", Number)
], AlbumPhoto.prototype, "id", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => album_entity_1.Album, deleteRule: 'cascade' }),
    (0, core_1.Index)(),
    __metadata("design:type", album_entity_1.Album)
], AlbumPhoto.prototype, "album", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => media_asset_entity_1.MediaAsset, deleteRule: 'restrict', nullable: true }),
    __metadata("design:type", Object)
], AlbumPhoto.prototype, "media", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AlbumPhoto.prototype, "externalUrl", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], AlbumPhoto.prototype, "caption", void 0);
__decorate([
    (0, core_1.Property)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], AlbumPhoto.prototype, "takenOn", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], AlbumPhoto.prototype, "location", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], AlbumPhoto.prototype, "device", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: 'published' }),
    __metadata("design:type", String)
], AlbumPhoto.prototype, "status", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], AlbumPhoto.prototype, "sortOrder", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], AlbumPhoto.prototype, "revision", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], AlbumPhoto.prototype, "requestId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], AlbumPhoto.prototype, "requestHash", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], AlbumPhoto.prototype, "deletedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], AlbumPhoto.prototype, "createdAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', onUpdate: () => new Date() }),
    __metadata("design:type", Date)
], AlbumPhoto.prototype, "updatedAt", void 0);
exports.AlbumPhoto = AlbumPhoto = __decorate([
    (0, core_1.Entity)({ tableName: 'album_photo' }),
    (0, core_1.Index)({ name: 'album_photo_album_order_idx', properties: ['album', 'deletedAt', 'sortOrder', 'id'] }),
    (0, core_1.Unique)({ properties: ['requestId'] }),
    (0, core_1.Check)({
        name: 'album_photo_source_check',
        expression: '(media_id is not null and external_url is null) or (media_id is null and external_url is not null and length(external_url) > 0)',
    })
], AlbumPhoto);
//# sourceMappingURL=album-photo.entity.js.map