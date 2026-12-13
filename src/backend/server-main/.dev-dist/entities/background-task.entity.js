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
exports.BackgroundTask = void 0;
const core_1 = require("@mikro-orm/core");
let BackgroundTask = class BackgroundTask {
    id;
    dedupeKey;
    kind;
    state;
    generation;
    payload;
    result;
    attempts = 0;
    maxAttempts = 3;
    availableAt = new Date();
    leaseToken;
    leaseUntil;
    startedAt;
    finishedAt;
    errorCode;
    createdAt = new Date();
};
exports.BackgroundTask = BackgroundTask;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'uuid' }),
    __metadata("design:type", String)
], BackgroundTask.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    (0, core_1.Unique)(),
    __metadata("design:type", String)
], BackgroundTask.prototype, "dedupeKey", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], BackgroundTask.prototype, "kind", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], BackgroundTask.prototype, "state", void 0);
__decorate([
    (0, core_1.Property)({ type: 'uuid' }),
    __metadata("design:type", String)
], BackgroundTask.prototype, "generation", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json' }),
    __metadata("design:type", Object)
], BackgroundTask.prototype, "payload", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], BackgroundTask.prototype, "result", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Object)
], BackgroundTask.prototype, "attempts", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 3 }),
    __metadata("design:type", Object)
], BackgroundTask.prototype, "maxAttempts", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Object)
], BackgroundTask.prototype, "availableAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'uuid', nullable: true }),
    __metadata("design:type", String)
], BackgroundTask.prototype, "leaseToken", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], BackgroundTask.prototype, "leaseUntil", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], BackgroundTask.prototype, "startedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], BackgroundTask.prototype, "finishedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], BackgroundTask.prototype, "errorCode", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Object)
], BackgroundTask.prototype, "createdAt", void 0);
exports.BackgroundTask = BackgroundTask = __decorate([
    (0, core_1.Entity)({ tableName: 'background_task' }),
    (0, core_1.Index)({ name: 'background_task_due_index', properties: ['kind', 'state', 'availableAt'] })
], BackgroundTask);
//# sourceMappingURL=background-task.entity.js.map