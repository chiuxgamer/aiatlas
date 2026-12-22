// Tarifas del simulador de lotes. Los importes salen de las fichas verificadas y de token-rates: aquí solo se dice
// cómo se cobra cada una. Si una ficha cambia de nombre o de precio, la prueba lo detecta.
import { toolProfiles } from "./tool-profiles.ts";
import { tokenRates } from "./token-rates.ts";
import type { ImageRate } from "../lib/batch-cost.ts";

function plan(slug: string, name: string) {
  const profile = toolProfiles[slug];
  const found = profile?.plans.find((item) => item.name === name);
  if (!profile || found?.usd === undefined) throw new Error(`Tarifa no encontrada: ${slug} · ${name}`);
  return { usd: found.usd, date: profile.corrected?.date ?? profile.checked, source: profile.sources[0].href };
}

export type BatchRow<T> = { id: string; label: string; href: string; source: string; date: string; rate: T; note?: string };

/** Descuento por lotes publicado por el proveedor (leído el 22-dic-2026). Sin dato, 0. */
const batchDiscount: Record<string, number> = { terra: 0.5, sonnet: 0.5 };

export const textRows: BatchRow<{ input: number; output: number; batch: number }>[] = tokenRates.map((item) => ({
  id: item.id, label: item.title, href: "/recursos/calculadora-coste-tokens", source: item.source, date: "2026-12-22",
  rate: { ...item.rates, batch: batchDiscount[item.id] ?? 0 },
  note: batchDiscount[item.id] ? undefined : "Sin descuento por lotes comprobado",
}));

const audio = (slug: string, name: string, label: string, perMinute = false): BatchRow<number> => {
  const found = plan(slug, name);
  return { id: `${slug}-${name}`, label, href: `/herramienta/${slug}`, source: found.source, date: found.date, rate: perMinute ? found.usd * 60 : found.usd };
};
export const audioRows = [
  audio("assemblyai", "Universal-2 pregrabado", "AssemblyAI · Universal-2"),
  audio("assemblyai", "STT-3.7 pregrabado", "AssemblyAI · STT-3.7"),
  audio("deepgram", "Nova-3 pregrabado", "Deepgram · Nova-3 monolingüe", true),
  audio("deepgram", "Nova-3 multilingüe pregrabado", "Deepgram · Nova-3 multilingüe", true),
];

const image = (slug: string, name: string, label: string, rate: (usd: number) => ImageRate): BatchRow<ImageRate> => {
  const found = plan(slug, name);
  return { id: `${slug}-${name}`, label, href: `/herramienta/${slug}`, source: found.source, date: found.date, rate: rate(found.usd) };
};
const perImage = (usd: number): ImageRate => ({ kind: "per-image", usd, maxMegapixels: 1.05 });
export const imageRows = [
  image("fal-ai", "FLUX.1 [schnell] (API)", "fal · FLUX.1 schnell", (usd) => ({ kind: "per-megapixel", usd })),
  image("flux", "FLUX 3 Image Klein (API) 1K", "Black Forest Labs · FLUX 3 Klein 1K", perImage),
  image("replicate", "flux-dev (modelo público)", "Replicate · flux-dev", perImage),
  image("flux", "FLUX.2 [pro] (API)", "Black Forest Labs · FLUX.2 pro", (first) => ({ kind: "first-plus-extra", first, extra: 0.015 })),
  image("recraft", "API V4.1 (imagen)", "Recraft · API V4.1", perImage),
  image("flux", "FLUX 3 Image (API) 1K", "Black Forest Labs · FLUX 3 1K", perImage),
];
