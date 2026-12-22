// Coste de un lote con reglas de facturación publicadas. Funciones puras: las tarifas llegan como datos.
// Todo en USD y sin impuestos. Cuando una regla no está publicada, la fila se excluye o se da un rango.
export type Kind = "audio" | "text" | "image";
export type BatchInput = {
  hours: number; channels: number;
  items: number; inputTokens: number; outputTokens: number;
  images: number; width: number; height: number;
  retryPct: number; runs: number; taxPct: number; batch: boolean;
};
export type Pricing =
  | { type: "per-hour"; usd: number }
  | { type: "tokens"; input: number; output: number; batchDiscount: number; longFrom?: number; longInput?: number; longOutput?: number; maxInput?: number }
  | { type: "image-tier"; usd: number; maxPixels: number }
  | { type: "per-megapixel"; usd: number }
  | { type: "first-plus-extra"; first: number; extra: number; maxMegapixels: number };

export const limits: Record<keyof Omit<BatchInput, "batch">, [min: number, max: number, fallback: number]> = {
  hours: [0, 1_000_000, 100], channels: [1, 16, 1], items: [0, 10_000_000, 1000], inputTokens: [0, 2_000_000, 10_000], outputTokens: [0, 200_000, 500],
  images: [0, 10_000_000, 500], width: [64, 8192, 1024], height: [64, 8192, 1024], retryPct: [0, 100, 0], runs: [0, 1000, 1], taxPct: [0, 50, 0],
};

/** Convierte lo escrito en un número utilizable y avisa si hubo que cambiarlo. */
export function parseField(key: keyof typeof limits, raw: string | number | undefined): { value: number; warning?: string } {
  const [min, max, fallback] = limits[key];
  if (raw === undefined) return { value: fallback };
  const value = typeof raw === "number" ? raw : raw.trim() === "" ? Number.NaN : Number(raw.replace(",", "."));
  if (!Number.isFinite(value)) return { value: min, warning: `vacío o no numérico: se usa ${min}` };
  if (value < min) return { value: min, warning: `por debajo del mínimo: se usa ${min}` };
  if (value > max) return { value: max, warning: `por encima del máximo: se usa ${max}` };
  return { value };
}

/** Elimina el ruido de coma flotante sin redondear céntimos (8 decimales). */
export const clean = (usd: number) => Math.round(usd * 1e8) / 1e8;
const ceil = (value: number) => Math.ceil(value - 1e-9);
const nf = (value: number) => new Intl.NumberFormat("es-ES", { maximumFractionDigits: 6 }).format(value);
const retried = (units: number, retryPct: number) => units * (1 + retryPct / 100);

export type Estimate = { low: number; high: number; formula: string } | { excluded: string };

export function estimate(pricing: Pricing, input: BatchInput): Estimate {
  if (pricing.type === "per-hour") {
    const hours = retried(input.hours * input.channels, input.retryPct);
    const usd = clean(hours * pricing.usd);
    return { low: usd, high: usd, formula: `${nf(input.hours)} h × ${nf(input.channels)} canal(es)${input.retryPct ? ` + ${nf(input.retryPct)} % repetido` : ""} = ${nf(hours)} h × ${nf(pricing.usd)} USD/h` };
  }
  if (pricing.type === "tokens") {
    if (pricing.maxInput && input.inputTokens > pricing.maxInput) return { excluded: `Por encima de ${nf(pricing.maxInput)} tokens de entrada no hemos comprobado su tarifa` };
    const long = pricing.longFrom !== undefined && input.inputTokens > pricing.longFrom;
    const inRate = long ? pricing.input * (pricing.longInput ?? 1) : pricing.input;
    const outRate = long ? pricing.output * (pricing.longOutput ?? 1) : pricing.output;
    const discount = input.batch ? pricing.batchDiscount : 0;
    const items = retried(input.items, input.retryPct);
    const usd = clean(((items * (input.inputTokens * inRate + input.outputTokens * outRate)) / 1_000_000) * (1 - discount));
    return { low: usd, high: usd, formula: `${nf(items)} × (${nf(input.inputTokens)} × ${nf(inRate)} + ${nf(input.outputTokens)} × ${nf(outRate)}) ÷ 1 000 000 USD${discount ? ` − ${nf(discount * 100)} % por lotes` : ""}${long ? " (tramo de contexto largo)" : ""}` };
  }
  const images = retried(input.images, input.retryPct);
  const pixels = input.width * input.height;
  if (pricing.type === "image-tier") {
    if (pixels > pricing.maxPixels) return { excluded: `El precio usado cubre hasta ${nf(pricing.maxPixels)} píxeles; para más no lo hemos comprobado` };
    const usd = clean(images * pricing.usd);
    return { low: usd, high: usd, formula: `${nf(images)} imágenes × ${nf(pricing.usd)} USD` };
  }
  // 1 MP puede ser 1 048 576 píxeles (definición de BFL) o 1 000 000.
  const binary = ceil(pixels / 1_048_576), decimal = ceil(pixels / 1_000_000);
  if (pricing.type === "per-megapixel") {
    const low = clean(images * binary * pricing.usd), high = clean(images * decimal * pricing.usd);
    return { low, high, formula: `${nf(images)} × ${binary === decimal ? binary : `${binary} a ${decimal}`} MP (redondeado al alza) × ${nf(pricing.usd)} USD` };
  }
  if (binary > pricing.maxMegapixels) return { excluded: `Admite hasta ${nf(pricing.maxMegapixels)} megapíxeles` };
  const usd = clean(images * (pricing.first + (binary - 1) * pricing.extra));
  return { low: usd, high: usd, formula: `${nf(images)} × (${nf(pricing.first)} USD el primer MP + ${binary - 1} × ${nf(pricing.extra)} USD)` };
}
