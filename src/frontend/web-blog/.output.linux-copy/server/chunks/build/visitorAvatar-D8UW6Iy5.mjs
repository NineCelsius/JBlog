var PALETTE = [
  "#2563eb",
  "#0d9488",
  "#d97706",
  "#db2777",
  "#7c3aed",
  "#059669",
  "#ea580c",
  "#0891b2",
  "#9333ea",
  "#be123c",
  "#4f46e5",
  "#65a30d"
];
function avatarInitial(name) {
  const trimmed = name.trim();
  return ([...trimmed].find((char) => /[\p{L}\p{N}]/u.test(char)) ?? trimmed[0] ?? "?").toUpperCase();
}
function visitorAvatar(name) {
  let hash = 0;
  for (const char of name) hash = hash * 31 + (char.codePointAt(0) ?? 0) >>> 0;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="32" fill="${PALETTE[hash % PALETTE.length]}"/><text x="32" y="32" dy=".35em" text-anchor="middle" font-family="system-ui,sans-serif" font-size="28" font-weight="600" fill="#fff">${avatarInitial(name).replace(/[<>&"]/g, "")}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
function displayAvatar(avatar, name, isOwner = false) {
  if (isOwner) return avatar || "/avatar.svg";
  return avatar && avatar !== "/avatar.svg" ? avatar : visitorAvatar(name);
}

export { displayAvatar as d };
//# sourceMappingURL=visitorAvatar-D8UW6Iy5.mjs.map
