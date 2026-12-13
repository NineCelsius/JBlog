"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.normalizeTraceId = normalizeTraceId;
exports.getTraceId = getTraceId;
const node_crypto_1 = require("node:crypto");
const TRACE_KEY = Symbol('traceId');
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SAFE_TRACE_PATTERN = /^[A-Za-z0-9._-]{1,64}$/;
function normalizeTraceId(value) {
    if (typeof value !== 'string')
        return undefined;
    const trimmed = value.trim();
    if (UUID_PATTERN.test(trimmed))
        return trimmed.toLowerCase();
    return SAFE_TRACE_PATTERN.test(trimmed) ? trimmed : undefined;
}
function getTraceId(req) {
    const traced = req;
    if (traced[TRACE_KEY])
        return traced[TRACE_KEY];
    const traceId = normalizeTraceId(req.headers['x-trace-id']) ?? (0, node_crypto_1.randomUUID)();
    traced[TRACE_KEY] = traceId;
    return traceId;
}
//# sourceMappingURL=trace-id.js.map