// Peso de cada página prerenderizada, a partir de la compilación (.next): HTML, JavaScript y CSS que referencia,
// comprimidos con gzip. No necesita navegador ni red: la misma compilación da las mismas cifras.
// Uso: npm run build && npm run measure -- / /recursos/simulador-coste-lote
import { existsSync, readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

const root = new URL("../.next/", import.meta.url);
const gz = (url) => gzipSync(readFileSync(url), { level: 9 }).length;
const routes = process.argv.slice(2).length ? process.argv.slice(2) : ["/", "/herramientas", "/herramienta/gemini", "/comparativas/kling-vs-runway", "/recursos/derechos-y-privacidad-ia", "/recursos/simulador-coste-lote"];
const kb = (bytes) => (bytes / 1024).toFixed(1).padStart(7);

console.log("ruta".padEnd(48), "  HTML     JS    CSS  total (KiB, gzip)");
for (const route of routes) {
  const file = new URL(`server/app${route === "/" ? "/index" : route}.html`, root);
  if (!existsSync(file)) { console.log(route.padEnd(48), "sin HTML prerenderizado en esta compilación"); continue; }
  const html = readFileSync(file, "utf8");
  const assets = (pattern) => [...new Set([...html.matchAll(pattern)].map((match) => match[1]))]
    .map((path) => new URL(path.replace("/_next/", ""), root)).filter((url) => existsSync(url)).reduce((sum, url) => sum + gz(url), 0);
  const page = gz(file);
  const js = assets(/<script[^>]+src="(\/_next\/static\/[^"?]+\.js)/g);
  const css = assets(/<link[^>]+href="(\/_next\/static\/[^"?]+\.css)/g);
  console.log(route.padEnd(48), kb(page), kb(js), kb(css), kb(page + js + css));
}
