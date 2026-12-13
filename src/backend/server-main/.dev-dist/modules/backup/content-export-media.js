"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.packExportMedia = packExportMedia;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const content_package_1 = require("./content-package");
const i18n_1 = require("../../common/i18n");
async function packExportMedia(storage, media, baseSize) {
    let size = baseSize;
    for (const asset of media) {
        size += Math.ceil(asset.byteSize / 3) * 4 + 16;
        if (size > content_package_1.MAX_PACKAGE_BYTES)
            throw new common_1.PayloadTooLargeException((0, i18n_1.msg)('backup.packageWithMediaOver50mb'));
        let bytes;
        try {
            bytes = await storage.get(`${asset.id}.webp`);
        }
        catch {
            throw new common_1.ServiceUnavailableException((0, i18n_1.msg)('backup.exportMediaUnreadable', { id: asset.id }));
        }
        if (bytes.length !== asset.byteSize || (0, node_crypto_1.createHash)('sha256').update(bytes).digest('hex') !== asset.sha256)
            throw new common_1.ServiceUnavailableException((0, i18n_1.msg)('backup.exportMediaIntegrity', { id: asset.id }));
        asset.base64 = bytes.toString('base64');
    }
}
//# sourceMappingURL=content-export-media.js.map