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
exports.SetupService = exports.setupProfilePatch = exports.decodeAvatarImage = exports.cravatarUrl = exports.isSafeHttpsUrl = exports.setupTokenMatches = exports.SETUP_CLOSED_MESSAGE = void 0;
const node_crypto_1 = require("node:crypto");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const core_1 = require("@mikro-orm/core");
const postgresql_1 = require("@mikro-orm/postgresql");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const admin_cli_1 = require("../../admin-cli");
const auth_origin_guard_1 = require("../../common/guards/auth-origin.guard");
const i18n_1 = require("../../common/i18n");
const admin_user_entity_1 = require("../../entities/admin-user.entity");
const audit_entry_entity_1 = require("../../entities/audit-entry.entity");
const media_asset_entity_1 = require("../../entities/media-asset.entity");
const site_settings_entity_1 = require("../../entities/site-settings.entity");
const media_image_1 = require("../media/media-image");
const media_references_1 = require("../media/media-references");
const media_storage_1 = require("../media/media-storage");
const about_settings_1 = require("../site/about-settings");
const setup_dto_1 = require("./setup.dto");
const setup_helpers_1 = require("./setup-helpers");
Object.defineProperty(exports, "SETUP_CLOSED_MESSAGE", { enumerable: true, get: function () { return setup_helpers_1.SETUP_CLOSED_MESSAGE; } });
Object.defineProperty(exports, "cravatarUrl", { enumerable: true, get: function () { return setup_helpers_1.cravatarUrl; } });
Object.defineProperty(exports, "decodeAvatarImage", { enumerable: true, get: function () { return setup_helpers_1.decodeAvatarImage; } });
Object.defineProperty(exports, "isSafeHttpsUrl", { enumerable: true, get: function () { return setup_helpers_1.isSafeHttpsUrl; } });
Object.defineProperty(exports, "setupProfilePatch", { enumerable: true, get: function () { return setup_helpers_1.setupProfilePatch; } });
Object.defineProperty(exports, "setupTokenMatches", { enumerable: true, get: function () { return setup_helpers_1.setupTokenMatches; } });
let SetupService = class SetupService {
    em;
    config;
    storage;
    constructor(em, config, storage) {
        this.em = em;
        this.config = config;
        this.storage = storage;
    }
    token() {
        return this.config.get('SETUP_TOKEN')?.trim() ?? '';
    }
    async hasAdmin(em = this.em) {
        return (await em.count(admin_user_entity_1.AdminUser, {})) > 0;
    }
    async status() {
        if (!this.token())
            return { needsSetup: false };
        return { needsSetup: !(await this.hasAdmin()) };
    }
    parse(body) {
        if (!body || typeof body !== 'object' || Array.isArray(body))
            throw new common_1.BadRequestException((0, i18n_1.msg)('setup.tokenInvalid'));
        const input = (0, class_transformer_1.plainToInstance)(setup_dto_1.SetupDto, body);
        const errors = (0, class_validator_1.validateSync)(input, { whitelist: true, forbidNonWhitelisted: true });
        if (errors.length) {
            const first = errors[0];
            const message = Object.values(first.constraints ?? {})[0] ?? `property ${first.property} should not exist`;
            throw new common_1.BadRequestException(message);
        }
        return input;
    }
    async complete(body, request = {}) {
        const expected = this.token();
        if (!expected || (await this.hasAdmin()))
            throw new common_1.NotFoundException(setup_helpers_1.SETUP_CLOSED_MESSAGE);
        if (!(0, auth_origin_guard_1.isAllowedAuthOrigin)(request.origin, request.host, this.config.get('CORS_ORIGIN', ''), this.config.get('AUTH_ALLOW_ANY_ORIGIN', 'false') === 'true'))
            throw new common_1.ForbiddenException((0, i18n_1.msg)('common.crossSiteAuth'));
        const token = body?.token;
        if (!(0, setup_helpers_1.setupTokenMatches)(token, expected))
            throw new common_1.ForbiddenException((0, i18n_1.msg)('setup.tokenInvalid'));
        const input = this.parse(body);
        const username = input.username.trim();
        if (!username || username.length > 64)
            throw new common_1.BadRequestException((0, i18n_1.msg)('setup.usernameInvalid'));
        const problem = (0, admin_cli_1.adminPasswordProblem)(input.password);
        if (problem === 'missing')
            throw new common_1.BadRequestException((0, i18n_1.msg)('setup.passwordMissing'));
        if (problem === 'tooShort')
            throw new common_1.BadRequestException((0, i18n_1.msg)('setup.passwordTooShort', { min: admin_cli_1.ADMIN_PASSWORD_MIN_LENGTH }));
        if (problem === 'tooLong')
            throw new common_1.BadRequestException((0, i18n_1.msg)('setup.passwordTooLong', { max: admin_cli_1.ADMIN_PASSWORD_MAX_LENGTH }));
        for (const link of input.socials ?? [])
            if (!(0, setup_helpers_1.isSafeHttpUrl)(link.href))
                throw new common_1.BadRequestException((0, i18n_1.msg)('setup.socialUrlInvalid'));
        let avatar;
        let avatarImage;
        if (input.avatarSource === 'url') {
            if (!input.avatarUrl || !(0, setup_helpers_1.isSafeHttpsUrl)(input.avatarUrl))
                throw new common_1.BadRequestException((0, i18n_1.msg)('setup.avatarUrlInvalid'));
            avatar = input.avatarUrl;
        }
        else if (input.avatarSource === 'cravatar') {
            if (!input.email)
                throw new common_1.BadRequestException((0, i18n_1.msg)('setup.avatarEmailRequired'));
            avatar = (0, setup_helpers_1.cravatarUrl)(input.email);
        }
        else if (input.avatarSource === 'image') {
            try {
                avatarImage = await (0, media_image_1.normalizeImage)((0, setup_helpers_1.decodeAvatarImage)(input.avatarImage));
            }
            catch {
                throw new common_1.BadRequestException((0, i18n_1.msg)('setup.avatarInvalid'));
            }
        }
        const passwordHash = await (0, admin_cli_1.hashAdminPassword)(input.password);
        let avatarKey;
        try {
            return await this.em.transactional(async (tx) => {
                await tx.execute('lock table admin_user in share row exclusive mode');
                if (await this.hasAdmin(tx))
                    throw new common_1.ConflictException((0, i18n_1.msg)('setup.alreadyCompleted'));
                const user = (0, admin_cli_1.createAdminAccount)(tx, { username, passwordHash });
                if (avatarImage) {
                    await (0, media_references_1.lockMedia)(tx);
                    const id = (0, node_crypto_1.randomUUID)();
                    avatarKey = `${id}.webp`;
                    await this.storage.put(avatarKey, avatarImage.buffer);
                    tx.create(media_asset_entity_1.MediaAsset, {
                        id,
                        originalName: avatarImage.name,
                        storageKey: avatarKey,
                        mimeType: 'image/webp',
                        byteSize: avatarImage.buffer.length,
                        width: avatarImage.width,
                        height: avatarImage.height,
                        sha256: (0, node_crypto_1.createHash)('sha256').update(avatarImage.buffer).digest('hex'),
                        alt: (0, i18n_1.zh)('setup.avatarAlt'),
                    });
                    await tx.flush();
                    avatar = (0, media_references_1.mediaUrl)(id);
                }
                const fields = await this.applyProfile(tx, input, avatar);
                const now = new Date();
                tx.create(audit_entry_entity_1.AuditEntry, {
                    action: 'setup.complete',
                    resourceType: 'account',
                    resourceId: user.id,
                    actorId: user.id,
                    actorName: username,
                    state: 'success',
                    statusCode: 201,
                    summary: { fields },
                    createdAt: now,
                    finishedAt: now,
                });
                await tx.flush();
                return { username };
            });
        }
        catch (error) {
            if (avatarKey)
                await this.storage.remove(avatarKey).catch(() => undefined);
            if (error instanceof core_1.UniqueConstraintViolationException)
                throw new common_1.ConflictException((0, i18n_1.msg)('setup.alreadyCompleted'));
            throw error;
        }
    }
    async applyProfile(tx, input, avatar) {
        await (0, media_references_1.lockMedia)(tx);
        const settings = await tx.findOne(site_settings_entity_1.SiteSettings, { id: 'default' }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, refresh: true });
        if (!settings)
            return [];
        const patch = (0, setup_helpers_1.setupProfilePatch)(settings.values, input, avatar);
        const changed = Object.keys(patch);
        if (!changed.length)
            return [];
        const now = new Date();
        settings.values = { ...settings.values, ...patch };
        settings.revision += 1;
        settings.updatedAt = now;
        tx.create(site_settings_entity_1.SiteSettingsRevision, {
            revision: settings.revision,
            values: settings.values,
            reason: (0, i18n_1.zh)('setup.reasonSiteProfile'),
            createdAt: now,
        });
        await (0, media_references_1.synchronizeMediaReferences)(tx, 'site:default', 'site', (0, about_settings_1.siteImageValues)(settings.values), {});
        await (0, media_references_1.synchronizeMediaReferences)(tx, `site-revision:${settings.revision}`, 'site-revision', (0, about_settings_1.siteImageValues)(settings.values), { revision: settings.revision });
        const labels = {
            name: (0, i18n_1.zh)('audit.field.name'),
            description: (0, i18n_1.zh)('audit.field.description'),
            ownerName: (0, i18n_1.zh)('audit.field.ownerName'),
            ownerTitle: (0, i18n_1.zh)('audit.field.ownerTitle'),
            avatar: (0, i18n_1.zh)('audit.field.avatar'),
            avatarAlt: (0, i18n_1.zh)('audit.field.avatarAlt'),
            socials: (0, i18n_1.zh)('audit.field.socials'),
            launchedAt: (0, i18n_1.zh)('setup.fieldLaunchedAt'),
        };
        return changed.map((field) => labels[field] ?? field);
    }
};
exports.SetupService = SetupService;
exports.SetupService = SetupService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        config_1.ConfigService,
        media_storage_1.MediaStorage])
], SetupService);
//# sourceMappingURL=setup.service.js.map