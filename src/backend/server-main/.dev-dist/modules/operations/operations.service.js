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
exports.OperationsService = void 0;
exports.safeTask = safeTask;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const promises_1 = require("node:fs/promises");
const node_path_1 = require("node:path");
const i18n_1 = require("../../common/i18n");
const operation_config_1 = require("./operation-config");
function safeTask(row) {
    const result = row.result;
    const transfer = result?.transfer;
    return {
        id: row.id,
        kind: row.kind,
        state: row.state,
        attempts: row.attempts,
        maxAttempts: row.max_attempts,
        availableAt: row.available_at,
        startedAt: row.started_at,
        finishedAt: row.finished_at,
        createdAt: row.created_at,
        errorCode: row.error_code,
        outcome: result
            ? {
                accepted: result.accepted === true,
                suppressed: result.suppressed === true,
                integrityVerified: result.integrityVerified === true,
                transferVerified: transfer?.verified === true,
                transferConfigured: transfer?.configured === true,
                recoveryVerified: result.recoveryVerified === true,
            }
            : null,
    };
}
let OperationsService = class OperationsService {
    em;
    constructor(em) {
        this.em = em;
    }
    async getTask(id) {
        const [task] = await this.em.execute('select * from background_task where id=?', [id]);
        if (!task)
            throw new common_1.NotFoundException((0, i18n_1.msg)('operations.taskNotFound'));
        return safeTask(task);
    }
    async getStatus(page = 1) {
        const config = (0, operation_config_1.readOperationConfig)();
        const [database, storage] = await Promise.allSettled([
            (async () => {
                const [control] = await this.em.execute('select external_paused as "externalPaused",backup_paused as "backupPaused",revision,reason,updated_at as "updatedAt" from operation_control where id=\'default\'');
                if (!control)
                    throw new Error('operation_control_missing');
                const tasks = await this.em.execute('select * from background_task order by created_at desc,id desc limit 20 offset ?', [(page - 1) * 20]);
                const [counts] = await this.em.execute(`select count(*)::int as total,count(*) filter(where state in ('failed','uncertain'))::int as failures,
          max(finished_at) filter(where kind='backup' and result->>'integrityVerified'='true') as "lastVerifiedBackup",
          max(finished_at) filter(where kind='backup' and result->>'recoveryVerified'='true') as "lastRecovery" from background_task`);
                if (!counts)
                    throw new Error('operation_counts_missing');
                return { control, tasks: tasks.map(safeTask), ...counts };
            })(),
            (0, promises_1.statfs)((0, node_path_1.resolve)(process.env.MEDIA_DIRECTORY || './var/media')).then((stat) => ({
                availableBytes: stat.bavail * stat.bsize,
                totalBytes: stat.blocks * stat.bsize,
                low: stat.bavail * stat.bsize < 1024 ** 3 || stat.bavail / Math.max(1, stat.blocks) < 0.05,
            })),
        ]);
        const runtime = database.status === 'fulfilled' ? database.value : null;
        const stale = runtime &&
            !runtime.control.backupPaused &&
            config.backup.enabled &&
            (!runtime.lastVerifiedBackup ||
                Date.now() - new Date(runtime.lastVerifiedBackup).getTime() > config.backup.intervalMinutes * 60000 * 2);
        return {
            configured: (0, operation_config_1.operationConfigStatus)(config),
            databaseAvailable: !!runtime,
            runtime,
            storage: storage.status === 'fulfilled' ? storage.value : null,
            backupOverdue: !!stale,
            page,
            pageSize: 20,
            generatedAt: new Date().toISOString(),
        };
    }
    async retryTask(id, expectedState, expectedAttempts) {
        return this.em.transactional(async (em) => {
            const [control] = await em.execute("select * from operation_control where id='default' for update");
            if (!control)
                throw new common_1.ConflictException((0, i18n_1.msg)('operations.configUnavailable'));
            const [task] = await em.execute('select * from background_task where id=? for update', [id]);
            if (!task || task.state !== expectedState || task.attempts !== expectedAttempts)
                throw new common_1.ConflictException((0, i18n_1.msg)('operations.taskStateChanged'));
            if ((task.kind === 'mail' && control.external_paused) || (task.kind === 'backup' && control.backup_paused))
                throw new common_1.ConflictException((0, i18n_1.msg)('operations.channelPaused'));
            const result = await em.execute(`update background_task set state='queued',generation=?,max_attempts=attempts+3,available_at=now(),finished_at=null,error_code=null,lease_token=null,lease_until=null where id=? returning id,state`, [control.generation, id]);
            return result[0];
        });
    }
};
exports.OperationsService = OperationsService;
exports.OperationsService = OperationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager])
], OperationsService);
//# sourceMappingURL=operations.service.js.map