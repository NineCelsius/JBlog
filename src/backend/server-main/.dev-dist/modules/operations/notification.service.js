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
exports.NotificationService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const owner_notification_entity_1 = require("../../entities/owner-notification.entity");
const notification_targets_1 = require("./notification-targets");
const i18n_1 = require("../../common/i18n");
let NotificationService = class NotificationService {
    em;
    constructor(em) {
        this.em = em;
    }
    async summary() {
        return { unread: await this.em.count(owner_notification_entity_1.OwnerNotification, { readAt: null }) };
    }
    async detail(id) {
        const item = await this.em.findOne(owner_notification_entity_1.OwnerNotification, { id }, { refresh: true });
        if (!item)
            throw new common_1.NotFoundException((0, i18n_1.msg)('operations.notificationNotFoundOrRemoved'));
        const targets = await (0, notification_targets_1.resolveNotificationTargets)(this.em, [item]);
        return {
            id: item.id,
            kind: item.kind,
            reason: item.reason,
            createdAt: item.createdAt.toISOString(),
            readAt: item.readAt?.toISOString() ?? null,
            ...targets.get(id),
        };
    }
    async list(page, filter) {
        const where = filter === 'unread' ? { readAt: null } : {};
        const [items, total] = await this.em.findAndCount(owner_notification_entity_1.OwnerNotification, where, {
            orderBy: { createdAt: 'desc', id: 'desc' },
            limit: 20,
            offset: (page - 1) * 20,
        });
        const unread = await this.em.count(owner_notification_entity_1.OwnerNotification, { readAt: null });
        const targets = await (0, notification_targets_1.resolveNotificationTargets)(this.em, items);
        return {
            page,
            pageSize: 20,
            total,
            unread,
            items: items.map((item) => ({
                id: item.id,
                kind: item.kind,
                reason: item.reason,
                createdAt: item.createdAt.toISOString(),
                readAt: item.readAt?.toISOString() ?? null,
                ...targets.get(item.id),
            })),
        };
    }
    async read(id) {
        const rows = await this.em.execute('update owner_notification set read_at=coalesce(read_at,now()) where id=? returning id,read_at as "readAt"', [id]);
        if (!rows.length)
            throw new common_1.NotFoundException((0, i18n_1.msg)('operations.notificationNotFound'));
        return rows[0];
    }
    async readAll() {
        const [row] = await this.em.execute('with marked as (update owner_notification set read_at=now() where read_at is null returning 1) select count(*)::int as updated from marked');
        return { updated: row?.updated ?? 0, unread: await this.em.count(owner_notification_entity_1.OwnerNotification, { readAt: null }) };
    }
};
exports.NotificationService = NotificationService;
exports.NotificationService = NotificationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], NotificationService);
//# sourceMappingURL=notification.service.js.map