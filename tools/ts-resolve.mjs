// Lets Node load the source city's TypeScript modules as they are written for a bundler: imports without an extension
// (./fx -> ./fx.ts or ./fx/index.ts), the workspace packages and folder aliases of tools/monorepo/packages.json (@od/core
// by default), and JSON imports without their type attribute. Used only by tools/build.mts.
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { join } from "node:path";
const SRC = process.env.OPENCITY_DIR;
const table = (() => {
  const f = join(SRC, "tools", "monorepo", "packages.json");
  const t = existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : {};
  return { packages: t.packages ?? { "@od/core": "packages/core", "@od/data": "packages/data" }, aliases: t.aliases ?? {} };
})();
const file = (base) => [base, base + ".ts", base + ".tsx", join(base, "index.ts"), join(base, "index.tsx")].find((p) => /\.[a-z]+$/.test(p) && existsSync(p) && !p.endsWith("/"));
export async function resolve(spec, ctx, next) {
  for (const [kind, map] of [["package", table.packages], ["alias", table.aliases]])
    for (const [name, dir] of Object.entries(map)) {
      if (spec !== name && !spec.startsWith(name + "/")) continue;
      const rest = spec.slice(name.length + 1) || "index";
      const p = file(kind === "package" ? join(SRC, dir, "src", rest) : join(SRC, dir, rest));
      if (p) return next(pathToFileURL(p).href, ctx);
    }
  if ((spec.startsWith(".") || spec.startsWith("/")) && !/\.[cm]?[jt]sx?$|\.json$/.test(spec) && ctx.parentURL?.startsWith("file:")) {
    const base = fileURLToPath(new URL(spec, ctx.parentURL));
    for (const p of [base + ".ts", join(base, "index.ts"), base + ".js"]) if (existsSync(p)) return next(pathToFileURL(p).href, ctx);
  }
  try { return await next(spec, ctx); }
  catch (e) {
    // a package the source app has installed: resolved from the app's own folder
    for (const where of ["app/package.json", "apps/viewer/package.json", "package.json"]) {
      try { return await next(spec, { ...ctx, parentURL: pathToFileURL(join(SRC, where)).href }); } catch {}
    }
    throw e;
  }
}

// a bundler's build variables (import.meta.env.X) read as empty: the defaults of the source code apply
export async function load(url, ctx, next) {
  // a JSON file imported as a bundler does (no type attribute): read as a module with the data as its default export
  if (url.startsWith("file:") && url.endsWith(".json") && ctx.importAttributes?.type !== "json")
    return { format: "module", source: `export default ${readFileSync(fileURLToPath(url), "utf8")};`, shortCircuit: true };
  const r = await next(url, ctx);
  if (url.startsWith("file:") && url.endsWith(".ts") && r.source) {
    const text = String(r.source);
    if (text.includes("import.meta.env")) return { ...r, source: text.replaceAll("import.meta.env", "({})") };
  }
  return r;
}
