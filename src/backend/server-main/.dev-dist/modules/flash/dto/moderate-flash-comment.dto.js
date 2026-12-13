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
exports.BatchFlashCommentModerationDto = exports.BatchFlashCommentDeleteDto = exports.FlashCommentSelectionDto = exports.ModerateFlashCommentDto = exports.QueryAdminFlashCommentsDto = exports.FLASH_COMMENT_BATCH_LIMIT = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const flash_comment_entity_1 = require("../../../entities/flash-comment.entity");
exports.FLASH_COMMENT_BATCH_LIMIT = 100;
class QueryAdminFlashCommentsDto {
    status = 'all';
    page = 1;
    pageSize = 20;
    commentId;
}
exports.QueryAdminFlashCommentsDto = QueryAdminFlashCommentsDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['all', ...flash_comment_entity_1.FLASH_COMMENT_STATUSES]),
    __metadata("design:type", String)
], QueryAdminFlashCommentsDto.prototype, "status", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Number)
], QueryAdminFlashCommentsDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], QueryAdminFlashCommentsDto.prototype, "pageSize", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], QueryAdminFlashCommentsDto.prototype, "commentId", void 0);
class ModerateFlashCommentDto {
    status;
    expectedStatus;
}
exports.ModerateFlashCommentDto = ModerateFlashCommentDto;
__decorate([
    (0, class_validator_1.IsIn)(flash_comment_entity_1.FLASH_COMMENT_STATUSES),
    __metadata("design:type", String)
], ModerateFlashCommentDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsIn)(flash_comment_entity_1.FLASH_COMMENT_STATUSES),
    __metadata("design:type", String)
], ModerateFlashCommentDto.prototype, "expectedStatus", void 0);
class FlashCommentSelectionDto {
    id;
    expectedStatus;
}
exports.FlashCommentSelectionDto = FlashCommentSelectionDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], FlashCommentSelectionDto.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsIn)(flash_comment_entity_1.FLASH_COMMENT_STATUSES),
    __metadata("design:type", String)
], FlashCommentSelectionDto.prototype, "expectedStatus", void 0);
class BatchFlashCommentDeleteDto {
    items;
}
exports.BatchFlashCommentDeleteDto = BatchFlashCommentDeleteDto;
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ArrayMaxSize)(exports.FLASH_COMMENT_BATCH_LIMIT),
    (0, class_validator_1.ArrayUnique)((item) => item?.id),
    (0, class_validator_1.IsObject)({ each: true }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => FlashCommentSelectionDto),
    __metadata("design:type", Array)
], BatchFlashCommentDeleteDto.prototype, "items", void 0);
class BatchFlashCommentModerationDto extends BatchFlashCommentDeleteDto {
    status;
}
exports.BatchFlashCommentModerationDto = BatchFlashCommentModerationDto;
__decorate([
    (0, class_validator_1.IsIn)(flash_comment_entity_1.FLASH_COMMENT_STATUSES),
    __metadata("design:type", String)
], BatchFlashCommentModerationDto.prototype, "status", void 0);
//# sourceMappingURL=moderate-flash-comment.dto.js.map