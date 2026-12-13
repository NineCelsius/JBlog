import { ref, computed } from 'vue';

function createDirtyTracker(form) {
  const baseline = ref(JSON.stringify(form));
  const dirty = computed(() => JSON.stringify(form) !== baseline.value);
  const markClean = (value = form) => {
    baseline.value = JSON.stringify(value);
  };
  return {
    baseline,
    dirty,
    markClean
  };
}
function requestStatusCode(cause) {
  return cause.statusCode;
}
async function readLatestQuietly(read, apply) {
  try {
    apply(await read());
  } catch {
  }
}

export { readLatestQuietly as a, createDirtyTracker as c, requestStatusCode as r };
//# sourceMappingURL=editorState-BhRwmybS.mjs.map
