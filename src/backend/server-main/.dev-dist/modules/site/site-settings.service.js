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
exports.SiteSettingsService = void 0;
exports.withPresenceDefaults = withPresenceDefaults;
exports.presenceExpired = presenceExpired;
exports.normalizeExpiry = normalizeExpiry;
exports.validateSiteExtras = validateSiteExtras;
const postgresql_1 = require("@mikro-orm/postgresql");
const i18n_1 = require("../../common/i18n");
const core_1 = require("@mikro-orm/core");
const common_1 = require("@nestjs/common");
const site_settings_entity_1 = require("../../entities/site-settings.entity");
const media_references_1 = require("../media/media-references");
const content_context_entity_1 = require("../../entities/content-context.entity");
const about_settings_1 = require("./about-settings");
const site_navigation_1 = require("./site-navigation");
const site_time_zone_1 = require("./site-time-zone");
function withPresenceDefaults(values) {
    return (0, site_navigation_1.withSiteExtrasDefaults)({
        ...values,
        presenceLabel: values.presenceLabel ?? '',
        presenceSignature: values.presenceSignature ?? '',
        launchedAt: values.launchedAt ?? '',
        presenceStatus: values.presenceStatus ?? '',
        presenceExpiresAt: values.presenceExpiresAt ?? '',
        timeZone: (0, site_time_zone_1.siteTimeZoneOf)(values),
        searchIndexing: values.searchIndexing ?? true,
        tabIcon: values.tabIcon ?? '',
    });
}
function presenceExpired(expiresAt, now) {
    const at = expiresAt ? Date.parse(expiresAt) : Number.NaN;
    return Number.isFinite(at) && at <= now.getTime();
}
function normalizeExpiry(value) {
    if (!value)
        return '';
    const at = Date.parse(value);
    if (!Number.isFinite(at))
        throw new common_1.BadRequestException((0, i18n_1.msg)('site.presenceExpiresInvalid'));
    return new Date(at).toISOString();
}
function validateSiteExtras(input) {
    try {
        return (0, site_navigation_1.normalizeSiteExtrasInput)(input);
    }
    catch (error) {
        if (error instanceof site_navigation_1.SiteExtrasError)
            throw new common_1.BadRequestException(error.localized);
        throw error;
    }
}
function mergeSettingsValues(input, current, extras) {
    return {
        about: input.about ?? current.about ?? (0, about_settings_1.emptyAbout)(),
        name: input.name,
        description: input.description,
        ownerName: input.ownerName,
        ownerTitle: input.ownerTitle,
        avatar: input.avatar,
        avatarAlt: input.avatarAlt,
        tabIcon: input.tabIcon ?? current.tabIcon ?? '',
        seoTitle: input.seoTitle,
        seoDescription: input.seoDescription,
        announcement: input.announcement,
        socials: input.socials,
        presenceLabel: input.presenceLabel ?? current.presenceLabel ?? '',
        presenceSignature: input.presenceSignature ?? current.presenceSignature ?? '',
        launchedAt: input.launchedAt ?? current.launchedAt ?? '',
        presenceStatus: input.presenceStatus ?? current.presenceStatus ?? '',
        presenceExpiresAt: normalizeExpiry(input.presenceExpiresAt ?? current.presenceExpiresAt ?? ''),
        timeZone: input.timeZone ?? (0, site_time_zone_1.siteTimeZoneOf)(current),
        searchIndexing: input.searchIndexing ?? current.searchIndexing ?? true,
        navigation: extras.navigation ?? current.navigation,
        footerLinks: extras.footerLinks ?? current.footerLinks,
        quotes: extras.quotes ?? current.quotes,
        quoteSource: extras.quoteSource ?? current.quoteSource,
        quoteApiUrl: extras.quoteApiUrl ?? current.quoteApiUrl,
        quoteApiField: extras.quoteApiField ?? current.quoteApiField,
        icpNumber: extras.icpNumber ?? current.icpNumber,
        icpUrl: extras.icpUrl ?? current.icpUrl,
        copyright: extras.copyright ?? current.copyright,
    };
}
let SiteSettingsService = class SiteSettingsService {
    em;
    constructor(em) {
        this.em = em;
    }
    async context() {
        return this.em.findOneOrFail(content_context_entity_1.ContentContext, { id: 'default' }, { refresh: true });
    }
    async get(publicView = false, now = new Date()) {
        const settings = await this.em.findOneOrFail(site_settings_entity_1.SiteSettings, { id: 'default' }, { refresh: true });
        const values = withPresenceDefaults(settings.values);
        return {
            ...values,
            ...(publicView && presenceExpired(values.presenceExpiresAt, now)
                ? { presenceLabel: '', presenceStatus: '' }
                : {}),
            ...(publicView ? { navigation: (0, site_navigation_1.publicSiteNavigation)(values.navigation) } : {}),
            ...(publicView ? { quoteApiUrl: '', quoteApiField: '' } : {}),
            about: publicView ? (0, about_settings_1.publicAbout)(settings.values.about) : (settings.values.about ?? (0, about_settings_1.emptyAbout)()),
            ...(publicView ? {} : { revision: settings.revision }),
            updatedAt: settings.updatedAt.toISOString(),
        };
    }
    validateUrls(input) {
        const http = (value) => {
            try {
                const url = new URL(value);
                return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password;
            }
            catch {
                return false;
            }
        };
        if (input.avatar && !/^\/(?!\/)[^\\\s]*$/.test(input.avatar) && !http(input.avatar))
            throw new common_1.BadRequestException((0, i18n_1.msg)('site.avatarUrlInvalid'));
        if (input.tabIcon && !/^\/(?!\/)[^\\\s]*$/.test(input.tabIcon) && !http(input.tabIcon))
            throw new common_1.BadRequestException((0, i18n_1.msg)('site.tabIconUrlInvalid'));
        for (const link of input.socials) {
            if (!http(link.href) && !/^mailto:[^\s?@]+@[^\s?@]+\.[^\s?@]+$/.test(link.href))
                throw new common_1.BadRequestException((0, i18n_1.msg)('site.socialLinkInvalid'));
        }
    }
    async save(input, reason = (0, i18n_1.zh)('site.reasonUpdate')) {
        this.validateUrls(input);
        const extras = validateSiteExtras(input);
        if (input.about &&
            new Set(input.about.sections.map((section) => section.kind)).size !== input.about.sections.length)
            throw new common_1.BadRequestException((0, i18n_1.msg)('site.aboutSectionDuplicate'));
        return this.em.transactional(async (em) => {
            await (0, media_references_1.lockMedia)(em);
            const settings = await em.findOneOrFail(site_settings_entity_1.SiteSettings, { id: 'default' }, { lockMode: core_1.LockMode.PESSIMISTIC_WRITE, refresh: true });
            if (settings.revision !== input.revision)
                throw new common_1.ConflictException((0, i18n_1.msg)('site.revisionConflict'));
            const current = (0, site_navigation_1.withSiteExtrasDefaults)(settings.values);
            const values = mergeSettingsValues(input, current, extras);
            const now = new Date();
            settings.values = {
                ...values,
                announcementUpdatedAt: values.announcement === settings.values.announcement
                    ? settings.values.announcementUpdatedAt
                    : now.toISOString(),
            };
            settings.revision += 1;
            settings.updatedAt = now;
            em.create(site_settings_entity_1.SiteSettingsRevision, { revision: settings.revision, values: settings.values, reason, createdAt: now });
            await (0, media_references_1.synchronizeMediaReferences)(em, 'site:default', 'site', (0, about_settings_1.siteImageValues)(settings.values), {});
            await (0, media_references_1.synchronizeMediaReferences)(em, `site-revision:${settings.revision}`, 'site-revision', (0, about_settings_1.siteImageValues)(settings.values), { revision: settings.revision });
            await em.flush();
            return { ...settings.values, revision: settings.revision, updatedAt: now.toISOString() };
        });
    }
    async history(page, locale = 'zh-CN') {
        const [items, total] = await this.em.findAndCount(site_settings_entity_1.SiteSettingsRevision, {}, {
            fields: ['revision', 'reason', 'createdAt'],
            orderBy: { revision: 'desc' },
            offset: (page - 1) * 20,
            limit: 20,
        });
        return {
            items: items.map((item) => ({
                revision: item.revision,
                reason: (0, i18n_1.translateStored)(locale, item.reason),
                createdAt: item.createdAt.toISOString(),
            })),
            total,
            page,
            pageSize: 20,
        };
    }
    async historical(revision) {
        const history = await this.em.findOne(site_settings_entity_1.SiteSettingsRevision, { revision });
        if (!history)
            throw new common_1.NotFoundException((0, i18n_1.msg)('site.historyNotFound'));
        return {
            ...withPresenceDefaults(history.values),
            about: history.values.about ?? (0, about_settings_1.emptyAbout)(),
            revision: history.revision,
            updatedAt: history.createdAt.toISOString(),
        };
    }
    async restore(historical, current) {
        const previous = await this.historical(historical);
        return this.save({ ...previous, revision: current }, (0, i18n_1.zh)('site.reasonRestore', { revision: historical }));
    }
};
exports.SiteSettingsService = SiteSettingsService;
exports.SiteSettingsService = SiteSettingsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], SiteSettingsService);
//# sourceMappingURL=site-settings.service.js.map