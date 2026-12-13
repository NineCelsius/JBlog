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
exports.AdminSubscriptionController = exports.SubscriptionController = void 0;
const common_1 = require("@nestjs/common");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const subscription_service_1 = require("./subscription.service");
const subscription_favicon_service_1 = require("./subscription-favicon.service");
const subscription_settings_service_1 = require("./subscription-settings.service");
const subscription_dto_1 = require("./subscription.dto");
let SubscriptionController = class SubscriptionController {
    subscriptions;
    favicons;
    settings;
    constructor(subscriptions, favicons, settings) {
        this.subscriptions = subscriptions;
        this.favicons = favicons;
        this.settings = settings;
    }
    list(query) {
        return this.subscriptions.list(query);
    }
    stats(query) {
        return this.subscriptions.stats(query);
    }
    publicSettings() {
        return this.settings.read();
    }
    async calendar(query, response) {
        const body = await this.settings.calendar(query.token);
        response
            .set({
            'Content-Type': 'text/calendar; charset=utf-8',
            'Cache-Control': 'no-store',
            'X-Robots-Tag': 'noindex, nofollow',
            'Referrer-Policy': 'no-referrer',
            'X-Content-Type-Options': 'nosniff',
        })
            .send(body);
    }
    async favicon(key, response) {
        const image = await this.favicons.read(key);
        response
            .set({
            'Content-Type': 'image/webp',
            'Content-Length': image.length,
            'Cache-Control': 'public, max-age=3600',
            'X-Content-Type-Options': 'nosniff',
            'Content-Security-Policy': "default-src 'none'; sandbox",
        })
            .send(image);
    }
    detail(id) {
        return this.subscriptions.detail(id);
    }
};
exports.SubscriptionController = SubscriptionController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [subscription_dto_1.SubscriptionQuery]),
    __metadata("design:returntype", void 0)
], SubscriptionController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('stats'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [subscription_dto_1.SubscriptionQuery]),
    __metadata("design:returntype", void 0)
], SubscriptionController.prototype, "stats", null);
__decorate([
    (0, common_1.Get)('settings'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SubscriptionController.prototype, "publicSettings", null);
__decorate([
    (0, common_1.Get)('calendar.ics'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [subscription_dto_1.CalendarQueryDto, Object]),
    __metadata("design:returntype", Promise)
], SubscriptionController.prototype, "calendar", null);
__decorate([
    (0, common_1.Get)('favicons/:key'),
    __param(0, (0, common_1.Param)('key')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], SubscriptionController.prototype, "favicon", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SubscriptionController.prototype, "detail", null);
exports.SubscriptionController = SubscriptionController = __decorate([
    (0, common_1.Controller)('subscriptions'),
    __metadata("design:paramtypes", [subscription_service_1.SubscriptionService,
        subscription_favicon_service_1.SubscriptionFaviconService,
        subscription_settings_service_1.SubscriptionSettingsService])
], SubscriptionController);
let AdminSubscriptionController = class AdminSubscriptionController {
    subscriptions;
    favicons;
    settings;
    constructor(subscriptions, favicons, settings) {
        this.subscriptions = subscriptions;
        this.favicons = favicons;
        this.settings = settings;
    }
    list(query) {
        return this.subscriptions.list(query, true);
    }
    adminSettings() {
        return this.settings.adminRead();
    }
    saveSettings(body) {
        return this.settings.saveRates(body);
    }
    rotateCalendar() {
        return this.settings.rotateCalendarToken();
    }
    disableCalendar() {
        return this.settings.disableCalendar();
    }
    submission(requestId) {
        return this.subscriptions.submission(requestId);
    }
    detail(id) {
        return this.subscriptions.detail(id, true);
    }
    fetchFavicon(body) {
        return this.favicons.fetch(body.url, body.force);
    }
    create(body) {
        return this.subscriptions.save(null, body);
    }
    sort(body) {
        return this.subscriptions.sort(body);
    }
    update(id, body) {
        return this.subscriptions.save(id, body);
    }
    remove(id, query) {
        return this.subscriptions.remove(id, query.revision);
    }
};
exports.AdminSubscriptionController = AdminSubscriptionController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [subscription_dto_1.AdminSubscriptionQuery]),
    __metadata("design:returntype", void 0)
], AdminSubscriptionController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('settings'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminSubscriptionController.prototype, "adminSettings", null);
__decorate([
    (0, common_1.Patch)('settings'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [subscription_dto_1.SaveSubscriptionSettingsDto]),
    __metadata("design:returntype", void 0)
], AdminSubscriptionController.prototype, "saveSettings", null);
__decorate([
    (0, common_1.Post)('calendar-token'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminSubscriptionController.prototype, "rotateCalendar", null);
__decorate([
    (0, common_1.Delete)('calendar-token'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminSubscriptionController.prototype, "disableCalendar", null);
__decorate([
    (0, common_1.Get)('submissions/:requestId'),
    __param(0, (0, common_1.Param)('requestId', new common_1.ParseUUIDPipe({ version: '4' }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminSubscriptionController.prototype, "submission", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], AdminSubscriptionController.prototype, "detail", null);
__decorate([
    (0, common_1.Post)('fetch-favicon'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [subscription_dto_1.FetchFaviconDto]),
    __metadata("design:returntype", void 0)
], AdminSubscriptionController.prototype, "fetchFavicon", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [subscription_dto_1.SaveSubscriptionDto]),
    __metadata("design:returntype", void 0)
], AdminSubscriptionController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)('sort'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [subscription_dto_1.SubscriptionSortDto]),
    __metadata("design:returntype", void 0)
], AdminSubscriptionController.prototype, "sort", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, subscription_dto_1.SaveSubscriptionDto]),
    __metadata("design:returntype", void 0)
], AdminSubscriptionController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, subscription_dto_1.SubscriptionRevisionDto]),
    __metadata("design:returntype", void 0)
], AdminSubscriptionController.prototype, "remove", null);
exports.AdminSubscriptionController = AdminSubscriptionController = __decorate([
    (0, common_1.Controller)('admin/subscriptions'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [subscription_service_1.SubscriptionService,
        subscription_favicon_service_1.SubscriptionFaviconService,
        subscription_settings_service_1.SubscriptionSettingsService])
], AdminSubscriptionController);
//# sourceMappingURL=subscription.controller.js.map