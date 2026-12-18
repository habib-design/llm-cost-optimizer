import { expect, it } from 'vitest';
import { models } from '../data/models';
import { optimize, priceTraffic, type Usage } from './optimize';

const sample: Usage = {
  provider: 'OpenAI', model: 'gpt-6.3-astra', requests: 40000,
  inputTokens: 2000, outputTokens: 500, taskType: 'chat', quality: 'good-enough',
  repeatedPrefix: 30, batchEligible: 20,
};

function report(w: Usage) {
  const r = optimize(w);
  if ('error' in r) throw new Error(r.error);
  return r;
}

function model(id: string) {
  const found = models.find(m => m.id === id);
  if (!found) throw new Error(id);
  return found;
}

it('does not double-count routing, replaced-model cache or committed batch tokens', () => {
  const r = report(sample);
  expect(r.model.id).toBe('mistral-small-4');
  expect(r.currentCost).toBe(1440);
  expect(r.levers.switch).toBeCloseTo(1416);
  expect(r.levers.routing).toBe(0);
  expect(r.levers.caching).toBe(0);
  expect(r.levers.batch).toBeCloseTo(2.40);
  expect(r.levers.commitment).toBeCloseTo(3.84);
  expect(r.optimized).toBeCloseTo(17.76);
  expect(r.savings).toBeCloseTo(1422.24);
});

it('charges one Claude write, four reads and five batch requests without overlap', () => {
  const w = { ...sample, inputTokens: 1000, outputTokens: 500, requests: 10,
    repeatedPrefix: 100, hitRate: 100, batchEligible: 50 };
  const p = priceTraffic(w, model('claude-sonnet-5-5'));
  expect(p.batch).toBeCloseTo(.0175, 8);
  expect(p.commitment).toBeCloseTo(.005, 8);
  expect(p.cost).toBeCloseTo(.0175 + .0025 + 4 * .0001 + .020, 8);
});

it('skips cache below minimum, on a cold request or with no hits', () => {
  const m = model('gpt-6.3-astra');
  expect(priceTraffic(sample, m).caching).toBe(0);
  const w = { ...sample, repeatedPrefix: 100 };
  expect(priceTraffic({ ...w, requests: 1 }, m).caching).toBe(0);
  expect(priceTraffic({ ...w, hitRate: 0 }, m).caching).toBe(0);
  expect(priceTraffic(w, m).caching).toBeGreaterThan(0);
});

it('preserves the quality floor and compares a 30 percent routing pilot separately', () => {
  const r = report({ ...sample, taskType: 'classification', batchEligible: 0, repeatedPrefix: 0 });
  expect(r.split?.cost).toBeCloseTo(.8 * (.7 * 1440 + .3 * 18));
  expect(r.levers.routing).toBe(0);
  expect(report({ ...sample, quality: 'frontier' }).split).toBeNull();
});

it('counts only verified discounts for DeepSeek', () => {
  const p = priceTraffic({ ...sample, repeatedPrefix: 100, batchEligible: 100 }, model('deepseek-flash'));
  expect(p.batch).toBe(0);
  expect(p.caching).toBeGreaterThan(0);
});

it('rejects impossible percentages', () => {
  for (const change of [{ hitRate: 110 }, { repeatedPrefix: -1 }, { batchEligible: NaN }]) {
    expect(optimize({ ...sample, ...change })).toHaveProperty('error');
  }
});

it('reconciles every plan to its original bill across models and traffic mixes', () => {
  for (const m of models) for (const batchEligible of [0, 35, 100]) for (const requests of [0, 1, 401]) {
    const r = report({ ...sample, model: m.id, provider: m.provider, inputTokens: 9000,
      repeatedPrefix: 80, batchEligible, requests });
    const sum = Object.values(r.levers).reduce((a,b) => a + b, 0);
    expect(sum + r.optimized).toBeCloseTo(r.currentCost, 8);
    expect(r.optimized).toBeGreaterThanOrEqual(0);
    expect(r.savings).toBeLessThanOrEqual(r.currentCost);
  }
});

it('keeps all traffic online when cache reuse beats batch pricing', () => {
  const p = priceTraffic({ ...sample, inputTokens: 1000, outputTokens: 0, requests: 10,
    repeatedPrefix: 100, hitRate: 100, batchEligible: 50 }, model('claude-sonnet-5-5'));
  expect(p.batch).toBe(0);
  expect(p.cost).toBeCloseTo(.0025 + 9 * .0001, 8);
});
