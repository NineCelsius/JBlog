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
exports.MomentComment = exports.MOMENT_COMMENT_STATUSES = void 0;
const core_1 = require("@mikro-orm/core");
const node_crypto_1 = require("node:crypto");
const moment_entity_1 = require("./moment.entity");
exports.MOMENT_COMMENT_STATUSES = ['published', 'pending', 'hidden'];
let MomentComment = class MomentComment {
    [core_1.OptionalProps];
    id = (0, node_crypto_1.randomUUID)();
    moment;
    visitorIdHash;
    author;
    avatar;
    content;
    replyTo;
    isOwner = false;
    status = 'published';
    requestId;
    requestHash;
    deletedAt;
    createdAt = new Date();
};
exports.MomentComment = MomentComment;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'text' }),
    __metadata("design:type", String)
], MomentComment.prototype, "id", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => moment_entity_1.Moment, deleteRule: 'cascade' }),
    __metadata("design:type", moment_entity_1.Moment)
], MomentComment.prototype, "moment", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], MomentComment.prototype, "visitorIdHash", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], MomentComment.prototype, "author", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], MomentComment.prototype, "avatar", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], MomentComment.prototype, "content", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => MomentComment, nullable: true, deleteRule: 'set null', index: true }),
    __metadata("design:type", Object)
], MomentComment.prototype, "replyTo", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], MomentComment.prototype, "isOwner", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: 'published' }),
    __metadata("design:type", String)
], MomentComment.prototype, "status", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], MomentComment.prototype, "requestId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], MomentComment.prototype, "requestHash", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], MomentComment.prototype, "deletedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], MomentComment.prototype, "createdAt", void 0);
exports.MomentComment = MomentComment = __decorate([
    (0, core_1.Entity)({ tableName: 'moment_comment' }),
    (0, core_1.Unique)({ properties: ['moment', 'visitorIdHash', 'requestId'] }),
    (0, core_1.Index)({ properties: ['moment', 'status', 'createdAt', 'id'] })
], MomentComment);
//# sourceMappingURL=moment-comment.entity.js.map