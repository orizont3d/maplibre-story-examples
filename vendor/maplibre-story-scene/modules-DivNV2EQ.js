var e = {};
function t(t) {
	for (let n of Object.values(t)) e[n.id] = n;
}
var n = {};
function r(e) {
	for (let t of Object.values(e)) t?.module && (n[t.module] = t);
}
export { t as n, e as r, r as t };
