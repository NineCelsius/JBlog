"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostModule = void 0;
const nestjs_1 = require("@mikro-orm/nestjs");
const common_1 = require("@nestjs/common");
const post_entity_1 = require("../../entities/post.entity");
const post_like_entity_1 = require("../../entities/post-like.entity");
const post_tag_entity_1 = require("../../entities/post-tag.entity");
const post_view_entity_1 = require("../../entities/post-view.entity");
const post_controller_1 = require("./post.controller");
const post_service_1 = require("./post.service");
const admin_post_service_1 = require("./admin-post.service");
const admin_post_controller_1 = require("./admin-post.controller");
const post_discovery_service_1 = require("./post-discovery.service");
const admin_overview_controller_1 = require("./admin-overview.controller");
const admin_overview_service_1 = require("./admin-overview.service");
const admin_taxonomy_controller_1 = require("./admin-taxonomy.controller");
const admin_taxonomy_service_1 = require("./admin-taxonomy.service");
const post_revisions_service_1 = require("./post-revisions.service");
const post_batch_service_1 = require("./post-batch.service");
const post_preview_service_1 = require("./post-preview.service");
let PostModule = class PostModule {
};
exports.PostModule = PostModule;
exports.PostModule = PostModule = __decorate([
    (0, common_1.Module)({
        imports: [nestjs_1.MikroOrmModule.forFeature([post_entity_1.Post, post_tag_entity_1.PostTag, post_like_entity_1.PostLike, post_view_entity_1.PostView])],
        controllers: [post_controller_1.PostController, admin_post_controller_1.AdminPostController, admin_overview_controller_1.AdminOverviewController, admin_taxonomy_controller_1.AdminTaxonomyController],
        providers: [
            post_service_1.PostService,
            admin_post_service_1.AdminPostService,
            post_discovery_service_1.PostDiscoveryService,
            admin_overview_service_1.AdminOverviewService,
            admin_taxonomy_service_1.AdminTaxonomyService,
            post_revisions_service_1.PostRevisionsService,
            post_batch_service_1.PostBatchService,
            post_preview_service_1.PostPreviewService,
        ],
        exports: [admin_post_service_1.AdminPostService, post_service_1.PostService],
    })
], PostModule);
//# sourceMappingURL=post.module.js.map