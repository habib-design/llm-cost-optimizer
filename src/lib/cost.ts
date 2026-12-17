
import type { Model } from '../data/models';

export type WorkloadUsage = {
  requestsPerMonth: number;
  averageInputTokensPerRequest: number;
  averageOutputTokensPerRequest: number;
};

export type MonthlyCostBreakdown = {
  totalInputTokens: number;
  totalOutputTokens: number;
  inputCost: number;
  outputCost: number;
  totalCost: number;
};

export function calculateMonthlyCost(
  model: Model,
  workload: WorkloadUsage
): MonthlyCostBreakdown {
  // Check that all workload values are valid.
  const values = [
    workload.requestsPerMonth,
    workload.averageInputTokensPerRequest,
    workload.averageOutputTokensPerRequest,
    model.inputPricePerMillion,
    model.outputPricePerMillion,
  ];

  if (
    values.some(value => !Number.isFinite(value) || value < 0)
  ) {
    throw new Error('Workload values and model prices must be valid non-negative numbers.');
  }

  // Calculate total monthly token usage.
  const totalInputTokens =
    workload.requestsPerMonth *
    workload.averageInputTokensPerRequest;

  const totalOutputTokens =
    workload.requestsPerMonth *
    workload.averageOutputTokensPerRequest;

  // Calculate input and output costs.
  const inputCost =
    (totalInputTokens / 1_000_000) *
    model.inputPricePerMillion;

  const outputCost =
    (totalOutputTokens / 1_000_000) *
    model.outputPricePerMillion;

  // Calculate the total monthly cost.
  const totalCost = inputCost + outputCost;

  return {
    totalInputTokens,
    totalOutputTokens,
    inputCost,
    outputCost,
    totalCost,
  };
}
