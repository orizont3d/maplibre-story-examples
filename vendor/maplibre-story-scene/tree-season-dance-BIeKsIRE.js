var e = {
	leaf: 1,
	bloom: 0,
	fresh: 0,
	autumn: 0,
	snow: 0
}, t = (e) => e < 0 ? 0 : e > 1 ? 1 : e, n = (e, n, r) => {
	let i = t((r - e) / (n - e));
	return i * i * (3 - 2 * i);
};
function r(e, r) {
	let i = t(r);
	switch (e.season) {
		case "winter": return {
			leaf: 0,
			bloom: 0,
			fresh: 0,
			autumn: 1,
			snow: (e.snow ?? .6) * n(0, .7, i)
		};
		case "spring": {
			let t = e.bloom ?? 1;
			return {
				leaf: .2 + .8 * n(0, .75, i),
				bloom: t * (n(0, .3, i) - .75 * n(.45, 1, i)),
				fresh: 1 - .4 * n(.5, 1, i),
				autumn: 0,
				snow: 0
			};
		}
		case "summer": return {
			leaf: 1,
			bloom: 0,
			fresh: .25 * (1 - n(0, .5, i)),
			autumn: 0,
			snow: 0
		};
		case "autumn": return {
			leaf: 1 - (1 - (e.leafEnd ?? .15)) * n(.45, 1, i),
			bloom: 0,
			fresh: 0,
			autumn: n(0, .5, i),
			snow: 0
		};
	}
}
var i = (e, n, r) => {
	let i = t(r), a = (e, t) => e + (t - e) * i;
	return {
		leaf: a(e.leaf, n.leaf),
		bloom: a(e.bloom, n.bloom),
		fresh: a(e.fresh, n.fresh),
		autumn: a(e.autumn, n.autumn),
		snow: a(e.snow, n.snow)
	};
}, a = (e) => {
	let t = e.fx?.seasonTrees;
	return t && t.enabled && t.season ? t : null;
};
function o(e, t, s) {
	let c = e.steps[t], l = a(c);
	if (!l) return null;
	let u = r(l, c.duration > 0 ? s / c.duration : 1), d = t > 0 ? o(e, t - 1, e.steps[t - 1].duration) : null, f = l.blend ?? 2;
	return !d || !(f > 0) ? u : i(d, u, n(0, f, s));
}
function s(e, t) {
	let n = 0;
	for (let r = 0; r < e.steps.length; r++) {
		let i = e.steps[r].duration;
		if (t < n + i || r === e.steps.length - 1) return o(e, r, Math.max(0, Math.min(i, t - n)));
		n += i;
	}
	return null;
}
var c = null;
function l(e) {
	c = e;
}
var u = () => c;
export { s as i, l as n, u as r, e as t };
