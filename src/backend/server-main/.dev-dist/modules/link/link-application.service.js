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
exports.LinkApplicationService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const core_1 = require("@mikro-orm/core");
const node_crypto_1 = require("node:crypto");
const friend_link_entity_1 = require("../../entities/friend-link.entity");
const friend_link_application_entity_1 = require("../../entities/friend-link-application.entity");
const link_settings_entity_1 = require("../../entities/link-settings.entity");
const owner_events_1 = require("../operations/owner-events");
const moment_values_1 = require("../moment/moment-values");
const link_values_1 = require("./link-values");
const link_service_1 = require("./link.service");
const i18n_1 = require("../../common/i18n");
let LinkApplicationService = class LinkApplicationService {
    em;
    links;
    constructor(em, links) {
        this.em = em;
        this.links = links;
    }
    serialize(item) {
        return {
            id: item.id,
            name: item.name,
            url: item.url,
            domain: new URL(item.url).host,
            description: item.description,
            contact: item.contact ?? null,
            message: item.message,
            status: item.status,
            handledAt: item.handledAt?.toISOString() ?? null,
            createdLinkId: item.createdLinkId ?? null,
            createdAt: item.createdAt.toISOString(),
        };
    }
    async status() {
        const settings = await this.em.findOneOrFail(link_settings_entity_1.LinkSettings, { id: 'default' });
        return { applicationsEnabled: settings.applicationsEnabled };
    }
    async submit(input) {
        const url = (0, link_values_1.linkUrl)(input.url);
        try {
            return await this.em.transactional(async (em) => {
                const settings = await em.findOneOrFail(link_settings_entity_1.LinkSettings, { id: 'default' });
                if (!settings.applicationsEnabled)
                    throw new common_1.NotFoundException((0, i18n_1.msg)('link.applicationsClosed'));
                if (await em.findOne(friend_link_entity_1.FriendLink, { url, status: 'published', deletedAt: null }))
                    throw new common_1.ConflictException((0, i18n_1.msg)('link.applicationListed'));
                if (await em.findOne(friend_link_application_entity_1.FriendLinkApplication, { url, status: 'pending' }))
                    throw new common_1.ConflictException((0, i18n_1.msg)('link.applicationPending'));
                const application = em.create(friend_link_application_entity_1.FriendLinkApplication, {
                    id: (0, node_crypto_1.randomUUID)(),
                    name: input.name,
                    url,
                    description: input.description ?? '',
                    contact: input.contact || null,
                    message: input.message ?? '',
                });
                await em.flush();
                await (0, owner_events_1.recordOwnerEvent)(em, 'link-application', application.id, 'pending_review');
                return { requestId: application.id };
            });
        }
        catch (error) {
            if (error instanceof postgresql_1.UniqueConstraintViolationException)
                throw new common_1.ConflictException((0, i18n_1.msg)('link.applicationPending'));
            throw error;
        }
    }
    async list(query) {
        const where = {};
        if (query.status === 'handled')
            where.status = { $in: ['approved', 'rejected'] };
        else if (query.status && query.status !== 'all')
            where.status = query.status;
        const [items, total] = await this.em.findAndCount(friend_link_application_entity_1.FriendLinkApplication, where, {
            orderBy: { createdAt: 'DESC', id: 'DESC' },
            limit: query.pageSize,
            offset: (query.page - 1) * query.pageSize,
        });
        const pendingTotal = await this.em.count(friend_link_application_entity_1.FriendLinkApplication, { status: 'pending' });
        return {
            items: items.map((item) => this.serialize(item)),
            total,
            page: query.page,
            pageSize: query.pageSize,
            pendingTotal,
        };
    }
    async detail(id) {
        const item = await this.em.findOne(friend_link_application_entity_1.FriendLinkApplication, { id });
        if (!item)
            throw new common_1.NotFoundException((0, i18n_1.msg)('link.applicationNotFound'));
        return this.serialize(item);
    }
    async approve(id) {
        const linkId = await this.em.transactional(async (em) => {
            const item = await em.findOne(friend_link_application_entity_1.FriendLinkApplication, { id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!item)
                throw new common_1.NotFoundException((0, i18n_1.msg)('link.applicationNotFound'));
            if (item.status === 'approved' && item.createdLinkId)
                return item.createdLinkId;
            if (item.status !== 'pending')
                throw new common_1.ConflictException((0, i18n_1.msg)('link.applicationHandled'));
            const duplicate = await em.findOne(friend_link_entity_1.FriendLink, { url: item.url, deletedAt: null });
            if (duplicate)
                throw new common_1.BadRequestException((0, i18n_1.msg)('link.urlExists', { id: duplicate.id }));
            const values = (0, link_values_1.linkValues)({ name: item.name, url: item.url, description: item.description });
            const link = em.create(friend_link_entity_1.FriendLink, {
                name: item.name,
                url: item.url,
                description: item.description,
                requestId: item.id,
                requestHash: (0, moment_values_1.submissionHash)(values),
            });
            await em.flush();
            item.status = 'approved';
            item.handledAt = new Date();
            item.createdLinkId = link.id;
            await em.flush();
            return link.id;
        });
        return { application: await this.detail(id), link: await this.links.detail(linkId, true) };
    }
    async reject(id) {
        await this.em.transactional(async (em) => {
            const item = await em.findOne(friend_link_application_entity_1.FriendLinkApplication, { id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!item)
                throw new common_1.NotFoundException((0, i18n_1.msg)('link.applicationNotFound'));
            if (item.status === 'rejected')
                return;
            if (item.status !== 'pending')
                throw new common_1.ConflictException((0, i18n_1.msg)('link.applicationHandled'));
            item.status = 'rejected';
            item.handledAt = new Date();
            await em.flush();
        });
        return { application: await this.detail(id) };
    }
};
exports.LinkApplicationService = LinkApplicationService;
exports.LinkApplicationService = LinkApplicationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        link_service_1.LinkService])
], LinkApplicationService);
//# sourceMappingURL=link-application.service.js.map