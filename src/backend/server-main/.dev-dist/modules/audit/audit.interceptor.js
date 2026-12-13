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
exports.AuditInterceptor = void 0;
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
const audit_service_1 = require("./audit.service");
const audit_description_1 = require("./audit-description");
const audit_request_1 = require("./audit-request");
let AuditInterceptor = class AuditInterceptor {
    audit;
    constructor(audit) {
        this.audit = audit;
    }
    intercept(context, next) {
        const request = context.switchToHttp().getRequest();
        if (!request.auditId)
            return next.handle();
        const response = context.switchToHttp().getResponse();
        request.auditHandlerStarted = true;
        return next.handle().pipe((0, rxjs_1.mergeMap)(async (value) => {
            const result = (0, audit_description_1.auditResult)(request.body, value);
            request.auditFinished = true;
            const persisted = await this.audit.complete(request.auditId, {
                actor: (0, audit_request_1.requestAuditActor)(request),
                resourceId: request.auditResourceId ?? result.resourceId,
                state: result.partial ? 'partial' : result.failed ? 'failure' : 'success',
                statusCode: response.statusCode,
                summary: result.summary,
            });
            if (!persisted && !response.headersSent)
                response.setHeader('X-Audit-Status', 'pending');
            return value;
        }), (0, rxjs_1.catchError)((error) => (0, rxjs_1.from)((async () => {
            request.auditFinished = true;
            await this.audit.complete(request.auditId, {
                actor: (0, audit_request_1.requestAuditActor)(request),
                resourceId: request.auditResourceId,
                state: 'failure',
                statusCode: error instanceof common_1.HttpException ? error.getStatus() : 500,
                summary: (0, audit_description_1.auditResult)(request.body, null).summary,
            });
            throw error;
        })())), (0, rxjs_1.finalize)(() => {
            if (request.auditFinished)
                return;
            request.auditFinished = true;
            void this.audit.complete(request.auditId, {
                actor: (0, audit_request_1.requestAuditActor)(request),
                resourceId: request.auditResourceId,
                state: 'unknown',
                summary: { fields: [] },
            });
        }));
    }
};
exports.AuditInterceptor = AuditInterceptor;
exports.AuditInterceptor = AuditInterceptor = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [audit_service_1.AuditService])
], AuditInterceptor);
//# sourceMappingURL=audit.interceptor.js.map