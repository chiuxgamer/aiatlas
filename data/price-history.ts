import { planPresets } from "./subscription-plans.ts";

// Seguimiento de precios publicado por AIAtlas. No existe histórico anterior: el primer registro es el del 3 de diciembre de 2026
// y refleja los precios de planPresets en esa fecha. Cada revisión posterior añade una instantánea y, si algo cambia, un cambio.
export type PriceSnapshot = { date: string; prices: Record<string, [number, "EUR" | "USD"]> };
export type PriceChange = { date: string; planId: string; from: number; to: number; currency: "EUR" | "USD"; source: string; note?: string };

export const priceBaselineDate = "2026-12-03";

// Los planes verificados antes del 3 de diciembre conservan su fecha de comprobación propia (campo `checked` del plan).
export const priceSnapshots: PriceSnapshot[] = [
  { date: priceBaselineDate, prices: Object.fromEntries(planPresets.map((plan) => [plan.id, [plan.monthly, plan.currency]])) },
];

export const priceChanges: PriceChange[] = [];

export function changesFor(planId: string) {
  return priceChanges.filter((change) => change.planId === planId);
}
