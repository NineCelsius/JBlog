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
exports.SetGuestbookReactionDto = exports.DeleteGuestbookDto = exports.UpdateGuestbookDto = exports.CreateGuestbookDto = exports.GuestbookBodyDto = exports.QueryAdminGuestbookDto = exports.QueryGuestbookDto = exports.GuestbookFilters = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const guestbook_message_entity_1 = require("../../entities/guestbook-message.entity");
const guestbook_reaction_entity_1 = require("../../entities/guestbook-reaction.entity");
const number_from_string_1 = require("../../common/transforms/number-from-string");
const visitor_submission_1 = require("../../common/validation/visitor-submission");
const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);
class GuestbookFilters {
    q;
    date;
}
exports.GuestbookFilters = GuestbookFilters;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], GuestbookFilters.prototype, "q", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/),
    (0, class_validator_1.IsDateString)({ strict: true }),
    __metadata("design:type", String)
], GuestbookFilters.prototype, "date", void 0);
class QueryGuestbookDto extends GuestbookFilters {
    pageSize = 20;
    before;
}
exports.QueryGuestbookDto = QueryGuestbookDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(50),
    __metadata("design:type", Object)
], QueryGuestbookDto.prototype, "pageSize", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(400),
    (0, class_validator_1.Matches)(/^[a-zA-Z0-9_-]+$/),
    __metadata("design:type", String)
], QueryGuestbookDto.prototype, "before", void 0);
class QueryAdminGuestbookDto extends GuestbookFilters {
    page = 1;
    pageSize = 20;
    status;
    unanswered;
}
exports.QueryAdminGuestbookDto = QueryAdminGuestbookDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Object)
], QueryAdminGuestbookDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(50),
    __metadata("design:type", Object)
], QueryAdminGuestbookDto.prototype, "pageSize", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['all', ...guestbook_message_entity_1.GUESTBOOK_STATUSES]),
    __metadata("design:type", String)
], QueryAdminGuestbookDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['true', 'false']),
    __metadata("design:type", String)
], QueryAdminGuestbookDto.prototype, "unanswered", void 0);
class GuestbookBodyDto {
    requestId;
    content;
    replyToId;
}
exports.GuestbookBodyDto = GuestbookBodyDto;
__decorate([
    (0, class_validator_1.IsUUID)('4'),
    __metadata("design:type", String)
], GuestbookBodyDto.prototype, "requestId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(500),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], GuestbookBodyDto.prototype, "content", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(2147483647),
    __metadata("design:type", Object)
], GuestbookBodyDto.prototype, "replyToId", void 0);
class CreateGuestbookDto extends GuestbookBodyDto {
    website;
    formElapsedMs;
    formRenderedAt;
    author;
    avatar;
}
exports.CreateGuestbookDto = CreateGuestbookDto;
__decorate([
    (0, visitor_submission_1.ValidateVisitorSubmissionField)('website'),
    __metadata("design:type", String)
], CreateGuestbookDto.prototype, "website", void 0);
__decorate([
    (0, visitor_submission_1.ValidateVisitorSubmissionField)('formElapsedMs'),
    __metadata("design:type", Number)
], CreateGuestbookDto.prototype, "formElapsedMs", void 0);
__decorate([
    (0, visitor_submission_1.ValidateVisitorSubmissionField)('formRenderedAt'),
    __metadata("design:type", Number)
], CreateGuestbookDto.prototype, "formRenderedAt", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(32),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], CreateGuestbookDto.prototype, "author", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(2048),
    __metadata("design:type", String)
], CreateGuestbookDto.prototype, "avatar", void 0);
class UpdateGuestbookDto {
    revision;
    status;
    isPinned;
}
exports.UpdateGuestbookDto = UpdateGuestbookDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateGuestbookDto.prototype, "revision", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsIn)(guestbook_message_entity_1.GUESTBOOK_STATUSES),
    __metadata("design:type", String)
], UpdateGuestbookDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateGuestbookDto.prototype, "isPinned", void 0);
class DeleteGuestbookDto {
    revision;
}
exports.DeleteGuestbookDto = DeleteGuestbookDto;
__decorate([
    (0, class_transformer_1.Transform)(number_from_string_1.numberFromString),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], DeleteGuestbookDto.prototype, "revision", void 0);
class SetGuestbookReactionDto {
    emoji;
    reacted;
}
exports.SetGuestbookReactionDto = SetGuestbookReactionDto;
__decorate([
    (0, class_validator_1.IsIn)(guestbook_reaction_entity_1.GUESTBOOK_REACTIONS),
    __metadata("design:type", String)
], SetGuestbookReactionDto.prototype, "emoji", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SetGuestbookReactionDto.prototype, "reacted", void 0);
//# sourceMappingURL=guestbook.dto.js.map