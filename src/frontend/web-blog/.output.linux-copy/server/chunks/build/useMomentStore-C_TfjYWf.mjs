import { d as useNuxtApp, f as useState, n as invalidatePublicReads } from '../virtual/entry.mjs';

function useMomentStore() {
  const app = useNuxtApp();
  const entries = useState("moment-public-items", () => /* @__PURE__ */ Object.create(null));
  const versions = useState("moment-item-versions", () => /* @__PURE__ */ Object.create(null));
  const clock = useState("moment-item-clock", () => 0);
  const generation = useState("moment-collection-generation", () => 0);
  const personalized = useState("moment-personalized-items", () => /* @__PURE__ */ Object.create(null));
  function accept(items, started = clock.value, requestedGeneration = generation.value) {
    if (requestedGeneration !== generation.value) return;
    for (const item of items) if ((versions.value[item.id] ?? 0) <= started) entries.value[item.id] = item;
  }
  function patch(id, value) {
    versions.value[id] = ++clock.value;
    if (entries.value[id]) entries.value[id] = {
      ...entries.value[id],
      ...value
    };
  }
  function forget(id) {
    versions.value[id] = ++clock.value;
    Reflect.deleteProperty(entries.value, id);
    invalidatePublicReads(app, ["moment-feed"]);
  }
  function invalidate() {
    invalidatePublicReads(app, ["moment-feed"]);
  }
  function markPersonalized(ids, expectedGeneration) {
    if (generation.value !== expectedGeneration) return;
    for (const id of ids) if (entries.value[id]) personalized.value[id] = true;
  }
  return {
    entries,
    clock,
    generation,
    accept,
    patch,
    forget,
    invalidate,
    personalized,
    markPersonalized
  };
}

export { useMomentStore as u };
//# sourceMappingURL=useMomentStore-C_TfjYWf.mjs.map
