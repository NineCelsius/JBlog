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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthOriginGuard = void 0;
exports.isAllowedAuthOrigin = isAllowedAuthOrigin;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const i18n_1 = require("../i18n");
function isAllowedAuthOrigin(origin, host, corsOrigin = '', allowAnyOrigin = false) {
    if (!origin)
        return true;
    if (allowAnyOrigin)
        return true;
    const allowed = corsOrigin.split(',').map((value) => value.trim());
    try {
        return allowed.includes(origin) || new URL(origin).host === host;
    }
    catch {
        return false;
    }
}
let AuthOriginGuard = class AuthOriginGuard {
    config;
    constructor(config) {
        this.config = config;
    }
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        if (isAllowedAuthOrigin(request.headers.origin, request.headers.host, this.config.get('CORS_ORIGIN', ''), this.config.get('AUTH_ALLOW_ANY_ORIGIN', 'false') === 'true'))
            return true;
        throw new common_1.ForbiddenException((0, i18n_1.msg)('common.crossSiteAuth'));
    }
};
exports.AuthOriginGuard = AuthOriginGuard;
exports.AuthOriginGuard = AuthOriginGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], AuthOriginGuard);
//# sourceMappingURL=auth-origin.guard.js.map