var e = [
	"A",
	"B",
	"C",
	"D",
	"U"
], t = (t) => e.includes(t) ? t : "D", n = (e) => !!e && /(^|[^a-z])nc([^a-z]|$)|non[- ]?commercial|necomercial/i.test(e), r = {
	view: {
		en: "the public map",
		ro: "pe harta publică"
	},
	image: {
		en: "the image",
		ro: "în imagine"
	},
	video: {
		en: "the clip",
		ro: "în clip"
	},
	data: {
		en: "the data export",
		ro: "în exportul de date"
	},
	qgis: {
		en: "the QGIS project",
		ro: "în proiectul QGIS"
	},
	"share-link": {
		en: "the shared link",
		ro: "în linkul distribuit"
	},
	embed: {
		en: "the embed code",
		ro: "în codul de încorporare"
	},
	"studio-page": {
		en: "the published page",
		ro: "în pagina publicată"
	},
	print: {
		en: "the printed report",
		ro: "în raportul tipărit"
	},
	"public-build": {
		en: "the public site",
		ro: "pe site-ul public"
	},
	"public-repo": {
		en: "the public repository",
		ro: "în depozitul public"
	}
}, i = (e) => e.text?.trim() || e.id;
function a(e, t, n) {
	let a = i(t), o = r[n].en, s = r[n].ro;
	switch (e) {
		case "unconfirmed": return {
			en: `${a}: left out of ${o}, its license is not confirmed yet (level D).`,
			ro: `${a} nu intră ${s}: licența sursei nu e confirmată încă (nivel D).`
		};
		case "non-commercial": return {
			en: `${a}: left out of ${o}, the source allows non-commercial use only (level B) and this output is commercial.`,
			ro: `${a} nu intră ${s}: sursa permite doar uz necomercial (nivel B), iar acest rezultat e comercial.`
		};
		case "private": return {
			en: `${a}: left out of ${o}, the source is private (not for publication).`,
			ro: `${a} nu intră ${s}: sursa e privată (nu se publică).`
		};
		case "not-in-repo": return {
			en: `${a}: left out of ${o}, ${t.tier === "U" ? "data a person brought" : "a proprietary service's data"} is never copied into the public repository.`,
			ro: `${a} nu intră ${s}: ${t.tier === "U" ? "datele aduse de o persoană" : "datele unui serviciu proprietar"} nu se copiază niciodată în depozitul public.`
		};
		case "no-source": return {
			en: `${a}: left out of ${o}, the source is not named.`,
			ro: `${a} nu intră ${s}: sursa nu e numită.`
		};
		case "no-license": return {
			en: `${a}: left out of ${o}, no license is stated.`,
			ro: `${a} nu intră ${s}: nu e declarată nicio licență.`
		};
	}
}
function o(e, t, n) {
	return e === "D" ? {
		en: `License not confirmed yet, source ${n}`,
		ro: `Licența încă neconfirmată, sursa ${n}`
	} : e === "U" ? {
		en: `Your own data, not verified, source ${n}`,
		ro: `Datele tale, neverificate, sursa ${n}`
	} : e === "B" || t ? {
		en: `Non-commercial data, source ${n}`,
		ro: `Date pentru uz necomercial, sursa ${n}`
	} : null;
}
function s(e) {
	let t = i(e), n = e.license?.trim();
	return `${t}${n && !t.includes(n) ? ` (${n})` : ""}${e.url ? `, ${e.url}` : ""}`;
}
function c(e, r, i) {
	let a = t(e.tier);
	if (r === "private") return null;
	if (e.private) return "private";
	if (i !== "view") {
		if (!e.text?.trim()) return "no-source";
		if (!e.license?.trim()) return "no-license";
	}
	if (a === "D") return "unconfirmed";
	let o = a === "B" || !!e.nonCommercial || n(e.license);
	if (r === "public-commercial") {
		if (a === "D") return "unconfirmed";
		if (o) return "non-commercial";
	}
	return i === "public-repo" && (a === "C" || a === "U") ? "not-in-repo" : i === "public-repo" && o ? "non-commercial" : null;
}
function l(e, r, l = "data") {
	let u = [], d = [], f = /* @__PURE__ */ new Set();
	for (let p of e) {
		let e = `${p.id}\u0000${p.text ?? ""}`;
		if (f.has(e)) continue;
		f.add(e);
		let m = t(p.tier), h = c(p, r, l);
		if (h) {
			d.push({
				source: p,
				tier: m,
				code: h,
				reason: a(h, p, l)
			});
			continue;
		}
		let g = m === "B" || !!p.nonCommercial || n(p.license);
		u.push({
			source: p,
			tier: m,
			credit: s(p),
			notice: o(m, g, i(p))
		});
	}
	let p = (e) => [...new Set(e)];
	return {
		profile: r,
		path: l,
		ok: d.length === 0,
		allowed: u,
		withheld: d,
		credits: p(u.map((e) => e.credit)),
		notices: {
			en: p(u.flatMap((e) => e.notice ? [e.notice.en] : [])),
			ro: p(u.flatMap((e) => e.notice ? [e.notice.ro] : []))
		}
	};
}
function u(e) {
	return e === "commercial" || e === "public-commercial" ? "public-commercial" : e === "private" ? "private" : "public-free";
}
var d = ((e) => e === "commercial" ? "commercial" : "public")(void 0);
function f(e, t) {
	let r = e.tier ?? "D", i = r === "B" || e.nonCommercial === !0 || n(e.license), a = r === "D" ? "unconfirmed" : i ? "non-commercial" : null;
	return {
		allowed: l([{
			id: "source",
			tier: r,
			license: e.license ?? null,
			nonCommercial: e.nonCommercial === !0
		}], u(t), "view").ok,
		tier: r,
		nonCommercial: i,
		reason: a
	};
}
function p(e, t) {
	return e.credits(t).map((e) => t.credits[e]).filter(Boolean).map((e) => e.tier ?? "D");
}
function m(e, t, n) {
	return e.profiles && !e.profiles.includes(n) ? !1 : n === "public" || e.credits(t).map((e) => t.credits[e]).filter(Boolean).every((e) => f(e, n).allowed);
}
function h(e, t, n) {
	if (n === "public") return !0;
	let r = e.sources[t]?.credit;
	return f(r && e.credits[r] || {}, n).allowed;
}
var g = {
	viewfinder: !1,
	viewfinderSize: 5,
	viewfinderInset: 3,
	viewfinderCross: !0,
	miniGlobe: !1,
	miniGlobeSize: 14,
	miniGlobePosition: "top-right",
	miniGlobeSource: "skin",
	tactical: !1,
	tacticalMode: "normal",
	status: !1
};
function _(e, t, n, r) {
	let i = Math.hypot(e, t);
	if (i > 1) return null;
	let a = Math.PI / 180, o = Math.asin(i), s = r * a, c = Math.sin(o), l = Math.cos(o), u = i === 0 ? s : Math.asin(l * Math.sin(s) + t * c * Math.cos(s) / i), d = (n * a + Math.atan2(e * c, i * l * Math.cos(s) - t * c * Math.sin(s))) / a;
	return d = ((d + 180) % 360 + 360) % 360 - 180, [d, u / a];
}
var v = .4, y = (e) => !!(e?.fx)?.miniGlobe?.enabled, b = (e) => e.steps.some(y);
function x(e, t, n, r = !0) {
	let i = e[t];
	return y(i) ? r ? Math.max(0, Math.min(1, n / v, (i.duration - n) / v)) : 1 : 0;
}
function S(e, t, n) {
	return {
		x: n.left * e,
		y: n.top * t,
		d: .14 * Math.min(e, t)
	};
}
export { b as a, p as c, _ as i, h as l, x as n, d as o, S as r, m as s, g as t };
