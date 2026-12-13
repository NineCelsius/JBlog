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
exports.SaveLinkSettingsDto = exports.LinkRevisionDto = exports.SaveLinkDto = exports.AdminLinkQuery = exports.LinkQuery = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const friend_link_entity_1 = require("../../entities/friend-link.entity");
const max_utf16_length_1 = require("../../common/validators/max-utf16-length");
const number_from_string_1 = require("../../common/transforms/number-from-string");
const provided = (_object, value) => value !== undefined;
const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);
class LinkQuery {
    page = 1;
    pageSize = 12;
    q;
    featured;
}
exports.LinkQuery = LinkQuery;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Number)
], LinkQuery.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(48),
    __metadata("design:type", Number)
], LinkQuery.prototype, "pageSize", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], LinkQuery.prototype, "q", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(['true', 'false']),
    __metadata("design:type", String)
], LinkQuery.prototype, "featured", void 0);
class AdminLinkQuery extends LinkQuery {
    status;
}
exports.AdminLinkQuery = AdminLinkQuery;
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(['all', ...friend_link_entity_1.LINK_STATUSES]),
    __metadata("design:type", String)
], AdminLinkQuery.prototype, "status", void 0);
class SaveLinkDto {
    requestId;
    revision;
    name;
    description;
    url;
    logoMediaId;
    logoUrl;
    status;
    isFeatured;
    sortOrder;
}
exports.SaveLinkDto = SaveLinkDto;
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsUUID)('4'),
    __metadata("design:type", String)
], SaveLinkDto.prototype, "requestId", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], SaveLinkDto.prototype, "revision", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, max_utf16_length_1.MaxUtf16Length)(80),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SaveLinkDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(300),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SaveLinkDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(2048),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SaveLinkDto.prototype, "url", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined && value !== null),
    (0, class_validator_1.IsUUID)('4'),
    __metadata("design:type", Object)
], SaveLinkDto.prototype, "logoMediaId", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined && value !== null),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(2048),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", Object)
], SaveLinkDto.prototype, "logoUrl", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(friend_link_entity_1.LINK_STATUSES),
    __metadata("design:type", String)
], SaveLinkDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SaveLinkDto.prototype, "isFeatured", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(-1000000),
    (0, class_validator_1.Max)(1000000),
    __metadata("design:type", Number)
], SaveLinkDto.prototype, "sortOrder", void 0);
class LinkRevisionDto {
    revision;
}
exports.LinkRevisionDto = LinkRevisionDto;
__decorate([
    (0, class_transformer_1.Transform)(number_from_string_1.numberFromString),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], LinkRevisionDto.prototype, "revision", void 0);
class SaveLinkSettingsDto {
    revision;
    rules;
    applicationsEnabled;
}
exports.SaveLinkSettingsDto = SaveLinkSettingsDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], SaveLinkSettingsDto.prototype, "revision", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(12),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.MinLength)(1, { each: true }),
    (0, max_utf16_length_1.MaxUtf16Length)(300, { each: true }),
    (0, class_transformer_1.Transform)(({ value }) => Array.isArray(value) ? value.map((item) => (typeof item === 'string' ? item.trim() : item)) : value),
    __metadata("design:type", Array)
], SaveLinkSettingsDto.prototype, "rules", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SaveLinkSettingsDto.prototype, "applicationsEnabled", void 0);
//# sourceMappingURL=link.dto.js.map