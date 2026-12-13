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
exports.Comment = exports.COMMENT_STATUSES = exports.COMMENT_MAX_DEPTH = void 0;
const core_1 = require("@mikro-orm/core");
const post_entity_1 = require("./post.entity");
exports.COMMENT_MAX_DEPTH = 2;
exports.COMMENT_STATUSES = ['published', 'pending', 'hidden', 'spam'];
let Comment = class Comment {
    [core_1.OptionalProps];
    id;
    status = 'published';
    revision = 0;
    moderatedAt;
    post;
    parent;
    depth = 0;
    authorSnapshot;
    content;
    likes = 0;
    isOwner = false;
    createdAt = new Date();
};
exports.Comment = Comment;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'integer', autoincrement: true }),
    __metadata("design:type", Number)
], Comment.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: 'published' }),
    (0, core_1.Index)(),
    __metadata("design:type", String)
], Comment.prototype, "status", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], Comment.prototype, "revision", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], Comment.prototype, "moderatedAt", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => post_entity_1.Post, deleteRule: 'cascade' }),
    (0, core_1.Index)(),
    __metadata("design:type", post_entity_1.Post)
], Comment.prototype, "post", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => Comment, nullable: true, deleteRule: 'cascade' }),
    __metadata("design:type", Comment)
], Comment.prototype, "parent", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], Comment.prototype, "depth", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json' }),
    __metadata("design:type", Object)
], Comment.prototype, "authorSnapshot", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], Comment.prototype, "content", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], Comment.prototype, "likes", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Comment.prototype, "isOwner", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], Comment.prototype, "createdAt", void 0);
exports.Comment = Comment = __decorate([
    (0, core_1.Entity)({ tableName: 'comment' })
], Comment);
//# sourceMappingURL=comment.entity.js.map