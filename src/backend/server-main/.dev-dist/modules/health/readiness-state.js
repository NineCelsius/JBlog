"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReadinessState = void 0;
const common_1 = require("@nestjs/common");
let ReadinessState = class ReadinessState {
    shuttingDown = false;
    listeners = new Map();
    get isShuttingDown() {
        return this.shuttingDown;
    }
    markShuttingDown() {
        this.shuttingDown = true;
    }
    watchSignals(signals = ['SIGTERM', 'SIGINT']) {
        for (const signal of signals) {
            if (this.listeners.has(signal))
                continue;
            const listener = () => this.markShuttingDown();
            this.listeners.set(signal, listener);
            process.once(signal, listener);
        }
    }
    onModuleDestroy() {
        this.markShuttingDown();
        for (const [signal, listener] of this.listeners)
            process.removeListener(signal, listener);
        this.listeners.clear();
    }
};
exports.ReadinessState = ReadinessState;
exports.ReadinessState = ReadinessState = __decorate([
    (0, common_1.Injectable)()
], ReadinessState);
//# sourceMappingURL=readiness-state.js.map