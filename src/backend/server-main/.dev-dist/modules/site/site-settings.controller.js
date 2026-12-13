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
exports.AdminSiteController = exports.PublicSiteController = void 0;
const common_1 = require("@nestjs/common");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const request_locale_decorator_1 = require("../../common/decorators/request-locale.decorator");
const site_settings_service_1 = require("./site-settings.service");
const site_quotes_service_1 = require("./site-quotes.service");
const site_quotes_1 = require("./site-quotes");
const site_settings_dto_1 = require("./site-settings.dto");
class SiteHistoryQuery {
    page = 1;
}
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], SiteHistoryQuery.prototype, "page", void 0);
let PublicSiteController = class PublicSiteController {
    settings;
    quotes;
    constructor(settings, quotes) {
        this.settings = settings;
        this.quotes = quotes;
    }
    async get(response) {
        response.setHeader('X-Content-Context', (await this.settings.context()).generation);
        return this.settings.get(true);
    }
    quote() {
        return this.quotes.current();
    }
};
exports.PublicSiteController = PublicSiteController;
__decorate([
    (0, common_1.Get)(),
    (0, common_1.Header)('Cache-Control', 'no-store'),
    __param(0, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PublicSiteController.prototype, "get", null);
__decorate([
    (0, common_1.Get)('quote'),
    (0, common_1.Header)('Cache-Control', 'no-store'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PublicSiteController.prototype, "quote", null);
exports.PublicSiteController = PublicSiteController = __decorate([
    (0, common_1.Controller)('site'),
    __metadata("design:paramtypes", [site_settings_service_1.SiteSettingsService,
        site_quotes_service_1.SiteQuotesService])
], PublicSiteController);
let AdminSiteController = class AdminSiteController {
    settings;
    quotes;
    constructor(settings, quotes) {
        this.settings = settings;
        this.quotes = quotes;
    }
    get() {
        return this.settings.get();
    }
    previewQuotes(input) {
        return this.quotes.preview(input.url, input.field ?? '');
    }
    save(input) {
        return this.settings.save(input);
    }
    history(query, locale) {
        return this.settings.history(query.page, locale);
    }
    historical(revision) {
        return this.settings.historical(revision);
    }
    restore(revision, input) {
        return this.settings.restore(revision, input.revision);
    }
};
exports.AdminSiteController = AdminSiteController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminSiteController.prototype, "get", null);
__decorate([
    (0, common_1.Post)('quotes/preview'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [site_quotes_1.PreviewQuoteApiDto]),
    __metadata("design:returntype", void 0)
], AdminSiteController.prototype, "previewQuotes", null);
__decorate([
    (0, common_1.Patch)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [site_settings_dto_1.SaveSiteSettingsDto]),
    __metadata("design:returntype", void 0)
], AdminSiteController.prototype, "save", null);
__decorate([
    (0, common_1.Get)('revisions'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, request_locale_decorator_1.RequestLocale)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SiteHistoryQuery, String]),
    __metadata("design:returntype", void 0)
], AdminSiteController.prototype, "history", null);
__decorate([
    (0, common_1.Get)('revisions/:revision'),
    __param(0, (0, common_1.Param)('revision', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], AdminSiteController.prototype, "historical", null);
__decorate([
    (0, common_1.Post)('revisions/:revision/restore'),
    __param(0, (0, common_1.Param)('revision', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, site_settings_dto_1.ExpectedSiteRevisionDto]),
    __metadata("design:returntype", void 0)
], AdminSiteController.prototype, "restore", null);
exports.AdminSiteController = AdminSiteController = __decorate([
    (0, common_1.Controller)('admin/site'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [site_settings_service_1.SiteSettingsService,
        site_quotes_service_1.SiteQuotesService])
], AdminSiteController);
//# sourceMappingURL=site-settings.controller.js.map