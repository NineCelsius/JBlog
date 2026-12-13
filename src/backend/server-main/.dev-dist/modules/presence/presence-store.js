"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PresenceStore = exports.PRESENCE_CAPACITY = exports.VIEW_DEDUPE_MS = exports.OWNER_ONLINE_WINDOW_MS = exports.ONLINE_WINDOW_MS = void 0;
exports.ONLINE_WINDOW_MS = 90_000;
exports.OWNER_ONLINE_WINDOW_MS = 120_000;
exports.VIEW_DEDUPE_MS = 30 * 60_000;
exports.PRESENCE_CAPACITY = 100_000;
class ExpiringSet {
    windowMs;
    capacity;
    entries = new Map();
    constructor(windowMs, capacity) {
        this.windowMs = windowMs;
        this.capacity = capacity;
    }
    get size() {
        return this.entries.size;
    }
    prune(now) {
        for (const [key, at] of this.entries) {
            if (now - at < this.windowMs)
                break;
            this.entries.delete(key);
        }
    }
    touch(key, now, refresh) {
        this.prune(now);
        const previous = this.entries.get(key);
        if (previous !== undefined) {
            if (refresh) {
                this.entries.delete(key);
                this.entries.set(key, now);
            }
            return false;
        }
        if (this.entries.size >= this.capacity)
            return false;
        this.entries.set(key, now);
        return true;
    }
}
class SessionTable {
    windowMs;
    capacity;
    entries = new Map();
    constructor(windowMs, capacity) {
        this.windowMs = windowMs;
        this.capacity = capacity;
    }
    get size() {
        return this.entries.size;
    }
    prune(now) {
        for (const [key, entry] of this.entries) {
            if (now - entry.at < this.windowMs)
                break;
            this.entries.delete(key);
        }
    }
    touch(key, path, now) {
        this.prune(now);
        const existed = this.entries.delete(key);
        if (!existed && this.entries.size >= this.capacity)
            return;
        this.entries.set(key, { at: now, path });
    }
    remove(key) {
        this.entries.delete(key);
    }
    countPath(path, now) {
        this.prune(now);
        let count = 0;
        for (const entry of this.entries.values())
            if (entry.path === path)
                count += 1;
        return count;
    }
}
class PresenceStore {
    sessions;
    views;
    ownerSeenAt = null;
    constructor(capacity = exports.PRESENCE_CAPACITY) {
        this.sessions = new SessionTable(exports.ONLINE_WINDOW_MS, capacity);
        this.views = new ExpiringSet(exports.VIEW_DEDUPE_MS, capacity);
    }
    heartbeat(session, path, now) {
        this.sessions.touch(session, path, now);
    }
    leave(session) {
        this.sessions.remove(session);
    }
    readers(path, now) {
        return this.sessions.countPath(path, now);
    }
    online(now) {
        this.sessions.prune(now);
        return this.sessions.size;
    }
    claimView(visitorHash, path, now) {
        return this.views.touch(`${visitorHash}\n${path}`, now, false);
    }
    ownerHeartbeat(now) {
        this.ownerSeenAt = now;
    }
    ownerLastSeen() {
        return this.ownerSeenAt;
    }
    ownerOnline(now) {
        return this.ownerSeenAt !== null && now - this.ownerSeenAt < exports.OWNER_ONLINE_WINDOW_MS;
    }
}
exports.PresenceStore = PresenceStore;
//# sourceMappingURL=presence-store.js.map