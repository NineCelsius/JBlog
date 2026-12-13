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
exports.GuestbookReaction = exports.GUESTBOOK_REACTIONS = void 0;
const core_1 = require("@mikro-orm/core");
const guestbook_message_entity_1 = require("./guestbook-message.entity");
exports.GUESTBOOK_REACTIONS = ['👍', '❤️', '🎉', '🔥', '😄', '🙏', '📷', '💡'];
let GuestbookReaction = class GuestbookReaction {
    [core_1.OptionalProps];
    id;
    message;
    visitorIdHash;
    emoji;
    createdAt = new Date();
};
exports.GuestbookReaction = GuestbookReaction;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'integer', autoincrement: true }),
    __metadata("design:type", Number)
], GuestbookReaction.prototype, "id", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => guestbook_message_entity_1.GuestbookMessage, deleteRule: 'cascade' }),
    __metadata("design:type", guestbook_message_entity_1.GuestbookMessage)
], GuestbookReaction.prototype, "message", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], GuestbookReaction.prototype, "visitorIdHash", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], GuestbookReaction.prototype, "emoji", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], GuestbookReaction.prototype, "createdAt", void 0);
exports.GuestbookReaction = GuestbookReaction = __decorate([
    (0, core_1.Entity)({ tableName: 'guestbook_reaction' }),
    (0, core_1.Unique)({ name: 'guestbook_reaction_unique', properties: ['message', 'visitorIdHash', 'emoji'] })
], GuestbookReaction);
//# sourceMappingURL=guestbook-reaction.entity.js.map