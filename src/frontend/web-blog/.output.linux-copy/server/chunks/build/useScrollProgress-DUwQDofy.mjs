import { ref } from 'vue';

var scrollProgress = ref(0);
var scrollResetFn = ref(null);
var scrollDirection = ref("up");
function useScrollProgress() {
  return {
    /** 滚动进度 0~100 */
    scrollProgress,
    /** 当前活跃滚动条的回到起始位置方法 */
    scrollResetFn,
    /** 滚动方向：'up' 回到顶部 / 'down' 回到底部 */
    scrollDirection
  };
}

export { useScrollProgress as u };
//# sourceMappingURL=useScrollProgress-DUwQDofy.mjs.map
