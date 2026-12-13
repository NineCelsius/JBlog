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
exports.AdminAuthGuard = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const error_codes_1 = require("../constants/error-codes");
const business_exception_1 = require("../exceptions/business.exception");
const postgresql_1 = require("@mikro-orm/postgresql");
const admin_session_entity_1 = require("../../entities/admin-session.entity");
const class_validator_1 = require("class-validator");
const content_context_entity_1 = require("../../entities/content-context.entity");
const i18n_1 = require("../i18n");
let AdminAuthGuard = class AdminAuthGuard {
    jwtService;
    em;
    constructor(jwtService, em) {
        this.jwtService = jwtService;
        this.em = em;
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const header = request.headers.authorization;
        if (!header?.startsWith('Bearer ')) {
            throw new business_exception_1.BusinessException(error_codes_1.ErrorCode.Unauthorized, (0, i18n_1.msg)('common.bearerMissing'), common_1.HttpStatus.UNAUTHORIZED);
        }
        let payload;
        try {
            payload = await this.jwtService.verifyAsync(header.slice('Bearer '.length));
            if (typeof payload.sub !== 'string' ||
                !(0, class_validator_1.isUUID)(payload.sub) ||
                typeof payload.sid !== 'string' ||
                !(0, class_validator_1.isUUID)(payload.sid) ||
                !Number.isInteger(payload.version))
                throw new Error('invalid identity');
        }
        catch (error) {
            const expired = error instanceof Error && error.name === 'TokenExpiredError';
            throw new business_exception_1.BusinessException(expired ? error_codes_1.ErrorCode.AccessTokenExpired : error_codes_1.ErrorCode.Unauthorized, (0, i18n_1.msg)(expired ? 'common.accessTokenExpired' : 'common.accessTokenInvalid'), common_1.HttpStatus.UNAUTHORIZED);
        }
        let session;
        try {
            session = await this.em.findOne(admin_session_entity_1.AdminSession, { id: payload.sid, adminUser: payload.sub, revokedAt: null, expiresAt: { $gt: new Date() } }, { populate: ['adminUser'], refresh: true });
        }
        catch {
            throw new common_1.ServiceUnavailableException((0, i18n_1.msg)('common.sessionCheckUnavailable'));
        }
        if (!session || session.adminUser.sessionVersion !== payload.version)
            throw new business_exception_1.BusinessException(error_codes_1.ErrorCode.Unauthorized, (0, i18n_1.msg)('common.sessionExpired'), common_1.HttpStatus.UNAUTHORIZED);
        const admin = session.adminUser;
        request.adminUser = {
            id: admin.id,
            username: admin.username,
            sessionVersion: admin.sessionVersion,
            sessionId: session.id,
        };
        if (request.path.startsWith('/api/v1/admin/') && !['GET', 'HEAD', 'OPTIONS'].includes(request.method)) {
            const content = await this.em.findOneOrFail(content_context_entity_1.ContentContext, { id: 'default' }, { refresh: true });
            const supplied = request.headers['x-content-context'];
            if (content.requireContext && !supplied)
                throw new common_1.HttpException((0, i18n_1.msg)('common.contentRestored'), common_1.HttpStatus.PRECONDITION_REQUIRED);
            if (supplied && supplied !== content.generation)
                throw new common_1.ConflictException((0, i18n_1.msg)('common.contentContextChangedEdit'));
        }
        return true;
    }
};
exports.AdminAuthGuard = AdminAuthGuard;
exports.AdminAuthGuard = AdminAuthGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        postgresql_1.EntityManager])
], AdminAuthGuard);
//# sourceMappingURL=admin-auth.guard.js.map