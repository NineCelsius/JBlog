"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequestLocale = void 0;
const common_1 = require("@nestjs/common");
const i18n_1 = require("../i18n");
exports.RequestLocale = (0, common_1.createParamDecorator)((_data, ctx) => (0, i18n_1.requestLocale)(ctx.switchToHttp().getRequest()));
//# sourceMappingURL=request-locale.decorator.js.map