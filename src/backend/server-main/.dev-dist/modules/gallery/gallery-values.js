"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.galleryExternalUrl = galleryExternalUrl;
const common_1 = require("@nestjs/common");
const media_references_1 = require("../media/media-references");
const i18n_1 = require("../../common/i18n");
function galleryExternalUrl(value) {
    if (!/^https?:\/\/[^/]/i.test(value) ||
        /[\\\s]/u.test(value) ||
        [...value].some((char) => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127) ||
        value.length > 2048)
        throw new common_1.BadRequestException((0, i18n_1.msg)('gallery.imageUrlMalformed'));
    try {
        const url = new URL(value);
        if (!['http:', 'https:'].includes(url.protocol) || !url.hostname || url.username || url.password)
            throw new Error('invalid');
        if ((0, media_references_1.managedMediaIds)([value, url.href]).length)
            throw new common_1.BadRequestException((0, i18n_1.msg)('gallery.imageUrlManaged'));
    }
    catch (error) {
        if (error instanceof common_1.BadRequestException)
            throw error;
        throw new common_1.BadRequestException((0, i18n_1.msg)('gallery.imageUrlInvalid'));
    }
    return value;
}
//# sourceMappingURL=gallery-values.js.map