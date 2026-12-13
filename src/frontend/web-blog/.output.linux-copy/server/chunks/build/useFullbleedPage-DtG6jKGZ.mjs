import { f as useState } from '../virtual/entry.mjs';

function useFullbleedPage() {
  const isFullbleed = useState("page-fullbleed", () => false);
  function enable() {
    isFullbleed.value = true;
  }
  function disable() {
    isFullbleed.value = false;
  }
  return {
    isFullbleed,
    enable,
    disable
  };
}

export { useFullbleedPage as u };
//# sourceMappingURL=useFullbleedPage-DtG6jKGZ.mjs.map
