"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lockTaxonomy = lockTaxonomy;
async function lockTaxonomy(em) {
    await em.execute('select pg_advisory_xact_lock(742911)');
}
//# sourceMappingURL=taxonomy-lock.js.map