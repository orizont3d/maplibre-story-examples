function e(e, t) {
	let n = document.createElement("canvas");
	n.width = e, n.height = e;
	let r = n.getContext("2d");
	return {
		width: e,
		height: e,
		data: new Uint8ClampedArray(e * e * 4),
		onAdd() {},
		render() {
			return t(r, e) ? (this.data = r.getImageData(0, 0, e, e).data, !0) : !1;
		}
	};
}
var t = /* @__PURE__ */ new WeakSet();
export { e as n, t };
