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
exports.AuditController = void 0;
const common_1 = require("@nestjs/common");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const audit_service_1 = require("./audit.service");
const audit_description_1 = require("./audit-description");
const i18n_1 = require("../../common/i18n");
const request_locale_decorator_1 = require("../../common/decorators/request-locale.decorator");
class QueryAuditDto {
    page = 1;
    action;
    state;
    from;
    to;
}
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Number)
], QueryAuditDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsIn)(Object.keys(audit_description_1.auditActions)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAuditDto.prototype, "action", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['pending', 'success', 'partial', 'failure', 'unknown']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAuditDto.prototype, "state", void 0);
__decorate([
    (0, class_validator_1.IsDateString)({ strict: true }),
    (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAuditDto.prototype, "from", void 0);
__decorate([
    (0, class_validator_1.IsDateString)({ strict: true }),
    (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAuditDto.prototype, "to", void 0);
let AuditController = class AuditController {
    audit;
    constructor(audit) {
        this.audit = audit;
    }
    list(query, locale = 'zh-CN') {
        if (query.from && query.to && query.from > query.to)
            throw new common_1.BadRequestException((0, i18n_1.msg)('audit.dateRangeInvalid'));
        return this.audit.list(query, locale);
    }
    actions(locale = 'zh-CN') {
        return (0, audit_description_1.auditActionLabels)(locale);
    }
};
exports.AuditController = AuditController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, request_locale_decorator_1.RequestLocale)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [QueryAuditDto, String]),
    __metadata("design:returntype", void 0)
], AuditController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('actions'),
    __param(0, (0, request_locale_decorator_1.RequestLocale)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AuditController.prototype, "actions", null);
exports.AuditController = AuditController = __decorate([
    (0, common_1.Controller)('admin/audit'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [audit_service_1.AuditService])
], AuditController);
//# sourceMappingURL=audit.controller.js.map