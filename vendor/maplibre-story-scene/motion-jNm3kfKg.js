function e() {
	return typeof window < "u" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
function t() {
	try {
		return typeof localStorage < "u" && localStorage.getItem("od:still") === "1";
	} catch {
		return !1;
	}
}
function n() {
	return e() || t();
}
export { n as t };
