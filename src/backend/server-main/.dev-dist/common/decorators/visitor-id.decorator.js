"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VisitorIdHash = void 0;
const common_1 = require("@nestjs/common");
const error_codes_1 = require("../constants/error-codes");
const business_exception_1 = require("../exceptions/business.exception");
const visitor_id_1 = require("../utils/visitor-id");
const i18n_1 = require("../i18n");
exports.VisitorIdHash = (0, common_1.createParamDecorator)((data, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    const raw = request.headers['x-visitor-id'];
    if (raw === undefined && data?.optional)
        return '';
    if (typeof raw !== 'string' || !raw.trim()) {
        throw new business_exception_1.BusinessException(error_codes_1.ErrorCode.ParamMissing, (0, i18n_1.msg)('common.visitorIdMissing'), common_1.HttpStatus.BAD_REQUEST);
    }
    const visitorId = raw.trim();
    if (!visitor_id_1.VISITOR_ID_PATTERN.test(visitorId)) {
        throw new business_exception_1.BusinessException(error_codes_1.ErrorCode.ParamMalformed, (0, i18n_1.msg)('common.visitorIdMalformed'), common_1.HttpStatus.BAD_REQUEST);
    }
    return (0, visitor_id_1.hashVisitorId)(visitorId);
});
//# sourceMappingURL=visitor-id.decorator.js.map