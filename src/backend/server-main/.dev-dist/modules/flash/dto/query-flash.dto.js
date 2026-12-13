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
exports.SearchFlashDto = exports.QueryFlashDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const flash_note_entity_1 = require("../../../entities/flash-note.entity");
const SITE_DAY = /^\d{4}-\d{2}-\d{2}$/;
class QueryFlashDto {
    page = 1;
    pageSize = 20;
    userId;
    tag;
    type;
    date;
    from;
    to;
    archived;
}
exports.QueryFlashDto = QueryFlashDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryFlashDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryFlashDto.prototype, "pageSize", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryFlashDto.prototype, "userId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryFlashDto.prototype, "tag", void 0);
__decorate([
    (0, class_validator_1.IsIn)(flash_note_entity_1.FLASH_TYPES),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryFlashDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.Matches)(SITE_DAY),
    (0, class_validator_1.IsDateString)({ strict: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryFlashDto.prototype, "date", void 0);
__decorate([
    (0, class_validator_1.Matches)(SITE_DAY),
    (0, class_validator_1.IsDateString)({ strict: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryFlashDto.prototype, "from", void 0);
__decorate([
    (0, class_validator_1.Matches)(SITE_DAY),
    (0, class_validator_1.IsDateString)({ strict: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryFlashDto.prototype, "to", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (value === 'true' ? true : value === 'false' ? false : value)),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryFlashDto.prototype, "archived", void 0);
class SearchFlashDto extends QueryFlashDto {
    q;
}
exports.SearchFlashDto = SearchFlashDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], SearchFlashDto.prototype, "q", void 0);
//# sourceMappingURL=query-flash.dto.js.map