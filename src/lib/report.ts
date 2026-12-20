import { optimize, type Usage } from './optimize.ts';

export const bands = ['Under $100', '$100–999', '$1,000–9,999', '$10,000+'];
export function snapshot(lines: Usage[]) {
  if (!Array.isArray(lines) || !lines.length || lines.length > 20) throw Error('Invalid count');
  const rows = lines.map((w) => {
    if (
      !w ||
      typeof w.model !== 'string' ||
      w.model.length > 100 ||
      !Number.isSafeInteger(w.requests) ||
      w.requests < 1 ||
      w.requests > 1e12 ||
      typeof w.taskType !== 'string' ||
      typeof w.quality !== 'string'
    )
      throw Error('Invalid workload');
    const plan = optimize(w);
    if ('error' in plan) throw Error(plan.error);
    // Only return known catalogue strings and validated fields. Never persist raw prompts.
    return {
      model: plan.current.provider + ' / ' + plan.current.name,
      target: plan.model.provider + ' / ' + plan.model.name,
      task: w.taskType,
      requests: w.requests,
      input: w.inputTokens,
      output: w.outputTokens,
      current: plan.currentCost,
      optimized: plan.optimized,
      savings: plan.savings,
      routed: plan.routed,
      meetsFloor: plan.meetsFloor,
      levers: plan.levers,
    };
  });
  const current = rows.reduce((s, r) => s + r.current, 0);
  const optimized = rows.reduce((s, r) => s + r.optimized, 0);
  return { rows, current, optimized, savings: Math.max(0, current - optimized) };
}
export type Snapshot = ReturnType<typeof snapshot>;
