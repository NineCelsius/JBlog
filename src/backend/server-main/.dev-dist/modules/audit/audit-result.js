"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.auditResult = auditResult;
const class_validator_1 = require("class-validator");
const i18n_1 = require("../../common/i18n");
const audit_fields_1 = require("./audit-fields");
function object(value) {
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
}
function auditResult(body, response) {
    const input = object(body);
    const envelope = object(response);
    const value = 'code' in envelope && 'data' in envelope ? object(envelope.data) : envelope;
    const summary = {
        fields: Object.keys(input)
            .filter((key) => Object.hasOwn(audit_fields_1.fields, key))
            .map((key) => (0, i18n_1.zh)(audit_fields_1.fields[key]))
            .slice(0, 24),
    };
    if (Number.isSafeInteger(input.revision) && Number(input.revision) >= 0)
        summary.submittedVersion = Number(input.revision);
    if (Number.isSafeInteger(value.revision) && Number(value.revision) >= 0)
        summary.currentVersion = Number(value.revision);
    const counts = {};
    for (const key of [
        'successCount',
        'failedCount',
        'pendingCount',
        'allowedCount',
        'deleted',
        'revoked',
        'byteSize',
        'width',
        'height',
        'exportedPosts',
        'exportedFlashes',
        'exportedMoments',
        'exportedGuestbook',
        'exportedGallery',
        'exportedProjects',
        'exportedSubscriptions',
        'exportedLinks',
        'exportedPrompts',
        'exportedMedia',
        'importedPosts',
        'importedFlashes',
        'importedMoments',
        'importedGuestbook',
        'importedGallery',
        'importedProjects',
        'importedSubscriptions',
        'importedLinks',
        'importedPrompts',
        'importedComments',
        'importedMedia',
    ])
        if (Number.isSafeInteger(value[key]) && Number(value[key]) >= 0)
            counts[key] = Number(value[key]);
    if (Object.keys(counts).length)
        summary.counts = counts;
    if (typeof value.status === 'string' &&
        ['draft', 'published', 'archived', 'pending', 'hidden', 'spam', 'withdrawn'].includes(value.status))
        summary.targetState = value.status;
    if (typeof value.requireApproval === 'boolean')
        summary.targetState = value.requireApproval ? 'review-required' : 'direct-publication';
    const id = value.ticket ?? value.id;
    const resourceId = typeof id === 'number' && Number.isSafeInteger(id)
        ? String(id)
        : typeof id === 'string' && (0, class_validator_1.isUUID)(id)
            ? id.toLowerCase()
            : undefined;
    return {
        summary,
        resourceId,
        partial: Number(value.failedCount) > 0 && Number(value.successCount) > 0,
        failed: Number(value.failedCount) > 0 && Number(value.successCount) === 0,
    };
}
//# sourceMappingURL=audit-result.js.map