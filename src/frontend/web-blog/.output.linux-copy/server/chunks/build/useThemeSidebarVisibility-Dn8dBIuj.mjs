import { k as useRoute, G as useLayoutTheme } from '../virtual/entry.mjs';
import { computed } from 'vue';
import { useMediaQuery } from '@vueuse/core';

function useThemeSidebarVisibility() {
  const route = useRoute();
  const { activeTheme } = useLayoutTheme();
  const capabilities = computed(() => activeTheme.value.capabilities);
  const sidebarBreakpoint = computed(() => capabilities.value.rightSidebarBreakpoint);
  const wideEnoughForSidebar = useMediaQuery(computed(() => `(min-width: ${sidebarBreakpoint.value ?? 0}px)`));
  const wideEnoughForChat = useMediaQuery("(min-width: 1024px)");
  return {
    rightSidebarVisible: computed(() => capabilities.value.rightSidebar && (sidebarBreakpoint.value === void 0 || wideEnoughForSidebar.value) && route.meta.rightSidebar !== false),
    chatLayoutEnabled: computed(() => capabilities.value.guestbookChat === true && wideEnoughForChat.value),
    momentInfoSidebar: computed(() => capabilities.value.momentInfoPlacement)
  };
}

export { useThemeSidebarVisibility as u };
//# sourceMappingURL=useThemeSidebarVisibility-Dn8dBIuj.mjs.map
