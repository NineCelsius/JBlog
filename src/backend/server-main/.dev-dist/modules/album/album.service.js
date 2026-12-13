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
exports.AlbumService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const core_1 = require("@mikro-orm/core");
const album_entity_1 = require("../../entities/album.entity");
const album_photo_entity_1 = require("../../entities/album-photo.entity");
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const media_reference_entity_1 = require("../../entities/media-reference.entity");
const media_references_1 = require("../media/media-references");
const moment_values_1 = require("../moment/moment-values");
const gallery_values_1 = require("../gallery/gallery-values");
const i18n_1 = require("../../common/i18n");
const publicAlbums = { deletedAt: null, status: 'published' };
const publicPhotos = { deletedAt: null, status: 'published' };
function albumId(id) {
    if (!Number.isSafeInteger(id) || id < 1 || id > 2147483647)
        throw new common_1.BadRequestException((0, i18n_1.msg)('album.idInvalid'));
}
function photoId(id) {
    if (!Number.isSafeInteger(id) || id < 1 || id > 2147483647)
        throw new common_1.BadRequestException((0, i18n_1.msg)('album.photoIdInvalid'));
}
function providedValues(input, skip) {
    return Object.fromEntries(Object.entries(input).filter(([key, value]) => !skip.includes(key) && value !== undefined));
}
function photoSource(photo) {
    return photo.media ? (0, media_references_1.mediaUrl)(photo.media.id) : photo.externalUrl;
}
let AlbumService = class AlbumService {
    em;
    constructor(em) {
        this.em = em;
    }
    serializeAlbum(album, coverSrc, photoCount, admin = false) {
        const base = {
            id: album.id,
            title: album.title,
            description: album.description,
            cover: album.coverMedia ? (0, media_references_1.mediaUrl)(album.coverMedia.id) : coverSrc,
            photoCount,
            publishedAt: album.publishedAt?.toISOString() ?? null,
        };
        return admin
            ? {
                ...base,
                coverMediaId: album.coverMedia?.id ?? null,
                status: album.status,
                revision: album.revision,
                sortOrder: album.sortOrder,
                createdAt: album.createdAt.toISOString(),
                updatedAt: album.updatedAt.toISOString(),
            }
            : base;
    }
    serializePhoto(photo, admin = false) {
        const src = photoSource(photo);
        const base = {
            id: photo.id,
            albumId: photo.album.id,
            src,
            srcLarge: src,
            width: photo.media?.width,
            height: photo.media?.height,
            format: photo.media?.mimeType,
            caption: photo.caption,
            takenOn: photo.takenOn ?? null,
            location: photo.location,
            device: photo.device,
        };
        return admin
            ? {
                ...base,
                mediaId: photo.media?.id ?? null,
                externalUrl: photo.externalUrl ?? null,
                status: photo.status,
                revision: photo.revision,
                sortOrder: photo.sortOrder,
                createdAt: photo.createdAt.toISOString(),
                updatedAt: photo.updatedAt.toISOString(),
            }
            : base;
    }
    async coverFallback(em, ids) {
        if (!ids.length)
            return new Map();
        const rows = await em.execute(`select distinct on (album_id) album_id::int as "albumId", media_id as "mediaId", external_url as "externalUrl"
       from album_photo where album_id in (?) and deleted_at is null and status='published'
       order by album_id, sort_order desc, id desc`, [ids]);
        return new Map(rows.map((row) => [row.albumId, row.mediaId ? (0, media_references_1.mediaUrl)(row.mediaId) : row.externalUrl]));
    }
    async photoCounts(em, ids) {
        if (!ids.length)
            return new Map();
        const rows = await em.execute(`select album_id::int as "albumId", count(*)::int as count from album_photo
       where album_id in (?) and deleted_at is null and status='published' group by album_id`, [ids]);
        return new Map(rows.map((row) => [row.albumId, row.count]));
    }
    async list(query, admin = false) {
        const where = admin ? { deletedAt: null } : { ...publicAlbums };
        const status = query.status;
        if (admin && status && status !== 'all')
            where.status = status;
        if (query.q) {
            const pattern = `%${query.q.replace(/[\\%_]/g, '\\$&')}%`;
            where.$or = ['title', 'description'].map((key) => ({ [key]: { $ilike: pattern } }));
        }
        const [items, total] = await this.em.findAndCount(album_entity_1.Album, where, {
            populate: ['coverMedia'],
            orderBy: { sortOrder: 'DESC', id: 'DESC' },
            limit: query.pageSize,
            offset: (query.page - 1) * query.pageSize,
        });
        const ids = items.map((item) => item.id);
        const [covers, counts] = await Promise.all([
            this.coverFallback(this.em, ids),
            admin
                ? Promise.resolve(new Map())
                : this.photoCounts(this.em, ids),
        ]);
        if (admin) {
            const all = await this.em.execute(`select album_id::int as "albumId", count(*)::int as count from album_photo
         where album_id in (?) and deleted_at is null group by album_id`, [ids]);
            for (const row of all)
                counts.set(row.albumId, row.count);
        }
        return {
            items: items.map((item) => this.serializeAlbum(item, covers.get(item.id) ?? null, counts.get(item.id) ?? 0, admin)),
            total,
            page: query.page,
            pageSize: query.pageSize,
        };
    }
    async detail(id, admin = false) {
        albumId(id);
        const album = await this.em.findOne(album_entity_1.Album, admin ? { id, deletedAt: null } : { id, ...publicAlbums }, {
            populate: ['coverMedia'],
        });
        if (!album)
            throw new common_1.NotFoundException((0, i18n_1.msg)('album.notFoundOrPrivate'));
        const photos = await this.em.find(album_photo_entity_1.AlbumPhoto, admin ? { album: id, deletedAt: null } : { album: id, ...publicPhotos }, { populate: ['media'], orderBy: { sortOrder: 'DESC', id: 'DESC' } });
        const cover = album.coverMedia ? (0, media_references_1.mediaUrl)(album.coverMedia.id) : (photos[0] ? photoSource(photos[0]) : null);
        return {
            ...this.serializeAlbum(album, cover, photos.length, admin),
            photos: photos.map((photo) => this.serializePhoto(photo, admin)),
        };
    }
    async save(id, input) {
        if (id !== null)
            albumId(id);
        if (id === null && input.revision !== undefined)
            throw new common_1.BadRequestException((0, i18n_1.msg)('album.createRejectsRevision'));
        if (id === null && (!input.title || !input.requestId))
            throw new common_1.BadRequestException((0, i18n_1.msg)('album.createRequiresFields'));
        if (id !== null && (input.revision === undefined || input.requestId !== undefined))
            throw new common_1.BadRequestException((0, i18n_1.msg)('album.editRequiresRevision'));
        const { requestId, coverMediaId } = input;
        const values = providedValues(input, ['requestId', 'coverMediaId', 'revision']);
        const hash = (0, moment_values_1.submissionHash)({ coverMediaId, ...values });
        const savedId = await this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            if (id === null) {
                const prior = await em.findOne(album_entity_1.Album, { requestId });
                if (prior) {
                    if (prior.deletedAt || prior.requestHash !== hash)
                        throw new common_1.ConflictException((0, i18n_1.msg)('album.submissionHandled'));
                    return prior.id;
                }
            }
            const media = coverMediaId
                ? await em.findOne(media_asset_entity_1.MediaAsset, { id: coverMediaId, deletedAt: null })
                : undefined;
            if (coverMediaId && !media)
                throw new common_1.BadRequestException((0, i18n_1.msg)('album.coverMediaInvalid'));
            const album = id === null
                ? em.create(album_entity_1.Album, { title: input.title, requestId, requestHash: hash })
                : await em.findOne(album_entity_1.Album, { id, deletedAt: null }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!album)
                throw new common_1.NotFoundException((0, i18n_1.msg)('album.notFoundOrDeleted'));
            if (id !== null && album.revision !== input.revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('album.modifiedKeepInput'));
            Object.assign(album, values);
            if (coverMediaId !== undefined)
                album.coverMedia = media ?? null;
            if (album.status === 'published' && !album.publishedAt)
                album.publishedAt = new Date();
            if (id !== null)
                album.revision++;
            await em.flush();
            return album.id;
        });
        return this.detail(savedId, true);
    }
    async remove(id, revision) {
        albumId(id);
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const album = await em.findOne(album_entity_1.Album, { id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!album)
                throw new common_1.NotFoundException((0, i18n_1.msg)('album.notFound'));
            if (album.deletedAt)
                return { ok: true };
            if (album.revision !== revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('album.changedBeforeDelete'));
            album.deletedAt = new Date();
            album.revision++;
            await em.nativeDelete(media_reference_entity_1.MediaReference, { albumPhoto: { album: id } });
            await em.nativeDelete(album_photo_entity_1.AlbumPhoto, { album: id });
            await em.flush();
            return { ok: true };
        });
    }
    async savePhoto(albumIdValue, photoIdValue, input) {
        albumId(albumIdValue);
        if (photoIdValue !== null)
            photoId(photoIdValue);
        if (photoIdValue === null && input.revision !== undefined)
            throw new common_1.BadRequestException((0, i18n_1.msg)('album.photoCreateRejectsRevision'));
        if (photoIdValue !== null && input.revision === undefined)
            throw new common_1.BadRequestException((0, i18n_1.msg)('album.photoEditRequiresRevision'));
        if (input.externalUrl !== undefined && input.externalUrl !== null)
            (0, gallery_values_1.galleryExternalUrl)(input.externalUrl);
        const { requestId, mediaId } = input;
        const values = providedValues(input, ['requestId', 'mediaId', 'revision']);
        const hash = (0, moment_values_1.submissionHash)(Object.fromEntries(Object.entries({ mediaId, ...values }).filter(([key, value]) => !(key === 'externalUrl' && value === null))));
        const savedId = await this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const album = await em.findOne(album_entity_1.Album, { id: albumIdValue, deletedAt: null });
            if (!album)
                throw new common_1.NotFoundException((0, i18n_1.msg)('album.notFoundOrDeleted'));
            if (photoIdValue === null) {
                const prior = await em.findOne(album_photo_entity_1.AlbumPhoto, { requestId });
                if (prior) {
                    if (prior.deletedAt || prior.requestHash !== hash)
                        throw new common_1.ConflictException((0, i18n_1.msg)('album.submissionHandled'));
                    return prior.id;
                }
            }
            const media = mediaId ? await em.findOne(media_asset_entity_1.MediaAsset, { id: mediaId, deletedAt: null }) : undefined;
            if (mediaId && (!media || !media.mimeType.startsWith('image/') || media.width < 1 || media.height < 1))
                throw new common_1.BadRequestException((0, i18n_1.msg)('album.mediaInvalid'));
            const photo = photoIdValue === null
                ? em.create(album_photo_entity_1.AlbumPhoto, { album, requestId, requestHash: hash })
                : await em.findOne(album_photo_entity_1.AlbumPhoto, { id: photoIdValue, album: albumIdValue, deletedAt: null }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!photo)
                throw new common_1.NotFoundException((0, i18n_1.msg)('album.photoNotFound'));
            if (photoIdValue !== null && photo.revision !== input.revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('album.modifiedKeepInput'));
            Object.assign(photo, values);
            if (mediaId !== undefined)
                photo.media = media ?? null;
            if (Boolean(photo.media) === Boolean(photo.externalUrl))
                throw new common_1.BadRequestException((0, i18n_1.msg)('album.sourceExclusive'));
            if (photoIdValue !== null)
                photo.revision++;
            await em.flush();
            await (0, media_references_1.synchronizeMediaReferences)(em, `album-photo:${photo.id}`, 'album', photo.media ? [(0, media_references_1.mediaUrl)(photo.media.id)] : [], { albumPhoto: photo });
            await em.flush();
            return photo.id;
        });
        return this.photoDetail(albumIdValue, savedId);
    }
    async appendPhotos(albumIdValue, input) {
        albumId(albumIdValue);
        if (!input.photos.length)
            throw new common_1.BadRequestException((0, i18n_1.msg)('album.photosEmpty'));
        for (const photo of input.photos) {
            if (photo.revision !== undefined || photo.requestId !== undefined)
                throw new common_1.BadRequestException((0, i18n_1.msg)('album.appendRejectsSubmission'));
            if (photo.externalUrl !== undefined && photo.externalUrl !== null)
                (0, gallery_values_1.galleryExternalUrl)(photo.externalUrl);
            if (Boolean(photo.mediaId) === Boolean(photo.externalUrl))
                throw new common_1.BadRequestException((0, i18n_1.msg)('album.sourceExclusive'));
        }
        await this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const album = await em.findOne(album_entity_1.Album, { id: albumIdValue, deletedAt: null });
            if (!album)
                throw new common_1.NotFoundException((0, i18n_1.msg)('album.notFoundOrDeleted'));
            const mediaIds = [...new Set(input.photos.map((photo) => photo.mediaId).filter((id) => !!id))];
            const assets = mediaIds.length
                ? await em.find(media_asset_entity_1.MediaAsset, { id: { $in: mediaIds }, deletedAt: null })
                : [];
            const byId = new Map(assets.map((asset) => [asset.id, asset]));
            for (const id of mediaIds) {
                const asset = byId.get(id);
                if (!asset || !asset.mimeType.startsWith('image/') || asset.width < 1 || asset.height < 1)
                    throw new common_1.BadRequestException((0, i18n_1.msg)('album.mediaInvalid'));
            }
            for (const [index, input_] of input.photos.entries()) {
                const values = providedValues(input_, ['requestId', 'mediaId', 'revision', 'externalUrl', 'sortOrder']);
                const photo = em.create(album_photo_entity_1.AlbumPhoto, {
                    album,
                    media: input_.mediaId ? byId.get(input_.mediaId) : null,
                    externalUrl: input_.mediaId ? null : input_.externalUrl,
                    sortOrder: input_.sortOrder ?? -index,
                    ...values,
                });
                await em.flush();
                await (0, media_references_1.synchronizeMediaReferences)(em, `album-photo:${photo.id}`, 'album', photo.media ? [(0, media_references_1.mediaUrl)(photo.media.id)] : [], { albumPhoto: photo });
            }
            await em.flush();
        });
        return this.detail(albumIdValue, true);
    }
    async photoDetail(albumIdValue, photoIdValue, admin = true) {
        albumId(albumIdValue);
        photoId(photoIdValue);
        const photo = await this.em.findOne(album_photo_entity_1.AlbumPhoto, admin
            ? { id: photoIdValue, album: albumIdValue, deletedAt: null }
            : { id: photoIdValue, album: albumIdValue, ...publicPhotos }, { populate: ['media'] });
        if (!photo)
            throw new common_1.NotFoundException((0, i18n_1.msg)('album.photoNotFound'));
        return this.serializePhoto(photo, admin);
    }
    async removePhoto(albumIdValue, photoIdValue, revision) {
        albumId(albumIdValue);
        photoId(photoIdValue);
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const photo = await em.findOne(album_photo_entity_1.AlbumPhoto, { id: photoIdValue, album: albumIdValue }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!photo)
                throw new common_1.NotFoundException((0, i18n_1.msg)('album.photoNotFound'));
            if (photo.deletedAt)
                return { ok: true };
            if (photo.revision !== revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('album.changedBeforeDelete'));
            photo.deletedAt = new Date();
            photo.revision++;
            await em.nativeDelete(media_reference_entity_1.MediaReference, { albumPhoto: photo });
            await em.flush();
            return { ok: true };
        });
    }
};
exports.AlbumService = AlbumService;
exports.AlbumService = AlbumService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], AlbumService);
//# sourceMappingURL=album.service.js.map