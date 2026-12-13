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
exports.SiteTrafficDaily = void 0;
const core_1 = require("@mikro-orm/core");
let SiteTrafficDaily = class SiteTrafficDaily {
    id;
    day;
    dimension;
    key;
    count = 0;
};
exports.SiteTrafficDaily = SiteTrafficDaily;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'uuid' }),
    __metadata("design:type", String)
], SiteTrafficDaily.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'date' }),
    __metadata("design:type", String)
], SiteTrafficDaily.prototype, "day", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], SiteTrafficDaily.prototype, "dimension", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], SiteTrafficDaily.prototype, "key", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], SiteTrafficDaily.prototype, "count", void 0);
exports.SiteTrafficDaily = SiteTrafficDaily = __decorate([
    (0, core_1.Entity)({ tableName: 'site_traffic_daily' }),
    (0, core_1.Unique)({ properties: ['day', 'dimension', 'key'] })
], SiteTrafficDaily);
//# sourceMappingURL=site-traffic-daily.entity.js.map