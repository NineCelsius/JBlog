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
exports.PostAddress = void 0;
const core_1 = require("@mikro-orm/core");
const post_entity_1 = require("./post.entity");
let PostAddress = class PostAddress {
    slug;
    post;
};
exports.PostAddress = PostAddress;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'text' }),
    __metadata("design:type", String)
], PostAddress.prototype, "slug", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => post_entity_1.Post, deleteRule: 'cascade' }),
    __metadata("design:type", post_entity_1.Post)
], PostAddress.prototype, "post", void 0);
exports.PostAddress = PostAddress = __decorate([
    (0, core_1.Entity)({ tableName: 'post_address' })
], PostAddress);
//# sourceMappingURL=post-address.entity.js.map