// Regresión en navegador de las calculadoras (un campo inválido muestra el error y ningún resultado; el 0 es válido)
// y de desbordamiento a 320 px en las páginas con tablas anchas.
// Usa el mismo entorno que browser-check.mjs; no instala nada.
// AIATLAS_QA_MODULES=/ruta/package.json AIATLAS_BROWSER=/ruta/navegador AIATLAS_BASE=http://localhost:3917 node scripts/check-forms.mjs
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const modules = process.env.AIATLAS_QA_MODULES;
const base = process.env.AIATLAS_BASE ?? "http://127.0.0.1:3175";
if (!modules) throw new Error("Configura AIATLAS_QA_MODULES con la ruta del package.json que contiene Playwright");
const { chromium } = createRequire(modules)("playwright-core");
const browser = await chromium.launch({ executablePath: process.env.AIATLAS_BROWSER, headless: true });
let checks = 0;
const ok = (condition, message) => { checks++; assert.ok(condition, message); };
try {
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto(`${base}/recursos/calculadora-coste-tokens`, { waitUntil: "networkidle" });
  const section = page.locator("#api-o-suscripcion");
  const table = section.locator("table");
  ok(await table.count() === 1, "sin resultado con los valores iniciales");
  for (const label of ["Mensajes al día", "Días de uso al mes", "Tokens de entrada", "Tokens de respuesta"]) {
    const input = section.getByLabel(label);
    const initial = await input.inputValue();
    for (const bad of ["", "abc", "-1", "999999999", "1.000,5"]) {
      await input.fill(bad);
      ok(await table.count() === 0, `${label}=«${bad}» deja resultados visibles`);
      ok(await input.getAttribute("aria-invalid") === "true", `${label}=«${bad}» sin aria-invalid`);
      const id = await input.getAttribute("aria-describedby");
      ok(Boolean(id) && (await section.locator(`[id="${id}"]`).innerText()).startsWith("Error:"), `${label}=«${bad}» sin mensaje asociado`);
      ok(await input.inputValue() === bad, `${label} cambió lo escrito`);
      ok(!/mensajes al día\./.test(await section.innerText()), "queda un punto de equilibrio visible");
    }
    await input.fill("0");
    ok(await table.count() === 1 && await input.getAttribute("aria-invalid") === null, `${label}=0 se rechaza`);
    await input.fill(initial);
  }
  await section.getByLabel("Mensajes al día").fill("0");
  ok((await section.innerText()).includes("no hay consumo"), "con 0 mensajes se declara un ganador");

  await page.goto(`${base}/recursos/simulador-coste-lote`, { waitUntil: "networkidle" });
  const results = page.locator("table");
  const hours = page.getByLabel("Horas de grabación por lote");
  for (const bad of ["", "abc", "-5", "99999999"]) {
    await hours.fill(bad);
    ok(await results.count() === 0, `horas=«${bad}» deja resultados`);
    ok((await page.getByRole("status").innerText()).startsWith("Corrige"), `horas=«${bad}» sin aviso de estado`);
    ok(await hours.getAttribute("aria-invalid") === "true", "horas sin aria-invalid");
  }
  await hours.fill("0");
  ok(await results.count() === 1, "0 horas debe calcular");
  // Un error en un campo de otro tipo de trabajo, oculto, no bloquea el actual.
  await hours.fill("abc");
  await page.getByLabel("Tipo de trabajo").selectOption("image");
  ok(await results.count() === 1, "un campo oculto bloquea el cálculo");
  await page.getByRole("button", { name: "100 h de entrevistas" }).click();
  ok(await results.count() === 1 && await hours.inputValue() === "100", "el escenario no limpia el error");
  // Las tablas anchas se desplazan dentro de su zona; la página nunca en horizontal.
  await page.setViewportSize({ width: 320, height: 800 });
  for (const path of ["/app/mejor-ia-para-estudiar", "/rankings/programar", "/rankings/escribir", "/recursos/simulador-coste-lote", "/recursos/calculadora-coste-tokens"]) {
    await page.goto(base + path, { waitUntil: "networkidle" });
    ok(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth) <= 0, `${path} desborda a 320 px`);
  }
  ok(errors.length === 0, errors.join(" "));
  console.log(`ok: ${checks} comprobaciones de formularios`);
} finally {
  await browser.close();
}
