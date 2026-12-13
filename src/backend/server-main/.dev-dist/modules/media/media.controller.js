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
exports.PublicMediaController = exports.AdminMediaController = exports.UpdateMediaDto = exports.UploadMediaDto = exports.QueryMediaDto = void 0;
const i18n_1 = require("../../common/i18n");
const request_locale_decorator_1 = require("../../common/decorators/request-locale.decorator");
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const media_service_1 = require("./media.service");
const media_image_1 = require("./media-image");
class QueryMediaDto {
    page = 1;
    pageSize = 20;
    search;
    orientation;
    usage;
    deleted = false;
}
exports.QueryMediaDto = QueryMediaDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], QueryMediaDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], QueryMediaDto.prototype, "pageSize", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", String)
], QueryMediaDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['landscape', 'portrait', 'square']),
    __metadata("design:type", String)
], QueryMediaDto.prototype, "orientation", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['used', 'unused']),
    __metadata("design:type", String)
], QueryMediaDto.prototype, "usage", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (value === 'true' ? true : value === 'false' ? false : value)),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], QueryMediaDto.prototype, "deleted", void 0);
class UploadMediaDto {
    uploadId;
    alt = '';
}
exports.UploadMediaDto = UploadMediaDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)('4'),
    __metadata("design:type", String)
], UploadMediaDto.prototype, "uploadId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(300),
    __metadata("design:type", String)
], UploadMediaDto.prototype, "alt", void 0);
class UpdateMediaDto {
    alt;
    description;
}
exports.UpdateMediaDto = UpdateMediaDto;
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(300),
    __metadata("design:type", String)
], UpdateMediaDto.prototype, "alt", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], UpdateMediaDto.prototype, "description", void 0);
let AdminMediaController = class AdminMediaController {
    media;
    constructor(media) {
        this.media = media;
    }
    list(query) {
        return this.media.list(query);
    }
    upload(file, body) {
        return this.media.upload(file, body.alt, body.uploadId);
    }
    references(id, query, locale) {
        return this.media.references(id, query.page, locale);
    }
    update(id, body) {
        return this.media.update(id, body);
    }
    remove(id) {
        return this.media.remove(id);
    }
    restore(id) {
        return this.media.restore(id);
    }
};
exports.AdminMediaController = AdminMediaController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [QueryMediaDto]),
    __metadata("design:returntype", void 0)
], AdminMediaController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
        preservePath: true,
        limits: { fileSize: media_image_1.MAX_IMAGE_BYTES, files: 1, fields: 2, fieldSize: 4096, parts: 4 },
    })),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UploadMediaDto]),
    __metadata("design:returntype", void 0)
], AdminMediaController.prototype, "upload", null);
__decorate([
    (0, common_1.Get)(':id/references'),
    __param(0, (0, common_1.Param)('id', new common_1.ParseUUIDPipe({ version: '4' }))),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, request_locale_decorator_1.RequestLocale)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, QueryMediaDto, String]),
    __metadata("design:returntype", void 0)
], AdminMediaController.prototype, "references", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', new common_1.ParseUUIDPipe({ version: '4' }))),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateMediaDto]),
    __metadata("design:returntype", void 0)
], AdminMediaController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', new common_1.ParseUUIDPipe({ version: '4' }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminMediaController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)(':id/restore'),
    __param(0, (0, common_1.Param)('id', new common_1.ParseUUIDPipe({ version: '4' }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminMediaController.prototype, "restore", null);
exports.AdminMediaController = AdminMediaController = __decorate([
    (0, common_1.Controller)('admin/media'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [media_service_1.MediaService])
], AdminMediaController);
let PublicMediaController = class PublicMediaController {
    media;
    constructor(media) {
        this.media = media;
    }
    async read(file, w, request, response) {
        if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.webp$/i.test(file))
            throw new common_1.NotFoundException((0, i18n_1.msg)('media.notFound'));
        let width;
        if (w !== undefined) {
            const value = typeof w === 'string' && /^[1-9][0-9]{2,3}$/.test(w) ? Number(w) : Number.NaN;
            if (!(0, media_image_1.isMediaVariantWidth)(value))
                throw new common_1.BadRequestException((0, i18n_1.msg)('media.widthUnsupported'));
            width = value;
        }
        const result = await this.media.read(file.slice(0, -5).toLowerCase(), {
            ifNoneMatch: request.get('if-none-match'),
            head: request.method === 'HEAD',
            width,
        });
        response.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        response.setHeader('ETag', result.etag);
        if (result.notModified)
            return response.status(304).end();
        response.type('image/webp').setHeader('Content-Disposition', `inline; filename="${file.toLowerCase()}"`);
        if (request.method === 'HEAD')
            return response.setHeader('Content-Length', result.byteSize).end();
        response.send(result.content);
    }
};
exports.PublicMediaController = PublicMediaController;
__decorate([
    (0, common_1.Get)(':file'),
    __param(0, (0, common_1.Param)('file')),
    __param(1, (0, common_1.Query)('w')),
    __param(2, (0, common_1.Req)()),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object, Object]),
    __metadata("design:returntype", Promise)
], PublicMediaController.prototype, "read", null);
exports.PublicMediaController = PublicMediaController = __decorate([
    (0, common_1.Controller)('media'),
    __metadata("design:paramtypes", [media_service_1.MediaService])
], PublicMediaController);
//# sourceMappingURL=media.controller.js.map