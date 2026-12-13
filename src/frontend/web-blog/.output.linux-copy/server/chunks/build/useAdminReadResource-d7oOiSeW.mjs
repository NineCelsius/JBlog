import { e as currentTranslate, b as useCurrentUser, k as useRoute, f as useState } from '../virtual/entry.mjs';
import { shallowRef, ref, watch, onScopeDispose } from 'vue';

function useAdminReadResource(read, message) {
  currentTranslate();
  const auth = useCurrentUser(), route = useRoute();
  const context = useState("page-content-context", () => "");
  const data = shallowRef(null), pending = ref(false), error = ref("");
  let alive = true;
  function captureOwnership(includeRoute = true) {
    const actor = auth.currentUser.value?.id, ownedContext = context.value, path = route.fullPath;
    return () => alive && actor === auth.currentUser.value?.id && ownedContext === context.value && (!includeRoute || path === route.fullPath);
  }
  async function refresh() {
  }
  watch([() => auth.currentUser.value?.id, context], () => {
  }, { flush: "sync" });
  onScopeDispose(() => {
    alive = false;
  });
  return {
    data,
    pending,
    error,
    refresh,
    captureOwnership
  };
}

export { useAdminReadResource as u };
//# sourceMappingURL=useAdminReadResource-d7oOiSeW.mjs.map
