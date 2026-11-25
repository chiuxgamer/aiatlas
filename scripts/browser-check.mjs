import assert from "node:assert/strict";
import { createRequire } from "node:module";

const modules = process.env.AIATLAS_QA_MODULES;
const executablePath = process.env.AIATLAS_BROWSER;
const base = process.env.AIATLAS_BASE ?? "http://127.0.0.1:3175";
if (!modules) throw new Error("Configura AIATLAS_QA_MODULES con la ruta del package.json que contiene Playwright y axe");
const localRequire = createRequire(modules);
const { chromium } = localRequire("playwright-core");
const browser = await chromium.launch({ executablePath, headless: true, args: ["--disable-background-networking"] });
const toolGuides = ["gemini", "n8n", "kling", "capcut-ai", "adobe-firefly", "poe", "gamma", "higgsfield", "comfyui", "chatgpt", "notebooklm", "runway"]
  .map((slug) => `/herramienta/${slug}`);
const newsAdded = [
  "google-gemini-4-neon", "anthropic-claude-fable-mythos-5-2", "nvidia-resultados-tercer-trimestre-fiscal-2027",
  "microsoft-ignite-copilot-workspaces", "openai-gpt-6-2-astra-sol-api",
  "openai-gpt-6-2-chat", "google-deepmind-humanitys-first-exam",
].map((slug) => `/noticias/${slug}`);
const routes = [
  "/", "/noticias", "/noticias/openai-gpt-6-1-terra", "/noticias/temas/nvidia",
  ...newsAdded, ...toolGuides,
  "/blog", "/blog/mejor-ia-para-estudiar", "/blog/mejores-ia-gratis",
  "/comparativas", "/comparativas/chatgpt-vs-claude", "/comparativas/suno-vs-udio",
  "/herramientas",
  "/categorias/imagen", "/rankings/estudiar", "/rankings/trabajo",
  "/recursos", "/recursos/calculadora-coste-tokens", "/recursos/generador-prompts",
  "/buscar?q=Claude", "/privacidad", "/contacto", "/sobre-nosotros", "/autores", "/autores/jaime-gamito-rivas",
  "/autores/redaccion", "/politica-editorial", "/terminos", "/no-existe",
];
const pageErrors = [];

