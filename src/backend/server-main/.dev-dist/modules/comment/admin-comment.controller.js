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
exports.AdminCommentController = exports.AdminReplyDto = exports.BatchCommentModerationDto = exports.BatchCommentDeleteDto = exports.CommentSelectionDto = exports.COMMENT_BATCH_LIMIT = exports.SaveCommentPolicyDto = exports.ModerateCommentDto = exports.DeleteAdminCommentDto = void 0;
const common_1 = require("@nestjs/common");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const number_from_string_1 = require("../../common/transforms/number-from-string");
const current_admin_decorator_1 = require("../../common/decorators/current-admin.decorator");
const admin_comment_service_1 = require("./admin-comment.service");
const comment_moderation_service_1 = require("./comment-moderation.service");
const comment_entity_1 = require("../../entities/comment.entity");
class QueryAdminCommentsDto {
    page = 1;
    pageSize = 20;
    postId;
    search;
    unanswered;
    status;
    from;
    to;
}
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], QueryAdminCommentsDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], QueryAdminCommentsDto.prototype, "pageSize", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryAdminCommentsDto.prototype, "postId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAdminCommentsDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['true']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAdminCommentsDto.prototype, "unanswered", void 0);
__decorate([
    (0, class_validator_1.IsIn)(comment_entity_1.COMMENT_STATUSES),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAdminCommentsDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsDateString)({ strict: true }),
    (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAdminCommentsDto.prototype, "from", void 0);
__decorate([
    (0, class_validator_1.IsDateString)({ strict: true }),
    (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAdminCommentsDto.prototype, "to", void 0);
class DeleteAdminCommentDto {
    expectedFingerprint;
    expectedTotal;
}
exports.DeleteAdminCommentDto = DeleteAdminCommentDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[a-f0-9]{64}$/),
    __metadata("design:type", String)
], DeleteAdminCommentDto.prototype, "expectedFingerprint", void 0);
__decorate([
    (0, class_transformer_1.Transform)(number_from_string_1.numberFromString),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], DeleteAdminCommentDto.prototype, "expectedTotal", void 0);
class ModerateCommentDto {
    status;
    revision;
    expectedFingerprint;
}
exports.ModerateCommentDto = ModerateCommentDto;
__decorate([
    (0, class_validator_1.IsIn)(comment_entity_1.COMMENT_STATUSES),
    __metadata("design:type", String)
], ModerateCommentDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], ModerateCommentDto.prototype, "revision", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[a-f0-9]{64}$/),
    __metadata("design:type", String)
], ModerateCommentDto.prototype, "expectedFingerprint", void 0);
class SaveCommentPolicyDto {
    requireApproval;
    revision;
}
exports.SaveCommentPolicyDto = SaveCommentPolicyDto;
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SaveCommentPolicyDto.prototype, "requireApproval", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], SaveCommentPolicyDto.prototype, "revision", void 0);
exports.COMMENT_BATCH_LIMIT = 100;
class CommentSelectionDto {
    id;
    revision;
}
exports.CommentSelectionDto = CommentSelectionDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], CommentSelectionDto.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CommentSelectionDto.prototype, "revision", void 0);
class BatchCommentDeleteDto {
    items;
}
exports.BatchCommentDeleteDto = BatchCommentDeleteDto;
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ArrayMaxSize)(exports.COMMENT_BATCH_LIMIT),
    (0, class_validator_1.ArrayUnique)((item) => item?.id),
    (0, class_validator_1.IsObject)({ each: true }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => CommentSelectionDto),
    __metadata("design:type", Array)
], BatchCommentDeleteDto.prototype, "items", void 0);
class BatchCommentModerationDto extends BatchCommentDeleteDto {
    status;
}
exports.BatchCommentModerationDto = BatchCommentModerationDto;
__decorate([
    (0, class_validator_1.IsIn)(comment_entity_1.COMMENT_STATUSES),
    __metadata("design:type", String)
], BatchCommentModerationDto.prototype, "status", void 0);
class AdminReplyDto {
    content;
}
exports.AdminReplyDto = AdminReplyDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], AdminReplyDto.prototype, "content", void 0);
let AdminCommentController = class AdminCommentController {
    comments;
    moderation;
    constructor(comments, moderation) {
        this.comments = comments;
        this.moderation = moderation;
    }
    policy() {
        return this.moderation.policy();
    }
    savePolicy(body) {
        return this.moderation.savePolicy(body);
    }
    batchModerate(body) {
        return this.comments.batchModerate(body.status, body.items);
    }
    batchRemove(body) {
        return this.comments.batchRemove(body.items);
    }
    moderate(id, body) {
        return this.moderation.change(id, body);
    }
    list(query) {
        return this.comments.list(query);
    }
    articles() {
        return this.comments.articles();
    }
    context(id, query) {
        return this.comments.context(id, query.page);
    }
    remove(id, query) {
        return this.comments.remove(id, query.expectedTotal, query.expectedFingerprint);
    }
    reply(id, body, admin) {
        return this.comments.reply(id, body.content, admin);
    }
};
exports.AdminCommentController = AdminCommentController;
__decorate([
    (0, common_1.Get)('policy'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminCommentController.prototype, "policy", null);
__decorate([
    (0, common_1.Patch)('policy'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SaveCommentPolicyDto]),
    __metadata("design:returntype", void 0)
], AdminCommentController.prototype, "savePolicy", null);
__decorate([
    (0, common_1.Post)('batch/moderation'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BatchCommentModerationDto]),
    __metadata("design:returntype", void 0)
], AdminCommentController.prototype, "batchModerate", null);
__decorate([
    (0, common_1.Post)('batch/delete'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BatchCommentDeleteDto]),
    __metadata("design:returntype", void 0)
], AdminCommentController.prototype, "batchRemove", null);
__decorate([
    (0, common_1.Post)(':id/moderation'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, ModerateCommentDto]),
    __metadata("design:returntype", void 0)
], AdminCommentController.prototype, "moderate", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [QueryAdminCommentsDto]),
    __metadata("design:returntype", void 0)
], AdminCommentController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('articles'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminCommentController.prototype, "articles", null);
__decorate([
    (0, common_1.Get)(':id/context'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, QueryAdminCommentsDto]),
    __metadata("design:returntype", void 0)
], AdminCommentController.prototype, "context", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, DeleteAdminCommentDto]),
    __metadata("design:returntype", void 0)
], AdminCommentController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)(':id/reply'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_admin_decorator_1.CurrentAdmin)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, AdminReplyDto, Object]),
    __metadata("design:returntype", void 0)
], AdminCommentController.prototype, "reply", null);
exports.AdminCommentController = AdminCommentController = __decorate([
    (0, common_1.Controller)('admin/comments'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [admin_comment_service_1.AdminCommentService,
        comment_moderation_service_1.CommentModerationService])
], AdminCommentController);
//# sourceMappingURL=admin-comment.controller.js.map