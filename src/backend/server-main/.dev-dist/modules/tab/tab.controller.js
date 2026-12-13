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
exports.AdminTabController = exports.TabController = void 0;
const common_1 = require("@nestjs/common");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const tab_dto_1 = require("./dto/tab.dto");
const tab_service_1 = require("./tab.service");
let TabController = class TabController {
    service;
    constructor(service) {
        this.service = service;
    }
    list() {
        return this.service.list();
    }
};
exports.TabController = TabController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TabController.prototype, "list", null);
exports.TabController = TabController = __decorate([
    (0, common_1.Controller)('tabs'),
    __metadata("design:paramtypes", [tab_service_1.TabService])
], TabController);
let AdminTabController = class AdminTabController {
    service;
    constructor(service) {
        this.service = service;
    }
    createCategory(dto) {
        return this.service.createCategory(dto);
    }
    reorderCategories(dto) {
        return this.service.reorderCategories(dto);
    }
    updateCategory(id, dto) {
        return this.service.updateCategory(id, dto);
    }
    removeCategory(id) {
        return this.service.removeCategory(id);
    }
    createBookmark(dto) {
        return this.service.createBookmark(dto);
    }
    reorderBookmarks(dto) {
        return this.service.reorderBookmarks(dto);
    }
    updateBookmark(id, dto) {
        return this.service.updateBookmark(id, dto);
    }
    removeBookmark(id) {
        return this.service.removeBookmark(id);
    }
    importBulk(dto) {
        return this.service.importBulk(dto);
    }
};
exports.AdminTabController = AdminTabController;
__decorate([
    (0, common_1.Post)('categories'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tab_dto_1.CreateTabCategoryDto]),
    __metadata("design:returntype", void 0)
], AdminTabController.prototype, "createCategory", null);
__decorate([
    (0, common_1.Patch)('categories/order'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tab_dto_1.ReorderTabCategoriesDto]),
    __metadata("design:returntype", void 0)
], AdminTabController.prototype, "reorderCategories", null);
__decorate([
    (0, common_1.Patch)('categories/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, tab_dto_1.UpdateTabCategoryDto]),
    __metadata("design:returntype", void 0)
], AdminTabController.prototype, "updateCategory", null);
__decorate([
    (0, common_1.Delete)('categories/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminTabController.prototype, "removeCategory", null);
__decorate([
    (0, common_1.Post)('bookmarks'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tab_dto_1.CreateTabBookmarkDto]),
    __metadata("design:returntype", void 0)
], AdminTabController.prototype, "createBookmark", null);
__decorate([
    (0, common_1.Patch)('bookmarks/order'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tab_dto_1.ReorderTabBookmarksDto]),
    __metadata("design:returntype", void 0)
], AdminTabController.prototype, "reorderBookmarks", null);
__decorate([
    (0, common_1.Patch)('bookmarks/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, tab_dto_1.UpdateTabBookmarkDto]),
    __metadata("design:returntype", void 0)
], AdminTabController.prototype, "updateBookmark", null);
__decorate([
    (0, common_1.Delete)('bookmarks/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminTabController.prototype, "removeBookmark", null);
__decorate([
    (0, common_1.Post)('import'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tab_dto_1.ImportTabDto]),
    __metadata("design:returntype", void 0)
], AdminTabController.prototype, "importBulk", null);
exports.AdminTabController = AdminTabController = __decorate([
    (0, common_1.Controller)('admin/tabs'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [tab_service_1.TabService])
], AdminTabController);
//# sourceMappingURL=tab.controller.js.map