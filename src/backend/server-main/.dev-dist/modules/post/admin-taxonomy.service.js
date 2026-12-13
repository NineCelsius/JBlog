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
exports.AdminTaxonomyService = void 0;
const postgresql_1 = require("@mikro-orm/postgresql");
const common_1 = require("@nestjs/common");
const post_entity_1 = require("../../entities/post.entity");
const post_folder_entity_1 = require("../../entities/post-folder.entity");
const post_tag_entity_1 = require("../../entities/post-tag.entity");
const taxonomy_lock_1 = require("./taxonomy-lock");
const core_1 = require("@mikro-orm/core");
const post_revisions_service_1 = require("./post-revisions.service");
const taxonomy_alias_entity_1 = require("../../entities/taxonomy-alias.entity");
const taxonomy_aliases_1 = require("./taxonomy-aliases");
const media_references_1 = require("../media/media-references");
const i18n_1 = require("../../common/i18n");
let AdminTaxonomyService = class AdminTaxonomyService {
    em;
    revisions;
    constructor(em, revisions) {
        this.em = em;
        this.revisions = revisions;
    }
    kind(value) {
        if (value !== 'folders' && value !== 'tags')
            throw new common_1.BadRequestException((0, i18n_1.msg)('post.taxonomyUnsupported'));
        return value;
    }
    async list() {
        const [folders, tags, categories] = await Promise.all([
            this.em
                .execute(`select f.id,f.label,count(p.id)::int as "total",count(p.id) filter(where p.status='published')::int as "published"
        from post_folder f left join post p on p.folder=f.label group by f.id order by f.label`),
            this.em
                .execute(`select t.id,t.label,t.color,count(p.id)::int as "total",count(p.id) filter(where p.status='published')::int as "published"
        from post_tag t left join post_tag_map m on m.post_tag_id=t.id left join post p on p.id=m.post_id group by t.id order by t.label`),
            this.em.execute(`select category, count(*)::int as total from post group by category`),
        ]);
        return { folders, tags, categories };
    }
    async save(rawKind, id, input) {
        const kind = this.kind(rawKind);
        return this.em.transactional(async (em) => {
            await (0, taxonomy_lock_1.lockTaxonomy)(em);
            await (0, media_references_1.lockMedia)(em);
            if (await em.findOne(taxonomy_alias_entity_1.TaxonomyAlias, { kind, alias: input.label }))
                throw new common_1.ConflictException((0, i18n_1.msg)('post.taxonomyNameIsAlias'));
            if (kind === 'folders') {
                const current = id === null ? null : await em.findOne(post_folder_entity_1.PostFolder, { id });
                if (id !== null && !current)
                    throw new common_1.NotFoundException((0, i18n_1.msg)('post.folderNotFound'));
                const duplicate = await em.findOne(post_folder_entity_1.PostFolder, { label: input.label });
                if (duplicate && duplicate.id !== id)
                    throw new common_1.ConflictException((0, i18n_1.msg)('post.folderDuplicate'));
                if (current) {
                    if (current.label !== input.label) {
                        await (0, taxonomy_aliases_1.registerTaxonomyRename)(em, kind, current.label, input.label);
                        const ids = await em.find(post_entity_1.Post, { folder: current.label }, { fields: ['id'], orderBy: { id: 'asc' } });
                        for (const item of ids) {
                            const post = await em.findOneOrFail(post_entity_1.Post, { id: item.id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, refresh: true });
                            await em.populate(post, ['tags']);
                            await this.revisions.record(em, post, (0, i18n_1.zh)('post.revisionReason.beforeFolderRename'));
                            post.folder = input.label;
                            post.revision += 1;
                            post.updatedAt = new Date();
                            await this.revisions.record(em, post, (0, i18n_1.zh)('post.revisionReason.folderRename'));
                        }
                    }
                    current.label = input.label;
                }
                else
                    em.create(post_folder_entity_1.PostFolder, { label: input.label });
            }
            else {
                const current = id === null ? null : await em.findOne(post_tag_entity_1.PostTag, { id });
                if (id !== null && !current)
                    throw new common_1.NotFoundException((0, i18n_1.msg)('post.tagNotFound'));
                const duplicate = await em.findOne(post_tag_entity_1.PostTag, { $or: [{ label: input.label }, { slug: input.label }] });
                if (duplicate && duplicate.id !== id)
                    throw new common_1.ConflictException((0, i18n_1.msg)('post.tagDuplicate'));
                if (current) {
                    if (current.label !== input.label)
                        await (0, taxonomy_aliases_1.registerTaxonomyRename)(em, kind, current.label, input.label);
                    const changed = current.label !== input.label || (input.color !== undefined && current.color !== input.color);
                    const affected = [];
                    if (changed) {
                        const ids = await em.find(post_entity_1.Post, { tags: current.id }, { fields: ['id'], orderBy: { id: 'asc' } });
                        for (const item of ids) {
                            const post = await em.findOneOrFail(post_entity_1.Post, { id: item.id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, refresh: true });
                            await em.populate(post, ['tags']);
                            await this.revisions.record(em, post, (0, i18n_1.zh)('post.revisionReason.beforeTagChange'));
                            affected.push(post);
                        }
                    }
                    current.label = input.label;
                    current.slug = input.label;
                    if (input.color)
                        current.color = input.color;
                    for (const post of affected) {
                        post.revision += 1;
                        post.updatedAt = new Date();
                        await this.revisions.record(em, post, (0, i18n_1.zh)('post.revisionReason.tagChange'));
                    }
                }
                else
                    em.create(post_tag_entity_1.PostTag, { label: input.label, slug: input.label, color: input.color ?? 'sky', count: 0 });
            }
            await em.flush();
            return { ok: true };
        });
    }
    async remove(rawKind, id) {
        const kind = this.kind(rawKind);
        return this.em.transactional(async (em) => {
            await (0, taxonomy_lock_1.lockTaxonomy)(em);
            if (kind === 'folders') {
                const folder = await em.findOne(post_folder_entity_1.PostFolder, { id });
                if (!folder)
                    throw new common_1.NotFoundException((0, i18n_1.msg)('post.folderNotFound'));
                const total = await em.count(post_entity_1.Post, { folder: folder.label });
                if (total)
                    throw new common_1.ConflictException((0, i18n_1.msg)('post.folderInUse', { total }));
                em.remove(folder);
            }
            else {
                const tag = await em.findOne(post_tag_entity_1.PostTag, { id });
                if (!tag)
                    throw new common_1.NotFoundException((0, i18n_1.msg)('post.tagNotFound'));
                const total = await em.count(post_entity_1.Post, { tags: tag.id });
                if (total)
                    throw new common_1.ConflictException((0, i18n_1.msg)('post.tagInUse', { total }));
                em.remove(tag);
            }
            await em.flush();
            return { ok: true };
        });
    }
};
exports.AdminTaxonomyService = AdminTaxonomyService;
exports.AdminTaxonomyService = AdminTaxonomyService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        post_revisions_service_1.PostRevisionsService])
], AdminTaxonomyService);
//# sourceMappingURL=admin-taxonomy.service.js.map