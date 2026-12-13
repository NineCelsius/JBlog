"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.configureApplication = configureApplication;
exports.reportBootstrapFailure = reportBootstrapFailure;
const common_1 = require("@nestjs/common");
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const express_1 = require("express");
const config_1 = require("@nestjs/config");
const all_exceptions_filter_1 = require("./common/filters/all-exceptions.filter");
const response_wrap_interceptor_1 = require("./common/interceptors/response-wrap.interceptor");
const trusted_proxy_1 = require("./common/utils/trusted-proxy");
const trace_id_1 = require("./common/utils/trace-id");
const readiness_state_1 = require("./modules/health/readiness-state");
function configureApplication(app) {
    const trustedProxies = (0, trusted_proxy_1.parseTrustedProxyCidrs)(app.get(config_1.ConfigService).get('TRUSTED_PROXY_CIDRS'));
    app.set('trust proxy', trustedProxies.length ? trustedProxies : false);
    app.disable('x-powered-by');
    app.use('/api/v1/admin/tabs/import', (0, express_1.json)({ limit: '8mb' }));
    app.useBodyParser('json', { limit: '1mb' });
    app.use((request, response, next) => {
        response.setHeader('X-Request-Id', (0, trace_id_1.getTraceId)(request));
        response.setHeader('X-Content-Type-Options', 'nosniff');
        response.setHeader('Cache-Control', 'no-store');
        if (/^\/api\/v1\/posts\/preview\/?$/i.test(request.path) ||
            /^\/api\/v1\/setup(?:\/|$)/i.test(request.path) ||
            /^\/api\/v1\/admin\/posts\/[^/]+\/preview-link\/?$/i.test(request.path)) {
            response.setHeader('Cache-Control', 'private, no-store');
            response.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
            response.setHeader('Referrer-Policy', 'no-referrer');
        }
        next();
    });
    app.use((0, cookie_parser_1.default)());
    app.setGlobalPrefix('api/v1', { exclude: ['health', 'ready'] });
    app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
    app.useGlobalFilters(new all_exceptions_filter_1.AllExceptionsFilter());
    app.useGlobalInterceptors(new response_wrap_interceptor_1.ResponseWrapInterceptor());
    const corsOrigin = process.env.CORS_ORIGIN;
    if (process.env.AUTH_ALLOW_ANY_ORIGIN === 'true')
        app.enableCors({ origin: true, credentials: true });
    else if (corsOrigin)
        app.enableCors({ origin: corsOrigin.split(',').map((origin) => origin.trim()), credentials: true });
    readinessState(app)?.watchSignals();
    app.enableShutdownHooks();
}
function readinessState(app) {
    try {
        return app.get(readiness_state_1.ReadinessState, { strict: false });
    }
    catch {
        return undefined;
    }
}
function reportBootstrapFailure(error, exit = (code) => process.exit(code), logger = new common_1.Logger('Bootstrap')) {
    common_1.Logger.flush();
    const detail = error instanceof Error ? (error.stack ?? error.message) : String(error);
    logger.error(`服务启动失败：${detail}`);
    exit(1);
}
//# sourceMappingURL=bootstrap.js.map