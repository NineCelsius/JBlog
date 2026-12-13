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
exports.AdminOverviewService = void 0;
const postgresql_1 = require("@mikro-orm/postgresql");
const common_1 = require("@nestjs/common");
const comment_visibility_1 = require("../comment/comment-visibility");
const guestbook_values_1 = require("../guestbook/guestbook-values");
const site_time_zone_1 = require("../site/site-time-zone");
const admin_pending_1 = require("./admin-pending");
const TREND_DAYS = 30;
let AdminOverviewService = class AdminOverviewService {
    em;
    constructor(em) {
        this.em = em;
    }
    async pendingCounts() {
        const [row] = await this.em.getConnection().execute(admin_pending_1.PENDING_COUNTS_QUERY);
        return row;
    }
    async getOverview() {
        const connection = this.em.getConnection();
        const [counts, recent, trends] = await Promise.allSettled([
            connection.execute(`
        select
          (select count(*)::int from post where deleted_at is null) as "posts",
          (select count(*)::int from post where deleted_at is not null) as "trashed",
          (select count(*)::int from post where status='published' and deleted_at is null) as "published",
          (select count(*)::int from post where status='draft' and deleted_at is null) as "drafts",
          (select count(*)::int from post where status='archived' and deleted_at is null) as "archived",
          (select coalesce(sum(views),0)::int from post where status='published' and deleted_at is null) as "views",
          (select count(*)::int from comment) as "comments",
          ${admin_pending_1.PENDING_COUNT_SQL.pendingComments} as "pendingComments",
          (select count(*)::int from comment where status='spam') as "spamComments",
          (select count(*)::int from comment c join post p on p.id=c.post_id
            where p.status='published' and p.deleted_at is null and ${(0, comment_visibility_1.visibleCommentSql)('c')}) as "publicComments",
          (select count(*)::int from comment c where ${(0, comment_visibility_1.unansweredCommentSql)('c')}) as "unanswered",
          (select count(*)::int from flash_note) as "flashes",
          (select count(*)::int from flash_note where is_draft and not is_archived) as "flashDrafts",
          (select count(*)::int from moment where deleted_at is null) as "moments",
          (select count(*)::int from moment where status='draft' and deleted_at is null) as "momentDrafts",
          (select count(*)::int from gallery_photo where deleted_at is null) as "gallery",
          (select count(*)::int from gallery_photo where status='draft' and deleted_at is null) as "galleryDrafts",
          (select count(*)::int from project where deleted_at is null) as "projects",
          (select count(*)::int from project where status='draft' and deleted_at is null) as "projectDrafts",
          (select count(*)::int from friend_link where deleted_at is null) as "links",
          (select count(*)::int from friend_link where status='draft' and deleted_at is null) as "linkDrafts",
          ${admin_pending_1.PENDING_COUNT_SQL.pendingGuestbook} as "pendingGuestbook",
          (select count(*)::int from guestbook_message g where ${(0, guestbook_values_1.unansweredGuestbookSql)('g')}) as "unansweredGuestbook",
          ${admin_pending_1.PENDING_COUNT_SQL.pendingMomentComments} as "pendingMomentComments",
          ${admin_pending_1.PENDING_COUNT_SQL.pendingFlashComments} as "pendingFlashComments"
      `),
            connection.execute(`
        select * from (
          (select 'post' as domain,id::text,title,status::text,updated_at as "updatedAt"
            from post where deleted_at is null order by updated_at desc,id desc limit 12)
          union all (select 'flash',id,left(content,120),
            case when is_archived then 'archived' when is_draft then 'draft' else 'published' end,updated_at
            from flash_note order by updated_at desc,id desc limit 12)
          union all (select 'moment',id,left(content,120),status,updated_at
            from moment where deleted_at is null order by updated_at desc,id desc limit 12)
          union all (select 'gallery',id::text,title,status,updated_at
            from gallery_photo where deleted_at is null order by updated_at desc,id desc limit 12)
          union all (select 'project',id::text,title,status,updated_at
            from project where deleted_at is null order by updated_at desc,id desc limit 12)
          union all (select 'link',id::text,name,status,updated_at
            from friend_link where deleted_at is null order by updated_at desc,id desc limit 12)
        ) recent order by "updatedAt" desc,domain,id desc limit 12
      `),
            connection.execute(`
        with days as (
          select generate_series((now() at time zone ${site_time_zone_1.SITE_TIME_ZONE_SQL})::date - ${TREND_DAYS - 1}, (now() at time zone ${site_time_zone_1.SITE_TIME_ZONE_SQL})::date, interval '1 day')::date as day
        ),
        since as (select ((now() at time zone ${site_time_zone_1.SITE_TIME_ZONE_SQL})::date - ${TREND_DAYS - 1})::timestamp at time zone ${site_time_zone_1.SITE_TIME_ZONE_SQL} as at),
        content as (
          select (created_at at time zone ${site_time_zone_1.SITE_TIME_ZONE_SQL})::date as day, count(*)::int as total from (
            select created_at from post where deleted_at is null
            union all select created_at from flash_note
            union all select created_at from moment where deleted_at is null
            union all select created_at from gallery_photo where deleted_at is null
            union all select created_at from project where deleted_at is null
            union all select created_at from friend_link where deleted_at is null
          ) items where created_at >= (select at from since) group by 1
        ),
        interactions as (
          select (created_at at time zone ${site_time_zone_1.SITE_TIME_ZONE_SQL})::date as day, count(*)::int as total from (
            select created_at from comment
            union all select created_at from moment_comment where deleted_at is null
            union all select created_at from flash_comment
            union all select created_at from guestbook_message where deleted_at is null
          ) items where created_at >= (select at from since) group by 1
        )
        select to_char(d.day,'YYYY-MM-DD') as date, coalesce(c.total,0)::int as content, coalesce(i.total,0)::int as interactions
        from days d left join content c using(day) left join interactions i using(day) order by d.day
      `),
        ]);
        return {
            counts: counts.status === 'fulfilled' ? (counts.value[0] ?? null) : null,
            recentContent: recent.status === 'fulfilled'
                ? recent.value.map((item) => ({ ...item, updatedAt: new Date(item.updatedAt).toISOString() }))
                : null,
            trends: trends.status === 'fulfilled' ? trends.value : null,
            unavailable: [
                ...(counts.status === 'rejected' ? ['counts'] : []),
                ...(recent.status === 'rejected' ? ['recentContent'] : []),
                ...(trends.status === 'rejected' ? ['trends'] : []),
            ],
        };
    }
};
exports.AdminOverviewService = AdminOverviewService;
exports.AdminOverviewService = AdminOverviewService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], AdminOverviewService);
//# sourceMappingURL=admin-overview.service.js.map