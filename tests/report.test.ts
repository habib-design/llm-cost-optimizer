import { afterEach, expect, it, vi } from 'vitest';
import report from '../api/report.ts';
import { snapshot } from '../src/lib/report.ts';
import { render } from '../server/view.ts';
import { card } from '../server/card.ts';

const work = {
  provider: 'OpenAI',
  model: 'gpt-6.3-astra',
  requests: 40000,
  inputTokens: 2000,
  outputTokens: 500,
  taskType: 'chat',
  quality: 'good-enough',
  repeatedPrefix: 30,
  batchEligible: 20,
};
const id = 'dadb2345-beef-4dec-a000-000000000001';
const contact = {
  email: 'example@example.org',
  company: 'Secret Co',
  role: 'Lead',
  interest: 'call',
};
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
async function post(returned: string | null, mailOK = true, details = contact) {
  const calls = vi
    .fn()
    .mockResolvedValueOnce({ ok: true, json: async () => returned })
    .mockResolvedValueOnce({ ok: mailOK });
  vi.stubGlobal('fetch', calls);
  for (const key of [
    'SUPABASE_URL',
    'SUPABASE_SERVICE_ROLE_KEY',
    'REPORT_FROM',
    'BREVO_API_KEY',
    'INTAKE_SALT',
  ])
    vi.stubEnv(key, 'test');
  const res = {
    status: vi.fn().mockReturnThis(),
    json: vi.fn(),
    setHeader: vi.fn(),
    send: vi.fn(),
  };
  await report(
    {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-vercel-forwarded-for': '192.0.2.4' },
      query: {},
      body: { workloads: [work], contact: details },
    },
    res,
  );
  return { calls, res };
}
it('recalculates savings without persisting arbitrary fields', () => {
  const input = { ...work, description: 'PRIVATE', savings: 99999, ...contact };
  const data = snapshot([input]);
  expect(data.savings).toBeCloseTo(1422.24);
  expect(JSON.stringify(data)).not.toMatch(/PRIVATE|example@|Secret Co/);
});
it('rejects invalid or oversized reports', () => {
  expect(() => snapshot(Array(21).fill(work))).toThrow();
  expect(() => snapshot([{ ...work, requests: -1 }])).toThrow();
});
it('includes server-rendered social metadata', () => {
  const page = render(snapshot([work]), 'https://example.org/reports/' + id, '2026-12-19');
  expect(page).toContain('og:image');
  expect(page).toContain(id + '/card.png');
  expect(page).toContain('summary_large_image');
  expect(page).toContain('$1,422.24');
});
it('renders a 1200 by 630 PNG', async () => {
  const png = await card(1422.24);
  expect(png.readUInt32BE(16)).toBe(1200);
  expect(png.readUInt32BE(20)).toBe(630);
}, 20_000);
it('stops before storage on invalid email', async () => {
  const { calls, res } = await post(id, true, { ...contact, email: 'bad' });
  expect(calls).not.toHaveBeenCalled();
  expect(res.status).toHaveBeenCalledWith(400);
});
it('never sends after rate rejection', async () => {
  const { calls, res } = await post(null);
  expect(calls).toHaveBeenCalledTimes(1);
  expect(res.status).toHaveBeenCalledWith(429);
});
it('keeps private details out of the report and sends the link', async () => {
  const { calls, res } = await post(id);
  const body = JSON.parse(calls.mock.calls[0][1].body);
  expect(body.contact.company).toBe(contact.company);
  expect(JSON.stringify(body.payload)).not.toContain(contact.company);
  expect(calls.mock.calls[1][1].body).toContain('/reports/' + id);
  expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ accepted: true }));
});
it('preserves the report if email fails', async () => {
  const { res } = await post(id, false);
  expect(res.json).toHaveBeenCalledWith({
    accepted: false,
    url: 'https://llm-cost-optimizer-steel.vercel.app/reports/' + id,
  });
});
