"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GuestbookModule = void 0;
const common_1 = require("@nestjs/common");
const guestbook_read_service_1 = require("./guestbook-read.service");
const guestbook_write_service_1 = require("./guestbook-write.service");
const guestbook_controller_1 = require("./guestbook.controller");
const admin_guestbook_controller_1 = require("./admin-guestbook.controller");
const admin_guestbook_batch_service_1 = require("./admin-guestbook-batch.service");
const content_write_context_guard_1 = require("../../common/guards/content-write-context.guard");
let GuestbookModule = class GuestbookModule {
};
exports.GuestbookModule = GuestbookModule;
exports.GuestbookModule = GuestbookModule = __decorate([
    (0, common_1.Module)({
        controllers: [guestbook_controller_1.GuestbookController, admin_guestbook_controller_1.AdminGuestbookController],
        providers: [guestbook_read_service_1.GuestbookReadService, guestbook_write_service_1.GuestbookWriteService, admin_guestbook_batch_service_1.AdminGuestbookBatchService, content_write_context_guard_1.ContentWriteContextGuard],
        exports: [guestbook_read_service_1.GuestbookReadService, guestbook_write_service_1.GuestbookWriteService],
    })
], GuestbookModule);
//# sourceMappingURL=guestbook.module.js.map