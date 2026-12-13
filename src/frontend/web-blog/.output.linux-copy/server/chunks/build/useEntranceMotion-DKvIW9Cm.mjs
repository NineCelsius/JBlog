import { L as useMotionPreference } from '../virtual/entry.mjs';
import { watch } from 'vue';

function playElementEntrance(element, done, options) {
  let finished = false;
  let animation;
  let timer;
  const finish = () => {
    if (finished) return;
    finished = true;
    if (timer) clearTimeout(timer);
    animation?.cancel();
    done();
  };
  if (options.duration <= 0 || typeof element.animate !== "function") {
    finish();
    return finish;
  }
  try {
    animation = element.animate([{
      opacity: 0,
      transform: `translateY(${options.distance ?? 8}px)`
    }, {
      opacity: 1,
      transform: "translateY(0)"
    }], {
      duration: options.duration,
      delay: options.delay ?? 0,
      easing: "ease-out",
      fill: "both"
    });
    animation.finished.then(finish, finish);
    timer = setTimeout(finish, options.duration + (options.delay ?? 0) + 80);
  } catch {
    finish();
  }
  return finish;
}
function useEntranceMotion() {
  const { reducedMotion } = useMotionPreference();
  const running = /* @__PURE__ */ new Map();
  const cancel = (element) => running.get(element)?.();
  const finishAll = () => [...running.values()].forEach((finish) => finish());
  function enter(element, done, options = {}) {
    cancel(element);
    if (reducedMotion.value || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      done();
      return;
    }
    let synchronous = true;
    let complete = false;
    const finish = playElementEntrance(element, () => {
      complete = true;
      if (!synchronous) running.delete(element);
      done();
    }, {
      duration: 200,
      ...options
    });
    synchronous = false;
    if (!complete) running.set(element, finish);
  }
  watch(reducedMotion, (reduced) => {
    if (reduced) finishAll();
  }, { flush: "sync" });
  return {
    enter,
    cancel
  };
}

export { playElementEntrance as p, useEntranceMotion as u };
//# sourceMappingURL=useEntranceMotion-DKvIW9Cm.mjs.map
