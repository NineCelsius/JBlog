"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OG_PALETTES = exports.OG_HEIGHT = exports.OG_WIDTH = exports.OG_KINDS = exports.OG_LOCALES = exports.OG_THEMES = void 0;
exports.isOgTheme = isOgTheme;
exports.isOgLocale = isOgLocale;
exports.isOgKind = isOgKind;
exports.OG_THEMES = ['nexus', 'aurora', 'dock'];
exports.OG_LOCALES = ['zh-CN', 'en'];
exports.OG_KINDS = ['post', 'flash', 'moment'];
exports.OG_WIDTH = 1200;
exports.OG_HEIGHT = 630;
function dottedBackground(background, dot, size) {
    return [
        `<defs><pattern id="dots" width="${size}" height="${size}" patternUnits="userSpaceOnUse">`,
        `<circle cx="${size / 2}" cy="${size / 2}" r="1.6" fill="${dot}"/></pattern></defs>`,
        `<rect width="100%" height="100%" fill="${background}"/><rect width="100%" height="100%" fill="url(#dots)"/>`,
    ].join('');
}
const sitePalette = {
    background: dottedBackground('#ebeff4', '#bcc6d3', 24),
    panelFill: '#ffffff',
    panelStroke: 'rgba(203, 213, 225, 0.9)',
    text: '#1e293b',
    muted: '#475569',
    mutedAlpha: 100,
    pillFill: '#f1f5f9',
    pillText: '#334155',
    avatarFill: '#334155',
    avatarText: '#ffffff',
    divider: '#e2e8f0',
    shadowOpacity: 0.1,
};
const siteDarkPalette = {
    background: dottedBackground('#23272f', '#323740', 28),
    panelFill: '#2a2f37',
    panelStroke: 'rgba(100, 116, 139, 0.4)',
    text: '#e2e8f0',
    muted: '#a0aec0',
    mutedAlpha: 100,
    pillFill: '#313741',
    pillText: '#cbd5e1',
    avatarFill: '#383f4a',
    avatarText: '#e2e8f0',
    divider: 'rgba(100, 116, 139, 0.32)',
    shadowOpacity: 0.3,
};
exports.OG_PALETTES = {
    nexus: sitePalette,
    dock: sitePalette,
    aurora: siteDarkPalette,
};
function isOgTheme(value) {
    return exports.OG_THEMES.includes(value);
}
function isOgLocale(value) {
    return exports.OG_LOCALES.includes(value);
}
function isOgKind(value) {
    return exports.OG_KINDS.includes(value);
}
//# sourceMappingURL=og-theme.js.map