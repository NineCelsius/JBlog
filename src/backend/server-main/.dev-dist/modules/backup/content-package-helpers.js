"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.packageHash = packageHash;
exports.fail = fail;
exports.text = text;
exports.number = number;
exports.boolean = boolean;
exports.date = date;
exports.array = array;
exports.record = record;
exports.packageImageUrl = packageImageUrl;
exports.dto = dto;
const common_1 = require("@nestjs/common");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const node_crypto_1 = require("node:crypto");
const i18n_1 = require("../../common/i18n");
function packageHash(value) {
    return (0, node_crypto_1.createHash)('sha256')
        .update(JSON.stringify(value, (_key, item) => item && typeof item === 'object' && !Array.isArray(item)
        ? Object.fromEntries(Object.entries(item).sort(([a], [b]) => a.localeCompare(b)))
        : item))
        .digest('hex');
}
function fail(path) {
    throw new common_1.BadRequestException(path.startsWith('package.field') ? (0, i18n_1.msg)(path) : (0, i18n_1.msg)('package.invalidField', { path }));
}
function text(value, path, max, min = 0) {
    if (typeof value !== 'string' || value.length < min || value.length > max || (min > 0 && !value.trim()))
        return fail(path);
    return value;
}
function number(value, path) {
    if (!Number.isSafeInteger(value) || Number(value) < 1 || Number(value) > 2147483647)
        return fail(path);
    return Number(value);
}
function boolean(value, path) {
    if (typeof value !== 'boolean')
        return fail(path);
    return value;
}
function date(value, path) {
    const result = text(value, path, 40, 1);
    if (!(0, class_validator_1.isISO8601)(result, { strict: true }) || !Number.isFinite(Date.parse(result)))
        return fail(path);
    return new Date(result).toISOString();
}
function array(value, path, max) {
    if (!Array.isArray(value) || value.length > max)
        return fail(path);
    return value;
}
function record(value, path, keys) {
    if (!value || typeof value !== 'object' || Array.isArray(value))
        return fail(path);
    const result = value;
    if (Object.keys(result).some((key) => !keys.includes(key)))
        return fail(path);
    return result;
}
function packageImageUrl(value) {
    if (!value || /^\/(?!\/)[^\\\s]*$/.test(value))
        return true;
    try {
        const url = new URL(value);
        return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password;
    }
    catch {
        return false;
    }
}
function dto(type, value, path) {
    if (!value || typeof value !== 'object' || Array.isArray(value))
        return fail(path);
    const result = (0, class_transformer_1.plainToInstance)(type, value);
    if ((0, class_validator_1.validateSync)(result, { whitelist: true, forbidNonWhitelisted: true }).length)
        return fail(path);
    return result;
}
//# sourceMappingURL=content-package-helpers.js.map