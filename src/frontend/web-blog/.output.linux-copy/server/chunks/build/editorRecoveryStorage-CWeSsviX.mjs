function editorRecoveryKey(prefix, context) {
  return `${prefix}:${encodeURIComponent(context)}`;
}
function readEditorRecoveries(storage, prefix, context, parse) {
  let migrationIssue = false;
  const legacyRaw = storage.getItem(prefix), legacy = parse(legacyRaw);
  if (legacyRaw && legacy) try {
    const base = editorRecoveryKey(prefix, legacy.context);
    let destination = base, index = 0;
    while (storage.getItem(destination) !== null && storage.getItem(destination) !== legacyRaw) destination = `${base}:preserved:${++index}`;
    if (storage.getItem(destination) !== legacyRaw) storage.setItem(destination, legacyRaw);
    if (storage.getItem(destination) === legacyRaw) storage.removeItem(prefix);
    else migrationIssue = true;
  } catch {
    migrationIssue = true;
  }
  else if (legacyRaw) migrationIssue = true;
  const currentKey = editorRecoveryKey(prefix, context);
  const keys = Object.keys(storage).filter((key) => key === prefix || key.startsWith(`${prefix}:`));
  const copies = [];
  const seen = /* @__PURE__ */ new Set();
  for (const key of keys.sort((a, b) => Number(b === currentKey) - Number(a === currentKey))) {
    const raw = storage.getItem(key), value = parse(raw);
    if (!raw || !value || seen.has(raw)) continue;
    seen.add(raw);
    copies.push({
      key,
      value
    });
  }
  const current = copies.find((copy) => copy.key === currentKey && copy.value.context === context) ?? copies.find((copy) => copy.key === prefix && copy.value.context === context) ?? null;
  return {
    current,
    previous: copies.filter((copy) => copy !== current),
    migrationIssue
  };
}

export { editorRecoveryKey as e, readEditorRecoveries as r };
//# sourceMappingURL=editorRecoveryStorage-CWeSsviX.mjs.map
