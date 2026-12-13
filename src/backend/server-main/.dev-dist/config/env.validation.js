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
exports.validateEnv = validateEnv;
const node_path_1 = require("node:path");
const class_transformer_1 = require("class-transformer");
const environment_1 = require("./environment");
const class_validator_1 = require("class-validator");
const operation_config_1 = require("../modules/operations/operation-config");
const trusted_proxy_1 = require("../common/utils/trusted-proxy");
var NodeEnv;
(function (NodeEnv) {
    NodeEnv["Development"] = "development";
    NodeEnv["Production"] = "production";
    NodeEnv["Test"] = "test";
})(NodeEnv || (NodeEnv = {}));
class EnvironmentVariables {
    NODE_ENV = NodeEnv.Production;
    PORT = 3457;
    LOG_LEVEL = 'info';
    RATE_LIMIT_DISABLED = 'false';
    MEDIA_DIRECTORY;
    GEO_DATA_DIRECTORY;
    CORS_ORIGIN;
    AUTH_ALLOW_ANY_ORIGIN = 'false';
    TRUSTED_PROXY_CIDRS = '';
    CLIENT_REGION_HEADER = 'x-client-region';
    DATABASE_URL;
    REDIS_URL;
    MEILISEARCH_URL;
    JWT_ACCESS_SECRET;
    ADMIN_DEFAULT_USERNAME;
    ADMIN_DEFAULT_PASSWORD;
    SETUP_TOKEN;
    OPERATIONS_WORKER_ENABLED = 'false';
    NOTIFICATION_EMAIL_ENABLED = 'false';
    NOTIFICATION_SMTP_HOST;
    NOTIFICATION_SMTP_PORT = 587;
    NOTIFICATION_SMTP_SECURE = 'false';
    NOTIFICATION_SMTP_ALLOW_LOCAL_PLAIN = 'false';
    NOTIFICATION_SMTP_USER;
    NOTIFICATION_SMTP_PASSWORD;
    NOTIFICATION_EMAIL_FROM;
    NOTIFICATION_EMAIL_TO;
    NOTIFICATION_SITE_URL;
    NOTIFICATION_MAIL_INTERVAL_SECONDS = 60;
    BACKUP_SCHEDULE_ENABLED = 'false';
    BACKUP_DIRECTORY;
    BACKUP_OWNER_ID;
    BACKUP_EXECUTION_MODE = 'docker';
    BACKUP_POSTGRES_CONTAINER;
    BACKUP_INTERVAL_MINUTES = 1440;
    BACKUP_RETENTION_DAYS = 30;
    BACKUP_TRANSFER_URL;
    BACKUP_TRANSFER_TOKEN;
}
__decorate([
    (0, class_validator_1.IsEnum)(NodeEnv),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "NODE_ENV", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(65535),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], EnvironmentVariables.prototype, "PORT", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "LOG_LEVEL", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['true', 'false']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnvironmentVariables.prototype, "RATE_LIMIT_DISABLED", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "MEDIA_DIRECTORY", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "GEO_DATA_DIRECTORY", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "CORS_ORIGIN", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['true', 'false']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnvironmentVariables.prototype, "AUTH_ALLOW_ANY_ORIGIN", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "TRUSTED_PROXY_CIDRS", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "CLIENT_REGION_HEADER", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^postgres(?:ql)?:\/\//, { message: 'DATABASE_URL 必须为 PostgreSQL 连接地址' }),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "DATABASE_URL", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "REDIS_URL", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "MEILISEARCH_URL", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(32),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "JWT_ACCESS_SECRET", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "ADMIN_DEFAULT_USERNAME", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "ADMIN_DEFAULT_PASSWORD", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "SETUP_TOKEN", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['true', 'false']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnvironmentVariables.prototype, "OPERATIONS_WORKER_ENABLED", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['true', 'false']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnvironmentVariables.prototype, "NOTIFICATION_EMAIL_ENABLED", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "NOTIFICATION_SMTP_HOST", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(65535),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], EnvironmentVariables.prototype, "NOTIFICATION_SMTP_PORT", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['true', 'false']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnvironmentVariables.prototype, "NOTIFICATION_SMTP_SECURE", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['true', 'false']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnvironmentVariables.prototype, "NOTIFICATION_SMTP_ALLOW_LOCAL_PLAIN", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "NOTIFICATION_SMTP_USER", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "NOTIFICATION_SMTP_PASSWORD", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "NOTIFICATION_EMAIL_FROM", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "NOTIFICATION_EMAIL_TO", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "NOTIFICATION_SITE_URL", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(86400),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], EnvironmentVariables.prototype, "NOTIFICATION_MAIL_INTERVAL_SECONDS", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['true', 'false']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnvironmentVariables.prototype, "BACKUP_SCHEDULE_ENABLED", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "BACKUP_DIRECTORY", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "BACKUP_OWNER_ID", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['docker', 'native']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnvironmentVariables.prototype, "BACKUP_EXECUTION_MODE", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "BACKUP_POSTGRES_CONTAINER", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(525600),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], EnvironmentVariables.prototype, "BACKUP_INTERVAL_MINUTES", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(3650),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], EnvironmentVariables.prototype, "BACKUP_RETENTION_DAYS", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "BACKUP_TRANSFER_URL", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], EnvironmentVariables.prototype, "BACKUP_TRANSFER_TOKEN", void 0);
function validateEnv(config) {
    const validated = (0, class_transformer_1.plainToInstance)(EnvironmentVariables, config, { enableImplicitConversion: true });
    const errors = (0, class_validator_1.validateSync)(validated, { skipMissingProperties: false, whitelist: true });
    if (errors.length > 0) {
        const detail = errors.map((e) => `${e.property}: ${Object.values(e.constraints ?? {}).join(', ')}`).join('; ');
        throw new Error(`环境变量校验失败 -> ${detail}`);
    }
    (0, environment_1.requireDatabaseUrl)(validated.DATABASE_URL);
    if (validated.NODE_ENV === NodeEnv.Production) {
        const media = validated.MEDIA_DIRECTORY?.trim();
        if (!media || !(0, node_path_1.isAbsolute)(media))
            throw new Error('环境变量校验失败 -> MEDIA_DIRECTORY: 生产环境必须配置为绝对路径');
    }
    const setupToken = validated.SETUP_TOKEN;
    if (setupToken && (setupToken.length < 32 || /\s/.test(setupToken)))
        throw new Error('环境变量校验失败 -> SETUP_TOKEN: 配置时至少需要 32 个字符且不能包含空白');
    (0, trusted_proxy_1.parseTrustedProxyCidrs)(validated.TRUSTED_PROXY_CIDRS);
    (0, operation_config_1.readOperationConfig)(validated);
    return validated;
}
//# sourceMappingURL=env.validation.js.map