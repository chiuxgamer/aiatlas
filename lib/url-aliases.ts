// Redirecciones de URL públicas antiguas. Fuente única para next.config.ts, el sitemap y las pruebas.
// Solo alias con un destino equivalente: nunca se redirige a la portada una URL sin equivalente (esas devuelven 404).
export type UrlAlias = { source: string; destination: string; statusCode: 301 | 308; reason: string };

export const urlAliases: UrlAlias[] = [
  // Ya existía (308) antes de esta revisión: se conserva igual.
  { source: "/mejor-ia-para-estudiar", destination: "/app/mejor-ia-para-estudiar", statusCode: 308, reason: "Ruta histórica de la guía de estudio" },
  { source: "/herramienta/codeium", destination: "/herramienta/windsurf", statusCode: 301, reason: "Codeium es el nombre anterior de Windsurf (Devin Desktop); codeium.com redirige a windsurf.com" },
  { source: "/herramienta/kling-ai", destination: "/herramienta/kling", statusCode: 301, reason: "Ficha publicada en julio de 2026 con el identificador antiguo; mismo producto y web oficial" },
  { source: "/herramienta/leonardo-ai", destination: "/herramienta/leonardo", statusCode: 301, reason: "Ficha publicada en julio de 2026 con el identificador antiguo; mismo producto y web oficial" },
];

// URL antiguas sin equivalente: deben responder 404, no redirigirse.
export const goneWithoutEquivalent = ["/5", "/10", "/100", "/herramienta/notion-ai"];
