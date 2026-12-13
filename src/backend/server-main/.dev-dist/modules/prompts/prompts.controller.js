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
exports.AdminPromptsController = exports.PromptsController = void 0;
const common_1 = require("@nestjs/common");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const auth_origin_guard_1 = require("../../common/guards/auth-origin.guard");
const prompts_dto_1 = require("./prompts.dto");
const prompts_service_1 = require("./prompts.service");
let PromptsController = class PromptsController {
    prompts;
    constructor(prompts) {
        this.prompts = prompts;
    }
    list(query) {
        return this.prompts.list(query);
    }
    metadata() {
        return this.prompts.metadata();
    }
    detail(id) {
        return this.prompts.detail(id);
    }
};
exports.PromptsController = PromptsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [prompts_dto_1.PromptQuery]),
    __metadata("design:returntype", void 0)
], PromptsController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('metadata'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PromptsController.prototype, "metadata", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PromptsController.prototype, "detail", null);
exports.PromptsController = PromptsController = __decorate([
    (0, common_1.Controller)('prompts'),
    __metadata("design:paramtypes", [prompts_service_1.PromptsService])
], PromptsController);
let AdminPromptsController = class AdminPromptsController {
    prompts;
    constructor(prompts) {
        this.prompts = prompts;
    }
    list(query) {
        return this.prompts.list(query, true);
    }
    submission(requestId) {
        return this.prompts.submission(requestId);
    }
    detail(id) {
        return this.prompts.detail(id, true);
    }
    create(body) {
        return this.prompts.save(null, body);
    }
    update(id, body) {
        return this.prompts.save(id, body);
    }
};
exports.AdminPromptsController = AdminPromptsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [prompts_dto_1.AdminPromptQuery]),
    __metadata("design:returntype", void 0)
], AdminPromptsController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('submissions/:requestId'),
    __param(0, (0, common_1.Param)('requestId', new common_1.ParseUUIDPipe({ version: '4' }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminPromptsController.prototype, "submission", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], AdminPromptsController.prototype, "detail", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [prompts_dto_1.SavePromptDto]),
    __metadata("design:returntype", void 0)
], AdminPromptsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, prompts_dto_1.SavePromptDto]),
    __metadata("design:returntype", void 0)
], AdminPromptsController.prototype, "update", null);
exports.AdminPromptsController = AdminPromptsController = __decorate([
    (0, common_1.Controller)('admin/prompts'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard, auth_origin_guard_1.AuthOriginGuard),
    __metadata("design:paramtypes", [prompts_service_1.PromptsService])
], AdminPromptsController);
//# sourceMappingURL=prompts.controller.js.map