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
exports.PostDiscoveryService = void 0;
const postgresql_1 = require("@mikro-orm/postgresql");
const common_1 = require("@nestjs/common");
const post_entity_1 = require("../../entities/post.entity");
const comment_visibility_1 = require("../comment/comment-visibility");
const i18n_1 = require("../../common/i18n");
const site_time_zone_1 = require("../site/site-time-zone");
function archiveItem(row) {
    return {
        id: row.id,
        slug: row.slug,
        seoNoindex: row.seo_noindex,
        title: row.title,
        folder: row.folder,
        date: new Date(row.published_at).toISOString(),
        updatedAt: new Date(row.updated_at).toISOString(),
    };
}
const CONTENT_UPDATED_AT_SQL = `greatest(p.published_at, coalesce((select r.created_at from post_revision r
  where r.post_id = p.id and r.revision = p.revision), p.published_at)) as updated_at`;
function siteAgeDays(row) {
    const launchedAt = row?.launched_at ?? row?.first_published;
    if (!launchedAt)
        return 0;
    const timeZone = (0, site_time_zone_1.siteTimeZoneOf)({ timeZone: row?.time_zone ?? undefined });
    const start = Date.parse(`${launchedAt}T00:00:00Z`);
    if (Number.isNaN(start))
        return 0;
    const today = Date.parse(`${(0, site_time_zone_1.siteDay)(new Date(Date.now()), timeZone)}T00:00:00Z`);
    return Math.max(0, Math.round((today - start) / 86400000));
}
let PostDiscoveryService = class PostDiscoveryService {
    em;
    constructor(em) {
        this.em = em;
    }
    async metadata(includeArchive = true) {
        const [archive, tags, categories, sums, commentCount, activity, launch] = await Promise.all([
            includeArchive
                ? this.em.execute(`select p.id, p.slug, p.seo_noindex, p.title, p.folder, p.published_at, ${CONTENT_UPDATED_AT_SQL}
            from post p where p.status = 'published' and p.deleted_at is null order by p.published_at desc, p.id desc`)
                : Promise.resolve(undefined),
            this.em.execute("select t.label,t.slug,t.color,count(*)::int as count from post_tag t join post_tag_map m on m.post_tag_id=t.id join post p on p.id=m.post_id where p.status='published' and p.deleted_at is null group by t.id order by count desc,t.label"),
            this.em.execute("select folder as name,count(*)::int as count from post where status='published' and deleted_at is null group by folder order by count desc,folder"),
            this.em.execute("select count(*)::int as posts,coalesce(sum(views),0)::int as views from post where status='published' and deleted_at is null"),
            this.em.execute(`select count(*)::int as count from comment c join post p on p.id=c.post_id where p.status='published' and p.deleted_at is null and ${(0, comment_visibility_1.visibleCommentSql)('c')}`),
            this.em.execute(`
        with days as (select generate_series(date_trunc('week',now() at time zone ${site_time_zone_1.SITE_TIME_ZONE_SQL}) - interval '98 days', date_trunc('week',now() at time zone ${site_time_zone_1.SITE_TIME_ZONE_SQL}) + interval '6 days', interval '1 day')::date as day),
        articles as (select (published_at at time zone ${site_time_zone_1.SITE_TIME_ZONE_SQL})::date as day,count(*)::int as total from post where status='published' and deleted_at is null and published_at >= (date_trunc('week',now() at time zone ${site_time_zone_1.SITE_TIME_ZONE_SQL}) - interval '98 days') at time zone ${site_time_zone_1.SITE_TIME_ZONE_SQL} group by 1),
        comments as (select (c.created_at at time zone ${site_time_zone_1.SITE_TIME_ZONE_SQL})::date as day,count(*)::int as total from comment c join post p on p.id=c.post_id where p.status='published' and p.deleted_at is null and ${(0, comment_visibility_1.visibleCommentSql)('c')} and c.created_at >= (date_trunc('week',now() at time zone ${site_time_zone_1.SITE_TIME_ZONE_SQL}) - interval '98 days') at time zone ${site_time_zone_1.SITE_TIME_ZONE_SQL} group by 1)
        select to_char(d.day,'YYYY-MM-DD') as date,coalesce(a.total,0)::int as articles,coalesce(c.total,0)::int as comments from days d left join articles a using(day) left join comments c using(day) order by d.day
      `),
            this.em.execute(`select nullif(s.values->>'launchedAt','') as launched_at, to_char(min(p.published_at) at time zone ${site_time_zone_1.SITE_TIME_ZONE_SQL},'YYYY-MM-DD') as first_published, ${site_time_zone_1.SITE_TIME_ZONE_SQL} as time_zone from site_settings s left join post p on p.status='published' and p.deleted_at is null where s.id='default' group by s.values`),
        ]);
        return {
            tags,
            categories,
            activity,
            stats: {
                posts: sums[0]?.posts ?? 0,
                views: sums[0]?.views ?? 0,
                comments: commentCount[0]?.count ?? 0,
                tags: tags.length,
                siteAgeDays: siteAgeDays(launch[0]),
            },
            ...(archive ? { archive: archive.map(archiveItem) } : {}),
        };
    }
    async archive(query) {
        const [result] = await this.em.execute(`with public_posts as (
        select p.id,p.slug,p.seo_noindex,p.title,p.folder,p.published_at,${CONTENT_UPDATED_AT_SQL},
          extract(year from p.published_at at time zone ${site_time_zone_1.SITE_TIME_ZONE_SQL})::int as year
        from post p where p.status='published' and p.deleted_at is null
      ), period as (
        select make_date(?::int,coalesce(?::int,1),1) as start_date,
          case when ?::int is null then interval '1 year' else interval '1 month' end as duration
      ), selected as (
        select public_posts.* from public_posts cross join period
        where period.start_date is null or (
          published_at >= period.start_date::timestamp at time zone ${site_time_zone_1.SITE_TIME_ZONE_SQL}
          and published_at < (period.start_date + period.duration) at time zone ${site_time_zone_1.SITE_TIME_ZONE_SQL}
        )
      ),
      page_items as (select * from selected order by published_at desc,id desc limit ? offset ?),
      year_counts as (select year,count(*)::int as count from public_posts group by year)
      select coalesce((select jsonb_agg(to_jsonb(p) order by published_at desc,id desc) from page_items p),'[]'::jsonb) as items,
        (select count(*)::int from selected) as total,
        coalesce((select jsonb_agg(to_jsonb(y) order by year desc) from year_counts y),'[]'::jsonb) as years`, [query.year ?? null, query.month ?? null, query.month ?? null, query.pageSize, (query.page - 1) * query.pageSize]);
        return {
            items: (result?.items ?? []).map(archiveItem),
            total: result?.total ?? 0,
            page: query.page,
            pageSize: query.pageSize,
            years: result?.years ?? [],
        };
    }
    async navigation(id, scope = 'all') {
        const current = await this.em.findOne(post_entity_1.Post, { id, status: 'published', deletedAt: null }, { fields: ['id', 'publishedAt', 'folder'] });
        if (!current)
            throw new common_1.NotFoundException((0, i18n_1.msg)('post.notFound'));
        if (scope !== 'auto')
            return this.adjacent(current, scope);
        if (current.folder?.trim()) {
            const inFolder = await this.adjacent(current, 'folder');
            if (inFolder.prev || inFolder.next)
                return { ...inFolder, fallback: false };
        }
        return { ...(await this.adjacent(current, 'all')), fallback: true };
    }
    async adjacent(current, scope) {
        const id = current.id;
        if (scope === 'folder' && !current.folder?.trim())
            return { prev: null, next: null };
        const folderFilter = scope === 'folder' ? { folder: current.folder } : {};
        const fields = ['id', 'slug', 'title', 'publishedAt', 'folder'];
        const [prev, next] = await Promise.all([
            this.em.findOne(post_entity_1.Post, {
                status: 'published',
                deletedAt: null,
                ...folderFilter,
                $or: [{ publishedAt: { $gt: current.publishedAt } }, { publishedAt: current.publishedAt, id: { $gt: id } }],
            }, { fields: [...fields], orderBy: { publishedAt: 'asc', id: 'asc' } }),
            this.em.findOne(post_entity_1.Post, {
                status: 'published',
                deletedAt: null,
                ...folderFilter,
                $or: [{ publishedAt: { $lt: current.publishedAt } }, { publishedAt: current.publishedAt, id: { $lt: id } }],
            }, { fields: [...fields], orderBy: { publishedAt: 'desc', id: 'desc' } }),
        ]);
        const map = (post) => post
            ? {
                id: String(post.id),
                slug: post.slug,
                title: post.title,
                date: post.publishedAt.toISOString(),
                category: post.folder,
            }
            : null;
        return { prev: map(prev), next: map(next) };
    }
    async related(id) {
        const current = await this.em.findOne(post_entity_1.Post, { id, status: 'published', deletedAt: null }, { fields: ['id', 'folder'] });
        if (!current)
            throw new common_1.NotFoundException((0, i18n_1.msg)('post.notFound'));
        const rows = await this.em.execute(`with shared_tags as (
        select m.post_id,count(distinct m.post_tag_id)::int as tag_count
        from post_tag_map m join post_tag_map source on source.post_tag_id=m.post_tag_id
        where source.post_id=? group by m.post_id
      ), candidates as (
        select p.id,p.slug,p.title,p.folder,p.published_at,coalesce(t.tag_count,0) as tag_count,
          case when t.tag_count>0 then
            (t.tag_count*3 + case when p.folder=? then 2 else 0 end) /
            (1 + greatest(extract(epoch from (current_timestamp-p.published_at)),0) / 86400.0 / 180)
          else 0 end as score
        from post p left join shared_tags t on t.post_id=p.id
        where p.status='published' and p.deleted_at is null and p.id<>?
          and (t.tag_count>0 or p.folder=?)
      )
      select id,slug,title,folder,published_at from candidates
      order by (tag_count>0) desc,score desc,published_at desc,id desc limit 4`, [id, current.folder, id, current.folder]);
        return rows.map((row) => ({
            id: String(row.id),
            slug: row.slug,
            title: row.title,
            category: row.folder,
            date: new Date(row.published_at).toISOString(),
        }));
    }
};
exports.PostDiscoveryService = PostDiscoveryService;
exports.PostDiscoveryService = PostDiscoveryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], PostDiscoveryService);
//# sourceMappingURL=post-discovery.service.js.map