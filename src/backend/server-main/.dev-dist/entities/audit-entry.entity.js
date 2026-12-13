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
exports.AuditEntry = void 0;
const core_1 = require("@mikro-orm/core");
const node_crypto_1 = require("node:crypto");
let AuditEntry = class AuditEntry {
    [core_1.OptionalProps];
    id = (0, node_crypto_1.randomUUID)();
    actorId;
    actorName;
    sessionId;
    traceId;
    action;
    resourceType;
    resourceId;
    state;
    statusCode;
    summary;
    createdAt = new Date();
    finishedAt;
};
exports.AuditEntry = AuditEntry;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'uuid' }),
    __metadata("design:type", String)
], AuditEntry.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'uuid', nullable: true }),
    (0, core_1.Index)(),
    __metadata("design:type", String)
], AuditEntry.prototype, "actorId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], AuditEntry.prototype, "actorName", void 0);
__decorate([
    (0, core_1.Property)({ type: 'uuid', nullable: true }),
    __metadata("design:type", String)
], AuditEntry.prototype, "sessionId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'uuid', nullable: true }),
    __metadata("design:type", String)
], AuditEntry.prototype, "traceId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    (0, core_1.Index)(),
    __metadata("design:type", String)
], AuditEntry.prototype, "action", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], AuditEntry.prototype, "resourceType", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], AuditEntry.prototype, "resourceId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    (0, core_1.Index)(),
    __metadata("design:type", String)
], AuditEntry.prototype, "state", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', nullable: true }),
    __metadata("design:type", Number)
], AuditEntry.prototype, "statusCode", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json' }),
    __metadata("design:type", Object)
], AuditEntry.prototype, "summary", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    (0, core_1.Index)(),
    __metadata("design:type", Date)
], AuditEntry.prototype, "createdAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], AuditEntry.prototype, "finishedAt", void 0);
exports.AuditEntry = AuditEntry = __decorate([
    (0, core_1.Entity)({ tableName: 'audit_entry' })
], AuditEntry);
//# sourceMappingURL=audit-entry.entity.js.map