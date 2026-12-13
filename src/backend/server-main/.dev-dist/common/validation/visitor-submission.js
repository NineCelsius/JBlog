"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MAX_FORM_ELAPSED_MS = exports.MIN_FORM_ELAPSED_MS = void 0;
exports.ValidateVisitorSubmissionField = ValidateVisitorSubmissionField;
exports.validateVisitorSubmission = validateVisitorSubmission;
const common_1 = require("@nestjs/common");
const class_validator_1 = require("class-validator");
const i18n_1 = require("../i18n");
const rejectionMessage = (0, i18n_1.zh)('common.submissionRejected');
exports.MIN_FORM_ELAPSED_MS = 1000;
exports.MAX_FORM_ELAPSED_MS = 30 * 24 * 60 * 60 * 1000;
function validField(field, value) {
    if (value === undefined)
        return true;
    if (field === 'website')
        return value === '';
    if (typeof value !== 'number' || !Number.isSafeInteger(value))
        return false;
    if (field === 'formRenderedAt')
        return value > 0;
    return value >= exports.MIN_FORM_ELAPSED_MS && value <= exports.MAX_FORM_ELAPSED_MS;
}
function ValidateVisitorSubmissionField(field) {
    return (0, class_validator_1.ValidateBy)({
        name: 'visitorSubmissionField',
        validator: {
            validate: (value) => validField(field, value),
            defaultMessage: () => rejectionMessage,
        },
    });
}
function validateVisitorSubmission(body) {
    const { website, formElapsedMs, formRenderedAt, ...submission } = body;
    if (!validField('website', website) ||
        !validField('formElapsedMs', formElapsedMs) ||
        !validField('formRenderedAt', formRenderedAt)) {
        throw new common_1.BadRequestException((0, i18n_1.msg)('common.submissionRejected'));
    }
    return submission;
}
//# sourceMappingURL=visitor-submission.js.map