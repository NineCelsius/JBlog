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
exports.GuestbookWriteService = void 0;
exports.lockGuestbook = lockGuestbook;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const postgresql_1 = require("@mikro-orm/postgresql");
const core_1 = require("@mikro-orm/core");
const guestbook_message_entity_1 = require("../../entities/guestbook-message.entity");
const guestbook_reaction_entity_1 = require("../../entities/guestbook-reaction.entity");
const comment_policy_entity_1 = require("../../entities/comment-policy.entity");
const site_settings_entity_1 = require("../../entities/site-settings.entity");
const media_reference_entity_1 = require("../../entities/media-reference.entity");
const media_references_1 = require("../media/media-references");
const moment_values_1 = require("../moment/moment-values");
const guestbook_read_service_1 = require("./guestbook-read.service");
const owner_events_1 = require("../operations/owner-events");
const guestbook_values_1 = require("./guestbook-values");
const client_context_1 = require("../../common/utils/client-context");
const i18n_1 = require("../../common/i18n");
async function lockGuestbook(em) {
    await em.execute('select pg_advisory_xact_lock(742920)');
}
let GuestbookWriteService = class GuestbookWriteService {
    em;
    read;
    config;
    constructor(em, read, config) {
        this.em = em;
        this.read = read;
        this.config = config;
    }
    clientContext(request) {
        return {
            browser: (0, client_context_1.parseBrowser)(request.get('user-agent')),
            region: (0, client_context_1.clientRegion)(request, this.config?.get('CLIENT_REGION_HEADER') || client_context_1.DEFAULT_CLIENT_REGION_HEADER),
        };
    }
    async create(body, visitor, adminId, client = {}) {
        const identity = adminId ? `admin:${adminId}` : visitor;
        const hash = (0, moment_values_1.submissionHash)({ ...body, replyToId: body.replyToId ?? null });
        const id = await this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            await lockGuestbook(em);
            const existing = await em.findOne(guestbook_message_entity_1.GuestbookMessage, { visitorIdHash: identity, requestId: body.requestId });
            if (existing) {
                if (existing.deletedAt || existing.requestHash !== hash || (!adminId && existing.status === 'hidden'))
                    throw new common_1.ConflictException((0, i18n_1.msg)('guestbook.submissionHandled'));
                return existing.id;
            }
            const parent = body.replyToId
                ? await em.findOne(guestbook_message_entity_1.GuestbookMessage, { id: (0, guestbook_values_1.guestbookId)(body.replyToId), ...guestbook_values_1.PUBLIC_GUESTBOOK })
                : null;
            if (body.replyToId && !parent)
                throw new common_1.NotFoundException((0, i18n_1.msg)('guestbook.replyTargetMissing'));
            const site = adminId ? await em.findOneOrFail(site_settings_entity_1.SiteSettings, { id: 'default' }) : null;
            const policy = await em.findOneOrFail(comment_policy_entity_1.CommentPolicy, { id: 'default' }, { refresh: true });
            const avatar = site ? site.values.avatar : (0, moment_values_1.momentUrl)(body.avatar ?? '', true, true);
            const note = em.create(guestbook_message_entity_1.GuestbookMessage, {
                content: body.content,
                author: site ? site.values.ownerName : body.author,
                avatar,
                visitorIdHash: identity,
                isOwner: !!adminId,
                status: !adminId && policy.requireApproval ? 'pending' : 'published',
                replyTo: parent,
                requestId: body.requestId,
                requestHash: hash,
                browser: client.browser || null,
                region: client.region || null,
            });
            await em.flush();
            await (0, media_references_1.synchronizeMediaReferences)(em, `guestbook:${note.id}`, 'guestbook', [avatar], { guestbookMessage: note });
            await em.flush();
            if (!adminId)
                await (0, owner_events_1.recordOwnerEvent)(em, 'guestbook', note.id, note.status === 'pending' ? 'pending_review' : 'new_guestbook');
            return note.id;
        });
        return this.read.detail(id, visitor, !!adminId);
    }
    async update(id, body) {
        (0, guestbook_values_1.guestbookId)(id);
        if (body.status === undefined && body.isPinned === undefined)
            throw new common_1.BadRequestException((0, i18n_1.msg)('guestbook.stateChangeRequired'));
        await this.em.transactional(async (em) => {
            await lockGuestbook(em);
            const note = await em.findOne(guestbook_message_entity_1.GuestbookMessage, { id, deletedAt: null }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!note)
                throw new common_1.NotFoundException((0, i18n_1.msg)('guestbook.notFoundOrDeleted'));
            if (note.revision !== body.revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('guestbook.statusChanged'));
            const status = body.status ?? note.status;
            if (body.isPinned && status !== 'published')
                throw new common_1.BadRequestException((0, i18n_1.msg)('guestbook.pinRequiresPublished'));
            const pinned = status === 'published' && (body.isPinned ?? note.isPinned);
            if (pinned) {
                await em.execute('update guestbook_message set is_pinned=false,revision=revision+1,updated_at=now() where id<>? and is_pinned=true', [id]);
            }
            note.status = status;
            note.isPinned = pinned;
            note.revision++;
            await em.flush();
        });
        return this.read.detail(id, '', true);
    }
    async remove(id, revision) {
        (0, guestbook_values_1.guestbookId)(id);
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            await lockGuestbook(em);
            const note = await em.findOne(guestbook_message_entity_1.GuestbookMessage, { id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!note)
                throw new common_1.NotFoundException((0, i18n_1.msg)('guestbook.notFound'));
            if (note.deletedAt)
                return { ok: true };
            if (note.revision !== revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('guestbook.changedBeforeDelete'));
            note.deletedAt = new Date();
            note.isPinned = false;
            note.revision++;
            await em.nativeDelete(guestbook_reaction_entity_1.GuestbookReaction, { message: note });
            await em.nativeDelete(media_reference_entity_1.MediaReference, { guestbookMessage: note });
            await em.flush();
            return { ok: true };
        });
    }
    async react(id, visitor, body) {
        (0, guestbook_values_1.guestbookId)(id);
        return this.em.transactional(async (em) => {
            await lockGuestbook(em);
            const note = await em.findOne(guestbook_message_entity_1.GuestbookMessage, { id, ...guestbook_values_1.PUBLIC_GUESTBOOK }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE });
            if (!note)
                throw new common_1.NotFoundException((0, i18n_1.msg)('guestbook.notFoundOrPrivate'));
            const existing = await em.findOne(guestbook_reaction_entity_1.GuestbookReaction, { message: note, visitorIdHash: visitor, emoji: body.emoji });
            if (body.reacted && !existing)
                em.create(guestbook_reaction_entity_1.GuestbookReaction, { message: note, visitorIdHash: visitor, emoji: body.emoji });
            if (!body.reacted && existing)
                em.remove(existing);
            await em.flush();
            const reactions = await em.execute('select emoji,count(*)::int as count,bool_or(visitor_id_hash=?) as reacted from guestbook_reaction where message_id=? group by emoji order by emoji', [visitor, id]);
            return { id, reactions };
        });
    }
};
exports.GuestbookWriteService = GuestbookWriteService;
exports.GuestbookWriteService = GuestbookWriteService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        guestbook_read_service_1.GuestbookReadService,
        config_1.ConfigService])
], GuestbookWriteService);
//# sourceMappingURL=guestbook-write.service.js.map