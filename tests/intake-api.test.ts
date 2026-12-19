import { afterEach, expect, it, vi } from 'vitest';
import intake from '../api/intake.ts';

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });
const req = { method: 'POST', headers: { 'content-type': 'application/json', 'x-vercel-forwarded-for': '192.0.2.1' }, body: { description: '40k chats' } };
function setup() {
  for (const name of ['SUPABASE_URL', 'GROQ_API_KEY', 'SUPABASE_SERVICE_ROLE_KEY', 'INTAKE_SALT']) vi.stubEnv(name, 'test');
  const fetch = vi.fn();
  vi.stubGlobal('fetch', fetch);
  const status = vi.fn(() => ({ json: vi.fn() }));
  return { fetch, status };
}
it('fails closed when the reservation is refused', async () => {
  const { fetch, status } = setup();
  fetch.mockResolvedValueOnce(Response.json(false));
  await intake(req, { status });
  expect(status).toHaveBeenCalledWith(429);
  expect(fetch).toHaveBeenCalledTimes(1);
});
it('handles invalid provider output without disclosing it', async () => {
  const { fetch, status } = setup();
  fetch.mockResolvedValueOnce(Response.json(true)).mockResolvedValueOnce(Response.json({ choices: [{ message: { content: '{}' } }] }));
  await intake(req, { status });
  expect(status).toHaveBeenCalledWith(502);
});
