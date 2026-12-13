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
exports.Moment = exports.MOMENT_STATUSES = void 0;
const core_1 = require("@mikro-orm/core");
const node_crypto_1 = require("node:crypto");
const post_entity_1 = require("./post.entity");
exports.MOMENT_STATUSES = ['draft', 'published', 'archived'];
let Moment = class Moment {
    [core_1.OptionalProps];
    id = (0, node_crypto_1.randomUUID)();
    content;
    topics = [];
    images = [];
    location;
    device;
    mood;
    linkedArticle;
    linkedLink;
    status = 'draft';
    revision = 0;
    isPinned = false;
    likes = 0;
    requestId;
    requestHash;
    publishedAt;
    deletedAt;
    createdAt = new Date();
    updatedAt = new Date();
};
exports.Moment = Moment;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'text' }),
    __metadata("design:type", String)
], Moment.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], Moment.prototype, "content", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json', defaultRaw: "'[]'::jsonb" }),
    __metadata("design:type", Array)
], Moment.prototype, "topics", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json', defaultRaw: "'[]'::jsonb" }),
    __metadata("design:type", Array)
], Moment.prototype, "images", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Moment.prototype, "location", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Moment.prototype, "device", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Moment.prototype, "mood", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => post_entity_1.Post, nullable: true, deleteRule: 'set null' }),
    __metadata("design:type", Object)
], Moment.prototype, "linkedArticle", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], Moment.prototype, "linkedLink", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: 'draft' }),
    __metadata("design:type", String)
], Moment.prototype, "status", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], Moment.prototype, "revision", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Moment.prototype, "isPinned", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], Moment.prototype, "likes", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Moment.prototype, "requestId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Moment.prototype, "requestHash", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], Moment.prototype, "publishedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], Moment.prototype, "deletedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], Moment.prototype, "createdAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', onUpdate: () => new Date() }),
    __metadata("design:type", Date)
], Moment.prototype, "updatedAt", void 0);
exports.Moment = Moment = __decorate([
    (0, core_1.Entity)({ tableName: 'moment' }),
    (0, core_1.Index)({ properties: ['status', 'deletedAt', 'isPinned', 'publishedAt', 'id'] }),
    (0, core_1.Unique)({ properties: ['requestId'] })
], Moment);
//# sourceMappingURL=moment.entity.js.map