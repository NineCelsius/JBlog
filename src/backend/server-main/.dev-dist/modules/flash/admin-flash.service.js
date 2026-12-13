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
exports.AdminFlashService = void 0;
const core_1 = require("@mikro-orm/core");
const postgresql_1 = require("@mikro-orm/postgresql");
const common_1 = require("@nestjs/common");
const flash_note_entity_1 = require("../../entities/flash-note.entity");
const flash_comment_entity_1 = require("../../entities/flash-comment.entity");
const site_1 = require("../../common/constants/site");
const flash_service_1 = require("./flash.service");
const media_references_1 = require("../media/media-references");
const i18n_1 = require("../../common/i18n");
let AdminFlashService = class AdminFlashService {
    em;
    publicFlashes;
    constructor(em, publicFlashes) {
        this.em = em;
        this.publicFlashes = publicFlashes;
    }
    async list(query, visitor) {
        const where = { userId: site_1.SITE_OWNER_ID, isArchived: query.archived };
        if (query.status === 'all')
            delete where.isArchived;
        if (query.status === 'archived')
            where.isArchived = true;
        if (query.status === 'draft' || query.status === 'published') {
            where.isArchived = false;
            where.isDraft = query.status === 'draft';
        }
        if (query.search)
            where.content = { $ilike: `%${query.search}%` };
        const [notes, total] = await this.em.findAndCount(flash_note_entity_1.FlashNote, where, {
            populate: ['comments'],
            orderBy: { isPinned: 'desc', createdAt: 'desc', id: 'desc' },
            limit: query.pageSize,
            offset: (query.page - 1) * query.pageSize,
        });
        return {
            items: await this.publicFlashes.serialize(notes, visitor, true),
            total,
            page: query.page,
            pageSize: query.pageSize,
        };
    }
    async detail(id) {
        const note = await this.em.findOne(flash_note_entity_1.FlashNote, { id, userId: site_1.SITE_OWNER_ID }, { populate: ['comments'] });
        if (!note)
            throw new common_1.NotFoundException((0, i18n_1.msg)('flash.notFound'));
        return (await this.publicFlashes.serialize([note], '', true))[0];
    }
    async save(id, input) {
        if (!id && !input.content)
            throw new common_1.BadRequestException((0, i18n_1.msg)('flash.contentRequired'));
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const note = id
                ? await em.findOne(flash_note_entity_1.FlashNote, { id, userId: site_1.SITE_OWNER_ID }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE })
                : em.create(flash_note_entity_1.FlashNote, {
                    userId: site_1.SITE_OWNER_ID,
                    content: input.content,
                    tags: [],
                    images: [],
                    type: 'memo',
                    likes: 0,
                    isPinned: false,
                    isArchived: false,
                    isDraft: false,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                });
            if (!note)
                throw new common_1.NotFoundException((0, i18n_1.msg)('flash.notFound'));
            Object.assign(note, Object.fromEntries(Object.entries(input).filter(([, value]) => value !== undefined)));
            if (input.images) {
                note.images = input.images.map((value) => value.trim());
                for (const value of note.images) {
                    if (/^\/api\/v1\/media\/[0-9a-f-]{36}\.webp$/.test(value))
                        continue;
                    try {
                        const url = new URL(value);
                        if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password)
                            throw new Error('url');
                    }
                    catch {
                        throw new common_1.BadRequestException((0, i18n_1.msg)('flash.imageUrlInvalid'));
                    }
                }
            }
            if (input.tags)
                note.tags = [...new Set(input.tags.map((tag) => tag.trim()).filter(Boolean))];
            await em.flush();
            await (0, media_references_1.synchronizeMediaReferences)(em, `flash:${note.id}`, 'flash', [note.content, note.images], {
                flashNote: note,
            });
            await em.flush();
            await em.populate(note, ['comments']);
            return (await this.publicFlashes.serialize([note], '', true))[0];
        });
    }
    async remove(id) {
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const count = await em.nativeDelete(flash_note_entity_1.FlashNote, { id, userId: site_1.SITE_OWNER_ID });
            if (!count)
                throw new common_1.NotFoundException((0, i18n_1.msg)('flash.notFound'));
            return { ok: true };
        });
    }
    async removeComment(id, commentId) {
        const count = await this.em.nativeDelete(flash_comment_entity_1.FlashComment, { id: commentId, flashNote: { id, userId: site_1.SITE_OWNER_ID } });
        if (!count)
            throw new common_1.NotFoundException((0, i18n_1.msg)('comment.notFound'));
        return { ok: true };
    }
};
exports.AdminFlashService = AdminFlashService;
exports.AdminFlashService = AdminFlashService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        flash_service_1.FlashService])
], AdminFlashService);
//# sourceMappingURL=admin-flash.service.js.map