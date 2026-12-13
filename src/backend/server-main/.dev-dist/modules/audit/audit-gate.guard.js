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
exports.AuditGateGuard = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const class_validator_1 = require("class-validator");
const audit_service_1 = require("./audit.service");
const audit_description_1 = require("./audit-description");
const audit_request_1 = require("./audit-request");
let AuditGateGuard = class AuditGateGuard {
    audit;
    jwt;
    constructor(audit, jwt) {
        this.audit = audit;
        this.jwt = jwt;
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const response = context.switchToHttp().getResponse();
        const descriptor = (0, audit_description_1.auditDescriptor)(request.path, request.method);
        if (!descriptor)
            return true;
        if (request.headers.authorization?.startsWith('Bearer ')) {
            try {
                const payload = await this.jwt.verifyAsync(request.headers.authorization.slice(7));
                if (typeof payload.sub === 'string' && (0, class_validator_1.isUUID)(payload.sub))
                    request.auditActor = {
                        id: payload.sub,
                        name: typeof payload.username === 'string' ? payload.username.slice(0, 80) : undefined,
                        sessionId: typeof payload.sid === 'string' && (0, class_validator_1.isUUID)(payload.sid) ? payload.sid : undefined,
                    };
            }
            catch {
            }
        }
        if (!request.auditActor && !['auth.login', 'auth.logout'].includes(descriptor.action))
            return true;
        if (descriptor.resourceType === 'account' && request.auditActor)
            descriptor.resourceId = request.auditActor.id;
        const ticket = request.body?.ticket;
        if (descriptor.resourceType === 'post-batch' && typeof ticket === 'string' && (0, class_validator_1.isUUID)(ticket))
            descriptor.resourceId = ticket.toLowerCase();
        const trace = String(request.id ?? '');
        request.auditId = await this.audit.begin(descriptor, request.auditActor, (0, class_validator_1.isUUID)(trace) ? trace : undefined);
        request.auditResourceId = descriptor.resourceId;
        response.setHeader('X-Audit-Id', request.auditId);
        response.once('finish', () => {
            if (request.auditFinished || request.auditHandlerStarted)
                return;
            request.auditFinished = true;
            void this.audit.complete(request.auditId, {
                actor: (0, audit_request_1.requestAuditActor)(request),
                resourceId: request.auditResourceId,
                state: response.statusCode < 400 ? 'unknown' : 'failure',
                statusCode: response.statusCode,
                summary: { fields: [] },
            });
        });
        response.once('close', () => {
            if (request.auditFinished || request.auditHandlerStarted)
                return;
            request.auditFinished = true;
            void this.audit.complete(request.auditId, {
                actor: (0, audit_request_1.requestAuditActor)(request),
                resourceId: request.auditResourceId,
                state: 'unknown',
                summary: { fields: [] },
            });
        });
        return true;
    }
};
exports.AuditGateGuard = AuditGateGuard;
exports.AuditGateGuard = AuditGateGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [audit_service_1.AuditService,
        jwt_1.JwtService])
], AuditGateGuard);
//# sourceMappingURL=audit-gate.guard.js.map