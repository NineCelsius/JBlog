import { f as useState } from '../virtual/entry.mjs';

function useFooterExpand() {
  return { isFooterExpanded: useState("footer-expanded", () => false) };
}

export { useFooterExpand as u };
//# sourceMappingURL=useFooterExpand-MpgqetSj.mjs.map
