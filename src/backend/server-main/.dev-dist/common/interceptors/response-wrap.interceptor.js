"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResponseWrapInterceptor = void 0;
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
const error_codes_1 = require("../constants/error-codes");
const trace_id_1 = require("../utils/trace-id");
let ResponseWrapInterceptor = class ResponseWrapInterceptor {
    intercept(context, next) {
        const request = context.switchToHttp().getRequest();
        const traceId = (0, trace_id_1.getTraceId)(request);
        return next.handle().pipe((0, rxjs_1.map)((data) => ({
            code: error_codes_1.ErrorCode.Ok,
            message: 'ok',
            data: data ?? null,
            traceId,
        })));
    }
};
exports.ResponseWrapInterceptor = ResponseWrapInterceptor;
exports.ResponseWrapInterceptor = ResponseWrapInterceptor = __decorate([
    (0, common_1.Injectable)()
], ResponseWrapInterceptor);
//# sourceMappingURL=response-wrap.interceptor.js.map