"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sessionDeviceLabel = sessionDeviceLabel;
const i18n_1 = require("../../common/i18n");
function sessionDeviceLabel(agent = '') {
    const ua = agent.slice(0, 1024);
    const system = /Windows/i.test(ua)
        ? 'Windows'
        : /Android/i.test(ua)
            ? 'Android'
            : /iPhone|iPad|iPod/i.test(ua)
                ? 'iOS'
                : /Macintosh|Mac OS X/i.test(ua)
                    ? 'macOS'
                    : /Linux/i.test(ua)
                        ? 'Linux'
                        : (0, i18n_1.zh)('auth.unknownSystem');
    const browser = /Edg\//i.test(ua)
        ? 'Edge'
        : /Firefox\//i.test(ua)
            ? 'Firefox'
            : /Chrome\/|Chromium\//i.test(ua)
                ? 'Chrome'
                : /Safari\//i.test(ua)
                    ? 'Safari'
                    : (0, i18n_1.zh)('auth.unknownClient');
    return `${system} · ${browser}`;
}
//# sourceMappingURL=session-device.js.map