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
exports.MediaService = void 0;
const postgresql_1 = require("@mikro-orm/postgresql");
const i18n_1 = require("../../common/i18n");
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const media_reference_entity_1 = require("../../entities/media-reference.entity");
const media_storage_1 = require("./media-storage");
const media_image_1 = require("./media-image");
const media_references_1 = require("./media-references");
const media_query_1 = require("./media-query");
const VARIANT_CONCURRENCY = 2;
let MediaService = class MediaService {
    em;
    storage;
    pendingVariants = new Map();
    activeVariants = 0;
    variantQueue = [];
    constructor(em, storage) {
        this.em = em;
        this.storage = storage;
    }
    async upload(file, alt, uploadId) {
        const image = await (0, media_image_1.normalizeImage)(file);
        const id = uploadId?.toLowerCase() ?? (0, node_crypto_1.randomUUID)();
        const key = `${id}.webp`;
        const sha256 = (0, node_crypto_1.createHash)('sha256').update(image.buffer).digest('hex');
        let written = false;
        try {
            return await this.em.transactional(async (em) => {
                await (0, media_references_1.lockMedia)(em);
                const existing = await em.findOne(media_asset_entity_1.MediaAsset, { id });
                if (existing) {
                    if (existing.sha256 !== sha256 || existing.deletedAt)
                        throw new common_1.ConflictException((0, i18n_1.msg)('media.uploadIdUsed'));
                    return (0, media_query_1.toMediaDto)(existing);
                }
                const previous = await this.storage.readIfExists(key);
                if (previous) {
                    if ((0, node_crypto_1.createHash)('sha256').update(previous).digest('hex') !== sha256)
                        throw new common_1.ConflictException((0, i18n_1.msg)('media.resourceIdMismatch'));
                }
                else {
                    await this.storage.put(key, image.buffer);
                    written = true;
                }
                const asset = em.create(media_asset_entity_1.MediaAsset, {
                    id,
                    originalName: image.name,
                    storageKey: key,
                    mimeType: 'image/webp',
                    byteSize: image.buffer.length,
                    width: image.width,
                    height: image.height,
                    sha256,
                    alt,
                });
                await em.flush();
                return (0, media_query_1.toMediaDto)(asset);
            });
        }
        catch (error) {
            if (written)
                await this.em
                    .fork()
                    .transactional(async (em) => {
                    await (0, media_references_1.lockMedia)(em);
                    if (!(await em.findOne(media_asset_entity_1.MediaAsset, { id })))
                        await this.storage.remove(key);
                })
                    .catch(() => undefined);
            if (error instanceof common_1.HttpException)
                throw error;
            throw new common_1.ServiceUnavailableException((0, i18n_1.msg)('media.saveFailed'));
        }
    }
    async list(query) {
        const [items, total] = await this.em.findAndCount(media_asset_entity_1.MediaAsset, (0, media_query_1.buildMediaFilter)(query), {
            orderBy: { createdAt: 'desc', id: 'desc' },
            limit: query.pageSize,
            offset: (query.page - 1) * query.pageSize,
        });
        return { items: items.map((item) => (0, media_query_1.toMediaDto)(item)), total, page: query.page, pageSize: query.pageSize };
    }
    async references(id, page, locale = 'zh-CN') {
        if (!(await this.em.findOne(media_asset_entity_1.MediaAsset, { id })))
            throw new common_1.NotFoundException((0, i18n_1.msg)('media.notFound'));
        const [items, total] = await this.em.findAndCount(media_reference_entity_1.MediaReference, { asset: id }, {
            populate: [
                'post',
                'flashNote',
                'moment',
                'guestbookMessage',
                'galleryPhoto',
                'albumPhoto',
                'project',
                'subscription',
                'friendLink',
                'imagePrompt',
            ],
            orderBy: { id: 'asc' },
            limit: 20,
            offset: (page - 1) * 20,
        });
        return {
            total,
            page,
            pageSize: 20,
            items: items.map((item) => (0, media_query_1.formatMediaReference)(item, locale)),
        };
    }
    async update(id, fields) {
        const asset = await this.em.findOne(media_asset_entity_1.MediaAsset, { id, deletedAt: null });
        if (!asset)
            throw new common_1.NotFoundException((0, i18n_1.msg)('media.notFoundOrRemoved'));
        if (fields.alt !== undefined)
            asset.alt = fields.alt;
        if (fields.description !== undefined)
            asset.description = fields.description;
        await this.em.flush();
        return (0, media_query_1.toMediaDto)(asset);
    }
    async remove(id) {
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const asset = await em.findOne(media_asset_entity_1.MediaAsset, { id });
            if (!asset)
                throw new common_1.NotFoundException((0, i18n_1.msg)('media.notFound'));
            const count = await em.count(media_reference_entity_1.MediaReference, { asset: id });
            if (count)
                throw new common_1.ConflictException((0, i18n_1.msg)('media.stillReferenced', { count }));
            asset.deletedAt = new Date();
            await em.flush();
            await this.storage.removeVariants(asset.storageKey).catch(() => undefined);
            return { ok: true };
        });
    }
    async restore(id) {
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const asset = await em.findOne(media_asset_entity_1.MediaAsset, { id });
            if (!asset)
                throw new common_1.NotFoundException((0, i18n_1.msg)('media.notFound'));
            try {
                await this.storage.get(asset.storageKey);
            }
            catch {
                throw new common_1.ServiceUnavailableException((0, i18n_1.msg)('media.fileUnavailableForRestore'));
            }
            asset.deletedAt = undefined;
            await em.flush();
            return (0, media_query_1.toMediaDto)(asset);
        });
    }
    async read(id, options = {}) {
        const asset = await this.em.findOne(media_asset_entity_1.MediaAsset, { id, deletedAt: null });
        if (!asset)
            throw new common_1.NotFoundException((0, i18n_1.msg)('media.notFoundOrRemoved'));
        try {
            await this.storage.assertReadable(asset.storageKey);
            const width = options.width && options.width < asset.width ? options.width : undefined;
            const etag = width ? `"${asset.sha256}-w${width}"` : `"${asset.sha256}"`;
            const notModified = (options.ifNoneMatch ?? '')
                .split(',')
                .some((tag) => tag.trim() === '*' || tag.trim().replace(/^W\//, '') === etag);
            if (!width || notModified)
                return {
                    etag,
                    byteSize: asset.byteSize,
                    notModified,
                    content: notModified || options.head ? undefined : await this.storage.get(asset.storageKey),
                };
            const content = await this.variant(asset, width);
            return { etag, byteSize: content.length, notModified, content: options.head ? undefined : content };
        }
        catch {
            throw new common_1.ServiceUnavailableException((0, i18n_1.msg)('media.fileUnavailable'));
        }
    }
    variant(asset, width) {
        const name = (0, media_storage_1.mediaVariantName)(asset.id, width, asset.sha256);
        const pending = this.pendingVariants.get(name);
        if (pending)
            return pending;
        const operation = this.loadVariant(asset.storageKey, name, width).finally(() => this.pendingVariants.delete(name));
        this.pendingVariants.set(name, operation);
        return operation;
    }
    async loadVariant(key, name, width) {
        const cached = await this.storage.readVariant(name);
        if (cached)
            return cached;
        await this.acquireVariantSlot();
        try {
            const content = await (0, media_image_1.resizeImageVariant)(await this.storage.get(key), width);
            await this.storage.writeVariant(name, content).catch(() => undefined);
            return content;
        }
        finally {
            this.releaseVariantSlot();
        }
    }
    acquireVariantSlot() {
        if (this.activeVariants < VARIANT_CONCURRENCY) {
            this.activeVariants++;
            return Promise.resolve();
        }
        return new Promise((resolve) => this.variantQueue.push(resolve));
    }
    releaseVariantSlot() {
        const next = this.variantQueue.shift();
        if (next)
            next();
        else
            this.activeVariants--;
    }
};
exports.MediaService = MediaService;
exports.MediaService = MediaService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        media_storage_1.MediaStorage])
], MediaService);
//# sourceMappingURL=media.service.js.map