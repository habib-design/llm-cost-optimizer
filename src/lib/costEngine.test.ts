
import { describe, it, expect } from 'vitest';
import { calculateMonthlyCost } from './costEngine';

describe('calculateMonthlyCost', () => {
  it('calculates the correct monthly AI cost', () => {
    const workload = {
      requests: 40000,
      inputTokens: 2000,
      outputTokens: 500,
    };

    const pricing = {
      inputPricePerMillion: 2,
      outputPricePerMillion: 8,
    };

    const result = calculateMonthlyCost(workload, pricing);

    expect(result).toBe(320);
  });
});

it('returns zero cost when there are no requests', () => {
  const workload = {
    requests: 0,
    inputTokens: 2000,
    outputTokens: 500,
  };

  const pricing = {
    inputPricePerMillion: 2,
    outputPricePerMillion: 8,
  };

  const result = calculateMonthlyCost(workload, pricing);

  expect(result).toBe(0);
});
  // Test 3: Input-only cost
it('calculates input-only cost correctly', () => {
  const workload = {
    requests: 10000,
    inputTokens: 1000,
    outputTokens: 0,
  };

  const pricing = {
    inputPricePerMillion: 2,
    outputPricePerMillion: 8,
  };

  const result = calculateMonthlyCost(workload, pricing);

  expect(result).toBe(20);
});
// Test 4: Output-only cost
it('calculates output-only cost correctly', () => {
  const workload = {
    requests: 10000,
    inputTokens: 0,
    outputTokens: 500,
  };

  const pricing = {
    inputPricePerMillion: 2,
    outputPricePerMillion: 8,
  };

  const result = calculateMonthlyCost(workload, pricing);

  expect(result).toBe(40);
});

it('keeps fractional cents until display', () => {
  expect(calculateMonthlyCost({requests:1,inputTokens:1,outputTokens:1},
    {inputPricePerMillion:2,outputPricePerMillion:8})).toBeCloseTo(0.00001,10);
});
