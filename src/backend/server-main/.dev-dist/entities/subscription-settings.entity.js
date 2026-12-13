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
exports.SubscriptionSettings = void 0;
const core_1 = require("@mikro-orm/core");
let SubscriptionSettings = class SubscriptionSettings {
    id;
    baseCurrency = null;
    rates = {};
    ratesUpdatedAt = null;
    calendarTokenHash = null;
    revision = 0;
    updatedAt = new Date();
};
exports.SubscriptionSettings = SubscriptionSettings;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'text' }),
    __metadata("design:type", String)
], SubscriptionSettings.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], SubscriptionSettings.prototype, "baseCurrency", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json', defaultRaw: "'{}'::jsonb" }),
    __metadata("design:type", Object)
], SubscriptionSettings.prototype, "rates", void 0);
__decorate([
    (0, core_1.Property)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], SubscriptionSettings.prototype, "ratesUpdatedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], SubscriptionSettings.prototype, "calendarTokenHash", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], SubscriptionSettings.prototype, "revision", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], SubscriptionSettings.prototype, "updatedAt", void 0);
exports.SubscriptionSettings = SubscriptionSettings = __decorate([
    (0, core_1.Entity)({ tableName: 'subscription_settings' })
], SubscriptionSettings);
//# sourceMappingURL=subscription-settings.entity.js.map