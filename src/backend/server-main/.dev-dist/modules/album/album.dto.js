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
exports.AppendAlbumPhotosDto = exports.SaveAlbumPhotoDto = exports.AlbumRevisionDto = exports.SaveAlbumDto = exports.AdminAlbumQuery = exports.AlbumQuery = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const album_entity_1 = require("../../entities/album.entity");
const album_photo_entity_1 = require("../../entities/album-photo.entity");
const max_utf16_length_1 = require("../../common/validators/max-utf16-length");
const number_from_string_1 = require("../../common/transforms/number-from-string");
const provided = (_object, value) => value !== undefined;
const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);
class AlbumQuery {
    page = 1;
    pageSize = 12;
    q;
}
exports.AlbumQuery = AlbumQuery;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Number)
], AlbumQuery.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(48),
    __metadata("design:type", Number)
], AlbumQuery.prototype, "pageSize", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], AlbumQuery.prototype, "q", void 0);
class AdminAlbumQuery extends AlbumQuery {
    status;
}
exports.AdminAlbumQuery = AdminAlbumQuery;
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(['all', ...album_entity_1.ALBUM_STATUSES]),
    __metadata("design:type", String)
], AdminAlbumQuery.prototype, "status", void 0);
class SaveAlbumDto {
    requestId;
    revision;
    coverMediaId;
    title;
    description;
    status;
    sortOrder;
}
exports.SaveAlbumDto = SaveAlbumDto;
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsUUID)('4'),
    __metadata("design:type", String)
], SaveAlbumDto.prototype, "requestId", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], SaveAlbumDto.prototype, "revision", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined && value !== null),
    (0, class_validator_1.IsUUID)('4'),
    __metadata("design:type", Object)
], SaveAlbumDto.prototype, "coverMediaId", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, max_utf16_length_1.MaxUtf16Length)(160),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SaveAlbumDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(5000),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SaveAlbumDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(album_entity_1.ALBUM_STATUSES),
    __metadata("design:type", String)
], SaveAlbumDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(-1000000),
    (0, class_validator_1.Max)(1000000),
    __metadata("design:type", Number)
], SaveAlbumDto.prototype, "sortOrder", void 0);
class AlbumRevisionDto {
    revision;
}
exports.AlbumRevisionDto = AlbumRevisionDto;
__decorate([
    (0, class_transformer_1.Transform)(number_from_string_1.numberFromString),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], AlbumRevisionDto.prototype, "revision", void 0);
class SaveAlbumPhotoDto {
    requestId;
    revision;
    mediaId;
    externalUrl;
    caption;
    takenOn;
    location;
    device;
    status;
    sortOrder;
}
exports.SaveAlbumPhotoDto = SaveAlbumPhotoDto;
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsUUID)('4'),
    __metadata("design:type", String)
], SaveAlbumPhotoDto.prototype, "requestId", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], SaveAlbumPhotoDto.prototype, "revision", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined && value !== null),
    (0, class_validator_1.IsUUID)('4'),
    __metadata("design:type", Object)
], SaveAlbumPhotoDto.prototype, "mediaId", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined && value !== null),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(2048),
    __metadata("design:type", Object)
], SaveAlbumPhotoDto.prototype, "externalUrl", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(500),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SaveAlbumPhotoDto.prototype, "caption", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined && value !== null),
    (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/),
    (0, class_validator_1.IsDateString)({ strict: true }),
    __metadata("design:type", Object)
], SaveAlbumPhotoDto.prototype, "takenOn", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(160),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SaveAlbumPhotoDto.prototype, "location", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(160),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SaveAlbumPhotoDto.prototype, "device", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(album_photo_entity_1.ALBUM_PHOTO_STATUSES),
    __metadata("design:type", String)
], SaveAlbumPhotoDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(-1000000),
    (0, class_validator_1.Max)(1000000),
    __metadata("design:type", Number)
], SaveAlbumPhotoDto.prototype, "sortOrder", void 0);
class AppendAlbumPhotosDto {
    requestId;
    photos;
}
exports.AppendAlbumPhotosDto = AppendAlbumPhotosDto;
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsUUID)('4'),
    __metadata("design:type", String)
], AppendAlbumPhotosDto.prototype, "requestId", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(48),
    (0, class_validator_1.IsObject)({ each: true }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => SaveAlbumPhotoDto),
    __metadata("design:type", Array)
], AppendAlbumPhotosDto.prototype, "photos", void 0);
//# sourceMappingURL=album.dto.js.map