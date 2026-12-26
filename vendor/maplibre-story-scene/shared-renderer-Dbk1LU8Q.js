import { s as e } from "./perf-nhry_G8k.js";
import { n as t } from "./renderers-BXDaajMb.js";
var n = /* @__PURE__ */ new WeakMap(), r = {
	made: 0,
	live: 0
};
function i(e, i, a = t) {
	let o = n.get(i);
	return o || (o = {
		renderer: a(e, i),
		refs: 0
	}, n.set(i, o), r.made++, r.live++), o.refs++, o.renderer;
}
function a(t) {
	let i = t ? n.get(t) : void 0;
	return !i || !t ? 0 : (i.refs--, i.refs > 0 ? i.refs : (n.delete(t), r.live--, e(i.renderer, !1), i.renderer.dispose(), 0));
}
export { i as n, a as t };
