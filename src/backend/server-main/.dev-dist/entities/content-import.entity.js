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
exports.ContentImport = void 0;
const core_1 = require("@mikro-orm/core");
let ContentImport = class ContentImport {
    [core_1.OptionalProps];
    id;
    actorId;
    sessionVersion;
    strategy;
    includeSettings;
    fileHash;
    payload;
    plan;
    createdAt = new Date();
    expiresAt;
    startedAt;
    completedAt;
    result;
    lastError;
};
exports.ContentImport = ContentImport;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'uuid' }),
    __metadata("design:type", String)
], ContentImport.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'uuid' }),
    (0, core_1.Index)(),
    __metadata("design:type", String)
], ContentImport.prototype, "actorId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer' }),
    __metadata("design:type", Number)
], ContentImport.prototype, "sessionVersion", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], ContentImport.prototype, "strategy", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean' }),
    __metadata("design:type", Boolean)
], ContentImport.prototype, "includeSettings", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], ContentImport.prototype, "fileHash", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], ContentImport.prototype, "payload", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json' }),
    __metadata("design:type", Object)
], ContentImport.prototype, "plan", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], ContentImport.prototype, "createdAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    (0, core_1.Index)(),
    __metadata("design:type", Date)
], ContentImport.prototype, "expiresAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], ContentImport.prototype, "startedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], ContentImport.prototype, "completedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], ContentImport.prototype, "result", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], ContentImport.prototype, "lastError", void 0);
exports.ContentImport = ContentImport = __decorate([
    (0, core_1.Entity)({ tableName: 'content_import' })
], ContentImport);
//# sourceMappingURL=content-import.entity.js.map