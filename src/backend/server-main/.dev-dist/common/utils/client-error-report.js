"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isClientErrorPath = isClientErrorPath;
exports.sanitizeClientErrorText = sanitizeClientErrorText;
exports.sanitizeClientErrorUrl = sanitizeClientErrorUrl;
function isClientErrorPath(path) {
    return /^\/api\/v1\/client-errors\/?$/i.test(path);
}
function sanitizeClientErrorText(value) {
    return value
        .replace(/[?#][^\s"'<>`]*/g, '')
        .replace(/((?:https?:)?\/\/)[^\s/"'<>`]*@/gi, '$1')
        .replace(/[\p{Cc}\p{Cf}\u2028\u2029]/gu, ' ');
}
function sanitizeClientErrorUrl(value) {
    const url = new URL(value);
    return sanitizeClientErrorText(`${url.origin}${url.pathname}`).slice(0, 2048);
}
//# sourceMappingURL=client-error-report.js.map