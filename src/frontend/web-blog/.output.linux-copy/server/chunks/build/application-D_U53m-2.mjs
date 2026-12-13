import { h as useRuntimeConfig, i as useAdminApi, f as useState, e as currentTranslate, $ as $fetch } from '../virtual/entry.mjs';
import { l as linkRequestFailure } from './useLinkRepository-CDa85Vfc.mjs';

function useLinkApplicationRepository() {
  const base = String(useRuntimeConfig().public.apiBaseUrl).replace(/\/$/, ""), admin = useAdminApi(), contentContext = useState("page-content-context", () => ""), t = currentTranslate();
  async function apply(body) {
    try {
      const result = await $fetch(base + "/links/applications", {
        method: "POST",
        body: {
          ...body,
          contact: body.contact || null
        },
        headers: contentContext.value ? { "X-Content-Context": contentContext.value } : {},
        timeout: 1e4,
        retry: 0
      });
      if (result.code !== 0) throw new Error(t("interaction.links.requestIncomplete"));
      return result.data;
    } catch (cause) {
      throw linkRequestFailure(cause, t);
    }
  }
  async function manage(path, options) {
    try {
      return await admin(path, options);
    } catch (cause) {
      throw linkRequestFailure(cause, t);
    }
  }
  return {
    apply,
    list: (query) => manage("/admin/links/applications", { query: { ...query } }),
    approve: (id) => manage(`/admin/links/applications/${id}/approve`, { method: "POST" }),
    reject: (id) => manage(`/admin/links/applications/${id}/reject`, { method: "POST" })
  };
}
var linkApplicationLimits = {
  name: 80,
  url: 2048,
  description: 300,
  contact: 200,
  message: 1e3
};
function emptyLinkApplication() {
  return {
    name: "",
    url: "",
    description: "",
    contact: "",
    message: ""
  };
}
function trimLinkApplication(input) {
  return {
    name: input.name.trim(),
    url: input.url.trim(),
    description: input.description.trim(),
    contact: input.contact.trim(),
    message: input.message.trim()
  };
}
function linkApplicationValid(input) {
  const value = trimLinkApplication(input);
  return value.name.length > 0 && /^https?:\/\/[^\s/\\]+\S*$/i.test(value.url) && Object.keys(linkApplicationLimits).every((field) => value[field].length <= linkApplicationLimits[field]);
}
var linkApplicationFilters = [
  "pending",
  "handled",
  "all"
];
function linkApplicationFilter(value) {
  return linkApplicationFilters.includes(value) ? value : "pending";
}
function linkApplicationPage(value) {
  const page = Number(value);
  return Number.isSafeInteger(page) && page >= 1 && page <= 1e4 ? page : 1;
}

export { linkApplicationFilter as a, linkApplicationLimits as b, linkApplicationValid as c, emptyLinkApplication as e, linkApplicationPage as l, trimLinkApplication as t, useLinkApplicationRepository as u };
//# sourceMappingURL=application-D_U53m-2.mjs.map
