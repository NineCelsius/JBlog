"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FlashModule = void 0;
const nestjs_1 = require("@mikro-orm/nestjs");
const common_1 = require("@nestjs/common");
const flash_comment_entity_1 = require("../../entities/flash-comment.entity");
const flash_like_entity_1 = require("../../entities/flash-like.entity");
const flash_note_entity_1 = require("../../entities/flash-note.entity");
const flash_controller_1 = require("./flash.controller");
const flash_service_1 = require("./flash.service");
const admin_flash_controller_1 = require("./admin-flash.controller");
const admin_flash_service_1 = require("./admin-flash.service");
const admin_flash_comment_service_1 = require("./admin-flash-comment.service");
let FlashModule = class FlashModule {
};
exports.FlashModule = FlashModule;
exports.FlashModule = FlashModule = __decorate([
    (0, common_1.Module)({
        imports: [nestjs_1.MikroOrmModule.forFeature([flash_note_entity_1.FlashNote, flash_comment_entity_1.FlashComment, flash_like_entity_1.FlashLike])],
        controllers: [flash_controller_1.FlashController, admin_flash_controller_1.AdminFlashController],
        providers: [flash_service_1.FlashService, admin_flash_service_1.AdminFlashService, admin_flash_comment_service_1.AdminFlashCommentService],
        exports: [admin_flash_service_1.AdminFlashService, flash_service_1.FlashService],
    })
], FlashModule);
//# sourceMappingURL=flash.module.js.map