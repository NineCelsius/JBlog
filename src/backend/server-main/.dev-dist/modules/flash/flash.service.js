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
exports.FlashService = exports.visibleToVisitor = void 0;
const core_1 = require("@mikro-orm/core");
const postgresql_1 = require("@mikro-orm/postgresql");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const business_exception_1 = require("../../common/exceptions/business.exception");
const flash_comment_entity_1 = require("../../entities/flash-comment.entity");
const comment_policy_entity_1 = require("../../entities/comment-policy.entity");
const flash_like_entity_1 = require("../../entities/flash-like.entity");
const flash_note_entity_1 = require("../../entities/flash-note.entity");
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const media_references_1 = require("../media/media-references");
const public_author_id_1 = require("../../common/utils/public-author-id");
const moment_values_1 = require("../moment/moment-values");
const owner_events_1 = require("../operations/owner-events");
const site_1 = require("../../common/constants/site");
const i18n_1 = require("../../common/i18n");
const site_time_zone_1 = require("../site/site-time-zone");
const flash_query_1 = require("./flash-query");
Object.defineProperty(exports, "visibleToVisitor", { enumerable: true, get: function () { return flash_query_1.visibleToVisitor; } });
let FlashService = class FlashService {
    em;
    config;
    constructor(em, config) {
        this.em = em;
        this.config = config;
    }
    authorId(visitorIdHash) {
        return (0, public_author_id_1.publicAuthorId)(this.config.getOrThrow('JWT_ACCESS_SECRET'), 'flash-comment', visitorIdHash);
    }
    async page(where, query, visitor) {
        const [notes, total] = await this.em.findAndCount(flash_note_entity_1.FlashNote, where, {
            populate: ['comments'],
            orderBy: [...flash_query_1.PUBLIC_ORDER],
            limit: query.pageSize,
            offset: (query.page - 1) * query.pageSize,
        });
        return { items: await this.serialize(notes, visitor), total, page: query.page, pageSize: query.pageSize };
    }
    async filterZone(query) {
        return query.date || query.from || query.to ? (0, site_time_zone_1.readSiteTimeZone)(this.em) : site_time_zone_1.DEFAULT_SITE_TIME_ZONE;
    }
    async findMany(query, visitor = '') {
        return this.page((0, flash_query_1.buildFlashPublicWhere)(query, await this.filterZone(query)), query, visitor);
    }
    async findOne(id, visitor = '') {
        const note = await this.em.findOne(flash_note_entity_1.FlashNote, { id, userId: site_1.SITE_OWNER_ID, isDraft: false, isArchived: false }, { populate: ['comments'] });
        if (!note)
            throw new business_exception_1.BusinessException(flash_query_1.FLASH_NOT_FOUND, (0, i18n_1.msg)('flash.notFound'), common_1.HttpStatus.NOT_FOUND);
        return (await this.serialize([note], visitor))[0];
    }
    async search(query, visitor = '') {
        return this.page((0, flash_query_1.buildFlashSearchWhere)(query, await this.filterZone(query)), query, visitor);
    }
    async overview(visitor = '', now = new Date()) {
        const connection = this.em.getConnection();
        const zone = await (0, site_time_zone_1.readSiteTimeZone)(this.em);
        const today = (0, site_time_zone_1.zonedParts)(now, zone);
        const monthStart = (0, site_time_zone_1.zonedDayStart)(today.year, today.month, 1, zone);
        const nextMonth = (0, site_time_zone_1.zonedDayStart)(today.year, today.month + 1, 1, zone);
        const yearStart = (0, site_time_zone_1.zonedDayStart)(today.year, 1, 1, zone);
        const monthDay = (0, site_time_zone_1.siteDay)(now, zone).slice(5, 10);
        const owner = site_1.SITE_OWNER_ID;
        const excerpt = `id, left(content, ${flash_query_1.RECOLLECTION_EXCERPT}) as content, created_at`;
        const [[stats], dates, tags, [onThisDay], recollections, likes] = await Promise.all([
            connection.execute(`select count(*)::int as total,
        (count(*) filter (where created_at >= ? and created_at < ?))::int as "monthCount"
        from flash_note where ${flash_query_1.PUBLIC_SQL}`, [monthStart, nextMonth, owner]),
            connection.execute(`select to_char(created_at at time zone ?, 'YYYY-MM-DD') as date, count(*)::int as count
        from flash_note where ${flash_query_1.PUBLIC_SQL} group by date order by date desc`, [zone, owner]),
            connection.execute(`select tag as name, count(*)::int as count
        from flash_note cross join lateral jsonb_array_elements_text(tags) as tag
        where ${flash_query_1.PUBLIC_SQL} group by tag order by count desc, tag asc`, [owner]),
            connection.execute(`select ${excerpt} from flash_note where ${flash_query_1.PUBLIC_SQL}
        and to_char(created_at at time zone ?, 'MM-DD') = ? and created_at < ?
        order by created_at desc, id desc limit 1`, [owner, zone, monthDay, yearStart]),
            connection.execute(`select ${excerpt} from flash_note where ${flash_query_1.PUBLIC_SQL} order by random() limit ${flash_query_1.RECOLLECTION_LIMIT}`, [owner]),
            visitor
                ? connection.execute(`select l.flash_note_id as id from flash_like l join flash_note n on n.id = l.flash_note_id
            where l.visitor_id_hash = ? and n.user_id = ? and n.is_draft = false and n.is_archived = false
            order by l.flash_note_id`, [visitor, owner])
                : Promise.resolve([]),
        ]);
        return {
            total: stats?.total ?? 0,
            monthCount: stats?.monthCount ?? 0,
            dates,
            tags,
            onThisDay: onThisDay ? (0, flash_query_1.formatFlashRecollection)(onThisDay) : null,
            recollections: recollections.map(flash_query_1.formatFlashRecollection),
            likedIds: likes.map((like) => like.id),
        };
    }
    async toggleLike(id, visitorIdHash) {
        return this.em.transactional(async (em) => {
            const note = await em.findOne(flash_note_entity_1.FlashNote, { id, userId: site_1.SITE_OWNER_ID, isDraft: false, isArchived: false }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!note)
                throw new business_exception_1.BusinessException(flash_query_1.FLASH_NOT_FOUND, (0, i18n_1.msg)('flash.notFound'), common_1.HttpStatus.NOT_FOUND);
            const existing = await em.findOne(flash_like_entity_1.FlashLike, { flashNote: note, visitorIdHash });
            if (existing) {
                em.remove(existing);
                note.likes = Math.max(0, note.likes - 1);
            }
            else {
                em.create(flash_like_entity_1.FlashLike, { flashNote: note, visitorIdHash, createdAt: new Date() });
                note.likes += 1;
            }
            await em.flush();
            return { liked: !existing, likes: note.likes };
        });
    }
    async addComment(id, dto, visitorIdHash) {
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const note = await em.findOne(flash_note_entity_1.FlashNote, { id, userId: site_1.SITE_OWNER_ID, isDraft: false, isArchived: false }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!note)
                throw new business_exception_1.BusinessException(flash_query_1.FLASH_NOT_FOUND, (0, i18n_1.msg)('flash.notFound'), common_1.HttpStatus.NOT_FOUND);
            const policy = await em.findOne(comment_policy_entity_1.CommentPolicy, { id: 'default' }, { refresh: true });
            const comment = em.create(flash_comment_entity_1.FlashComment, {
                flashNote: note,
                authorId: visitorIdHash,
                authorName: dto.authorName,
                authorAvatar: dto.authorAvatar === undefined ? flash_query_1.DEFAULT_AVATAR : (0, moment_values_1.momentUrl)(dto.authorAvatar, true, true),
                content: dto.content,
                status: policy?.requireApproval ? 'pending' : 'published',
                createdAt: new Date(),
            });
            await em.flush();
            await (0, media_references_1.synchronizeMediaReferences)(em, `flash-comment:${comment.id}`, 'flash-comment', [comment.authorAvatar], {
                flashNote: note,
                flashComment: comment,
            });
            await em.flush();
            await (0, owner_events_1.recordOwnerEvent)(em, 'flash-comment', comment.id, comment.status === 'pending' ? 'pending_review' : 'new_comment');
            return this.commentDto(comment);
        });
    }
    commentDto(comment) {
        return {
            id: comment.id,
            authorId: this.authorId(comment.authorId),
            authorName: comment.authorName,
            authorAvatar: comment.authorAvatar,
            content: comment.content,
            createdAt: comment.createdAt.toISOString(),
            moderationStatus: comment.status,
        };
    }
    async serialize(notes, visitor, admin = false) {
        const ids = (0, media_references_1.managedMediaIds)(notes.map((note) => note.images));
        const assets = ids.length ? await this.em.find(media_asset_entity_1.MediaAsset, { id: { $in: ids } }) : [];
        const descriptions = new Map(assets.map((asset) => [asset.id, asset.alt]));
        const likes = visitor && notes.length
            ? await this.em.find(flash_like_entity_1.FlashLike, { visitorIdHash: visitor, flashNote: { $in: notes.map((note) => note.id) } })
            : [];
        const liked = new Set(likes.map((like) => like.flashNote.id));
        return notes.map((note) => this.toDto(note, liked.has(note.id), descriptions, visitor, admin));
    }
    toDto(note, liked, descriptions, visitor, admin) {
        const comments = note.comments.getItems();
        return {
            id: note.id,
            userId: note.userId,
            content: note.content,
            tags: note.tags,
            images: note.images,
            imageAlts: note.images.map((url) => descriptions.get((0, media_references_1.managedMediaIds)([url])[0] ?? '') ?? ''),
            type: note.type,
            createdAt: note.createdAt.toISOString(),
            updatedAt: note.updatedAt.toISOString(),
            likes: note.likes,
            liked,
            commentCount: comments.filter((c) => c.status === 'published').length,
            comments: comments
                .filter((c) => admin || (0, flash_query_1.visibleToVisitor)(c, visitor))
                .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())
                .map((c) => this.commentDto(c)),
            isPinned: note.isPinned,
            isArchived: note.isArchived,
            isDraft: note.isDraft,
        };
    }
};
exports.FlashService = FlashService;
exports.FlashService = FlashService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        config_1.ConfigService])
], FlashService);
//# sourceMappingURL=flash.service.js.map