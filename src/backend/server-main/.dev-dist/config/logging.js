"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redactRequestUrl = redactRequestUrl;
exports.createLoggingOptions = createLoggingOptions;
const pino_http_1 = require("pino-http");
const trace_id_1 = require("../common/utils/trace-id");
const client_error_report_1 = require("../common/utils/client-error-report");
const REDACTED = '[REDACTED]';
const sensitiveFields = [
    'password',
    'currentPassword',
    'newPassword',
    'passwordHash',
    'accessToken',
    'refreshToken',
    'refreshTokenPlain',
    'token',
    'tokenHash',
    'ticket',
    'visitorId',
    'visitorIdHash',
    'email',
];
function redactRequestUrl(url) {
    return url
        .split(/[?#]/)[0]
        .replace(/(\/admin\/posts\/batch\/)(?!preview(?:\/|$)|execute(?:\/|$))[^/]+/i, `$1${REDACTED}`);
}
function serializeError(error) {
    if (!(error instanceof Error))
        return { type: 'Error', message: REDACTED };
    const type = error.constructor.name;
    const prefix = error.message ? `${error.name}: ${error.message}\n` : `${error.name}\n`;
    const frames = error.stack?.startsWith(prefix)
        ? error.stack
            .slice(prefix.length)
            .split('\n')
            .filter((line) => /^\s+at /.test(line))
            .join('\n')
        : undefined;
    return { type, message: REDACTED, ...(frames ? { stack: `${type}: ${REDACTED}\n${frames}` } : {}) };
}
function createLoggingOptions(level = 'info', development = false) {
    return {
        pinoHttp: {
            level,
            genReqId: (req, res) => {
                const traceId = (0, trace_id_1.getTraceId)(req);
                if (!res.headersSent)
                    res.setHeader('X-Request-Id', traceId);
                return traceId;
            },
            wrapSerializers: false,
            serializers: {
                req: (req) => {
                    const { id, method, url, headers, remoteAddress, remotePort } = pino_http_1.stdSerializers.req(req);
                    const path = url ? redactRequestUrl(url) : url;
                    if (path && (0, client_error_report_1.isClientErrorPath)(path)) {
                        const { 'content-type': contentType, 'content-length': contentLength } = headers;
                        return {
                            id,
                            method,
                            url: '/api/v1/client-errors',
                            headers: { 'content-type': contentType, 'content-length': contentLength },
                            remoteAddress,
                            remotePort,
                        };
                    }
                    return { id, method, url: path, headers, remoteAddress, remotePort };
                },
                res: pino_http_1.stdSerializers.res,
                err: serializeError,
            },
            hooks: {
                logMethod(args, method) {
                    const [value, message] = args;
                    if (message === undefined &&
                        (value instanceof Error ||
                            (value !== null &&
                                typeof value === 'object' &&
                                'err' in value &&
                                value.err &&
                                (!('msg' in value) || value.msg === undefined)))) {
                        method.call(this, value, REDACTED);
                        return;
                    }
                    method.apply(this, args);
                },
            },
            redact: {
                paths: [
                    'req.headers.authorization',
                    'req.headers["proxy-authorization"]',
                    'req.headers.cookie',
                    'req.headers.referer',
                    'res.headers["set-cookie"]',
                    'req.headers["x-visitor-id"]',
                    ...sensitiveFields.flatMap((field) => [field, `req.body.${field}`]),
                    'req.headers.referrer',
                    'req.query.token',
                ],
                censor: REDACTED,
            },
            customLogLevel: (req, res, error) => {
                if (error || res.err || res.statusCode >= 500)
                    return 'error';
                if (res.statusCode >= 400)
                    return 'warn';
                const path = req.url?.split('?')[0];
                if (path === '/health' || path === '/ready')
                    return 'silent';
                if (development &&
                    req.method === 'GET' &&
                    req.headers['x-tixxin-dev-probe'] === '1' &&
                    (path === '/api/v1/dev/identity' || path === '/api/v1/posts'))
                    return 'silent';
                return 'info';
            },
            transport: development ? { target: 'pino-pretty' } : undefined,
        },
    };
}
//# sourceMappingURL=logging.js.map