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
exports.ModerateMomentCommentDto = exports.CreateMomentCommentDto = exports.MomentCommentBody = exports.SetMomentLikeDto = exports.SetMomentReactionDto = exports.MomentRevisionDto = exports.SaveMomentDto = exports.MomentLinkDto = exports.QueryAdminMomentsDto = exports.QueryMomentsDto = exports.MOMENT_FEED_MAX_PAGE_SIZE = exports.QueryAdminMomentCommentsDto = exports.MomentPageQuery = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const moment_reaction_entity_1 = require("../../entities/moment-reaction.entity");
const moment_entity_1 = require("../../entities/moment.entity");
const moment_comment_entity_1 = require("../../entities/moment-comment.entity");
const number_from_string_1 = require("../../common/transforms/number-from-string");
const visitor_submission_1 = require("../../common/validation/visitor-submission");
const provided = (_object, value) => value !== undefined;
const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);
class MomentPageQuery {
    page = 1;
    pageSize = 15;
}
exports.MomentPageQuery = MomentPageQuery;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Number)
], MomentPageQuery.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(50),
    __metadata("design:type", Number)
], MomentPageQuery.prototype, "pageSize", void 0);
class QueryAdminMomentCommentsDto extends MomentPageQuery {
    status;
}
exports.QueryAdminMomentCommentsDto = QueryAdminMomentCommentsDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['all', ...moment_comment_entity_1.MOMENT_COMMENT_STATUSES]),
    __metadata("design:type", String)
], QueryAdminMomentCommentsDto.prototype, "status", void 0);
exports.MOMENT_FEED_MAX_PAGE_SIZE = 150;
class QueryMomentsDto {
    page = 1;
    pageSize = 15;
    after;
    pinnedFirst = true;
    q;
    topic;
    location;
    date;
}
exports.QueryMomentsDto = QueryMomentsDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Number)
], QueryMomentsDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(exports.MOMENT_FEED_MAX_PAGE_SIZE),
    __metadata("design:type", Number)
], QueryMomentsDto.prototype, "pageSize", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^[01]\.[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i),
    __metadata("design:type", String)
], QueryMomentsDto.prototype, "after", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (value === 'false' ? false : value === 'true' ? true : value)),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], QueryMomentsDto.prototype, "pinnedFirst", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], QueryMomentsDto.prototype, "q", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(40),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], QueryMomentsDto.prototype, "topic", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(160),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], QueryMomentsDto.prototype, "location", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/),
    (0, class_validator_1.IsDateString)({ strict: true }),
    __metadata("design:type", String)
], QueryMomentsDto.prototype, "date", void 0);
class QueryAdminMomentsDto extends QueryMomentsDto {
    status;
}
exports.QueryAdminMomentsDto = QueryAdminMomentsDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['all', ...moment_entity_1.MOMENT_STATUSES]),
    __metadata("design:type", String)
], QueryAdminMomentsDto.prototype, "status", void 0);
class MomentLinkDto {
    url;
    title;
    description;
    image;
    siteName;
    favicon;
}
exports.MomentLinkDto = MomentLinkDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(2048),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], MomentLinkDto.prototype, "url", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(160),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], MomentLinkDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], MomentLinkDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(2048),
    __metadata("design:type", String)
], MomentLinkDto.prototype, "image", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], MomentLinkDto.prototype, "siteName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(2048),
    __metadata("design:type", String)
], MomentLinkDto.prototype, "favicon", void 0);
class SaveMomentDto {
    requestId;
    revision;
    content;
    topics;
    images;
    location;
    device;
    mood;
    linkedArticleId;
    linkedLink;
    publishedAt;
    status;
    isPinned;
}
exports.SaveMomentDto = SaveMomentDto;
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsUUID)('4'),
    __metadata("design:type", String)
], SaveMomentDto.prototype, "requestId", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], SaveMomentDto.prototype, "revision", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(10000),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SaveMomentDto.prototype, "content", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(10),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.MaxLength)(40, { each: true }),
    __metadata("design:type", Array)
], SaveMomentDto.prototype, "topics", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(9),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.MaxLength)(2048, { each: true }),
    __metadata("design:type", Array)
], SaveMomentDto.prototype, "images", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(160),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", Object)
], SaveMomentDto.prototype, "location", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(80),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", Object)
], SaveMomentDto.prototype, "device", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(80),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", Object)
], SaveMomentDto.prototype, "mood", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Object)
], SaveMomentDto.prototype, "linkedArticleId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => MomentLinkDto),
    __metadata("design:type", Object)
], SaveMomentDto.prototype, "linkedLink", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Object)
], SaveMomentDto.prototype, "publishedAt", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(moment_entity_1.MOMENT_STATUSES),
    __metadata("design:type", String)
], SaveMomentDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SaveMomentDto.prototype, "isPinned", void 0);
class MomentRevisionDto {
    revision;
}
exports.MomentRevisionDto = MomentRevisionDto;
__decorate([
    (0, class_transformer_1.Transform)(number_from_string_1.numberFromString),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], MomentRevisionDto.prototype, "revision", void 0);
class SetMomentReactionDto {
    emoji;
    reacted;
}
exports.SetMomentReactionDto = SetMomentReactionDto;
__decorate([
    (0, class_validator_1.IsIn)(moment_reaction_entity_1.MOMENT_REACTIONS),
    __metadata("design:type", String)
], SetMomentReactionDto.prototype, "emoji", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SetMomentReactionDto.prototype, "reacted", void 0);
class SetMomentLikeDto {
    liked;
}
exports.SetMomentLikeDto = SetMomentLikeDto;
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SetMomentLikeDto.prototype, "liked", void 0);
class MomentCommentBody {
    requestId;
    replyToId;
    content;
}
exports.MomentCommentBody = MomentCommentBody;
__decorate([
    (0, class_validator_1.IsUUID)('4'),
    __metadata("design:type", String)
], MomentCommentBody.prototype, "requestId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], MomentCommentBody.prototype, "replyToId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(1000),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], MomentCommentBody.prototype, "content", void 0);
class CreateMomentCommentDto extends MomentCommentBody {
    website;
    formElapsedMs;
    formRenderedAt;
    author;
    avatar;
}
exports.CreateMomentCommentDto = CreateMomentCommentDto;
__decorate([
    (0, visitor_submission_1.ValidateVisitorSubmissionField)('website'),
    __metadata("design:type", String)
], CreateMomentCommentDto.prototype, "website", void 0);
__decorate([
    (0, visitor_submission_1.ValidateVisitorSubmissionField)('formElapsedMs'),
    __metadata("design:type", Number)
], CreateMomentCommentDto.prototype, "formElapsedMs", void 0);
__decorate([
    (0, visitor_submission_1.ValidateVisitorSubmissionField)('formRenderedAt'),
    __metadata("design:type", Number)
], CreateMomentCommentDto.prototype, "formRenderedAt", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(32),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], CreateMomentCommentDto.prototype, "author", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(2048),
    __metadata("design:type", String)
], CreateMomentCommentDto.prototype, "avatar", void 0);
class ModerateMomentCommentDto {
    status;
    expectedStatus;
}
exports.ModerateMomentCommentDto = ModerateMomentCommentDto;
__decorate([
    (0, class_validator_1.IsIn)(moment_comment_entity_1.MOMENT_COMMENT_STATUSES),
    __metadata("design:type", String)
], ModerateMomentCommentDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsIn)(moment_comment_entity_1.MOMENT_COMMENT_STATUSES),
    __metadata("design:type", String)
], ModerateMomentCommentDto.prototype, "expectedStatus", void 0);
//# sourceMappingURL=moment.dto.js.map