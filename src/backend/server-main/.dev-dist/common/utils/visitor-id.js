"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VISITOR_ID_PATTERN = void 0;
exports.hashVisitorId = hashVisitorId;
const node_crypto_1 = require("node:crypto");
exports.VISITOR_ID_PATTERN = /^[\x21-\x7e]{8,128}$/;
function hashVisitorId(visitorId) {
    return (0, node_crypto_1.createHash)('sha256').update(visitorId).digest('hex');
}
//# sourceMappingURL=visitor-id.js.map