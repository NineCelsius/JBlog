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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminFlashController = exports.SaveFlashDto = void 0;
const common_1 = require("@nestjs/common");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const visitor_id_decorator_1 = require("../../common/decorators/visitor-id.decorator");
const flash_note_entity_1 = require("../../entities/flash-note.entity");
const admin_flash_service_1 = require("./admin-flash.service");
const admin_flash_comment_service_1 = require("./admin-flash-comment.service");
const moderate_flash_comment_dto_1 = require("./dto/moderate-flash-comment.dto");
class SaveFlashDto {
    content;
    tags;
    images;
    type;
    isPinned;
    isArchived;
    isDraft;
}
exports.SaveFlashDto = SaveFlashDto;
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(50000),
    (0, class_transformer_1.Transform)(({ value }) => (typeof value === 'string' ? value.trim() : value)),
    __metadata("design:type", String)
], SaveFlashDto.prototype, "content", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(20),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.MaxLength)(64, { each: true }),
    __metadata("design:type", Array)
], SaveFlashDto.prototype, "tags", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(9),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.MaxLength)(2048, { each: true }),
    __metadata("design:type", Array)
], SaveFlashDto.prototype, "images", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsIn)(flash_note_entity_1.FLASH_TYPES),
    __metadata("design:type", String)
], SaveFlashDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SaveFlashDto.prototype, "isPinned", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SaveFlashDto.prototype, "isArchived", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SaveFlashDto.prototype, "isDraft", void 0);
class QueryAdminFlashesDto {
    status;
    page = 1;
    pageSize = 100;
    archived = false;
    search;
}
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['all', 'draft', 'published', 'archived']),
    __metadata("design:type", String)
], QueryAdminFlashesDto.prototype, "status", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], QueryAdminFlashesDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], QueryAdminFlashesDto.prototype, "pageSize", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (value === 'true' ? true : value === 'false' ? false : value)),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], QueryAdminFlashesDto.prototype, "archived", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", String)
], QueryAdminFlashesDto.prototype, "search", void 0);
let AdminFlashController = class AdminFlashController {
    flashes;
    comments;
    constructor(flashes, comments) {
        this.flashes = flashes;
        this.comments = comments;
    }
    listComments(query) {
        return this.comments.list(query);
    }
    batchModerateComments(body) {
        return this.comments.batchModerate(body.status, body.items);
    }
    batchRemoveComments(body) {
        return this.comments.batchRemove(body.items);
    }
    list(query, visitor) {
        return this.flashes.list(query, visitor);
    }
    create(body) {
        return this.flashes.save(null, body);
    }
    detail(id) {
        return this.flashes.detail(id);
    }
    update(id, body) {
        return this.flashes.save(id, body);
    }
    remove(id) {
        return this.flashes.remove(id);
    }
    moderateComment(id, commentId, body) {
        return this.comments.moderate(id, commentId, body.status, body.expectedStatus);
    }
    removeComment(id, commentId) {
        return this.flashes.removeComment(id, commentId);
    }
};
exports.AdminFlashController = AdminFlashController;
__decorate([
    (0, common_1.Get)('comments'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [moderate_flash_comment_dto_1.QueryAdminFlashCommentsDto]),
    __metadata("design:returntype", void 0)
], AdminFlashController.prototype, "listComments", null);
__decorate([
    (0, common_1.Post)('comments/batch/moderation'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [moderate_flash_comment_dto_1.BatchFlashCommentModerationDto]),
    __metadata("design:returntype", void 0)
], AdminFlashController.prototype, "batchModerateComments", null);
__decorate([
    (0, common_1.Post)('comments/batch/delete'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [moderate_flash_comment_dto_1.BatchFlashCommentDeleteDto]),
    __metadata("design:returntype", void 0)
], AdminFlashController.prototype, "batchRemoveComments", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, visitor_id_decorator_1.VisitorIdHash)({ optional: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [QueryAdminFlashesDto, String]),
    __metadata("design:returntype", void 0)
], AdminFlashController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SaveFlashDto]),
    __metadata("design:returntype", void 0)
], AdminFlashController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminFlashController.prototype, "detail", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, SaveFlashDto]),
    __metadata("design:returntype", void 0)
], AdminFlashController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminFlashController.prototype, "remove", null);
__decorate([
    (0, common_1.Patch)(':id/comments/:commentId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('commentId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, moderate_flash_comment_dto_1.ModerateFlashCommentDto]),
    __metadata("design:returntype", void 0)
], AdminFlashController.prototype, "moderateComment", null);
__decorate([
    (0, common_1.Delete)(':id/comments/:commentId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('commentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], AdminFlashController.prototype, "removeComment", null);
exports.AdminFlashController = AdminFlashController = __decorate([
    (0, common_1.Controller)('admin/flashes'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [admin_flash_service_1.AdminFlashService,
        admin_flash_comment_service_1.AdminFlashCommentService])
], AdminFlashController);
//# sourceMappingURL=admin-flash.controller.js.map