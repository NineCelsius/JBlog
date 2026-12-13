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
exports.HealthController = void 0;
const common_1 = require("@nestjs/common");
const dev_identity_1 = require("./dev-identity");
const readiness_state_1 = require("./readiness-state");
const health_service_1 = require("./health.service");
const i18n_1 = require("../../common/i18n");
let HealthController = class HealthController {
    healthService;
    readiness;
    constructor(healthService, readiness) {
        this.healthService = healthService;
        this.readiness = readiness;
    }
    identity(request) {
        if (process.env.NODE_ENV !== 'development' ||
            !['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(request.socket.remoteAddress ?? ''))
            throw new common_1.NotFoundException();
        return (0, dev_identity_1.devIdentity)();
    }
    health() {
        return {
            status: 'ok',
            uptimeSeconds: Math.round(process.uptime()),
            timestamp: new Date().toISOString(),
        };
    }
    async ready() {
        if (this.readiness.isShuttingDown)
            throw new common_1.ServiceUnavailableException((0, i18n_1.msg)('common.shuttingDown'));
        try {
            await this.healthService.checkDatabase();
            return this.health();
        }
        catch {
            throw new common_1.ServiceUnavailableException((0, i18n_1.msg)('common.databaseNotReady'));
        }
    }
};
exports.HealthController = HealthController;
__decorate([
    (0, common_1.Get)('dev/identity'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "identity", null);
__decorate([
    (0, common_1.Get)('health'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Object)
], HealthController.prototype, "health", null);
__decorate([
    (0, common_1.Get)('ready'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], HealthController.prototype, "ready", null);
exports.HealthController = HealthController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [health_service_1.HealthService,
        readiness_state_1.ReadinessState])
], HealthController);
//# sourceMappingURL=health.controller.js.map