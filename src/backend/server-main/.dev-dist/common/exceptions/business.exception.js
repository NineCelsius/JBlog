"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BusinessException = void 0;
const common_1 = require("@nestjs/common");
class BusinessException extends common_1.HttpException {
    code;
    constructor(code, message, status = common_1.HttpStatus.UNPROCESSABLE_ENTITY) {
        super(message, status);
        this.code = code;
    }
}
exports.BusinessException = BusinessException;
//# sourceMappingURL=business.exception.js.map