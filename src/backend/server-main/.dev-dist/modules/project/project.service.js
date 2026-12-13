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
exports.ProjectService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const core_1 = require("@mikro-orm/core");
const project_entity_1 = require("../../entities/project.entity");
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const media_reference_entity_1 = require("../../entities/media-reference.entity");
const media_references_1 = require("../media/media-references");
const moment_values_1 = require("../moment/moment-values");
const project_values_1 = require("./project-values");
const content_relations_1 = require("../content-relations/content-relations");
const i18n_1 = require("../../common/i18n");
const publicProjects = { status: 'published', deletedAt: null };
const links = {
    source: { label: '源代码', icon: 'lucide:github' },
    demo: { label: '在线预览', icon: 'lucide:external-link' },
    docs: { label: '文档', icon: 'lucide:book-open' },
    download: { label: '下载', icon: 'lucide:download' },
};
let ProjectService = class ProjectService {
    em;
    constructor(em) {
        this.em = em;
    }
    serialize(project, admin = false) {
        const result = {
            id: project.id,
            title: project.title,
            description: project.description,
            cover: project.coverMedia ? (0, media_references_1.mediaUrl)(project.coverMedia.id) : null,
            width: project.coverMedia?.width ?? null,
            height: project.coverMedia?.height ?? null,
            progress: project.progress,
            tags: project.tags,
            links: project.links.map((link) => ({ ...link, ...links[link.kind] })),
            publishedAt: project.publishedAt?.toISOString() ?? null,
        };
        return admin
            ? {
                ...result,
                coverMediaId: project.coverMedia?.id ?? null,
                relatedContent: project.relatedContent,
                status: project.status,
                sortOrder: project.sortOrder,
                revision: project.revision,
                createdAt: project.createdAt.toISOString(),
                updatedAt: project.updatedAt.toISOString(),
            }
            : result;
    }
    async list(query, admin = false) {
        const where = admin ? { deletedAt: null } : { ...publicProjects };
        const status = query.status;
        if (admin && status && status !== 'all')
            where.status = status;
        if (query.progress)
            where.progress = query.progress;
        if (query.tag)
            where.$and = [
                {
                    [(0, core_1.raw)((alias) => `exists(select 1 from jsonb_array_elements(${alias}.tags) as tag where lower(tag->>'label')=?)`, [query.tag.toLowerCase()])]: true,
                },
            ];
        if (query.q) {
            const pattern = `%${query.q.replace(/[\\%_]/g, '\\$&')}%`;
            where.$or = [{ title: { $ilike: pattern } }, { description: { $ilike: pattern } }];
        }
        const [items, total] = await this.em.findAndCount(project_entity_1.Project, where, {
            populate: ['coverMedia'],
            orderBy: { sortOrder: 'DESC', id: 'DESC' },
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
        (0, project_values_1.projectId)(id);
        const item = await this.em.findOne(project_entity_1.Project, admin ? { id, deletedAt: null } : { id, ...publicProjects }, {
            populate: ['coverMedia'],
        });
        if (!item)
            throw new common_1.NotFoundException((0, i18n_1.msg)('project.notFoundOrPrivate'));
        return {
            ...this.serialize(item, admin),
            relatedContent: admin ? item.relatedContent : await (0, content_relations_1.resolveContentRelations)(this.em, item.relatedContent),
        };
    }
    async submission(requestId) {
        const item = await this.em.findOne(project_entity_1.Project, { requestId }, { populate: ['coverMedia'] });
        if (!item)
            throw new common_1.NotFoundException((0, i18n_1.msg)('project.submissionNotFound'));
        return item.deletedAt ? { state: 'deleted', id: item.id } : { state: 'saved', item: this.serialize(item, true) };
    }
    async metadata() {
        const [result] = await this.em.execute(`with public_projects as (select * from project where status='published' and deleted_at is null),
      counts as (select count(*)::int as projects,count(*) filter(where progress='active')::int as active,
        count(*) filter(where progress='dev')::int as dev,count(*) filter(where progress='archived')::int as archived from public_projects),
      tags as (select min(tag->>'label') as label,min(tag->>'color') as color,count(distinct p.id)::int as count
        from public_projects p cross join lateral jsonb_array_elements(p.tags) tag group by lower(tag->>'label'))
      select jsonb_build_object('projects',c.projects,'active',c.active,'dev',c.dev,'archived',c.archived,'tags',(select count(*)::int from tags)) as stats,
        coalesce((select jsonb_agg(jsonb_build_object('label',t.label,'color',t.color,'count',t.count,'percent',round(t.count*100.0/nullif(c.projects,0))) order by t.count desc,t.label) from tags t),'[]'::jsonb) as tags from counts c`);
        return result;
    }
    async save(id, input) {
        if (id !== null)
            (0, project_values_1.projectId)(id);
        if (id === null && (!input.title || !input.requestId || input.revision !== undefined))
            throw new common_1.BadRequestException((0, i18n_1.msg)('project.createRequiresFields'));
        if (id !== null && (input.revision === undefined || input.requestId !== undefined))
            throw new common_1.BadRequestException((0, i18n_1.msg)('project.editRequiresRevision'));
        const values = (0, project_values_1.projectValues)(input), hash = (0, moment_values_1.submissionHash)(Object.fromEntries(Object.entries(values).filter(([key, value]) => key !== 'relatedContent' || !Array.isArray(value) || value.length > 0)));
        const savedId = await this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            if (id === null) {
                const prior = await em.findOne(project_entity_1.Project, { requestId: input.requestId });
                if (prior) {
                    if (prior.deletedAt || prior.requestHash !== hash)
                        throw new common_1.ConflictException((0, i18n_1.msg)('project.submissionHandled'));
                    return prior.id;
                }
            }
            const { coverMediaId, ...fields } = values;
            const media = coverMediaId ? await em.findOne(media_asset_entity_1.MediaAsset, { id: coverMediaId, deletedAt: null }) : null;
            if (coverMediaId && (!media || !media.mimeType.startsWith('image/') || media.width < 1 || media.height < 1))
                throw new common_1.BadRequestException((0, i18n_1.msg)('project.coverInvalid'));
            const item = id !== null
                ? await em.findOne(project_entity_1.Project, { id, deletedAt: null }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE })
                : em.create(project_entity_1.Project, { title: input.title, requestId: input.requestId, requestHash: hash });
            if (!item)
                throw new common_1.NotFoundException((0, i18n_1.msg)('project.notFoundOrDeleted'));
            if (id !== null && item.revision !== input.revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('project.modifiedKeepInput'));
            if (fields.relatedContent !== undefined)
                fields.relatedContent = await (0, content_relations_1.validateContentRelations)(em, fields.relatedContent, item.relatedContent, id === null ? undefined : { type: 'project', id });
            Object.assign(item, fields);
            if (coverMediaId !== undefined)
                item.coverMedia = media;
            if (item.status === 'published' && !item.publishedAt)
                item.publishedAt = new Date();
            if (id !== null)
                item.revision++;
            await em.flush();
            await (0, media_references_1.synchronizeMediaReferences)(em, `project:${item.id}`, 'project', item.coverMedia ? [(0, media_references_1.mediaUrl)(item.coverMedia.id)] : [], { project: item });
            await em.flush();
            return item.id;
        });
        return this.detail(savedId, true);
    }
    async remove(id, revision) {
        (0, project_values_1.projectId)(id);
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const item = await em.findOne(project_entity_1.Project, { id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!item)
                throw new common_1.NotFoundException((0, i18n_1.msg)('project.notFound'));
            if (item.deletedAt)
                return { ok: true };
            if (item.revision !== revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('project.changedBeforeDelete'));
            item.deletedAt = new Date();
            item.revision++;
            await em.nativeDelete(media_reference_entity_1.MediaReference, { project: item });
            await em.flush();
            return { ok: true };
        });
    }
};
exports.ProjectService = ProjectService;
exports.ProjectService = ProjectService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], ProjectService);
//# sourceMappingURL=project.service.js.map