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
exports.SetupDto = exports.SETUP_AVATAR_DATA_MAX = exports.SETUP_SOCIAL_LIMIT = exports.SETUP_SOCIAL_ICONS = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const i18n_1 = require("../../common/i18n");
const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);
exports.SETUP_SOCIAL_ICONS = [
    'lucide:github',
    'lucide:twitter',
    'lucide:globe',
    'lucide:link',
    'lucide:rss',
    'lucide:youtube',
    'lucide:linkedin',
];
exports.SETUP_SOCIAL_LIMIT = 7;
exports.SETUP_AVATAR_DATA_MAX = 900_000;
class SetupSocialDto {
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
], SetupSocialDto.prototype, "label", void 0);
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], SetupSocialDto.prototype, "href", void 0);
__decorate([
    (0, class_validator_1.IsIn)(exports.SETUP_SOCIAL_ICONS),
    __metadata("design:type", String)
], SetupSocialDto.prototype, "icon", void 0);
class SetupDto {
    token;
    username;
    password;
    siteName;
    locale;
    description;
    launchedAt;
    ownerName;
    ownerTitle;
    email;
    avatarSource;
    avatarImage;
    avatarUrl;
    socials;
    searchIndexing;
}
exports.SetupDto = SetupDto;
__decorate([
    (0, class_validator_1.IsString)({ message: (0, i18n_1.zh)('setup.tokenInvalid') }),
    (0, class_validator_1.MaxLength)(512, { message: (0, i18n_1.zh)('setup.tokenInvalid') }),
    __metadata("design:type", String)
], SetupDto.prototype, "token", void 0);
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)({ message: (0, i18n_1.zh)('setup.usernameInvalid') }),
    (0, class_validator_1.MinLength)(1, { message: (0, i18n_1.zh)('setup.usernameInvalid') }),
    (0, class_validator_1.MaxLength)(64, { message: (0, i18n_1.zh)('setup.usernameInvalid') }),
    __metadata("design:type", String)
], SetupDto.prototype, "username", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: (0, i18n_1.zh)('setup.passwordMissing') }),
    (0, class_validator_1.MaxLength)(1024, { message: (0, i18n_1.zh)('setup.passwordTooLong', { max: 128 }) }),
    __metadata("design:type", String)
], SetupDto.prototype, "password", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], SetupDto.prototype, "siteName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(i18n_1.API_LOCALES),
    __metadata("design:type", String)
], SetupDto.prototype, "locale", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(300),
    __metadata("design:type", String)
], SetupDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/, { message: (0, i18n_1.zh)('setup.launchedAtInvalid') }),
    __metadata("design:type", String)
], SetupDto.prototype, "launchedAt", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(80),
    __metadata("design:type", String)
], SetupDto.prototype, "ownerName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], SetupDto.prototype, "ownerTitle", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsEmail)({}, { message: (0, i18n_1.zh)('setup.emailInvalid') }),
    (0, class_validator_1.MaxLength)(254, { message: (0, i18n_1.zh)('setup.emailInvalid') }),
    __metadata("design:type", String)
], SetupDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['image', 'url', 'cravatar']),
    __metadata("design:type", String)
], SetupDto.prototype, "avatarSource", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(exports.SETUP_AVATAR_DATA_MAX, { message: (0, i18n_1.zh)('setup.avatarTooLarge') }),
    __metadata("design:type", String)
], SetupDto.prototype, "avatarImage", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], SetupDto.prototype, "avatarUrl", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(exports.SETUP_SOCIAL_LIMIT),
    (0, class_validator_1.IsObject)({ each: true }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => SetupSocialDto),
    __metadata("design:type", Array)
], SetupDto.prototype, "socials", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SetupDto.prototype, "searchIndexing", void 0);
//# sourceMappingURL=setup.dto.js.map