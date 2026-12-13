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
exports.AdminSession = void 0;
const core_1 = require("@mikro-orm/core");
const node_crypto_1 = require("node:crypto");
const admin_user_entity_1 = require("./admin-user.entity");
let AdminSession = class AdminSession {
    [core_1.OptionalProps];
    id = (0, node_crypto_1.randomUUID)();
    adminUser;
    deviceLabel;
    loginAt;
    createdAt = new Date();
    lastRefreshedAt;
    expiresAt;
    revokedAt;
};
exports.AdminSession = AdminSession;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'uuid' }),
    __metadata("design:type", String)
], AdminSession.prototype, "id", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => admin_user_entity_1.AdminUser, deleteRule: 'cascade' }),
    (0, core_1.Index)(),
    __metadata("design:type", admin_user_entity_1.AdminUser)
], AdminSession.prototype, "adminUser", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    __metadata("design:type", String)
], AdminSession.prototype, "deviceLabel", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], AdminSession.prototype, "loginAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], AdminSession.prototype, "createdAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], AdminSession.prototype, "lastRefreshedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    (0, core_1.Index)(),
    __metadata("design:type", Date)
], AdminSession.prototype, "expiresAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], AdminSession.prototype, "revokedAt", void 0);
exports.AdminSession = AdminSession = __decorate([
    (0, core_1.Entity)({ tableName: 'admin_session' })
], AdminSession);
//# sourceMappingURL=admin-session.entity.js.map