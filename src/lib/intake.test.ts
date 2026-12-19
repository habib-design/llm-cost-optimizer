import { expect, it } from 'vitest';
import { parseIntake } from './intake';

const line = {
  model: 'gpt-6-luna', requests: 40000, inputTokens: null, outputTokens: 500,
  taskType: 'chat', quality: null, repeatedPrefix: 30, batchEligible: 0,
};

it('keeps separate workloads and flags every default', () => {
  const result = parseIntake({ lines: [line, { ...line, requests: 200000, taskType: 'classification' }] });
  expect(result[0].inferred).toEqual(['inputTokens', 'quality']);
  expect(result[0].provider).toBe('OpenAI');
  expect(result[1].requests).toBe(200000);
});

it('does not invent a current model or positive volume', () => {
  const [draft] = parseIntake({ lines: [{ ...line, model: null, requests: null }] });
  expect(draft.model).toBe('');
  expect(draft.requests).toBe(0);
});

it('rejects unsupported IDs, types, percentages and AI-generated prices', () => {
  for (const change of [{ model: 'unknown' }, { requests: '40k' }, { batchEligible: 101 },
    { quality: 'excellent' }, { taskType: 'other' }, { outputTokens: -1 }, { cost: 1 }]) {
    expect(() => parseIntake({ lines: [{ ...line, ...change }] })).toThrow();
  }
});

it('rejects empty, incomplete and oversized output', () => {
  for (const value of [null, {}, { lines: [] }, { lines: [{}] }, { lines: Array(6).fill(line) }]) {
    expect(() => parseIntake(value)).toThrow();
  }
});
