"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cleanWorkerBackups = cleanWorkerBackups;
exports.performWorkerBackup = performWorkerBackup;
const promises_1 = require("node:fs/promises");
const node_path_1 = require("node:path");
const node_url_1 = require("node:url");
const scripts = (0, node_path_1.resolve)(__dirname, '../../../scripts');
async function cleanWorkerBackups(directory, ownerId, retentionDays, now = Date.now()) {
    const root = await (0, promises_1.realpath)(directory);
    let removed = 0;
    for (const name of await (0, promises_1.readdir)(root)) {
        if (!/^backup-[a-f0-9-]{36}-[1-9][0-9]*$/.test(name))
            continue;
        const target = (0, node_path_1.resolve)(root, name);
        if (!target.startsWith(root + node_path_1.sep))
            continue;
        try {
            const stat = await (0, promises_1.lstat)(target);
            if (!stat.isDirectory() || stat.isSymbolicLink() || (await (0, promises_1.realpath)(target)) !== target)
                continue;
            const markerPath = (0, node_path_1.join)(target, 'worker-owner.json');
            if ((await (0, promises_1.lstat)(markerPath)).isSymbolicLink())
                continue;
            const marker = JSON.parse(await (0, promises_1.readFile)(markerPath, 'utf8'));
            if (marker.format !== 'tixxin-worker-backup' ||
                marker.version !== 1 ||
                marker.ownerId !== ownerId ||
                !name.startsWith(`backup-${marker.taskId}-`))
                continue;
            const age = now - Date.parse(marker.createdAt);
            if (!Number.isFinite(age) || age < retentionDays * 86400_000)
                continue;
            const children = await (0, promises_1.readdir)(target, { recursive: true, withFileTypes: true });
            if (children.some((entry) => entry.isSymbolicLink()))
                continue;
            await (0, promises_1.rm)(target, { recursive: true });
            removed++;
        }
        catch {
        }
    }
    return removed;
}
async function performWorkerBackup(config, taskId, attempt) {
    await (0, promises_1.mkdir)(config.backup.directory, { recursive: true, mode: 0o700 });
    const root = await (0, promises_1.realpath)(config.backup.directory);
    if ((await (0, promises_1.lstat)(config.backup.directory)).isSymbolicLink())
        throw new Error('备份根目录不能是符号链接');
    const output = (0, node_path_1.resolve)(root, `backup-${taskId}-${attempt}`);
    if (!output.startsWith(root + node_path_1.sep))
        throw new Error('备份目录越界');
    try {
        await (0, promises_1.access)(output);
        throw Object.assign(new Error('本次备份目录已存在'), { operationCode: 'backup_destination_exists' });
    }
    catch (error) {
        if (error.code !== 'ENOENT')
            throw error;
    }
    const { createFullBackup, verifyFullBackup } = await import((0, node_url_1.pathToFileURL)((0, node_path_1.join)(scripts, 'full-backup.mjs')).href);
    let result;
    try {
        result = await createFullBackup({ output, mode: config.backup.mode, container: config.backup.container });
    }
    finally {
        try {
            if ((await (0, promises_1.realpath)(output)) === output && !(await (0, promises_1.lstat)(output)).isSymbolicLink()) {
                const marker = {
                    format: 'tixxin-worker-backup',
                    version: 1,
                    ownerId: config.backup.ownerId,
                    taskId,
                    createdAt: new Date().toISOString(),
                };
                await (0, promises_1.writeFile)((0, node_path_1.join)(output, 'worker-owner.json'), JSON.stringify(marker), { flag: 'wx', mode: 0o600 });
            }
        }
        catch {
        }
    }
    await verifyFullBackup(output);
    let transfer = { configured: false, verified: false };
    if (config.backup.transferUrl) {
        try {
            const { transferBackup } = await import((0, node_url_1.pathToFileURL)((0, node_path_1.join)(scripts, 'backup-transfer.mjs')).href);
            transfer = {
                configured: true,
                ...(await transferBackup(output, {
                    url: config.backup.transferUrl,
                    token: config.backup.transferToken,
                    ownerId: config.backup.ownerId,
                    taskId: `${taskId}-${attempt}`,
                })),
            };
        }
        catch {
            throw Object.assign(new Error('备份传输未通过校验'), {
                operationCode: 'backup_transfer_failed',
                operationResult: {
                    generated: true,
                    integrityVerified: true,
                    transfer: { configured: true, verified: false },
                    backupId: `${taskId}-${attempt}`,
                },
            });
        }
    }
    const removed = await cleanWorkerBackups(root, config.backup.ownerId, config.backup.retentionDays);
    return {
        generated: true,
        integrityVerified: true,
        manifestVersion: result.manifest.version,
        databaseBytes: result.manifest.database.bytes,
        mediaFiles: result.manifest.media.length,
        snapshotAt: result.manifest.snapshotAt,
        transfer,
        retainedCleanupCount: removed,
        backupId: `${taskId}-${attempt}`,
    };
}
//# sourceMappingURL=worker-backup.js.map