import { Share } from './Share';
import { useEffect, useState } from 'react';
import './App.css';
import { parseIntake } from './lib/intake';
import { models } from './data/models';
import { optimize, type Report } from './lib/optimize';
import { resolveModel } from './lib/recommend';

type Workload = {
  id: string;
  provider: string;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  taskType: string;
  quality: string;
  repeatedPrefix: number;
  batchEligible: number;
  peakShare?: number;
  hitRate?: number;
  inferred?: string[];
};

const createWorkload = (): Workload => ({
  id: crypto.randomUUID(),
  provider: 'OpenAI',
  model: '',
  requests: 40000,
  inputTokens: 2000,
  outputTokens: 500,
  taskType: 'chat',
  quality: 'good-enough',
  repeatedPrefix: 30,
  batchEligible: 20,
});

const providers = [...new Set(models.map(m => m.provider))];
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 4 });

const levels = ['Excluded', 'Basic', 'Standard', 'Frontier'];
const tradeoffs = [
  '', 'Check complex edge cases', 'Validate harder requests', 'Higher capability target, often higher cost',
];

function Comparison({ report }: { report: ReturnType<typeof optimize> }) {
  if ('error' in report) return <p role="status">{report.error}</p>;
  const { current, currentCost, model, optimized, savings, options, split, baseline } = report;
  const change = current.id !== model.id;
  return (
    <section className="comparison" aria-label="Model comparison">
      <span className="step-label">MONTHLY ESTIMATE · USD</span>
      <h4>{current.name} at {usd.format(currentCost)} → {report.routed ? 'route 30% to ' : ''}
        {model.provider} / {model.name} at {usd.format(optimized)}</h4>
      <p><strong>Save {usd.format(savings)} per month. </strong>
        {!report.meetsFloor ? 'No lower-cost switch meets your quality floor. The current model also falls below it. Review the options below.'
          : change ? 'This plan reduces the bill while meeting the estimated quality floor for your task.'
          : 'Keep the current model under the selected cost and quality constraints.'}</p>
      <details>
        <summary>Compare models and routing</summary>
        <p>Eligible single-model plans, including estimated discounts</p>
        <ol>
          {options.map(({ model: option, cost, tier }) => (
            <li key={option.id}>
              <a href={option.pricingSource} target="_blank" rel="noreferrer">{option.provider} / {option.name}</a>
              {' · '}{levels[tier]} · {usd.format(cost)} · {tradeoffs[tier]}
            </li>
          ))}
        </ol>
        <p>{split
          ? `Routing 30% to ${split.model.name} and keeping the rest on ${current.name} costs ${usd.format(split.cost)}. This saves ${usd.format(currentCost - split.cost)} against the original bill. Keeping all traffic on ${current.name} with discounts costs ${usd.format(baseline.cost)}.`
          : 'No cheaper eligible small model for a 30% routing trial at this volume and quality.'}</p>
        <small>We compare routing with a full switch and count only one. A 30% pilot leaves most requests on your current model while you check easier cases.</small>
        <small><strong>Before switching</strong> · Run the same task on both models. Compare accuracy against your benchmark, total response time and how often you need to repeat context.</small>
      </details>
    </section>
  );
}

const labels = {
  switch: 'Model switch', routing: 'Routing', batch: 'Batch processing',
  caching: 'Prompt caching', commitment: 'Meterline commitment',
};

function Summary({ reports }: { reports: Report[] }) {
  const current = reports.reduce((sum, row) => sum + row.currentCost, 0);
  const monthly = reports.reduce((sum, row) => sum + row.optimized, 0);
  const saved = Math.max(0, current - monthly);
  const keys = Object.keys(labels) as Array<keyof typeof labels>;
  const amounts = keys.map(key => reports.reduce((sum, row) => sum + row.levers[key], 0));
  const peak = Math.max(.000001, ...amounts);
  return (
    <section className="results" aria-labelledby="result-title">
      <span className="step-label">STEP 02 · ALL WORKLOADS</span>
      <h2 id="result-title">Your savings estimate</h2>
      <div className="totals" aria-live="polite">
        <div>Current / month<strong>{usd.format(current)}</strong></div>
        <div>Optimized / month<strong>{usd.format(monthly)}</strong></div>
        <div>Monthly savings<strong>{usd.format(saved)}</strong></div>
        <div>Annual savings<strong>{usd.format(saved * 12)}</strong></div>
      </div>
      <h3>Where the monthly savings come from</h3>
      {keys.map((key, i) => (
        <div key={key} className="lever">
          <span>{labels[key]}</span>
          <div aria-hidden="true"><div style={{ width: (amounts[i] / peak * 100) + '%' }} /></div>
          <b>{usd.format(amounts[i])}</b>
        </div>
      ))}
      <p>We choose one model plan, separate delayed requests for batch pricing, then cache eligible online prefixes. Meterline’s assumed 20% discount applies only to remaining list-price tokens.</p>
      <small>Annual savings use 12 identical months at December 18 rates. Gemini 3.8 Flash introductory pricing ends December 31. Cache hits and quality tiers are estimates.</small>
      {saved > 1000 && <p className="action"><strong>Review your savings with Meterline</strong><br />Discuss a pilot before committing capacity. Confirm quality and actual traffic first.</p>}
      {saved < 50 && <p className="action"><strong>Limited savings at this volume</strong><br />A switch may cost more in engineering time than it saves. Consider watching provider prices.</p>}
    </section>
  );
}

