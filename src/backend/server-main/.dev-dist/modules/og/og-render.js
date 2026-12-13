"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OG_FONT_DIRECTORY = void 0;
exports.renderOgCard = renderOgCard;
const node_fs_1 = require("node:fs");
const node_path_1 = require("node:path");
const sharp_1 = __importDefault(require("sharp"));
const og_theme_1 = require("./og-theme");
const og_text_1 = require("./og-text");
exports.OG_FONT_DIRECTORY = (0, node_path_1.join)(__dirname, '../../../assets/fonts');
const FONT_FILE = (0, node_path_1.join)(exports.OG_FONT_DIRECTORY, 'NotoSansSC-Bold.otf');
const FONT_FAMILY = 'Noto Sans SC Bold';
const FONT_CACHE_DIRECTORY = '/tmp/tixxin-fontconfig';
const PANEL = { x: 48, y: 48, width: og_theme_1.OG_WIDTH - 96, height: og_theme_1.OG_HEIGHT - 96, radius: 32 };
const CONTENT_X = 104;
const CONTENT_WIDTH = og_theme_1.OG_WIDTH - CONTENT_X * 2;
const PILL = { y: 104, height: 48, padding: 20, size: 22 };
const FOOTER = { divider: 462, avatarTop: 486, avatarSize: 64 };
let fontConfigReady = false;
function ensureFontConfig() {
    if (fontConfigReady)
        return;
    fontConfigReady = true;
    process.env.FONTCONFIG_FILE ??= (0, node_path_1.join)(exports.OG_FONT_DIRECTORY, 'fonts.conf');
    try {
        (0, node_fs_1.mkdirSync)(FONT_CACHE_DIRECTORY, { recursive: true });
    }
    catch {
    }
}
function markup(spec) {
    const alpha = spec.alpha !== undefined && spec.alpha < 100 ? ` alpha="${spec.alpha}%"` : '';
    return `<span foreground="${spec.color}"${alpha}>${(0, og_text_1.escapeMarkup)(spec.text)}</span>`;
}
async function renderText(spec) {
    ensureFontConfig();
    const base = {
        text: markup(spec),
        font: `${FONT_FAMILY} ${spec.size}`,
        fontfile: FONT_FILE,
        width: spec.width,
        rgba: true,
        wrap: 'word-char',
        spacing: spec.spacing ?? 0,
    };
    const fixed = await (0, sharp_1.default)({ text: { ...base, dpi: 72 } })
        .png()
        .toBuffer({ resolveWithObject: true });
    if (fixed.info.height <= spec.height)
        return { data: fixed.data, width: fixed.info.width, height: fixed.info.height };
    const fitted = await (0, sharp_1.default)({ text: { ...base, height: spec.height } })
        .png()
        .toBuffer({ resolveWithObject: true });
    return { data: fitted.data, width: fitted.info.width, height: fitted.info.height };
}
async function circleAvatar(image, size) {
    const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}"/></svg>`);
    try {
        return await (0, sharp_1.default)(image, { limitInputPixels: 40000000 })
            .resize(size, size, { fit: 'cover' })
            .composite([{ input: mask, blend: 'dest-in' }])
            .png()
            .toBuffer();
    }
    catch {
        return undefined;
    }
}
const MAIN_BOTTOM = FOOTER.divider - 24;
async function pillLayer(label, palette) {
    const text = await renderText({ text: label, size: PILL.size, color: palette.pillText, width: 400, height: 40 });
    const layer = {
        input: text.data,
        left: CONTENT_X + PILL.padding,
        top: PILL.y + Math.round((PILL.height - text.height) / 2),
    };
    return { layer, width: text.width + PILL.padding * 2 };
}
async function mainLayers(card, palette) {
    const pill = card.label ? await pillLayer(card.label, palette) : undefined;
    const headline = await renderText({
        text: card.headline,
        size: card.headlineSize,
        color: palette.text,
        width: CONTENT_WIDTH,
        height: card.body ? 170 : 236,
        spacing: Math.round(card.headlineSize * 0.22),
    });
    const body = card.body
        ? await renderText({
            text: card.body,
            size: 32,
            color: palette.muted,
            alpha: palette.mutedAlpha,
            width: CONTENT_WIDTH,
            height: 100,
            spacing: 10,
        })
        : undefined;
    const gap = body ? 28 : 0;
    const blockHeight = headline.height + gap + (body?.height ?? 0);
    const top = pill ? 184 : PANEL.y + Math.max(48, Math.round((MAIN_BOTTOM - PANEL.y - blockHeight) / 2));
    const layers = [{ input: headline.data, left: CONTENT_X, top }];
    if (pill)
        layers.unshift(pill.layer);
    if (body)
        layers.push({ input: body.data, left: CONTENT_X, top: top + headline.height + gap });
    return { layers, pillWidth: pill?.width ?? 0 };
}
async function footerLayers(card, palette) {
    const layers = [];
    const { avatarTop, avatarSize } = FOOTER;
    const centerY = avatarTop + avatarSize / 2;
    const avatar = card.avatar ? await circleAvatar(card.avatar, avatarSize) : undefined;
    if (avatar)
        layers.push({ input: avatar, left: CONTENT_X, top: avatarTop });
    else {
        const letter = await renderText({ text: card.initial, size: 30, color: palette.avatarText, width: 60, height: 48 });
        layers.push({
            input: letter.data,
            left: CONTENT_X + Math.round((avatarSize - letter.width) / 2),
            top: Math.round(centerY - letter.height / 2),
        });
    }
    const nameLeft = CONTENT_X + avatarSize + 20;
    const date = card.date
        ? await renderText({
            text: card.date,
            size: 26,
            color: palette.muted,
            alpha: palette.mutedAlpha,
            width: 300,
            height: 44,
        })
        : undefined;
    const nameWidth = CONTENT_X + CONTENT_WIDTH - nameLeft - (date ? date.width + 32 : 0);
    const name = await renderText({ text: card.name, size: 28, color: palette.text, width: nameWidth, height: 44 });
    layers.push({ input: name.data, left: nameLeft, top: Math.round(centerY - name.height / 2) });
    if (date)
        layers.push({
            input: date.data,
            left: CONTENT_X + CONTENT_WIDTH - date.width,
            top: Math.round(centerY - date.height / 2),
        });
    return { layers, letterAvatar: !avatar };
}
function backgroundSvg(palette, pillWidth, letterAvatar) {
    const { x, y, width, height, radius } = PANEL;
    const { avatarTop, avatarSize, divider } = FOOTER;
    const r = avatarSize / 2;
    return Buffer.from([
        `<svg xmlns="http://www.w3.org/2000/svg" width="${og_theme_1.OG_WIDTH}" height="${og_theme_1.OG_HEIGHT}">`,
        palette.background,
        '<defs><filter id="shadow" x="-10%" y="-10%" width="120%" height="130%">',
        `<feDropShadow dx="0" dy="14" stdDeviation="18" flood-color="#0f172a" flood-opacity="${palette.shadowOpacity}"/></filter></defs>`,
        `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${palette.panelFill}"`,
        ` stroke="${palette.panelStroke}" stroke-width="2" filter="url(#shadow)"/>`,
        pillWidth
            ? `<rect x="${CONTENT_X}" y="${PILL.y}" width="${pillWidth}" height="${PILL.height}" rx="${PILL.height / 2}" fill="${palette.pillFill}"/>`
            : '',
        `<rect x="${CONTENT_X}" y="${divider}" width="${CONTENT_WIDTH}" height="2" fill="${palette.divider}"/>`,
        letterAvatar ? `<circle cx="${CONTENT_X + r}" cy="${avatarTop + r}" r="${r}" fill="${palette.avatarFill}"/>` : '',
        '</svg>',
    ].join(''));
}
async function renderOgCard(card) {
    const palette = og_theme_1.OG_PALETTES[card.theme];
    const main = await mainLayers(card, palette);
    const footer = await footerLayers(card, palette);
    return (0, sharp_1.default)(backgroundSvg(palette, main.pillWidth, footer.letterAvatar))
        .composite([...main.layers, ...footer.layers])
        .png({ compressionLevel: 9 })
        .toBuffer();
}
//# sourceMappingURL=og-render.js.map