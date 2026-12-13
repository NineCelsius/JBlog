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
exports.GalleryService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const core_1 = require("@mikro-orm/core");
const gallery_photo_entity_1 = require("../../entities/gallery-photo.entity");
const gallery_settings_entity_1 = require("../../entities/gallery-settings.entity");
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const media_reference_entity_1 = require("../../entities/media-reference.entity");
const media_references_1 = require("../media/media-references");
const moment_values_1 = require("../moment/moment-values");
const gallery_values_1 = require("./gallery-values");
const content_relations_1 = require("../content-relations/content-relations");
const i18n_1 = require("../../common/i18n");
const publicPhotos = { deletedAt: null, status: 'published' };
function galleryId(id) {
    if (!Number.isSafeInteger(id) || id < 1 || id > 2147483647)
        throw new common_1.BadRequestException((0, i18n_1.msg)('gallery.idInvalid'));
}
let GalleryService = class GalleryService {
    em;
    constructor(em) {
        this.em = em;
    }
    serialize(photo, admin = false) {
        const result = {
            id: photo.id,
            title: photo.title,
            description: photo.description,
            source: photo.media ? 'media' : 'external',
            src: photo.media ? (0, media_references_1.mediaUrl)(photo.media.id) : photo.externalUrl,
            srcLarge: photo.media ? (0, media_references_1.mediaUrl)(photo.media.id) : photo.externalUrl,
            width: photo.media?.width,
            height: photo.media?.height,
            format: photo.media?.mimeType,
            category: photo.category,
            date: photo.takenOn ?? '',
            location: photo.location,
            device: photo.device,
            publishedAt: photo.publishedAt?.toISOString() ?? null,
        };
        return admin
            ? {
                ...result,
                mediaId: photo.media?.id ?? null,
                relatedContent: photo.relatedContent,
                externalUrl: photo.externalUrl ?? null,
                takenOn: photo.takenOn ?? null,
                status: photo.status,
                revision: photo.revision,
                sortOrder: photo.sortOrder,
                createdAt: photo.createdAt.toISOString(),
                updatedAt: photo.updatedAt.toISOString(),
            }
            : result;
    }
    async list(query, admin = false) {
        const where = admin ? { deletedAt: null } : { ...publicPhotos };
        const status = query.status;
        if (admin && status && status !== 'all')
            where.status = status;
        if (query.category !== undefined)
            where.category = query.category;
        if (query.q) {
            const pattern = `%${query.q.replace(/[\\%_]/g, '\\$&')}%`;
            where.$or = ['title', 'description', 'location'].map((key) => ({ [key]: { $ilike: pattern } }));
        }
        const [items, total] = await this.em.findAndCount(gallery_photo_entity_1.GalleryPhoto, where, {
            populate: ['media'],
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
        galleryId(id);
        const item = await this.em.findOne(gallery_photo_entity_1.GalleryPhoto, admin ? { id, deletedAt: null } : { id, ...publicPhotos }, {
            populate: ['media'],
        });
        if (!item)
            throw new common_1.NotFoundException((0, i18n_1.msg)('gallery.notFoundOrPrivate'));
        return {
            ...this.serialize(item, admin),
            relatedContent: admin ? item.relatedContent : await (0, content_relations_1.resolveContentRelations)(this.em, item.relatedContent),
        };
    }
    async submission(requestId) {
        const item = await this.em.findOne(gallery_photo_entity_1.GalleryPhoto, { requestId }, { populate: ['media'] });
        if (!item)
            throw new common_1.NotFoundException((0, i18n_1.msg)('gallery.submissionNotFound'));
        return item.deletedAt ? { state: 'deleted', id: item.id } : { state: 'saved', item: this.serialize(item, true) };
    }
    async navigation(id, query) {
        galleryId(id);
        if (!(await this.em.count(gallery_photo_entity_1.GalleryPhoto, { id, ...publicPhotos })))
            throw new common_1.NotFoundException((0, i18n_1.msg)('gallery.notFoundOrPrivate'));
        const clauses = ["status='published'", 'deleted_at is null'];
        const parameters = [];
        if (query.category !== undefined) {
            clauses.push('category=?');
            parameters.push(query.category);
        }
        if (query.q) {
            clauses.push('(title ilike ? or description ilike ? or location ilike ?)');
            const pattern = `%${query.q.replace(/[\\%_]/g, '\\$&')}%`;
            parameters.push(pattern, pattern, pattern);
        }
        const [position] = await this.em.execute(`select "previousId","nextId",position::int from (
        select id,lag(id) over w as "previousId",lead(id) over w as "nextId",row_number() over w as position
        from gallery_photo where ${clauses.join(' and ')} window w as (order by sort_order desc,id desc)
      ) ordered where id=?`, [...parameters, id]);
        return {
            matched: !!position,
            page: position ? Math.ceil(position.position / query.pageSize) : null,
            previousId: position?.previousId ?? null,
            nextId: position?.nextId ?? null,
            previousPage: position?.previousId ? Math.ceil((position.position - 1) / query.pageSize) : null,
            nextPage: position?.nextId ? Math.ceil((position.position + 1) / query.pageSize) : null,
        };
    }
    async metadata(locale = 'zh-CN') {
        const categories = await this.em.execute("select category as value,count(*)::int as count from gallery_photo where deleted_at is null and status='published' group by category order by category");
        const [stats] = await this.em.execute("select count(*)::int as photos,count(distinct nullif(location,''))::int as locations,count(distinct nullif(category,''))::int as categories from gallery_photo where deleted_at is null and status='published'");
        const settings = await this.settings();
        return {
            categories: categories.map((item) => ({
                ...item,
                label: item.value || (0, i18n_1.translate)(locale, 'gallery.uncategorized'),
            })),
            stats,
            gear: settings.gear,
        };
    }
    async settings() {
        const settings = await this.em.findOneOrFail(gallery_settings_entity_1.GallerySettings, { id: 'default' });
        return { gear: settings.gear, revision: settings.revision, updatedAt: settings.updatedAt.toISOString() };
    }
    async saveSettings(input) {
        await this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const settings = await em.findOneOrFail(gallery_settings_entity_1.GallerySettings, { id: 'default' }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (settings.revision !== input.revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('gallery.gearChanged'));
            settings.gear = input.gear;
            settings.revision++;
            settings.updatedAt = new Date();
            await em.flush();
        });
        return this.settings();
    }
    async save(id, input) {
        if (id !== null)
            galleryId(id);
        if (id === null && input.revision !== undefined)
            throw new common_1.BadRequestException((0, i18n_1.msg)('gallery.createRejectsRevision'));
        if (!id && (!input.title || !input.requestId))
            throw new common_1.BadRequestException((0, i18n_1.msg)('gallery.createRequiresFields'));
        if (id && (input.revision === undefined || input.requestId !== undefined))
            throw new common_1.BadRequestException((0, i18n_1.msg)('gallery.editRequiresRevision'));
        const { requestId, mediaId } = input;
        if (input.externalUrl !== undefined && input.externalUrl !== null)
            (0, gallery_values_1.galleryExternalUrl)(input.externalUrl);
        const values = Object.fromEntries(Object.entries(input).filter(([key, value]) => !['requestId', 'mediaId', 'revision'].includes(key) && value !== undefined));
        if (input.relatedContent !== undefined)
            values.relatedContent = (0, content_relations_1.normalizeContentRelations)(input.relatedContent);
        const hash = (0, moment_values_1.submissionHash)(Object.fromEntries(Object.entries({ mediaId, ...values }).filter(([key, value]) => !(key === 'externalUrl' && value === null) &&
            !(key === 'relatedContent' && Array.isArray(value) && !value.length))));
        const savedId = await this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            if (!id) {
                const prior = await em.findOne(gallery_photo_entity_1.GalleryPhoto, { requestId });
                if (prior) {
                    if (prior.deletedAt || prior.requestHash !== hash)
                        throw new common_1.ConflictException((0, i18n_1.msg)('gallery.submissionHandled'));
                    return prior.id;
                }
            }
            const media = mediaId ? await em.findOne(media_asset_entity_1.MediaAsset, { id: mediaId, deletedAt: null }) : undefined;
            if (mediaId && (!media || !media.mimeType.startsWith('image/') || media.width < 1 || media.height < 1))
                throw new common_1.BadRequestException((0, i18n_1.msg)('gallery.mediaInvalid'));
            const photo = id
                ? await em.findOne(gallery_photo_entity_1.GalleryPhoto, { id, deletedAt: null }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE })
                : em.create(gallery_photo_entity_1.GalleryPhoto, { title: input.title, media: media, requestId, requestHash: hash });
            if (!photo)
                throw new common_1.NotFoundException((0, i18n_1.msg)('gallery.notFoundOrDeleted'));
            if (id && photo.revision !== input.revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('gallery.modifiedKeepInput'));
            if (values.relatedContent !== undefined)
                values.relatedContent = await (0, content_relations_1.validateContentRelations)(em, values.relatedContent, photo.relatedContent, id === null ? undefined : { type: 'gallery', id });
            Object.assign(photo, values);
            if (mediaId !== undefined)
                photo.media = media ?? null;
            if (Boolean(photo.media) === Boolean(photo.externalUrl))
                throw new common_1.BadRequestException((0, i18n_1.msg)('gallery.sourceExclusive'));
            if (photo.status === 'published' && !photo.publishedAt)
                photo.publishedAt = new Date();
            if (id)
                photo.revision++;
            await em.flush();
            await (0, media_references_1.synchronizeMediaReferences)(em, `gallery:${photo.id}`, 'gallery', photo.media ? [(0, media_references_1.mediaUrl)(photo.media.id)] : [], {
                galleryPhoto: photo,
            });
            await em.flush();
            return photo.id;
        });
        return this.detail(savedId, true);
    }
    async remove(id, revision) {
        galleryId(id);
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const photo = await em.findOne(gallery_photo_entity_1.GalleryPhoto, { id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!photo)
                throw new common_1.NotFoundException((0, i18n_1.msg)('gallery.notFound'));
            if (photo.deletedAt)
                return { ok: true };
            if (photo.revision !== revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('gallery.changedBeforeDelete'));
            photo.deletedAt = new Date();
            photo.revision++;
            await em.nativeDelete(media_reference_entity_1.MediaReference, { galleryPhoto: photo });
            await em.flush();
            return { ok: true };
        });
    }
};
exports.GalleryService = GalleryService;
exports.GalleryService = GalleryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], GalleryService);
//# sourceMappingURL=gallery.service.js.map