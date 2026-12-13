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
exports.PostTag = exports.POST_TAG_COLORS = void 0;
const core_1 = require("@mikro-orm/core");
exports.POST_TAG_COLORS = ['emerald', 'rose', 'sky', 'orange', 'blue', 'amber'];
let PostTag = class PostTag {
    id;
    label;
    slug;
    color = 'blue';
    count = 0;
};
exports.PostTag = PostTag;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'integer', autoincrement: true }),
    __metadata("design:type", Number)
], PostTag.prototype, "id", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    (0, core_1.Unique)(),
    __metadata("design:type", String)
], PostTag.prototype, "label", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    (0, core_1.Unique)(),
    __metadata("design:type", String)
], PostTag.prototype, "slug", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', default: 'blue' }),
    __metadata("design:type", String)
], PostTag.prototype, "color", void 0);
__decorate([
    (0, core_1.Property)({ type: 'integer', default: 0 }),
    __metadata("design:type", Number)
], PostTag.prototype, "count", void 0);
exports.PostTag = PostTag = __decorate([
    (0, core_1.Entity)({ tableName: 'post_tag' })
], PostTag);
//# sourceMappingURL=post-tag.entity.js.map