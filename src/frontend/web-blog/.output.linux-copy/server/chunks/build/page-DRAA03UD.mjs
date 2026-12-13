import { d as useNuxtApp, aR as PageRouteSymbol, aS as LayoutMetaSymbol, aT as RouterView } from '../virtual/entry.mjs';
import { defineComponent, ref, inject, h, isVNode, createCommentVNode, Suspense, Fragment, provide, shallowReactive } from 'vue';

var defineRouteProvider = (name = "RouteProvider") => defineComponent({
  name,
  props: {
    route: {
      type: Object,
      required: true
    },
    vnode: Object,
    vnodeRef: Object,
    renderKey: String,
    trackRootNodes: Boolean,
    routeRecord: Object
  },
  setup(props) {
    const previousKey = props.renderKey;
    const previousRoute = props.route;
    const route = {};
    for (const key in props.route) Object.defineProperty(route, key, {
      get: () => previousKey === props.renderKey ? props.route[key] : previousRoute[key],
      enumerable: true
    });
    provide(PageRouteSymbol, shallowReactive(route));
    return () => {
      if (!props.vnode) return props.vnode;
      return h(props.vnode, { ref: props.vnodeRef });
    };
  }
});
var RouteProvider = defineRouteProvider();
var page_default = defineComponent({
  name: "NuxtPage",
  inheritAttrs: false,
  props: {
    name: { type: String },
    transition: {
      type: [Boolean, Object],
      default: void 0
    },
    keepalive: {
      type: [Boolean, Object],
      default: void 0
    },
    route: { type: Object },
    pageKey: {
      type: [Function, String],
      default: null
    }
  },
  setup(props, { attrs, slots, expose }) {
    const nuxtApp = useNuxtApp();
    const pageRef = ref();
    inject(PageRouteSymbol, null);
    expose({ pageRef });
    inject(LayoutMetaSymbol, null);
    nuxtApp.deferHydration();
    return () => {
      return h(RouterView, {
        name: props.name,
        route: props.route,
        ...attrs
      }, { default: markStableSlot((routeProps) => {
        return h(Suspense, { suspensible: true }, { default() {
          return h(RouteProvider, {
            vnode: slots.default ? normalizeSlot(slots.default, routeProps) : routeProps.Component,
            route: routeProps.route,
            vnodeRef: pageRef
          });
        } });
      }) });
    };
  }
});
function markStableSlot(fn) {
  const wrapped = ((routeProps) => {
    const result = fn(routeProps);
    if (Array.isArray(result)) return result;
    if (result == null || !isVNode(result)) return [createCommentVNode()];
    return [result];
  });
  wrapped._n = true;
  return wrapped;
}
function normalizeSlot(slot, data) {
  const slotContent = slot(data);
  return slotContent.length === 1 ? h(slotContent[0]) : h(Fragment, void 0, slotContent);
}

export { page_default as p };
//# sourceMappingURL=page-DRAA03UD.mjs.map
