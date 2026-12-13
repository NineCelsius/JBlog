"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrentAdmin = void 0;
const common_1 = require("@nestjs/common");
const error_codes_1 = require("../constants/error-codes");
const business_exception_1 = require("../exceptions/business.exception");
const i18n_1 = require("../i18n");
exports.CurrentAdmin = (0, common_1.createParamDecorator)((_data, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    if (!request.adminUser) {
        throw new business_exception_1.BusinessException(error_codes_1.ErrorCode.Unauthorized, (0, i18n_1.msg)('common.unauthorized'), common_1.HttpStatus.UNAUTHORIZED);
    }
    return request.adminUser;
});
//# sourceMappingURL=current-admin.decorator.js.map