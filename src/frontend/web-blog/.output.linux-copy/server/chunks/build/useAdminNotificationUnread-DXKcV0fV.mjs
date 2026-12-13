import { f as useState, b as useCurrentUser, i as useAdminApi } from '../virtual/entry.mjs';

function useAdminNotificationUnread() {
  const unread = useState("admin-notification-unread", () => null);
  const loadedAt = useState("admin-notification-unread-at", () => 0);
  useCurrentUser();
  useAdminApi();
  async function refresh(force = true) {
  }
  function set(value) {
    unread.value = Math.max(0, value);
    loadedAt.value = Date.now();
  }
  return {
    unread,
    refresh,
    set
  };
}

export { useAdminNotificationUnread as u };
//# sourceMappingURL=useAdminNotificationUnread-DXKcV0fV.mjs.map
