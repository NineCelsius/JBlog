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
Object.defineProperty(exports, "__esModule", { value: true });
exports.OgContentService = void 0;
const common_1 = require("@nestjs/common");
const i18n_1 = require("../../common/i18n");
const flash_service_1 = require("../flash/flash.service");
const moment_read_service_1 = require("../moment/moment-read.service");
const post_service_1 = require("../post/post.service");
const og_text_1 = require("./og-text");
let OgContentService = class OgContentService {
    posts;
    flashes;
    moments;
    constructor(posts, flashes, moments) {
        this.posts = posts;
        this.flashes = flashes;
        this.moments = moments;
    }
    async text(kind, id, locale) {
        const label = (0, i18n_1.translate)(locale, `og.kind.${kind}`);
        if (kind === 'post') {
            const post = await this.posts.findDetail(Number(id));
            return { label, headline: (0, og_text_1.truncateText)((0, og_text_1.cleanText)(post.title), 80), headlineSize: 64, date: (0, og_text_1.cardDate)(post.date) };
        }
        const note = kind === 'flash' ? await this.flashes.findOne(id) : await this.moments.detail(id);
        return {
            label,
            headline: (0, og_text_1.truncateText)((0, og_text_1.cleanText)((0, og_text_1.markdownToPlain)(note.content)), 120),
            headlineSize: 44,
            date: (0, og_text_1.cardDate)('createdAt' in note ? note.createdAt : note.date),
        };
    }
};
exports.OgContentService = OgContentService;
exports.OgContentService = OgContentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [post_service_1.PostService,
        flash_service_1.FlashService,
        moment_read_service_1.MomentReadService])
], OgContentService);
//# sourceMappingURL=og-content.service.js.map