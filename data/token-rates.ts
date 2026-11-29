import type { TokenRates } from "@/lib/token-cost";

export const rateDate = "2026-11-25";

export const tokenRates: { id: string; title: string; scope: string; source: string; rates: TokenRates }[] = [
  { id: "terra", title: "GPT-6.1 Terra · OpenAI", scope: "API estándar, tramo de contexto corto", source: "https://developers.openai.com/api/docs/models/gpt-6.1-terra", rates: { input: 1, output: 5 } },
  { id: "hydrogen", title: "Gemini 4 Hydrogen · Google", scope: "API estándar, lista de pago", source: "https://aistudio.google.com/docs/pricing#gemini-4-hydrogen", rates: { input: 1.5, output: 7.5 } },
  { id: "sonnet", title: "Claude Sonnet 5.5 · Anthropic", scope: "API Claude Platform, tarifa base", source: "https://platform.claude.com/docs/en/about-claude/pricing", rates: { input: 2, output: 10 } },
];