function App() {
  const [workloads, setWorkloads] = useState<Workload[]>(() => {
    try {
      const saved = localStorage.getItem('llm-workloads');
      const rows: Workload[] = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(rows) || !rows.length) return [createWorkload()];
      return rows.map(row => ({
        ...row,
        provider: row.provider === 'Google Gemini' ? 'Google' : row.provider,
      }));
    } catch {
      return [createWorkload()];
    }
  });

  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [previous, setPrevious] = useState<Workload[] | null>(null);
  const reviewing = previous !== null;

  async function extract() {
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch('/api/intake', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description }), signal: AbortSignal.timeout(18000),
      });
      if (!response.ok) {
        setMessage(response.status === 429
          ? 'Daily limit reached. Please use the manual form below.'
          : 'AI is unavailable. Please use the manual form below.');
        return;
      }
      const lines = parseIntake(await response.json());
      setPrevious(workloads);
      setWorkloads(lines.map(line => ({ ...line, id: crypto.randomUUID() })));
    } catch {
      setMessage('Could not read a valid workload. Your entries are safe. Use the manual form below.');
    } finally {
      setBusy(false);
    }
  }

  function finishReview(accept: boolean) {
    if (!previous) return;
    setWorkloads(accept ? workloads.map(line => ({ ...line, inferred: undefined })) : previous);
    setPrevious(null);
  }

  useEffect(() => {
    if (reviewing) return;
    localStorage.setItem('llm-workloads', JSON.stringify(workloads));
  }, [workloads, reviewing]);

  function updateWorkload<K extends keyof Workload>(
    id: string,
    field: K,
    value: Workload[K]
  ) {
    setWorkloads((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value, ...(field === 'provider' ? { model: '' } : {}) } : item
      )
    );
  }

  function addWorkload() {
    setWorkloads((current) => [...current, createWorkload()]);
  }

  function removeWorkload(id: string) {
    setWorkloads((current) =>
      current.length > 1 ? current.filter((item) => item.id !== id) : current
    );
  }

  const reports = reviewing ? [] : workloads.map(optimize);
  const ready = reports.filter((row): row is Report => !('error' in row));

  return (
    <main className="app">
      <header className="topbar">
        <a className="brand" href="/">
          <span className="brand-icon">✳</span>
          Meterline
        </a>
        <span className="header-label">LLM COST OPTIMIZER</span>
      </header>

      <section className="intro">
        <span className="eyebrow">OPTIMIZE YOUR AI SPEND</span>
        <h1>
          Are you spending more
          <br />
          than you need to?
        </h1>
        <p>
          Understand your LLM costs, discover cheaper model alternatives, and
          find opportunities to save.
        </p>
      </section>

      <section className="intake" aria-label="Describe workloads">
        <label htmlFor="description">Describe your AI usage</label>
        <p>Optional. This sends your description to Groq. Leave out customer data and secrets.</p>
        <textarea id="description" rows={3} maxLength={1500}
          value={description} disabled={busy || reviewing}
          placeholder="We use GPT-6 Luna for 40k support chats each month and Claude Haiku 5.5 to classify 200k tickets overnight."
          onChange={e => setDescription(e.target.value)} />
        {!reviewing && <button type="button" className="add-button" onClick={extract}
          disabled={busy || !description.trim()}>{busy ? 'Reading…' : 'Fill in workloads'}</button>}
        <span role="status">{message}</span>
        {reviewing && <p>Review the suggestions below. Confirming replaces your saved workloads. Cancel to restore your previous entries. Peak traffic and cache hit rates use adjustable defaults.</p>}
      </section>

      <fieldset className="workload-section" disabled={busy}>
        <div className="section-heading">
          <div>
            <span className="step-label">STEP 01</span>
            <h2>Your workloads</h2>
            <p>Enter metered API usage only. Leave out fixed subscriptions and seat fees.</p>
          </div>
          <span className="count">{workloads.length} workload(s)</span>
        </div>

        {workloads.map((workload, index) => (
          <article className="workload-card" key={workload.id}>
            <div className="card-heading">
              <h3>Workload {index + 1}</h3>
              {workloads.length > 1 && (
                <button
                  className="remove-button"
                  onClick={() => removeWorkload(workload.id)}
                  type="button"
                >
                  Remove
                </button>
              )}
            </div>

            {reviewing && workload.inferred && <p className="inferred">
              {workload.inferred.length ? 'Inferred or missing fields to check: ' + workload.inferred.map(field =>
                field.replace(/([A-Z])/g, ' $1').toLowerCase()).join(', ') : 'Check all extracted values.'}
            </p>}
            <div className="form-grid">
              <label>
                Provider
                <select
                  value={workload.provider}
                  onChange={(e) =>
                    updateWorkload(workload.id, 'provider', e.target.value)
                  }
                >
                  {!providers.includes(workload.provider) && <option value={workload.provider}>{workload.provider || 'Select provider'}</option>}
                  {providers.map((provider) => (
                    <option key={provider} value={provider}>
                      {provider}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Current model
                <select
                  value={resolveModel(workload.provider, workload.model)?.id ?? ''}
                  onChange={e => updateWorkload(workload.id, 'model', e.target.value)}
                  required
                >
                  <option value="">{workload.model ? 'Unlisted model — select a model' : 'Select a model'}</option>
                  {models.filter(m => m.provider === workload.provider).map(m => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                </select>
              </label>

              <label>
                Monthly requests
                <input
                  type="number"
                  min="1"
                  value={workload.requests}
                  onChange={(e) =>
                    updateWorkload(
                      workload.id,
                      'requests',
                      Number(e.target.value)
                    )
                  }
                />
                <small>Count each API call. One debugging request and two follow-ups count as three.</small>
              </label>

              <label>
                Average input tokens / request
                <input
                  type="number"
                  min="0"
                  value={workload.inputTokens}
                  onChange={(e) =>
                    updateWorkload(
                      workload.id,
                      'inputTokens',
                      Number(e.target.value)
                    )
                  }
                />
              </label>

              <label>
                Average output tokens / request
                <input
                  type="number"
                  min="0"
                  value={workload.outputTokens}
                  onChange={(e) =>
                    updateWorkload(
                      workload.id,
                      'outputTokens',
                      Number(e.target.value)
                    )
                  }
                />
              </label>

              <label>
                Task type
                <select
                  value={workload.taskType}
                  onChange={(e) =>
                    updateWorkload(workload.id, 'taskType', e.target.value)
                  }
                >
                  <option value="chat">Chat</option>
                  <option value="classification">
                    Classification / extraction
                  </option>
                  <option value="summarisation">Summarisation</option>
                  <option value="code">Code generation</option>
                  <option value="rag">RAG / Q&A</option>
                  <option value="agentic">Agentic / multi-step</option>
                </select>
              </label>

              <label>
                Quality requirement
                <select
                  value={workload.quality}
                  onChange={(e) =>
                    updateWorkload(workload.id, 'quality', e.target.value)
                  }
                >
                  <option value="frontier">Must stay frontier</option>
                  <option value="good-enough">Good enough is fine</option>
                  <option value="cheapest">Cheapest that works</option>
                </select>
              </label>

              <label>
                Repeated input prefix (%)
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={workload.repeatedPrefix}
                  onChange={(e) =>
                    updateWorkload(
                      workload.id,
                      'repeatedPrefix',
                      Number(e.target.value)
                    )
                  }
                />
              </label>

              <label>
                Batch-eligible requests (%)
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={workload.batchEligible}
                  onChange={(e) =>
                    updateWorkload(
                      workload.id,
                      'batchEligible',
                      Number(e.target.value)
                    )
                  }
                />
                <small>Count only work that can wait up to 24 hours, such as overnight analysis. Exclude live chats and interactive agent steps.</small>
              </label>
              <label>
                DeepSeek peak traffic (%) for comparison
                <input type="number" min="0" max="100" value={workload.peakShare ?? 100}
                  onChange={e => updateWorkload(workload.id, 'peakShare', Number(e.target.value))} />
                <small>Defaults to peak pricing. Use 0 for off-peak only.</small>
              </label>
              <label>
                Estimated cache hit rate (%)
                <input type="number" min="0" max="100" value={workload.hitRate ?? 80}
                  onChange={e => updateWorkload(workload.id, 'hitRate', Number(e.target.value))} />
                <small>Assume 80% of repeat requests reuse the prefix. Set 0 to disable.</small>
              </label>
            </div>
            {!reviewing && <Comparison report={reports[index]} />}
          </article>
        ))}

        <button className="add-button" onClick={addWorkload} type="button">
          + Add another workload
        </button>

        {reviewing && <div className="review">
          <button type="button" className="add-button" disabled={workloads.some(w =>
            !resolveModel(w.provider, w.model) || !Number.isSafeInteger(w.requests) || w.requests < 1 ||
            w.inputTokens < 0 || w.inputTokens > 100000 || w.outputTokens < 0 || w.outputTokens > 16384 ||
            [w.repeatedPrefix, w.batchEligible, w.peakShare ?? 100, w.hitRate ?? 80].some(n => n < 0 || n > 100))}
            onClick={() => finishReview(true)}>Confirm and calculate</button>
          <button type="button" className="remove-button" onClick={() => finishReview(false)}>Cancel review</button>
          <small>Select a model and enter positive monthly requests for each workload.</small>
        </div>}
        <p className="privacy-note">
          Only confirmed or manually entered workloads are saved in this browser.
        </p>
      </fieldset>
      {!reviewing && (ready.length > 0 && ready.length === reports.length
        ? <><Summary reports={ready} /><Share key={JSON.stringify(workloads)} workloads={workloads} saved={ready.reduce((s,r)=>s+r.savings,0)} /></>
        : <p role="status">Complete each workload to see combined savings.</p>)}
    </main>
  );
}

export default App;
