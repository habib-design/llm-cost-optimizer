import { useState } from 'react';
import { bands } from './lib/report';
import type { Usage } from './lib/optimize';

export function Share({ workloads, saved }: { workloads: Usage[]; saved: number }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [url, setUrl] = useState('');
  async function publish(form?: HTMLFormElement) {
    setBusy(true);
    setMessage('');
    try {
      const contact = form ? Object.fromEntries(new FormData(form)) : undefined;
      const response = await fetch('/api/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ workloads, contact }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok) {
        setMessage(result.error || 'Unable to save this report.');
        return;
      }
      setUrl(result.url);
      setMessage(
        !form
          ? 'Public link created.'
          : result.accepted
            ? 'Email accepted for delivery. Check your inbox.'
            : 'Report saved. Email delivery could not be confirmed. Copy the link below.',
      );
    } catch {
      setMessage('Could not confirm your request. Check your connection or try again later.');
    } finally {
      setBusy(false);
    }
  }
  const interest = saved > 1000 ? 'call' : saved < 50 ? 'alerts' : null;
  return (
    <section className="results sharing" aria-labelledby="share-heading">
      <span className="step-label">STEP 03 · OPTIONAL</span>
      <h2 id="share-heading">Share your estimate</h2>
      <p>
        Anyone with the link can see your models, usage and savings. Your description and contact
        details stay out of the report.
      </p>
      <button className="add-button" disabled={busy} onClick={() => publish()} type="button">
        Create public link
      </button>
      <details>
        <summary>
          {interest === 'call'
            ? 'Email my report or request a Meterline call'
            : interest === 'alerts'
              ? 'Email my report or sign up for price drops'
              : 'Email my report'}
        </summary>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void publish(e.currentTarget);
          }}
        >
          <div className="form-grid">
            <label>
              Email
              <input name="email" autoComplete="email" type="email" required maxLength={254} />
            </label>
            <label>
              Company (optional)
              <input name="company" autoComplete="organization" maxLength={100} />
            </label>
            <label>
              Role (optional)
              <input name="role" maxLength={80} />
            </label>
            <label>
              Monthly AI spend (optional)
              <select name="band">
                <option value="">Prefer not to say</option>
                {bands.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </label>
          </div>
          {interest && (
            <label className="interest">
              <input type="checkbox" name="interest" value={interest} />{' '}
              {interest === 'call'
                ? 'Contact me to arrange a Meterline call'
                : 'Notify me about price drops'}
            </label>
          )}
          <p>
            We store your contact details privately and send you a public report link. Follow-up is
            optional.
          </p>
          <button className="add-button" disabled={busy}>
            Email my report
          </button>
        </form>
      </details>
      <p role="status">{busy ? 'Saving your estimate…' : message}</p>
      {url && (
        <div>
          <a href={url} target="_blank" rel="noreferrer">
            {url}
          </a>{' '}
          <button
            type="button"
            className="add-button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(url);
                setMessage('Link copied.');
              } catch {
                setMessage('Select the link and copy it manually.');
              }
            }}
          >
            Copy link
          </button>
        </div>
      )}
    </section>
  );
}
