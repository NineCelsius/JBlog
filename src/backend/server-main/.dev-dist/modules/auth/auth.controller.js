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
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const current_admin_decorator_1 = require("../../common/decorators/current-admin.decorator");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const request_locale_decorator_1 = require("../../common/decorators/request-locale.decorator");
const auth_constants_1 = require("./auth.constants");
const auth_cookies_1 = require("./auth-cookies");
const auth_service_1 = require("./auth.service");
const login_dto_1 = require("./dto/login.dto");
const change_password_dto_1 = require("./dto/change-password.dto");
const trace_id_1 = require("../../common/utils/trace-id");
const auth_origin_guard_1 = require("../../common/guards/auth-origin.guard");
const auth_sessions_service_1 = require("./auth-sessions.service");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class QuerySessionsDto {
    page = 1;
}
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Number)
], QuerySessionsDto.prototype, "page", void 0);
function toPayload(result) {
    return { accessToken: result.accessToken, expiresIn: result.expiresIn, user: result.user };
}
let AuthController = class AuthController {
    authService;
    sessions;
    constructor(authService, sessions) {
        this.authService = authService;
        this.sessions = sessions;
    }
    async sessionsList(admin, query, locale) {
        const result = await this.sessions.list(admin.id, admin.sessionId, query.page);
        return {
            ...result,
            items: result.items.map((item) => ({ ...item, device: (0, auth_sessions_service_1.localizeDeviceLabel)(item.device, locale) })),
        };
    }
    async revokeSession(admin, id, res) {
        const sessionId = id.toLowerCase();
        const result = await this.sessions.revoke(admin.id, sessionId, admin.sessionId);
        if (sessionId === admin.sessionId)
            (0, auth_cookies_1.clearRefreshCookie)(res);
        return { ...result, current: sessionId === admin.sessionId };
    }
    revokeOthers(admin) {
        return this.sessions.revokeOthers(admin.id, admin.sessionId);
    }
    async session(req) {
        const cookie = req.cookies?.[auth_constants_1.REFRESH_COOKIE_NAME];
        return { authenticated: await this.authService.hasSession(cookie) };
    }
    async login(dto, req, res) {
        const result = await (0, auth_cookies_1.settleRefreshCookie)(res, () => this.authService.login(dto.username, dto.password, req.headers['user-agent']));
        const auditRequest = req;
        auditRequest.auditActor = { id: result.user.id, name: result.user.username };
        auditRequest.auditResourceId = result.user.id;
        (0, auth_cookies_1.writeRefreshCookie)(res, result.refreshTokenPlain);
        return toPayload(result);
    }
    async refresh(req, res) {
        const cookie = req.cookies?.[auth_constants_1.REFRESH_COOKIE_NAME] ?? '';
        const result = await (0, auth_cookies_1.settleRefreshCookie)(res, () => this.authService.refresh(cookie, req.headers['user-agent'], (0, trace_id_1.getTraceId)(req)));
        (0, auth_cookies_1.writeRefreshCookie)(res, result.refreshTokenPlain);
        return toPayload(result);
    }
    async logout(req, res) {
        const cookie = req.cookies?.[auth_constants_1.REFRESH_COOKIE_NAME];
        const bearer = req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.slice(7) : undefined;
        const actor = await (0, auth_cookies_1.settleRefreshCookie)(res, () => this.authService.logout(cookie, bearer));
        const auditRequest = req;
        if (actor) {
            auditRequest.auditActor = actor;
            auditRequest.auditResourceId = actor.sessionId;
        }
        (0, auth_cookies_1.clearRefreshCookie)(res);
        return { ok: true, revoked: actor?.revoked ?? 0 };
    }
    me(admin) {
        return this.authService.getMe(admin.id);
    }
    async password(admin, body, res) {
        const result = await this.authService.changePassword(admin.id, admin.sessionVersion, body.currentPassword, body.newPassword);
        (0, auth_cookies_1.clearRefreshCookie)(res);
        return result;
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Get)('sessions'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __param(0, (0, current_admin_decorator_1.CurrentAdmin)()),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, request_locale_decorator_1.RequestLocale)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, QuerySessionsDto, String]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "sessionsList", null);
__decorate([
    (0, common_1.Delete)('sessions/:id'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __param(0, (0, current_admin_decorator_1.CurrentAdmin)()),
    __param(1, (0, common_1.Param)('id', new common_1.ParseUUIDPipe({ version: '4' }))),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "revokeSession", null);
__decorate([
    (0, common_1.Post)('sessions/revoke-others'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __param(0, (0, current_admin_decorator_1.CurrentAdmin)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "revokeOthers", null);
__decorate([
    (0, common_1.Get)('session'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "session", null);
__decorate([
    (0, common_1.Post)('login'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [login_dto_1.LoginDto, Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, common_1.Post)('refresh'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refresh", null);
__decorate([
    (0, common_1.Post)('logout'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
__decorate([
    (0, common_1.Get)('me'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __param(0, (0, current_admin_decorator_1.CurrentAdmin)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "me", null);
__decorate([
    (0, common_1.Post)('password'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __param(0, (0, current_admin_decorator_1.CurrentAdmin)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, change_password_dto_1.ChangePasswordDto, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "password", null);
exports.AuthController = AuthController = __decorate([
    (0, common_1.Controller)('auth'),
    (0, common_1.UseGuards)(auth_origin_guard_1.AuthOriginGuard),
    __metadata("design:paramtypes", [auth_service_1.AuthService,
        auth_sessions_service_1.AuthSessionsService])
], AuthController);
//# sourceMappingURL=auth.controller.js.map