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
exports.FlashComment = exports.FLASH_COMMENT_STATUSES = void 0;
const core_1 = require("@mikro-orm/core");
const node_crypto_1 = require("node:crypto");
const flash_note_entity_1 = require("./flash-note.entity");
exports.FLASH_COMMENT_STATUSES = ['published', 'pending', 'hidden'];
let FlashComment = class FlashComment {
    [core_1.OptionalProps];
    id = (0, node_crypto_1.randomUUID)();
    flashNote;
    authorId;
    authorName;
    authorAvatar;
    content;
    status = 'published';
    createdAt = new Date();
};
exports.FlashComment = FlashComment;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'text' }),
    __metadata("design:type", String)
], FlashComment.prototype, "id", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => flash_note_entity_1.FlashNote, deleteRule: 'cascade' }),
    (0, core_1.Index)(),
    __metadata("design:type", flash_note_entity_1.FlashNote)
], FlashComment.prototype, "flashNote", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], FlashComment.prototype, "authorId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], FlashComment.prototype, "authorName", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], FlashComment.prototype, "authorAvatar", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], FlashComment.prototype, "content", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: 'published' }),
    __metadata("design:type", String)
], FlashComment.prototype, "status", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], FlashComment.prototype, "createdAt", void 0);
exports.FlashComment = FlashComment = __decorate([
    (0, core_1.Entity)({ tableName: 'flash_comment' }),
    (0, core_1.Index)({ properties: ['flashNote', 'status', 'createdAt'] })
], FlashComment);
//# sourceMappingURL=flash-comment.entity.js.map