import type { Model } from '../data/models.ts';
import { estimate, recommend, tasks, tiers, type Request } from './recommend.ts';

export type Usage = Request & {
  repeatedPrefix: number;
  batchEligible: number;
  hitRate?: number;
};

// USD per million tokens. Omit unverified discounts. See PRICING_SOURCES.md.
type Rate = { read?: number; write?: number; minimum?: number; batch?: boolean };
const rates: Record<string, Rate> = {
  'gpt-6.3-astra': { read: .4, write: 10, minimum: 1024, batch: true },
  'gpt-6.1-terra': { read: .05, write: 1.25, minimum: 1024, batch: true },
  'gpt-6-luna': { read: .01, write: .125, minimum: 1024, batch: true },
  'claude-opus-5-5': { read: .2, write: 5, minimum: 512, batch: true },
  'claude-sonnet-5-5': { read: .1, write: 2.5, minimum: 512, batch: true },
  'claude-haiku-5-5': { read: .01, write: .125, minimum: 512, batch: true },
  'gemini-3-1-pro-preview': { read: .2, minimum: 6144, batch: true },
  'gemini-3-8-flash': { read: .075, minimum: 6144, batch: true },
  'gemini-3-1-flash-lite': { read: .025, minimum: 4096, batch: true },
  'mistral-large-4': { read: .07, minimum: 1024, batch: true },
  'mistral-small-4': { batch: true },
  'ministral-3-3b': { batch: true },
  'deepseek-flash': { read: .003, minimum: 1024 },
  'deepseek-v4-pro': { read: .022, minimum: 1024 },
  'gpt-oss-120b': { read: .165, minimum: 1024, batch: true },
  'gpt-oss-20b': { read: .085, minimum: 1024, batch: true },
  'qwen-3-8-27b': {},
};

export function priceTraffic(w: Usage, model: Model) {
  const rate = rates[model.id] ?? {};
  const list = estimate(w, model);
  const factor = model.provider === 'DeepSeek' ? 1 + (w.peakShare ?? 100) / 100 : 1;
  const prefix = Math.floor(w.inputTokens * w.repeatedPrefix / 100);
  const unit = model.inputPricePerMillion * factor;
  const onlineCost = (count: number) => {
    const base = estimate({ ...w, requests: count }, model);
    // The first request must populate the cache. Every miss pays the write rate.
    const hits = Math.max(0, count - 1) * (w.hitRate ?? 80) / 100;
    const cached = (hits * (rate.read ?? 0) * factor + (count - hits) * (rate.write ?? unit));
    const potential = (count * unit - cached) * prefix / 1e6;
    const caching = rate.read != null && prefix >= (rate.minimum ?? 0) && potential > .2 * count * prefix * unit / 1e6
      ? potential : 0;
    // Meterline applies only to tokens still billed at ordinary list price.
    const eligible = base - (caching ? count * prefix * unit / 1e6 : 0);
    const commitment = .2 * Math.max(0, eligible);
    return { caching, commitment, cost: base - caching - commitment };
  };
  const full = onlineCost(w.requests);
  const delayed = rate.batch ? Math.floor(w.requests * w.batchEligible / 100) : 0;
  const live = onlineCost(w.requests - delayed);
  const batch = estimate({ ...w, requests: delayed }, model) * .5;
  // A high cache-hit rate can beat batch. Only adopt batch if cheaper.
  if (live.cost + batch < full.cost - 1e-9) {
    return { ...live, list, batch, cost: live.cost + batch };
  }
  return { ...full, list, batch: 0 };
}

export function optimize(w: Usage) {
  const result = recommend(w);
  if ('error' in result) return { error: result.error };
  if (![w.repeatedPrefix, w.batchEligible, w.hitRate ?? 80].every(x => Number.isFinite(x) && x >= 0 && x <= 100)) {
    return { error: 'Use percentages from 0 to 100.' };
  }
  const { current, currentCost, eligible } = result;
  const baseline = priceTraffic(w, current);
  const candidates = eligible.map(({ model, tier }) => ({
    model, tier, ...priceTraffic(w, model),
  })).sort((a, b) => a.cost - b.cost || b.tier - a.tier || a.model.id.localeCompare(b.model.id));
  const best = candidates.find(c => c.list <= currentCost && c.cost < baseline.cost - 1e-9);
  const selected = best ?? { model: current, ...baseline };
  // Simulate a conservative pilot. Do not relax the selected quality floor.
  const count = Math.floor(w.requests * .3);
  const retained = priceTraffic({ ...w, requests: w.requests - count }, current);
  const route = eligible.filter(o => o.model.tier === 'smallest' && o.cost < currentCost
    && eligible.some(e => e.model.id === current.id))
    .map(({ model }) => ({ model, ...priceTraffic({ ...w, requests: count }, model) }))
    .sort((a, b) => a.cost - b.cost)[0];
  const split = route && count ? {
    model: route.model,
    cost: retained.cost + route.cost,
    list: retained.list + route.list,
    caching: retained.caching + route.caching,
    batch: retained.batch + route.batch,
    commitment: retained.commitment + route.commitment,
  } : null;
  const routed = !!split && split.cost < selected.cost - 1e-9;
  const plan = routed && split ? split : selected;
  const change = Math.max(0, currentCost - plan.list);
  return {
    current, currentCost, model: plan.model, optimized: plan.cost, routed,
    savings: Math.max(0, currentCost - plan.cost),
    options: candidates.slice(0, 3), split, baseline,
    meetsFloor: !!best || eligible.some(o => o.model.id === current.id),
    tier: tiers[plan.model.id][tasks.findIndex(t => t === w.taskType)],
    levers: { switch: routed ? 0 : change, routing: routed ? change : 0,
      batch: plan.batch, caching: plan.caching, commitment: plan.commitment },
  };
}

export type Report = Exclude<ReturnType<typeof optimize>, { error: unknown }>;
