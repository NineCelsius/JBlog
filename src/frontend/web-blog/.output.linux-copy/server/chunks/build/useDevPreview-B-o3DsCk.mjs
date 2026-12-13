import { J as useStaticSite, $ as $fetch, k as useRoute } from '../virtual/entry.mjs';

function useSetupStatus() {
  const staticSite = useStaticSite();
  return async function fetchSetupStatus() {
    if (staticSite) return false;
    return (await $fetch("/api/v1/setup/status", {
      retry: 0,
      timeout: 1e4
    })).data?.needsSetup === true;
  };
}
function useDevPreview() {
  useRoute();
  return (name) => false;
}

export { useDevPreview as a, useSetupStatus as u };
//# sourceMappingURL=useDevPreview-B-o3DsCk.mjs.map
