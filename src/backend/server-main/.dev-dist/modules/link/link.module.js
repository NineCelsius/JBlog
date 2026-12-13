"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LinkModule = void 0;
const common_1 = require("@nestjs/common");
const auth_module_1 = require("../auth/auth.module");
const content_write_context_guard_1 = require("../../common/guards/content-write-context.guard");
const link_controller_1 = require("./link.controller");
const link_application_controller_1 = require("./link-application.controller");
const link_application_service_1 = require("./link-application.service");
const link_service_1 = require("./link.service");
let LinkModule = class LinkModule {
};
exports.LinkModule = LinkModule;
exports.LinkModule = LinkModule = __decorate([
    (0, common_1.Module)({
        imports: [auth_module_1.AuthModule],
        controllers: [link_application_controller_1.LinkApplicationController, link_application_controller_1.AdminLinkApplicationController, link_controller_1.LinkController, link_controller_1.AdminLinkController],
        providers: [link_service_1.LinkService, link_application_service_1.LinkApplicationService, content_write_context_guard_1.ContentWriteContextGuard],
    })
], LinkModule);
//# sourceMappingURL=link.module.js.map