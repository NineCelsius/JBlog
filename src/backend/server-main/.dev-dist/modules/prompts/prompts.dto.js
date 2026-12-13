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
exports.SavePromptDto = exports.AdminPromptQuery = exports.PromptQuery = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const max_utf16_length_1 = require("../../common/validators/max-utf16-length");
const image_prompt_entity_1 = require("../../entities/image-prompt.entity");
const provided = (_object, value) => value !== undefined;
const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);
const trimTags = ({ value }) => Array.isArray(value) ? value.map((tag) => (typeof tag === 'string' ? tag.trim() : tag)) : value;
class PromptQuery {
    page = 1;
    pageSize = 12;
    q;
    tag;
    model;
}
exports.PromptQuery = PromptQuery;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Number)
], PromptQuery.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(48),
    __metadata("design:type", Number)
], PromptQuery.prototype, "pageSize", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(200),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], PromptQuery.prototype, "q", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, max_utf16_length_1.MaxUtf16Length)(32),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], PromptQuery.prototype, "tag", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, max_utf16_length_1.MaxUtf16Length)(80),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], PromptQuery.prototype, "model", void 0);
class AdminPromptQuery extends PromptQuery {
    status;
}
exports.AdminPromptQuery = AdminPromptQuery;
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(['all', ...image_prompt_entity_1.IMAGE_PROMPT_STATUSES]),
    __metadata("design:type", String)
], AdminPromptQuery.prototype, "status", void 0);
class SavePromptDto {
    requestId;
    revision;
    title;
    description;
    prompt;
    negativePrompt;
    model;
    tags;
    mediaId;
    externalImageUrl;
    imageAlt;
    sourceUrl;
    status;
}
exports.SavePromptDto = SavePromptDto;
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsUUID)('4'),
    __metadata("design:type", String)
], SavePromptDto.prototype, "requestId", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(2147483647),
    __metadata("design:type", Number)
], SavePromptDto.prototype, "revision", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, max_utf16_length_1.MaxUtf16Length)(160),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SavePromptDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(2000),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SavePromptDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, max_utf16_length_1.MaxUtf16Length)(30000),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SavePromptDto.prototype, "prompt", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(10000),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SavePromptDto.prototype, "negativePrompt", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(80),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SavePromptDto.prototype, "model", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(12),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.MinLength)(1, { each: true }),
    (0, max_utf16_length_1.MaxUtf16Length)(32, { each: true }),
    (0, class_transformer_1.Transform)(trimTags),
    __metadata("design:type", Array)
], SavePromptDto.prototype, "tags", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined && value !== null),
    (0, class_validator_1.IsUUID)('4'),
    __metadata("design:type", Object)
], SavePromptDto.prototype, "mediaId", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined && value !== null),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, max_utf16_length_1.MaxUtf16Length)(2048),
    __metadata("design:type", Object)
], SavePromptDto.prototype, "externalImageUrl", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(240),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SavePromptDto.prototype, "imageAlt", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(2048),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SavePromptDto.prototype, "sourceUrl", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(image_prompt_entity_1.IMAGE_PROMPT_STATUSES),
    __metadata("design:type", String)
], SavePromptDto.prototype, "status", void 0);
//# sourceMappingURL=prompts.dto.js.map