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
exports.Project = exports.PROJECT_LINK_KINDS = exports.PROJECT_TAG_COLORS = exports.PROJECT_STATUSES = exports.PROJECT_PROGRESS = void 0;
const core_1 = require("@mikro-orm/core");
const media_asset_entity_1 = require("./media-asset.entity");
exports.PROJECT_PROGRESS = ['active', 'dev', 'archived'];
exports.PROJECT_STATUSES = ['draft', 'published', 'withdrawn'];
exports.PROJECT_TAG_COLORS = ['emerald', 'blue', 'amber', 'sky', 'rose', 'slate'];
exports.PROJECT_LINK_KINDS = ['source', 'demo', 'docs', 'download'];
let Project = class Project {
    [core_1.OptionalProps];
    relatedContent = [];
    id;
    title;
    description = '';
    coverMedia;
    tags = [];
    links = [];
    progress = 'dev';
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
exports.Project = Project;
__decorate([
    (0, core_1.Property)({ type: 'json', defaultRaw: "'[]'::jsonb" }),
    __metadata("design:type", Array)
], Project.prototype, "relatedContent", void 0);
__decorate([
    (0, core_1.PrimaryKey)({ type: 'integer', autoincrement: true }),
    __metadata("design:type", Number)
], Project.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], Project.prototype, "title", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", String)
], Project.prototype, "description", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => media_asset_entity_1.MediaAsset, nullable: true, deleteRule: 'restrict' }),
    __metadata("design:type", Object)
], Project.prototype, "coverMedia", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json', defaultRaw: "'[]'::jsonb" }),
    __metadata("design:type", Array)
], Project.prototype, "tags", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json', defaultRaw: "'[]'::jsonb" }),
    __metadata("design:type", Array)
], Project.prototype, "links", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: 'dev' }),
    __metadata("design:type", String)
], Project.prototype, "progress", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: 'draft' }),
    __metadata("design:type", String)
], Project.prototype, "status", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], Project.prototype, "sortOrder", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], Project.prototype, "revision", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Project.prototype, "requestId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Project.prototype, "requestHash", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], Project.prototype, "publishedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], Project.prototype, "deletedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], Project.prototype, "createdAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', onUpdate: () => new Date() }),
    __metadata("design:type", Date)
], Project.prototype, "updatedAt", void 0);
exports.Project = Project = __decorate([
    (0, core_1.Entity)({ tableName: 'project' }),
    (0, core_1.Index)({ name: 'project_visibility_order_idx', properties: ['status', 'deletedAt', 'sortOrder', 'id'] }),
    (0, core_1.Unique)({ properties: ['requestId'] })
], Project);
//# sourceMappingURL=project.entity.js.map