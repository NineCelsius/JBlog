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
exports.AboutSettingsDto = exports.AboutSupportDto = exports.AboutSupportMethodDto = exports.AboutTranslationDto = exports.AboutSectionDto = exports.AboutItemDto = exports.AboutItemTranslationDto = exports.ABOUT_V21_SECTION_KINDS = exports.ABOUT_V17_SECTION_KINDS = exports.ABOUT_SECTION_KINDS = void 0;
exports.emptyAbout = emptyAbout;
exports.publicAbout = publicAbout;
exports.siteImageValues = siteImageValues;
exports.aboutUsesV21Fields = aboutUsesV21Fields;
exports.aboutUsesV17Fields = aboutUsesV17Fields;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
exports.ABOUT_SECTION_KINDS = ['experience', 'work', 'skill', 'interest', 'reading', 'now', 'uses'];
exports.ABOUT_V17_SECTION_KINDS = ['now', 'uses'];
exports.ABOUT_V21_SECTION_KINDS = ['work'];
const HTTP_URL = /^(?:$|https?:\/\/[^\s/@]+(?:\/[^\s]*)?$)/;
const IMAGE_URL = /^(?:$|\/(?!\/)[^\\\s]*$|https:\/\/[^\s/@]+(?:\/[^\s]*)?$)/;
class AboutItemTranslationDto {
    title;
    detail;
    period;
}
exports.AboutItemTranslationDto = AboutItemTranslationDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(120),
    __metadata("design:type", String)
], AboutItemTranslationDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], AboutItemTranslationDto.prototype, "detail", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], AboutItemTranslationDto.prototype, "period", void 0);
class AboutItemDto {
    title;
    detail;
    period;
    visible;
    url;
    en;
}
exports.AboutItemDto = AboutItemDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(120),
    __metadata("design:type", String)
], AboutItemDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], AboutItemDto.prototype, "detail", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], AboutItemDto.prototype, "period", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], AboutItemDto.prototype, "visible", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    (0, class_validator_1.Matches)(HTTP_URL),
    __metadata("design:type", String)
], AboutItemDto.prototype, "url", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => AboutItemTranslationDto),
    __metadata("design:type", AboutItemTranslationDto)
], AboutItemDto.prototype, "en", void 0);
class AboutSectionDto {
    kind;
    visible;
    updatedAt;
    items;
}
exports.AboutSectionDto = AboutSectionDto;
__decorate([
    (0, class_validator_1.IsIn)(exports.ABOUT_SECTION_KINDS),
    __metadata("design:type", String)
], AboutSectionDto.prototype, "kind", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], AboutSectionDto.prototype, "visible", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^(?:$|\d{4}-\d{2}-\d{2})$/),
    __metadata("design:type", String)
], AboutSectionDto.prototype, "updatedAt", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(30),
    (0, class_validator_1.IsObject)({ each: true }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => AboutItemDto),
    __metadata("design:type", Array)
], AboutSectionDto.prototype, "items", void 0);
class AboutTranslationDto {
    introduction;
}
exports.AboutTranslationDto = AboutTranslationDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(5000),
    __metadata("design:type", String)
], AboutTranslationDto.prototype, "introduction", void 0);
class AboutSupportMethodDto {
    label;
    url;
    image;
}
exports.AboutSupportMethodDto = AboutSupportMethodDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(40),
    __metadata("design:type", String)
], AboutSupportMethodDto.prototype, "label", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    (0, class_validator_1.Matches)(HTTP_URL),
    __metadata("design:type", String)
], AboutSupportMethodDto.prototype, "url", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    (0, class_validator_1.Matches)(IMAGE_URL),
    __metadata("design:type", String)
], AboutSupportMethodDto.prototype, "image", void 0);
class AboutSupportDto {
    visible;
    message;
    messageEn;
    methods;
}
exports.AboutSupportDto = AboutSupportDto;
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], AboutSupportDto.prototype, "visible", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(300),
    __metadata("design:type", String)
], AboutSupportDto.prototype, "message", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(300),
    __metadata("design:type", String)
], AboutSupportDto.prototype, "messageEn", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(6),
    (0, class_validator_1.IsObject)({ each: true }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => AboutSupportMethodDto),
    __metadata("design:type", Array)
], AboutSupportDto.prototype, "methods", void 0);
class AboutSettingsDto {
    visible;
    introduction;
    sections;
    en;
    showSiteInfo;
    support;
}
exports.AboutSettingsDto = AboutSettingsDto;
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], AboutSettingsDto.prototype, "visible", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(5000),
    __metadata("design:type", String)
], AboutSettingsDto.prototype, "introduction", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(exports.ABOUT_SECTION_KINDS.length),
    (0, class_validator_1.IsObject)({ each: true }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => AboutSectionDto),
    __metadata("design:type", Array)
], AboutSettingsDto.prototype, "sections", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => AboutTranslationDto),
    __metadata("design:type", AboutTranslationDto)
], AboutSettingsDto.prototype, "en", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], AboutSettingsDto.prototype, "showSiteInfo", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => AboutSupportDto),
    __metadata("design:type", AboutSupportDto)
], AboutSettingsDto.prototype, "support", void 0);
function emptyAbout() {
    return { visible: false, introduction: '', sections: [] };
}
function usableMethods(support) {
    return support.methods.filter((method) => method.label.trim() && (method.url || method.image));
}
function publicSupport(support) {
    if (!support?.visible)
        return undefined;
    const methods = usableMethods(support);
    return methods.length ? { ...support, methods } : undefined;
}
function publicAbout(value) {
    const support = publicSupport(value?.support);
    if (!value?.visible)
        return { ...emptyAbout(), ...(support ? { support } : {}) };
    return {
        visible: true,
        introduction: value.introduction,
        sections: value.sections
            .filter((section) => section.visible)
            .map((section) => ({ ...section, items: section.items.filter((item) => item.visible && item.title.trim()) }))
            .filter((section) => section.items.length),
        ...(value.en ? { en: value.en } : {}),
        ...(value.showSiteInfo ? { showSiteInfo: true } : {}),
        ...(support ? { support } : {}),
    };
}
function siteImageValues(values) {
    return [
        values.avatar,
        ...(values.tabIcon ? [values.tabIcon] : []),
        ...(values.about?.support?.methods.map((method) => method.image) ?? []),
    ];
}
function aboutUsesV21Fields(raw) {
    if (!raw || typeof raw !== 'object')
        return false;
    const sections = Array.isArray(raw.sections)
        ? raw.sections
        : [];
    return sections.some((section) => !!section &&
        typeof section === 'object' &&
        exports.ABOUT_V21_SECTION_KINDS.includes(section.kind));
}
function aboutUsesV17Fields(raw) {
    if (!raw || typeof raw !== 'object')
        return false;
    const about = raw;
    if (['en', 'showSiteInfo', 'support'].some((key) => key in about))
        return true;
    const sections = Array.isArray(about.sections) ? about.sections : [];
    return sections.some((section) => {
        if (!section || typeof section !== 'object')
            return false;
        const value = section;
        if ('updatedAt' in value || exports.ABOUT_V17_SECTION_KINDS.includes(value.kind))
            return true;
        const items = Array.isArray(value.items) ? value.items : [];
        return items.some((item) => !!item && typeof item === 'object' && ('url' in item || 'en' in item));
    });
}
//# sourceMappingURL=about-settings.js.map