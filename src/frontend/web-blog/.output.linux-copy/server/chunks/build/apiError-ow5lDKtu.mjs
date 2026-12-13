import { e as currentTranslate } from '../virtual/entry.mjs';

function apiResponseMessage(cause) {
  const data = cause?.data;
  if (!data || typeof data !== "object") return null;
  const raw = data.message;
  const message = Array.isArray(raw) ? raw[0] : raw;
  return typeof message === "string" && message.trim() ? message : null;
}
function apiErrorMessage(cause, fallbackKey, options = {}) {
  const message = apiResponseMessage(cause);
  if (message) return message;
  const t = options.t ?? currentTranslate();
  return options.params ? t(fallbackKey, options.params) : t(fallbackKey);
}
var API_CONFLICT_CODES = {
  revision: 41,
  contextChanged: 42,
  contextRestored: 43,
  submission: 44
};
function apiResponseCode(cause) {
  const data = cause?.data;
  const code = data && typeof data === "object" ? data.code : void 0;
  return typeof code === "number" && Number.isInteger(code) ? code : null;
}
function apiConflictKind(cause) {
  if (cause?.ownershipChanged === true) return "context";
  const code = apiResponseCode(cause);
  if (code === API_CONFLICT_CODES.revision) return "revision";
  if (code === API_CONFLICT_CODES.contextChanged || code === API_CONFLICT_CODES.contextRestored) return "context";
  if (code === API_CONFLICT_CODES.submission) return "submission";
  return "unknown";
}

export { apiErrorMessage as a, apiConflictKind as b, apiResponseMessage as c };
//# sourceMappingURL=apiError-ow5lDKtu.mjs.map
