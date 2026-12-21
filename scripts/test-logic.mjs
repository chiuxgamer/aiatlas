import assert from "node:assert/strict";
import { recommend } from "../lib/recommend.ts";
import { totalsByCurrency } from "../lib/subscriptions.ts";

const base = { tagline: "", description: "", useCases: [], category: "x", pricing: "Freemium", verifiedFree: false };
const tools = [
  { ...base, slug: "a", name: "A", bestFor: ["estudiantes"], verifiedFree: true },
  { ...base, slug: "b", name: "B", bestFor: ["estudiantes"], pricing: "De pago" },
  { ...base, slug: "c", name: "C", bestFor: ["empresas"] },
];
assert.deepEqual(recommend(tools, "estudiar", "", "any").map((r) => r.tool.slug), ["a", "b"]);
assert.deepEqual(recommend(tools, "estudiar", "", "verified-free").map((r) => r.tool.slug), ["a"]);
assert.deepEqual(recommend(tools, "estudiar", "", "free-or-freemium").map((r) => r.tool.slug), ["a"]);
assert.equal(recommend(tools, "diseno", "", "any").length, 0);
const t = totalsByCurrency([{ name: "x", monthly: 10, currency: "EUR" }, { name: "y", monthly: 5.5, currency: "EUR" }, { name: "z", monthly: 20, currency: "USD" }, { name: "n", monthly: -1, currency: "USD" }]);
assert.deepEqual(t, [{ currency: "EUR", monthly: 15.5, yearly: 186 }, { currency: "USD", monthly: 20, yearly: 240 }]);

// Presupuesto máximo: usa plan gratuito verificado o un plan de pago publicado por debajo del límite.
const priced = [
  { ...base, slug: "p1", name: "P1", bestFor: ["estudiantes"], pricing: "De pago", lowestPaidEur: 8 },
  { ...base, slug: "p2", name: "P2", bestFor: ["estudiantes"], pricing: "De pago", lowestPaidEur: 20 },
  { ...base, slug: "p3", name: "P3", bestFor: ["estudiantes"], pricing: "De pago" },
];
assert.deepEqual(recommend(priced, "estudiar", "", "up-to-10").map((r) => r.tool.slug), ["p1"]);
assert.deepEqual(recommend(priced, "estudiar", "", "up-to-25").map((r) => r.tool.slug), ["p1", "p2"]);

