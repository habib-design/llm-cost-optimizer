export type ModelPricing = {
  inputPricePerMillion: number;
  outputPricePerMillion: number;
};

export type CostWorkload = {
  requests: number;
  inputTokens: number;
  outputTokens: number;
};

export function calculateMonthlyCost(
  workload: CostWorkload,
  pricing: ModelPricing
): number {
  const totalInputTokens = workload.requests * workload.inputTokens;

  const totalOutputTokens = workload.requests * workload.outputTokens;

  const inputCost =
    (totalInputTokens / 1_000_000) * pricing.inputPricePerMillion;

  const outputCost =
    (totalOutputTokens / 1_000_000) * pricing.outputPricePerMillion;

  return inputCost + outputCost;
}
