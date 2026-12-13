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
exports.AdminGuestbookController = exports.BatchGuestbookModerationDto = exports.BatchGuestbookDeleteDto = exports.GuestbookSelectionDto = exports.GUESTBOOK_BATCH_LIMIT = void 0;
const common_1 = require("@nestjs/common");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const current_admin_decorator_1 = require("../../common/decorators/current-admin.decorator");
const guestbook_message_entity_1 = require("../../entities/guestbook-message.entity");
const guestbook_read_service_1 = require("./guestbook-read.service");
const guestbook_write_service_1 = require("./guestbook-write.service");
const admin_guestbook_batch_service_1 = require("./admin-guestbook-batch.service");
const guestbook_dto_1 = require("./guestbook.dto");
exports.GUESTBOOK_BATCH_LIMIT = 100;
class GuestbookSelectionDto {
    id;
    revision;
}
exports.GuestbookSelectionDto = GuestbookSelectionDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], GuestbookSelectionDto.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], GuestbookSelectionDto.prototype, "revision", void 0);
class BatchGuestbookDeleteDto {
    items;
}
exports.BatchGuestbookDeleteDto = BatchGuestbookDeleteDto;
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ArrayMaxSize)(exports.GUESTBOOK_BATCH_LIMIT),
    (0, class_validator_1.ArrayUnique)((item) => item?.id),
    (0, class_validator_1.IsObject)({ each: true }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => GuestbookSelectionDto),
    __metadata("design:type", Array)
], BatchGuestbookDeleteDto.prototype, "items", void 0);
class BatchGuestbookModerationDto extends BatchGuestbookDeleteDto {
    status;
}
exports.BatchGuestbookModerationDto = BatchGuestbookModerationDto;
__decorate([
    (0, class_validator_1.IsIn)(guestbook_message_entity_1.GUESTBOOK_STATUSES),
    __metadata("design:type", String)
], BatchGuestbookModerationDto.prototype, "status", void 0);
let AdminGuestbookController = class AdminGuestbookController {
    read;
    write;
    batch;
    constructor(read, write, batch) {
        this.read = read;
        this.write = write;
        this.batch = batch;
    }
    list(query) {
        return this.read.adminList(query);
    }
    detail(id) {
        return this.read.detail(id, '', true);
    }
    create(body, admin, request) {
        return this.write.create(body, '', admin.id, this.write.clientContext(request));
    }
    batchModerate(body) {
        return this.batch.moderate(body.status, body.items);
    }
    batchRemove(body) {
        return this.batch.remove(body.items);
    }
    update(id, body) {
        return this.write.update(id, body);
    }
    remove(id, query) {
        return this.write.remove(id, query.revision);
    }
};
exports.AdminGuestbookController = AdminGuestbookController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [guestbook_dto_1.QueryAdminGuestbookDto]),
    __metadata("design:returntype", void 0)
], AdminGuestbookController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], AdminGuestbookController.prototype, "detail", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_admin_decorator_1.CurrentAdmin)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [guestbook_dto_1.GuestbookBodyDto, Object, Object]),
    __metadata("design:returntype", void 0)
], AdminGuestbookController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)('batch'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BatchGuestbookModerationDto]),
    __metadata("design:returntype", void 0)
], AdminGuestbookController.prototype, "batchModerate", null);
__decorate([
    (0, common_1.Delete)('batch'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BatchGuestbookDeleteDto]),
    __metadata("design:returntype", void 0)
], AdminGuestbookController.prototype, "batchRemove", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, guestbook_dto_1.UpdateGuestbookDto]),
    __metadata("design:returntype", void 0)
], AdminGuestbookController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, guestbook_dto_1.DeleteGuestbookDto]),
    __metadata("design:returntype", void 0)
], AdminGuestbookController.prototype, "remove", null);
exports.AdminGuestbookController = AdminGuestbookController = __decorate([
    (0, common_1.Controller)('admin/guestbook'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [guestbook_read_service_1.GuestbookReadService,
        guestbook_write_service_1.GuestbookWriteService,
        admin_guestbook_batch_service_1.AdminGuestbookBatchService])
], AdminGuestbookController);
//# sourceMappingURL=admin-guestbook.controller.js.map