// Tres cálculos reproducibles sobre las tarifas publicadas. No se ejecuta ningún servicio ni se gastan créditos:
// las conclusiones salen de los datos y cambian solas si cambian.
import { batchRows } from "../data/batch-rates.ts";
import { estimate, limits, type BatchInput, type Kind } from "./batch-cost.ts";

export const baseInput = Object.fromEntries(Object.entries(limits).map(([key, [, , fallback]]) => [key, fallback])) as Omit<BatchInput, "batch">;
export const scenarios: { id: string; label: string; kind: Kind; input: BatchInput }[] = [
  { id: "entrevistas", label: "100 h de entrevistas", kind: "audio", input: { ...baseInput, batch: false } },
  { id: "resumenes", label: "1.000 documentos en lote", kind: "text", input: { ...baseInput, batch: true } },
  { id: "imagenes", label: "500 imágenes 1024×1024", kind: "image", input: { ...baseInput, batch: false } },
];

export type Ranked = { label: string; low: number; high: number };
export function rank(kind: Kind, input: BatchInput): Ranked[] {
  return batchRows.filter((row) => row.kind === kind)
    .flatMap((row) => { const result = estimate(row.pricing, input); return "excluded" in result ? [] : [{ label: row.label, low: result.low, high: result.high }]; })
    .sort((a, b) => a.low - b.low || a.high - b.high);
}
