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
exports.AuthSessionsService = void 0;
exports.localizeDeviceLabel = localizeDeviceLabel;
const postgresql_1 = require("@mikro-orm/postgresql");
const i18n_1 = require("../../common/i18n");
const core_1 = require("@mikro-orm/core");
const common_1 = require("@nestjs/common");
const admin_user_entity_1 = require("../../entities/admin-user.entity");
const admin_session_entity_1 = require("../../entities/admin-session.entity");
const refresh_token_entity_1 = require("../../entities/refresh-token.entity");
const auth_constants_1 = require("./auth.constants");
const session_device_1 = require("./session-device");
function localizeDeviceLabel(label, locale = 'zh-CN') {
    return label
        .split(' · ')
        .map((part) => (0, i18n_1.translateStored)(locale, part))
        .join(' · ');
}
let AuthSessionsService = class AuthSessionsService {
    em;
    constructor(em) {
        this.em = em;
    }
    create(em, user, userAgent) {
        const now = new Date();
        return em.create(admin_session_entity_1.AdminSession, {
            adminUser: user,
            deviceLabel: (0, session_device_1.sessionDeviceLabel)(userAgent),
            loginAt: now,
            createdAt: now,
            lastRefreshedAt: now,
            expiresAt: new Date(now.getTime() + auth_constants_1.REFRESH_TOKEN_TTL_MS),
        });
    }
    async list(userId, current, page) {
        const [items, total] = await this.em.findAndCount(admin_session_entity_1.AdminSession, { adminUser: userId, revokedAt: null, expiresAt: { $gt: new Date() } }, { orderBy: { lastRefreshedAt: 'desc', id: 'asc' }, offset: (page - 1) * 20, limit: 20 });
        return {
            items: items.map((item) => ({
                id: item.id,
                device: item.deviceLabel,
                loginAt: item.loginAt?.toISOString(),
                createdAt: item.createdAt.toISOString(),
                lastRefreshedAt: item.lastRefreshedAt.toISOString(),
                expiresAt: item.expiresAt.toISOString(),
                current: item.id === current,
            })),
            total,
            page,
            pageSize: 20,
        };
    }
    async assertCaller(em, userId, sessionId) {
        if (!(await em.count(admin_session_entity_1.AdminSession, {
            id: sessionId,
            adminUser: userId,
            revokedAt: null,
            expiresAt: { $gt: new Date() },
        })))
            throw new common_1.UnauthorizedException((0, i18n_1.msg)('auth.currentSessionInvalid'));
    }
    async revoke(userId, sessionId, caller) {
        return this.em.transactional(async (em) => {
            await em.findOneOrFail(admin_user_entity_1.AdminUser, { id: userId }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (caller)
                await this.assertCaller(em, userId, caller);
            const session = await em.findOne(admin_session_entity_1.AdminSession, { id: sessionId, adminUser: userId }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, refresh: true });
            if (!session)
                throw new common_1.NotFoundException((0, i18n_1.msg)('auth.sessionNotFound'));
            const revoked = session.revokedAt ? 0 : 1;
            session.revokedAt ??= new Date();
            await em.nativeUpdate(refresh_token_entity_1.RefreshToken, { session, revokedAt: null }, { revokedAt: session.revokedAt });
            await em.flush();
            return { ok: true, revoked };
        });
    }
    async revokeOthers(userId, current) {
        return this.em.transactional(async (em) => {
            await em.findOneOrFail(admin_user_entity_1.AdminUser, { id: userId }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            await this.assertCaller(em, userId, current);
            const now = new Date();
            const sessions = await em.find(admin_session_entity_1.AdminSession, {
                adminUser: userId,
                id: { $ne: current },
                revokedAt: null,
                expiresAt: { $gt: now },
            });
            const ids = sessions.map((session) => session.id);
            if (ids.length) {
                await em.nativeUpdate(admin_session_entity_1.AdminSession, { id: { $in: ids } }, { revokedAt: now });
                await em.nativeUpdate(refresh_token_entity_1.RefreshToken, { session: { $in: ids }, revokedAt: null }, { revokedAt: now });
            }
            return { ok: true, revoked: ids.length };
        });
    }
};
exports.AuthSessionsService = AuthSessionsService;
exports.AuthSessionsService = AuthSessionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], AuthSessionsService);
//# sourceMappingURL=auth-sessions.service.js.map