import { it, expect } from 'vitest';
import { models } from '../data/models';
import { recommend, tiers } from './recommend';

const sample = {
  provider: 'OpenAI', model: 'gpt-6.3-astra', requests: 40000,
  inputTokens: 2000, outputTokens: 500, taskType: 'chat', quality: 'good-enough',
};

it('uses the full input and output bill and returns the three cheapest qualifying options', () => {
  const r = recommend(sample);
  expect(r.currentCost).toBe(1440);
  expect(r.options?.map(o => o.model.id)).toEqual(['mistral-small-4', 'gpt-oss-120b', 'deepseek-flash']);
  expect(r.replacement?.cost).toBeCloseTo(24);
  expect(r.savings).toBeCloseTo(1416);
});

it('allows focused models for classification but protects frontier requirements', () => {
  expect(recommend({ ...sample, taskType: 'classification' }).replacement?.cost).toBeCloseTo(18);
  expect(recommend({ ...sample, quality: 'frontier' }).options?.every(o => o.tier === 3)).toBe(true);
});

it('does not recommend switching on equal or higher bills', () => {
  expect(recommend({ ...sample, requests: 0 }).replacement).toBeNull();
  expect(recommend({ ...sample, provider: 'Mistral', model: 'ministral-3b-2512' }).savings).toBe(0);
});

it('prices DeepSeek traffic by peak share and avoids a spurious switch on a tie', () => {
  const w = { ...sample, provider: 'DeepSeek', model: 'deepseek-flash' };
  expect(recommend(w).currentCost).toBeCloseTo(48);
  expect(recommend({ ...w, peakShare: 50 }).currentCost).toBeCloseTo(36);
  expect(recommend({ ...w, peakShare: 0 }).replacement).toBeNull();
});

it('rejects mismatched providers, negative volumes and out-of-scope prompts', () => {
  for (const change of [{ provider: 'Google' }, { requests: -1 }, { inputTokens: 100001 }]) {
    expect(recommend({ ...sample, ...change })).toHaveProperty('error');
  }
});

it('covers every catalogue id and preserves unique keys', () => {
  expect(models.map(m => m.id).sort()).toEqual(Object.keys(tiers).sort());
});
