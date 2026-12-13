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
exports.FlashController = void 0;
const common_1 = require("@nestjs/common");
const visitor_id_decorator_1 = require("../../common/decorators/visitor-id.decorator");
const visitor_submission_1 = require("../../common/validation/visitor-submission");
const create_flash_comment_dto_1 = require("./dto/create-flash-comment.dto");
const query_flash_dto_1 = require("./dto/query-flash.dto");
const flash_service_1 = require("./flash.service");
let FlashController = class FlashController {
    flashService;
    constructor(flashService) {
        this.flashService = flashService;
    }
    list(query, visitor) {
        return this.flashService.findMany(query, visitor);
    }
    search(query, visitor) {
        return this.flashService.search(query, visitor);
    }
    overview(visitor) {
        return this.flashService.overview(visitor);
    }
    detail(id, visitor) {
        return this.flashService.findOne(id, visitor);
    }
    toggleLike(id, visitorIdHash) {
        return this.flashService.toggleLike(id, visitorIdHash);
    }
    addComment(id, dto, visitorIdHash) {
        return this.flashService.addComment(id, (0, visitor_submission_1.validateVisitorSubmission)(dto), visitorIdHash);
    }
};
exports.FlashController = FlashController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, visitor_id_decorator_1.VisitorIdHash)({ optional: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_flash_dto_1.QueryFlashDto, String]),
    __metadata("design:returntype", Promise)
], FlashController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, visitor_id_decorator_1.VisitorIdHash)({ optional: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_flash_dto_1.SearchFlashDto, String]),
    __metadata("design:returntype", Promise)
], FlashController.prototype, "search", null);
__decorate([
    (0, common_1.Get)('overview'),
    (0, common_1.Header)('Cache-Control', 'private, no-store'),
    __param(0, (0, visitor_id_decorator_1.VisitorIdHash)({ optional: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FlashController.prototype, "overview", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, visitor_id_decorator_1.VisitorIdHash)({ optional: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], FlashController.prototype, "detail", null);
__decorate([
    (0, common_1.Post)(':id/like'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, visitor_id_decorator_1.VisitorIdHash)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], FlashController.prototype, "toggleLike", null);
__decorate([
    (0, common_1.Post)(':id/comments'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, visitor_id_decorator_1.VisitorIdHash)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_flash_comment_dto_1.CreateFlashCommentDto, String]),
    __metadata("design:returntype", Promise)
], FlashController.prototype, "addComment", null);
exports.FlashController = FlashController = __decorate([
    (0, common_1.Controller)('flashes'),
    __metadata("design:paramtypes", [flash_service_1.FlashService])
], FlashController);
//# sourceMappingURL=flash.controller.js.map