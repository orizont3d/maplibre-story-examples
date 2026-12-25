var e = {
	ua: !0,
	globfp: !1
}, t = {
	ua: e.ua === !0,
	globfp: e.globfp === !0
}, n = "globfp", r = "3d-globfp", i = t.globfp;
function a(e, t = i) {
	return t ? !0 : new URLSearchParams(e).getAll("f").flatMap((e) => e.split(",")).map((e) => e.trim()).includes(n);
}
var o = { enabled: a(typeof location < "u" ? location.search : "") };
function s(e, t = o.enabled) {
	if (t || !e.credits || !("3d-globfp" in e.credits)) return e;
	let { [r]: n, ...i } = e.credits;
	return {
		...e,
		credits: i
	};
}
export { o as n, s as r, r as t };
