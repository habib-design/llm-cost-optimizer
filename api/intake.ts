import { createHmac } from 'node:crypto';
import { isIP } from 'node:net';
import { parseIntake, prompt, schema } from '../src/lib/intake.ts';

type Input = { method?: string; headers: Record<string, string | string[] | undefined>; body: unknown };
type Output = { status(code: number): { json(body: unknown): void } };

export default async function intake(req: Input, res: Output) {
  const fail = (status: number) => res.status(status).json({ error: 'Use the manual form.' });
  if (req.method !== 'POST') return fail(405);
  if (typeof req.headers['content-type'] !== 'string'
      || req.headers['content-type'].split(';')[0] !== 'application/json') return fail(415);
  const body = req.body;
  if (!body || typeof body !== 'object' || !('description' in body)
      || Object.keys(body).length !== 1 || typeof body.description !== 'string'
      || !body.description.trim() || body.description.length > 1500) return fail(400);
  const { GROQ_API_KEY, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, INTAKE_SALT } = process.env;
  const ip = req.headers['x-vercel-forwarded-for'];
  if (!GROQ_API_KEY || !SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY || !INTAKE_SALT
      || typeof ip !== 'string' || !isIP(ip)) return fail(503);
  try {
    const hash = createHmac('sha256', INTAKE_SALT).update(ip).digest('hex');
    const limit = await fetch(SUPABASE_URL + '/rest/v1/rpc/reserve_intake', {
      method: 'POST', signal: AbortSignal.timeout(3000),
      headers: { 'Content-Type': 'application/json', apikey: SUPABASE_SERVICE_ROLE_KEY,
        Authorization: 'Bearer ' + SUPABASE_SERVICE_ROLE_KEY },
      body: JSON.stringify({ client_hash: hash }),
    });
    if (!limit.ok) return fail(503);
    if (await limit.json() !== true) return fail(429);
    const reply = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST', signal: AbortSignal.timeout(12000),
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + GROQ_API_KEY },
      body: JSON.stringify({
        model: 'openai/gpt-oss-20b', max_completion_tokens: 2048,
        messages: [{ role: 'system', content: prompt }, { role: 'user', content: body.description }],
        response_format: { type: 'json_schema', json_schema: { name: 'workloads', strict: true, schema } },
      }),
    });
    if (!reply.ok) return fail(502);
    const payload = await reply.json() as { choices: { message: { content: string } }[] };
    const data = JSON.parse(payload.choices[0].message.content);
    parseIntake(data);
    return res.status(200).json(data);
  } catch {
    return fail(502);
  }
}
