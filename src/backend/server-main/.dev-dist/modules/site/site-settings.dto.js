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
exports.SaveSiteSettingsDto = exports.ExpectedSiteRevisionDto = exports.PRESENCE_EXPIRES_PATTERN = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const about_settings_1 = require("./about-settings");
const site_time_zone_1 = require("./site-time-zone");
const site_navigation_1 = require("./site-navigation");
const SITE_NAV_LIMIT = site_navigation_1.SITE_NAV_KEYS.length + site_navigation_1.SITE_LIMITS.externalNav;
const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);
class SiteSocialDto {
    label;
    href;
    icon;
}
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(40),
    __metadata("design:type", String)
], SiteSocialDto.prototype, "label", void 0);
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], SiteSocialDto.prototype, "href", void 0);
__decorate([
    (0, class_validator_1.IsIn)([
        'lucide:github',
        'lucide:twitter',
        'lucide:mail',
        'lucide:globe',
        'lucide:link',
        'lucide:rss',
        'lucide:youtube',
        'lucide:linkedin',
    ]),
    __metadata("design:type", String)
], SiteSocialDto.prototype, "icon", void 0);
exports.PRESENCE_EXPIRES_PATTERN = /^(?:\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2}))?$/;
class ExpectedSiteRevisionDto {
    revision;
}
exports.ExpectedSiteRevisionDto = ExpectedSiteRevisionDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], ExpectedSiteRevisionDto.prototype, "revision", void 0);
class SaveSiteSettingsDto extends ExpectedSiteRevisionDto {
    about;
    name;
    description;
    ownerName;
    ownerTitle;
    avatar;
    avatarAlt;
    tabIcon;
    seoTitle;
    seoDescription;
    announcement;
    socials;
    presenceLabel;
    presenceSignature;
    launchedAt;
    presenceStatus;
    presenceExpiresAt;
    timeZone;
    searchIndexing;
    navigation;
    footerLinks;
    quotes;
    quoteSource;
    quoteApiUrl;
    quoteApiField;
    icpNumber;
    icpUrl;
    copyright;
}
exports.SaveSiteSettingsDto = SaveSiteSettingsDto;
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => about_settings_1.AboutSettingsDto),
    __metadata("design:type", about_settings_1.AboutSettingsDto)
], SaveSiteSettingsDto.prototype, "about", void 0);
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "name", void 0);
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(300),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "description", void 0);
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "ownerName", void 0);
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "ownerTitle", void 0);
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "avatar", void 0);
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(300),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "avatarAlt", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "tabIcon", void 0);
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "seoTitle", void 0);
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(320),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "seoDescription", void 0);
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "announcement", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(8),
    (0, class_validator_1.IsObject)({ each: true }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => SiteSocialDto),
    __metadata("design:type", Array)
], SaveSiteSettingsDto.prototype, "socials", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "presenceLabel", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(60),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "presenceSignature", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^(\d{4}-\d{2}-\d{2})?$/, { message: '上线日期需为 YYYY-MM-DD' }),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "launchedAt", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsIn)(['', 'online', 'idle', 'busy']),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "presenceStatus", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(exports.PRESENCE_EXPIRES_PATTERN, { message: '状态到期时间需为带时区的 ISO 8601 时间' }),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "presenceExpiresAt", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(site_time_zone_1.SITE_TIME_ZONE_PATTERN, { message: '站点时区需为 IANA 时区名' }),
    (0, class_validator_1.IsTimeZone)({ message: '站点时区需为 IANA 时区名' }),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "timeZone", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SaveSiteSettingsDto.prototype, "searchIndexing", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(SITE_NAV_LIMIT),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => site_navigation_1.SiteNavItemDto),
    __metadata("design:type", Array)
], SaveSiteSettingsDto.prototype, "navigation", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(site_navigation_1.SITE_LIMITS.footerLinks),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => site_navigation_1.SiteFooterLinkDto),
    __metadata("design:type", Array)
], SaveSiteSettingsDto.prototype, "footerLinks", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(site_navigation_1.SITE_LIMITS.quotes),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.MaxLength)(site_navigation_1.SITE_LIMITS.quote, { each: true }),
    __metadata("design:type", Array)
], SaveSiteSettingsDto.prototype, "quotes", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsIn)(site_navigation_1.QUOTE_SOURCES),
    __metadata("design:type", Object)
], SaveSiteSettingsDto.prototype, "quoteSource", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(site_navigation_1.SITE_LIMITS.quoteApiUrl),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "quoteApiUrl", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(site_navigation_1.SITE_LIMITS.quoteApiField),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "quoteApiField", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(site_navigation_1.SITE_LIMITS.icpNumber),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "icpNumber", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(site_navigation_1.SITE_LIMITS.icpUrl),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "icpUrl", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(site_navigation_1.SITE_LIMITS.copyright),
    __metadata("design:type", String)
], SaveSiteSettingsDto.prototype, "copyright", void 0);
//# sourceMappingURL=site-settings.dto.js.map