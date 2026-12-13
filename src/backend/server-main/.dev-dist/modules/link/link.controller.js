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
exports.AdminLinkController = exports.LinkController = void 0;
const common_1 = require("@nestjs/common");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const link_service_1 = require("./link.service");
const link_dto_1 = require("./link.dto");
let LinkController = class LinkController {
    links;
    constructor(links) {
        this.links = links;
    }
    list(query) {
        return this.links.list(query);
    }
    metadata() {
        return this.links.metadata();
    }
    detail(id) {
        return this.links.detail(id);
    }
};
exports.LinkController = LinkController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [link_dto_1.LinkQuery]),
    __metadata("design:returntype", void 0)
], LinkController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('metadata'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], LinkController.prototype, "metadata", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], LinkController.prototype, "detail", null);
exports.LinkController = LinkController = __decorate([
    (0, common_1.Controller)('links'),
    __metadata("design:paramtypes", [link_service_1.LinkService])
], LinkController);
let AdminLinkController = class AdminLinkController {
    links;
    constructor(links) {
        this.links = links;
    }
    list(query) {
        return this.links.list(query, true);
    }
    settings() {
        return this.links.settings();
    }
    saveSettings(body) {
        return this.links.saveSettings(body);
    }
    submission(requestId) {
        return this.links.submission(requestId);
    }
    detail(id) {
        return this.links.detail(id, true);
    }
    create(body) {
        return this.links.save(null, body);
    }
    update(id, body) {
        return this.links.save(id, body);
    }
    remove(id, query) {
        return this.links.remove(id, query.revision);
    }
};
exports.AdminLinkController = AdminLinkController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [link_dto_1.AdminLinkQuery]),
    __metadata("design:returntype", void 0)
], AdminLinkController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('settings'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminLinkController.prototype, "settings", null);
__decorate([
    (0, common_1.Patch)('settings'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [link_dto_1.SaveLinkSettingsDto]),
    __metadata("design:returntype", void 0)
], AdminLinkController.prototype, "saveSettings", null);
__decorate([
    (0, common_1.Get)('submissions/:requestId'),
    __param(0, (0, common_1.Param)('requestId', new common_1.ParseUUIDPipe({ version: '4' }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminLinkController.prototype, "submission", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], AdminLinkController.prototype, "detail", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [link_dto_1.SaveLinkDto]),
    __metadata("design:returntype", void 0)
], AdminLinkController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, link_dto_1.SaveLinkDto]),
    __metadata("design:returntype", void 0)
], AdminLinkController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, link_dto_1.LinkRevisionDto]),
    __metadata("design:returntype", void 0)
], AdminLinkController.prototype, "remove", null);
exports.AdminLinkController = AdminLinkController = __decorate([
    (0, common_1.Controller)('admin/links'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [link_service_1.LinkService])
], AdminLinkController);
//# sourceMappingURL=link.controller.js.map