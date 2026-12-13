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
exports.FetchFaviconDto = exports.CalendarQueryDto = exports.SaveSubscriptionSettingsDto = exports.SubscriptionSortDto = exports.SubscriptionSortItemDto = exports.SubscriptionRevisionDto = exports.SaveSubscriptionDto = exports.AdminSubscriptionQuery = exports.SubscriptionQuery = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const subscription_domain_1 = require("@tixxin/subscription-domain");
const max_utf16_length_1 = require("../../common/validators/max-utf16-length");
const number_from_string_1 = require("../../common/transforms/number-from-string");
const provided = (_object, value) => value !== undefined;
const nullable = (_object, value) => value !== undefined && value !== null;
const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);
class SubscriptionQuery {
    page = 1;
    pageSize = 12;
    q;
    category;
    currency;
    subscriptionStatus;
    sort;
}
exports.SubscriptionQuery = SubscriptionQuery;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Object)
], SubscriptionQuery.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(48),
    __metadata("design:type", Object)
], SubscriptionQuery.prototype, "pageSize", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SubscriptionQuery.prototype, "q", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(subscription_domain_1.SUBSCRIPTION_CATEGORIES),
    __metadata("design:type", String)
], SubscriptionQuery.prototype, "category", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(subscription_domain_1.CURRENCIES),
    __metadata("design:type", String)
], SubscriptionQuery.prototype, "currency", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(subscription_domain_1.SUBSCRIPTION_STATUSES),
    __metadata("design:type", String)
], SubscriptionQuery.prototype, "subscriptionStatus", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(['manual', 'name', 'amount-asc', 'amount-desc']),
    __metadata("design:type", String)
], SubscriptionQuery.prototype, "sort", void 0);
class AdminSubscriptionQuery extends SubscriptionQuery {
    status;
}
exports.AdminSubscriptionQuery = AdminSubscriptionQuery;
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(['all', ...subscription_domain_1.PUBLICATION_STATUSES]),
    __metadata("design:type", String)
], AdminSubscriptionQuery.prototype, "status", void 0);
class SaveSubscriptionDto {
    requestId;
    revision;
    name;
    description;
    url;
    platform;
    category;
    currency;
    amount;
    billingCycle;
    startDate;
    nextBillingDate;
    trialEndDate;
    endDate;
    pausedPeriods;
    planName;
    paymentMethod;
    subscriptionStatus;
    notes;
    iconMediaId;
    status;
    sortOrder;
    priceChangeReason;
}
exports.SaveSubscriptionDto = SaveSubscriptionDto;
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsUUID)('4'),
    __metadata("design:type", String)
], SaveSubscriptionDto.prototype, "requestId", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(2147483647),
    __metadata("design:type", Number)
], SaveSubscriptionDto.prototype, "revision", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, max_utf16_length_1.MaxUtf16Length)(160),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SaveSubscriptionDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(5000),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SaveSubscriptionDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(nullable),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(2048),
    __metadata("design:type", Object)
], SaveSubscriptionDto.prototype, "url", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(nullable),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(160),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", Object)
], SaveSubscriptionDto.prototype, "platform", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(subscription_domain_1.SUBSCRIPTION_CATEGORIES),
    __metadata("design:type", String)
], SaveSubscriptionDto.prototype, "category", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(subscription_domain_1.CURRENCIES),
    __metadata("design:type", String)
], SaveSubscriptionDto.prototype, "currency", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(subscription_domain_1.MAX_AMOUNT),
    __metadata("design:type", Number)
], SaveSubscriptionDto.prototype, "amount", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(subscription_domain_1.BILLING_CYCLES),
    __metadata("design:type", String)
], SaveSubscriptionDto.prototype, "billingCycle", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(nullable),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(10),
    __metadata("design:type", Object)
], SaveSubscriptionDto.prototype, "startDate", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(nullable),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(10),
    __metadata("design:type", Object)
], SaveSubscriptionDto.prototype, "nextBillingDate", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(nullable),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(10),
    __metadata("design:type", Object)
], SaveSubscriptionDto.prototype, "trialEndDate", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(nullable),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(10),
    __metadata("design:type", Object)
], SaveSubscriptionDto.prototype, "endDate", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(subscription_domain_1.MAX_PAUSED_PERIODS),
    (0, class_validator_1.IsObject)({ each: true }),
    __metadata("design:type", Array)
], SaveSubscriptionDto.prototype, "pausedPeriods", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(nullable),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(80),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", Object)
], SaveSubscriptionDto.prototype, "planName", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(nullable),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(160),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", Object)
], SaveSubscriptionDto.prototype, "paymentMethod", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(subscription_domain_1.SUBSCRIPTION_STATUSES),
    __metadata("design:type", String)
], SaveSubscriptionDto.prototype, "subscriptionStatus", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(5000),
    __metadata("design:type", String)
], SaveSubscriptionDto.prototype, "notes", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(nullable),
    (0, class_validator_1.IsUUID)('4'),
    __metadata("design:type", Object)
], SaveSubscriptionDto.prototype, "iconMediaId", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsIn)(subscription_domain_1.PUBLICATION_STATUSES),
    __metadata("design:type", String)
], SaveSubscriptionDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(-1000000),
    (0, class_validator_1.Max)(1000000),
    __metadata("design:type", Number)
], SaveSubscriptionDto.prototype, "sortOrder", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(500),
    (0, class_transformer_1.Transform)(trim),
    __metadata("design:type", String)
], SaveSubscriptionDto.prototype, "priceChangeReason", void 0);
class SubscriptionRevisionDto {
    revision;
}
exports.SubscriptionRevisionDto = SubscriptionRevisionDto;
__decorate([
    (0, class_transformer_1.Transform)(number_from_string_1.numberFromString),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(2147483647),
    __metadata("design:type", Number)
], SubscriptionRevisionDto.prototype, "revision", void 0);
class SubscriptionSortItemDto extends SubscriptionRevisionDto {
    id;
    sortOrder;
}
exports.SubscriptionSortItemDto = SubscriptionSortItemDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(2147483647),
    __metadata("design:type", Number)
], SubscriptionSortItemDto.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(-1000000),
    (0, class_validator_1.Max)(1000000),
    __metadata("design:type", Number)
], SubscriptionSortItemDto.prototype, "sortOrder", void 0);
class SubscriptionSortDto {
    items;
}
exports.SubscriptionSortDto = SubscriptionSortDto;
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ArrayMaxSize)(48),
    (0, class_validator_1.IsObject)({ each: true }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => SubscriptionSortItemDto),
    __metadata("design:type", Array)
], SubscriptionSortDto.prototype, "items", void 0);
class SaveSubscriptionSettingsDto {
    revision;
    baseCurrency;
    rates;
    ratesUpdatedAt;
}
exports.SaveSubscriptionSettingsDto = SaveSubscriptionSettingsDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(2147483647),
    __metadata("design:type", Number)
], SaveSubscriptionSettingsDto.prototype, "revision", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(nullable),
    (0, class_validator_1.IsIn)(subscription_domain_1.CURRENCIES),
    __metadata("design:type", Object)
], SaveSubscriptionSettingsDto.prototype, "baseCurrency", void 0);
__decorate([
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], SaveSubscriptionSettingsDto.prototype, "rates", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(nullable),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(10),
    __metadata("design:type", Object)
], SaveSubscriptionSettingsDto.prototype, "ratesUpdatedAt", void 0);
class CalendarQueryDto {
    token;
}
exports.CalendarQueryDto = CalendarQueryDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(20),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", String)
], CalendarQueryDto.prototype, "token", void 0);
class FetchFaviconDto {
    url;
    force;
}
exports.FetchFaviconDto = FetchFaviconDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(2048),
    __metadata("design:type", String)
], FetchFaviconDto.prototype, "url", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(provided),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], FetchFaviconDto.prototype, "force", void 0);
//# sourceMappingURL=subscription.dto.js.map