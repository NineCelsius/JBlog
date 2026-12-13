"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestAuditActor = requestAuditActor;
function requestAuditActor(request) {
    const admin = request.adminUser;
    return admin ? { id: admin.id, name: admin.username, sessionId: admin.sessionId } : request.auditActor;
}
//# sourceMappingURL=audit-request.js.map