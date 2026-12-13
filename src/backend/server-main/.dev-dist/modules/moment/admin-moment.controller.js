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
exports.AdminMomentController = void 0;
const common_1 = require("@nestjs/common");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const current_admin_decorator_1 = require("../../common/decorators/current-admin.decorator");
const visitor_id_decorator_1 = require("../../common/decorators/visitor-id.decorator");
const moment_dto_1 = require("./moment.dto");
const moment_read_service_1 = require("./moment-read.service");
const moment_write_service_1 = require("./moment-write.service");
const moment_interaction_service_1 = require("./moment-interaction.service");
let AdminMomentController = class AdminMomentController {
    read;
    write;
    interactions;
    constructor(read, write, interactions) {
        this.read = read;
        this.write = write;
        this.interactions = interactions;
    }
    list(query, visitor) {
        return this.read.list(query, visitor, true);
    }
    allComments(query) {
        return this.read.adminComments(query);
    }
    detail(id) {
        return this.read.detail(id, '', true);
    }
    submission(requestId) {
        return this.read.submission(requestId);
    }
    create(body) {
        return this.write.save(null, body);
    }
    update(id, body) {
        return this.write.save(id, body);
    }
    remove(id, query) {
        return this.write.remove(id, query.revision);
    }
    comments(id, query) {
        return this.read.comments(id, query, '', true);
    }
    commentLocation(id, commentId) {
        return this.read.commentLocation(id, commentId);
    }
    comment(id, body, admin) {
        return this.interactions.comment(id, body, '', admin.id);
    }
    moderate(id, commentId, body) {
        return this.interactions.moderate(id, commentId, body.status, body.expectedStatus);
    }
    removeComment(id, commentId) {
        return this.interactions.removeComment(id, commentId);
    }
};
exports.AdminMomentController = AdminMomentController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, visitor_id_decorator_1.VisitorIdHash)({ optional: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [moment_dto_1.QueryAdminMomentsDto, String]),
    __metadata("design:returntype", void 0)
], AdminMomentController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('comments'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [moment_dto_1.QueryAdminMomentCommentsDto]),
    __metadata("design:returntype", void 0)
], AdminMomentController.prototype, "allComments", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminMomentController.prototype, "detail", null);
__decorate([
    (0, common_1.Get)('submissions/:requestId'),
    __param(0, (0, common_1.Param)('requestId', new common_1.ParseUUIDPipe({ version: '4' }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminMomentController.prototype, "submission", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [moment_dto_1.SaveMomentDto]),
    __metadata("design:returntype", void 0)
], AdminMomentController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, moment_dto_1.SaveMomentDto]),
    __metadata("design:returntype", void 0)
], AdminMomentController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, moment_dto_1.MomentRevisionDto]),
    __metadata("design:returntype", void 0)
], AdminMomentController.prototype, "remove", null);
__decorate([
    (0, common_1.Get)(':id/comments'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, moment_dto_1.MomentPageQuery]),
    __metadata("design:returntype", void 0)
], AdminMomentController.prototype, "comments", null);
__decorate([
    (0, common_1.Get)(':id/comments/:commentId/location'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('commentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], AdminMomentController.prototype, "commentLocation", null);
__decorate([
    (0, common_1.Post)(':id/comments'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_admin_decorator_1.CurrentAdmin)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, moment_dto_1.MomentCommentBody, Object]),
    __metadata("design:returntype", void 0)
], AdminMomentController.prototype, "comment", null);
__decorate([
    (0, common_1.Patch)(':id/comments/:commentId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('commentId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, moment_dto_1.ModerateMomentCommentDto]),
    __metadata("design:returntype", void 0)
], AdminMomentController.prototype, "moderate", null);
__decorate([
    (0, common_1.Delete)(':id/comments/:commentId'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('commentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], AdminMomentController.prototype, "removeComment", null);
exports.AdminMomentController = AdminMomentController = __decorate([
    (0, common_1.Controller)('admin/moments'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [moment_read_service_1.MomentReadService,
        moment_write_service_1.MomentWriteService,
        moment_interaction_service_1.MomentInteractionService])
], AdminMomentController);
//# sourceMappingURL=admin-moment.controller.js.map