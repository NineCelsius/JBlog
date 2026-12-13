import { e as currentTranslate } from '../virtual/entry.mjs';
import { ref, shallowRef, computed, watch } from 'vue';

function batchNounText(noun, count = 2) {
  return typeof noun === "function" ? noun(count) : noun;
}
function useAdminBatchSelection(items, options = {}) {
  const selectedIds = ref([]);
  const selectedSnapshots = shallowRef(/* @__PURE__ */ new Map());
  const limit = options.limit ?? Infinity;
  const selectedItems = computed(() => options.preserveAcrossPages ? selectedIds.value.flatMap((id) => {
    const item = selectedSnapshots.value.get(id);
    return item ? [item] : [];
  }) : items.value.filter((item) => selectedIds.value.includes(item.id)));
  const count = computed(() => selectedItems.value.length);
  const pageSelectedCount = computed(() => items.value.filter((item) => selectedIds.value.includes(item.id)).length);
  const allSelected = computed(() => items.value.length > 0 && pageSelectedCount.value === items.value.length);
  const partiallySelected = computed(() => pageSelectedCount.value > 0 && !allSelected.value);
  watch(items, (list) => {
    if (options.preserveAcrossPages) return;
    const present = new Set(list.map((item) => item.id));
    selectedIds.value = selectedIds.value.filter((id) => present.has(id));
  });
  function isSelected(id) {
    return selectedIds.value.includes(id);
  }
  function toggle(id, value = !isSelected(id)) {
    if (!value) {
      remove([id]);
      return true;
    }
    if (isSelected(id)) return true;
    if (selectedIds.value.length >= limit) return false;
    if (options.preserveAcrossPages) {
      const item = items.value.find((item2) => item2.id === id);
      if (!item) return false;
      selectedSnapshots.value = new Map(selectedSnapshots.value).set(id, { ...item });
    }
    selectedIds.value = [...selectedIds.value, id];
    return true;
  }
  function toggleAll(value = !allSelected.value) {
    if (!value) {
      if (options.preserveAcrossPages) remove(items.value.map((item) => item.id));
      else clear();
      return true;
    }
    const ids = [.../* @__PURE__ */ new Set([...options.preserveAcrossPages ? selectedIds.value : [], ...items.value.map((i) => i.id)])];
    if (ids.length > limit) return false;
    if (options.preserveAcrossPages) {
      const snapshots = new Map(selectedSnapshots.value);
      for (const item of items.value) if (!snapshots.has(item.id)) snapshots.set(item.id, { ...item });
      selectedSnapshots.value = snapshots;
    }
    selectedIds.value = ids;
    return true;
  }
  function replaceSelection(rows) {
    const snapshots = /* @__PURE__ */ new Map();
    for (const item of rows) if (!snapshots.has(item.id)) snapshots.set(item.id, { ...item });
    if (snapshots.size > limit) return false;
    selectedSnapshots.value = options.preserveAcrossPages ? snapshots : /* @__PURE__ */ new Map();
    selectedIds.value = [...snapshots.keys()];
    return true;
  }
  function remove(ids) {
    const removed = new Set(ids);
    selectedIds.value = selectedIds.value.filter((id) => !removed.has(id));
    const snapshots = new Map(selectedSnapshots.value);
    for (const id of removed) snapshots.delete(id);
    selectedSnapshots.value = snapshots;
  }
  function clear() {
    selectedIds.value = [];
    selectedSnapshots.value = /* @__PURE__ */ new Map();
  }
  return {
    selectedIds,
    selectedItems,
    count,
    allSelected,
    partiallySelected,
    isSelected,
    toggle,
    toggleAll,
    replaceSelection,
    remove,
    clear
  };
}
function describeBatchResult(result, done, noun, t = currentTranslate()) {
  const K = "admin-system.shared.batch.";
  const parts = result.successCount ? [t(`${K}done`, {
    done,
    count: result.successCount,
    noun: batchNounText(noun, result.successCount)
  })] : [];
  const missing = result.results.filter((item) => item.reason === "not_found").length;
  const conflict = result.results.filter((item) => item.reason === "conflict").length;
  if (missing) parts.push(t(`${K}missing`, { count: missing }));
  if (conflict) parts.push(t(`${K}conflict`, { count: conflict }));
  return parts.join(t(`${K}separator`)) || t(`${K}nothing`, { noun: batchNounText(noun) });
}

export { batchNounText as b, describeBatchResult as d, useAdminBatchSelection as u };
//# sourceMappingURL=useAdminBatchSelection-BOftDvE0.mjs.map
