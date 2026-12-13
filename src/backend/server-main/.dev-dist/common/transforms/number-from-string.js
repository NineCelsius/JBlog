"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.numberFromString = numberFromString;
function numberFromString({ value }) {
    return typeof value === 'string' && value.trim() !== '' ? Number(value) : value;
}
//# sourceMappingURL=number-from-string.js.map