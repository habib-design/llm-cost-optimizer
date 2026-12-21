# How Meterline calculates and shares an estimate

A developer can price a workload entirely in the browser. Describing it in English, publishing a snapshot and requesting an email are separate choices. Each crosses a different data boundary.

```mermaid
flowchart TD
  A[React form] -->|Optional description| B[Vercel intake function]
  B -->|Reserve one call| C[(Supabase Postgres)]
  B -->|If allowed| D[Groq structured extraction]
  D --> B
  B -->|Validate suggested fields| E[Editable review]
  E -->|Confirm| A
  A --> F[TypeScript pricing and optimization]
  F --> G[Local savings dashboard]
  G -->|Share or email| H[Report function recalculates totals]
  H -->|Atomic save| C
  H -->|Optional email with link| I[Brevo]
  J[Reader or link crawler] --> K[Public HTML or PNG]
  K -->|Read one snapshot by UUID| C
```

## From description to monthly cost

1. The manual form accepts several workloads. React state keeps edits responsive. Confirmed or manually entered values persist in localStorage. The user can skip AI entirely.
2. For assisted entry, `api/intake.ts` sends only the description and extraction instructions to Groq after a database reservation. The model returns structured data for up to five workloads. The server validates the result and the browser parses it again. Missing information is flagged for review. Cancelling restores the previous entries. A failed request leaves manual entry available.
3. `costEngine.ts` multiplies monthly requests by input and output tokens separately, applies each per-million rate, then sums the two charges. `recommend.ts` checks the task-specific quality floor using [the tier matrix](MODEL_TIERS.md). It also weights DeepSeek prices by peak share. These tiers are estimates to validate with real tasks.
4. `optimize.ts` compares staying, switching and routing 30% of traffic. It prices eligible delayed requests separately, compares caching with ordinary billing and applies the assumed 20% commitment discount only to remaining eligible usage. A switch and a routing pilot cannot both earn credit for the same requests.
5. The dashboard sums workload costs and multiplies monthly savings by 12. In the [sample report](https://llm-cost-optimizer-steel.vercel.app/reports/357f5611-0400-4546-a6c4-0e0da77169d4), the $1,416 model change, $2.40 batch saving and $3.84 commitment saving add to $1,422.24 per month. Only $3.84 comes from the commitment.

## Storage and delivery

The report endpoint accepts up to 20 workloads within 24,000 bytes of serialized JSON. It recomputes the plan with the same TypeScript engine, selecting only validated fields for the snapshot. Supabase saves the snapshot and optional private lead in one transaction. Browser database roles have no direct access to either table. Server credentials stay in Vercel.

A random UUID identifies a snapshot. Anyone with its URL can see the model names, volumes and estimates. A noindex tag discourages search indexing but does not prevent forwarding. Public HTML includes social metadata and points to a generated 1200 × 630 PNG. Neither view needs JavaScript. Contact fields and the original description are excluded. Saved reports and leads persist until operator deletion.

Brevo receives the recipient and report message after the database commit. If sending fails, the link remains usable. Provider acceptance and inbox receipt are separate outcomes. Follow-up checkboxes record interest for manual follow-up.

## Why this stack

Vite builds a static React app so calculations need no network round trip. Sharing the TypeScript engine avoids two implementations of the same billing rules. Runtime validation is still necessary for external JSON. Vercel functions isolate credentials while keeping deployment tied to Git. Postgres transactions and locks coordinate quotas across function instances. Groq handles language extraction and Brevo handles email delivery. Those services add network dependencies, so each has a fallback.

## Spend and latency limits

The [intake configuration](PROMPTS.md) caps descriptions at 1,500 characters, output at 2,048 tokens and attempts at 10 per hashed IP and 160 globally each UTC day. The database check times out after 3 seconds, Groq after 12 and the client after 18. No automatic retries occur. At the documented rates, the conservative estimate is 160 × (131,072 × $0.17 + 2,048 × $0.36) / 1,000,000 ≈ $3.68 per day. This depends on unchanged rates and a dedicated key. A failed reservation blocks the provider call.

[Report quotas](supabase/reports.sql) allow 20 public links per IP and 500 globally per UTC day. Email requests have separate limits of 5 per IP, 3 per recipient and 80 globally. Report storage has a 5-second timeout and email has an 8-second timeout.

## At 10,000 reports a day

First distinguish locally calculated estimates from saved reports. The current quotas reject 10,000 daily saves. Load-test burst traffic, then replace the single shared write lock with atomic per-bucket counters acquired in a consistent order. Preserve a separate global AI budget. Keep manual entry available when AI capacity runs out.

Queue mail using a transactional outbox with idempotency keys, bounded retries and delivery webhooks. Cache immutable report pages and cards at the edge with invalidation on deletion. Move old-counter cleanup to a scheduled job. Set retention periods before expanding storage. Monitor save failures, quota rejections, queue delay, provider spend and p95 response times before raising report limits.
