"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllExceptionsFilter = void 0;
const common_1 = require("@nestjs/common");
const logging_1 = require("../../config/logging");
const error_codes_1 = require("../constants/error-codes");
const business_exception_1 = require("../exceptions/business.exception");
const i18n_1 = require("../i18n");
const trace_id_1 = require("../utils/trace-id");
let AllExceptionsFilter = class AllExceptionsFilter {
    logger = new common_1.Logger('AllExceptionsFilter');
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        const traceId = (0, trace_id_1.getTraceId)(request);
        const locale = (0, i18n_1.requestLocale)(request);
        let status = common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        let code = error_codes_1.ErrorCode.ServerError;
        let message = (0, i18n_1.translate)(locale, 'common.serverError');
        if (exception instanceof common_1.HttpException) {
            status = exception.getStatus();
            const body = exception.getResponse();
            if ((0, i18n_1.isLocalizedMessage)(body)) {
                message = (0, i18n_1.translate)(locale, body.messageKey, body.messageParams);
                code =
                    exception instanceof business_exception_1.BusinessException
                        ? exception.code
                        : ((0, i18n_1.messageCode)(body.messageKey) ?? error_codes_1.HTTP_STATUS_TO_ERROR_CODE[status] ?? error_codes_1.ErrorCode.ServerError);
            }
            else {
                code =
                    exception instanceof business_exception_1.BusinessException
                        ? exception.code
                        : (error_codes_1.HTTP_STATUS_TO_ERROR_CODE[status] ?? error_codes_1.ErrorCode.ServerError);
                if (exception instanceof business_exception_1.BusinessException) {
                    message = exception.message;
                }
                else if (typeof body === 'string') {
                    message = body;
                }
                else if (typeof body === 'object' && body !== null && 'message' in body) {
                    const raw = body.message;
                    message = Array.isArray(raw) ? (raw[0] ?? exception.message) : raw;
                }
                else {
                    message = exception.message;
                }
                message = (0, i18n_1.translateStored)(locale, message);
            }
        }
        if (!(exception instanceof common_1.HttpException) || status >= 500) {
            this.logger.error({ err: exception instanceof Error ? exception : new Error(String(exception)), traceId, status }, `请求处理异常 ${request.method} ${(0, logging_1.redactRequestUrl)(request.path ?? request.url)}`);
        }
        response.status(status).json({ code, message, data: null, traceId });
    }
};
exports.AllExceptionsFilter = AllExceptionsFilter;
exports.AllExceptionsFilter = AllExceptionsFilter = __decorate([
    (0, common_1.Catch)()
], AllExceptionsFilter);
//# sourceMappingURL=all-exceptions.filter.js.map