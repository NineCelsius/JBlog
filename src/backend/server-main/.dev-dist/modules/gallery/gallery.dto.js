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
exports.SaveGallerySettingsDto = exports.GalleryGearDto = exports.GalleryRevisionDto = exports.SaveGalleryDto = exports.AdminGalleryQuery = exports.GalleryQuery = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const gallery_settings_entity_1 = require("../../entities/gallery-settings.entity");
const max_utf16_length_1 = require("../../common/validators/max-utf16-length");
const number_from_string_1 = require("../../common/transforms/number-from-string");
const class_validator_2 = require("class-validator");
const gallery_photo_entity_1 = require("../../entities/gallery-photo.entity");
const content_relations_dto_1 = require("../content-relations/content-relations.dto");
const provided = (_object, value) => value !== undefined;
const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);
class GalleryQuery {
    page = 1;
    pageSize = 12;
    q;
    category;
}
exports.GalleryQuery = GalleryQuery;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_2.IsInt)(),
    (0, class_validator_2.Min)(1),
    (0, class_validator_2.Max)(10000),
    __metadata("design:type", Number)
], GalleryQuery.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_2.IsInt)(),
    (0, class_validator_2.Min)(1),
    (0, class_validator_2.Max)(48),
    __metadata("design:type", Number)
], GalleryQuery.prototype, "pageSize", void 0);
__decorate([
    (0, class_validator_2.ValidateIf)(provided),
    (0, class_validator_2.IsString)(),
    (0, class_validator_2.MaxLength)(200),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], GalleryQuery.prototype, "q", void 0);
__decorate([
    (0, class_validator_2.ValidateIf)(provided),
    (0, class_validator_2.IsString)(),
    (0, class_validator_2.MaxLength)(40),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], GalleryQuery.prototype, "category", void 0);
class AdminGalleryQuery extends GalleryQuery {
    status;
}
exports.AdminGalleryQuery = AdminGalleryQuery;
__decorate([
    (0, class_validator_2.ValidateIf)(provided),
    (0, class_validator_2.IsIn)(['all', ...gallery_photo_entity_1.GALLERY_STATUSES]),
    __metadata("design:type", String)
], AdminGalleryQuery.prototype, "status", void 0);
class SaveGalleryDto {
    relatedContent;
    requestId;
    revision;
    mediaId;
    externalUrl;
    title;
    description;
    category;
    takenOn;
    location;
    device;
    status;
    sortOrder;
}
exports.SaveGalleryDto = SaveGalleryDto;
__decorate([
    (0, class_validator_2.ValidateIf)(provided),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(12),
    (0, class_validator_1.IsObject)({ each: true }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => content_relations_dto_1.ContentRelationDto),
    __metadata("design:type", Array)
], SaveGalleryDto.prototype, "relatedContent", void 0);
__decorate([
    (0, class_validator_2.ValidateIf)(provided),
    (0, class_validator_2.IsUUID)('4'),
    __metadata("design:type", String)
], SaveGalleryDto.prototype, "requestId", void 0);
__decorate([
    (0, class_validator_2.ValidateIf)(provided),
    (0, class_validator_2.IsInt)(),
    (0, class_validator_2.Min)(0),
    __metadata("design:type", Number)
], SaveGalleryDto.prototype, "revision", void 0);
__decorate([
    (0, class_validator_2.ValidateIf)((_object, value) => value !== undefined && value !== null),
    (0, class_validator_2.IsUUID)('4'),
    __metadata("design:type", Object)
], SaveGalleryDto.prototype, "mediaId", void 0);
__decorate([
    (0, class_validator_2.ValidateIf)((_object, value) => value !== undefined && value !== null),
    (0, class_validator_2.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(2048),
    __metadata("design:type", Object)
], SaveGalleryDto.prototype, "externalUrl", void 0);
__decorate([
    (0, class_validator_2.ValidateIf)(provided),
    (0, class_validator_2.IsString)(),
    (0, class_validator_2.MinLength)(1),
    (0, max_utf16_length_1.MaxUtf16Length)(160),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SaveGalleryDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_2.ValidateIf)(provided),
    (0, class_validator_2.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(5000),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SaveGalleryDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_2.ValidateIf)(provided),
    (0, class_validator_2.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(40),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SaveGalleryDto.prototype, "category", void 0);
__decorate([
    (0, class_validator_2.ValidateIf)((_object, value) => value !== undefined && value !== null),
    (0, class_validator_2.Matches)(/^\d{4}-\d{2}-\d{2}$/),
    (0, class_validator_2.IsDateString)({ strict: true }),
    __metadata("design:type", Object)
], SaveGalleryDto.prototype, "takenOn", void 0);
__decorate([
    (0, class_validator_2.ValidateIf)(provided),
    (0, class_validator_2.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(160),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SaveGalleryDto.prototype, "location", void 0);
__decorate([
    (0, class_validator_2.ValidateIf)(provided),
    (0, class_validator_2.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(160),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SaveGalleryDto.prototype, "device", void 0);
__decorate([
    (0, class_validator_2.ValidateIf)(provided),
    (0, class_validator_2.IsIn)(gallery_photo_entity_1.GALLERY_STATUSES),
    __metadata("design:type", String)
], SaveGalleryDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_2.ValidateIf)(provided),
    (0, class_validator_2.IsInt)(),
    (0, class_validator_2.Min)(-1000000),
    (0, class_validator_2.Max)(1000000),
    __metadata("design:type", Number)
], SaveGalleryDto.prototype, "sortOrder", void 0);
class GalleryRevisionDto {
    revision;
}
exports.GalleryRevisionDto = GalleryRevisionDto;
__decorate([
    (0, class_transformer_1.Transform)(number_from_string_1.numberFromString),
    (0, class_validator_2.IsInt)(),
    (0, class_validator_2.Min)(0),
    __metadata("design:type", Number)
], GalleryRevisionDto.prototype, "revision", void 0);
class GalleryGearDto {
    icon;
    name;
    description;
}
exports.GalleryGearDto = GalleryGearDto;
__decorate([
    (0, class_validator_2.IsIn)(gallery_settings_entity_1.GALLERY_GEAR_ICONS),
    __metadata("design:type", Object)
], GalleryGearDto.prototype, "icon", void 0);
__decorate([
    (0, class_validator_2.IsString)(),
    (0, class_validator_2.MinLength)(1),
    (0, max_utf16_length_1.MaxUtf16Length)(80),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], GalleryGearDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_2.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(300),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], GalleryGearDto.prototype, "description", void 0);
class SaveGallerySettingsDto {
    revision;
    gear;
}
exports.SaveGallerySettingsDto = SaveGallerySettingsDto;
__decorate([
    (0, class_validator_2.IsInt)(),
    (0, class_validator_2.Min)(0),
    __metadata("design:type", Number)
], SaveGallerySettingsDto.prototype, "revision", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(12),
    (0, class_validator_1.IsObject)({ each: true }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => GalleryGearDto),
    __metadata("design:type", Array)
], SaveGallerySettingsDto.prototype, "gear", void 0);
//# sourceMappingURL=gallery.dto.js.map