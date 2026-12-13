"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const nestjs_1 = require("@mikro-orm/nestjs");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nestjs_pino_1 = require("nestjs-pino");
const env_validation_1 = require("./config/env.validation");
const mikro_orm_options_1 = require("./config/mikro-orm.options");
const auth_module_1 = require("./modules/auth/auth.module");
const comment_module_1 = require("./modules/comment/comment.module");
const flash_module_1 = require("./modules/flash/flash.module");
const moment_module_1 = require("./modules/moment/moment.module");
const guestbook_module_1 = require("./modules/guestbook/guestbook.module");
const gallery_module_1 = require("./modules/gallery/gallery.module");
const album_module_1 = require("./modules/album/album.module");
const project_module_1 = require("./modules/project/project.module");
const subscription_module_1 = require("./modules/subscription/subscription.module");
const prompts_module_1 = require("./modules/prompts/prompts.module");
const link_module_1 = require("./modules/link/link.module");
const health_module_1 = require("./modules/health/health.module");
const post_module_1 = require("./modules/post/post.module");
const media_module_1 = require("./modules/media/media.module");
const site_module_1 = require("./modules/site/site.module");
const operations_module_1 = require("./modules/operations/operations.module");
const logging_1 = require("./config/logging");
const core_1 = require("@nestjs/core");
const rate_limit_guard_1 = require("./common/guards/rate-limit.guard");
const postgresql_1 = require("@mikro-orm/postgresql");
const audit_module_1 = require("./modules/audit/audit.module");
const audit_gate_guard_1 = require("./modules/audit/audit-gate.guard");
const audit_interceptor_1 = require("./modules/audit/audit.interceptor");
const backup_module_1 = require("./modules/backup/backup.module");
const content_relations_module_1 = require("./modules/content-relations/content-relations.module");
const client_error_module_1 = require("./modules/client-error/client-error.module");
const setup_module_1 = require("./modules/setup/setup.module");
const og_module_1 = require("./modules/og/og.module");
const presence_module_1 = require("./modules/presence/presence.module");
const tab_module_1 = require("./modules/tab/tab.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: ['.env.local', '.env'],
                validate: env_validation_1.validateEnv,
            }),
            nestjs_1.MikroOrmModule.forRootAsync({
                driver: postgresql_1.PostgreSqlDriver,
                inject: [config_1.ConfigService],
                useFactory: (config) => ({
                    ...mikro_orm_options_1.mikroOrmOptions,
                    clientUrl: config.getOrThrow('DATABASE_URL'),
                }),
            }),
            nestjs_pino_1.LoggerModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: (config) => (0, logging_1.createLoggingOptions)(config.get('LOG_LEVEL', 'info'), config.get('NODE_ENV') === 'development'),
            }),
            health_module_1.HealthModule,
            auth_module_1.AuthModule,
            post_module_1.PostModule,
            comment_module_1.CommentModule,
            flash_module_1.FlashModule,
            moment_module_1.MomentModule,
            guestbook_module_1.GuestbookModule,
            gallery_module_1.GalleryModule,
            album_module_1.AlbumModule,
            project_module_1.ProjectModule,
            subscription_module_1.SubscriptionModule,
            prompts_module_1.PromptsModule,
            link_module_1.LinkModule,
            media_module_1.MediaModule,
            site_module_1.SiteModule,
            operations_module_1.OperationsModule,
            audit_module_1.AuditModule,
            backup_module_1.BackupModule,
            content_relations_module_1.ContentRelationsModule,
            client_error_module_1.ClientErrorModule,
            setup_module_1.SetupModule,
            og_module_1.OgModule,
            presence_module_1.PresenceModule,
            tab_module_1.TabModule,
        ],
        providers: [
            { provide: core_1.APP_GUARD, useClass: rate_limit_guard_1.RateLimitGuard },
            { provide: core_1.APP_GUARD, useClass: audit_gate_guard_1.AuditGateGuard },
            { provide: core_1.APP_INTERCEPTOR, useClass: audit_interceptor_1.AuditInterceptor },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map