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
exports.SiteSettingsRevision = exports.SiteSettings = void 0;
const core_1 = require("@mikro-orm/core");
let SiteSettings = class SiteSettings {
    id;
    revision = 0;
    values;
    updatedAt = new Date();
};
exports.SiteSettings = SiteSettings;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'text' }),
    __metadata("design:type", String)
], SiteSettings.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], SiteSettings.prototype, "revision", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json' }),
    __metadata("design:type", Object)
], SiteSettings.prototype, "values", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], SiteSettings.prototype, "updatedAt", void 0);
exports.SiteSettings = SiteSettings = __decorate([
    (0, core_1.Entity)({ tableName: 'site_settings' })
], SiteSettings);
let SiteSettingsRevision = class SiteSettingsRevision {
    revision;
    values;
    reason;
    createdAt = new Date();
};
exports.SiteSettingsRevision = SiteSettingsRevision;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'integer', autoincrement: false }),
    __metadata("design:type", Number)
], SiteSettingsRevision.prototype, "revision", void 0);
__decorate([
    (0, core_1.Property)({ type: 'json' }),
    __metadata("design:type", Object)
], SiteSettingsRevision.prototype, "values", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], SiteSettingsRevision.prototype, "reason", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], SiteSettingsRevision.prototype, "createdAt", void 0);
exports.SiteSettingsRevision = SiteSettingsRevision = __decorate([
    (0, core_1.Entity)({ tableName: 'site_settings_revision' })
], SiteSettingsRevision);
//# sourceMappingURL=site-settings.entity.js.map