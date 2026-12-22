// Comprueba rutas públicas contra un servidor en marcha (no arranca ni publica nada).
// Uso: npx next start -p 3917 & BASE_URL=http://localhost:3917 npm run check:routes
// ROBOTS_MODE=production (por defecto) exige que ni la meta ni X-Robots-Tag lleven noindex.
// ROBOTS_MODE=preview ignora solo la cabecera: Vercel la añade a los Preview y no afecta a producción.
import assert from "node:assert/strict";
import { goneWithoutEquivalent, urlAliases } from "../lib/url-aliases.ts";
import { headerNoindex, metaNoindex, researchArticleIssues } from "../lib/seo-checks.ts";
import { dayIn } from "../lib/promo.ts";

const base = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const siteUrl = "https://www.aiatlas.es";
const robotsMode = process.env.ROBOTS_MODE ?? "production";
if (!["production", "preview"].includes(robotsMode)) throw new Error(`ROBOTS_MODE desconocido: ${robotsMode}`);
const today = dayIn(); // día natural en Madrid: las fechas editoriales se escriben en esa zona
const canonicalRoutes = [
  "/privacidad", "/comparativas", "/herramientas", "/herramienta/lovable", "/herramienta/windsurf", "/rankings/programar",
  "/app/mejor-ia-para-estudiar", "/categorias/programacion", "/comparativas/suno-vs-udio", "/rankings/escribir",
  "/recursos/calculadora-suscripciones-ia", "/investigaciones",
];
const failures = [];
const check = (label, fn) => { try { fn(); } catch (error) { failures.push(`${label}: ${error.message}`); } };
const decode = (text) => text.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const get = (path, redirect = "follow") => fetch(base + path, { redirect });
const canonicalOf = (html) => html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];

for (const path of goneWithoutEquivalent) {
  const res = await get(path, "manual");
  const html = await res.text();
  check(path, () => assert.equal(res.status, 404, `esperaba 404 y llegó ${res.status}`));
  check(path, () => assert.ok(metaNoindex(html), "el 404 no lleva noindex"));
}

for (const { source, destination, statusCode } of urlAliases) {
  const res = await get(source, "manual");
  check(source, () => assert.equal(res.status, statusCode, `esperaba ${statusCode} y llegó ${res.status}`));
  check(source, () => assert.equal(new URL(res.headers.get("location") ?? "", base).pathname, destination, "destino distinto"));
}

async function file(path, contentType) {
  const res = await get(path, "manual");
  check(path, () => assert.equal(res.status, 200, `esperaba 200 y llegó ${res.status}`));
  check(path, () => assert.match(res.headers.get("content-type") ?? "", contentType, "content-type inesperado"));
  return res.text();
}
const sitemapXml = await file("/sitemap.xml", /^(application|text)\/xml\b/);
const sitemap = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const sitemapPaths = new Set(sitemap.map((loc) => new URL(loc).pathname.replace(/(.)\/$/, "$1")));
check("sitemap", () => assert.equal(sitemapPaths.size, sitemap.length, "URL repetidas"));
check("sitemap", () => assert.deepEqual(sitemap.filter((loc) => new URL(loc).origin !== siteUrl), [], "URL fuera del origen canónico"));
const lastmodOf = new Map([...sitemapXml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:(?!<\/url>)[\s\S])*?<lastmod>([^<]+)<\/lastmod>/g)].map((m) => [m[1], m[2]]));
for (const path of [...goneWithoutEquivalent, ...urlAliases.map(({ source }) => source)]) {
  check("sitemap", () => assert.ok(!sitemapPaths.has(path), `${path} no debe estar en el sitemap`));
}

const home = await get("/");
for (const [header, expected] of [["content-security-policy", "frame-ancestors 'none'; object-src 'none'; base-uri 'self'"], ["x-permitted-cross-domain-policies", "none"], ["x-frame-options", "DENY"], ["x-content-type-options", "nosniff"]]) {
  check("cabeceras", () => assert.equal(home.headers.get(header), expected, header));
}

