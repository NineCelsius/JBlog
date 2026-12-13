import { d as useNuxtApp } from '../virtual/entry.mjs';

function useFlashRepository() {
  const { $flashRepo } = useNuxtApp();
  if (!$flashRepo) throw new Error("flashRepo \u672A\u6CE8\u5165\uFF0C\u8BF7\u68C0\u67E5 plugins/repositories.ts \u662F\u5426\u542F\u7528");
  return $flashRepo;
}

export { useFlashRepository as u };
//# sourceMappingURL=useFlashRepository-BuOn7jTu.mjs.map
