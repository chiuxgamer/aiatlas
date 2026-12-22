// Tarifas del simulador. Los importes salen de las fichas y de token-rates: aquí solo se declara cómo se factura cada
// una, con la regla publicada (leída el 22-dic-2026). Si una ficha cambia de nombre o precio, la prueba lo detecta.
// Este módulo solo se usa en el servidor: la página pasa las filas ya resueltas al navegador.
import { toolProfiles } from "./tool-profiles.ts";
import { tokenRates } from "./token-rates.ts";
import type { Kind, Pricing } from "../lib/batch-cost.ts";

export type BatchRow = { id: string; kind: Kind; label: string; unit: string; rule: string; pricing: Pricing; source: string; date: string };

function plan(slug: string, name: string) {
  const profile = toolProfiles[slug];
  const found = profile?.plans.find((item) => item.name === name);
  if (!profile || found?.usd === undefined) throw new Error(`Tarifa no encontrada: ${slug} · ${name}`);
  return { usd: found.usd, date: profile.corrected?.date ?? profile.checked };
}

const audio = (slug: string, name: string, label: string, source: string, rule: string, perMinute = false): BatchRow => {
  const found = plan(slug, name);
  return { id: `${slug}-${name}`, kind: "audio", label, unit: perMinute ? "minuto de audio (× 60)" : "hora de audio", rule, source, date: found.date, pricing: { type: "per-hour", usd: perMinute ? found.usd * 60 : found.usd } };
};
const assembly = "Factura por hora de audio enviado y cada canal cuenta aparte. No publica mínimo ni redondeo.";
const deepgram = "Factura por segundo, sin mínimo ni redondeo por bloques; cada canal cuenta aparte.";

const image = (slug: string, name: string, label: string, unit: string, source: string, rule: string, pricing: (usd: number) => Pricing): BatchRow => {
  const found = plan(slug, name);
  return { id: `${slug}-${name}`, kind: "image", label, unit, rule, source, date: found.date, pricing: pricing(found.usd) };
};
const tier = (usd: number): Pricing => ({ type: "image-tier", usd, maxPixels: 1_048_576 });

/** Condiciones de cada tarifa de tokens. Solo se aplica el descuento por lotes donde el proveedor lo publica. */
const tokenRules: Record<string, { rule: string; extra: Omit<Extract<Pricing, { type: "tokens" }>, "type" | "input" | "output"> }> = {
  terra: { rule: "Por millón de tokens. Más de 272.000 de entrada: el doble en entrada y 1,5 veces en salida. Lotes: 50 %, entrega en 24 h, en la mayoría de modelos.", extra: { batchDiscount: 0.5, longFrom: 272_000, longInput: 2, longOutput: 1.5 } },
  sonnet: { rule: "Por millón de tokens, misma tarifa en contexto largo. Lotes: 50 %, caducan a las 24 h.", extra: { batchDiscount: 0.5 } },
  hydrogen: { rule: "Por millón de tokens. No hemos comprobado su descuento por lotes ni su tramo para contextos largos.", extra: { batchDiscount: 0, maxInput: 200_000 } },
};

export const batchRows: BatchRow[] = [
  audio("assemblyai", "Universal-2 pregrabado", "AssemblyAI · Universal-2", "https://www.assemblyai.com/pricing", assembly),
  audio("assemblyai", "STT-3.7 pregrabado", "AssemblyAI · STT-3.7", "https://www.assemblyai.com/pricing", assembly),
  audio("deepgram", "Nova-3 pregrabado", "Deepgram · Nova-3 monolingüe", "https://deepgram.com/pricing", deepgram, true),
  audio("deepgram", "Nova-3 multilingüe pregrabado", "Deepgram · Nova-3 multilingüe", "https://deepgram.com/pricing", deepgram, true),
  ...tokenRates.map((item): BatchRow => ({ id: item.id, kind: "text", label: item.title, unit: "millón de tokens de entrada y de salida", rule: tokenRules[item.id].rule, source: item.source, date: "2026-12-22", pricing: { type: "tokens", ...item.rates, ...tokenRules[item.id].extra } })),
  image("fal-ai", "FLUX.1 [schnell] (API)", "fal · FLUX.1 schnell", "megapíxel", "https://fal.ai/models/fal-ai/flux/schnell", "Redondea al megapíxel superior. No dice cuántos píxeles son 1 MP: se muestra un rango.", (usd) => ({ type: "per-megapixel", usd })),
  image("flux", "FLUX 3 Image Klein (API) 1K", "Black Forest Labs · FLUX 3 Klein 1K", "imagen de nivel 1K", "https://bfl.ai/pricing", "Factura el nivel más pequeño que cubra los píxeles; 1K ≈ 1024 × 1024. No se aplican descuentos de lanzamiento.", tier),
  image("flux", "FLUX 3 Image (API) 1K", "Black Forest Labs · FLUX 3 1K", "imagen de nivel 1K", "https://bfl.ai/pricing", "Factura el nivel más pequeño que cubra los píxeles; hay niveles mayores que no calculamos.", tier),
  image("flux", "FLUX.2 [pro] (API)", "Black Forest Labs · FLUX.2 pro", "primer megapíxel y adicionales", "https://bfl.ai/pricing", "Redondea al megapíxel superior; salida máxima de 4 MP. Primer MP y 0,015 USD por cada adicional.", (first) => ({ type: "first-plus-extra", first, extra: 0.015, maxMegapixels: 4 })),
  image("replicate", "flux-dev (modelo público)", "Replicate · flux-dev", "imagen de salida", "https://replicate.com/pricing", "Precio por imagen; no publica regla por tamaño, así que solo se calcula hasta 1024 × 1024.", tier),
  image("recraft", "API V4.1 (imagen)", "Recraft · API V4.1", "imagen", "https://www.recraft.ai/docs/api-reference/pricing", "Precio por imagen (35 unidades; 1 USD = 1.000). No publica regla por tamaño: solo hasta 1024 × 1024.", tier),
];

/** Lo que no entra en la estimación, y por qué. */
export const excludedRates = [
  { name: "Kling", reason: "no se pudieron leer sus precios" },
  { name: "Midjourney", reason: "vende horas de GPU y no hay cifra comprobada de cuánto consume cada imagen" },
  { name: "Leonardo AI", reason: "vende tokens sin equivalencia publicada por imagen y sus precios no se pudieron leer" },
  { name: "Runway", reason: "publica créditos por segundo, pero dentro de una cuota mensual que no se acumula: el cálculo está en su ficha y no es comparable con un pago por uso" },
  { name: "Higgsfield", reason: "vende créditos y el consumo por modelo y duración no lo hemos comprobado" },
  { name: "Suno y ElevenLabs", reason: "venden créditos, que no son minutos ni caracteres sin una tabla de conversión comprobada" },
  { name: "Audio en directo (streaming)", reason: "se factura el tiempo de sesión abierta, no las horas de voz" },
];
