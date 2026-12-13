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
exports.ExpectedPostRevisionDto = exports.QueryAdminPostsDto = exports.SavePostDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const post_entity_1 = require("../../../entities/post.entity");
const content_relations_dto_1 = require("../../content-relations/content-relations.dto");
const number_from_string_1 = require("../../../common/transforms/number-from-string");
class SavePostDto {
    relatedContent;
    slug;
    coverAlt;
    seoTitle;
    seoDescription;
    seoNoindex;
    revision;
    title;
    summary = '';
    cover;
    folder = '随笔日记';
    category = 'life';
    status = 'draft';
    contentRaw = '';
    pinned = false;
    readTimeMinutes = 5;
    tags = [];
}
exports.SavePostDto = SavePostDto;
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(12),
    (0, class_validator_1.IsObject)({ each: true }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => content_relations_dto_1.ContentRelationDto),
    __metadata("design:type", Array)
], SavePostDto.prototype, "relatedContent", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(120),
    (0, class_transformer_1.Transform)(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value)),
    (0, class_validator_1.Matches)(/^(?:[a-z][a-z0-9]*(?:-[a-z0-9]+)*)?$/),
    __metadata("design:type", String)
], SavePostDto.prototype, "slug", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(300),
    __metadata("design:type", String)
], SavePostDto.prototype, "coverAlt", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], SavePostDto.prototype, "seoTitle", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(320),
    __metadata("design:type", String)
], SavePostDto.prototype, "seoDescription", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SavePostDto.prototype, "seoNoindex", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], SavePostDto.prototype, "revision", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Transform)(({ value }) => (typeof value === 'string' ? value.trim() : value)),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], SavePostDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], SavePostDto.prototype, "summary", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(2048),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], SavePostDto.prototype, "cover", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(64),
    (0, class_transformer_1.Transform)(({ value }) => (typeof value === 'string' ? value.trim() : value)),
    __metadata("design:type", String)
], SavePostDto.prototype, "folder", void 0);
__decorate([
    (0, class_validator_1.IsIn)(post_entity_1.POST_CATEGORIES),
    __metadata("design:type", String)
], SavePostDto.prototype, "category", void 0);
__decorate([
    (0, class_validator_1.IsIn)(post_entity_1.POST_STATUSES),
    __metadata("design:type", String)
], SavePostDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200000),
    __metadata("design:type", String)
], SavePostDto.prototype, "contentRaw", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SavePostDto.prototype, "pinned", void 0);
__decorate([
    (0, class_transformer_1.Transform)(number_from_string_1.numberFromString),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(300),
    __metadata("design:type", Number)
], SavePostDto.prototype, "readTimeMinutes", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(20),
    (0, class_validator_1.ArrayUnique)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.MinLength)(1, { each: true }),
    (0, class_validator_1.MaxLength)(64, { each: true }),
    __metadata("design:type", Array)
], SavePostDto.prototype, "tags", void 0);
class QueryAdminPostsDto {
    category;
    folder;
    tag;
    sort = 'updatedAt';
    order = 'desc';
    page = 1;
    pageSize = 20;
    status;
    search;
}
exports.QueryAdminPostsDto = QueryAdminPostsDto;
__decorate([
    (0, class_validator_1.IsIn)(post_entity_1.POST_CATEGORIES),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAdminPostsDto.prototype, "category", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAdminPostsDto.prototype, "folder", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAdminPostsDto.prototype, "tag", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['updatedAt', 'publishedAt', 'title']),
    __metadata("design:type", String)
], QueryAdminPostsDto.prototype, "sort", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['asc', 'desc']),
    __metadata("design:type", String)
], QueryAdminPostsDto.prototype, "order", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], QueryAdminPostsDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], QueryAdminPostsDto.prototype, "pageSize", void 0);
__decorate([
    (0, class_validator_1.IsIn)([...post_entity_1.POST_STATUSES, 'trash']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAdminPostsDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAdminPostsDto.prototype, "search", void 0);
class ExpectedPostRevisionDto {
    revision;
}
exports.ExpectedPostRevisionDto = ExpectedPostRevisionDto;
__decorate([
    (0, class_transformer_1.Transform)(number_from_string_1.numberFromString),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], ExpectedPostRevisionDto.prototype, "revision", void 0);
//# sourceMappingURL=save-post.dto.js.map