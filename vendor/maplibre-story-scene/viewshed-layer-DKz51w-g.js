import { r as e } from "./fx-BVC9kUCe.js";
var t = "fx:viewshed", n = "fx:viewshed-spot", r = "fx:viewshed-spot-label", i = class {
	worker = null;
	id = 0;
	url = null;
	last = null;
	spot = null;
	theme = null;
	m;
	onInfo;
	constructor(e, t) {
		this.m = e, this.onInfo = t;
	}
	request(t, n) {
		this.spot = t, this.theme = n;
		let r = e(n).viewshed, i = ++this.id;
		this.onInfo({
			spot: t,
			km2: null,
			share: null,
			mpp: null,
			ms: null,
			missing: 0
		}), this.mark(t, null, n), this.worker || (this.worker = new Worker(new URL(/* @vite-ignore */
			"./assets/viewshed-worker-TvbYZxfO.js",
			"" + import.meta.url
		), { type: "module" }), this.worker.onmessage = (e) => this.receive(e.data), this.worker.onerror = () => this.onInfo(this.spot ? {
			spot: this.spot,
			km2: null,
			share: null,
			mpp: null,
			ms: null,
			missing: 0,
			error: "worker"
		} : null));
		let a = {
			id: i,
			lng: t.lng,
			lat: t.lat,
			eye: t.eye,
			radiusKm: r.radiusKm,
			maxPx: r.maxPx,
			tiles: t.tiles,
			seen: r.seen || n.palette.accent,
			seenOpacity: r.seenOpacity,
			unseen: r.unseen,
			unseenOpacity: r.unseenOpacity,
			refraction: r.refraction
		};
		this.worker.postMessage(a);
	}
	receive(e) {
		e.id === this.id && this.spot && this.theme && (e.ok ? (this.last = {
			reply: e,
			spot: this.spot,
			theme: this.theme
		}, this.url && URL.revokeObjectURL(this.url), this.url = URL.createObjectURL(e.blob), this.redraw(this.theme), this.onInfo({
			spot: this.spot,
			km2: e.km2,
			share: e.share,
			mpp: e.mpp,
			ms: e.ms,
			missing: e.missing
		})) : this.onInfo({
			spot: this.spot,
			km2: null,
			share: null,
			mpp: null,
			ms: null,
			missing: 0,
			error: e.error
		}));
	}
	redraw(e) {
		let n = this.m;
		if (n.getStyle()) {
			if (this.last && this.url) {
				let { reply: r, spot: i } = this.last, a = r.corners, o = n.getSource(t);
				o?.updateImage ? o.updateImage({
					url: this.url,
					coordinates: a
				}) : n.addSource(t, {
					type: "image",
					url: this.url,
					coordinates: a
				}), n.getLayer(t) || n.addLayer({
					id: t,
					type: "raster",
					source: t,
					paint: {
						"raster-opacity": 1,
						"raster-fade-duration": 0,
						"raster-resampling": "linear"
					}
				}), this.place(), this.mark(i, r.km2, e);
			} else this.spot && this.mark(this.spot, null, e);
		}
	}
	place() {
		let e = this.m;
		e.getLayer(t) && e.getLayer("od:vedere") && e.moveLayer(t, "od:vedere");
	}
	mark(e, t, i) {
		let a = this.m;
		if (!a.getStyle()) return;
		let o = {
			type: "FeatureCollection",
			features: [{
				type: "Feature",
				properties: { label: `${e.label} · ${e.eye} m${t === null ? "" : ` · ${Math.round(t)} km²`}` },
				geometry: {
					type: "Point",
					coordinates: [e.lng, e.lat]
				}
			}]
		}, s = a.getSource(n);
		s?.setData ? s.setData(o) : a.addSource(n, {
			type: "geojson",
			data: o
		});
		let c = i.palette.accent;
		a.getLayer(n) ? (a.setPaintProperty(n, "circle-color", c), a.setPaintProperty(n, "circle-stroke-color", i.palette.bg), a.setPaintProperty(r, "text-color", i.ui?.["text-primary"] ?? i.palette.ink), a.setPaintProperty(r, "text-halo-color", i.palette.bg)) : (a.addLayer({
			id: n,
			type: "circle",
			source: n,
			paint: {
				"circle-radius": 5,
				"circle-color": c,
				"circle-stroke-color": i.palette.bg,
				"circle-stroke-width": 2
			}
		}), a.addLayer({
			id: r,
			type: "symbol",
			source: n,
			layout: {
				"text-field": ["get", "label"],
				"text-font": i.fonts?.labels ?? ["Noto Sans Regular"],
				"text-size": 11,
				"text-letter-spacing": .08,
				"text-anchor": "top",
				"text-offset": [0, .9],
				"text-allow-overlap": !0
			},
			paint: {
				"text-color": i.ui?.["text-primary"] ?? i.palette.ink,
				"text-halo-color": i.palette.bg,
				"text-halo-width": 1.4
			}
		}));
	}
	clear() {
		this.id++, this.spot = null, this.last = null;
		let e = this.m;
		if (e.getStyle()) for (let i of [
			r,
			n,
			t
		]) e.getLayer(i) && e.removeLayer(i), e.getSource(i) && e.removeSource(i);
		this.url &&= (URL.revokeObjectURL(this.url), null), this.onInfo(null);
	}
	dispose() {
		this.clear(), this.worker?.terminate(), this.worker = null;
	}
};
export { i as LiveViewshed };
