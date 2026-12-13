"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PresenceModule = void 0;
const common_1 = require("@nestjs/common");
const auth_module_1 = require("../auth/auth.module");
const presence_controller_1 = require("./presence.controller");
const geo_lookup_1 = require("./geo-lookup");
const presence_service_1 = require("./presence.service");
const recent_visits_service_1 = require("./recent-visits.service");
const traffic_service_1 = require("./traffic.service");
let PresenceModule = class PresenceModule {
};
exports.PresenceModule = PresenceModule;
exports.PresenceModule = PresenceModule = __decorate([
    (0, common_1.Module)({
        imports: [auth_module_1.AuthModule],
        controllers: [presence_controller_1.PresenceController, presence_controller_1.AdminPresenceController],
        providers: [presence_service_1.PresenceService, traffic_service_1.TrafficService, geo_lookup_1.GeoLookup, recent_visits_service_1.RecentVisitsService],
    })
], PresenceModule);
//# sourceMappingURL=presence.module.js.map