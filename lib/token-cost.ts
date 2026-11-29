export type TokenRates = { input: number; output: number };
export type Workload = { inputTokens: number; outputTokens: number; requests: number };

export function tokenCost({ inputTokens, outputTokens, requests }: Workload, rates: TokenRates) {
  const input = (inputTokens / 1_000_000) * rates.input;
  const output = (outputTokens / 1_000_000) * rates.output;
  return { input, output, perRequest: input + output, perMonth: (input + output) * requests };
}
