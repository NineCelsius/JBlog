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
exports.FriendLink = exports.LINK_STATUSES = void 0;
const core_1 = require("@mikro-orm/core");
const media_asset_entity_1 = require("./media-asset.entity");
exports.LINK_STATUSES = ['draft', 'published', 'withdrawn'];
let FriendLink = class FriendLink {
    [core_1.OptionalProps];
    id;
    name;
    description = '';
    url;
    logoMedia;
    logoUrl;
    status = 'draft';
    isFeatured = false;
    sortOrder = 0;
    revision = 0;
    requestId;
    requestHash;
    publishedAt;
    deletedAt;
    createdAt = new Date();
    updatedAt = new Date();
};
exports.FriendLink = FriendLink;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'integer', autoincrement: true }),
    __metadata("design:type", Number)
], FriendLink.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], FriendLink.prototype, "name", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], FriendLink.prototype, "description", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], FriendLink.prototype, "url", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => media_asset_entity_1.MediaAsset, nullable: true, deleteRule: 'restrict' }),
    __metadata("design:type", Object)
], FriendLink.prototype, "logoMedia", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FriendLink.prototype, "logoUrl", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: 'draft' }),
    __metadata("design:type", String)
], FriendLink.prototype, "status", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], FriendLink.prototype, "isFeatured", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], FriendLink.prototype, "sortOrder", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], FriendLink.prototype, "revision", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], FriendLink.prototype, "requestId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], FriendLink.prototype, "requestHash", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], FriendLink.prototype, "publishedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], FriendLink.prototype, "deletedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], FriendLink.prototype, "createdAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', onUpdate: () => new Date() }),
    __metadata("design:type", Date)
], FriendLink.prototype, "updatedAt", void 0);
exports.FriendLink = FriendLink = __decorate([
    (0, core_1.Entity)({ tableName: 'friend_link' }),
    (0, core_1.Index)({
        name: 'friend_link_visibility_order_idx',
        properties: ['status', 'deletedAt', 'isFeatured', 'sortOrder', 'id'],
    }),
    (0, core_1.Index)({
        name: 'friend_link_public_url_unique',
        expression: `create unique index "friend_link_public_url_unique" on "friend_link" ("url") where "status" = 'published' and "deleted_at" is null`,
    }),
    (0, core_1.Unique)({ properties: ['requestId'] })
], FriendLink);
//# sourceMappingURL=friend-link.entity.js.map