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
exports.CreateCommentDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const number_from_string_1 = require("../../../common/transforms/number-from-string");
const visitor_submission_1 = require("../../../common/validation/visitor-submission");
class CreateCommentDto {
    website;
    formElapsedMs;
    formRenderedAt;
    requestId;
    author;
    avatar;
    content;
    parentId;
}
exports.CreateCommentDto = CreateCommentDto;
__decorate([
    (0, visitor_submission_1.ValidateVisitorSubmissionField)('website'),
    __metadata("design:type", String)
], CreateCommentDto.prototype, "website", void 0);
__decorate([
    (0, visitor_submission_1.ValidateVisitorSubmissionField)('formElapsedMs'),
    __metadata("design:type", Number)
], CreateCommentDto.prototype, "formElapsedMs", void 0);
__decorate([
    (0, visitor_submission_1.ValidateVisitorSubmissionField)('formRenderedAt'),
    __metadata("design:type", Number)
], CreateCommentDto.prototype, "formRenderedAt", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)('4'),
    __metadata("design:type", String)
], CreateCommentDto.prototype, "requestId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Transform)(({ value }) => (typeof value === 'string' ? value.trim() : value)),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", String)
], CreateCommentDto.prototype, "author", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(512),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateCommentDto.prototype, "avatar", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Transform)(({ value }) => (typeof value === 'string' ? value.trim() : value)),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], CreateCommentDto.prototype, "content", void 0);
__decorate([
    (0, class_transformer_1.Transform)(number_from_string_1.numberFromString),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateCommentDto.prototype, "parentId", void 0);
//# sourceMappingURL=create-comment.dto.js.map