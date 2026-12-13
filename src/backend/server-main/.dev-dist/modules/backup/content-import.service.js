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
exports.ContentImportService = void 0;
const postgresql_1 = require("@mikro-orm/postgresql");
const core_1 = require("@mikro-orm/core");
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const content_import_entity_1 = require("../../entities/content-import.entity");
const admin_session_entity_1 = require("../../entities/admin-session.entity");
const media_storage_1 = require("../media/media-storage");
const media_references_1 = require("../media/media-references");
const taxonomy_lock_1 = require("../post/taxonomy-lock");
const admin_post_service_1 = require("../post/admin-post.service");
const admin_flash_service_1 = require("../flash/admin-flash.service");
const site_settings_service_1 = require("../site/site-settings.service");
const comment_moderation_service_1 = require("../comment/comment-moderation.service");
const content_export_service_1 = require("./content-export.service");
const content_package_1 = require("./content-package");
const content_import_plan_1 = require("./content-import-plan");
const guestbook_write_service_1 = require("../guestbook/guestbook-write.service");
const i18n_1 = require("../../common/i18n");
const content_import_dto_1 = require("./content-import-dto");
const content_import_execution_1 = require("./content-import-execution");
let ContentImportService = class ContentImportService {
    em;
    storage;
    exporter;
    posts;
    flashes;
    sites;
    comments;
    constructor(em, storage, exporter, posts, flashes, sites, comments) {
        this.em = em;
        this.storage = storage;
        this.exporter = exporter;
        this.posts = posts;
        this.flashes = flashes;
        this.sites = sites;
        this.comments = comments;
    }
    dto(job, locale = i18n_1.DEFAULT_API_LOCALE) {
        return (0, content_import_dto_1.formatImportJobDto)(job, locale);
    }
    async cleanup() {
        await this.em.execute(`with expired as (select id from content_import where expires_at < now() and completed_at is null and payload is not null for update skip locked limit 10) update content_import set payload=null,last_error='预览已过期，请重新选择文件' where id in (select id from expired)`);
    }
    async get(id, admin, locale = i18n_1.DEFAULT_API_LOCALE) {
        await this.cleanup();
        const job = await this.em.findOne(content_import_entity_1.ContentImport, { id, actorId: admin.id }, { refresh: true });
        if (!job)
            throw new common_1.NotFoundException((0, i18n_1.msg)('backup.importTicketNotFound'));
        return this.dto(job, locale);
    }
    async recent(admin) {
        await this.cleanup();
        const jobs = await this.em.find(content_import_entity_1.ContentImport, { actorId: admin.id }, {
            fields: ['id', 'createdAt', 'expiresAt', 'completedAt', 'startedAt', 'lastError'],
            orderBy: { createdAt: 'desc' },
            limit: 10,
        });
        return jobs.map((job) => ({
            ticket: job.id,
            createdAt: job.createdAt.toISOString(),
            completed: !!job.completedAt,
            expired: !job.completedAt && job.expiresAt <= new Date(),
        }));
    }
    async preview(file, input, admin, locale = i18n_1.DEFAULT_API_LOCALE) {
        (0, content_import_execution_1.assertUploadFileValid)(file);
        const fileHash = (0, node_crypto_1.createHash)('sha256').update(file.buffer).digest('hex');
        const existing = await this.em.findOne(content_import_entity_1.ContentImport, { id: input.requestId });
        if (existing) {
            if (existing.actorId !== admin.id ||
                existing.fileHash !== fileHash ||
                existing.strategy !== input.strategy ||
                existing.includeSettings !== input.includeSettings)
                throw new common_1.ConflictException((0, i18n_1.msg)('backup.uploadIdUsed'));
            return this.get(existing.id, admin, locale);
        }
        const payload = await (0, content_package_1.parseContentPackage)(file.buffer);
        return this.em.transactional(async (em) => {
            await em.execute('select pg_advisory_xact_lock(742915)');
            const duplicate = await em.findOne(content_import_entity_1.ContentImport, { id: input.requestId }, { refresh: true });
            if (duplicate) {
                if (duplicate.actorId !== admin.id ||
                    duplicate.fileHash !== fileHash ||
                    duplicate.strategy !== input.strategy ||
                    duplicate.includeSettings !== input.includeSettings)
                    throw new common_1.ConflictException((0, i18n_1.msg)('backup.uploadIdConflict'));
                return this.dto(duplicate, locale);
            }
            const plan = await (0, content_import_plan_1.makeContentPlan)({
                em,
                exporter: this.exporter,
                storage: this.storage,
                input: payload,
                strategy: input.strategy,
                includeSettings: input.includeSettings,
                ticket: input.requestId,
            });
            const job = em.create(content_import_entity_1.ContentImport, {
                id: input.requestId,
                actorId: admin.id,
                sessionVersion: admin.sessionVersion,
                strategy: input.strategy,
                includeSettings: input.includeSettings,
                fileHash,
                payload,
                plan,
                expiresAt: new Date(Date.now() + 15 * 60000),
            });
            await em.flush();
            return this.dto(job, locale);
        }, { isolationLevel: core_1.IsolationLevel.REPEATABLE_READ });
    }
    async repreview(id, admin, locale = i18n_1.DEFAULT_API_LOCALE) {
        return this.em.transactional(async (em) => {
            const job = await em.findOne(content_import_entity_1.ContentImport, { id, actorId: admin.id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, refresh: true });
            if (!job)
                throw new common_1.NotFoundException((0, i18n_1.msg)('backup.importTicketNotFound'));
            if (job.completedAt)
                return this.dto(job, locale);
            if (!job.payload || job.expiresAt <= new Date())
                throw new common_1.BadRequestException((0, i18n_1.msg)('backup.packageExpired'));
            job.plan = await (0, content_import_plan_1.makeContentPlan)({
                em,
                exporter: this.exporter,
                storage: this.storage,
                input: job.payload,
                strategy: job.strategy,
                includeSettings: job.includeSettings,
                ticket: id,
            });
            job.expiresAt = new Date(Date.now() + 15 * 60000);
            job.sessionVersion = admin.sessionVersion;
            job.lastError = undefined;
            job.startedAt = undefined;
            await em.flush();
            return this.dto(job, locale);
        });
    }
    executeImport(id, acknowledgement, confirmation, admin, locale = i18n_1.DEFAULT_API_LOCALE) {
        return this.execute({ id, acknowledgement, confirmation, admin, locale });
    }
    async execute(input) {
        const { id, acknowledgement, admin, locale = i18n_1.DEFAULT_API_LOCALE } = input;
        if (acknowledgement !== '导入为新草稿')
            throw new common_1.BadRequestException((0, i18n_1.msg)('backup.confirmDraftImport'));
        const initial = await this.em.findOne(content_import_entity_1.ContentImport, { id, actorId: admin.id });
        if (!initial)
            throw new common_1.NotFoundException((0, i18n_1.msg)('backup.importTicketNotFound'));
        if (initial.completedAt)
            return this.dto(initial, locale);
        await this.em.nativeUpdate(content_import_entity_1.ContentImport, { id, actorId: admin.id, completedAt: null }, { startedAt: new Date(), lastError: null });
        const written = [];
        try {
            return await this.em.transactional((em) => this.runImport(em, { ...input, locale }, written));
        }
        catch (error) {
            return (0, content_import_execution_1.handleImportFailure)({
                em: this.em,
                storage: this.storage,
                id,
                actorId: admin.id,
                written,
                error,
                locale,
            });
        }
    }
    async runImport(em, input, written) {
        const { id, confirmation, admin, locale } = input;
        await (0, taxonomy_lock_1.lockTaxonomy)(em);
        await (0, media_references_1.lockMedia)(em);
        await (0, guestbook_write_service_1.lockGuestbook)(em);
        const job = await em.findOneOrFail(content_import_entity_1.ContentImport, { id, actorId: admin.id }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, refresh: true });
        if (job.completedAt)
            return this.dto(job, locale);
        if (confirmation !== (0, content_package_1.packageHash)(job.plan))
            throw new common_1.ConflictException((0, i18n_1.msg)('backup.previewUpdated'));
        if (!job.payload || job.expiresAt <= new Date() || job.sessionVersion !== admin.sessionVersion)
            throw new common_1.BadRequestException((0, i18n_1.msg)('backup.previewInvalid'));
        if (!(await em.count(admin_session_entity_1.AdminSession, {
            id: admin.sessionId,
            adminUser: admin.id,
            revokedAt: null,
            expiresAt: { $gt: new Date() },
        })))
            throw new common_1.ConflictException((0, i18n_1.msg)('backup.sessionInvalidNotStarted'));
        const current = await (0, content_import_plan_1.makeContentPlan)({
            em,
            exporter: this.exporter,
            storage: this.storage,
            input: job.payload,
            strategy: job.strategy,
            includeSettings: job.includeSettings,
            ticket: id,
        });
        if (!current.ready)
            throw new common_1.ConflictException(current.errors[0] ? (0, i18n_1.rethrowable)(current.errors[0]) : (0, i18n_1.msg)('backup.importConditionsUnmet'));
        if (!job.plan.ready || current.basis !== job.plan.basis)
            throw new common_1.ConflictException((0, i18n_1.msg)('backup.targetChanged'));
        return this.applyImport({ em, job, current, written, locale });
    }
    async applyImport(params) {
        const { em, job, current, written, locale } = params;
        try {
            job.result = await (0, content_import_execution_1.applyImportPayload)({
                em,
                storage: this.storage,
                posts: this.posts,
                flashes: this.flashes,
                sites: this.sites,
                comments: this.comments,
                current,
                payload: job.payload,
                written,
                includeSettings: job.includeSettings,
            });
            job.completedAt = new Date();
            job.payload = undefined;
            job.lastError = undefined;
            await em.flush();
            return this.dto(job, locale);
        }
        catch (error) {
            for (const key of written.splice(0))
                await this.storage.remove(key).catch(() => undefined);
            throw error;
        }
    }
};
exports.ContentImportService = ContentImportService;
exports.ContentImportService = ContentImportService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        media_storage_1.MediaStorage,
        content_export_service_1.ContentExportService,
        admin_post_service_1.AdminPostService,
        admin_flash_service_1.AdminFlashService,
        site_settings_service_1.SiteSettingsService,
        comment_moderation_service_1.CommentModerationService])
], ContentImportService);
//# sourceMappingURL=content-import.service.js.map