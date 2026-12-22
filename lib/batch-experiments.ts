// Tres experimentos de cálculo reproducibles. No se ejecuta ningún servicio ni se gastan créditos:
// las conclusiones salen de las tarifas publicadas y cambian solas si cambian los datos.
import { audioRows, imageRows, textRows } from "../data/batch-rates.ts";
import { audioCost, imageCost, textCost } from "./batch-cost.ts";

export type Ranked = { label: string; usd: number };
const rank = (rows: { label: string; usd: number | null }[]) => rows.filter((row): row is Ranked => row.usd !== null).sort((a, b) => a.usd - b.usd);

export const experimentInputs = {
  audio: { hours: 100, retryPct: 0 },
  text: { items: 1000, inputTokens: 10_000, outputTokens: 500, retryPct: 0 },
  image: { images: 500, megapixels: 1, retryPct: 0 },
};

export const audioResult = () => rank(audioRows.map((row) => ({ label: row.label, usd: audioCost(experimentInputs.audio, row.rate) })));
export const textResult = (batch: boolean) => rank(textRows.map((row) => ({ label: row.label, usd: textCost(experimentInputs.text, row.rate, batch ? row.rate.batch : 0) })));
export const imageResult = () => rank(imageRows.map((row) => ({ label: row.label, usd: imageCost(experimentInputs.image, row.rate) })));
