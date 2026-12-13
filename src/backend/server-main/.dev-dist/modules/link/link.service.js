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
exports.LinkService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const core_1 = require("@mikro-orm/core");
const friend_link_entity_1 = require("../../entities/friend-link.entity");
const link_settings_entity_1 = require("../../entities/link-settings.entity");
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const media_reference_entity_1 = require("../../entities/media-reference.entity");
const media_references_1 = require("../media/media-references");
const moment_values_1 = require("../moment/moment-values");
const link_values_1 = require("./link-values");
const i18n_1 = require("../../common/i18n");
const publicLinks = { status: 'published', deletedAt: null };
let LinkService = class LinkService {
    em;
    constructor(em) {
        this.em = em;
    }
    serialize(link, admin = false) {
        const result = {
            id: link.id,
            name: link.name,
            description: link.description,
            url: link.url,
            domain: new URL(link.url).host,
            avatar: link.logoMedia ? (0, media_references_1.mediaUrl)(link.logoMedia.id) : (link.logoUrl ?? null),
            width: link.logoMedia?.width ?? null,
            height: link.logoMedia?.height ?? null,
            isFeatured: link.isFeatured,
            publishedAt: link.publishedAt?.toISOString() ?? null,
        };
        return admin
            ? {
                ...result,
                logoMediaId: link.logoMedia?.id ?? null,
                logoUrl: link.logoUrl ?? null,
                status: link.status,
                sortOrder: link.sortOrder,
                revision: link.revision,
                createdAt: link.createdAt.toISOString(),
                updatedAt: link.updatedAt.toISOString(),
            }
            : result;
    }
    async list(query, admin = false) {
        const where = admin ? { deletedAt: null } : { ...publicLinks };
        const status = query.status;
        if (admin && status && status !== 'all')
            where.status = status;
        if (query.featured !== undefined)
            where.isFeatured = query.featured === 'true';
        if (query.q) {
            const pattern = `%${query.q.replace(/[\\%_]/g, '\\$&')}%`;
            where.$or = [{ name: { $ilike: pattern } }, { description: { $ilike: pattern } }, { url: { $ilike: pattern } }];
        }
        const [items, total] = await this.em.findAndCount(friend_link_entity_1.FriendLink, where, {
            populate: ['logoMedia'],
            orderBy: { isFeatured: 'DESC', sortOrder: 'DESC', id: 'DESC' },
            limit: query.pageSize,
            offset: (query.page - 1) * query.pageSize,
        });
        return {
            items: items.map((item) => this.serialize(item, admin)),
            total,
            page: query.page,
            pageSize: query.pageSize,
        };
    }
    async detail(id, admin = false) {
        (0, link_values_1.linkId)(id);
        const link = await this.em.findOne(friend_link_entity_1.FriendLink, { id, ...(admin ? { deletedAt: null } : publicLinks) }, { populate: ['logoMedia'] });
        if (!link)
            throw new common_1.NotFoundException((0, i18n_1.msg)('link.notFoundOrPrivate'));
        return this.serialize(link, admin);
    }
    async submission(requestId) {
        const link = await this.em.findOne(friend_link_entity_1.FriendLink, { requestId }, { populate: ['logoMedia'] });
        if (!link)
            throw new common_1.NotFoundException((0, i18n_1.msg)('link.submissionNotFound'));
        return link.deletedAt ? { state: 'deleted', id: link.id } : { state: 'saved', item: this.serialize(link, true) };
    }
    async metadata() {
        const [stats] = await this.em.execute(`select count(*)::int as links, count(*) filter(where is_featured)::int as featured,
        count(distinct substring(url from '^https?://([^/]+)'))::int as domains
        from friend_link where status='published' and deleted_at is null`);
        const settings = await this.em.findOneOrFail(link_settings_entity_1.LinkSettings, { id: 'default' });
        return { stats, rules: settings.rules, applicationsEnabled: settings.applicationsEnabled };
    }
    async settings() {
        const settings = await this.em.findOneOrFail(link_settings_entity_1.LinkSettings, { id: 'default' });
        return {
            rules: settings.rules,
            applicationsEnabled: settings.applicationsEnabled,
            revision: settings.revision,
            updatedAt: settings.updatedAt.toISOString(),
        };
    }
    async saveSettings(input) {
        await this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const settings = await em.findOneOrFail(link_settings_entity_1.LinkSettings, { id: 'default' }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (settings.revision !== input.revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('link.rulesChanged'));
            settings.rules = input.rules;
            if (input.applicationsEnabled !== undefined)
                settings.applicationsEnabled = input.applicationsEnabled;
            settings.revision++;
            settings.updatedAt = new Date();
            await em.flush();
        });
        return this.settings();
    }
    async save(id, input) {
        if (id !== null)
            (0, link_values_1.linkId)(id);
        if (id === null && (!input.name || !input.url || !input.requestId || input.revision !== undefined))
            throw new common_1.BadRequestException((0, i18n_1.msg)('link.createRequiresFields'));
        if (id !== null && (input.revision === undefined || input.requestId !== undefined))
            throw new common_1.BadRequestException((0, i18n_1.msg)('link.editRequiresRevision'));
        const values = (0, link_values_1.linkValues)(input), hash = (0, moment_values_1.submissionHash)(values);
        const savedId = await this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            if (id === null) {
                const prior = await em.findOne(friend_link_entity_1.FriendLink, { requestId: input.requestId });
                if (prior) {
                    if (prior.deletedAt || prior.requestHash !== hash)
                        throw new common_1.ConflictException((0, i18n_1.msg)('link.submissionHandled'));
                    return prior.id;
                }
            }
            const { logoMediaId, ...fields } = values;
            const current = id !== null
                ? await em.findOne(friend_link_entity_1.FriendLink, { id, deletedAt: null }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE })
                : null;
            if (id !== null && !current)
                throw new common_1.NotFoundException((0, i18n_1.msg)('link.notFoundOrDeleted'));
            if (current && current.revision !== input.revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('link.modifiedKeepInput'));
            const targetUrl = fields.url ?? current.url;
            if (id === null || targetUrl !== current.url) {
                const duplicate = await em.findOne(friend_link_entity_1.FriendLink, {
                    url: targetUrl,
                    deletedAt: null,
                    ...(id === null ? {} : { id: { $ne: id } }),
                });
                if (duplicate)
                    throw new common_1.BadRequestException((0, i18n_1.msg)('link.urlExists', { id: duplicate.id }));
            }
            if ((fields.status ?? current?.status) === 'published') {
                const published = await em.findOne(friend_link_entity_1.FriendLink, {
                    url: targetUrl,
                    ...publicLinks,
                    ...(id === null ? {} : { id: { $ne: id } }),
                });
                if (published)
                    throw new common_1.BadRequestException((0, i18n_1.msg)('link.urlPublished', { id: published.id }));
            }
            const targetMediaId = logoMediaId === undefined ? current?.logoMedia?.id : logoMediaId;
            const targetLogoUrl = fields.logoUrl === undefined ? current?.logoUrl : fields.logoUrl;
            if (targetMediaId && targetLogoUrl)
                throw new common_1.BadRequestException((0, i18n_1.msg)('link.logoExclusiveClear'));
            const media = targetMediaId ? await em.findOne(media_asset_entity_1.MediaAsset, { id: targetMediaId, deletedAt: null }) : null;
            if (targetMediaId && (!media || !media.mimeType.startsWith('image/') || media.width < 1 || media.height < 1))
                throw new common_1.BadRequestException((0, i18n_1.msg)('link.logoMediaInvalid'));
            const item = current ??
                em.create(friend_link_entity_1.FriendLink, {
                    name: input.name,
                    url: targetUrl,
                    requestId: input.requestId,
                    requestHash: hash,
                });
            Object.assign(item, fields);
            if (logoMediaId !== undefined)
                item.logoMedia = media;
            if (item.status === 'published' && !item.publishedAt)
                item.publishedAt = new Date();
            if (id !== null)
                item.revision++;
            await em.flush();
            await (0, media_references_1.synchronizeMediaReferences)(em, `link:${item.id}`, 'link', item.logoMedia ? [(0, media_references_1.mediaUrl)(item.logoMedia.id)] : [], { friendLink: item });
            await em.flush();
            return item.id;
        });
        return this.detail(savedId, true);
    }
    async remove(id, revision) {
        (0, link_values_1.linkId)(id);
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const item = await em.findOne(friend_link_entity_1.FriendLink, { id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!item)
                throw new common_1.NotFoundException((0, i18n_1.msg)('link.notFound'));
            if (item.deletedAt)
                return { ok: true };
            if (item.revision !== revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('link.changedBeforeDelete'));
            item.deletedAt = new Date();
            item.revision++;
            await em.nativeDelete(media_reference_entity_1.MediaReference, { friendLink: item });
            await em.flush();
            return { ok: true };
        });
    }
};
exports.LinkService = LinkService;
exports.LinkService = LinkService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], LinkService);
//# sourceMappingURL=link.service.js.map