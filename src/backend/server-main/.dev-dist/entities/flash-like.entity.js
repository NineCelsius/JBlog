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
exports.FlashLike = void 0;
const core_1 = require("@mikro-orm/core");
const flash_note_entity_1 = require("./flash-note.entity");
let FlashLike = class FlashLike {
    id;
    flashNote;
    visitorIdHash;
    createdAt = new Date();
};
exports.FlashLike = FlashLike;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'integer', autoincrement: true }),
    __metadata("design:type", Number)
], FlashLike.prototype, "id", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => flash_note_entity_1.FlashNote, deleteRule: 'cascade' }),
    __metadata("design:type", flash_note_entity_1.FlashNote)
], FlashLike.prototype, "flashNote", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], FlashLike.prototype, "visitorIdHash", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], FlashLike.prototype, "createdAt", void 0);
exports.FlashLike = FlashLike = __decorate([
    (0, core_1.Entity)({ tableName: 'flash_like' }),
    (0, core_1.Unique)({ properties: ['flashNote', 'visitorIdHash'] })
], FlashLike);
//# sourceMappingURL=flash-like.entity.js.map