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
exports.MomentController = void 0;
const common_1 = require("@nestjs/common");
const visitor_id_decorator_1 = require("../../common/decorators/visitor-id.decorator");
const visitor_submission_1 = require("../../common/validation/visitor-submission");
const moment_dto_1 = require("./moment.dto");
const moment_read_service_1 = require("./moment-read.service");
const moment_interaction_service_1 = require("./moment-interaction.service");
let MomentController = class MomentController {
    read;
    interactions;
    constructor(read, interactions) {
        this.read = read;
        this.interactions = interactions;
    }
    list(query, visitor) {
        return this.read.list(query, visitor);
    }
    overview() {
        return this.read.overview();
    }
    detail(id, visitor) {
        return this.read.detail(id, visitor);
    }
    comments(id, query, visitor) {
        return this.read.comments(id, query, visitor);
    }
    navigation(id) {
        return this.read.navigation(id);
    }
    comment(id, body, visitor) {
        return this.interactions.comment(id, (0, visitor_submission_1.validateVisitorSubmission)(body), visitor);
    }
    like(id, body, visitor) {
        return this.interactions.setLike(id, visitor, body.liked);
    }
    reaction(id, body, visitor) {
        return this.interactions.react(id, visitor, body);
    }
};
exports.MomentController = MomentController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, visitor_id_decorator_1.VisitorIdHash)({ optional: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [moment_dto_1.QueryMomentsDto, String]),
    __metadata("design:returntype", void 0)
], MomentController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('overview'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MomentController.prototype, "overview", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, visitor_id_decorator_1.VisitorIdHash)({ optional: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], MomentController.prototype, "detail", null);
__decorate([
    (0, common_1.Get)(':id/comments'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, visitor_id_decorator_1.VisitorIdHash)({ optional: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, moment_dto_1.MomentPageQuery, String]),
    __metadata("design:returntype", void 0)
], MomentController.prototype, "comments", null);
__decorate([
    (0, common_1.Get)(':id/navigation'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MomentController.prototype, "navigation", null);
__decorate([
    (0, common_1.Post)(':id/comments'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, visitor_id_decorator_1.VisitorIdHash)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, moment_dto_1.CreateMomentCommentDto, String]),
    __metadata("design:returntype", void 0)
], MomentController.prototype, "comment", null);
__decorate([
    (0, common_1.Put)(':id/like'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, visitor_id_decorator_1.VisitorIdHash)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, moment_dto_1.SetMomentLikeDto, String]),
    __metadata("design:returntype", void 0)
], MomentController.prototype, "like", null);
__decorate([
    (0, common_1.Put)(':id/reactions'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, visitor_id_decorator_1.VisitorIdHash)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, moment_dto_1.SetMomentReactionDto, String]),
    __metadata("design:returntype", void 0)
], MomentController.prototype, "reaction", null);
exports.MomentController = MomentController = __decorate([
    (0, common_1.Controller)('moments'),
    __metadata("design:paramtypes", [moment_read_service_1.MomentReadService,
        moment_interaction_service_1.MomentInteractionService])
], MomentController);
//# sourceMappingURL=moment.controller.js.map