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
exports.AdminLinkApplicationQuery = exports.CreateLinkApplicationDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const friend_link_application_entity_1 = require("../../entities/friend-link-application.entity");
const max_utf16_length_1 = require("../../common/validators/max-utf16-length");
const visitor_submission_1 = require("../../common/validation/visitor-submission");
const provided = (_object, value) => value !== undefined;
const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);
class CreateLinkApplicationDto {
    name;
    url;
    description;
    contact;
    message;
    website;
    formElapsedMs;
    formRenderedAt;
}
exports.CreateLinkApplicationDto = CreateLinkApplicationDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, max_utf16_length_1.MaxUtf16Length)(80),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], CreateLinkApplicationDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(2048),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], CreateLinkApplicationDto.prototype, "url", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(300),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], CreateLinkApplicationDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined && value !== null),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(200),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", Object)
], CreateLinkApplicationDto.prototype, "contact", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(1000),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], CreateLinkApplicationDto.prototype, "message", void 0);
__decorate([
    (0, visitor_submission_1.ValidateVisitorSubmissionField)('website'),
    __metadata("design:type", String)
], CreateLinkApplicationDto.prototype, "website", void 0);
__decorate([
    (0, visitor_submission_1.ValidateVisitorSubmissionField)('formElapsedMs'),
    __metadata("design:type", Number)
], CreateLinkApplicationDto.prototype, "formElapsedMs", void 0);
__decorate([
    (0, visitor_submission_1.ValidateVisitorSubmissionField)('formRenderedAt'),
    __metadata("design:type", Number)
], CreateLinkApplicationDto.prototype, "formRenderedAt", void 0);
class AdminLinkApplicationQuery {
    page = 1;
    pageSize = 20;
    status;
}
exports.AdminLinkApplicationQuery = AdminLinkApplicationQuery;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Number)
], AdminLinkApplicationQuery.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(48),
    __metadata("design:type", Number)
], AdminLinkApplicationQuery.prototype, "pageSize", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(['all', 'handled', ...friend_link_application_entity_1.LINK_APPLICATION_STATUSES]),
    __metadata("design:type", String)
], AdminLinkApplicationQuery.prototype, "status", void 0);
//# sourceMappingURL=link-application.dto.js.map