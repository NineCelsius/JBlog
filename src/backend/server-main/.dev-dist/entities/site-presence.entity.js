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
exports.SitePresence = void 0;
const core_1 = require("@mikro-orm/core");
let SitePresence = class SitePresence {
    id;
    autoPresence = true;
    publicStats = true;
    invisible = false;
    recentVisits = false;
    ownerLastSeenAt = null;
    updatedAt = new Date();
};
exports.SitePresence = SitePresence;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'text' }),
    __metadata("design:type", String)
], SitePresence.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], SitePresence.prototype, "autoPresence", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], SitePresence.prototype, "publicStats", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], SitePresence.prototype, "invisible", void 0);
__decorate([
    (0, core_1.Property)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], SitePresence.prototype, "recentVisits", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], SitePresence.prototype, "ownerLastSeenAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], SitePresence.prototype, "updatedAt", void 0);
exports.SitePresence = SitePresence = __decorate([
    (0, core_1.Entity)({ tableName: 'site_presence' })
], SitePresence);
//# sourceMappingURL=site-presence.entity.js.map