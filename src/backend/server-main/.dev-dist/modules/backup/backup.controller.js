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
exports.BackupController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const node_crypto_1 = require("node:crypto");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const current_admin_decorator_1 = require("../../common/decorators/current-admin.decorator");
const request_locale_decorator_1 = require("../../common/decorators/request-locale.decorator");
const content_export_service_1 = require("./content-export.service");
const content_import_service_1 = require("./content-import.service");
const content_package_1 = require("./content-package");
const constants_1 = require("@nestjs/common/constants");
class ExportContentDto {
    mediaIncluded = true;
}
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], ExportContentDto.prototype, "mediaIncluded", void 0);
class PreviewContentDto {
    requestId;
    strategy = 'skip';
    includeSettings = false;
}
__decorate([
    (0, class_validator_1.IsUUID)('4'),
    __metadata("design:type", String)
], PreviewContentDto.prototype, "requestId", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['skip', 'copy']),
    __metadata("design:type", String)
], PreviewContentDto.prototype, "strategy", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (value === 'true' ? true : value === 'false' ? false : value)),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], PreviewContentDto.prototype, "includeSettings", void 0);
class ExecuteContentDto {
    acknowledgement;
    confirmation;
}
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['导入为新草稿']),
    __metadata("design:type", String)
], ExecuteContentDto.prototype, "acknowledgement", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[a-f0-9]{64}$/),
    __metadata("design:type", String)
], ExecuteContentDto.prototype, "confirmation", void 0);
let BackupController = class BackupController {
    exporter;
    importer;
    constructor(exporter, importer) {
        this.exporter = exporter;
        this.importer = importer;
    }
    async export(body, response) {
        const content = await this.exporter.snapshot(body.mediaIncluded);
        const id = (0, node_crypto_1.randomUUID)();
        response
            .type('application/json; charset=utf-8')
            .setHeader('Content-Disposition', `attachment; filename="blog-content-${new Date().toISOString().slice(0, 10)}-${id.slice(0, 8)}.json"`);
        response.send(JSON.stringify(content));
        return {
            id,
            exportedPosts: content.posts.length,
            exportedFlashes: content.flashes.length,
            exportedMoments: content.moments.length,
            exportedGuestbook: content.guestbook.length,
            exportedGallery: content.gallery.length,
            exportedProjects: content.projects.length,
            exportedLinks: content.links.length,
            exportedPrompts: content.prompts.length,
            exportedMedia: body.mediaIncluded ? content.media.length : 0,
        };
    }
    preview(file, body, admin, locale = 'zh-CN') {
        return this.importer.preview(file, body, admin, locale);
    }
    recent(admin) {
        return this.importer.recent(admin);
    }
    get(id, admin, locale = 'zh-CN') {
        return this.importer.get(id, admin, locale);
    }
    repreview(id, admin, locale = 'zh-CN') {
        return this.importer.repreview(id, admin, locale);
    }
    async executeImport(id, body, admin, locale = 'zh-CN') {
        const value = await this.importer.executeImport(id, body.acknowledgement, body.confirmation, admin, locale);
        return {
            ...value,
            importedPosts: value.result?.posts.length ?? 0,
            importedFlashes: value.result?.flashes.length ?? 0,
            importedMoments: value.result?.moments?.length ?? 0,
            importedGuestbook: value.result?.guestbook?.length ?? 0,
            importedGallery: value.result?.gallery?.length ?? 0,
            importedProjects: value.result?.projects?.length ?? 0,
            importedLinks: value.result?.links?.length ?? 0,
            importedPrompts: value.result?.prompts?.length ?? 0,
            importedComments: value.result?.comments ?? 0,
            importedMedia: value.result?.media ?? 0,
        };
    }
    execute = this.executeImport;
};
exports.BackupController = BackupController;
__decorate([
    (0, common_1.Post)('export'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ExportContentDto, Object]),
    __metadata("design:returntype", Promise)
], BackupController.prototype, "export", null);
__decorate([
    (0, common_1.Post)('imports/preview'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
        preservePath: true,
        limits: { fileSize: content_package_1.MAX_PACKAGE_BYTES, files: 1, fields: 3, parts: 5, fieldSize: 1024 },
    })),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_admin_decorator_1.CurrentAdmin)()),
    __param(3, (0, request_locale_decorator_1.RequestLocale)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, PreviewContentDto, Object, String]),
    __metadata("design:returntype", void 0)
], BackupController.prototype, "preview", null);
__decorate([
    (0, common_1.Get)('imports'),
    __param(0, (0, current_admin_decorator_1.CurrentAdmin)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], BackupController.prototype, "recent", null);
__decorate([
    (0, common_1.Get)('imports/:id'),
    __param(0, (0, common_1.Param)('id', new common_1.ParseUUIDPipe({ version: '4' }))),
    __param(1, (0, current_admin_decorator_1.CurrentAdmin)()),
    __param(2, (0, request_locale_decorator_1.RequestLocale)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, String]),
    __metadata("design:returntype", void 0)
], BackupController.prototype, "get", null);
__decorate([
    (0, common_1.Post)('imports/:id/repreview'),
    __param(0, (0, common_1.Param)('id', new common_1.ParseUUIDPipe({ version: '4' }))),
    __param(1, (0, current_admin_decorator_1.CurrentAdmin)()),
    __param(2, (0, request_locale_decorator_1.RequestLocale)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, String]),
    __metadata("design:returntype", void 0)
], BackupController.prototype, "repreview", null);
__decorate([
    (0, common_1.Post)('imports/:id/execute'),
    __param(0, (0, common_1.Param)('id', new common_1.ParseUUIDPipe({ version: '4' }))),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_admin_decorator_1.CurrentAdmin)()),
    __param(3, (0, request_locale_decorator_1.RequestLocale)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, ExecuteContentDto, Object, String]),
    __metadata("design:returntype", Promise)
], BackupController.prototype, "executeImport", null);
exports.BackupController = BackupController = __decorate([
    (0, common_1.Controller)('admin/backup'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [content_export_service_1.ContentExportService,
        content_import_service_1.ContentImportService])
], BackupController);
Reflect.defineMetadata(constants_1.PARAMTYPES_METADATA, Reflect.getMetadata(constants_1.PARAMTYPES_METADATA, BackupController.prototype, 'executeImport'), BackupController.prototype, 'execute');
Reflect.defineMetadata(constants_1.ROUTE_ARGS_METADATA, Reflect.getMetadata(constants_1.ROUTE_ARGS_METADATA, BackupController, 'executeImport'), BackupController, 'execute');
//# sourceMappingURL=backup.controller.js.map