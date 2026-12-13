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
exports.MomentReadService = exports.momentCommentDto = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const core_1 = require("@mikro-orm/core");
const moment_entity_1 = require("../../entities/moment.entity");
const moment_like_entity_1 = require("../../entities/moment-like.entity");
const moment_comment_entity_1 = require("../../entities/moment-comment.entity");
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const moment_values_1 = require("./moment-values");
const media_references_1 = require("../media/media-references");
const i18n_1 = require("../../common/i18n");
const site_time_zone_1 = require("../site/site-time-zone");
const moment_query_1 = require("./moment-query");
Object.defineProperty(exports, "momentCommentDto", { enumerable: true, get: function () { return moment_query_1.momentCommentDto; } });
function anniversaryWindow(now, zone) {
    const today = (0, site_time_zone_1.zonedParts)(now, zone);
    if (new Date(Date.UTC(today.year - 1, today.month - 1, today.day)).getUTCDate() !== today.day)
        return null;
    return {
        from: (0, site_time_zone_1.zonedDayStart)(today.year - 1, today.month, today.day, zone),
        until: (0, site_time_zone_1.zonedDayStart)(today.year - 1, today.month, today.day + 1, zone),
    };
}
let MomentReadService = class MomentReadService {
    em;
    constructor(em) {
        this.em = em;
    }
    async list(query, visitor = '', admin = false) {
        const where = {
            $and: [
                (0, moment_values_1.momentWhere)(query, admin, query.date ? await (0, site_time_zone_1.readSiteTimeZone)(this.em) : undefined),
                ...(admin && 'status' in query && query.status && query.status !== 'all' ? [{ status: query.status }] : []),
            ],
        };
        const pinnedFirst = query.pinnedFirst !== false;
        const keyset = await this.keyset(query.after, pinnedFirst);
        const options = {
            populate: ['linkedArticle'],
            fields: [...moment_query_1.LINKED_ARTICLE_FIELDS],
            orderBy: {
                ...(pinnedFirst ? { isPinned: 'desc' } : {}),
                publishedAt: 'desc',
                createdAt: 'desc',
                id: 'desc',
            },
            limit: query.pageSize,
        };
        const [items, total] = keyset
            ? await Promise.all([this.em.find(moment_entity_1.Moment, { $and: [where, keyset] }, options), this.em.count(moment_entity_1.Moment, where)])
            : await this.em.findAndCount(moment_entity_1.Moment, where, { ...options, offset: (query.page - 1) * query.pageSize });
        const last = items.at(-1);
        return {
            items: await this.serialize(items, visitor, admin),
            total,
            page: query.page,
            pageSize: query.pageSize,
            nextCursor: last ? `${last.isPinned ? 1 : 0}.${last.id}` : null,
        };
    }
    async keyset(after, pinnedFirst) {
        if (!after)
            return null;
        const [flag, id] = after.split('.');
        const anchor = await this.em.count(moment_entity_1.Moment, { id, publishedAt: { $ne: null } });
        if (!anchor)
            return null;
        const left = (alias) => pinnedFirst
            ? `(${alias}.is_pinned, ${alias}.published_at, ${alias}.created_at, ${alias}.id)`
            : `(${alias}.published_at, ${alias}.created_at, ${alias}.id)`;
        const right = pinnedFirst
            ? '(select ?::boolean, m.published_at, m.created_at, m.id from moment m where m.id = ?)'
            : '(select m.published_at, m.created_at, m.id from moment m where m.id = ?)';
        const params = pinnedFirst ? [flag === '1', id] : [id];
        return { [(0, core_1.raw)((alias) => `(${left(alias)} < ${right})`, params)]: true };
    }
    async require(id, admin = false) {
        const note = await this.em.findOne(moment_entity_1.Moment, { id, ...(admin ? { deletedAt: null } : moment_values_1.publicMoments) }, { populate: ['linkedArticle'], fields: [...moment_query_1.LINKED_ARTICLE_FIELDS], refresh: true });
        if (!note)
            throw new common_1.NotFoundException((0, i18n_1.msg)('moment.notFoundOrPrivate'));
        return note;
    }
    async detail(id, visitor = '', admin = false) {
        return (await this.serialize([await this.require(id, admin)], visitor, admin))[0];
    }
    async submission(requestId) {
        const note = await this.em.findOne(moment_entity_1.Moment, { requestId, deletedAt: null });
        if (!note)
            throw new common_1.NotFoundException((0, i18n_1.msg)('moment.submissionNotFound'));
        return this.detail(note.id, '', true);
    }
    async navigation(id) {
        const current = await this.require(id);
        const date = current.publishedAt ?? current.createdAt;
        const nearest = async (direction) => {
            const comparison = direction === 'asc' ? '$gt' : '$lt';
            const note = await this.em.findOne(moment_entity_1.Moment, {
                ...moment_values_1.publicMoments,
                $or: [
                    { publishedAt: { [comparison]: date } },
                    { publishedAt: date, createdAt: { [comparison]: current.createdAt } },
                    { publishedAt: date, createdAt: current.createdAt, id: { [comparison]: id } },
                ],
            }, { orderBy: { publishedAt: direction, createdAt: direction, id: direction } });
            return note ? { id: note.id, content: note.content.slice(0, 160) } : null;
        };
        const [prev, next] = await Promise.all([nearest('asc'), nearest('desc')]);
        return { prev, next };
    }
    async adminComments(query) {
        const [items, total] = await this.em.findAndCount(moment_comment_entity_1.MomentComment, {
            deletedAt: null,
            moment: { deletedAt: null },
            ...(query.status && query.status !== 'all' ? { status: query.status } : {}),
        }, {
            populate: ['moment', 'replyTo'],
            orderBy: { createdAt: 'desc', id: 'desc' },
            limit: query.pageSize,
            offset: (query.page - 1) * query.pageSize,
        });
        return {
            items: items.map((comment) => ({
                ...(0, moment_query_1.momentCommentDto)(comment, true),
                momentId: comment.moment.id,
                momentContent: comment.moment.content.slice(0, 160),
                momentStatus: comment.moment.status,
            })),
            total,
            page: query.page,
            pageSize: query.pageSize,
        };
    }
    async comments(id, query, visitor = '', admin = false) {
        await this.require(id, admin);
        const where = { moment: id, deletedAt: null };
        if (!admin)
            where.$or = [{ status: 'published' }, { status: 'pending', visitorIdHash: visitor || '__anonymous__' }];
        const [items, total] = await this.em.findAndCount(moment_comment_entity_1.MomentComment, where, {
            populate: ['replyTo'],
            orderBy: { createdAt: 'asc', id: 'asc' },
            limit: query.pageSize,
            offset: (query.page - 1) * query.pageSize,
        });
        return {
            items: items.map((comment) => (0, moment_query_1.momentCommentDto)(comment, admin)),
            total,
            page: query.page,
            pageSize: query.pageSize,
        };
    }
    async commentLocation(id, commentId) {
        await this.require(id, true);
        const target = await this.em.findOne(moment_comment_entity_1.MomentComment, { id: commentId, moment: id, deletedAt: null });
        if (!target)
            throw new common_1.NotFoundException((0, i18n_1.msg)('moment.commentTargetInvalid'));
        const preceding = await this.em.count(moment_comment_entity_1.MomentComment, {
            moment: id,
            deletedAt: null,
            $or: [{ createdAt: { $lt: target.createdAt } }, { createdAt: target.createdAt, id: { $lt: target.id } }],
        });
        return { commentId, page: Math.floor(preceding / 15) + 1, pageSize: 15 };
    }
    async overview() {
        const connection = this.em.getConnection();
        const zone = await (0, site_time_zone_1.readSiteTimeZone)(this.em);
        const window = anniversaryWindow(new Date(), zone);
        const [[stats], topics, dates, photos, recent, anniversary, locations] = await Promise.all([
            connection.execute(`
      select count(*)::int as "totalMoments", coalesce(sum(likes),0)::int as "totalLikes",
      (select count(*)::int from moment_comment c join moment m on m.id=c.moment_id
       where m.status='published' and m.deleted_at is null and c.status='published' and c.deleted_at is null) as "totalComments"
      from moment where status='published' and deleted_at is null`),
            connection.execute(`
      select topic as name,count(*)::int as count from moment cross join lateral jsonb_array_elements_text(topics) topic
      where status='published' and deleted_at is null group by topic order by count desc,topic asc`),
            connection.execute(`select to_char(published_at at time zone ?,'YYYY-MM-DD') as date,count(*)::int as count
      from moment where status='published' and deleted_at is null group by date order by date desc`, [zone]),
            this.em.fork().find(moment_entity_1.Moment, { ...moment_values_1.publicMoments, [(0, core_1.raw)((alias) => `jsonb_array_length(${alias}.images)`)]: { $gt: 0 } }, {
                fields: ['id', 'images'],
                orderBy: { likes: 'desc', publishedAt: 'desc', id: 'desc' },
                limit: 9,
            }),
            this.em.fork().find(moment_entity_1.Moment, moment_values_1.publicMoments, {
                fields: [...moment_query_1.RECOLLECTION_FIELDS],
                orderBy: { [(0, core_1.raw)('random()')]: 'asc' },
                limit: 12,
            }),
            window
                ? this.em
                    .fork()
                    .findOne(moment_entity_1.Moment, { ...moment_values_1.publicMoments, publishedAt: { $gte: window.from, $lt: window.until } }, { fields: [...moment_query_1.RECOLLECTION_FIELDS], orderBy: { publishedAt: 'desc', id: 'desc' } })
                : Promise.resolve(null),
            connection.execute(moment_query_1.MOMENT_LOCATIONS_SQL),
        ]);
        if (anniversary && !recent.some((item) => item.id === anniversary.id))
            recent.push(anniversary);
        return {
            stats,
            topics,
            dates,
            locations,
            photos: photos.map((note) => ({ src: note.images[0], momentId: note.id })),
            recollections: recent.map(moment_query_1.recollectionDto),
        };
    }
    async serialize(items, visitor, admin) {
        if (!items.length)
            return [];
        const ids = items.map((item) => item.id);
        const marks = ids.map(() => '?').join(',');
        const connection = this.em.getConnection();
        const visibility = admin ? 'true' : "(c.status='published' or (c.status='pending' and c.visitor_id_hash=?))";
        const comments = await connection.execute(`
      select * from (select c.*,r.author as reply_author,r.status as reply_status,r.deleted_at as reply_deleted_at,
      row_number() over(partition by c.moment_id order by c.created_at desc,c.id desc) as sequence
      from moment_comment c left join moment_comment r on r.id=c.reply_to_id
      where c.moment_id in (${marks}) and c.deleted_at is null and ${visibility}) ranked where sequence <= 3`, [...ids, ...(admin ? [] : [visitor || '__anonymous__'])]);
        const counts = await connection.execute(`
      select moment_id,count(*)::int as count from moment_comment where moment_id in (${marks})
      and status='published' and deleted_at is null group by moment_id`, ids);
        const reactions = await connection.execute(`select moment_id,emoji,count(*)::int as count,bool_or(visitor_id_hash=?) as reacted from moment_reaction
      where moment_id in (${marks}) group by moment_id,emoji`, [visitor || '__anonymous__', ...ids]);
        const likes = visitor ? await this.em.find(moment_like_entity_1.MomentLike, { moment: { $in: ids }, visitorIdHash: visitor }) : [];
        const liked = new Set(likes.map((like) => like.moment.id));
        const mediaIds = (0, media_references_1.managedMediaIds)(items.map((item) => item.images));
        const media = mediaIds.length ? await this.em.find(media_asset_entity_1.MediaAsset, { id: { $in: mediaIds } }) : [];
        const alts = new Map(media.map((asset) => [asset.id, asset.alt]));
        return items.map((note) => (0, moment_query_1.formatMomentItem)(note, comments, counts, liked, alts, admin, reactions));
    }
};
exports.MomentReadService = MomentReadService;
exports.MomentReadService = MomentReadService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], MomentReadService);
//# sourceMappingURL=moment-read.service.js.map