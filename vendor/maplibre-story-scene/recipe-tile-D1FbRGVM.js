async function e(e) {
	let t = e.sources.terrain;
	if (!t || t.kind !== "raster-dem") return null;
	let { lngLatToTile: n, metresPerPixel: r, terrarium: i } = await import("./viewshed-_XRtg9jG.js").then((e) => e.r), a = n(e.center[0], e.center[1], 12), o = t.url.replace("{z}", "12").replace("{x}", String(Math.floor(a.x))).replace("{y}", String(Math.floor(a.y)));
	try {
		let t = await fetch(o);
		if (!t.ok) return null;
		let n = await createImageBitmap(await t.blob(), {
			colorSpaceConversion: "none",
			premultiplyAlpha: "none"
		}), a = document.createElement("canvas");
		a.width = n.width, a.height = n.height;
		let s = a.getContext("2d", { willReadFrequently: !0 });
		if (!s) return null;
		s.drawImage(n, 0, 0), n.close();
		let c = s.getImageData(0, 0, a.width, a.height).data, l = new Float32Array(a.width * a.height);
		for (let e = 0; e < l.length; e++) l[e] = i(c[e * 4], c[e * 4 + 1], c[e * 4 + 2]);
		return {
			heights: l,
			w: a.width,
			h: a.height,
			mpp: r(e.center[1], 12)
		};
	} catch {
		return null;
	}
}
function t(e) {
	let t = e.mode === "dark";
	return {
		ramp: e.palette.ramp,
		shadow: t ? "#000000" : "#5b6170",
		highlight: t ? "#3a4356" : "#ffffff",
		strength: t ? .55 : .5
	};
}
async function n(n, r, i, a = 1) {
	let o = await e(n);
	if (!o) return null;
	let { reliefSteps: s } = await import("./relief-recipe-DqnmHUhW.js");
	return s(o.heights, o.w, o.h, o.mpp, t(r), i, a).map((e) => {
		let t = new OffscreenCanvas(o.w, o.h);
		return t.getContext("2d")?.putImageData(new ImageData(e, o.w, o.h), 0, 0), t;
	});
}
export { n as recipeCanvases };
