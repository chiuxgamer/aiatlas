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
const { readFileSync, existsSync } = await import("node:fs");
const catalogSource = readFileSync(new URL("../lib/catalog.ts", import.meta.url), "utf8");
const rankingSlugs = new Set([...catalogSource.matchAll(/\{ slug: "([a-z-]+)", title:/g)].map((m) => m[1]));
for (const slug of rankingSlugs) internal.add(`/rankings/${slug}`);
// Rutas estáticas: existen si hay un page.tsx en la misma ruta de app/.
for (const piece of researchPieces) for (const { href } of piece.related) if (existsSync(new URL(`../app${href}/page.tsx`, import.meta.url))) internal.add(href);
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

// URL antiguas: alias 301/308 solo hacia un destino equivalente y 404 para las que no lo tienen.
const { urlAliases, goneWithoutEquivalent } = await import("../lib/url-aliases.ts");
const aliasSources = new Set(urlAliases.map(({ source }) => source));
assert.equal(aliasSources.size, urlAliases.length, "alias duplicados");
assert.ok(readFileSync(new URL("../next.config.ts", import.meta.url), "utf8").includes("urlAliases.map"), "next.config.ts no usa la lista de alias");
for (const alias of urlAliases) {
  assert.ok(alias.source.startsWith("/") && alias.destination.startsWith("/"), `alias no relativo: ${alias.source}`);
  assert.notEqual(alias.destination, "/", `alias a portada: ${alias.source}`);
  assert.ok(!aliasSources.has(alias.destination), `cadena de redirecciones: ${alias.source}`);
  assert.ok([301, 308].includes(alias.statusCode) && alias.reason.length > 20, `alias sin estado o motivo: ${alias.source}`);
  const tool = alias.source.match(/^\/herramienta\/([a-z0-9-]+)$/)?.[1];
  if (tool) assert.ok(!slugs.has(tool), `el alias ${alias.source} taparía una ficha existente`);
  const target = alias.destination.match(/^\/herramienta\/([a-z0-9-]+)$/)?.[1];
  if (target) assert.ok(slugs.has(target), `alias hacia ficha inexistente: ${alias.destination}`);
  else assert.ok(existsSync(new URL(`../app${alias.destination}/page.tsx`, import.meta.url)), `alias hacia ruta inexistente: ${alias.destination}`);
}
assert.deepEqual(urlAliases.find(({ source }) => source === "/herramienta/codeium")?.destination, "/herramienta/windsurf");
assert.equal(urlAliases.find(({ source }) => source === "/mejor-ia-para-estudiar")?.statusCode, 308, "la redirección histórica de estudio cambió de estado");
for (const path of goneWithoutEquivalent) {
  assert.ok(!aliasSources.has(path), `${path} no tiene equivalente: debe dar 404, no redirigir`);
  assert.ok(!existsSync(new URL(`../app${path}`, import.meta.url)), `${path} tiene ruta propia`);
}
assert.ok(!existsSync(new URL("../app/[slug]", import.meta.url)), "una ruta dinámica en la raíz convertiría /5, /10 o /100 en páginas");
// Codeium se fusionó con Windsurf: sin ficha ni referencias internas, y la ficha de Windsurf lo explica.
assert.ok(!slugs.has("codeium") && !toolProfiles.codeium, "Codeium sigue en el catálogo");
for (const tool of catalog) assert.ok(!(tool.relatedTools ?? []).includes("codeium"), `${tool.slug} enlaza a codeium`);
assert.match(toolProfiles.windsurf.does, /Codeium/, "la ficha de Windsurf no explica el cambio de nombre");

// Fechas de comparativas: «updated» solo para cambios reales posteriores a la verificación completa.
const { guideModified } = await import("../data/comparison-guides.ts");
for (const guide of Object.values(comparisonGuides)) {
  if (guide.updated) assert.ok(iso.test(guide.updated.date) && guide.updated.date > guide.checked && guide.updated.scope.length > 20, `fecha de actualización inválida: ${guide.slug}`);
  assert.equal(guideModified(guide), guide.updated?.date ?? guide.checked);
}
assert.equal(comparisonGuides["chatgpt-vs-gemini"].updated?.date, "2026-12-21");
assert.equal(comparisonGuides["claude-vs-gemini"].updated?.date, "2026-12-21");
assert.equal(comparisonGuides["cursor-vs-github-copilot"].updated, undefined, "Cursor vs Copilot no se revalidó");

// Promociones y tarifas sin revalidar: visibles, con fecha y coherentes con la revalidación.
const { pricesRechecked } = await import("../data/subscription-plans.ts");
for (const plan of planPresets) {
  if (plan.promo) {
    assert.ok(plan.promo.text.length > 5, `promoción sin texto: ${plan.id}`);
    if (plan.promo.until) assert.ok(iso.test(plan.promo.until) && plan.promo.until >= plan.checked, `fecha de fin de promoción inválida: ${plan.id}`);
  }
  if (plan.notRechecked) assert.ok(plan.checked < pricesRechecked && plan.notRechecked.length > 20, `marca de no revalidado incoherente: ${plan.id}`);
  if (plan.checked === pricesRechecked) assert.ok(!plan.notRechecked, `${plan.id} está revalidado y marcado como no revalidado`);
}
assert.equal(planPresets.filter((plan) => plan.notRechecked).length, 7, "Firefly, CapCut y Perplexity deben avisar de que no se revalidaron");
assert.ok(planPresets.filter(({ slug }) => slug === "suno").every((plan) => plan.checked === pricesRechecked && !plan.notRechecked), "Suno se revalidó el 21-dic");
for (const plan of planPresets) if (plan.promo) assert.ok(!/primer mes|oferta/i.test(plan.note), `la promoción de ${plan.id} también está en la nota y no caducaría`);
assert.equal(planPresets.find(({ id }) => id === "elevenlabs-starter").promo?.until, "2026-12-29");
for (const profile of Object.values(toolProfiles)) if (profile.notRechecked) assert.ok(iso.test(profile.notRechecked.date) && profile.notRechecked.reason.length > 20, `aviso de precios sin revalidar inválido: ${profile.slug}`);
for (const slug of ["perplexity", "ideogram", "lovable"]) assert.ok(toolProfiles[slug].notRechecked, `${slug} debe avisar de que sus precios no se revalidaron`);

// Caducidad de promociones en hora peninsular española (último día incluido).
const { dayIn, promoActive } = await import("../lib/promo.ts");
assert.equal(dayIn(new Date("2026-12-29T22:59:00Z")), "2026-12-29");
assert.equal(dayIn(new Date("2026-12-29T23:00:00Z")), "2026-12-30");
assert.equal(dayIn(new Date("2027-07-01T21:59:00Z")), "2027-07-01", "horario de verano");
const promo = { text: "x", until: "2026-12-29" };
assert.ok(promoActive(promo, dayIn(new Date("2026-12-29T22:59:00Z"))));
assert.ok(!promoActive(promo, dayIn(new Date("2026-12-29T23:00:00Z"))), "la promoción debe ocultarse el 30 a las 00:00 de Madrid");
assert.ok(promoActive({ text: "sin fin" }, "2030-01-01") && !promoActive(undefined, "2026-01-01"));

// Suno vs Udio: comparativa completa con fuentes oficiales y ejercicio, sin resultados propios.
const sunoUdio = comparisonGuides["suno-vs-udio"];
assert.ok(sunoUdio && sunoUdio.checked === "2026-12-21" && sunoUdio.rows.length >= 8 && sunoUdio.practice?.steps.length >= 3, "Suno vs Udio incompleta");
assert.ok(sunoUdio.sources.length >= 8 && sunoUdio.sources.every(({ href }) => /^https:\/\/(suno\.com|help\.suno\.com|help\.udio\.com)\//.test(href)), "Suno vs Udio con fuentes no oficiales");
assert.ok(sunoUdio.rows.some(({ right }) => /desactivada/.test(right)), "falta la descarga desactivada de Udio");
assert.ok(toolProfiles.udio.corrected && toolProfiles.suno.corrected && !toolProfiles.suno.notRechecked);
// Udio no permite descargar (ayuda oficial, 17-feb-2026): sus usos no deben sugerir un archivo para publicar fuera de udio.com.
assert.ok(!catalog.find(({ slug }) => slug === "udio").useCases.some((useCase) => /publicidad|contenido|descarga/i.test(useCase)), "los usos de Udio sugieren una descarga no disponible");

// Derechos de Suno: sin permisos absolutos; plan al crear, descarga permitida y licencia distinta de copyright.
const sunoText = JSON.stringify([sunoUdio, toolProfiles.suno]);
assert.ok(!/Free 0 descargas|son perpetuos|ni descargas ni uso comercial|no incluye descargas/.test(sunoText), "afirmación absoluta sobre Suno");
assert.match(sunoText, /creaste la canción/);
assert.match(sunoText, /derecho de autor/);
for (const id of ["13876865", "13926209", "13614785", "2425729"]) for (const entry of [sunoUdio, toolProfiles.suno]) assert.ok(entry.sources.some(({ href }) => href.endsWith(id)), `falta la fuente de Suno ${id}`);

// Imagen: discrepancia de Leonardo, precios sin mezclar y comparativa completa sin datos presentados como leídos.
const { toolFacts } = await import("../data/tool-facts.ts");
const mjGuide = comparisonGuides["midjourney-vs-leonardo-ai"];
const { leonardo, midjourney } = toolProfiles;
assert.ok(mjGuide && mjGuide.rows.length >= 7 && mjGuide.rows.length <= 10 && mjGuide.practice.steps.length >= 3 && mjGuide.supplied, "Midjourney vs Leonardo sigue en preparación");
const privacyRow = mjGuide.rows.find(({ criterion }) => criterion === "Imágenes privadas");
assert.ok(/cualquiera/.test(privacyRow.right) && /reserva a los planes de pago/.test(privacyRow.right) && /Sin resolver/.test(privacyRow.right), "se perdió la discrepancia del modo privado de Leonardo");
assert.ok(/plan gratuito/.test(leonardo.specifics.find(({ label }) => label === "Imágenes públicas o privadas").value + leonardo.verdict));
assert.deepEqual(midjourney.plans.map(({ usd }) => usd), [10, 30, 60, 120]);
assert.deepEqual(leonardo.plans.map(({ usd }) => usd), [0, 12, 30, 60]);
assert.ok(midjourney.supplied.all && midjourney.sources.every((source) => source.supplied), "Midjourney presenta como leídas fuentes que no se leyeron");
assert.ok(leonardo.sources.filter((source) => source.supplied).every(({ href }) => href.startsWith("https://leonardo.ai/")));
assert.ok(mjGuide.sources.filter((source) => !source.supplied).every(({ href }) => href.startsWith("https://intercom.help/leonardo-ai/")));
assert.ok(!toolFacts.midjourney && !/wikipedia/i.test(JSON.stringify([midjourney, catalog.find(({ slug }) => slug === "midjourney")])), "Midjourney sigue dependiendo de Wikipedia");
assert.ok(!planPresets.some(({ slug }) => slug === "midjourney" || slug === "leonardo"), "precios sin comprobar en la calculadora");

const rightsPiece = researchPieces.find(({ slug }) => slug === "derechos-de-uso-comercial-herramientas-ia");
const rightsCounts = {};
for (const row of rightsPiece.tables[0].rows) rightsCounts[row[1]] = (rightsCounts[row[1]] ?? 0) + 1;
const noConsta = rightsCounts["No consta en las páginas leídas"];
assert.equal(rightsPiece.findings.join(" ").includes("Es la categoría más frecuente"), noConsta === Math.max(...Object.values(rightsCounts)), "la investigación afirma una categoría más frecuente que no lo es");

// Matriz de privacidad: cada etiqueta apunta a una frase real de la ficha y ninguna afirma más que ella.
const { trainingUse, trainingLabels } = await import("../data/training-use.ts");
assert.deepEqual(Object.keys(toolProfiles).filter((slug) => !trainingUse[slug]), [], "fichas sin clasificar en la matriz de privacidad");
for (const [slug, { status, line }] of Object.entries(trainingUse)) {
  const evidence = toolProfiles[slug]?.privacy[line];
  assert.ok(evidence && trainingLabels[status], `evidencia inexistente: ${slug}`);
  if (status !== "no-consta") assert.match(evidence, /entren|mejorar|productos|modelos|datos/i, `la frase de ${slug} no habla del uso de datos`);
  if (status === "no-entrena") assert.match(evidence, /no (se )?(usan?|utiliza|indica|cita|dicen)|no usa|aren't used|prohibido entrenar|retención cero/i, `${slug} marcado como «no entrena» sin una negación en la fuente`);
  if (status === "contradiccion") assert.match(evidence, /[Cc]ontradicción/, `${slug} sin contradicción documentada`);
}

// API frente a suscripción: cifras y extremos.
const { apiVsSubscription } = await import("../lib/api-vs-subscription.ts");
const use = { messagesPerDay: 100, daysPerMonth: 20, inputTokens: 1_000_000, outputTokens: 0 };
assert.deepEqual([apiVsSubscription(use, { input: 1, output: 5 }, 20).apiPerMonth, apiVsSubscription(use, { input: 1, output: 5 }, 20).breakEvenPerDay], [2000, 1]);
assert.equal(apiVsSubscription({ ...use, messagesPerDay: 0 }, { input: 1, output: 5 }, 20).apiPerMonth, 0);
assert.equal(apiVsSubscription({ ...use, daysPerMonth: 0 }, { input: 1, output: 5 }, 20).breakEvenPerDay, null);
assert.equal(apiVsSubscription({ ...use, inputTokens: 0 }, { input: 1, output: 5 }, 20).breakEvenPerDay, null);
// Entradas: vacío, texto, negativos, fuera de rango y millares ambiguos son errores; el 0 escrito es válido.
const { parseNumber } = await import("../lib/validate-number.ts");
const { readChatUse } = await import("../lib/api-vs-subscription.ts");
for (const raw of ["", "   ", "abc", "-1", "101", "1.000,5", "1,000,0", "1e3", "Infinity", "NaN", "0x10"]) assert.ok(parseNumber(raw, { min: 0, max: 100 }).error, `«${raw}» debería ser un error`);
for (const [raw, value] of [["0", 0], ["100", 100], ["1,5", 1.5], ["1.5", 1.5], [" 7 ", 7]]) assert.deepEqual(parseNumber(raw, { min: 0, max: 100 }), { value });
assert.ok(parseNumber("1,5", { min: 0, max: 100, integer: true }).error);
const chat = { messagesPerDay: "30", daysPerMonth: "22", inputTokens: "2000", outputTokens: "500" };
assert.equal(readChatUse(chat).use.messagesPerDay, 30);
for (const [key, raw] of [["messagesPerDay", ""], ["daysPerMonth", "32"], ["inputTokens", "-1"], ["outputTokens", "2000001"]]) {
  const read = readChatUse({ ...chat, [key]: raw });
  assert.equal(read.use, null, `${key}=«${raw}» produce un resultado`);
  assert.deepEqual(Object.keys(read.errors), [key]);
}
assert.equal(apiVsSubscription(readChatUse({ ...chat, messagesPerDay: "0" }).use, { input: 1, output: 5 }, 20).apiPerMonth, 0);

// Hojas de decisión: cinco respuestas con fuente oficial https y estado coherente.
const { decisionSheets, sheetQuestions } = await import("../data/decision-sheets.ts");
assert.ok(Object.keys(decisionSheets).length >= 6 && Object.keys(decisionSheets).length <= 18, "entre 6 y 18 hojas");
for (const [slug, sheet] of Object.entries(decisionSheets)) {
  assert.ok(slugs.has(slug) && sheet.slug === slug && iso.test(sheet.checked) && sheet.unknown.length >= 1, `hoja incompleta: ${slug}`);
  assert.deepEqual(Object.keys(sheet.items).sort(), Object.keys(sheetQuestions).sort(), `preguntas de ${slug}`);
  for (const item of Object.values(sheet.items)) assert.ok(item.sources.length && item.sources.every((source) => source.href.startsWith("https://")), `respuesta sin fuente en ${slug}`);
  if (sheet.items.coste.status === "no-leido") assert.ok(!/\d+([.,]\d+)? ?(€|USD)/.test(sheet.items.coste.answer), `${slug} publica una cifra de una página no leída`);
}
assert.match(decisionSheets.kling.items.comercial.answer, /permiso escrito/, "se perdió la restricción comercial de Kling");
// Fuentes con clase y versión: las respuestas sobre entrenamiento citan condiciones, privacidad o ayuda, nunca precios.
for (const [slug, sheet] of Object.entries(decisionSheets)) {
  for (const item of Object.values(sheet.items)) for (const source of item.sources) assert.ok(["condiciones", "privacidad", "precios", "ayuda", "licencia", "web"].includes(source.kind), `fuente sin clase en ${slug}`);
  // Una página informativa solo vale si la respuesta avisa de que no son las condiciones.
  assert.ok(sheet.items.entrenamiento.sources.every((source) => ["condiciones", "privacidad", "ayuda"].includes(source.kind)) || /página informativa, no las condiciones/.test(sheet.items.entrenamiento.answer), `${slug}: el entrenamiento se apoya en una fuente que no lo regula`);
}
assert.match(decisionSheets.higgsfield.items.entrenamiento.answer, /empresa/, "se perdió la excepción de empresa de Higgsfield");
assert.match(decisionSheets.kling.items.entrenamiento.answer, /no nombra las salidas/);

// Simulador por lotes: casos calculados a mano, tramos, redondeo, exclusiones y entradas extremas.
const { estimate, parseField, clean, limits } = await import("../lib/batch-cost.ts");
const { batchRows, excludedRates } = await import("../data/batch-rates.ts");
const { baseInput, rank, scenarios } = await import("../lib/batch-experiments.ts");
const input = (over = {}) => ({ ...baseInput, batch: false, ...over });
const row = (part) => batchRows.find((item) => item.label.includes(part)).pricing;
const usdOf = (pricing, over) => { const result = estimate(pricing, input(over)); assert.ok(!("excluded" in result), result.excluded); return [result.low, result.high]; };
// Audio: 100 h × 0,15 = 15; estéreo factura el doble; 0,0043 USD/min × 60 = 0,258 USD/h sin ruido de coma flotante.
assert.deepEqual(usdOf(row("Universal-2")), [15, 15]);
assert.deepEqual(usdOf(row("Universal-2"), { channels: 2, retryPct: 10 }), [33, 33]);
assert.deepEqual(usdOf(row("Nova-3 monolingüe")), [25.8, 25.8]);
assert.deepEqual(usdOf(row("Universal-2"), { hours: 1 / 3600 }), [0.00004167, 0.00004167]);
assert.equal(clean(0.1 + 0.2), 0.3);
// Texto: 1.000 × (10.000 × 1 + 500 × 5) / 1e6 = 12,5; lotes al 50 %; tramo largo de Terra; exclusión sin dato.
assert.deepEqual(usdOf(row("Terra")), [12.5, 12.5]);
assert.deepEqual(usdOf(row("Terra"), { batch: true }), [6.25, 6.25]);
assert.deepEqual(usdOf(row("Terra"), { items: 1, inputTokens: 272_000, outputTokens: 0 }), [0.272, 0.272]);
assert.deepEqual(usdOf(row("Terra"), { items: 1, inputTokens: 272_001, outputTokens: 0 }), [0.544002, 0.544002]);
assert.deepEqual(usdOf(row("Hydrogen"), { batch: true }), usdOf(row("Hydrogen")), "descuento por lotes no comprobado");
assert.ok("excluded" in estimate(row("Hydrogen"), input({ inputTokens: 200_001 })));
// Imagen: 1024×1024 son 1 MP o 2 MP según la definición; 1000×1000 no tiene duda; los niveles excluyen lo no cubierto.
assert.deepEqual(usdOf(row("schnell")), [1.5, 3]);
assert.deepEqual(usdOf(row("schnell"), { width: 1000, height: 1000 }), [1.5, 1.5]);
assert.deepEqual(usdOf(row("Klein")), [4.5, 4.5]);
assert.ok("excluded" in estimate(row("Klein"), input({ width: 1025 })));
assert.deepEqual(usdOf(row("FLUX.2"), { images: 10, width: 2048, height: 1024 }), [0.45, 0.45]);
assert.ok("excluded" in estimate(row("FLUX.2"), input({ width: 4096, height: 4096 })));
// Entradas extremas y no válidas: error sin valor; los límites exactos son válidos.
for (const [key, [min, max]] of Object.entries(limits)) {
  for (const raw of ["", "abc", "-1e99", "NaN", "Infinity", String(min - 1), String(max + 1)]) {
    const result = parseField(key, raw);
    assert.ok(result.error && result.value === undefined, `${key} con «${raw}» no debe dar un valor`);
  }
  assert.equal(parseField(key, String(min)).value, min);
  assert.equal(parseField(key, String(max)).value, max);
  assert.deepEqual(parseField(key, undefined), { value: limits[key][2] });
}
assert.equal(parseField("hours", "1,5").value, 1.5, "coma decimal");
assert.ok(parseField("images", "1,5").error, "imágenes fraccionarias");
const huge = input(Object.fromEntries(Object.entries(limits).map(([key, [, max]]) => [key, max])));
for (const item of batchRows) { const result = estimate(item.pricing, huge); assert.ok("excluded" in result || Number.isFinite(result.high), item.label); }
for (const item of batchRows) { const result = estimate(item.pricing, input({ hours: 0, items: 0, images: 0 })); assert.ok("excluded" in result || result.high === 0, `coste sin trabajo: ${item.label}`); }
assert.ok(batchRows.every((item) => item.source.startsWith("https://") && iso.test(item.date) && item.unit && item.rule.length > 20), "tarifa sin unidad, regla, fuente o fecha");
assert.ok(excludedRates.length >= 4 && excludedRates.every((item) => item.reason.length > 15));
for (const scenario of scenarios) assert.ok(rank(scenario.kind, scenario.input).length >= 3, scenario.id);

// Flujos de trabajo: completos, con fuentes oficiales y sin presentarse como probados.
const { workflows } = await import("../data/workflows.ts");
for (const [slug, flow] of Object.entries(workflows)) {
  assert.ok(flow.slug === slug && slugs.has(slug) && (decisionSheets[slug] || toolProfiles[slug]) && iso.test(flow.checked), `flujo sin ficha o fecha: ${slug}`);
  if (flow.compare) assert.ok(flow.compare.rows.length >= 2 && flow.compare.rows.every((row) => row.values.length === flow.compare.columns.length), `tabla descuadrada: ${slug}`);
  assert.ok(flow.input.length > 60 && flow.steps.length >= 3 && flow.expected.length >= 2 && flow.problems.length >= 1, `flujo incompleto: ${slug}`);
  assert.ok(flow.problems.every((problem) => problem.source.href.startsWith("https://")), `problema sin fuente: ${slug}`);
  assert.ok(!/hemos probado|nuestra prueba|en nuestras pruebas|obtuvimos/i.test(JSON.stringify(flow)), `${slug} afirma una experiencia que no ocurrió`);
}
// Presupuesto de Runway: 18 clips de 5 s son 1.080 créditos con Gen-4.5 y 450 con Turbo.
assert.match(workflows.runway.expected[0], /1080 créditos\. No cabe/);
assert.match(workflows.runway.expected[1], /450 créditos\. Cabe y sobran 175/);
assert.match(workflows.runway.expected[2], /salen 2 clips/);
// Las respuestas del ejemplo de gastos salen de la propia entrada.
const rows = workflows.chatgpt.input.split("\n\n")[0].split("\n").slice(1).map((line) => line.split(","));
const sum = (filter) => rows.filter(filter).reduce((total, row) => total + Number(row[2]), 0);
assert.deepEqual(["software", "viajes", "material"].map((c) => sum((r) => r[0] === c)), [220, 310, 100]);
assert.deepEqual([sum((r) => r[1] === "enero"), sum((r) => r[1] === "febrero"), sum(() => true)], [475.75, 154.25, 630]);
assert.equal(rows.filter((r) => Number(r[2]) === 0).length, 1);

// Titularidad del resultado y licencia del servicio son cosas distintas, en la investigación y en la ficha.
const beautiful = researchPieces.find(({ slug }) => slug === "derechos-de-uso-comercial-herramientas-ia").tables[0].rows.find(([name]) => name === "Beautiful.ai");
assert.match(beautiful[2], /licencia del servicio/, "la nota de Beautiful.ai vuelve a mezclar servicio y resultado");
assert.match(toolProfiles["beautiful-ai"].commercial[1], /licencia del servicio/);

// Midjourney: anual = 12 meses al 80 %; datos aportados, nunca presentados como leídos.
const annual = midjourney.plans.map((plan) => Number(plan.note.match(/pago anual, ([\d.]+) USD/)[1].replace(".", "")));
assert.deepEqual(annual, midjourney.plans.map((plan) => plan.usd * 0.8 * 12));
assert.ok(midjourney.sources.length === 4 && midjourney.sources.every((source) => source.supplied));
assert.match(midjourney.supplied.note, /no los ha comprobado/);
assert.match(leonardo.supplied.note, /8\.3 a 8\.7.*4 de diciembre de 2026/);
assert.ok(!/por defecto (es|está) (privad|públic)/i.test(JSON.stringify([leonardo, mjGuide])), "se afirma un modo predeterminado de Leonardo");

// Hailuo: sus condiciones limitan el servicio a uso no comercial; el catálogo no debe sugerir lo contrario.
assert.match(decisionSheets.hailuo.items.comercial.answer, /no comercial/);
assert.ok(!catalog.find(({ slug }) => slug === "hailuo").useCases.some((useCase) => /publicidad|marketing|redes|creadores/i.test(useCase)), "los usos de Hailuo sugieren uso comercial");
assert.match(decisionSheets.luma.items.comercial.answer, /suscripción activa/);
assert.ok(!/wikipedia/i.test(JSON.stringify(toolFacts.luma)), "Luma vuelve a depender de Wikipedia");

// Identificadores antiguos que sí se publicaron (Search Console, 404).
assert.equal(urlAliases.find(({ source }) => source === "/herramienta/kling-ai")?.destination, "/herramienta/kling");
assert.equal(urlAliases.find(({ source }) => source === "/herramienta/leonardo-ai")?.destination, "/herramienta/leonardo");
assert.ok(goneWithoutEquivalent.includes("/herramienta/notion-ai") && !slugs.has("notion-ai"));

// Comparación de categoría: cubre exactamente las herramientas de la categoría, con ficha.
const { categoryCompare } = await import("../data/category-compare.ts");
assert.deepEqual(categoryCompare.programacion.rows.map((row) => row.slug).sort(), catalog.filter((tool) => tool.category === "Programación").map((tool) => tool.slug).sort(), "la comparación de programación no cubre la categoría");
assert.ok(categoryCompare.programacion.rows.every((row) => toolProfiles[row.slug]));
assert.equal(Math.round((10 + 20) * 1.21 * 100) / 100, 36.3, "el resultado esperado de la prueba está mal calculado");
// ads.txt: una línea válida y coherente con la etiqueta de cuenta de AdSense.
const adsTxt = readFileSync(new URL("../public/ads.txt", import.meta.url), "utf8").trim().split("\n");
assert.equal(adsTxt.length, 1);
assert.match(adsTxt[0], /^google\.com, pub-\d{16}, DIRECT, f08c47fec0942fa0$/);
const publisher = adsTxt[0].split(", ")[1];
assert.ok(["../app/layout.tsx", "../components/adsense-consent.tsx", "../lib/seo.ts"].some((file) => existsSync(new URL(file, import.meta.url)) && readFileSync(new URL(file, import.meta.url), "utf8").includes(publisher)), "el editor de ads.txt no aparece en el código del sitio");

// Cifras de las guías nuevas, calculadas a mano y contrastadas con las fichas.
const { deepseekFlash, lovableExamples } = await import("../data/workflows.ts");
assert.match(workflows.deepseek.expected[1], /0,48 USD fuera de pico y 0,96 USD en pico/);
assert.equal(toolProfiles.deepseek.plans.find((plan) => plan.name === "API · deepseek-flash, salida").usd, deepseekFlash.output.off);
assert.equal(toolProfiles.deepseek.plans.find((plan) => plan.name === "API · deepseek-flash, entrada sin caché").usd, deepseekFlash.input.off);
assert.ok(lovableExamples.landing + lovableExamples.auth + 3 * lovableExamples.tweak <= 5);
assert.match(workflows.lovable.expected[2], /4,70 créditos/);
const seeded = workflows.grammarly.input;
for (const error of ["emos", "envio", "Habían", "asique", "vamos ha"]) assert.ok(seeded.includes(error), `falta el error sembrado ${error}`);
assert.equal(trainingUse["microsoft-copilot"].status, "depende", "Copilot de consumo no puede figurar como «no entrena»");
assert.match(toolProfiles["microsoft-copilot"].privacy[0], /para entrenar/);

// Utilidades de check:routes.
const { metaNoindex, headerNoindex, researchArticleIssues } = await import("../lib/seo-checks.ts");
assert.ok(metaNoindex('<meta content="NOINDEX, follow" name="Robots">') && metaNoindex("<meta name='googlebot' content='none'>"));
assert.ok(!metaNoindex('<meta name="robots" content="index, follow, max-image-preview:large"><meta name="description" content="noindex">'));
assert.ok(headerNoindex("googlebot: noindex") && !headerNoindex("index, max-image-preview:none") && !headerNoindex(null));
const okArticle = { "@type": "Article", author: { name: "R", url: "https://x/a" }, dateModified: "2026-12-21", mainEntityOfPage: "u" };
assert.deepEqual(researchArticleIssues([okArticle], { url: "u", lastmod: "2026-12-21", today: "2026-12-22" }), []);
assert.equal(researchArticleIssues([{ ...okArticle, author: undefined, dateModified: "2027-01-01" }], { url: "u", today: "2026-12-22" }).length, 2);

// Guías por tarea: herramientas del catálogo y de su ranking, con prueba reproducible.
const { taskGuides, taskGuidesUpdated } = await import("../data/task-guides.ts");
assert.ok(iso.test(taskGuidesUpdated));
for (const [task, guide] of Object.entries(taskGuides)) {
  assert.ok(guide.practice.steps.length >= 3 && guide.beforePaying.length >= 1, `guía por tarea incompleta: ${task}`);
  for (const slug of guide.tools) {
    const tool = catalog.find((entry) => entry.slug === slug);
    assert.ok(tool?.bestFor?.includes(task), `${slug} no figura en el ranking de ${task}`);
    assert.ok(toolProfiles[slug] || planPresets.some((plan) => plan.slug === slug), `${slug} no tiene datos verificados para la tabla`);
  }
}

console.log("ok");
