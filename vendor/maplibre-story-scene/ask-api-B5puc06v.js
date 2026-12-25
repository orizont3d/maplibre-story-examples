var e = (e) => e.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9 .,]/g, " ").replace(/\s+/g, " ").trim(), t = (e, t, n, r, i, a, o) => ({
	id: e,
	kinds: t,
	label: {
		ro: n,
		en: r
	},
	tags: i,
	words: {
		ro: a,
		en: o
	}
}), n = [
	t("health", [
		"hospital",
		"clinic",
		"doctors"
	], "locuri de sănătate", "health places", "amenity=hospital, clinic, doctors", ["locuri de sanatate", "sanatate"], ["health places", "health"]),
	t("hospital", ["hospital"], "spitale", "hospitals", "amenity=hospital", [
		"spitale",
		"spitalul",
		"spital"
	], ["hospitals", "hospital"]),
	t("clinic", ["clinic"], "clinici", "clinics", "amenity=clinic", ["clinici", "clinica"], ["clinics", "clinic"]),
	t("doctors", ["doctors"], "cabinete medicale", "doctors' practices", "amenity=doctors", [
		"cabinete medicale",
		"cabinet medical",
		"cabinete",
		"medici"
	], [
		"doctors practices",
		"doctors",
		"doctor",
		"practices"
	]),
	t("schools", ["school", "kindergarten"], "școli și grădinițe", "schools and kindergartens", "amenity=school, kindergarten", ["scoli si gradinite"], ["schools and kindergartens"]),
	t("school", ["school"], "școli", "schools", "amenity=school", ["scoli", "scoala"], ["schools", "school"]),
	t("kindergarten", ["kindergarten"], "grădinițe", "kindergartens", "amenity=kindergarten", ["gradinite", "gradinita"], ["kindergartens", "kindergarten"]),
	t("culture", [
		"museum",
		"theatre",
		"library",
		"arts_centre",
		"cinema"
	], "locuri de cultură", "places of culture", "museum, theatre, library, arts_centre, cinema", ["locuri de cultura", "cultura"], ["places of culture", "culture"]),
	t("museum", ["museum"], "muzee", "museums", "tourism=museum", [
		"muzee",
		"muzeul",
		"muzeu"
	], ["museums", "museum"]),
	t("theatre", ["theatre"], "teatre", "theatres", "amenity=theatre", ["teatre", "teatru"], [
		"theatres",
		"theaters",
		"theatre",
		"theater"
	]),
	t("library", ["library"], "biblioteci", "libraries", "amenity=library", ["biblioteci", "biblioteca"], ["libraries", "library"]),
	t("arts_centre", ["arts_centre"], "centre de artă", "arts centres", "amenity=arts_centre", ["centre de arta", "centru de arta"], [
		"arts centres",
		"arts centre",
		"art centers"
	]),
	t("cinema", ["cinema"], "cinematografe", "cinemas", "amenity=cinema", [
		"cinematografe",
		"cinematograf",
		"cinema"
	], ["cinemas", "cinema"])
], r = [
	"school-walk",
	"services",
	"gazetteer"
], i = (e) => [...new Uint8Array(e)].map((e) => e.toString(16).padStart(2, "0")).join("");
function a(e) {
	let t = [];
	for (let n of r) {
		let r = e?.[n]?.files;
		if (!r || !Object.keys(r).length) return null;
		t.push(`${n}=${Object.keys(r).sort().map((e) => r[e]).join(",")}`);
	}
	return t.join(";");
}
async function o(e) {
	let t = a(e);
	return t === null ? null : i(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))).slice(0, 16);
}
async function s(t, n) {
	return i(await crypto.subtle.digest("SHA-1", new TextEncoder().encode(`${e(t)}|${n}`)));
}
var c = (e, t) => `data/${e}/ask-fixtures/${t}.json`;
function l(e, t) {
	let n = e;
	if (n?.errors?.length) return {
		ok: !1,
		error: n.errors.map((e) => e.message ?? "error").join("; ")
	};
	let r = n?.data?.[t];
	return r == null ? {
		ok: !1,
		error: `no ${t} in the response`
	} : {
		ok: !0,
		value: r
	};
}
async function u(e, t, n, r) {
	let i = await o(n);
	if (!i) return {
		ok: !1,
		error: "no-version"
	};
	let a = await r(c(e, await s(t, i)));
	if (!a) return {
		ok: !1,
		error: "no-file"
	};
	if (a.extensions?.dataVersion !== i) return {
		ok: !1,
		error: "stale"
	};
	let u = l(a, "ask");
	return u.ok ? {
		ok: !0,
		value: u.value,
		version: i
	} : {
		ok: !1,
		error: "unreadable"
	};
}
function d(e) {
	if (!e) return null;
	try {
		return JSON.parse(e);
	} catch {
		return null;
	}
}
export { d as n, n as r, u as t };
