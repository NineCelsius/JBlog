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
exports.PromptsService = void 0;
const common_1 = require("@nestjs/common");
const i18n_1 = require("../../common/i18n");
const postgresql_1 = require("@mikro-orm/postgresql");
const core_1 = require("@mikro-orm/core");
const image_prompt_entity_1 = require("../../entities/image-prompt.entity");
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const media_references_1 = require("../media/media-references");
const moment_values_1 = require("../moment/moment-values");
const prompts_values_1 = require("./prompts-values");
let PromptsService = class PromptsService {
    em;
    constructor(em) {
        this.em = em;
    }
    serialize(item, admin = false) {
        const result = {
            id: item.id,
            title: item.title,
            description: item.description,
            prompt: item.prompt,
            negativePrompt: item.negativePrompt,
            model: item.model,
            tags: item.tags,
            imageUrl: item.media ? (0, media_references_1.mediaUrl)(item.media.id) : item.externalImageUrl,
            imageAlt: item.imageAlt,
            width: item.media?.width ?? null,
            height: item.media?.height ?? null,
            sourceUrl: item.sourceUrl,
            publishedAt: item.publishedAt?.toISOString() ?? null,
        };
        return admin
            ? {
                ...result,
                mediaId: item.media?.id ?? null,
                externalImageUrl: item.externalImageUrl ?? null,
                status: item.status,
                revision: item.revision,
                createdAt: item.createdAt.toISOString(),
                updatedAt: item.updatedAt.toISOString(),
            }
            : result;
    }
    async list(query, admin = false) {
        const [items, total] = await this.em.findAndCount(image_prompt_entity_1.ImagePrompt, (0, prompts_values_1.promptWhere)(query, admin), {
            populate: ['media'],
            orderBy: { id: 'DESC' },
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
        (0, prompts_values_1.promptId)(id);
        const item = await this.em.findOne(image_prompt_entity_1.ImagePrompt, admin ? { id } : { id, status: 'published' }, {
            populate: ['media'],
        });
        if (!item)
            throw new common_1.NotFoundException((0, i18n_1.msg)('prompt.notFoundOrUnpublished'));
        return this.serialize(item, admin);
    }
    async submission(requestId) {
        const item = await this.em.findOne(image_prompt_entity_1.ImagePrompt, { requestId }, { populate: ['media'] });
        if (!item)
            throw new common_1.NotFoundException((0, i18n_1.msg)('prompt.submissionNotFound'));
        return { state: 'saved', item: this.serialize(item, true) };
    }
    async metadata() {
        const [result] = await this.em.execute(`with public_prompts as (select id,model,tags from image_prompt where status='published'),
      tags as (select min(tag) as label,count(distinct p.id)::int as count from public_prompts p
        cross join lateral jsonb_array_elements_text(p.tags) tag group by lower(tag)),
      models as (select min(model) as label,count(*)::int as count from public_prompts where model<>'' group by lower(model))
      select jsonb_build_object('prompts',(select count(*)::int from public_prompts),'models',(select count(*)::int from models),'tags',(select count(*)::int from tags)) as stats,
        coalesce((select jsonb_agg(jsonb_build_object('label',label,'count',count) order by count desc,label) from models),'[]'::jsonb) as models,
        coalesce((select jsonb_agg(jsonb_build_object('label',label,'count',count) order by count desc,label) from tags),'[]'::jsonb) as tags`);
        return result;
    }
    async save(id, input) {
        if (id !== null)
            (0, prompts_values_1.promptId)(id);
        if (id === null && (!input.title || !input.prompt || !input.requestId || input.revision !== undefined))
            throw new common_1.BadRequestException((0, i18n_1.msg)('prompt.createRequiresFields'));
        if (id !== null && (input.revision === undefined || input.requestId !== undefined))
            throw new common_1.BadRequestException((0, i18n_1.msg)('prompt.editRequiresRevision'));
        const values = (0, prompts_values_1.promptValues)(input);
        const hash = (0, moment_values_1.submissionHash)(values);
        const savedId = await this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            if (id === null) {
                const prior = await em.findOne(image_prompt_entity_1.ImagePrompt, { requestId: input.requestId });
                if (prior) {
                    if (prior.requestHash !== hash)
                        throw new common_1.ConflictException((0, i18n_1.msg)('prompt.submissionConflict'));
                    return prior.id;
                }
            }
            const { mediaId, ...fields } = values;
            const media = mediaId ? await em.findOne(media_asset_entity_1.MediaAsset, { id: mediaId, deletedAt: null }) : null;
            if (mediaId && (!media || !media.mimeType.startsWith('image/') || media.width < 1 || media.height < 1))
                throw new common_1.BadRequestException((0, i18n_1.msg)('prompt.mediaInvalid'));
            const item = id !== null
                ? await em.findOne(image_prompt_entity_1.ImagePrompt, { id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE })
                : em.create(image_prompt_entity_1.ImagePrompt, {
                    title: input.title,
                    prompt: input.prompt,
                    requestId: input.requestId,
                    requestHash: hash,
                });
            if (!item)
                throw new common_1.NotFoundException((0, i18n_1.msg)('prompt.notFound'));
            if (id !== null && item.revision !== input.revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('prompt.revisionConflict'));
            Object.assign(item, fields);
            if (mediaId !== undefined)
                item.media = media;
            if (Boolean(item.media) === Boolean(item.externalImageUrl))
                throw new common_1.BadRequestException((0, i18n_1.msg)('prompt.imageSourceExclusive'));
            if (item.status === 'published' && !item.publishedAt)
                item.publishedAt = new Date();
            if (id !== null)
                item.revision++;
            await em.flush();
            await (0, media_references_1.synchronizeMediaReferences)(em, `image-prompt:${item.id}`, 'image-prompt', item.media ? [(0, media_references_1.mediaUrl)(item.media.id)] : [], { imagePrompt: item });
            await em.flush();
            return item.id;
        });
        return this.detail(savedId, true);
    }
};
exports.PromptsService = PromptsService;
exports.PromptsService = PromptsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], PromptsService);
//# sourceMappingURL=prompts.service.js.map