const robotsTxt = await file("/robots.txt", /^text\/plain\b/);
check("robots.txt", () => assert.match(robotsTxt, /Allow: \//));
check("robots.txt", () => assert.ok(!/Disallow: \/\s*$/m.test(robotsTxt), "bloquea todo el sitio"));
check("robots.txt", () => assert.ok(robotsTxt.includes(`Sitemap: ${siteUrl}/sitemap.xml`), "sin sitemap"));
for (const [, lastmod] of sitemapXml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)) check("sitemap", () => assert.match(lastmod, /^\d{4}-\d{2}-\d{2}/, `lastmod inválido: ${lastmod}`));
const llms = await get("/llms.txt");
check("llms.txt", () => assert.equal(llms.status, 200));
check("llms.txt", () => assert.ok(!sitemapPaths.has("/llms.txt"), "llms.txt no debe ir en el sitemap"));
const llmsText = await llms.text();
check("llms.txt", () => assert.ok(!/posicion(ar|amiento)|ranking garantizado/i.test(llmsText), "llms.txt no debe prometer posiciones"));

const titles = new Map(), descriptions = new Map(), headings = new Map();
const remember = (map, key, path) => map.set(key, [...(map.get(key) ?? []), path]);
const linked = new Map();
const feed = await get("/noticias/rss.xml", "manual");
check("rss", () => assert.equal(feed.status, 200));
check("rss", () => assert.ok(headerNoindex(feed.headers.get("x-robots-tag")), "el canal RSS debe pedir noindex"));
for (const path of ["/favicon.ico", "/ads.txt"]) {
  const res = await get(path, "manual");
  check(path, () => assert.equal(res.status, 200));
  check(path, () => assert.ok(!headerNoindex(res.headers.get("x-robots-tag")), "no debe llevar noindex"));
  check(path, () => assert.ok(!sitemapPaths.has(path), "no debe estar en el sitemap"));
}

// Páginas sin contenido propio: accesibles, con noindex y fuera del sitemap. El orden invertido lleva a la publicada.
for (const path of ["/comparativas/chatgpt-vs-udio", "/noticias/temas/microsoft"]) {
  const res = await get(path, "manual");
  const html = await res.text();
  check(path, () => assert.equal(res.status, 200, `esperaba 200 y llegó ${res.status}`));
  check(path, () => assert.ok(metaNoindex(html), "debe llevar noindex"));
  check(path, () => assert.ok(!sitemapPaths.has(path), "no debe estar en el sitemap"));
}
for (const [reversed, published] of [["/comparativas/runway-vs-kling", "/comparativas/kling-vs-runway"], ["/comparativas/udio-vs-suno", "/comparativas/suno-vs-udio"]]) {
  const res = await get(reversed, "manual");
  const html = await res.text();
  const original = await (await get(published)).text();
  const heading = (page) => page.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1];
  check(reversed, () => assert.equal(res.status, 200));
  check(reversed, () => assert.equal(canonicalOf(html), siteUrl + published, "canonical distinto"));
  check(reversed, () => assert.equal(heading(html), heading(original), "muestra una versión distinta de la publicada"));
  check(reversed, () => assert.ok(!sitemapPaths.has(reversed), "no debe estar en el sitemap"));
}
for (const path of new Set([...canonicalRoutes, ...sitemapPaths])) {
  const res = await get(path, "manual");
  const html = await res.text();
  check(path, () => assert.equal(res.status, 200, `esperaba 200 y llegó ${res.status}`));
  if (res.status !== 200) continue;
  check(path, () => assert.equal(canonicalOf(html), siteUrl + (path === "/" ? "" : path), "canonical distinto"));
  check(path, () => assert.ok(sitemapPaths.has(path), "página canónica fuera del sitemap"));
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  const h1 = [...html.matchAll(/<h1[^>]*>/g)].length;
  check(path, () => assert.ok(title.length >= 10 && title.length <= 75, `título de ${title.length} caracteres`));
  check(path, () => assert.ok(description.length >= 70 && description.length <= 170, `descripción de ${description.length} caracteres`));
  check(path, () => assert.equal(h1, 1, `${h1} H1`));
  check(path, () => assert.ok(!metaNoindex(html), "meta noindex en una URL del sitemap"));
  if (robotsMode === "production") check(path, () => assert.ok(!headerNoindex(res.headers.get("x-robots-tag")), "X-Robots-Tag noindex en una URL del sitemap"));
  const jsonLd = [];
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) check(path, () => jsonLd.push(JSON.parse(json)));
  if (path.startsWith("/investigaciones/")) check(path, () => assert.deepEqual(researchArticleIssues(jsonLd, { url: siteUrl + path, lastmod: lastmodOf.get(siteUrl + path), today }), []));
  // El marcado de migas debe coincidir con las migas visibles (nombres y número).
  const trail = jsonLd.find((item) => item["@type"] === "BreadcrumbList");
  if (trail) check(path, () => {
    const visible = [...(html.match(/<nav aria-label="Ruta de navegación"[\s\S]*?<\/nav>/)?.[0] ?? "").matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)]
      .map((match) => decode(match[1].replace(/<span aria-hidden="true">\/<\/span>/g, "").replace(/<[^>]+>/g, "").trim()));
    assert.deepEqual(visible, trail.itemListElement.map((item) => item.name), "migas visibles distintas del BreadcrumbList");
  });
  remember(titles, title, path); remember(descriptions, description, path);
  const heading = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]+>/g, "").trim();
  if (heading) remember(headings, heading, path);
  if (path === "/comparativas/suno-vs-udio") check(path, () => assert.ok(!html.includes("Comparativa en preparación") && html.includes("desactivada"), "Suno vs Udio sigue sin datos verificados"));
  for (const [, href] of html.matchAll(/<a[^>]+href="(\/[^"#?]*)/g)) {
    const target = href.replace(/(.)\/$/, "$1");
    if (!linked.has(target)) linked.set(target, path);
  }
}

for (const [label, map] of [["título", titles], ["descripción", descriptions], ["H1", headings]]) {
  for (const [value, paths] of map) if (paths.length > 1) failures.push(`${label} repetido en ${paths.join(", ")}: ${value.slice(0, 60)}`);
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
