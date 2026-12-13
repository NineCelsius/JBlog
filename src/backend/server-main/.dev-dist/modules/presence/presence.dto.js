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
exports.RecentVisitsQueryDto = exports.SavePresenceSettingsDto = exports.TrafficQueryDto = exports.TRAFFIC_RANGES = exports.PresenceReadersQueryDto = exports.PresenceLeaveDto = exports.PresenceHeartbeatDto = void 0;
exports.countablePath = countablePath;
exports.isAutomatedClient = isAutomatedClient;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class PresenceHeartbeatDto {
    session;
    path;
    view;
    referrer;
}
exports.PresenceHeartbeatDto = PresenceHeartbeatDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[a-f0-9]{32}$/),
    __metadata("design:type", String)
], PresenceHeartbeatDto.prototype, "session", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(512),
    __metadata("design:type", String)
], PresenceHeartbeatDto.prototype, "path", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], PresenceHeartbeatDto.prototype, "view", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(253),
    __metadata("design:type", String)
], PresenceHeartbeatDto.prototype, "referrer", void 0);
class PresenceLeaveDto {
    session;
}
exports.PresenceLeaveDto = PresenceLeaveDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[a-f0-9]{32}$/),
    __metadata("design:type", String)
], PresenceLeaveDto.prototype, "session", void 0);
class PresenceReadersQueryDto {
    path;
}
exports.PresenceReadersQueryDto = PresenceReadersQueryDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(512),
    __metadata("design:type", String)
], PresenceReadersQueryDto.prototype, "path", void 0);
exports.TRAFFIC_RANGES = [7, 30, 90];
class TrafficQueryDto {
    days = 30;
}
exports.TrafficQueryDto = TrafficQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsIn)(exports.TRAFFIC_RANGES),
    __metadata("design:type", Object)
], TrafficQueryDto.prototype, "days", void 0);
class SavePresenceSettingsDto {
    autoPresence;
    publicStats;
    invisible;
    recentVisits;
}
exports.SavePresenceSettingsDto = SavePresenceSettingsDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SavePresenceSettingsDto.prototype, "autoPresence", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SavePresenceSettingsDto.prototype, "publicStats", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SavePresenceSettingsDto.prototype, "invisible", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SavePresenceSettingsDto.prototype, "recentVisits", void 0);
class RecentVisitsQueryDto {
    page = 1;
}
exports.RecentVisitsQueryDto = RecentVisitsQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], RecentVisitsQueryDto.prototype, "page", void 0);
function countablePath(path) {
    if (!path || !path.startsWith('/') || path.startsWith('//'))
        return null;
    const clean = path.split(/[?#]/, 1)[0].replace(/\/+$/, '') || '/';
    if ([...clean].some((char) => char.charCodeAt(0) < 0x20 || /\s/.test(char)))
        return null;
    if (/^\/(?:admin|setup|api|posts\/preview)(?:\/|$)/.test(clean))
        return null;
    return clean;
}
const BOT_PATTERN = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|headless|lighthouse|pagespeed|curl|wget|python-requests|go-http-client|httpclient|axios|node-fetch|uptime|monitor/i;
function isAutomatedClient(userAgent) {
    return !userAgent || BOT_PATTERN.test(userAgent);
}
//# sourceMappingURL=presence.dto.js.map