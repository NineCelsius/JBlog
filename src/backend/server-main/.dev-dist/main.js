"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const nestjs_pino_1 = require("nestjs-pino");
const app_module_1 = require("./app.module");
const bootstrap_1 = require("./bootstrap");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, { bufferLogs: true });
    app.useLogger(app.get(nestjs_pino_1.Logger));
    (0, bootstrap_1.configureApplication)(app);
    const port = Number(process.env.PORT ?? 3457);
    await app.listen(port);
}
bootstrap().catch((error) => (0, bootstrap_1.reportBootstrapFailure)(error));
//# sourceMappingURL=main.js.map