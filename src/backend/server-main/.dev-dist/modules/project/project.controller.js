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
exports.AdminProjectController = exports.ProjectController = void 0;
const common_1 = require("@nestjs/common");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const project_service_1 = require("./project.service");
const project_dto_1 = require("./project.dto");
let ProjectController = class ProjectController {
    projects;
    constructor(projects) {
        this.projects = projects;
    }
    list(query) {
        return this.projects.list(query);
    }
    metadata() {
        return this.projects.metadata();
    }
    detail(id) {
        return this.projects.detail(id);
    }
};
exports.ProjectController = ProjectController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [project_dto_1.ProjectQuery]),
    __metadata("design:returntype", void 0)
], ProjectController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('metadata'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ProjectController.prototype, "metadata", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ProjectController.prototype, "detail", null);
exports.ProjectController = ProjectController = __decorate([
    (0, common_1.Controller)('projects'),
    __metadata("design:paramtypes", [project_service_1.ProjectService])
], ProjectController);
let AdminProjectController = class AdminProjectController {
    projects;
    constructor(projects) {
        this.projects = projects;
    }
    list(query) {
        return this.projects.list(query, true);
    }
    submission(requestId) {
        return this.projects.submission(requestId);
    }
    detail(id) {
        return this.projects.detail(id, true);
    }
    create(body) {
        return this.projects.save(null, body);
    }
    update(id, body) {
        return this.projects.save(id, body);
    }
    remove(id, query) {
        return this.projects.remove(id, query.revision);
    }
};
exports.AdminProjectController = AdminProjectController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [project_dto_1.AdminProjectQuery]),
    __metadata("design:returntype", void 0)
], AdminProjectController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('submissions/:requestId'),
    __param(0, (0, common_1.Param)('requestId', new common_1.ParseUUIDPipe({ version: '4' }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminProjectController.prototype, "submission", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], AdminProjectController.prototype, "detail", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [project_dto_1.SaveProjectDto]),
    __metadata("design:returntype", void 0)
], AdminProjectController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, project_dto_1.SaveProjectDto]),
    __metadata("design:returntype", void 0)
], AdminProjectController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, project_dto_1.ProjectRevisionDto]),
    __metadata("design:returntype", void 0)
], AdminProjectController.prototype, "remove", null);
exports.AdminProjectController = AdminProjectController = __decorate([
    (0, common_1.Controller)('admin/projects'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [project_service_1.ProjectService])
], AdminProjectController);
//# sourceMappingURL=project.controller.js.map