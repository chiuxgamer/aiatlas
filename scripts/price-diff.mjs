// Compara los precios actuales de data/subscription-plans.ts con la última instantánea de data/price-history.ts.
// Uso: node --experimental-strip-types scripts/price-diff.mjs
// Si hay diferencias, hay que añadir un PriceChange con su fuente y una nueva instantánea con fecha.
import { planPresets } from "../data/subscription-plans.ts";
import { priceSnapshots } from "../data/price-history.ts";

const last = priceSnapshots.at(-1);
let diffs = 0;
for (const plan of planPresets) {
  const prev = last.prices[plan.id];
  if (!prev) { console.log(`NUEVO ${plan.id}: ${plan.monthly} ${plan.currency}`); diffs++; continue; }
  if (prev[0] !== plan.monthly || prev[1] !== plan.currency) { console.log(`CAMBIO ${plan.id}: ${prev[0]} ${prev[1]} -> ${plan.monthly} ${plan.currency}`); diffs++; }
}
for (const id of Object.keys(last.prices)) if (!planPresets.some((p) => p.id === id)) { console.log(`RETIRADO ${id}`); diffs++; }
console.log(diffs ? `${diffs} diferencias con la instantánea del ${last.date}` : `Sin diferencias con la instantánea del ${last.date}`);
