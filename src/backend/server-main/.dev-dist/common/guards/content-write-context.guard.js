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
exports.ContentWriteContextGuard = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const content_context_entity_1 = require("../../entities/content-context.entity");
const i18n_1 = require("../i18n");
let ContentWriteContextGuard = class ContentWriteContextGuard {
    em;
    constructor(em) {
        this.em = em;
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const content = await this.em.findOneOrFail(content_context_entity_1.ContentContext, { id: 'default' }, { refresh: true });
        const supplied = request.headers['x-content-context'];
        if (content.requireContext && !supplied)
            throw new common_1.HttpException((0, i18n_1.msg)('common.contentRestored'), common_1.HttpStatus.PRECONDITION_REQUIRED);
        if (supplied && supplied !== content.generation)
            throw new common_1.ConflictException((0, i18n_1.msg)('common.contentContextChangedSubmit'));
        return true;
    }
};
exports.ContentWriteContextGuard = ContentWriteContextGuard;
exports.ContentWriteContextGuard = ContentWriteContextGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], ContentWriteContextGuard);
//# sourceMappingURL=content-write-context.guard.js.map