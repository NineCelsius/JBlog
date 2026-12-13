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
exports.PostBatchOperation = void 0;
const core_1 = require("@mikro-orm/core");
const node_crypto_1 = require("node:crypto");
let PostBatchOperation = class PostBatchOperation {
    [core_1.OptionalProps];
    id = (0, node_crypto_1.randomUUID)();
    actorId;
    actorName;
    sessionVersion;
    action;
    plan;
    results;
    createdAt = new Date();
    expiresAt;
    startedAt;
    finishedAt;
};
exports.PostBatchOperation = PostBatchOperation;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'uuid' }),
    __metadata("design:type", String)
], PostBatchOperation.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'uuid' }),
    (0, core_1.Index)(),
    __metadata("design:type", String)
], PostBatchOperation.prototype, "actorId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], PostBatchOperation.prototype, "actorName", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer' }),
    __metadata("design:type", Number)
], PostBatchOperation.prototype, "sessionVersion", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], PostBatchOperation.prototype, "action", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json' }),
    __metadata("design:type", Array)
], PostBatchOperation.prototype, "plan", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json' }),
    __metadata("design:type", Array)
], PostBatchOperation.prototype, "results", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    (0, core_1.Index)(),
    __metadata("design:type", Date)
], PostBatchOperation.prototype, "createdAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], PostBatchOperation.prototype, "expiresAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], PostBatchOperation.prototype, "startedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], PostBatchOperation.prototype, "finishedAt", void 0);
exports.PostBatchOperation = PostBatchOperation = __decorate([
    (0, core_1.Entity)({ tableName: 'post_batch_operation' })
], PostBatchOperation);
//# sourceMappingURL=post-batch-operation.entity.js.map