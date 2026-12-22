import { tokenCost, type TokenRates } from "./token-cost.ts";

export type ChatUse = { messagesPerDay: number; daysPerMonth: number; inputTokens: number; outputTokens: number };

const clamp = (value: number, max: number) => (Number.isFinite(value) ? Math.min(Math.max(value, 0), max) : 0);

/** Compara el coste mensual por API con una cuota mensual en USD. breakEvenPerDay es null si no hay forma de igualarla. */
export function apiVsSubscription(use: ChatUse, rates: TokenRates, subscriptionUsd: number) {
  const days = clamp(use.daysPerMonth, 31);
  const requests = clamp(use.messagesPerDay, 100_000) * days;
  const cost = tokenCost({ inputTokens: clamp(use.inputTokens, 2_000_000), outputTokens: clamp(use.outputTokens, 2_000_000), requests }, rates);
  const breakEvenPerDay = cost.perRequest > 0 && days > 0 ? subscriptionUsd / cost.perRequest / days : null;
  return { requests, apiPerMonth: cost.perMonth, perMessage: cost.perRequest, breakEvenPerDay, cheaper: cost.perMonth < subscriptionUsd ? "api" as const : cost.perMonth > subscriptionUsd ? "suscripcion" as const : "igual" as const };
}
