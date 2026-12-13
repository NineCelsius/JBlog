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
exports.AdminLinkApplicationController = exports.LinkApplicationController = void 0;
const common_1 = require("@nestjs/common");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const content_write_context_guard_1 = require("../../common/guards/content-write-context.guard");
const visitor_submission_1 = require("../../common/validation/visitor-submission");
const link_application_dto_1 = require("./link-application.dto");
const link_application_service_1 = require("./link-application.service");
const applicationId = new common_1.ParseUUIDPipe({ version: '4' });
let LinkApplicationController = class LinkApplicationController {
    applications;
    constructor(applications) {
        this.applications = applications;
    }
    status() {
        return this.applications.status();
    }
    submit(body) {
        return this.applications.submit((0, visitor_submission_1.validateVisitorSubmission)(body));
    }
};
exports.LinkApplicationController = LinkApplicationController;
__decorate([
    (0, common_1.Get)('status'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], LinkApplicationController.prototype, "status", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(content_write_context_guard_1.ContentWriteContextGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [link_application_dto_1.CreateLinkApplicationDto]),
    __metadata("design:returntype", void 0)
], LinkApplicationController.prototype, "submit", null);
exports.LinkApplicationController = LinkApplicationController = __decorate([
    (0, common_1.Controller)('links/applications'),
    __metadata("design:paramtypes", [link_application_service_1.LinkApplicationService])
], LinkApplicationController);
let AdminLinkApplicationController = class AdminLinkApplicationController {
    applications;
    constructor(applications) {
        this.applications = applications;
    }
    list(query) {
        return this.applications.list(query);
    }
    detail(id) {
        return this.applications.detail(id);
    }
    approve(id) {
        return this.applications.approve(id);
    }
    reject(id) {
        return this.applications.reject(id);
    }
};
exports.AdminLinkApplicationController = AdminLinkApplicationController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [link_application_dto_1.AdminLinkApplicationQuery]),
    __metadata("design:returntype", void 0)
], AdminLinkApplicationController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', applicationId)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminLinkApplicationController.prototype, "detail", null);
__decorate([
    (0, common_1.Post)(':id/approve'),
    __param(0, (0, common_1.Param)('id', applicationId)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminLinkApplicationController.prototype, "approve", null);
__decorate([
    (0, common_1.Post)(':id/reject'),
    __param(0, (0, common_1.Param)('id', applicationId)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminLinkApplicationController.prototype, "reject", null);
exports.AdminLinkApplicationController = AdminLinkApplicationController = __decorate([
    (0, common_1.Controller)('admin/links/applications'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [link_application_service_1.LinkApplicationService])
], AdminLinkApplicationController);
//# sourceMappingURL=link-application.controller.js.map