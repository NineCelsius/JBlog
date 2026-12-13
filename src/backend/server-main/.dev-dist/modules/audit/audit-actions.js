"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.auditActions = exports.auditActionKeys = void 0;
exports.auditActionLabels = auditActionLabels;
exports.auditActionLabel = auditActionLabel;
const i18n_1 = require("../../common/i18n");
const audit_auth_actions_1 = require("./audit-auth-actions");
const audit_content_actions_1 = require("./audit-content-actions");
const audit_social_actions_1 = require("./audit-social-actions");
const audit_system_actions_1 = require("./audit-system-actions");
exports.auditActionKeys = {
    ...audit_auth_actions_1.authAuditActionKeys,
    ...audit_content_actions_1.contentAuditActionKeys,
    ...audit_social_actions_1.socialAuditActionKeys,
    ...audit_system_actions_1.systemAuditActionKeys,
};
exports.auditActions = auditActionLabels('zh-CN');
function auditActionLabels(locale) {
    return Object.fromEntries(Object.entries(exports.auditActionKeys).map(([action, key]) => [action, (0, i18n_1.translate)(locale, key)]));
}
function auditActionLabel(action, locale) {
    return (0, i18n_1.translate)(locale, exports.auditActionKeys[action] ?? 'audit.action.fallback');
}
//# sourceMappingURL=audit-actions.js.map