import { tokenCost, type TokenRates } from "./token-cost.ts";
import { parseNumber, type NumberRule } from "./validate-number.ts";

export type ChatUse = { messagesPerDay: number; daysPerMonth: number; inputTokens: number; outputTokens: number };

export const chatRules: Record<keyof ChatUse, NumberRule> = {
  messagesPerDay: { min: 0, max: 100_000 }, daysPerMonth: { min: 0, max: 31, integer: true },
  inputTokens: { min: 0, max: 2_000_000, integer: true }, outputTokens: { min: 0, max: 2_000_000, integer: true },
};

/** Valida lo escrito. Con un solo error no hay datos que calcular. */
export function readChatUse(raw: Record<keyof ChatUse, string>) {
  const errors: Partial<Record<keyof ChatUse, string>> = {};
  const use = {} as ChatUse;
  for (const key of Object.keys(chatRules) as (keyof ChatUse)[]) {
    const parsed = parseNumber(raw[key], chatRules[key]);
    if (parsed.error !== undefined) errors[key] = parsed.error;
    else use[key] = parsed.value;
  }
  return Object.keys(errors).length ? { use: null, errors } : { use, errors };
}

/** Compara el coste mensual por API con una cuota mensual en USD. Espera datos ya validados con readChatUse. */
export function apiVsSubscription(use: ChatUse, rates: TokenRates, subscriptionUsd: number) {
  const requests = use.messagesPerDay * use.daysPerMonth;
  const cost = tokenCost({ inputTokens: use.inputTokens, outputTokens: use.outputTokens, requests }, rates);
  const breakEvenPerDay = cost.perRequest > 0 && use.daysPerMonth > 0 ? subscriptionUsd / cost.perRequest / use.daysPerMonth : null;
  return { requests, apiPerMonth: cost.perMonth, perMessage: cost.perRequest, breakEvenPerDay, cheaper: cost.perMonth < subscriptionUsd ? "api" as const : cost.perMonth > subscriptionUsd ? "suscripcion" as const : "igual" as const };
}
