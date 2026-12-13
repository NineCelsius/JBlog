import { f as useState, h as useRuntimeConfig } from '../virtual/entry.mjs';
import { computed } from 'vue';

var QQ_EMAIL_RE = /^(\d+)@qq\.com$/i;
function readIdentity() {
  return null;
}
function generateGuestId() {
  return `guest-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function resolveGuestAvatar(identity, qqAvatar = true) {
  if (!identity) return "";
  if (identity.avatarUrl) return identity.avatarUrl;
  if (qqAvatar && identity.email) {
    const match = identity.email.match(QQ_EMAIL_RE);
    if (match) return `https://q1.qlogo.cn/g?b=qq&nk=${match[1]}&s=100`;
  }
  return "";
}
function isQQEmail(email) {
  return QQ_EMAIL_RE.test(email);
}
function useQQAvatarEnabled() {
  return useRuntimeConfig().public.qqAvatarEnabled !== false;
}
function useGuestIdentity() {
  const guestIdentity = useState("guest-identity", () => readIdentity());
  const hasIdentity = computed(() => guestIdentity.value !== null);
  function setIdentity(data) {
    const identity = {
      id: data.id || guestIdentity.value?.id || generateGuestId(),
      nickname: data.nickname,
      bio: data.bio,
      website: data.website,
      email: data.email,
      avatarUrl: data.avatarUrl
    };
    guestIdentity.value = identity;
  }
  function clearIdentity() {
    guestIdentity.value = null;
  }
  const qqAvatar = useQQAvatarEnabled();
  function resolveAvatar() {
    return resolveGuestAvatar(guestIdentity.value, qqAvatar);
  }
  return {
    guestIdentity,
    hasIdentity,
    setIdentity,
    clearIdentity,
    resolveAvatar
  };
}

export { useQQAvatarEnabled as a, isQQEmail as i, resolveGuestAvatar as r, useGuestIdentity as u };
//# sourceMappingURL=useGuestIdentity-6neTds_8.mjs.map
