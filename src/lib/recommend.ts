import { models, type Model } from '../data/models.ts';
import { calculateMonthlyCost, type CostWorkload } from './costEngine.ts';

export const tasks = ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'] as const;

// Columns follow tasks above. 1 = basic, 2 = standard, 3 = frontier.
// These are editorial estimates. See MODEL_TIERS.md for the evidence.
export const tiers: Record<string, [number, number, number, number, number, number]> = {
  'gpt-6.3-astra':        [3, 3, 3, 3, 3, 3],
  'gpt-6.1-terra':        [2, 2, 2, 2, 2, 2],
  'gpt-6-luna':           [1, 2, 1, 1, 1, 1],
  'claude-opus-5-5':      [3, 3, 3, 3, 3, 3],
  'claude-sonnet-5-5':    [2, 2, 2, 2, 2, 2],
  'claude-haiku-5-5':     [1, 2, 1, 1, 1, 1],
  'gemini-3-1-pro-preview': [3, 3, 3, 3, 3, 3],
  'gemini-3-8-flash':     [2, 2, 2, 2, 2, 2],
  'gemini-3-1-flash-lite':[1, 2, 1, 1, 1, 1],
  'mistral-large-4':      [2, 2, 2, 2, 2, 2],
  'mistral-small-4':      [2, 2, 2, 2, 1, 1],
  'ministral-3-3b':       [1, 1, 1, 0, 0, 0],
  'deepseek-v4-pro':      [2, 2, 2, 2, 2, 2],
  'deepseek-flash':       [2, 2, 2, 1, 1, 2],
  'gpt-oss-120b':         [2, 2, 2, 2, 2, 2],
  'qwen-3-8-27b':         [2, 2, 2, 2, 2, 2],
  'gpt-oss-20b':          [1, 2, 1, 1, 1, 1],
};

export type Request = CostWorkload & {
  model: string;
  provider: string;
  taskType: string;
  quality: string;
  peakShare?: number;
};

export function resolveModel(provider: string, value: string) {
  const key = value.trim().toLowerCase();
  return models.find(m => m.provider === provider &&
    [m.id, m.apiModelId, m.name].some(alias => alias.toLowerCase() === key));
}

export function estimate(w: Request, model: Model) {
  // Base DeepSeek prices are off-peak. Peak rates are double.
  const factor = model.provider === 'DeepSeek' ? 1 + (w.peakShare ?? 100) / 100 : 1;
  return calculateMonthlyCost(w, model) * factor;
}

export function recommend(w: Request) {
  const current = resolveModel(w.provider, w.model);
  const column = tasks.findIndex(task => task === w.taskType);
  const minimum = ['cheapest', 'good-enough', 'frontier'].indexOf(w.quality) + 1;
  const peak = w.peakShare ?? 100;
  if (!current || column < 0 || !minimum) return { error: 'Select a listed provider, model, task and quality.' };
  if (![w.requests, w.inputTokens, w.outputTokens, peak].every(n => Number.isFinite(n) && n >= 0)
      || !Number.isSafeInteger(w.requests) || peak > 100) {
    return { error: 'Check requests, token counts and the peak traffic percentage.' };
  }
  // Restrict this first comparison to short text requests with common limits.
  if (w.inputTokens > 100_000 || w.outputTokens > 16_384) {
    return { error: 'This comparison supports up to 100,000 input and 16,384 output tokens per request.' };
  }
  const currentCost = estimate(w, current);
  const options = models
    .map(model => ({ model, tier: tiers[model.id]?.[column] ?? 0, cost: estimate(w, model) }))
    .filter(option => option.tier >= minimum)
    .sort((a, b) => a.cost - b.cost || b.tier - a.tier || a.model.id.localeCompare(b.model.id));
  const best = options[0];
  const replacement = best && best.cost < currentCost - 1e-9 ? best : null;
  return {
    current, currentCost, replacement, eligible: options, options: options.slice(0, 3),
    savings: replacement ? currentCost - replacement.cost : 0,
  };
}
