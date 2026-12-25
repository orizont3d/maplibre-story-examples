import { n as e, t } from "./basil-CfQUaMLD.js";
import { En as n, Ht as r, S as i, Vt as a, rt as o, un as s } from "./three.module-DNVJTf8V.js";
import { t as c } from "./side-dishes-CdnW3rIo.js";
var l = {
	w: 1024,
	h: 1448
}, u = {
	outer: 36,
	inner: 46,
	margin: 84
}, d = {
	title: 66,
	header: 40,
	dish: 30,
	hu: 22,
	limit: 20,
	limitLead: 22,
	recipeHead: 24,
	recipe: 21,
	recipeLead: 25,
	lead: 27,
	label: 22,
	footer: 20
}, f = {
	title: "Fraunces, Georgia, serif",
	caps: "'Cormorant Garamond', Georgia, serif",
	italic: "'EB Garamond', Georgia, serif"
}, p = {
	paper: "#FBF6EA",
	ink: "#2B3A42",
	accent: "#6E1E3F",
	rule: "#D9CDB6",
	soft: "#6B5A48"
}, m = {
	sarmale: "Deja în cartea de bucate de la Kolozsvár din anii 1690; nu e exclusiv al orașului.",
	papanasi: "Pe aproape orice meniu românesc; nu pretindem că e al Clujului.",
	goulash: "Apare pe meniuri românești din Cluj-Napoca; originea nu a fost studiată.",
	kurtoskalacs: "Mâncare de stradă de influență maghiară, prezentă în oraș; niciun vânzător verificat.",
	langos: "Mâncare de stradă de influență maghiară, prezentă în oraș; niciun vânzător verificat.",
	mici: "Un clasic de la grătar în toată România; afirmația nu e locală.",
	broscuta: "O specialitate de patiserie întâlnită în brutăriile clujene; originea nu a fost cercetată.",
	galuste: "Un desert frecvent în Transilvania; fotografia e din Cluj-Napoca, afirmația nu e locală."
};
function h(e) {
	let t = {};
	for (let n of c) t[n.id] = e === "ro" ? m[n.id] ?? n.limit : n.limit;
	return e === "ro" ? {
		header: "Cluj-Napoca · la masă",
		dayLabel: "Felul zilei",
		dayTitle: "Varză à la Cluj",
		dayLine: "Harta zilei, pe farfurie: cu cât frunza e mai sus, cu atât mai multe mese în jur.",
		sidesLabel: "Și pe meniurile orașului",
		footer: "Fotografii · Wikimedia Commons",
		limit: t,
		recipes: {
			label: "Două rețete, un nume",
			cols: [{
				head: "Anii 1690 · felul Kolozsvár",
				list: "varză murată, găină sau gâscă, slănină, piper, vin"
			}, {
				head: "1931 · cu orez",
				list: "orez, carne tocată de porc, cârnați, smântână"
			}],
			note: "Surse: Füreder Balázs (OSZK); Telex 2025"
		}
	} : {
		header: "Cluj-Napoca · at the table",
		dayLabel: "Today's dish",
		dayTitle: "Varză à la Cluj",
		dayLine: "The day's map, on a plate: the higher the leaf, the more tables nearby.",
		sidesLabel: "Also on the city's menus",
		footer: "Photos · Wikimedia Commons",
		limit: t,
		recipes: {
			label: "Two recipes, one name",
			cols: [{
				head: "1690s · the Kolozsvár way",
				list: "sauerkraut, hen or goose, bacon, pepper, wine"
			}, {
				head: "1931 · with rice",
				list: "rice, minced pork, sausage, sour cream"
			}],
			note: "Sources: Füreder Balázs (OSZK); Telex 2025"
		}
	};
}
var g = (e) => ({
	x: e,
	y: e,
	w: l.w - 2 * e,
	h: l.h - 2 * e
});
function _(e = c.length) {
	let t = u.margin, n = l.w - 2 * t, r = d, i = t + 72 + 26, a = t + n - i, o = [];
	for (let s = 0; s < e; s++) {
		let e = 662 + s * 84;
		o.push({
			id: c[s]?.id ?? `dish${s}`,
			index: s,
			rect: {
				x: t,
				y: e,
				w: n,
				h: 80
			},
			photo: {
				cx: t + 36,
				cy: e + 40,
				r: 36
			},
			name: {
				x: i,
				y: e,
				w: a - 260 - 20,
				h: 34
			},
			hu: {
				x: i + a - 260,
				y: e,
				w: 260,
				h: 34
			},
			limit: {
				x: i,
				y: e + 34,
				w: a,
				h: 2 * r.limitLead
			},
			limitMaxLines: 2
		});
	}
	return {
		page: { ...l },
		outer: g(u.outer),
		inner: g(u.inner),
		content: {
			x: t,
			y: 70,
			w: n,
			h: 1280
		},
		mark: {
			x: l.w / 2 - 25,
			y: 74,
			w: 50,
			h: 50
		},
		header: {
			x: t,
			y: 132,
			w: n,
			h: 56
		},
		day: {
			x: t,
			y: 214,
			w: n,
			h: 226
		},
		dayLabel: {
			x: t,
			y: 226,
			w: n,
			h: 30
		},
		dayTitle: {
			x: t,
			y: 262,
			w: n,
			h: 84
		},
		dayLine: {
			x: t + 100,
			y: 356,
			w: n - 200,
			h: 64
		},
		dayLineMaxLines: 2,
		recipes: {
			x: t,
			y: 448,
			w: n,
			h: 158
		},
		recipesLabel: {
			x: t,
			y: 450,
			w: n,
			h: 28
		},
		recipeCols: [0, 1].map((e) => {
			let r = t + e * (n / 2 + 10), i = n / 2 - 10;
			return {
				head: {
					x: r,
					y: 486,
					w: i,
					h: 30
				},
				list: {
					x: r,
					y: 522,
					w: i,
					h: 2 * d.recipeLead
				}
			};
		}),
		recipeListMaxLines: 2,
		recipesNote: {
			x: t,
			y: 580,
			w: n,
			h: 24
		},
		sidesHead: {
			x: t,
			y: 614,
			w: n,
			h: 40
		},
		rows: o,
		footerRule: 1340,
		footer: {
			x: t,
			y: 1348,
			w: n,
			h: 34
		}
	};
}
function v(e, t, n, r) {
	let i = r ?? ((e) => e.length * n * .47), a = [], o = "";
	for (let n of e.split(/\s+/).filter(Boolean)) {
		let e = o ? `${o} ${n}` : n;
		o && i(e) > t ? (a.push(o), o = n) : o = e;
	}
	return o && a.push(o), a;
}
var y = {
	revealAt: 0,
	dishesAt: 1.2,
	stagger: .45,
	fade: .5
}, b = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
};
function x(e, t = y, n = c.length) {
	let r = t.fade;
	return {
		card: b((e - t.revealAt) / r),
		day: b((e - t.revealAt - .15) / r),
		rows: Array.from({ length: n }, (n, i) => b((e - t.dishesAt - i * t.stagger) / r))
	};
}
function S(e) {
	let t = e >>> 0;
	return () => {
		t = t + 1831565813 >>> 0;
		let e = t;
		return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function C(e, t, n) {
	let r = document.createElement("canvas");
	r.width = Math.round(e * n), r.height = Math.round(t * n);
	let i = r.getContext("2d");
	i.scale(n, n), i.fillStyle = p.paper, i.fillRect(0, 0, e, t);
	let a = i.createRadialGradient(e / 2, t / 2, t * .28, e / 2, t / 2, t * .75);
	a.addColorStop(0, "rgba(120,90,50,0)"), a.addColorStop(1, "rgba(120,90,50,0.10)"), i.fillStyle = a, i.fillRect(0, 0, e, t);
	let o = i.createLinearGradient(e / 2 - 70, 0, e / 2 + 70, 0);
	o.addColorStop(0, "rgba(90,60,30,0)"), o.addColorStop(.5, "rgba(90,60,30,0.05)"), o.addColorStop(1, "rgba(90,60,30,0)"), i.fillStyle = o, i.fillRect(e / 2 - 70, 0, 140, t);
	let s = S(2311);
	for (let n = 0; n < 9e3; n++) i.fillStyle = s() < .5 ? "rgba(110,85,50,0.045)" : "rgba(255,255,255,0.10)", i.fillRect(s() * e, s() * t, 1 + s() * 1.6, 1 + s() * 1.6);
	i.lineWidth = .6;
	for (let n = 0; n < 260; n++) {
		let n = s() * e, r = s() * t, a = s() * Math.PI, o = 6 + s() * 14;
		i.strokeStyle = "rgba(120,95,60,0.07)", i.beginPath(), i.moveTo(n, r), i.lineTo(n + Math.cos(a) * o, r + Math.sin(a) * o), i.stroke();
	}
	return r;
}
function w() {
	let e = document.createElement("canvas");
	e.width = 256, e.height = 256;
	let t = e.getContext("2d");
	t.shadowColor = "rgba(30,20,10,0.55)", t.shadowBlur = 26, t.fillStyle = "#000", t.fillRect(52, 52, 152, 152);
	let r = new i(e);
	return r.colorSpace = n, r;
}
function T(u, m = {}) {
	let g = m.width ?? 1, b = g * l.h / l.w, S = m.lang ?? "en", T = m.resolution ?? 1.5, E = {
		...y,
		...m.timing
	};
	m.timing && m.timing.revealAt !== void 0 && m.timing.dishesAt === void 0 && (E.dishesAt = m.timing.revealAt + (y.dishesAt - y.revealAt));
	let D = h(S), O = _(), ee = (m.base ?? "/" ?? "/").replace(/\/$/, ""), k = C(l.w, l.h, T), A = document.createElement("canvas");
	A.width = k.width, A.height = k.height;
	let j = A.getContext("2d"), M = new i(A);
	M.colorSpace = n, M.anisotropy = 8, M.generateMipmaps = !0;
	let N = typeof Path2D < "u" ? new Path2D(t) : null, P = c.map((e) => {
		let t = new Image(), n = {
			img: t,
			ok: !1
		};
		return t.onload = () => {
			n.ok = !0, F = !0, m.onLoad?.();
		}, t.src = `${ee}/textures/${e.photo}`, n;
	}), F = !0, I = "", L = !1;
	try {
		let e = (e, t = "Aa") => document.fonts.load(e, t);
		Promise.all([
			e("600 24px Fraunces"),
			e("600 24px Fraunces", "ĂÂÎȘȚăâîșț·àé"),
			e("600 24px 'Cormorant Garamond'", "ZONA"),
			e("600 24px 'Cormorant Garamond'", "ĂÂÎȘȚ"),
			e("italic 400 20px 'EB Garamond'", "Aa"),
			e("italic 400 20px 'EB Garamond'", "ăâîșțőű")
		]).then(() => {
			L || (F = !0, m.onLoad?.());
		}).catch(() => {});
	} catch {}
	let R = (e, t, n, r, i, a, o = 3) => {
		j.save(), j.font = `600 ${t}px ${f.caps}`, j.textAlign = i, j.textBaseline = "alphabetic", j.fillStyle = a, j.letterSpacing = `${o}px`, j.fillText(e.toUpperCase(), n + (i === "center" ? o / 2 : 0), r), j.restore();
	}, z = (e) => `italic 400 ${e}px ${f.italic}`, B = (t, n, r, i) => {
		if (!N) return;
		let a = r / 24;
		j.save(), j.translate(t, n), j.scale(a, a), j.strokeStyle = i, j.lineWidth = e * 1.2, j.lineCap = "round", j.lineJoin = "round", j.stroke(N), j.restore();
	}, V = (e, t, n, r, i = 1) => {
		j.strokeStyle = r, j.lineWidth = i, j.beginPath(), j.moveTo(e, n), j.lineTo(t, n), j.stroke();
	};
	function H(e) {
		let t = x(e, E), n = O.content.x, r = O.content.x + O.content.w;
		j.setTransform(1, 0, 0, 1, 0, 0), j.globalAlpha = 1, j.drawImage(k, 0, 0), j.setTransform(T, 0, 0, T, 0, 0), j.strokeStyle = p.accent, j.lineWidth = 3, j.strokeRect(O.outer.x, O.outer.y, O.outer.w, O.outer.h), j.strokeStyle = p.ink, j.lineWidth = 1, j.strokeRect(O.inner.x, O.inner.y, O.inner.w, O.inner.h), B(O.mark.x, O.mark.y, O.mark.w, p.accent), j.fillStyle = p.ink, j.textAlign = "center", j.textBaseline = "alphabetic", j.font = `600 ${d.header}px ${f.title}`, j.fillText(D.header, l.w / 2, O.header.y + 40), V(n + 180, r - 180, O.header.y + 62, p.rule, 1.5), j.save(), j.globalAlpha = t.day, R(D.dayLabel, d.label, l.w / 2, O.dayLabel.y + 22, "center", p.accent, 4), j.fillStyle = p.accent, j.font = `600 ${d.title}px ${f.title}`, j.textAlign = "center", j.fillText(D.dayTitle, l.w / 2, O.dayTitle.y + 62), j.font = z(d.lead), j.fillStyle = p.soft, v(D.dayLine, O.dayLine.w, d.lead, (e) => j.measureText(e).width).slice(0, O.dayLineMaxLines).forEach((e, t) => j.fillText(e, l.w / 2, O.dayLine.y + 22 + t * 32)), V(n + 300, r - 300, O.day.y + O.day.h - 12, p.rule, 1.5), j.restore(), j.save(), j.globalAlpha = t.day, R(D.recipes.label, d.label, l.w / 2, O.recipesLabel.y + 20, "center", p.accent, 4), j.strokeStyle = p.rule, j.lineWidth = 1.5, j.beginPath(), j.moveTo(l.w / 2, O.recipeCols[0].head.y), j.lineTo(l.w / 2, O.recipeCols[0].list.y + 2 * d.recipeLead - 8), j.stroke(), D.recipes.cols.forEach((e, t) => {
			let n = O.recipeCols[t];
			j.textAlign = "left", j.fillStyle = p.ink, j.font = `600 ${d.recipeHead}px ${f.title}`, j.fillText(e.head, n.head.x + (t ? 14 : 0), n.head.y + 22), j.fillStyle = p.soft, j.font = z(d.recipe), v(e.list, n.list.w - 14, d.recipe, (e) => j.measureText(e).width).slice(0, O.recipeListMaxLines).forEach((e, r) => j.fillText(e, n.list.x + (t ? 14 : 0), n.list.y + 18 + r * d.recipeLead));
		}), j.font = z(d.footer - 2), j.fillStyle = p.soft, j.textAlign = "center", j.fillText(D.recipes.note, l.w / 2, O.recipesNote.y + 16), j.restore(), j.save(), j.globalAlpha = t.day, j.font = `600 ${d.label + 2}px ${f.caps}`, j.letterSpacing = "4px";
		let i = j.measureText(D.sidesLabel.toUpperCase()).width;
		j.letterSpacing = "0px", R(D.sidesLabel, d.label + 2, l.w / 2, O.sidesHead.y + 28, "center", p.ink, 4), V(n, l.w / 2 - i / 2 - 22, O.sidesHead.y + 20, p.rule, 1.5), V(l.w / 2 + i / 2 + 22, r, O.sidesHead.y + 20, p.rule, 1.5), j.restore(), O.rows.forEach((e, n) => {
			let r = t.rows[n];
			if (r <= .002) return;
			let i = c[n], a = P[n], o = (1 - r) * 8;
			j.save(), j.globalAlpha = r, j.translate(0, o);
			let { cx: s, cy: l, r: u } = e.photo;
			if (j.save(), j.beginPath(), j.arc(s, l, u, 0, Math.PI * 2), j.clip(), a.ok && a.img.naturalWidth) {
				let e = Math.min(a.img.naturalWidth, a.img.naturalHeight), t = (a.img.naturalWidth - e) / 2, n = (a.img.naturalHeight - e) / 2;
				j.drawImage(a.img, t, n, e, e, s - u, l - u, 2 * u, 2 * u);
			} else j.fillStyle = p.rule, j.fillRect(s - u, l - u, 2 * u, 2 * u);
			j.restore(), j.strokeStyle = p.ink, j.lineWidth = 1.5, j.beginPath(), j.arc(s, l, u, 0, Math.PI * 2), j.stroke(), j.strokeStyle = p.rule, j.lineWidth = 2, j.beginPath(), j.arc(s, l, u + 5, 0, Math.PI * 2), j.stroke();
			let m = e.name.y + 26, h = i.hu && i.hu !== i.ro ? i.hu : null, g = d.dish;
			for (j.font = `600 ${g}px ${f.title}`; j.measureText(i.ro).width > e.name.w && g > 18;) --g, j.font = `600 ${g}px ${f.title}`;
			j.fillStyle = p.ink, j.textAlign = "left", j.textBaseline = "alphabetic", j.fillText(i.ro, e.name.x, m);
			let _ = e.name.x + j.measureText(i.ro).width + 12, y = e.limit.x + e.limit.w;
			if (h) {
				j.font = z(d.hu);
				let t = Math.min(j.measureText(h).width, e.hu.w);
				j.fillStyle = p.soft, j.textAlign = "right", j.fillText(h, e.limit.x + e.limit.w, m), y = e.limit.x + e.limit.w - t - 12;
			}
			j.fillStyle = p.rule;
			for (let e = _; e < y; e += 9) j.beginPath(), j.arc(e, m - 5, 1.5, 0, Math.PI * 2), j.fill();
			j.font = z(d.limit), j.fillStyle = p.soft, j.textAlign = "left", v(D.limit[i.id], e.limit.w, d.limit, (e) => j.measureText(e).width).slice(0, e.limitMaxLines).forEach((t, n) => j.fillText(t, e.limit.x, e.limit.y + 16 + n * d.limitLead)), j.restore();
		}), V(n + 120, r - 120, O.footerRule, p.rule, 1.5), j.font = z(d.footer + 2), j.fillStyle = p.soft, j.textAlign = "center", j.fillText(D.footer, l.w / 2, O.footer.y + 24), M.needsUpdate = !0;
	}
	let U = new s(g, b, 32, 4), te = (m.arch ?? .012) * g, W = U.attributes.position;
	for (let e = 0; e < W.count; e++) {
		let t = 2 * W.getX(e) / g;
		W.setZ(e, te * (1 - t * t));
	}
	U.computeVertexNormals();
	let G = new o();
	G.name = "menu-card", G.visible = !1, u.add(G);
	let K = new r({
		map: M,
		transparent: !0,
		toneMapped: !1,
		side: 0,
		depthWrite: !0
	}), q = new r({
		color: "#EDE3CC",
		transparent: !0,
		toneMapped: !1,
		side: 1
	}), J = new a(U, K);
	J.position.z = .0015 * g, J.renderOrder = 2, J.name = "menu-card-face";
	let Y = new a(U, q);
	Y.position.z = .0015 * g, Y.renderOrder = 2;
	let X = w(), Z = new s(g * 1.6, b * 1.6), Q = new r({
		map: X,
		transparent: !0,
		opacity: 0,
		depthWrite: !1,
		toneMapped: !1
	}), $ = new a(Z, Q);
	return $.position.set(.012 * g, -.014 * g, 4e-4 * g), $.renderOrder = 1, G.add($, Y, J), {
		mesh: J,
		root: G,
		height: b,
		update(e) {
			let t = x(e, E), n = t.card > .001;
			if (G.visible = n, !n) return;
			K.opacity = t.card, q.opacity = t.card, Q.opacity = .32 * t.card;
			let r = (e) => Math.round(e * 40), i = `${r(t.day)}|${t.rows.map(r).join(",")}|${P.map((e) => +!!e.ok).join("")}`;
			(F || i !== I) && (H(e), F = !1, I = i);
		},
		dispose() {
			L = !0, u.remove(G), [
				U,
				Z,
				M,
				X,
				K,
				q,
				Q
			].forEach((e) => e.dispose()), P.forEach((e) => {
				e.img.onload = null;
			});
		}
	};
}
export { T as buildMenuCard };
