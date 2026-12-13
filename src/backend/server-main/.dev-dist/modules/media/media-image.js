"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MEDIA_VARIANT_WIDTHS = exports.MAX_INPUT_PIXELS = exports.MAX_IMAGE_BYTES = void 0;
exports.isMediaVariantWidth = isMediaVariantWidth;
exports.normalizeImage = normalizeImage;
exports.resizeImageVariant = resizeImageVariant;
const common_1 = require("@nestjs/common");
const i18n_1 = require("../../common/i18n");
const sharp_1 = __importDefault(require("sharp"));
exports.MAX_IMAGE_BYTES = 8 * 1024 * 1024;
exports.MAX_INPUT_PIXELS = 40000000;
exports.MEDIA_VARIANT_WIDTHS = [320, 640, 960, 1280];
function isMediaVariantWidth(value) {
    return exports.MEDIA_VARIANT_WIDTHS.includes(value);
}
async function normalizeImage(file) {
    if (!file?.buffer?.length || file.buffer.length > exports.MAX_IMAGE_BYTES)
        throw new common_1.BadRequestException((0, i18n_1.msg)('media.tooLarge'));
    let name = file.originalname;
    if (typeof name !== 'string')
        throw new common_1.BadRequestException((0, i18n_1.msg)('media.fileNameInvalid'));
    if ([...name].every((value) => value.charCodeAt(0) <= 255)) {
        const decoded = Buffer.from(name, 'latin1').toString('utf8');
        if (!decoded.includes('\uFFFD'))
            name = decoded;
    }
    if (!name ||
        name.length > 240 ||
        [...name].some((value) => value.charCodeAt(0) < 32 || value.charCodeAt(0) === 127) ||
        /[\\/\u202a-\u202e\u2066-\u2069]/.test(name) ||
        !/\.(?:jpe?g|png|webp)$/i.test(name))
        throw new common_1.BadRequestException((0, i18n_1.msg)('media.fileTypeUnsupported'));
    const bytes = file.buffer;
    const format = bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
        ? 'png'
        : bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255
            ? 'jpeg'
            : bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP'
                ? 'webp'
                : null;
    if (!format)
        throw new common_1.BadRequestException((0, i18n_1.msg)('media.contentUnsupported'));
    try {
        const image = (0, sharp_1.default)(bytes, { limitInputPixels: exports.MAX_INPUT_PIXELS, failOn: 'warning' });
        const metadata = await image.metadata();
        if (metadata.format !== format || !metadata.width || !metadata.height || (metadata.pages ?? 1) > 1)
            throw new Error('不支持的图片内容');
        const result = await image
            .rotate()
            .resize({ width: 4096, height: 4096, fit: 'inside', withoutEnlargement: true })
            .webp({ quality: 90 })
            .timeout({ seconds: 8 })
            .toBuffer({ resolveWithObject: true });
        return { name, buffer: result.data, width: result.info.width, height: result.info.height };
    }
    catch {
        throw new common_1.BadRequestException((0, i18n_1.msg)('media.decodeFailed'));
    }
}
async function resizeImageVariant(original, width) {
    return (0, sharp_1.default)(original, { limitInputPixels: exports.MAX_INPUT_PIXELS, failOn: 'warning' })
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 80 })
        .timeout({ seconds: 8 })
        .toBuffer();
}
//# sourceMappingURL=media-image.js.map