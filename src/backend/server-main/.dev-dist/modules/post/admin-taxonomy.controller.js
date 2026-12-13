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
exports.AdminTaxonomyController = exports.SaveTaxonomyDto = void 0;
const common_1 = require("@nestjs/common");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const admin_auth_guard_1 = require("../../common/guards/admin-auth.guard");
const post_tag_entity_1 = require("../../entities/post-tag.entity");
const admin_taxonomy_service_1 = require("./admin-taxonomy.service");
class SaveTaxonomyDto {
    label;
    color;
}
exports.SaveTaxonomyDto = SaveTaxonomyDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Transform)(({ value }) => (typeof value === 'string' ? value.trim() : value)),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], SaveTaxonomyDto.prototype, "label", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(post_tag_entity_1.POST_TAG_COLORS),
    __metadata("design:type", String)
], SaveTaxonomyDto.prototype, "color", void 0);
let AdminTaxonomyController = class AdminTaxonomyController {
    taxonomy;
    constructor(taxonomy) {
        this.taxonomy = taxonomy;
    }
    list() {
        return this.taxonomy.list();
    }
    create(kind, body) {
        return this.taxonomy.save(kind, null, body);
    }
    update(kind, id, body) {
        return this.taxonomy.save(kind, id, body);
    }
    remove(kind, id) {
        return this.taxonomy.remove(kind, id);
    }
};
exports.AdminTaxonomyController = AdminTaxonomyController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminTaxonomyController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(':kind'),
    __param(0, (0, common_1.Param)('kind')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, SaveTaxonomyDto]),
    __metadata("design:returntype", void 0)
], AdminTaxonomyController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':kind/:id'),
    __param(0, (0, common_1.Param)('kind')),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, SaveTaxonomyDto]),
    __metadata("design:returntype", void 0)
], AdminTaxonomyController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':kind/:id'),
    __param(0, (0, common_1.Param)('kind')),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", void 0)
], AdminTaxonomyController.prototype, "remove", null);
exports.AdminTaxonomyController = AdminTaxonomyController = __decorate([
    (0, common_1.Controller)('admin/taxonomy'),
    (0, common_1.UseGuards)(admin_auth_guard_1.AdminAuthGuard),
    __metadata("design:paramtypes", [admin_taxonomy_service_1.AdminTaxonomyService])
], AdminTaxonomyController);
//# sourceMappingURL=admin-taxonomy.controller.js.map