var e = (e) => /^https?:\/\//.test(e);
function t(e, t = 3) {
	let n = [];
	for (let r = 0; r <= t; r++) {
		let t = 2 ** r;
		for (let i = 0; i < t; i++) for (let a = 0; a < t; a++) n.push(e.replace("{z}", String(r)).replace("{x}", String(i)).replace("{y}", String(a)));
	}
	return n;
}
var n = /* @__PURE__ */ new WeakSet();
function r(r, i = 3) {
	if (n.has(r)) return;
	let a = [];
	for (let t of Object.values(r.getStyle()?.sources ?? {})) {
		let n = t;
		n.type === "vector" && n.tiles?.[0]?.includes("{z}") && e(n.tiles[0]) && a.push(n.tiles[0]);
	}
	for (let t of Object.keys(r.getStyle()?.sources ?? {})) {
		let n = r.getSource(t);
		n?.type === "vector" && n.tiles?.[0]?.includes("{z}") && e(n.tiles[0]) && !a.includes(n.tiles[0]) && a.push(n.tiles[0]);
	}
	if (!a.length) return;
	n.add(r);
	let o = a.flatMap((e) => t(e, i)), s = () => {
		let e = o.shift();
		e && fetch(e, {
			mode: "cors",
			credentials: "omit"
		}).catch(() => {}).finally(s);
	};
	for (let e = 0; e < 4; e++) s();
}
export { r as prefetchGlobeTiles };
