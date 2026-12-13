import { P as PageRequestCancellation } from '../virtual/entry.mjs';
import { onScopeDispose } from 'vue';

function usePageRequestScope() {
  const controller = new AbortController();
  onScopeDispose(() => controller.abort());
  return {
    signal: controller.signal,
    assertActive() {
      if (controller.signal.aborted) throw new PageRequestCancellation();
    }
  };
}

export { usePageRequestScope as u };
//# sourceMappingURL=usePageRequestScope-CR0pXGSn.mjs.map
