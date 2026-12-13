"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const nestjs_1 = require("@mikro-orm/nestjs");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const admin_user_entity_1 = require("../../entities/admin-user.entity");
const refresh_token_entity_1 = require("../../entities/refresh-token.entity");
const admin_session_entity_1 = require("../../entities/admin-session.entity");
const auth_sessions_service_1 = require("./auth-sessions.service");
const auth_constants_1 = require("./auth.constants");
const auth_controller_1 = require("./auth.controller");
const auth_service_1 = require("./auth.service");
const auth_origin_guard_1 = require("../../common/guards/auth-origin.guard");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [
            nestjs_1.MikroOrmModule.forFeature([admin_user_entity_1.AdminUser, refresh_token_entity_1.RefreshToken, admin_session_entity_1.AdminSession]),
            jwt_1.JwtModule.registerAsync({
                global: true,
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (config) => ({
                    secret: (0, auth_constants_1.getAccessSecret)(config.get('JWT_ACCESS_SECRET')),
                    signOptions: { expiresIn: auth_constants_1.ACCESS_TOKEN_TTL_SECONDS },
                }),
            }),
        ],
        controllers: [auth_controller_1.AuthController],
        providers: [auth_service_1.AuthService, admin_auth_guard_1.AdminAuthGuard, auth_origin_guard_1.AuthOriginGuard, auth_sessions_service_1.AuthSessionsService],
        exports: [admin_auth_guard_1.AdminAuthGuard],
    })
], AuthModule);
//# sourceMappingURL=auth.module.js.map