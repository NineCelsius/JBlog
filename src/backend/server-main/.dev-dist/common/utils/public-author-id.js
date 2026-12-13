"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.publicAuthorId = publicAuthorId;
const node_crypto_1 = require("node:crypto");
function publicAuthorId(secret, scope, visitorIdHash) {
    return (0, node_crypto_1.createHmac)('sha256', secret).update(`${scope}:${visitorIdHash}`).digest('hex').slice(0, 20);
}
//# sourceMappingURL=public-author-id.js.map