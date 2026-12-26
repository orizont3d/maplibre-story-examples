import "./three.module-DNVJTf8V.js";
var e = (e) => !!e && typeof e.drawMirror == "function", t = [];
function n(e) {
	e.traverse((e) => {
		let n = e.material;
		if (n) for (let e of Array.isArray(n) ? n : [n]) e.side === 2 || t.includes(e) || (e.side = +(e.side === 0), t.push(e));
	});
}
function r() {
	for (let e of t) e.side = +(e.side === 0);
	t.length = 0;
}
function i(e, t, i, a, o) {
	i.projectionMatrix.copy(a).multiply(o), i.projectionMatrixInverse.copy(i.projectionMatrix).invert();
	let s = e.autoClear;
	n(t);
	try {
		e.autoClear = !1, e.render(t, i);
	} finally {
		e.autoClear = s, r();
	}
}
export { e as n, i as t };
