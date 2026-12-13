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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClientErrorDto = void 0;
const class_validator_1 = require("class-validator");
const max_utf16_length_1 = require("../../common/validators/max-utf16-length");
class ClientErrorDto {
    source;
    message;
    url;
    stack;
    info;
}
exports.ClientErrorDto = ClientErrorDto;
__decorate([
    (0, class_validator_1.IsIn)(['vue', 'window', 'unhandledrejection']),
    __metadata("design:type", String)
], ClientErrorDto.prototype, "source", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/[^\s\p{Cc}\p{Cf}]/u),
    (0, max_utf16_length_1.MaxUtf16Length)(1000),
    __metadata("design:type", String)
], ClientErrorDto.prototype, "message", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsUrl)({ protocols: ['http', 'https'], require_protocol: true, require_tld: false }),
    (0, max_utf16_length_1.MaxUtf16Length)(2048),
    __metadata("design:type", String)
], ClientErrorDto.prototype, "url", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(4000),
    __metadata("design:type", String)
], ClientErrorDto.prototype, "stack", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsString)(),
    (0, max_utf16_length_1.MaxUtf16Length)(200),
    __metadata("design:type", String)
], ClientErrorDto.prototype, "info", void 0);
//# sourceMappingURL=client-error.dto.js.map