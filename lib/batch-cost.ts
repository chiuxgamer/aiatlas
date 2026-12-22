// Coste de un trabajo por lotes con precios ya publicados en los datos del sitio. Funciones puras, sin precios propios:
// quien llama pasa las tarifas. Todo en USD, sin impuestos.
const clamp = (value: number, max: number) => (Number.isFinite(value) ? Math.min(Math.max(value, 0), max) : 0);
/** Unidades facturadas al repetir un porcentaje de los trabajos fallidos una vez. */
export const withRetries = (units: number, retryPct: number) => clamp(units, 1e9) * (1 + clamp(retryPct, 100) / 100);

export type TextJob = { items: number; inputTokens: number; outputTokens: number; retryPct: number };
export function textCost(job: TextJob, rate: { input: number; output: number }, discount = 0) {
  const items = withRetries(job.items, job.retryPct);
  const usd = (items * (clamp(job.inputTokens, 2e6) * rate.input + clamp(job.outputTokens, 2e6) * rate.output)) / 1_000_000;
  return usd * (1 - Math.min(Math.max(discount, 0), 1));
}

export const audioCost = (job: { hours: number; retryPct: number }, usdPerHour: number) => withRetries(job.hours, job.retryPct) * usdPerHour;

export type ImageRate = { kind: "per-image"; usd: number; maxMegapixels: number } | { kind: "per-megapixel"; usd: number } | { kind: "first-plus-extra"; first: number; extra: number };
/** null cuando la tarifa publicada no cubre ese tamaño. Los megapíxeles se redondean al entero superior (supuesto). */
export function imageCost(job: { images: number; megapixels: number; retryPct: number }, rate: ImageRate): number | null {
  const images = withRetries(job.images, job.retryPct);
  const size = clamp(job.megapixels, 100);
  if (size === 0) return 0;
  const billed = Math.ceil(size);
  if (rate.kind === "per-image") return size <= rate.maxMegapixels ? images * rate.usd : null;
  if (rate.kind === "per-megapixel") return images * billed * rate.usd;
  return images * (rate.first + (billed - 1) * rate.extra);
}
