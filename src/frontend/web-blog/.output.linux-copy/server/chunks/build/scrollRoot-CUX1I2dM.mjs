function resolveScrollRoot(element) {
  for (let node = element; node && node !== (void 0).body; node = node.parentElement) if (/(auto|scroll)/.test(getComputedStyle(node).overflowY) && node.scrollHeight > node.clientHeight + 1) return node;
  return null;
}
var scrolling = /* @__PURE__ */ new Map();
function stopRootScroll(root) {
  scrolling.get(root ?? void 0)?.interrupt();
}
function scrollToRoot(root, top, smooth = true) {
  const target = root ?? void 0;
  stopRootScroll(root);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!smooth || reduced) {
    target.scrollTo({
      top,
      behavior: "instant"
    });
    return;
  }
  let active = true;
  const events = root ?? void 0;
  const cleanup = () => {
    if (!active) return;
    active = false;
    clearTimeout(timer);
    events.removeEventListener("wheel", interrupt, true);
    events.removeEventListener("touchstart", interrupt, true);
    (void 0).removeEventListener("pointerdown", interrupt, true);
    (void 0).removeEventListener("keydown", interrupt, true);
    events.removeEventListener("scrollend", onScrollEnd);
    if (scrolling.get(target) === task) scrolling.delete(target);
  };
  const interrupt = () => {
    if (!active) return;
    target.scrollTo({
      top: root?.scrollTop ?? (void 0).scrollY,
      behavior: "instant"
    });
    cleanup();
  };
  const onScrollEnd = () => {
    const maximum = root ? root.scrollHeight - root.clientHeight : (void 0).documentElement.scrollHeight - innerHeight;
    if (Math.abs((root?.scrollTop ?? scrollY) - Math.max(0, Math.min(top, maximum))) <= 1) cleanup();
  };
  const task = {
    interrupt,
    complete: () => {
      if (!active) return;
      target.scrollTo({
        top,
        behavior: "instant"
      });
      cleanup();
    }
  };
  const timer = setTimeout(cleanup, 2e3);
  scrolling.set(target, task);
  events.addEventListener("wheel", interrupt, {
    capture: true,
    passive: true
  });
  events.addEventListener("touchstart", interrupt, {
    capture: true,
    passive: true
  });
  (void 0).addEventListener("pointerdown", interrupt, {
    capture: true,
    passive: true
  });
  (void 0).addEventListener("keydown", interrupt, true);
  events.addEventListener("scrollend", onScrollEnd);
  target.scrollTo({
    top,
    behavior: "smooth"
  });
  return interrupt;
}
function articleScrollOffset(element) {
  const header = element.closest(".article-page")?.querySelector(".article-sticky-header");
  return header && getComputedStyle(header).position === "sticky" ? header.getBoundingClientRect().height + 12 : 12;
}

export { articleScrollOffset as a, resolveScrollRoot as r, scrollToRoot as s };
//# sourceMappingURL=scrollRoot-CUX1I2dM.mjs.map
