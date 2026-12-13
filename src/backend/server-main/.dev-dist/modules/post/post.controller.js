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
exports.PostController = void 0;
const common_1 = require("@nestjs/common");
const visitor_id_decorator_1 = require("../../common/decorators/visitor-id.decorator");
const query_post_dto_1 = require("./dto/query-post.dto");
const query_post_archive_dto_1 = require("./dto/query-post-archive.dto");
const query_post_navigation_dto_1 = require("./dto/query-post-navigation.dto");
const post_service_1 = require("./post.service");
const post_discovery_service_1 = require("./post-discovery.service");
const post_preview_service_1 = require("./post-preview.service");
let PostController = class PostController {
    postService;
    discovery;
    previews;
    constructor(postService, discovery, previews) {
        this.postService = postService;
        this.discovery = discovery;
        this.previews = previews;
    }
    list(query) {
        return this.postService.findMany(query);
    }
    metadata(query) {
        return this.discovery.metadata(query.includeArchive);
    }
    archive(query) {
        return this.discovery.archive(query);
    }
    bySlug(slug) {
        return this.postService.findBySlug(slug);
    }
    preview(token) {
        return this.previews.read(token);
    }
    navigation(id, query) {
        return this.discovery.navigation(id, query.scope);
    }
    related(id) {
        return this.discovery.related(id);
    }
    detail(id) {
        return this.postService.findDetail(id);
    }
    toggleLike(id, visitorIdHash) {
        return this.postService.toggleLike(id, visitorIdHash);
    }
    addView(id, visitorIdHash) {
        return this.postService.addView(id, visitorIdHash);
    }
    interaction(id, visitor) {
        return this.postService.interaction(id, visitor);
    }
};
exports.PostController = PostController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_post_dto_1.QueryPostDto]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('metadata'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_post_archive_dto_1.QueryPostMetadataDto]),
    __metadata("design:returntype", void 0)
], PostController.prototype, "metadata", null);
__decorate([
    (0, common_1.Get)('archive'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_post_archive_dto_1.QueryPostArchiveDto]),
    __metadata("design:returntype", void 0)
], PostController.prototype, "archive", null);
__decorate([
    (0, common_1.Get)('by-slug/:slug'),
    __param(0, (0, common_1.Param)('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "bySlug", null);
__decorate([
    (0, common_1.Get)('preview'),
    __param(0, (0, common_1.Query)('token')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PostController.prototype, "preview", null);
__decorate([
    (0, common_1.Get)(':id/navigation'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, query_post_navigation_dto_1.QueryPostNavigationDto]),
    __metadata("design:returntype", void 0)
], PostController.prototype, "navigation", null);
__decorate([
    (0, common_1.Get)(':id/related'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PostController.prototype, "related", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "detail", null);
__decorate([
    (0, common_1.Post)(':id/like'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, visitor_id_decorator_1.VisitorIdHash)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "toggleLike", null);
__decorate([
    (0, common_1.Post)(':id/view'),
    (0, common_1.Header)('Cache-Control', 'private, no-store'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, visitor_id_decorator_1.VisitorIdHash)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "addView", null);
__decorate([
    (0, common_1.Get)(':id/interaction'),
    (0, common_1.Header)('Cache-Control', 'private, no-store'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, visitor_id_decorator_1.VisitorIdHash)({ optional: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", void 0)
], PostController.prototype, "interaction", null);
exports.PostController = PostController = __decorate([
    (0, common_1.Controller)('posts'),
    __metadata("design:paramtypes", [post_service_1.PostService,
        post_discovery_service_1.PostDiscoveryService,
        post_preview_service_1.PostPreviewService])
], PostController);
//# sourceMappingURL=post.controller.js.map