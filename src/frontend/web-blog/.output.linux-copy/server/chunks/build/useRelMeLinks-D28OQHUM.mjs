import { a0 as useSiteSettings, a5 as useHead } from '../virtual/entry.mjs';
import { c as isWebProfile } from './settings-BdavWLD5.mjs';

function useRelMeLinks() {
  const { settings } = useSiteSettings();
  useHead({ link: () => (settings.value.socials ?? []).filter((social) => isWebProfile(social.href)).map((social, index) => ({
    key: `rel-me-${index}`,
    rel: "me",
    href: social.href
  })) });
}

export { useRelMeLinks as u };
//# sourceMappingURL=useRelMeLinks-D28OQHUM.mjs.map
