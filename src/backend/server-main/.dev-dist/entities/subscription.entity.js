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
exports.Subscription = void 0;
const core_1 = require("@mikro-orm/core");
const media_asset_entity_1 = require("./media-asset.entity");
let Subscription = class Subscription {
    [core_1.OptionalProps];
    id;
    name;
    description = '';
    url;
    platform;
    category = 'other';
    currency;
    amount;
    billingCycle;
    startDate;
    nextBillingDate;
    trialEndDate;
    endDate;
    pausedPeriods = [];
    planName;
    paymentMethod;
    subscriptionStatus = 'active';
    notes = '';
    iconMedia;
    faviconDomain;
    priceHistory = [];
    status = 'draft';
    sortOrder = 0;
    revision = 0;
    requestId;
    requestHash;
    publishedAt;
    deletedAt;
    createdAt = new Date();
    updatedAt = new Date();
};
exports.Subscription = Subscription;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'integer', autoincrement: true }),
    __metadata("design:type", Number)
], Subscription.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], Subscription.prototype, "name", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", Object)
], Subscription.prototype, "description", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Subscription.prototype, "url", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Subscription.prototype, "platform", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: 'other' }),
    __metadata("design:type", String)
], Subscription.prototype, "category", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], Subscription.prototype, "currency", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer' }),
    __metadata("design:type", Number)
], Subscription.prototype, "amount", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], Subscription.prototype, "billingCycle", void 0);
__decorate([
    (0, core_1.Property)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], Subscription.prototype, "startDate", void 0);
__decorate([
    (0, core_1.Property)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], Subscription.prototype, "nextBillingDate", void 0);
__decorate([
    (0, core_1.Property)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], Subscription.prototype, "trialEndDate", void 0);
__decorate([
    (0, core_1.Property)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], Subscription.prototype, "endDate", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json', defaultRaw: "'[]'::jsonb" }),
    __metadata("design:type", Array)
], Subscription.prototype, "pausedPeriods", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Subscription.prototype, "planName", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Subscription.prototype, "paymentMethod", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: 'active' }),
    __metadata("design:type", String)
], Subscription.prototype, "subscriptionStatus", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: '' }),
    __metadata("design:type", Object)
], Subscription.prototype, "notes", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => media_asset_entity_1.MediaAsset, nullable: true, deleteRule: 'restrict' }),
    __metadata("design:type", Object)
], Subscription.prototype, "iconMedia", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Subscription.prototype, "faviconDomain", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json', defaultRaw: "'[]'::jsonb" }),
    __metadata("design:type", Array)
], Subscription.prototype, "priceHistory", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: 'draft' }),
    __metadata("design:type", String)
], Subscription.prototype, "status", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Object)
], Subscription.prototype, "sortOrder", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Object)
], Subscription.prototype, "revision", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Subscription.prototype, "requestId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Subscription.prototype, "requestHash", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], Subscription.prototype, "publishedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], Subscription.prototype, "deletedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Object)
], Subscription.prototype, "createdAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', onUpdate: () => new Date() }),
    __metadata("design:type", Object)
], Subscription.prototype, "updatedAt", void 0);
exports.Subscription = Subscription = __decorate([
    (0, core_1.Entity)({ tableName: 'subscription' }),
    (0, core_1.Index)({ name: 'subscription_visibility_order_idx', properties: ['status', 'deletedAt', 'sortOrder', 'id'] }),
    (0, core_1.Index)({ name: 'subscription_filters_idx', properties: ['status', 'currency', 'category', 'subscriptionStatus'] }),
    (0, core_1.Unique)({ properties: ['requestId'] }),
    (0, core_1.Check)({ name: 'subscription_amount_check', expression: 'amount >= 0' })
], Subscription);
//# sourceMappingURL=subscription.entity.js.map