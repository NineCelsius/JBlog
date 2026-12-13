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
exports.LocalMediaStorage = exports.MediaStorage = exports.MEDIA_VARIANT_DIRECTORY = void 0;
exports.mediaVariantName = mediaVariantName;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const promises_1 = require("node:fs/promises");
const node_path_1 = require("node:path");
const node_crypto_1 = require("node:crypto");
const MEDIA_KEY = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.webp$/;
const VARIANT_NAME = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}-w[1-9][0-9]{2,3}-[0-9a-f]{16}\.webp$/;
exports.MEDIA_VARIANT_DIRECTORY = '.media-variants';
function mediaVariantName(id, width, sha256) {
    return `${id}-w${width}-${sha256.slice(0, 16)}.webp`;
}
class MediaStorage {
    async probe() {
        const key = `${(0, node_crypto_1.randomUUID)()}.webp`;
        const sample = Buffer.from('tixxin-storage-probe');
        let created = false;
        const result = { readable: false, writable: false, cleaned: true };
        try {
            await this.put(key, sample);
            created = true;
            result.writable = true;
            result.readable = (await this.get(key)).equals(sample);
        }
        catch {
        }
        finally {
            if (created) {
                try {
                    await this.remove(key);
                }
                catch {
                    result.cleaned = false;
                }
            }
        }
        return result;
    }
}
exports.MediaStorage = MediaStorage;
let LocalMediaStorage = class LocalMediaStorage extends MediaStorage {
    root;
    variants;
    constructor(config) {
        super();
        const configured = config.get('MEDIA_DIRECTORY');
        if (config.get('NODE_ENV') === 'test' && !configured)
            throw new Error('测试媒体必须使用独立目录');
        this.root = (0, node_path_1.resolve)(configured || './var/media');
        this.variants = (0, node_path_1.resolve)(this.root, exports.MEDIA_VARIANT_DIRECTORY);
    }
    path(key) {
        if (!MEDIA_KEY.test(key))
            throw new Error('非法媒体资源键');
        const path = (0, node_path_1.resolve)(this.root, key);
        if ((0, node_path_1.dirname)(path) !== this.root)
            throw new Error('媒体路径越界');
        return path;
    }
    variantPath(name) {
        if (!VARIANT_NAME.test(name))
            throw new Error('非法媒体变体名');
        const path = (0, node_path_1.resolve)(this.variants, name);
        if ((0, node_path_1.dirname)(path) !== this.variants)
            throw new Error('媒体变体路径越界');
        return path;
    }
    async put(key, content) {
        const path = this.path(key);
        await (0, promises_1.mkdir)(this.root, { recursive: true });
        const file = await (0, promises_1.open)(path, 'wx', 0o600);
        try {
            await file.writeFile(content);
        }
        catch (error) {
            await file.close();
            await (0, promises_1.unlink)(path).catch(() => undefined);
            throw error;
        }
        await file.close();
    }
    get(key) {
        return (0, promises_1.readFile)(this.path(key));
    }
    async assertReadable(key) {
        const file = await (0, promises_1.open)(this.path(key), 'r');
        try {
            if (!(await file.stat()).isFile())
                throw new Error('媒体资源不是普通文件');
        }
        finally {
            await file.close();
        }
    }
    async readIfExists(key) {
        try {
            return await this.get(key);
        }
        catch (error) {
            if (error.code === 'ENOENT')
                return null;
            throw error;
        }
    }
    async remove(key) {
        await (0, promises_1.unlink)(this.path(key));
        await this.removeVariants(key).catch(() => undefined);
    }
    async readVariant(name) {
        try {
            return await (0, promises_1.readFile)(this.variantPath(name));
        }
        catch (error) {
            if (error.code === 'ENOENT')
                return null;
            throw error;
        }
    }
    async writeVariant(name, content) {
        const path = this.variantPath(name);
        await (0, promises_1.mkdir)(this.variants, { recursive: true, mode: 0o700 });
        const temporary = `${path}.${(0, node_crypto_1.randomUUID)()}.tmp`;
        const file = await (0, promises_1.open)(temporary, 'wx', 0o600);
        try {
            await file.writeFile(content);
            await file.close();
            await (0, promises_1.rename)(temporary, path);
        }
        catch (error) {
            await file.close().catch(() => undefined);
            await (0, promises_1.unlink)(temporary).catch(() => undefined);
            throw error;
        }
    }
    async removeVariants(key) {
        const prefix = `${this.path(key).slice(this.root.length + 1, -5)}-`;
        let names;
        try {
            names = await (0, promises_1.readdir)(this.variants);
        }
        catch (error) {
            if (error.code === 'ENOENT')
                return 0;
            throw error;
        }
        let removed = 0;
        for (const name of names) {
            if (!name.startsWith(prefix))
                continue;
            const path = (0, node_path_1.resolve)(this.variants, name);
            if ((0, node_path_1.dirname)(path) !== this.variants)
                continue;
            try {
                await (0, promises_1.unlink)(path);
                removed++;
            }
            catch (error) {
                if (error.code !== 'ENOENT')
                    throw error;
            }
        }
        return removed;
    }
};
exports.LocalMediaStorage = LocalMediaStorage;
exports.LocalMediaStorage = LocalMediaStorage = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], LocalMediaStorage);
//# sourceMappingURL=media-storage.js.map