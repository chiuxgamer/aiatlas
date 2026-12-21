// Comprueba rutas públicas contra un servidor en marcha (no arranca ni publica nada).
// Uso: npx next start -p 3917 & BASE_URL=http://localhost:3917 npm run check:routes
import assert from "node:assert/strict";
import { goneWithoutEquivalent, urlAliases } from "../lib/url-aliases.ts";

const base = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const siteUrl = "https://www.aiatlas.es";
const canonicalRoutes = [
  "/privacidad", "/comparativas", "/herramientas", "/herramienta/lovable", "/herramienta/windsurf", "/rankings/programar",
  "/app/mejor-ia-para-estudiar", "/categorias/programacion", "/comparativas/suno-vs-udio", "/rankings/escribir",
  "/recursos/calculadora-suscripciones-ia", "/investigaciones",
];
const failures = [];
const check = (label, fn) => { try { fn(); } catch (error) { failures.push(`${label}: ${error.message}`); } };
const get = (path, redirect = "follow") => fetch(base + path, { redirect });
const canonicalOf = (html) => html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
const robotsOf = (html) => html.match(/<meta name="robots" content="([^"]+)"/)?.[1] ?? "";

for (const path of goneWithoutEquivalent) {
  const res = await get(path, "manual");
  const html = await res.text();
  check(path, () => assert.equal(res.status, 404, `esperaba 404 y llegó ${res.status}`));
  check(path, () => assert.match(robotsOf(html), /noindex/, "el 404 no lleva noindex"));
}

for (const { source, destination, statusCode } of urlAliases) {
  const res = await get(source, "manual");
  check(source, () => assert.equal(res.status, statusCode, `esperaba ${statusCode} y llegó ${res.status}`));
  check(source, () => assert.equal(new URL(res.headers.get("location") ?? "", base).pathname, destination, "destino distinto"));
}

const sitemapXml = await (await get("/sitemap.xml")).text();
const sitemap = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const sitemapPaths = new Set(sitemap.map((loc) => new URL(loc).pathname.replace(/(.)\/$/, "$1")));
check("sitemap", () => assert.equal(sitemapPaths.size, sitemap.length, "URL repetidas"));
check("sitemap", () => assert.ok(sitemap.every((loc) => loc.startsWith(siteUrl)), "URL fuera del dominio canónico"));
for (const path of [...goneWithoutEquivalent, ...urlAliases.map(({ source }) => source)]) {
  check("sitemap", () => assert.ok(!sitemapPaths.has(path), `${path} no debe estar en el sitemap`));
}

const linked = new Map();
for (const path of new Set([...canonicalRoutes, ...sitemapPaths])) {
  const res = await get(path, "manual");
  const html = await res.text();
  check(path, () => assert.equal(res.status, 200, `esperaba 200 y llegó ${res.status}`));
  if (res.status !== 200) continue;
  check(path, () => assert.equal(canonicalOf(html), siteUrl + (path === "/" ? "" : path), "canonical distinto"));
  check(path, () => assert.ok(sitemapPaths.has(path), "página canónica fuera del sitemap"));
  for (const [, href] of html.matchAll(/<a[^>]+href="(\/[^"#?]*)/g)) {
    const target = href.replace(/(.)\/$/, "$1");
    if (!linked.has(target)) linked.set(target, path);
  }
}

const aliasSources = new Set(urlAliases.map(({ source }) => source));
for (const [target, from] of linked) {
  check(`enlace ${target} (desde ${from})`, () => assert.ok(!aliasSources.has(target) && !goneWithoutEquivalent.includes(target), "enlace interno a una URL antigua"));
  if (sitemapPaths.has(target) || /\.(?:xml|txt|png|jpe?g|webp|svg|ico)$/.test(target)) continue;
  const res = await get(target, "manual");
  check(`enlace ${target} (desde ${from})`, () => assert.equal(res.status, 200, `llegó ${res.status}`));
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(`ok: ${sitemapPaths.size} URL del sitemap, ${linked.size} destinos enlazados, ${urlAliases.length} alias, ${goneWithoutEquivalent.length} rutas 404`);
