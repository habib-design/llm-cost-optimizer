import type { Snapshot } from '../src/lib/report.ts';
export const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
const escapeText = (s: string) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
export function render(data: Snapshot, url: string, date: string) {
  const title = usd(data.savings) + ' estimated monthly savings | Meterline';
  const description =
    usd(data.current) +
    ' to ' +
    usd(data.optimized) +
    ' per month across ' +
    data.rows.length +
    ' AI workload(s).';
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>${title}</title><meta property="og:type" content="website">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${url}/card.png">
<meta property="og:image:alt" content="${title}"><meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${url}/card.png">
<style>body{font:17px/1.55 system-ui;color:#183d33;background:#f4f7f6;margin:0}main{max-width:780px;margin:4vh auto;padding:16px}article,header{background:white;border-radius:18px;padding:clamp(16px,4vw,36px);margin:18px 0;overflow-wrap:anywhere}header{background:#103e33;color:white}h1{font-size:clamp(32px,6vw,54px);line-height:1.1;margin:16px 0}h2{font-size:21px}a{color:#075840;font-weight:bold}small{display:block}strong{color:#096649}</style></head>
<body><main><a href="/">✳ Meterline</a><header>SHARED ESTIMATE · ${date} UTC
<h1>${usd(data.savings)} saved per month</h1>${description}<p>${usd(data.savings * 12)} estimated annual savings</p></header>
${data.rows
  .map(
    (r, i) => `<article>WORKLOAD ${i + 1} · ${escapeText(r.task)}
<h2>${escapeText(r.model)} → ${r.routed ? 'route 30% to ' : ''}${escapeText(r.target)}</h2>
<p>${r.requests.toLocaleString('en-US')} requests/month · ${r.input} input and ${r.output} output tokens per request</p>
<strong>${usd(r.current)} → ${usd(r.optimized)} per month · Save ${usd(r.savings)}</strong>
<p>Model change ${usd(r.levers.switch + r.levers.routing)} · Batch ${usd(r.levers.batch)} · Cache ${usd(r.levers.caching)} · Commitment ${usd(r.levers.commitment)}</p>
<small>${r.meetsFloor ? 'Test quality on representative requests before switching.' : 'The selected quality requirement may be unmet.'}</small></article>`,
  )
  .join('')}
<p>Estimates use December 18, 2026 rates, an assumed 20% commitment discount on eligible usage and 12 identical months. Actual costs may vary.</p>
<a href="/">Estimate your own AI costs →</a></main></body></html>`;
}
