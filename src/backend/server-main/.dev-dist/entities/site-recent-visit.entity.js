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
exports.SiteRecentVisit = void 0;
const core_1 = require("@mikro-orm/core");
let SiteRecentVisit = class SiteRecentVisit {
    id;
    visitedAt = new Date();
    maskedIp;
    country;
    region;
    city;
    device;
    path;
    referrer = null;
};
exports.SiteRecentVisit = SiteRecentVisit;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'uuid' }),
    __metadata("design:type", String)
], SiteRecentVisit.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], SiteRecentVisit.prototype, "visitedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], SiteRecentVisit.prototype, "maskedIp", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], SiteRecentVisit.prototype, "country", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], SiteRecentVisit.prototype, "region", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], SiteRecentVisit.prototype, "city", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], SiteRecentVisit.prototype, "device", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], SiteRecentVisit.prototype, "path", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], SiteRecentVisit.prototype, "referrer", void 0);
exports.SiteRecentVisit = SiteRecentVisit = __decorate([
    (0, core_1.Entity)({ tableName: 'site_recent_visit' }),
    (0, core_1.Index)({ properties: ['visitedAt'] })
], SiteRecentVisit);
//# sourceMappingURL=site-recent-visit.entity.js.map