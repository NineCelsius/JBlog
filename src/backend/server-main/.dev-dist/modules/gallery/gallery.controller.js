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
exports.AdminGalleryController = exports.GalleryController = void 0;
const common_1 = require("@nestjs/common");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const gallery_service_1 = require("./gallery.service");
const request_locale_decorator_1 = require("../../common/decorators/request-locale.decorator");
const gallery_dto_1 = require("./gallery.dto");
let GalleryController = class GalleryController {
    gallery;
    constructor(gallery) {
        this.gallery = gallery;
    }
    list(query) {
        return this.gallery.list(query);
    }
    metadata(locale = 'zh-CN') {
        return this.gallery.metadata(locale);
    }
    navigation(id, query) {
        return this.gallery.navigation(id, query);
    }
    detail(id) {
        return this.gallery.detail(id);
    }
};
exports.GalleryController = GalleryController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [gallery_dto_1.GalleryQuery]),
    __metadata("design:returntype", void 0)
], GalleryController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('metadata'),
    __param(0, (0, request_locale_decorator_1.RequestLocale)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], GalleryController.prototype, "metadata", null);
__decorate([
    (0, common_1.Get)(':id/navigation'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, gallery_dto_1.GalleryQuery]),
    __metadata("design:returntype", void 0)
], GalleryController.prototype, "navigation", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], GalleryController.prototype, "detail", null);
exports.GalleryController = GalleryController = __decorate([
    (0, common_1.Controller)('gallery'),
    __metadata("design:paramtypes", [gallery_service_1.GalleryService])
], GalleryController);
let AdminGalleryController = class AdminGalleryController {
    gallery;
    constructor(gallery) {
        this.gallery = gallery;
    }
    settings() {
        return this.gallery.settings();
    }
    saveSettings(body) {
        return this.gallery.saveSettings(body);
    }
    list(query) {
        return this.gallery.list(query, true);
    }
    submission(requestId) {
        return this.gallery.submission(requestId);
    }
    detail(id) {
        return this.gallery.detail(id, true);
    }
    create(body) {
        return this.gallery.save(null, body);
    }
    update(id, body) {
        return this.gallery.save(id, body);
    }
    remove(id, query) {
        return this.gallery.remove(id, query.revision);
    }
};
exports.AdminGalleryController = AdminGalleryController;
__decorate([
    (0, common_1.Get)('settings'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminGalleryController.prototype, "settings", null);
__decorate([
    (0, common_1.Patch)('settings'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [gallery_dto_1.SaveGallerySettingsDto]),
    __metadata("design:returntype", void 0)
], AdminGalleryController.prototype, "saveSettings", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [gallery_dto_1.AdminGalleryQuery]),
    __metadata("design:returntype", void 0)
], AdminGalleryController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('submissions/:requestId'),
    __param(0, (0, common_1.Param)('requestId', new common_1.ParseUUIDPipe({ version: '4' }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminGalleryController.prototype, "submission", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], AdminGalleryController.prototype, "detail", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [gallery_dto_1.SaveGalleryDto]),
    __metadata("design:returntype", void 0)
], AdminGalleryController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, gallery_dto_1.SaveGalleryDto]),
    __metadata("design:returntype", void 0)
], AdminGalleryController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, gallery_dto_1.GalleryRevisionDto]),
    __metadata("design:returntype", void 0)
], AdminGalleryController.prototype, "remove", null);
exports.AdminGalleryController = AdminGalleryController = __decorate([
    (0, common_1.Controller)('admin/gallery'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [gallery_service_1.GalleryService])
], AdminGalleryController);
//# sourceMappingURL=gallery.controller.js.map