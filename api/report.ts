import { createHmac } from 'node:crypto';
import { isIP } from 'node:net';
import { snapshot, bands, type Snapshot } from '../src/lib/report.ts';
import { render, usd } from '../server/view.ts';

type Input = {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body: unknown;
  query: Record<string, string | string[]>;
};
type Output = {
  status(n: number): Output;
  setHeader(k: string, v: string): void;
  send(s: string | Buffer): void;
  json(body: unknown): void;
};
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const field = (s: unknown, max: number) => {
  if (typeof s !== 'string' || s.length > max || /[\r\n]/.test(s)) throw Error('Invalid field');
  return s.trim();
};
function lead(value: Record<string, unknown>) {
  const email = field(value.email, 254).toLowerCase();
  const band = field(value.band ?? '', 32);
  const interest = field(value.interest ?? 'report', 10);
  if (
    !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) ||
    (band && !bands.includes(band)) ||
    !['report', 'call', 'alerts'].includes(interest)
  )
    throw Error('Invalid contact');
  return {
    email,
    company: field(value.company ?? '', 100),
    role: field(value.role ?? '', 80),
    band,
    interest,
  };
}
export default async function report(req: Input, res: Output) {
  const {
    SUPABASE_URL: db,
    SUPABASE_SERVICE_ROLE_KEY: key,
    INTAKE_SALT: salt,
    BREVO_API_KEY,
    REPORT_FROM,
  } = process.env;
  const origin = 'https://llm-cost-optimizer-steel.vercel.app';
  const fail = (code: number, error: string) => res.status(code).json({ error });
  if (!db || !key) return fail(503, 'Report storage unavailable.');
  const headers = {
    apikey: key,
    Authorization: 'Bearer ' + key,
    'Content-Type': 'application/json',
  };
  try {
    if (req.method === 'GET' || req.method === 'HEAD') {
      const { id, card } = req.query;
      if (typeof id !== 'string' || !uuid.test(id)) return fail(404, 'Report not found.');
      const response = await fetch(db + '/rest/v1/reports?select=snapshot,created_at&id=eq.' + id, {
        headers,
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) return fail(503, 'Report unavailable.');
      const [saved] = (await response.json()) as { snapshot: Snapshot; created_at: string }[];
      if (!saved) return fail(404, 'Report not found.');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Referrer-Policy', 'no-referrer');
      res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=3600');
      if (card === '1') {
        const image = await (await import('../server/card.ts')).card(saved.snapshot.savings);
        res.setHeader('Content-Type', 'image/png');
        return res.status(200).send(image);
      }
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res
        .status(200)
        .send(render(saved.snapshot, origin + '/reports/' + id, saved.created_at.slice(0, 10)));
    }
    if (req.method !== 'POST') return fail(405, 'Unsupported method.');
    res.setHeader('Cache-Control', 'no-store');
    if (String(req.headers['content-type']).split(';')[0] !== 'application/json')
      return fail(415, 'JSON required.');
    const ip = req.headers['x-vercel-forwarded-for'];
    if (typeof ip !== 'string' || !isIP(ip) || !salt)
      return fail(503, 'Report service unavailable.');
    let payload: Snapshot;
    let contact: ReturnType<typeof lead> | null;
    try {
      const body = req.body as {
        workloads: Parameters<typeof snapshot>[0];
        contact?: Record<string, unknown>;
      };
      if (Buffer.byteLength(JSON.stringify(body)) > 24000) return fail(413, 'Request too large.');
      payload = snapshot(body.workloads);
      contact = body.contact === undefined ? null : lead(body.contact);
    } catch {
      return fail(
        400,
        'Check your email and workloads. Use 1–20 workloads with positive request counts.',
      );
    }
    if (contact && (!BREVO_API_KEY || !REPORT_FROM))
      return fail(503, 'Email is unavailable. Create a public link instead.');
    const hash = (v: string) => createHmac('sha256', salt).update(v).digest('hex');
    const saved = await fetch(db + '/rest/v1/rpc/save_meterline', {
      method: 'POST',
      headers,
      signal: AbortSignal.timeout(5000),
      body: JSON.stringify({
        client_key: hash(ip),
        recipient_key: contact ? hash(contact.email) : null,
        payload,
        contact,
      }),
    });
    if (!saved.ok) return fail(503, 'Unable to save report.');
    const id = await saved.json();
    if (id === null) return fail(429, 'Daily limit reached. Try again tomorrow (UTC).');
    if (typeof id !== 'string' || !uuid.test(id)) return fail(503, 'Unable to save report.');
    const url = origin + '/reports/' + id;
    if (!contact) return res.status(201).json({ url });
    const sent = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      signal: AbortSignal.timeout(8000),
      headers: { 'Content-Type': 'application/json', 'api-key': BREVO_API_KEY! },
      body: JSON.stringify({
        sender: { name: 'Meterline', email: REPORT_FROM },
        to: [{ email: contact.email }],
        subject: 'Your Meterline savings estimate',
        textContent:
          'Estimated monthly savings: ' +
          usd(payload.savings) +
          '\n\nView your public report: ' +
          url +
          '\n\nAnyone with this link can read the report. If you did not request this estimate, ignore this email.',
      }),
    }).catch(() => null);
    return res.status(201).json({ url, accepted: !!sent?.ok });
  } catch {
    return fail(503, 'Report service temporarily unavailable.');
  }
}
