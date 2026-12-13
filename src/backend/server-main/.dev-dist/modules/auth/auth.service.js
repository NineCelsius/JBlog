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
exports.AuthService = void 0;
const i18n_1 = require("../../common/i18n");
const core_1 = require("@mikro-orm/core");
const postgresql_1 = require("@mikro-orm/postgresql");
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const error_codes_1 = require("../../common/constants/error-codes");
const business_exception_1 = require("../../common/exceptions/business.exception");
const admin_user_entity_1 = require("../../entities/admin-user.entity");
const refresh_token_entity_1 = require("../../entities/refresh-token.entity");
const admin_session_entity_1 = require("../../entities/admin-session.entity");
const auth_sessions_service_1 = require("./auth-sessions.service");
const class_validator_1 = require("class-validator");
const auth_constants_1 = require("./auth.constants");
const audit_service_1 = require("../audit/audit.service");
const auth_tokens_1 = require("./auth-tokens");
let AuthService = class AuthService {
    em;
    jwtService;
    sessions;
    audit;
    logger = new common_1.Logger('AuthService');
    constructor(em, jwtService, sessions, audit) {
        this.em = em;
        this.jwtService = jwtService;
        this.sessions = sessions;
        this.audit = audit;
    }
    async login(username, password, userAgent) {
        const user = await this.em.findOne(admin_user_entity_1.AdminUser, { username });
        const hashToVerify = user?.passwordHash ?? (await auth_tokens_1.dummyPasswordHash);
        const valid = await (0, auth_tokens_1.verifyUserPassword)(hashToVerify, password);
        if (!user || !valid) {
            throw new business_exception_1.BusinessException(error_codes_1.ErrorCode.Unauthorized, (0, i18n_1.msg)('auth.invalidCredentials'), common_1.HttpStatus.UNAUTHORIZED);
        }
        const verifiedHash = user.passwordHash;
        return this.em.transactional(async (em) => {
            const current = await em.findOne(admin_user_entity_1.AdminUser, { id: user.id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, refresh: true });
            if (!current || current.passwordHash !== verifiedHash)
                throw new business_exception_1.BusinessException(error_codes_1.ErrorCode.Unauthorized, (0, i18n_1.msg)('auth.credentialsChanged'), common_1.HttpStatus.UNAUTHORIZED);
            current.lastLoginAt = new Date();
            const session = this.sessions.create(em, current, userAgent);
            const refreshTokenPlain = await this.issueRefreshToken(current, session, em);
            await em.flush();
            return (0, auth_tokens_1.buildLoginResult)(this.jwtService, current, refreshTokenPlain, session.id);
        });
    }
    async refresh(refreshTokenPlain, userAgent, traceId) {
        const result = await this.em.transactional(async (em) => {
            const candidate = await em.findOne(refresh_token_entity_1.RefreshToken, { tokenHash: (0, auth_tokens_1.sha256)(refreshTokenPlain) });
            if (!candidate)
                throw new business_exception_1.BusinessException(error_codes_1.ErrorCode.RefreshTokenExpired, (0, i18n_1.msg)('auth.loginExpired'), common_1.HttpStatus.UNAUTHORIZED);
            const user = await em.findOne(admin_user_entity_1.AdminUser, { id: candidate.adminUser.id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, refresh: true });
            if (!user)
                throw new business_exception_1.BusinessException(error_codes_1.ErrorCode.Unauthorized, (0, i18n_1.msg)('auth.accountNotFound'), common_1.HttpStatus.UNAUTHORIZED);
            const record = await em.findOne(refresh_token_entity_1.RefreshToken, { tokenHash: (0, auth_tokens_1.sha256)(refreshTokenPlain) }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, refresh: true });
            const now = new Date();
            if (record?.revokedAt && record.expiresAt > now) {
                const reuse = await this.revokeReusedChain(em, user, record, now);
                if (reuse)
                    return reuse;
            }
            if (!record || record.revokedAt || record.expiresAt <= now) {
                throw new business_exception_1.BusinessException(error_codes_1.ErrorCode.RefreshTokenExpired, (0, i18n_1.msg)('auth.refreshTokenInvalid'), common_1.HttpStatus.UNAUTHORIZED);
            }
            let session;
            if (record.session) {
                const existing = await em.findOne(admin_session_entity_1.AdminSession, { id: record.session.id, adminUser: user }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, refresh: true });
                if (!existing || existing.revokedAt || existing.expiresAt <= now)
                    throw new business_exception_1.BusinessException(error_codes_1.ErrorCode.RefreshTokenExpired, (0, i18n_1.msg)('auth.sessionRevokedOrExpired'), common_1.HttpStatus.UNAUTHORIZED);
                session = existing;
            }
            else {
                session = this.sessions.create(em, user, userAgent);
                session.loginAt = undefined;
                record.session = session;
            }
            session.lastRefreshedAt = now;
            session.expiresAt = new Date(now.getTime() + auth_constants_1.REFRESH_TOKEN_TTL_MS);
            record.revokedAt = now;
            const nextPlain = await this.issueRefreshToken(user, session, em);
            await em.flush();
            return (0, auth_tokens_1.buildLoginResult)(this.jwtService, user, nextPlain, session.id);
        });
        if ('reuse' in result) {
            await this.auditRefreshReuse(result.reuse, traceId);
            throw new business_exception_1.BusinessException(error_codes_1.ErrorCode.RefreshTokenExpired, (0, i18n_1.msg)('auth.loginExpiredRelogin'), common_1.HttpStatus.UNAUTHORIZED);
        }
        return result;
    }
    async revokeReusedChain(em, user, record, now) {
        if (record.session) {
            const session = await em.findOne(admin_session_entity_1.AdminSession, { id: record.session.id, adminUser: user }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, refresh: true });
            if (!session || session.revokedAt || session.expiresAt <= now)
                return undefined;
            session.revokedAt = now;
            const revokedTokens = await em.nativeUpdate(refresh_token_entity_1.RefreshToken, { session, revokedAt: null }, { revokedAt: now });
            await em.flush();
            return { reuse: { userId: user.id, username: user.username, sessionId: session.id, revokedTokens } };
        }
        const revokedTokens = await em.nativeUpdate(refresh_token_entity_1.RefreshToken, { adminUser: user, session: null, revokedAt: null }, { revokedAt: now });
        if (!revokedTokens)
            return undefined;
        return { reuse: { userId: user.id, username: user.username, revokedTokens } };
    }
    async auditRefreshReuse(reuse, traceId) {
        const actor = { id: reuse.userId, name: reuse.username, sessionId: reuse.sessionId };
        try {
            const id = await this.audit.begin({ action: 'auth.refresh-reuse', resourceType: 'session', resourceId: reuse.sessionId }, actor, traceId && (0, class_validator_1.isUUID)(traceId) ? traceId : undefined);
            await this.audit.complete(id, {
                actor,
                resourceId: reuse.sessionId,
                state: 'success',
                statusCode: common_1.HttpStatus.UNAUTHORIZED,
                summary: { fields: [], counts: { revokedTokens: reuse.revokedTokens } },
            });
        }
        catch {
            this.logger.warn(`刷新令牌重放已撤销会话 ${reuse.sessionId ?? '(旧令牌)'}，但审计写入失败`);
        }
    }
    async logout(refreshTokenPlain, accessToken) {
        const targets = new Map();
        const record = refreshTokenPlain
            ? await this.em.findOne(refresh_token_entity_1.RefreshToken, { tokenHash: (0, auth_tokens_1.sha256)(refreshTokenPlain), revokedAt: null, expiresAt: { $gt: new Date() } }, { populate: ['adminUser'] })
            : null;
        let actor = record
            ? { id: record.adminUser.id, name: record.adminUser.username, sessionId: record.session?.id }
            : undefined;
        if (record?.session)
            targets.set(record.session.id, { ...actor, sessionId: record.session.id });
        else if (record) {
            record.revokedAt = new Date();
            await this.em.flush();
        }
        if (accessToken) {
            let payload;
            try {
                payload = await this.jwtService.verifyAsync(accessToken);
            }
            catch {
            }
            if (payload &&
                typeof payload.sid === 'string' &&
                (0, class_validator_1.isUUID)(payload.sid) &&
                typeof payload.sub === 'string' &&
                (0, class_validator_1.isUUID)(payload.sub)) {
                const session = await this.em.findOne(admin_session_entity_1.AdminSession, { id: payload.sid, adminUser: payload.sub }, { populate: ['adminUser'] });
                if (session) {
                    actor = { id: session.adminUser.id, name: session.adminUser.username, sessionId: session.id };
                    targets.set(session.id, { ...actor, sessionId: session.id });
                }
            }
        }
        let revoked = 0;
        for (const target of targets.values()) {
            const result = await this.sessions.revoke(target.id, target.sessionId);
            revoked += result.revoked;
        }
        return actor ? { ...actor, revoked } : undefined;
    }
    async getMe(userId) {
        const user = await this.em.findOne(admin_user_entity_1.AdminUser, { id: userId });
        if (!user)
            throw new business_exception_1.BusinessException(error_codes_1.ErrorCode.Unauthorized, (0, i18n_1.msg)('auth.accountNotFound'), common_1.HttpStatus.UNAUTHORIZED);
        return { id: user.id, username: user.username, lastLoginAt: user.lastLoginAt?.toISOString() };
    }
    async changePassword(userId, version, currentPassword, newPassword) {
        return this.em.transactional(async (em) => {
            const user = await em.findOne(admin_user_entity_1.AdminUser, { id: userId }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, refresh: true });
            if (!user || user.sessionVersion !== version)
                throw new business_exception_1.BusinessException(error_codes_1.ErrorCode.Unauthorized, (0, i18n_1.msg)('auth.loginExpiredRelogin'), common_1.HttpStatus.UNAUTHORIZED);
            if (!(await (0, auth_tokens_1.verifyUserPassword)(user.passwordHash, currentPassword)))
                throw new common_1.BadRequestException((0, i18n_1.msg)('auth.currentPasswordIncorrect'));
            if (currentPassword === newPassword)
                throw new common_1.BadRequestException((0, i18n_1.msg)('auth.newPasswordSame'));
            user.passwordHash = await (0, auth_tokens_1.hashUserPassword)(newPassword);
            user.sessionVersion += 1;
            await em.nativeUpdate(admin_session_entity_1.AdminSession, { adminUser: user, revokedAt: null }, { revokedAt: new Date() });
            await em.nativeUpdate(refresh_token_entity_1.RefreshToken, { adminUser: user, revokedAt: null }, { revokedAt: new Date() });
            await em.flush();
            return { ok: true };
        });
    }
    async hasSession(token) {
        if (!token)
            return false;
        return !!(await this.em.findOne(refresh_token_entity_1.RefreshToken, {
            tokenHash: (0, auth_tokens_1.sha256)(token),
            revokedAt: null,
            expiresAt: { $gt: new Date() },
            $or: [{ session: null }, { session: { revokedAt: null, expiresAt: { $gt: new Date() } } }],
        }));
    }
    async issueRefreshToken(user, session, em = this.em) {
        const plain = (0, auth_tokens_1.generateRefreshTokenPlain)();
        em.create(refresh_token_entity_1.RefreshToken, {
            adminUser: user,
            tokenHash: (0, auth_tokens_1.sha256)(plain),
            session,
            expiresAt: session.expiresAt,
            createdAt: new Date(),
        });
        return plain;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        jwt_1.JwtService,
        auth_sessions_service_1.AuthSessionsService,
        audit_service_1.AuditService])
], AuthService);
//# sourceMappingURL=auth.service.js.map