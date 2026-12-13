import { h as useRuntimeConfig } from '../virtual/entry.mjs';
import { ref } from 'vue';

function useApiLatency() {
  const pingMs = ref(null);
  String(useRuntimeConfig().public.apiBaseUrl ?? "");
  return { pingMs };
}

export { useApiLatency as u };
//# sourceMappingURL=useApiLatency-CU5mn2k7.mjs.map
