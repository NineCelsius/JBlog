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
exports.FlashNote = exports.FLASH_TYPES = void 0;
const core_1 = require("@mikro-orm/core");
const node_crypto_1 = require("node:crypto");
const flash_comment_entity_1 = require("./flash-comment.entity");
exports.FLASH_TYPES = ['idea', 'todo', 'memo'];
let FlashNote = class FlashNote {
    id = (0, node_crypto_1.randomUUID)();
    userId;
    content;
    tags = [];
    images = [];
    type = 'memo';
    likes = 0;
    isPinned = false;
    isArchived = false;
    isDraft = false;
    comments = new core_1.Collection(this);
    createdAt = new Date();
    updatedAt = new Date();
};
exports.FlashNote = FlashNote;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'text' }),
    __metadata("design:type", String)
], FlashNote.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    (0, core_1.Index)(),
    __metadata("design:type", String)
], FlashNote.prototype, "userId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], FlashNote.prototype, "content", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json' }),
    __metadata("design:type", Array)
], FlashNote.prototype, "tags", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json' }),
    __metadata("design:type", Array)
], FlashNote.prototype, "images", void 0);
__decorate([
    (0, core_1.Enum)({ items: () => exports.FLASH_TYPES, nativeEnumName: 'flash_type' }),
    __metadata("design:type", String)
], FlashNote.prototype, "type", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], FlashNote.prototype, "likes", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], FlashNote.prototype, "isPinned", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean', default: false }),
    (0, core_1.Index)(),
    __metadata("design:type", Boolean)
], FlashNote.prototype, "isArchived", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], FlashNote.prototype, "isDraft", void 0);
__decorate([
    (0, core_1.OneToMany)({ entity: () => flash_comment_entity_1.FlashComment, mappedBy: 'flashNote' }),
    __metadata("design:type", Object)
], FlashNote.prototype, "comments", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    (0, core_1.Index)(),
    __metadata("design:type", Date)
], FlashNote.prototype, "createdAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', onUpdate: () => new Date() }),
    __metadata("design:type", Date)
], FlashNote.prototype, "updatedAt", void 0);
exports.FlashNote = FlashNote = __decorate([
    (0, core_1.Entity)({ tableName: 'flash_note' })
], FlashNote);
//# sourceMappingURL=flash-note.entity.js.map