"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dtoErrors = dtoErrors;
exports.expectDtoValid = expectDtoValid;
exports.expectDtoInvalid = expectDtoInvalid;
require("reflect-metadata");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
function dtoErrors(dto, payload) {
    return (0, class_validator_1.validateSync)((0, class_transformer_1.plainToInstance)(dto, payload), { whitelist: true, forbidNonWhitelisted: true });
}
function expectDtoValid(dto, payload) {
    expect(dtoErrors(dto, payload)).toEqual([]);
}
function expectDtoInvalid(dto, payload, path, constraint) {
    let errors = dtoErrors(dto, payload);
    let error;
    for (const part of path.split('.')) {
        error = errors.find((item) => item.property === part);
        errors = error?.children ?? [];
    }
    expect(error?.constraints).toHaveProperty(constraint);
}
//# sourceMappingURL=dto-validation.js.map