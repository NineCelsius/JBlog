"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.packageMessages = void 0;
const types_1 = require("./types");
const package_base_messages_1 = require("./package-base.messages");
const package_content_messages_1 = require("./package-content.messages");
const package_media_messages_1 = require("./package-media.messages");
exports.packageMessages = (0, types_1.defineMessages)({
    ...package_base_messages_1.packageBaseMessages,
    ...package_content_messages_1.packageContentMessages,
    ...package_media_messages_1.packageMediaMessages,
});
//# sourceMappingURL=package.messages.js.map