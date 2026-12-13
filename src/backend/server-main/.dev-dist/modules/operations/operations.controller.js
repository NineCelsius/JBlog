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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OperationsController = void 0;
const common_1 = require("@nestjs/common");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const i18n_1 = require("../../common/i18n");
const operations_service_1 = require("./operations.service");
class TaskQuery {
    page = 1;
}
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Object)
], TaskQuery.prototype, "page", void 0);
class RetryTaskDto {
    expectedState;
    expectedAttempts;
    acknowledgement;
}
__decorate([
    (0, class_validator_1.IsIn)(['failed', 'uncertain', 'restored']),
    __metadata("design:type", String)
], RetryTaskDto.prototype, "expectedState", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], RetryTaskDto.prototype, "expectedAttempts", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['重试失败任务', '已核对未送达并承担重复投递风险', '明确重新投递恢复前任务']),
    __metadata("design:type", String)
], RetryTaskDto.prototype, "acknowledgement", void 0);
let OperationsController = class OperationsController {
    operationsService;
    constructor(operationsService) {
        this.operationsService = operationsService;
    }
    async task(id) {
        return this.operationsService.getTask(id);
    }
    async status(query) {
        return this.operationsService.getStatus(query.page);
    }
    async retry(id, body) {
        const expected = body.expectedState === 'uncertain'
            ? '已核对未送达并承担重复投递风险'
            : body.expectedState === 'restored'
                ? '明确重新投递恢复前任务'
                : '重试失败任务';
        if (body.acknowledgement !== expected)
            throw new common_1.ConflictException((0, i18n_1.msg)('operations.retryNotAcknowledged'));
        return this.operationsService.retryTask(id, body.expectedState, body.expectedAttempts);
    }
};
exports.OperationsController = OperationsController;
__decorate([
    (0, common_1.Get)('tasks/:id'),
    __param(0, (0, common_1.Param)('id', new common_1.ParseUUIDPipe({ version: '4' }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], OperationsController.prototype, "task", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [TaskQuery]),
    __metadata("design:returntype", Promise)
], OperationsController.prototype, "status", null);
__decorate([
    (0, common_1.Post)('tasks/:id/retry'),
    __param(0, (0, common_1.Param)('id', new common_1.ParseUUIDPipe({ version: '4' }))),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, RetryTaskDto]),
    __metadata("design:returntype", Promise)
], OperationsController.prototype, "retry", null);
exports.OperationsController = OperationsController = __decorate([
    (0, common_1.Controller)('admin/operations'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [operations_service_1.OperationsService])
], OperationsController);
//# sourceMappingURL=operations.controller.js.map