try {
  for (const width of [320, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 850 }, locale: "es-ES", reducedMotion: "reduce" });
    const attempted = [];
    await context.route(/https?:\/\//, (route) => {
      const url = route.request().url();
      if (new URL(url).origin === new URL(base).origin) return route.continue();
      attempted.push(url);
      if (url.startsWith("https://www.googletagmanager.com/gtag/js")) {
        return route.fulfill({ contentType: "application/javascript", body: 'document.cookie="_ga=test; Path=/";' });
      }
      return route.abort();
    });
    const page = await context.newPage();
    page.on("pageerror", (error) => pageErrors.push(error.message));
    await page.goto(base);
    await page.getByRole("button", { name: "Rechazar analítica" }).waitFor();
    assert.deepEqual(attempted, [], "Peticiones de terceros antes de elegir");
    await page.getByRole("button", { name: "Rechazar analítica" }).click();
    await page.reload();
    assert.equal(await page.getByRole("button", { name: "Aceptar analítica" }).isVisible(), false);

    for (const path of routes) {
      await page.goto(base + path);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Desbordamiento en ${path} a ${width}px`);
      assert.ok(await page.evaluate(async () => {
        const images = [...document.images].filter((image) => image.loading === "eager");
        const outcomes = await Promise.allSettled(images.map((image) => image.decode()));
        return outcomes.every((result) => result.status === "fulfilled");
      }), `Imagen principal sin decodificar en ${path}`);
      if (path.startsWith("/blog/") || path === "/comparativas/chatgpt-vs-claude" || toolGuides.includes(path)) {
        const words = await page.evaluate(() => {
          const content = [...document.querySelectorAll(".article-content p, .article-content pre")].map((element) => element.textContent).join(" ");
          const segments = new Intl.Segmenter("es", { granularity: "word" }).segment(content);
          return Array.from(segments).filter((part) => part.isWordLike).length;
        });
        assert.ok(words >= 1300, `Artículo con ${words} palabras en ${path}`);
      }
      await page.addScriptTag({ path: localRequire.resolve("axe-core/axe.min.js") });
      const issues = await page.evaluate(async () => {
        const { violations } = await window.axe.run({ runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] });
        return violations.map(({ id, nodes }) => [id, nodes.map((node) => node.target)]);
      });
      assert.deepEqual(issues, [], `axe: ${path}, ${width}px`);
    }
    assert.deepEqual(attempted, [], "Peticiones de terceros después de rechazar");
    await page.goto(base + "/autores");
    await page.getByRole("link", { name: "Jaime Gamito Rivas" }).click();
    await page.getByRole("heading", { name: "Jaime Gamito Rivas" }).waitFor();
    await page.getByRole("link", { name: "metodología de análisis" }).click();
    await page.waitForURL("**/politica-editorial#metodologia");
    await page.goto(base + "/herramienta/notebooklm");
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.getByRole("link", { name: "Descargar clave de corrección (.csv)" }).click(),
    ]);
    assert.equal(download.suggestedFilename(), "clave.csv");
    assert.equal(await download.failure(), null);
    await page.getByRole("link", { name: "Redacción de AIAtlas" }).click();
    await page.getByRole("heading", { name: "Redacción de AIAtlas" }).waitFor();
    await page.goto(base + "/no-existe");
    await page.getByRole("link", { name: "Buscar en AIAtlas" }).click();
    await page.getByRole("searchbox").fill("Claude");
    await page.getByRole("button", { name: "Buscar", exact: true }).click();
    await page.getByRole("link", { name: "Claude", exact: true }).first().waitFor();
    await page.getByRole("searchbox").fill("resultadoimposible");
    await page.getByRole("button", { name: "Buscar", exact: true }).click();
    await page.getByRole("heading", { name: "0 resultados" }).waitFor();

    await page.goto(base + "/herramientas");
    await page.getByRole("searchbox").fill("gemini");
    await page.getByRole("heading", { name: "Gemini", exact: true }).waitFor();
    await page.getByRole("button", { name: "Limpiar filtros" }).click();
    await page.getByLabel("Categoría", { exact: true }).selectOption("Imagen");
    assert.equal(await page.getByRole("heading", { name: "Gemini", exact: true }).count(), 0);
    await page.getByRole("checkbox", { name: "Solo planes gratuitos verificados" }).check();
    await page.getByText("1 herramienta encontrada").waitFor();
    await page.getByRole("heading", { name: "ComfyUI", exact: true }).waitFor();
    await page.getByRole("button", { name: "Limpiar filtros" }).click();
    await page.getByRole("checkbox", { name: "Solo planes gratuitos verificados" }).check();
    await page.getByText("12 herramientas encontradas").waitFor();
    for (const logo of ["n8n-symbol", "comfyui-logomark"]) {
      const image = page.locator(`img[src="/brands/${logo}.svg"]`);
      await image.scrollIntoViewIfNeeded();
      assert.ok(await image.evaluate(async (image) => {
        await image.decode();
        return image.naturalWidth > 0;
      }));
    }

    await page.goto(base + "/herramienta/kling");
    const credits = page.getByRole("group", { name: "Presupuesto de créditos" });
    await credits.getByText(/Necesitas 180 créditos/).waitFor();
    await credits.getByLabel("Intentos previstos").fill("9");
    await credits.getByText(/Te faltan 30 créditos/).waitFor();
    await credits.getByLabel("Créditos por intento").fill("0");
    await credits.getByText(/Introduce números enteros/).waitFor();

    await page.goto(base + "/rankings/trabajo");
    await page.getByRole("link", { name: "n8n", exact: true }).click();
    if (width < 640) {
      const heading = await page.getByRole("heading", { level: 1 }).boundingBox();
      const officialLink = await page.getByRole("link", { name: "Web oficial de n8n" }).boundingBox();
      assert.ok(heading && officialLink && officialLink.y >= heading.y + heading.height, "La acción debe quedar debajo del titular en móvil");
    }
    const tutorial = page.getByRole("navigation", { name: "En este artículo" }).getByText("Tutorial: separa pedidos que necesitan revisión");
    await tutorial.click();
    assert.equal(new URL(page.url()).hash, "#primer-flujo");
    await page.waitForFunction(() => {
      const bar = document.querySelector(".article-content > .origin-left");
      return Boolean(bar && bar.style.transform !== "scaleX(0)");
    });
    await page.getByText("¿Hace falta contratar una API de IA para usar n8n?").click();
    await page.getByText("El flujo de pedidos utiliza nodos básicos", { exact: false }).waitFor();

    await page.goto(base + "/noticias");
    await page.getByRole("navigation", { name: "Temas de noticias" }).getByRole("link", { name: "OpenAI", exact: true }).click();
    await page.getByRole("heading", { name: "OpenAI", exact: true }).waitFor();
    await page.getByRole("link", { name: /GPT-6\.1 Terra: dónde se desplegó/ }).click();
    await page.getByRole("navigation", { name: "En este artículo" }).getByText("Qué comprobar antes de cambiar").click();
    assert.equal(new URL(page.url()).hash, "#analisis");

    await page.goto(base + "/recursos/calculadora-coste-tokens");
    await page.getByRole("button", { name: "Calcular costes" }).click();
    const estimate = page.getByRole("status").filter({ hasText: "Coste estimado en USD" });
    await estimate.getByText(/35,00/).waitFor();
    await estimate.getByText(/70,00/).waitFor();
    await page.getByRole("group", { name: "Tarifa A" }).getByRole("combobox").selectOption("custom");
    await page.getByLabel("Entrada Tarifa A · USD / millón").fill("0");
    await page.getByLabel("Salida Tarifa A · USD / millón").fill("0");
    await page.getByRole("button", { name: "Calcular costes" }).click();
    assert.equal(await estimate.getByText(/^0,00\s*US\$$/).count(), 2);
    await page.getByLabel("Solicitudes al mes").fill("-1");
    await page.getByRole("button", { name: "Calcular costes" }).click();
    assert.equal(await page.getByLabel("Solicitudes al mes").evaluate((input) => input.validity.rangeUnderflow), true);
    assert.equal(await estimate.count(), 0);

    await page.goto(base + "/recursos/generador-prompts");
    await page.getByRole("combobox").selectOption("programacion");
    await page.getByLabel("Qué quieres conseguir").fill("Preparar una prueba de regresión");
    await page.getByRole("button", { name: "Generar prompt" }).click();
    const prompt = await page.getByLabel("Prompt listo para revisar").inputValue();
    assert.match(prompt, /Preparar una prueba de regresión/);
    assert.match(prompt, /incluye un caso límite/);
    await page.getByRole("button", { name: "Copiar prompt" }).click();
    await page.getByText(/Prompt copiado|Texto seleccionado/).waitFor();

    await page.goto(base);
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    assert.equal(await page.evaluate(() => document.activeElement?.id), "contenido");

    await page.getByRole("button", { name: "Preferencias de cookies" }).click();
    await Promise.all([
      page.waitForRequest((request) => request.url().includes("gtag/js?id=G-AIATLASTEST")),
      page.getByRole("button", { name: "Aceptar analítica" }).click(),
    ]);
    await page.waitForFunction(() => document.cookie.includes("_ga=test"));
    await page.getByRole("navigation", { name: "Navegación principal" }).getByRole("link", { name: "Noticias" }).click();
    await page.waitForFunction(() => window.dataLayer?.filter((entry) => entry[0] === "event" && entry[1] === "page_view").length === 2);
    const layer = await page.evaluate(() => window.dataLayer.map((entry) => Array.from(entry)));
    const [configAction, , config] = layer.find(([action]) => action === "config");
    assert.equal(config.send_page_view, false);
    assert.equal(config.cookie_expires, 31536000);
    assert.equal(config.cookie_update, false);
    const consentIndex = layer.findIndex(([action, mode]) => action === "consent" && mode === "default");
    assert.ok(consentIndex >= 0 && consentIndex < layer.findIndex(([action]) => action === configAction));
    assert.deepEqual(layer[consentIndex][2], {
      analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    });
    const views = layer.filter(([action, event]) => action === "event" && event === "page_view");
    assert.equal(views[0][2].page_location, base + "/");
    assert.equal(views[1][2].page_location, base + "/noticias");
    assert.equal(views[1][2].page_referrer, base + "/");
    const searchTab = await context.newPage();
    await searchTab.goto(base + "/buscar?q=ejemplo#contenido");
    await searchTab.waitForFunction(() => window.dataLayer?.some((entry) => entry[0] === "event" && entry[1] === "page_view"));
    const searchLocation = await searchTab.evaluate(() => window.dataLayer.find((entry) => entry[0] === "event" && entry[1] === "page_view")[2].page_location);
    assert.equal(searchLocation, base + "/buscar");
    await searchTab.close();
    const otherTab = await context.newPage();
    await otherTab.goto(base + "/blog");
    await otherTab.waitForFunction(() => window.dataLayer?.some((entry) => entry[0] === "config"));
    const count = attempted.length;
    await page.getByRole("button", { name: "Preferencias de cookies" }).click();
    await Promise.all([
      page.waitForEvent("framenavigated"),
      otherTab.waitForEvent("framenavigated"),
      page.getByRole("button", { name: "Rechazar analítica" }).click(),
    ]);
    assert.equal((await context.cookies()).some(({ name }) => name === "_ga"), false);
    assert.equal(attempted.length, count);
    assert.ok(attempted.every((url) => url.includes("googletagmanager.com")));
    await context.close();
    console.log(`${width}px: ${routes.length} rutas con axe, búsqueda, filtros, anclas, cálculo, copia, teclado y consentimiento`);
  }
  const noScript = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await noScript.newPage();
    for (const [path, label] of [["generador-prompts", "Generar prompt"], ["calculadora-coste-tokens", "Calcular costes"]]) {
      await page.goto(`${base}/recursos/${path}`);
      assert.equal(await page.getByRole("button", { name: label }).isDisabled(), true);
      assert.equal(await page.getByText(/Activa JavaScript/).isVisible(), true);
    }
  } finally {
    await noScript.close();
  }
  assert.deepEqual(pageErrors, []);
} finally {
  await browser.close();
}
