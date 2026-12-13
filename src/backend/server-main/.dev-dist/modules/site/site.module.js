"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SiteModule = void 0;
const common_1 = require("@nestjs/common");
const site_settings_controller_1 = require("./site-settings.controller");
const site_quotes_service_1 = require("./site-quotes.service");
const site_settings_service_1 = require("./site-settings.service");
let SiteModule = class SiteModule {
};
exports.SiteModule = SiteModule;
exports.SiteModule = SiteModule = __decorate([
    (0, common_1.Module)({
        controllers: [site_settings_controller_1.PublicSiteController, site_settings_controller_1.AdminSiteController],
        providers: [site_settings_service_1.SiteSettingsService, site_quotes_service_1.SiteQuotesService],
        exports: [site_settings_service_1.SiteSettingsService],
    })
], SiteModule);
//# sourceMappingURL=site.module.js.map