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
exports.OperationControl = void 0;
const core_1 = require("@mikro-orm/core");
let OperationControl = class OperationControl {
    id;
    generation;
    externalPaused = true;
    backupPaused = true;
    revision = 0;
    reason = 'not_enabled';
    lastMailAt;
    updatedAt = new Date();
};
exports.OperationControl = OperationControl;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'text' }),
    __metadata("design:type", String)
], OperationControl.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'uuid' }),
    __metadata("design:type", String)
], OperationControl.prototype, "generation", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean', default: true }),
    __metadata("design:type", Object)
], OperationControl.prototype, "externalPaused", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean', default: true }),
    __metadata("design:type", Object)
], OperationControl.prototype, "backupPaused", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Object)
], OperationControl.prototype, "revision", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: 'not_enabled' }),
    __metadata("design:type", Object)
], OperationControl.prototype, "reason", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], OperationControl.prototype, "lastMailAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Object)
], OperationControl.prototype, "updatedAt", void 0);
exports.OperationControl = OperationControl = __decorate([
    (0, core_1.Entity)({ tableName: 'operation_control' })
], OperationControl);
//# sourceMappingURL=operation-control.entity.js.map