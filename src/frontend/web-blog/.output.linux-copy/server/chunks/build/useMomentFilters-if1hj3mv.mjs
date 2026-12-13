import { k as useRoute, c as useRouter } from '../virtual/entry.mjs';
import { computed } from 'vue';

function useMomentFilters() {
  const route = useRoute();
  const router = useRouter();
  function read(key) {
    const value = route.query[key];
    const first = Array.isArray(value) ? value[0] : value;
    return typeof first === "string" ? first.trim().slice(0, 200) : "";
  }
  function update(key, value, replace = false) {
    const inTopic = route.path.startsWith("/moments/topic/");
    const query = Object.fromEntries(Object.entries(route.path === "/moments" || inTopic ? route.query : {}).filter(([name]) => name !== key && (key === "page" || name !== "page")));
    if (inTopic && key !== "topic") query.topic = String(route.params.name ?? "");
    if (value) query[key] = value;
    return replace ? router.replace({
      path: "/moments",
      query
    }) : router.push({
      path: "/moments",
      query
    });
  }
  const selectedDate = computed({
    get: () => {
      const value = read("date");
      return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : null;
    },
    set: (value) => {
      update("date", value);
    }
  });
  const selectedTopic = computed({
    get: () => read("topic") || (route.path.startsWith("/moments/topic/") ? String(route.params.name ?? "") : null),
    set: (value) => {
      update("topic", value);
    }
  });
  const selectedLocation = computed({
    get: () => read("location").slice(0, 160) || null,
    set: (value) => {
      update("location", value);
    }
  });
  const searchKeyword = computed({
    get: () => read("q"),
    set: (value) => {
      update("q", value, true);
    }
  });
  function clearFilters() {
    const query = Object.fromEntries(Object.entries(route.query).filter(([key]) => ![
      "date",
      "topic",
      "q",
      "location",
      "page"
    ].includes(key)));
    return router.push({
      path: "/moments",
      query
    });
  }
  const page = computed(() => {
    const value = Number(read("page"));
    return Number.isInteger(value) && value > 0 ? Math.min(value, 1e4) : 1;
  });
  const filterQuery = computed(() => Object.fromEntries([
    ["q", searchKeyword.value],
    ["topic", selectedTopic.value ?? ""],
    ["date", selectedDate.value ?? ""],
    ["location", selectedLocation.value ?? ""],
    ["page", page.value > 1 ? String(page.value) : ""]
  ].filter(([, value]) => !!value)));
  function setPage(value, replace = false) {
    return update("page", value > 1 ? String(value) : null, replace);
  }
  return {
    selectedDate,
    selectedTopic,
    selectedLocation,
    searchKeyword,
    page,
    setPage,
    filterQuery,
    clearFilters
  };
}

export { useMomentFilters as u };
//# sourceMappingURL=useMomentFilters-if1hj3mv.mjs.map
