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
exports.AdminPostController = void 0;
const common_1 = require("@nestjs/common");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const admin_post_service_1 = require("./admin-post.service");
const save_post_dto_1 = require("./dto/save-post.dto");
const post_revisions_service_1 = require("./post-revisions.service");
const current_admin_decorator_1 = require("../../common/decorators/current-admin.decorator");
const post_batch_service_1 = require("./post-batch.service");
const batch_post_dto_1 = require("./dto/batch-post.dto");
const post_preview_service_1 = require("./post-preview.service");
const request_locale_decorator_1 = require("../../common/decorators/request-locale.decorator");
let AdminPostController = class AdminPostController {
    posts;
    revisions;
    batch;
    previews;
    constructor(posts, revisions, batch, previews) {
        this.posts = posts;
        this.revisions = revisions;
        this.batch = batch;
        this.previews = previews;
    }
    list(query) {
        return this.posts.list(query);
    }
    filters() {
        return this.posts.filters();
    }
    previewBatch(body, admin, locale) {
        return this.batch.preview(body, admin, locale);
    }
    recentBatches(admin) {
        return this.batch.recent(admin);
    }
    executeBatch(body, admin, locale) {
        return this.batch.executeBatch(body.ticket, body.acknowledgement, admin, locale);
    }
    batchResult(ticket, admin, locale) {
        return this.batch.get(ticket, admin, locale);
    }
    restore(id, query) {
        return this.posts.restore(id, query.revision);
    }
    previewLink(id) {
        return this.previews.issue(id);
    }
    detail(id) {
        return this.posts.detail(id);
    }
    create(body) {
        return this.posts.save(null, body);
    }
    update(id, body) {
        return this.posts.save(id, body);
    }
    archive(id, query) {
        return this.posts.archive(id, query.revision);
    }
    history(id, query, locale) {
        return this.revisions.list(id, query.page, locale);
    }
    restoreRevision(id, historical, body) {
        return this.posts.restoreRevision(id, historical, body.revision);
    }
    historyDetail(id, revision, locale) {
        return this.revisions.detail(id, revision, locale);
    }
};
exports.AdminPostController = AdminPostController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [save_post_dto_1.QueryAdminPostsDto]),
    __metadata("design:returntype", void 0)
], AdminPostController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('filters'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminPostController.prototype, "filters", null);
__decorate([
    (0, common_1.Post)('batch/preview'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_admin_decorator_1.CurrentAdmin)()),
    __param(2, (0, request_locale_decorator_1.RequestLocale)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [batch_post_dto_1.PreviewPostBatchDto, Object, String]),
    __metadata("design:returntype", void 0)
], AdminPostController.prototype, "previewBatch", null);
__decorate([
    (0, common_1.Get)('batch'),
    __param(0, (0, current_admin_decorator_1.CurrentAdmin)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AdminPostController.prototype, "recentBatches", null);
__decorate([
    (0, common_1.Post)('batch/execute'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_admin_decorator_1.CurrentAdmin)()),
    __param(2, (0, request_locale_decorator_1.RequestLocale)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [batch_post_dto_1.ExecutePostBatchDto, Object, String]),
    __metadata("design:returntype", void 0)
], AdminPostController.prototype, "executeBatch", null);
__decorate([
    (0, common_1.Get)('batch/:ticket'),
    __param(0, (0, common_1.Param)('ticket', new common_1.ParseUUIDPipe({ version: '4' }))),
    __param(1, (0, current_admin_decorator_1.CurrentAdmin)()),
    __param(2, (0, request_locale_decorator_1.RequestLocale)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, String]),
    __metadata("design:returntype", void 0)
], AdminPostController.prototype, "batchResult", null);
__decorate([
    (0, common_1.Post)(':id/restore'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, save_post_dto_1.ExpectedPostRevisionDto]),
    __metadata("design:returntype", void 0)
], AdminPostController.prototype, "restore", null);
__decorate([
    (0, common_1.Post)(':id/preview-link'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], AdminPostController.prototype, "previewLink", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], AdminPostController.prototype, "detail", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [save_post_dto_1.SavePostDto]),
    __metadata("design:returntype", void 0)
], AdminPostController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, save_post_dto_1.SavePostDto]),
    __metadata("design:returntype", void 0)
], AdminPostController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, save_post_dto_1.ExpectedPostRevisionDto]),
    __metadata("design:returntype", void 0)
], AdminPostController.prototype, "archive", null);
__decorate([
    (0, common_1.Get)(':id/revisions'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, request_locale_decorator_1.RequestLocale)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, save_post_dto_1.QueryAdminPostsDto, String]),
    __metadata("design:returntype", void 0)
], AdminPostController.prototype, "history", null);
__decorate([
    (0, common_1.Post)(':id/revisions/:historical/restore'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Param)('historical', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, save_post_dto_1.ExpectedPostRevisionDto]),
    __metadata("design:returntype", void 0)
], AdminPostController.prototype, "restoreRevision", null);
__decorate([
    (0, common_1.Get)(':id/revisions/:revision'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Param)('revision', common_1.ParseIntPipe)),
    __param(2, (0, request_locale_decorator_1.RequestLocale)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, String]),
    __metadata("design:returntype", void 0)
], AdminPostController.prototype, "historyDetail", null);
exports.AdminPostController = AdminPostController = __decorate([
    (0, common_1.Controller)('admin/posts'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [admin_post_service_1.AdminPostService,
        post_revisions_service_1.PostRevisionsService,
        post_batch_service_1.PostBatchService,
        post_preview_service_1.PostPreviewService])
], AdminPostController);
//# sourceMappingURL=admin-post.controller.js.map