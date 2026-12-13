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
exports.GuestbookMessage = exports.GUESTBOOK_STATUSES = void 0;
const core_1 = require("@mikro-orm/core");
exports.GUESTBOOK_STATUSES = ['published', 'pending', 'hidden'];
let GuestbookMessage = class GuestbookMessage {
    [core_1.OptionalProps];
    id;
    visitorIdHash;
    author;
    avatar;
    content;
    replyTo;
    status = 'published';
    revision = 0;
    isOwner = false;
    isPinned = false;
    browser;
    region;
    requestId;
    requestHash;
    deletedAt;
    createdAt = new Date();
    updatedAt = new Date();
};
exports.GuestbookMessage = GuestbookMessage;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'integer', autoincrement: true }),
    __metadata("design:type", Number)
], GuestbookMessage.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], GuestbookMessage.prototype, "visitorIdHash", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], GuestbookMessage.prototype, "author", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], GuestbookMessage.prototype, "avatar", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], GuestbookMessage.prototype, "content", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => GuestbookMessage, nullable: true, deleteRule: 'set null' }),
    (0, core_1.Index)({ name: 'guestbook_reply_idx' }),
    __metadata("design:type", Object)
], GuestbookMessage.prototype, "replyTo", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: 'published' }),
    __metadata("design:type", String)
], GuestbookMessage.prototype, "status", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], GuestbookMessage.prototype, "revision", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], GuestbookMessage.prototype, "isOwner", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], GuestbookMessage.prototype, "isPinned", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], GuestbookMessage.prototype, "browser", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], GuestbookMessage.prototype, "region", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], GuestbookMessage.prototype, "requestId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], GuestbookMessage.prototype, "requestHash", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], GuestbookMessage.prototype, "deletedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], GuestbookMessage.prototype, "createdAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', onUpdate: () => new Date() }),
    __metadata("design:type", Date)
], GuestbookMessage.prototype, "updatedAt", void 0);
exports.GuestbookMessage = GuestbookMessage = __decorate([
    (0, core_1.Entity)({ tableName: 'guestbook_message' }),
    (0, core_1.Unique)({ name: 'guestbook_submission_unique', properties: ['visitorIdHash', 'requestId'] }),
    (0, core_1.Index)({ name: 'guestbook_visibility_order_idx', properties: ['status', 'deletedAt', 'createdAt', 'id'] }),
    (0, core_1.Index)({
        name: 'guestbook_single_pinned',
        expression: `create unique index "guestbook_single_pinned" on "guestbook_message" ("is_pinned") where "is_pinned" = true and "status" = 'published' and "deleted_at" is null`,
    })
], GuestbookMessage);
//# sourceMappingURL=guestbook-message.entity.js.map