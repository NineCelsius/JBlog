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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminPresenceController = exports.PresenceController = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const class_validator_1 = require("class-validator");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const visitor_id_decorator_1 = require("../../common/decorators/visitor-id.decorator");
const presence_dto_1 = require("./presence.dto");
const presence_service_1 = require("./presence.service");
const recent_visits_service_1 = require("./recent-visits.service");
const traffic_service_1 = require("./traffic.service");
let PresenceController = class PresenceController {
    presence;
    jwt;
    constructor(presence, jwt) {
        this.presence = presence;
        this.jwt = jwt;
    }
    async heartbeat(body, visitorHash, request) {
        return this.presence.heartbeat(body, {
            visitorHash,
            isOwner: await this.isOwner(request.headers.authorization),
            automated: (0, presence_dto_1.isAutomatedClient)(request.headers['user-agent']),
            userAgent: request.headers['user-agent'],
            ip: request.ip,
        });
    }
    leave(body) {
        this.presence.leave(body.session);
    }
    readers(query) {
        return this.presence.readers(query.path);
    }
    async isOwner(header) {
        if (!header?.startsWith('Bearer '))
            return false;
        try {
            const payload = await this.jwt.verifyAsync(header.slice('Bearer '.length));
            return typeof payload.sub === 'string' && (0, class_validator_1.isUUID)(payload.sub);
        }
        catch {
            return false;
        }
    }
};
exports.PresenceController = PresenceController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, visitor_id_decorator_1.VisitorIdHash)({ optional: true })),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [presence_dto_1.PresenceHeartbeatDto, String, Object]),
    __metadata("design:returntype", Promise)
], PresenceController.prototype, "heartbeat", null);
__decorate([
    (0, common_1.Post)('leave'),
    (0, common_1.HttpCode)(204),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [presence_dto_1.PresenceLeaveDto]),
    __metadata("design:returntype", void 0)
], PresenceController.prototype, "leave", null);
__decorate([
    (0, common_1.Get)('readers'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [presence_dto_1.PresenceReadersQueryDto]),
    __metadata("design:returntype", void 0)
], PresenceController.prototype, "readers", null);
exports.PresenceController = PresenceController = __decorate([
    (0, common_1.Controller)('presence'),
    __metadata("design:paramtypes", [presence_service_1.PresenceService,
        jwt_1.JwtService])
], PresenceController);
let AdminPresenceController = class AdminPresenceController {
    presence;
    traffic;
    recent;
    constructor(presence, traffic, recent) {
        this.presence = presence;
        this.traffic = traffic;
        this.recent = recent;
    }
    settings() {
        return this.presence.settings();
    }
    save(body) {
        return this.presence.saveSettings(body);
    }
    report(query) {
        return this.traffic.report(query.days);
    }
    visits(query) {
        return this.recent.list(query.page);
    }
};
exports.AdminPresenceController = AdminPresenceController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminPresenceController.prototype, "settings", null);
__decorate([
    (0, common_1.Patch)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [presence_dto_1.SavePresenceSettingsDto]),
    __metadata("design:returntype", void 0)
], AdminPresenceController.prototype, "save", null);
__decorate([
    (0, common_1.Get)('traffic'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [presence_dto_1.TrafficQueryDto]),
    __metadata("design:returntype", void 0)
], AdminPresenceController.prototype, "report", null);
__decorate([
    (0, common_1.Get)('visits'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [presence_dto_1.RecentVisitsQueryDto]),
    __metadata("design:returntype", void 0)
], AdminPresenceController.prototype, "visits", null);
exports.AdminPresenceController = AdminPresenceController = __decorate([
    (0, common_1.Controller)('admin/presence'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [presence_service_1.PresenceService,
        traffic_service_1.TrafficService,
        recent_visits_service_1.RecentVisitsService])
], AdminPresenceController);
//# sourceMappingURL=presence.controller.js.map