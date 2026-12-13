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
exports.MomentLike = void 0;
const core_1 = require("@mikro-orm/core");
const moment_entity_1 = require("./moment.entity");
let MomentLike = class MomentLike {
    [core_1.OptionalProps];
    id;
    moment;
    visitorIdHash;
    createdAt = new Date();
};
exports.MomentLike = MomentLike;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'integer', autoincrement: true }),
    __metadata("design:type", Number)
], MomentLike.prototype, "id", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => moment_entity_1.Moment, deleteRule: 'cascade' }),
    __metadata("design:type", moment_entity_1.Moment)
], MomentLike.prototype, "moment", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], MomentLike.prototype, "visitorIdHash", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], MomentLike.prototype, "createdAt", void 0);
exports.MomentLike = MomentLike = __decorate([
    (0, core_1.Entity)({ tableName: 'moment_like' }),
    (0, core_1.Unique)({ properties: ['moment', 'visitorIdHash'] })
], MomentLike);
//# sourceMappingURL=moment-like.entity.js.map