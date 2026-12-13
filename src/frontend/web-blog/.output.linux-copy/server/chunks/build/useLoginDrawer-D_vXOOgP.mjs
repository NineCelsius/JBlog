import { f as useState } from '../virtual/entry.mjs';
import { computed } from 'vue';
import { useMediaQuery } from '@vueuse/core';

function useLoginDrawer() {
  const isOpen = useState("login-drawer-open", () => false);
  const currentView = useState("login-drawer-view", () => "login");
  const modalRequested = useState("login-drawer-prefer-modal", () => false);
  const compact = useMediaQuery("(max-width: 1023px)");
  const preferModal = computed(() => modalRequested.value || compact.value);
  const validViews = [
    "login",
    "register",
    "forgot"
  ];
  function open(view = "login", modal = false) {
    currentView.value = validViews.includes(view) ? view : "login";
    modalRequested.value = modal;
    isOpen.value = true;
  }
  function close() {
    isOpen.value = false;
  }
  function switchView(view) {
    currentView.value = view;
  }
  function toggle(view = "login") {
    if (isOpen.value) close();
    else open(view, false);
  }
  return {
    isOpen,
    currentView,
    preferModal,
    open,
    close,
    switchView,
    toggle
  };
}

export { useLoginDrawer as u };
//# sourceMappingURL=useLoginDrawer-D_vXOOgP.mjs.map
