"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentModule = void 0;
const nestjs_1 = require("@mikro-orm/nestjs");
const common_1 = require("@nestjs/common");
const comment_entity_1 = require("../../entities/comment.entity");
const comment_like_entity_1 = require("../../entities/comment-like.entity");
const post_entity_1 = require("../../entities/post.entity");
const comment_controller_1 = require("./comment.controller");
const comment_service_1 = require("./comment.service");
const admin_comment_controller_1 = require("./admin-comment.controller");
const admin_comment_service_1 = require("./admin-comment.service");
const comment_moderation_service_1 = require("./comment-moderation.service");
let CommentModule = class CommentModule {
};
exports.CommentModule = CommentModule;
exports.CommentModule = CommentModule = __decorate([
    (0, common_1.Module)({
        imports: [nestjs_1.MikroOrmModule.forFeature([comment_entity_1.Comment, comment_like_entity_1.CommentLike, post_entity_1.Post])],
        controllers: [comment_controller_1.CommentController, admin_comment_controller_1.AdminCommentController],
        providers: [comment_service_1.CommentService, admin_comment_service_1.AdminCommentService, comment_moderation_service_1.CommentModerationService],
        exports: [comment_moderation_service_1.CommentModerationService],
    })
], CommentModule);
//# sourceMappingURL=comment.module.js.map