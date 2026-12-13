"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var ClientErrorController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClientErrorController = void 0;
const common_1 = require("@nestjs/common");
const client_error_report_1 = require("../../common/utils/client-error-report");
const trace_id_1 = require("../../common/utils/trace-id");
const client_error_dto_1 = require("./client-error.dto");
let ClientErrorController = ClientErrorController_1 = class ClientErrorController {
    logger = new common_1.Logger(ClientErrorController_1.name);
    report(input, request) {
        this.logger.warn({
            event: 'client_error',
            traceId: (0, trace_id_1.getTraceId)(request),
            report: {
                source: input.source,
                message: (0, client_error_report_1.sanitizeClientErrorText)(input.message),
                url: (0, client_error_report_1.sanitizeClientErrorUrl)(input.url),
                ...(input.stack === undefined ? {} : { stack: (0, client_error_report_1.sanitizeClientErrorText)(input.stack) }),
                ...(input.info === undefined ? {} : { info: (0, client_error_report_1.sanitizeClientErrorText)(input.info) }),
            },
        });
        return { accepted: true };
    }
};
exports.ClientErrorController = ClientErrorController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.ACCEPTED),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [client_error_dto_1.ClientErrorDto, Object]),
    __metadata("design:returntype", Object)
], ClientErrorController.prototype, "report", null);
exports.ClientErrorController = ClientErrorController = ClientErrorController_1 = __decorate([
    (0, common_1.Controller)('client-errors')
], ClientErrorController);
//# sourceMappingURL=client-error.controller.js.map