"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withoutExternalNotifications = withoutExternalNotifications;
exports.withoutOwnerEvents = withoutOwnerEvents;
exports.recordOwnerEvent = recordOwnerEvent;
const node_crypto_1 = require("node:crypto");
const node_async_hooks_1 = require("node:async_hooks");
const deliveryContext = new node_async_hooks_1.AsyncLocalStorage();
function withoutExternalNotifications(work) {
    return deliveryContext.run({ record: true, deliver: false }, work);
}
function withoutOwnerEvents(work) {
    return deliveryContext.run({ record: false, deliver: false }, work);
}
async function recordOwnerEvent(em, kind, sourceId, reason, suffix = '') {
    if (deliveryContext.getStore()?.record === false)
        return;
    const eventKey = `${kind}:${sourceId}${suffix ? ':' + suffix : ''}`;
    const [event] = await em.execute('insert into owner_notification (id,event_key,kind,source_id,reason,created_at) values (?,?,?,?,?,now()) on conflict (event_key) do nothing returning id', [(0, node_crypto_1.randomUUID)(), eventKey, kind, String(sourceId), reason]);
    if (!event)
        return;
    if (kind === 'task' && reason !== 'backup_failed')
        return;
    await em.execute(`insert into background_task (id,dedupe_key,kind,state,generation,payload,available_at,created_at)
    select ?,?,'mail',case when external_paused or ?=false then 'paused' else 'queued' end,generation,?::jsonb,now(),now()
    from operation_control where id='default' on conflict (dedupe_key) do nothing`, [
        (0, node_crypto_1.randomUUID)(),
        `mail:${eventKey}`,
        process.env.NOTIFICATION_EMAIL_ENABLED === 'true' && deliveryContext.getStore()?.deliver !== false,
        JSON.stringify({ notificationId: event.id }),
    ]);
}
//# sourceMappingURL=owner-events.js.map