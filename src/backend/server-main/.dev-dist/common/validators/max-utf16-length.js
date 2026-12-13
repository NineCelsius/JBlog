"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaxUtf16Length = MaxUtf16Length;
const class_validator_1 = require("class-validator");
function MaxUtf16Length(max, options) {
    return (0, class_validator_1.ValidateBy)({
        name: 'maxUtf16Length',
        constraints: [max],
        validator: {
            validate: (value) => typeof value === 'string' && value.length <= max,
            defaultMessage: (0, class_validator_1.buildMessage)((eachPrefix) => `${eachPrefix}$property must be shorter than or equal to $constraint1 UTF-16 code units`, options),
        },
    }, options);
}
//# sourceMappingURL=max-utf16-length.js.map