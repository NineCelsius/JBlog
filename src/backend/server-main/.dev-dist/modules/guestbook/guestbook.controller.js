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
exports.GuestbookController = void 0;
const common_1 = require("@nestjs/common");
const content_write_context_guard_1 = require("../../common/guards/content-write-context.guard");
const visitor_id_decorator_1 = require("../../common/decorators/visitor-id.decorator");
const visitor_submission_1 = require("../../common/validation/visitor-submission");
const guestbook_dto_1 = require("./guestbook.dto");
const guestbook_read_service_1 = require("./guestbook-read.service");
const guestbook_write_service_1 = require("./guestbook-write.service");
const request_locale_decorator_1 = require("../../common/decorators/request-locale.decorator");
let GuestbookController = class GuestbookController {
    read;
    write;
    constructor(read, write) {
        this.read = read;
        this.write = write;
    }
    list(query, visitor) {
        return this.read.list(query, visitor);
    }
    metadata(visitor, locale) {
        return this.read.metadata(visitor, locale);
    }
    detail(id, visitor) {
        return this.read.detail(id, visitor);
    }
    create(body, visitor, request) {
        const submission = (0, visitor_submission_1.validateVisitorSubmission)(body);
        return this.write.create(submission, visitor, undefined, this.write.clientContext(request));
    }
    reaction(id, body, visitor) {
        return this.write.react(id, visitor, body);
    }
};
exports.GuestbookController = GuestbookController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, visitor_id_decorator_1.VisitorIdHash)({ optional: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [guestbook_dto_1.QueryGuestbookDto, String]),
    __metadata("design:returntype", void 0)
], GuestbookController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('metadata'),
    __param(0, (0, visitor_id_decorator_1.VisitorIdHash)({ optional: true })),
    __param(1, (0, request_locale_decorator_1.RequestLocale)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], GuestbookController.prototype, "metadata", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, visitor_id_decorator_1.VisitorIdHash)({ optional: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", void 0)
], GuestbookController.prototype, "detail", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(content_write_context_guard_1.ContentWriteContextGuard),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, visitor_id_decorator_1.VisitorIdHash)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [guestbook_dto_1.CreateGuestbookDto, String, Object]),
    __metadata("design:returntype", void 0)
], GuestbookController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id/reactions'),
    (0, common_1.UseGuards)(content_write_context_guard_1.ContentWriteContextGuard),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, visitor_id_decorator_1.VisitorIdHash)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, guestbook_dto_1.SetGuestbookReactionDto, String]),
    __metadata("design:returntype", void 0)
], GuestbookController.prototype, "reaction", null);
exports.GuestbookController = GuestbookController = __decorate([
    (0, common_1.Controller)('guestbook'),
    __metadata("design:paramtypes", [guestbook_read_service_1.GuestbookReadService,
        guestbook_write_service_1.GuestbookWriteService])
], GuestbookController);
//# sourceMappingURL=guestbook.controller.js.map