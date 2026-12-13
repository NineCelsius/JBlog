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
exports.AdminOverviewController = void 0;
const common_1 = require("@nestjs/common");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const admin_overview_service_1 = require("./admin-overview.service");
let AdminOverviewController = class AdminOverviewController {
    overviewService;
    constructor(overviewService) {
        this.overviewService = overviewService;
    }
    pending() {
        return this.overviewService.pendingCounts();
    }
    async overview() {
        const data = await this.overviewService.getOverview();
        return {
            ...data,
            generatedAt: new Date().toISOString(),
        };
    }
};
exports.AdminOverviewController = AdminOverviewController;
__decorate([
    (0, common_1.Get)('pending'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminOverviewController.prototype, "pending", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AdminOverviewController.prototype, "overview", null);
exports.AdminOverviewController = AdminOverviewController = __decorate([
    (0, common_1.Controller)('admin/overview'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [admin_overview_service_1.AdminOverviewService])
], AdminOverviewController);
//# sourceMappingURL=admin-overview.controller.js.map