// Datos: fuentes, fechas, cálculos y ausencia de superlativos o valoraciones.
const { tools: catalog } = await import("../data/tools.ts");
const { planPresets } = await import("../data/subscription-plans.ts");
const { toolProfiles } = await import("../data/tool-profiles.ts");
const { comparisonGuides } = await import("../data/comparison-guides.ts");
const { categoryGuides } = await import("../data/category-guides.ts");
const { priceSnapshots, priceChanges } = await import("../data/price-history.ts");
const { usdToEur, fx } = await import("../data/fx.ts");
const iso = /^\d{4}-\d{2}-\d{2}$/;
const slugs = new Set(catalog.map((tool) => tool.slug));
assert.equal(slugs.size, catalog.length, "slugs duplicados");
const banned = /\b(la mejor|el mejor|líder|más avanzad[oa]|más potente|más popular|increíble|perfect[oa]|excelente|revolucionari|extremadamente)\b/i;
for (const tool of catalog) {
  for (const key of ["rating", "reviewCount", "pros", "cons", "editorChoice", "featured"]) assert.equal(key in tool, false, `${tool.slug} conserva ${key}`);
  assert.ok(!banned.test(`${tool.tagline} ${tool.description}`), `superlativo en ${tool.slug}`);
}
for (const plan of planPresets) {
  assert.ok(slugs.has(plan.slug), `plan sin ficha: ${plan.id}`);
  assert.ok(iso.test(plan.checked) && /^https:\/\//.test(plan.source), `plan sin fuente o fecha: ${plan.id}`);
  assert.ok(plan.monthly >= 0 && ["EUR", "USD"].includes(plan.currency), `importe inválido: ${plan.id}`);
}
assert.equal(new Set(planPresets.map((plan) => plan.id)).size, planPresets.length, "ids de plan duplicados");
for (const [slug, profile] of Object.entries(toolProfiles)) {
  assert.ok(slugs.has(slug) && profile.slug === slug, `perfil sin ficha: ${slug}`);
  assert.ok(iso.test(profile.checked) && profile.sources.length >= 2, `perfil sin fuentes: ${slug}`);
  if (profile.corrected) assert.ok(iso.test(profile.corrected.date) && profile.corrected.date >= profile.checked && profile.corrected.scope.length > 20, `corrección sin fecha o alcance: ${slug}`);
  assert.ok(profile.sources.every((source) => /^https:\/\//.test(source.href)), `fuente no https: ${slug}`);
  for (const alt of profile.alternatives) assert.ok(slugs.has(alt.slug), `alternativa inexistente ${slug} -> ${alt.slug}`);
  assert.ok(profile.verdict.length > 80 && profile.pending.length > 0, `perfil sin conclusión o sin pendientes: ${slug}`);
}
for (const guide of Object.values(comparisonGuides)) {
  assert.ok(guide.rows.length >= 6 && guide.scenarios.length >= 4 && guide.sources.length >= 4, `comparativa incompleta: ${guide.slug}`);
  assert.ok(!guide.scenarios.every((scenario) => scenario.leaning === guide.scenarios[0].leaning), `ganador absoluto: ${guide.slug}`);
}
const categorySlugs = new Set(catalog.map((tool) => tool.category.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, "-")));
for (const slug of categorySlugs) assert.ok(categoryGuides[slug], `categoría sin criterios: ${slug}`);
const last = priceSnapshots.at(-1);
for (const plan of planPresets) assert.deepEqual(last.prices[plan.id], [plan.monthly, plan.currency], `instantánea desactualizada: ${plan.id}`);
for (const change of priceChanges) assert.ok(last.prices[change.planId] && change.source, "cambio de precio sin plan o fuente");
// Tarifas retiradas o sin fuente vigente (revalidación del 21-dic-2026): no deben volver a publicarse con precio.
const retiredPlans = [["stable-diffusion", "Stable Image Core (API)"], ["stable-diffusion", "Stable Image Ultra (API)"], ["stable-diffusion", "SD 3.5 Large (API)"], ["flux", "FLUX.1 [dev] (API)"], ["mistral-ai", "Estudiantes Pro"]];
for (const [slug, name] of retiredPlans) assert.ok(!toolProfiles[slug].plans.some((plan) => plan.name === name), `tarifa retirada publicada: ${slug} ${name}`);
assert.ok(iso.test(fx.date) && fx.source.startsWith("https://www.ecb.europa.eu/"), "tipo de cambio sin fecha o fuente del BCE");
// Conversión orientativa: 20 USD con el tipo del BCE.
assert.equal(Math.round(usdToEur(20) * 100) / 100, Math.round((20 / fx.usdPerEur) * 100) / 100);
assert.ok(usdToEur(20) > 18 && usdToEur(20) < 19);
// Investigaciones: rutas únicas, títulos cortos y únicos, fuentes https, fecha real y enlaces internos existentes.
const { researchPieces, researchChecked } = await import("../data/research.ts");
const { resources: resourceList } = await import("../data/resources.ts");
assert.equal(researchPieces.length, 10, "deben existir diez investigaciones");
const researchSlugs = new Set(researchPieces.map((piece) => piece.slug));
assert.equal(researchSlugs.size, researchPieces.length, "slugs de investigación duplicados");
assert.equal(new Set(researchPieces.map((piece) => piece.seoTitle)).size, researchPieces.length, "títulos SEO duplicados");
assert.equal(new Set(researchPieces.map((piece) => piece.description)).size, researchPieces.length, "descripciones duplicadas");
assert.ok(iso.test(researchChecked), "fecha de investigación inválida");
const internal = new Set([...resourceList.map(({ href }) => href), ...[...researchSlugs].map((slug) => `/investigaciones/${slug}`)]);
for (const piece of researchPieces) {
  assert.ok(/^[a-z0-9-]+$/.test(piece.slug), `slug inválido: ${piece.slug}`);
  assert.ok(piece.seoTitle.length <= 60, `título SEO largo: ${piece.slug}`);
  assert.ok(piece.description.length >= 90 && piece.description.length <= 160, `descripción fuera de rango: ${piece.slug}`);
  assert.ok(iso.test(piece.checked) && piece.sources.length >= 2, `investigación sin fecha o fuentes: ${piece.slug}`);
  assert.ok(piece.sources.every((source) => /^https:\/\//.test(source.href)), `fuente no https: ${piece.slug}`);
  assert.ok(piece.method.length && piece.limitations.length && piece.findings.length && piece.tables.length, `investigación incompleta: ${piece.slug}`);
  for (const table of piece.tables) for (const row of table.rows) assert.equal(row.length, table.head.length, `fila descuadrada en ${piece.slug}: ${table.caption}`);
  for (const link of piece.related) assert.ok(internal.has(link.href), `enlace relacionado inexistente en ${piece.slug}: ${link.href}`);
  for (const slug of piece.tools) assert.ok(slugs.has(slug), `herramienta citada sin ficha en ${piece.slug}: ${slug}`);
  assert.equal(new Set(piece.tools).size, piece.tools.length, `herramientas repetidas en ${piece.slug}`);
  if (piece.rechecked) {
    assert.ok(iso.test(piece.rechecked.date) && piece.rechecked.date >= piece.checked, `revalidación con fecha inválida: ${piece.slug}`);
    assert.ok(piece.rechecked.summary.length > 40, `revalidación sin resumen: ${piece.slug}`);
  }
  if (piece.example) assert.ok(piece.example.steps.length >= 2, `ejemplo incompleto: ${piece.slug}`);
  const text = [...piece.findings, ...piece.tables.flatMap((table) => table.rows.flat()), ...(piece.example?.steps ?? [])].join(" ");
  assert.ok(!/NaN|undefined|Infinity|\b0,00 US\$/.test(text), `cálculo inválido en ${piece.slug}`);
  assert.ok(!banned.test([piece.title, piece.description, ...piece.findings].join(" ")), `superlativo en ${piece.slug}`);
}

console.log("ok");
