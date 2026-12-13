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
exports.RefreshToken = void 0;
const core_1 = require("@mikro-orm/core");
const admin_user_entity_1 = require("./admin-user.entity");
const admin_session_entity_1 = require("./admin-session.entity");
let RefreshToken = class RefreshToken {
    id;
    adminUser;
    session;
    tokenHash;
    deviceId;
    userAgent;
    expiresAt;
    revokedAt;
    createdAt = new Date();
};
exports.RefreshToken = RefreshToken;
__decorate([
    (0, core_1.PrimaryKey)({ type: 'integer', autoincrement: true }),
    __metadata("design:type", Number)
], RefreshToken.prototype, "id", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => admin_user_entity_1.AdminUser, deleteRule: 'cascade' }),
    (0, core_1.Index)(),
    __metadata("design:type", admin_user_entity_1.AdminUser)
], RefreshToken.prototype, "adminUser", void 0);
__decorate([
    (0, core_1.ManyToOne)({ entity: () => admin_session_entity_1.AdminSession, nullable: true, deleteRule: 'cascade' }),
    (0, core_1.Index)(),
    __metadata("design:type", admin_session_entity_1.AdminSession)
], RefreshToken.prototype, "session", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text' }),
    (0, core_1.Unique)(),
    __metadata("design:type", String)
], RefreshToken.prototype, "tokenHash", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], RefreshToken.prototype, "deviceId", void 0);
__decorate([
    (0, core_1.Property)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], RefreshToken.prototype, "userAgent", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], RefreshToken.prototype, "expiresAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], RefreshToken.prototype, "revokedAt", void 0);
__decorate([
    (0, core_1.Property)({ type: 'datetime' }),
    __metadata("design:type", Date)
], RefreshToken.prototype, "createdAt", void 0);
exports.RefreshToken = RefreshToken = __decorate([
    (0, core_1.Entity)({ tableName: 'refresh_token' })
], RefreshToken);
//# sourceMappingURL=refresh-token.entity.js.map