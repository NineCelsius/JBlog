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
exports.QUOTE_SOURCES = exports.QUOTE_FIELD_PATTERN = exports.QUOTE_API_TEXT_LIMIT = exports.SiteExtrasError = exports.SiteFooterLinkDto = exports.SiteNavItemDto = exports.SITE_LIMITS = exports.SITE_NAV_KEYS = void 0;
exports.defaultSiteExtras = defaultSiteExtras;
exports.isHttpUrl = isHttpUrl;
exports.isSitePath = isSitePath;
exports.normalizeSiteExtrasInput = normalizeSiteExtrasInput;
exports.withSiteExtrasDefaults = withSiteExtrasDefaults;
exports.publicSiteNavigation = publicSiteNavigation;
const class_validator_1 = require("class-validator");
const i18n_1 = require("../../common/i18n");
const site_quote_settings_1 = require("./site-quote-settings");
exports.SITE_NAV_KEYS = [
    'home',
    'archive',
    'projects',
    'gallery',
    'albums',
    'flash',
    'links',
    'guestbook',
    'subscriptions',
    'about',
    'prompts',
    'tabs',
];
exports.SITE_LIMITS = {
    externalNav: 4,
    navLabel: 20,
    footerLinks: 8,
    footerLabel: 30,
    url: 1000,
    quotes: 30,
    quote: 120,
    quoteApiUrl: 1000,
    quoteApiField: 120,
    icpNumber: 40,
    icpUrl: 300,
    copyright: 200,
};
function defaultSiteExtras(locale = (0, i18n_1.siteDefaultLocale)()) {
    const quotes = (0, site_quote_settings_1.defaultQuoteSettings)(locale);
    if (locale === 'en')
        return {
            navigation: exports.SITE_NAV_KEYS.map((key) => ({ type: 'route', key, visible: true })),
            footerLinks: [
                { label: 'About', url: '/about', newTab: false },
                { label: 'RSS', url: '/rss.xml', newTab: true },
                { label: 'Sitemap', url: '/sitemap.xml', newTab: true },
            ],
            ...quotes,
            icpNumber: '',
            icpUrl: '',
            copyright: '',
        };
    return {
        navigation: exports.SITE_NAV_KEYS.map((key) => ({ type: 'route', key, visible: true })),
        footerLinks: [
            { label: '关于本站', url: '/about', newTab: false },
            { label: 'RSS 订阅', url: '/rss.xml', newTab: true },
            { label: '站点地图', url: '/sitemap.xml', newTab: true },
        ],
        ...quotes,
        icpNumber: '',
        icpUrl: '',
        copyright: '',
    };
}
const isRoute = (item) => item.type === 'route';
const isExternal = (item) => item.type === 'external';
class SiteNavItemDto {
    type;
    key;
    label;
    url;
    newTab;
    visible;
}
exports.SiteNavItemDto = SiteNavItemDto;
__decorate([
    (0, class_validator_1.IsIn)(['route', 'external']),
    __metadata("design:type", String)
], SiteNavItemDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(isRoute),
    (0, class_validator_1.IsIn)(exports.SITE_NAV_KEYS),
    __metadata("design:type", String)
], SiteNavItemDto.prototype, "key", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(isExternal),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(exports.SITE_LIMITS.navLabel),
    __metadata("design:type", String)
], SiteNavItemDto.prototype, "label", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(isExternal),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(exports.SITE_LIMITS.url),
    __metadata("design:type", String)
], SiteNavItemDto.prototype, "url", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(isExternal),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SiteNavItemDto.prototype, "newTab", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SiteNavItemDto.prototype, "visible", void 0);
class SiteFooterLinkDto {
    label;
    url;
    newTab;
}
exports.SiteFooterLinkDto = SiteFooterLinkDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(exports.SITE_LIMITS.footerLabel),
    __metadata("design:type", String)
], SiteFooterLinkDto.prototype, "label", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(exports.SITE_LIMITS.url),
    __metadata("design:type", String)
], SiteFooterLinkDto.prototype, "url", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SiteFooterLinkDto.prototype, "newTab", void 0);
function isHttpUrl(value) {
    try {
        const url = new URL(value);
        return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password && !/[\s\\]/.test(value);
    }
    catch {
        return false;
    }
}
function isSitePath(value) {
    return /^\/(?!\/)[^\s\\]*$/.test(value);
}
class SiteExtrasError extends Error {
    localized;
    constructor(message) {
        super(typeof message === 'string' ? message : message.message);
        this.localized = message;
    }
}
exports.SiteExtrasError = SiteExtrasError;
function fail(message) {
    throw new SiteExtrasError(message);
}
const trimmedText = (value) => (typeof value === 'string' ? value.trim() : '');
function normalizeRouteNavItem(item, keys) {
    if (['label', 'url', 'newTab'].some((key) => item[key] !== undefined))
        fail((0, i18n_1.msg)('site.navRouteCustomized'));
    const key = String(item.key);
    if (!exports.SITE_NAV_KEYS.includes(key))
        fail((0, i18n_1.msg)('site.navUnknownModule'));
    if (keys.has(key))
        fail((0, i18n_1.msg)('site.navModuleDuplicate'));
    keys.add(key);
    if (key === 'home' && !item.visible)
        fail((0, i18n_1.msg)('site.navHomeHidden'));
    return { type: 'route', key: key, visible: item.visible };
}
function normalizeExternalNavItem(item, urls) {
    if (item.key !== undefined)
        fail((0, i18n_1.msg)('site.navExternalKey'));
    const label = trimmedText(item.label);
    const url = trimmedText(item.url);
    if (!label || label.length > exports.SITE_LIMITS.navLabel)
        fail((0, i18n_1.msg)('site.navExternalLabelLength', { max: exports.SITE_LIMITS.navLabel }));
    if (url.length > exports.SITE_LIMITS.url || !isHttpUrl(url))
        fail((0, i18n_1.msg)('site.navExternalUrlInvalid'));
    if (typeof item.newTab !== 'boolean')
        fail((0, i18n_1.msg)('site.navExternalNewTab'));
    if (urls.has(url))
        fail((0, i18n_1.msg)('site.navExternalUrlDuplicate'));
    urls.add(url);
    return { type: 'external', label, url, newTab: item.newTab, visible: item.visible };
}
function normalizeNavItem(item, keys, urls) {
    if (!item || typeof item !== 'object')
        fail((0, i18n_1.msg)('site.navFormatInvalid'));
    const entry = item;
    if (typeof entry.visible !== 'boolean')
        fail((0, i18n_1.msg)('site.navVisibleBoolean'));
    if (entry.type === 'route')
        return normalizeRouteNavItem(entry, keys);
    if (entry.type === 'external')
        return normalizeExternalNavItem(entry, urls);
    return fail((0, i18n_1.msg)('site.navItemTypeInvalid'));
}
function normalizeNavigation(value) {
    if (!Array.isArray(value))
        fail((0, i18n_1.msg)('site.navFormatInvalid'));
    const keys = new Set();
    const urls = new Set();
    const navigation = [];
    for (const item of value)
        navigation.push(normalizeNavItem(item, keys, urls));
    if (urls.size > exports.SITE_LIMITS.externalNav)
        fail((0, i18n_1.msg)('site.navExternalTooMany', { max: exports.SITE_LIMITS.externalNav }));
    for (const key of exports.SITE_NAV_KEYS)
        if (!keys.has(key))
            navigation.push({ type: 'route', key, visible: true });
    return navigation;
}
function normalizeFooterLink(link, seen) {
    if (!link || typeof link !== 'object')
        return fail((0, i18n_1.msg)('site.footerFormatInvalid'));
    const entry = link;
    const label = trimmedText(entry.label);
    const url = trimmedText(entry.url);
    if (!label || label.length > exports.SITE_LIMITS.footerLabel)
        fail((0, i18n_1.msg)('site.footerLabelLength', { max: exports.SITE_LIMITS.footerLabel }));
    if (url.length > exports.SITE_LIMITS.url || (!isSitePath(url) && !isHttpUrl(url)))
        fail((0, i18n_1.msg)('site.footerUrlInvalid'));
    if (typeof entry.newTab !== 'boolean')
        fail((0, i18n_1.msg)('site.footerNewTab'));
    if (seen.has(url))
        fail((0, i18n_1.msg)('site.footerUrlDuplicate'));
    seen.add(url);
    return { label, url, newTab: entry.newTab };
}
function normalizeFooterLinks(value) {
    if (!Array.isArray(value))
        fail((0, i18n_1.msg)('site.footerFormatInvalid'));
    const links = value;
    if (links.length > exports.SITE_LIMITS.footerLinks)
        fail((0, i18n_1.msg)('site.footerTooMany', { max: exports.SITE_LIMITS.footerLinks }));
    const seen = new Set();
    return links.map((link) => normalizeFooterLink(link, seen));
}
const FILING_FIELDS = [
    ['icpNumber', exports.SITE_LIMITS.icpNumber],
    ['icpUrl', exports.SITE_LIMITS.icpUrl],
    ['copyright', exports.SITE_LIMITS.copyright],
];
function normalizeFilingFields(input, result) {
    for (const [key, max] of FILING_FIELDS) {
        const value = input[key];
        if (value === undefined)
            continue;
        if (typeof value !== 'string' || value.trim().length > max || /[\r\n]/.test(value))
            fail((0, i18n_1.msg)('site.filingFormatInvalid'));
        result[key] = value.trim();
    }
}
function normalizeSiteExtrasInput(input) {
    const result = {};
    if (input.navigation !== undefined)
        result.navigation = normalizeNavigation(input.navigation);
    if (input.footerLinks !== undefined)
        result.footerLinks = normalizeFooterLinks(input.footerLinks);
    if (input.quotes !== undefined)
        result.quotes = (0, site_quote_settings_1.normalizeQuotes)(input.quotes);
    (0, site_quote_settings_1.normalizeQuoteApi)(input, result);
    normalizeFilingFields(input, result);
    if (result.icpUrl && !isHttpUrl(result.icpUrl))
        fail((0, i18n_1.msg)('site.filingUrlInvalid'));
    return result;
}
function withSiteExtrasDefaults(values) {
    const defaults = defaultSiteExtras();
    const navigation = Array.isArray(values.navigation)
        ? values.navigation.filter((item) => item.type !== 'route' || exports.SITE_NAV_KEYS.includes(item.key))
        : defaults.navigation;
    for (const key of exports.SITE_NAV_KEYS)
        if (!navigation.some((item) => item.type === 'route' && item.key === key))
            navigation.push({ type: 'route', key, visible: true });
    return {
        ...values,
        navigation,
        footerLinks: values.footerLinks ?? defaults.footerLinks,
        ...(0, site_quote_settings_1.withQuoteDefaults)({ ...values, quotes: values.quotes ?? defaults.quotes }),
        icpNumber: values.icpNumber ?? '',
        icpUrl: values.icpUrl ?? '',
        copyright: values.copyright ?? '',
    };
}
function publicSiteNavigation(navigation) {
    return navigation.filter((item) => item.type === 'route' || item.visible);
}
var site_quote_settings_2 = require("./site-quote-settings");
Object.defineProperty(exports, "QUOTE_API_TEXT_LIMIT", { enumerable: true, get: function () { return site_quote_settings_2.QUOTE_API_TEXT_LIMIT; } });
Object.defineProperty(exports, "QUOTE_FIELD_PATTERN", { enumerable: true, get: function () { return site_quote_settings_2.QUOTE_FIELD_PATTERN; } });
Object.defineProperty(exports, "QUOTE_SOURCES", { enumerable: true, get: function () { return site_quote_settings_2.QUOTE_SOURCES; } });
//# sourceMappingURL=site-navigation.js.map