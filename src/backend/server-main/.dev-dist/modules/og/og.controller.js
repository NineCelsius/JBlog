"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OgController = void 0;
exports.parseOgRequest = parseOgRequest;
const common_1 = require("@nestjs/common");
const i18n_1 = require("../../common/i18n");
const og_service_1 = require("./og.service");
const og_theme_1 = require("./og-theme");
const POST_ID = /^[1-9][0-9]{0,9}$/;
const NOTE_ID = /^[A-Za-z0-9_-]{1,64}$/;
function notFound() {
    return new common_1.NotFoundException((0, i18n_1.msg)('og.notFound'));
}
function parseOgRequest(theme, lang, kind, file) {
    if (!(0, og_theme_1.isOgTheme)(theme) || !(0, og_theme_1.isOgLocale)(lang))
        throw notFound();
    if (kind === undefined)
        return { theme, locale: lang };
    if (!(0, og_theme_1.isOgKind)(kind) || !file?.endsWith('.png'))
        throw notFound();
    const id = file.slice(0, -4);
    const valid = kind === 'post' ? POST_ID.test(id) && Number(id) <= 2147483647 : NOTE_ID.test(id);
    if (!valid)
        throw notFound();
    return { theme, locale: lang, kind, id };
}
let OgController = class OgController {
    og;
    constructor(og) {
        this.og = og;
    }
    site(params, request, response) {
        if (params.file !== 'site.png')
            throw notFound();
        return this.send(parseOgRequest(params.theme, params.lang), request, response);
    }
    content(params, request, response) {
        return this.send(parseOgRequest(params.theme, params.lang, params.kind, params.file), request, response);
    }
    async send(card, request, response) {
        const result = await this.og.card(card);
        response.setHeader('Cache-Control', 'public, max-age=86400');
        response.setHeader('ETag', result.etag);
        const notModified = (request.get('if-none-match') ?? '')
            .split(',')
            .some((tag) => tag.trim().replace(/^W\//, '') === result.etag);
        if (notModified)
            return response.status(304).end();
        response.type('image/png');
        if (request.method === 'HEAD')
            return response.setHeader('Content-Length', result.png.length).end();
        response.send(result.png);
    }
};
exports.OgController = OgController;
__decorate([
    (0, common_1.Get)(':theme/:lang/:file'),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", void 0)
], OgController.prototype, "site", null);
__decorate([
    (0, common_1.Get)(':theme/:lang/:kind/:file'),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", void 0)
], OgController.prototype, "content", null);
exports.OgController = OgController = __decorate([
    (0, common_1.Controller)('og'),
    __metadata("design:paramtypes", [og_service_1.OgService])
], OgController);
//# sourceMappingURL=og.controller.js.map