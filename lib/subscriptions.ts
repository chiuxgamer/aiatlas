import type { Currency } from "@/data/subscription-plans";

export type Subscription = { name: string; monthly: number; currency: Currency };

export function totalsByCurrency(subs: Subscription[]) {
  const totals = new Map<Currency, number>();
  for (const { monthly, currency } of subs) {
    if (!Number.isFinite(monthly) || monthly < 0) continue;
    totals.set(currency, (totals.get(currency) ?? 0) + monthly);
  }
  return [...totals].map(([currency, monthly]) => ({ currency, monthly, yearly: monthly * 12 }));
}
