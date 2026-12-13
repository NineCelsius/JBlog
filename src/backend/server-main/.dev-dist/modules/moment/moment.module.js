"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MomentModule = void 0;
const common_1 = require("@nestjs/common");
const nestjs_1 = require("@mikro-orm/nestjs");
const moment_entity_1 = require("../../entities/moment.entity");
const moment_comment_entity_1 = require("../../entities/moment-comment.entity");
const moment_like_entity_1 = require("../../entities/moment-like.entity");
const moment_controller_1 = require("./moment.controller");
const admin_moment_controller_1 = require("./admin-moment.controller");
const moment_read_service_1 = require("./moment-read.service");
const moment_write_service_1 = require("./moment-write.service");
const moment_interaction_service_1 = require("./moment-interaction.service");
let MomentModule = class MomentModule {
};
exports.MomentModule = MomentModule;
exports.MomentModule = MomentModule = __decorate([
    (0, common_1.Module)({
        imports: [nestjs_1.MikroOrmModule.forFeature([moment_entity_1.Moment, moment_comment_entity_1.MomentComment, moment_like_entity_1.MomentLike])],
        controllers: [moment_controller_1.MomentController, admin_moment_controller_1.AdminMomentController],
        providers: [moment_read_service_1.MomentReadService, moment_write_service_1.MomentWriteService, moment_interaction_service_1.MomentInteractionService],
        exports: [moment_read_service_1.MomentReadService, moment_write_service_1.MomentWriteService],
    })
], MomentModule);
//# sourceMappingURL=moment.module.js.map