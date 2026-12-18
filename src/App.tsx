import { useEffect, useState } from 'react';
import './App.css';
import { models } from './data/models';
import { recommend, resolveModel } from './lib/recommend';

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

function Comparison({ workload }: { workload: Workload }) {
  const result = recommend(workload);
  if ('error' in result) return <p role="status">{result.error}</p>;
  const { currentCost, replacement, savings, options } = result;
  return (
    <section className="comparison" aria-label="Model comparison">
      <span className="step-label">MONTHLY TEXT COST · 18 DEC 2026</span>
      <h4 aria-live="polite">
        {usd.format(currentCost)} today. {replacement
          ? `Try ${replacement.model.provider} / ${replacement.model.name} to save ${usd.format(savings)} per month.`
          : 'No cheaper model meets the selected quality requirement.'}
      </h4>
      <ol>
        {options.map(({ model, cost, tier }) => (
          <li key={model.id}>
            <a href={model.pricingSource} target="_blank" rel="noreferrer">{model.provider} / {model.name}</a>
            {' · '}{['', 'Basic', 'Standard', 'Frontier'][tier]} · {usd.format(cost)}
          </li>
        ))}
      </ol>
      <small>Ranked by cost for this task at your selected quality or higher. Lower tiers may struggle with harder examples. Test quality on your own data before switching. Prices exclude caching, batch and routing discounts. Gemini 3.8 Flash uses introductory pricing through Dec 31.</small>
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

  useEffect(() => {
    localStorage.setItem('llm-workloads', JSON.stringify(workloads));
  }, [workloads]);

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

      <section className="workload-section">
        <div className="section-heading">
          <div>
            <span className="step-label">STEP 01</span>
            <h2>Your workloads</h2>
            <p>Tell us how your application currently uses LLMs.</p>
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

            <div className="form-grid">
              <label>
                Provider
                <select
                  value={workload.provider}
                  onChange={(e) =>
                    updateWorkload(workload.id, 'provider', e.target.value)
                  }
                >
                  {!providers.includes(workload.provider) && <option value={workload.provider}>{workload.provider} (unlisted)</option>}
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
              </label>
              <label>
                DeepSeek peak traffic (%) for comparison
                <input type="number" min="0" max="100" value={workload.peakShare ?? 100}
                  onChange={e => updateWorkload(workload.id, 'peakShare', Number(e.target.value))} />
                <small>Defaults to peak pricing. Use 0 for off-peak only.</small>
              </label>
            </div>
            <Comparison workload={workload} />
          </article>
        ))}

        <button className="add-button" onClick={addWorkload} type="button">
          + Add another workload
        </button>

        <p className="privacy-note">
          Your workload information is saved in this browser.
        </p>
      </section>
    </main>
  );
}

export default App;
