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
exports.GuestbookReadService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const core_1 = require("@mikro-orm/core");
const guestbook_message_entity_1 = require("../../entities/guestbook-message.entity");
const guestbook_reaction_entity_1 = require("../../entities/guestbook-reaction.entity");
const node_crypto_1 = require("node:crypto");
const guestbook_values_1 = require("./guestbook-values");
const i18n_1 = require("../../common/i18n");
const site_time_zone_1 = require("../site/site-time-zone");
const SITE_DAY_ZONE = `${site_time_zone_1.SITE_TIME_ZONE_SQL} as zone(name)`;
let GuestbookReadService = class GuestbookReadService {
    em;
    constructor(em) {
        this.em = em;
    }
    async require(id, visitor = '', admin = false) {
        const note = await this.em.findOne(guestbook_message_entity_1.GuestbookMessage, { $and: [{ id: (0, guestbook_values_1.guestbookId)(id) }, admin ? { deletedAt: null } : (0, guestbook_values_1.visibleGuestbook)(visitor)] }, { populate: ['replyTo'], refresh: true });
        if (!note)
            throw new common_1.NotFoundException((0, i18n_1.msg)('guestbook.notFoundOrHidden'));
        return note;
    }
    async detail(id, visitor = '', admin = false) {
        return (await this.serialize([await this.require(id, visitor, admin)], visitor, admin))[0];
    }
    async dateZone(query) {
        return query.date ? (0, site_time_zone_1.readSiteTimeZone)(this.em) : undefined;
    }
    async list(query, visitor = '') {
        const filters = [(0, guestbook_values_1.visibleGuestbook)(visitor), (0, guestbook_values_1.guestbookFilter)(query, await this.dateZone(query))];
        const total = await this.em.count(guestbook_message_entity_1.GuestbookMessage, { $and: filters });
        const rows = await this.em.find(guestbook_message_entity_1.GuestbookMessage, { $and: [...filters, ...(query.before ? [(0, guestbook_values_1.decodeGuestbookCursor)(query.before, query)] : [])] }, { populate: ['replyTo'], orderBy: { createdAt: 'desc', id: 'desc' }, limit: query.pageSize + 1 });
        const items = rows.slice(0, query.pageSize);
        return {
            items: await this.serialize(items, visitor),
            total,
            nextCursor: rows.length > query.pageSize && items.length ? (0, guestbook_values_1.encodeGuestbookCursor)(items.at(-1), query) : null,
        };
    }
    async adminList(query) {
        const [items, total] = await this.em.findAndCount(guestbook_message_entity_1.GuestbookMessage, {
            $and: [
                { deletedAt: null },
                (0, guestbook_values_1.guestbookFilter)(query, await this.dateZone(query)),
                ...(query.status && query.status !== 'all' ? [{ status: query.status }] : []),
                ...(query.unanswered === 'true'
                    ? [
                        {
                            [(0, core_1.raw)((alias) => `${alias}.id in (select g.id from guestbook_message g where ${(0, guestbook_values_1.unansweredGuestbookSql)('g')})`)]: true,
                        },
                    ]
                    : []),
            ],
        }, {
            populate: ['replyTo'],
            orderBy: { createdAt: 'desc', id: 'desc' },
            limit: query.pageSize,
            offset: (query.page - 1) * query.pageSize,
        });
        return { items: await this.serialize(items, '', true), total, page: query.page, pageSize: query.pageSize };
    }
    async serialize(notes, visitor = '', admin = false) {
        if (!notes.length)
            return [];
        const reactions = await this.em.execute(`select message_id,emoji,count(*)::int as count,bool_or(visitor_id_hash=?) as reacted from guestbook_reaction where message_id in (${notes.map(() => '?').join(',')}) group by message_id,emoji`, [visitor || '__anonymous__', ...notes.map((note) => note.id)]);
        return notes.map((note) => {
            const parent = note.replyTo;
            const parentVisible = !!parent &&
                (admin ||
                    (!parent.deletedAt &&
                        (parent.status === 'published' ||
                            (parent.status === 'pending' && !!visitor && parent.visitorIdHash === visitor))));
            return {
                id: note.id,
                author: note.author,
                avatar: note.avatar,
                content: note.content,
                createdAt: note.createdAt.toISOString(),
                isOwner: note.isOwner,
                isPinned: note.isPinned,
                browser: note.browser ?? undefined,
                region: note.region ?? undefined,
                moderationStatus: note.status,
                replyTo: parentVisible
                    ? {
                        id: parent.id,
                        author: parent.author,
                        content: parent.content,
                        ...(admin ? { status: parent.status, deleted: !!parent.deletedAt } : {}),
                    }
                    : null,
                replyUnavailable: !!parent && !parentVisible,
                reactions: reactions
                    .filter((item) => item.message_id === note.id)
                    .sort((a, b) => guestbook_reaction_entity_1.GUESTBOOK_REACTIONS.indexOf(a.emoji) -
                    guestbook_reaction_entity_1.GUESTBOOK_REACTIONS.indexOf(b.emoji))
                    .map(({ emoji, count, reacted }) => ({ emoji, count, reacted })),
                ...(admin ? { revision: note.revision, updatedAt: note.updatedAt.toISOString() } : {}),
            };
        });
    }
    async metadata(visitor = '', locale = i18n_1.DEFAULT_API_LOCALE) {
        const [stats] = await this.em.execute(`select count(*)::int as messages,count(distinct case when is_owner then '__owner__' else visitor_id_hash end)::int as members,count(*) filter(where created_at>=now()-interval '30 days')::int as recent,count(*) filter(where (created_at at time zone zone.name)::date=(now() at time zone zone.name)::date)::int as today from guestbook_message cross join ${SITE_DAY_ZONE} where status='published' and deleted_at is null`);
        const members = await this.em.execute(`with visible as (select *,case when is_owner then '__owner__' else visitor_id_hash end as member from guestbook_message where status='published' and deleted_at is null), totals as (select member,count(*)::int as count from visible group by member), latest as (select distinct on(member) member,author,avatar,is_owner from visible order by member,created_at desc,id desc) select latest.*,totals.count from latest join totals using(member) order by totals.count desc,latest.member limit 6`);
        const pinned = await this.em.findOne(guestbook_message_entity_1.GuestbookMessage, { ...guestbook_values_1.PUBLIC_GUESTBOOK, isPinned: true }, { populate: ['replyTo'] });
        return {
            stats,
            pinned: pinned ? (await this.serialize([pinned], visitor))[0] : null,
            members: members.map((row) => ({
                id: (0, node_crypto_1.createHash)('sha256')
                    .update('member:' + row.member)
                    .digest('hex')
                    .slice(0, 20),
                name: row.author,
                avatar: row.avatar,
                messageCount: row.count,
                isOwner: row.is_owner,
            })),
            rules: (0, guestbook_values_1.guestbookRules)(locale),
        };
    }
};
exports.GuestbookReadService = GuestbookReadService;
exports.GuestbookReadService = GuestbookReadService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], GuestbookReadService);
//# sourceMappingURL=guestbook-read.service.js.map