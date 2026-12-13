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
exports.ImagePrompt = exports.IMAGE_PROMPT_STATUSES = void 0;
const core_1 = require("@mikro-orm/core");
const media_asset_entity_1 = require("./media-asset.entity");
exports.IMAGE_PROMPT_STATUSES = ['draft', 'published'];
let ImagePrompt = class ImagePrompt {
    [core_1.OptionalProps];
    id;
    title;
    description = '';
    prompt;
    negativePrompt = '';
    model = '';
    tags = [];
    media;
    externalImageUrl;
    imageAlt = '';
    sourceUrl = '';
    status = 'draft';
    revision = 0;
    requestId;
    requestHash;
    publishedAt;
    createdAt = new Date();
    updatedAt = new Date();
};
exports.ImagePrompt = ImagePrompt;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'integer', autoincrement: true }),
    __metadata("design:type", Number)
], ImagePrompt.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], ImagePrompt.prototype, "title", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], ImagePrompt.prototype, "description", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], ImagePrompt.prototype, "prompt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], ImagePrompt.prototype, "negativePrompt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], ImagePrompt.prototype, "model", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json', defaultRaw: "'[]'::jsonb" }),
    __metadata("design:type", Array)
], ImagePrompt.prototype, "tags", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => media_asset_entity_1.MediaAsset, nullable: true, deleteRule: 'restrict' }),
    __metadata("design:type", Object)
], ImagePrompt.prototype, "media", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ImagePrompt.prototype, "externalImageUrl", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], ImagePrompt.prototype, "imageAlt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], ImagePrompt.prototype, "sourceUrl", void 0);
__decorate([
    (0, core_1.Enum)({ items: () => exports.IMAGE_PROMPT_STATUSES, default: 'draft' }),
    __metadata("design:type", String)
], ImagePrompt.prototype, "status", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], ImagePrompt.prototype, "revision", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], ImagePrompt.prototype, "requestId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], ImagePrompt.prototype, "requestHash", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], ImagePrompt.prototype, "publishedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], ImagePrompt.prototype, "createdAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', onUpdate: () => new Date() }),
    __metadata("design:type", Date)
], ImagePrompt.prototype, "updatedAt", void 0);
exports.ImagePrompt = ImagePrompt = __decorate([
    (0, core_1.Entity)({ tableName: 'image_prompt' }),
    (0, core_1.Index)({ name: 'image_prompt_visibility_order_idx', properties: ['status', 'id'] }),
    (0, core_1.Unique)({ properties: ['requestId'] }),
    (0, core_1.Check)({
        name: 'image_prompt_source_check',
        expression: '(media_id is not null and external_image_url is null) or (media_id is null and external_image_url is not null and length(external_image_url) > 0)',
    })
], ImagePrompt);
//# sourceMappingURL=image-prompt.entity.js.map