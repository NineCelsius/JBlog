"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HTTP_STATUS_TO_ERROR_CODE = exports.ErrorCode = void 0;
var ErrorCode;
(function (ErrorCode) {
    ErrorCode[ErrorCode["Ok"] = 0] = "Ok";
    ErrorCode[ErrorCode["ParamInvalid"] = 10] = "ParamInvalid";
    ErrorCode[ErrorCode["ParamMissing"] = 11] = "ParamMissing";
    ErrorCode[ErrorCode["ParamMalformed"] = 12] = "ParamMalformed";
    ErrorCode[ErrorCode["Unauthorized"] = 20] = "Unauthorized";
    ErrorCode[ErrorCode["AccessTokenExpired"] = 21] = "AccessTokenExpired";
    ErrorCode[ErrorCode["RefreshTokenExpired"] = 22] = "RefreshTokenExpired";
    ErrorCode[ErrorCode["Forbidden"] = 23] = "Forbidden";
    ErrorCode[ErrorCode["IpBlocked"] = 24] = "IpBlocked";
    ErrorCode[ErrorCode["NotFound"] = 30] = "NotFound";
    ErrorCode[ErrorCode["Conflict"] = 40] = "Conflict";
    ErrorCode[ErrorCode["RevisionConflict"] = 41] = "RevisionConflict";
    ErrorCode[ErrorCode["ContentContextChanged"] = 42] = "ContentContextChanged";
    ErrorCode[ErrorCode["ContentContextRestored"] = 43] = "ContentContextRestored";
    ErrorCode[ErrorCode["SubmissionConflict"] = 44] = "SubmissionConflict";
    ErrorCode[ErrorCode["PreviewStale"] = 45] = "PreviewStale";
    ErrorCode[ErrorCode["SessionChanged"] = 46] = "SessionChanged";
    ErrorCode[ErrorCode["ResourceInUse"] = 47] = "ResourceInUse";
    ErrorCode[ErrorCode["DuplicateResource"] = 48] = "DuplicateResource";
    ErrorCode[ErrorCode["SensitiveWord"] = 50] = "SensitiveWord";
    ErrorCode[ErrorCode["BusinessRejected"] = 51] = "BusinessRejected";
    ErrorCode[ErrorCode["RateLimited"] = 60] = "RateLimited";
    ErrorCode[ErrorCode["ServerError"] = 90] = "ServerError";
    ErrorCode[ErrorCode["DependencyUnavailable"] = 91] = "DependencyUnavailable";
})(ErrorCode || (exports.ErrorCode = ErrorCode = {}));
exports.HTTP_STATUS_TO_ERROR_CODE = {
    400: ErrorCode.ParamInvalid,
    401: ErrorCode.Unauthorized,
    403: ErrorCode.Forbidden,
    404: ErrorCode.NotFound,
    409: ErrorCode.Conflict,
    422: ErrorCode.BusinessRejected,
    429: ErrorCode.RateLimited,
    500: ErrorCode.ServerError,
    503: ErrorCode.DependencyUnavailable,
};
//# sourceMappingURL=error-codes.js.map