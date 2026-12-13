var aboutSectionLabelKeys = {
  now: "misc.about.section.now",
  experience: "misc.about.section.experience",
  work: "misc.about.section.work",
  skill: "misc.about.section.skill",
  uses: "misc.about.section.uses",
  interest: "misc.about.section.interest",
  reading: "misc.about.section.reading"
};
var ABOUT_SECTION_KINDS = Object.keys(aboutSectionLabelKeys);
function aboutSectionLabel(kind, t) {
  return t(aboutSectionLabelKeys[kind]);
}
function emptyAbout() {
  return {
    visible: false,
    introduction: "",
    sections: []
  };
}
function publicSupport(support) {
  if (!support?.visible) return void 0;
  const methods = support.methods.filter((method) => method.label.trim() && (method.url || method.image));
  return methods.length ? {
    ...support,
    methods
  } : void 0;
}
function publicAbout(value) {
  const support = publicSupport(value?.support);
  if (!value?.visible) return {
    ...emptyAbout(),
    ...support ? { support } : {}
  };
  return {
    ...value,
    sections: value.sections.filter((section) => section.visible).map((section) => ({
      ...section,
      items: section.items.filter((item) => item.visible && item.title.trim())
    })).filter((section) => section.items.length),
    ...support ? { support } : { support: void 0 }
  };
}
var pick = (english, fallback) => english?.trim() || fallback;
function localizeItem(item) {
  if (!item.en) return item;
  return {
    ...item,
    title: pick(item.en.title, item.title),
    detail: pick(item.en.detail, item.detail),
    period: pick(item.en.period, item.period)
  };
}
function localizeAbout(value, locale) {
  if (!locale.startsWith("en")) return value;
  return {
    ...value,
    introduction: pick(value.en?.introduction, value.introduction),
    sections: value.sections.map((section) => ({
      ...section,
      items: section.items.map(localizeItem)
    })),
    ...value.support ? { support: {
      ...value.support,
      message: pick(value.support.messageEn, value.support.message)
    } } : {}
  };
}
function introductionSummary(introduction) {
  const plain = introduction.replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_`#>~]/g, "").replace(/\s+/g, " ").trim();
  const sentence = plain.match(/^.+?(?:[。！？]|[.!?](?=\s|$))/)?.[0] ?? plain;
  return sentence.length > 160 ? `${sentence.slice(0, 159)}\u2026` : sentence;
}
function isWebProfile(href) {
  return /^https?:\/\//i.test(href);
}

export { ABOUT_SECTION_KINDS as A, aboutSectionLabelKeys as a, aboutSectionLabel as b, isWebProfile as c, emptyAbout as e, introductionSummary as i, localizeAbout as l, publicAbout as p };
//# sourceMappingURL=settings-BdavWLD5.mjs.map
