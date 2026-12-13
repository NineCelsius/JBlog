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
exports.ProjectRevisionDto = exports.SaveProjectDto = exports.ProjectLinkDto = exports.ProjectTagDto = exports.AdminProjectQuery = exports.ProjectQuery = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const project_entity_1 = require("../../entities/project.entity");
const max_utf16_length_1 = require("../../common/validators/max-utf16-length");
const number_from_string_1 = require("../../common/transforms/number-from-string");
const content_relations_dto_1 = require("../content-relations/content-relations.dto");
const provided = (_object, value) => value !== undefined;
const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);
class ProjectQuery {
    page = 1;
    pageSize = 12;
    q;
    progress;
    tag;
}
exports.ProjectQuery = ProjectQuery;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Number)
], ProjectQuery.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(48),
    __metadata("design:type", Number)
], ProjectQuery.prototype, "pageSize", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], ProjectQuery.prototype, "q", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(project_entity_1.PROJECT_PROGRESS),
    __metadata("design:type", String)
], ProjectQuery.prototype, "progress", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(40),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], ProjectQuery.prototype, "tag", void 0);
class AdminProjectQuery extends ProjectQuery {
    status;
}
exports.AdminProjectQuery = AdminProjectQuery;
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(['all', ...project_entity_1.PROJECT_STATUSES]),
    __metadata("design:type", String)
], AdminProjectQuery.prototype, "status", void 0);
class ProjectTagDto {
    label;
    color;
}
exports.ProjectTagDto = ProjectTagDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, max_utf16_length_1.MaxUtf16Length)(40),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], ProjectTagDto.prototype, "label", void 0);
__decorate([
    (0, class_validator_1.IsIn)(project_entity_1.PROJECT_TAG_COLORS),
    __metadata("design:type", Object)
], ProjectTagDto.prototype, "color", void 0);
class ProjectLinkDto {
    kind;
    href;
}
exports.ProjectLinkDto = ProjectLinkDto;
__decorate([
    (0, class_validator_1.IsIn)(project_entity_1.PROJECT_LINK_KINDS),
    __metadata("design:type", Object)
], ProjectLinkDto.prototype, "kind", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(2048),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], ProjectLinkDto.prototype, "href", void 0);
class SaveProjectDto {
    relatedContent;
    requestId;
    revision;
    title;
    description;
    coverMediaId;
    tags;
    links;
    progress;
    status;
    sortOrder;
}
exports.SaveProjectDto = SaveProjectDto;
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(12),
    (0, class_validator_1.IsObject)({ each: true }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => content_relations_dto_1.ContentRelationDto),
    __metadata("design:type", Array)
], SaveProjectDto.prototype, "relatedContent", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsUUID)('4'),
    __metadata("design:type", String)
], SaveProjectDto.prototype, "requestId", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], SaveProjectDto.prototype, "revision", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, max_utf16_length_1.MaxUtf16Length)(160),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SaveProjectDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(5000),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SaveProjectDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined && value !== null),
    (0, class_validator_1.IsUUID)('4'),
    __metadata("design:type", Object)
], SaveProjectDto.prototype, "coverMediaId", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(20),
    (0, class_validator_1.IsObject)({ each: true }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => ProjectTagDto),
    __metadata("design:type", Array)
], SaveProjectDto.prototype, "tags", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(4),
    (0, class_validator_1.IsObject)({ each: true }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => ProjectLinkDto),
    __metadata("design:type", Array)
], SaveProjectDto.prototype, "links", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(project_entity_1.PROJECT_PROGRESS),
    __metadata("design:type", String)
], SaveProjectDto.prototype, "progress", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(project_entity_1.PROJECT_STATUSES),
    __metadata("design:type", String)
], SaveProjectDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(-1000000),
    (0, class_validator_1.Max)(1000000),
    __metadata("design:type", Number)
], SaveProjectDto.prototype, "sortOrder", void 0);
class ProjectRevisionDto {
    revision;
}
exports.ProjectRevisionDto = ProjectRevisionDto;
__decorate([
    (0, class_transformer_1.Transform)(number_from_string_1.numberFromString),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], ProjectRevisionDto.prototype, "revision", void 0);
//# sourceMappingURL=project.dto.js.map