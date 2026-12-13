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
exports.AuditService = void 0;
const postgresql_1 = require("@mikro-orm/postgresql");
const common_1 = require("@nestjs/common");
const audit_entry_entity_1 = require("../../entities/audit-entry.entity");
const audit_description_1 = require("./audit-description");
const i18n_1 = require("../../common/i18n");
const site_time_zone_1 = require("../site/site-time-zone");
let AuditService = class AuditService {
    em;
    logger = new common_1.Logger('AuditService');
    retries = new Map();
    pending = new Set();
    timer;
    stopping = false;
    droppedRetries = 0;
    constructor(em) {
        this.em = em;
    }
    async begin(description, actor, traceId) {
        if (this.stopping || this.retries.size >= 1000)
            throw new common_1.ServiceUnavailableException((0, i18n_1.msg)('audit.backlog'));
        try {
            const em = this.em.fork();
            const entry = em.create(audit_entry_entity_1.AuditEntry, {
                ...description,
                actorId: actor?.id,
                actorName: actor?.name?.slice(0, 80),
                sessionId: actor?.sessionId,
                traceId,
                state: 'pending',
                summary: { fields: [] },
            });
            await em.flush();
            return entry.id;
        }
        catch {
            throw new common_1.ServiceUnavailableException((0, i18n_1.msg)('audit.storageUnavailable'));
        }
    }
    complete(id, value) {
        const operation = this.persist(id, { ...value, finishedAt: value.finishedAt ?? new Date() });
        this.pending.add(operation);
        void operation.then(() => this.pending.delete(operation), () => this.pending.delete(operation));
        return operation;
    }
    async persist(id, value) {
        try {
            await this.em.fork().nativeUpdate(audit_entry_entity_1.AuditEntry, { id }, {
                actorId: value.actor?.id,
                actorName: value.actor?.name?.slice(0, 80),
                sessionId: value.actor?.sessionId,
                resourceId: value.resourceId,
                state: value.state,
                statusCode: value.statusCode,
                summary: value.summary,
                finishedAt: value.finishedAt,
            });
            this.retries.delete(id);
            return true;
        }
        catch {
            if (this.retries.size < 1000 || this.retries.has(id))
                this.retries.set(id, value);
            else
                this.droppedRetries += 1;
            this.logger.warn(`审计结果待补全，记录 ${id}`);
            this.scheduleRetry();
            return false;
        }
    }
    scheduleRetry() {
        if (this.timer || this.stopping)
            return;
        this.timer = setTimeout(() => {
            this.timer = undefined;
            void this.flushRetries();
        }, 3000);
        this.timer.unref();
    }
    async flushRetries() {
        for (const [id, value] of [...this.retries])
            await this.complete(id, value);
    }
    async onModuleDestroy() {
        this.stopping = true;
        clearTimeout(this.timer);
        await Promise.allSettled([...this.pending]);
        await this.flushRetries();
    }
    async list(query, locale = 'zh-CN') {
        const where = {};
        if (query.action)
            where.action = query.action;
        if (query.state)
            where.state = query.state;
        if (query.from || query.to)
            where.createdAt = (0, site_time_zone_1.siteDayRange)(query.from, query.to, await (0, site_time_zone_1.readSiteTimeZone)(this.em));
        const [items, total] = await this.em.findAndCount(audit_entry_entity_1.AuditEntry, where, {
            orderBy: { createdAt: 'desc', id: 'desc' },
            limit: 20,
            offset: (query.page - 1) * 20,
        });
        return {
            items: items.map((item) => ({
                id: item.id,
                actor: item.actorName
                    ? (0, i18n_1.translateStored)(locale, item.actorName, 'audit.actor.')
                    : (0, i18n_1.translate)(locale, item.actorId ? 'audit.actor.admin' : 'audit.actor.anonymous'),
                actorId: item.actorId,
                action: item.action,
                actionLabel: (0, audit_description_1.auditActionLabel)(item.action, locale),
                resourceType: item.resourceType,
                resourceId: item.resourceId,
                state: item.state,
                statusCode: item.statusCode,
                summary: Array.isArray(item.summary?.fields)
                    ? { ...item.summary, fields: item.summary.fields.map((label) => (0, audit_description_1.auditFieldLabel)(label, locale)) }
                    : item.summary,
                createdAt: item.createdAt.toISOString(),
                finishedAt: item.finishedAt?.toISOString(),
                traceId: item.traceId,
            })),
            total,
            page: query.page,
            pageSize: 20,
            health: {
                waitingResults: await this.em.count(audit_entry_entity_1.AuditEntry, { state: 'pending' }),
                retryQueue: this.retries.size,
                droppedRetries: this.droppedRetries,
            },
        };
    }
};
exports.AuditService = AuditService;
exports.AuditService = AuditService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], AuditService);
//# sourceMappingURL=audit.service.js.map