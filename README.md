# Meterline · LLM Cost Optimizer

[Open the app](https://llm-cost-optimizer-steel.vercel.app/) · [Watch the demo](public/demo/meterline.mp4) · [Explore a saved report](https://llm-cost-optimizer-steel.vercel.app/reports/357f5611-0400-4546-a6c4-0e0da77169d4) · [Check CI](https://github.com/habib-design/llm-cost-optimizer/actions/workflows/ci.yml)

Which change would cut your AI bill the most? Meterline helps engineering teams compare the cost of switching models, routing some requests to a cheaper model, batching work and caching repeated input. Enter your usage to see a monthly estimate and how much each change contributes.

![Savings estimate for 40,000 support chats, with monthly costs and a breakdown by source](public/demo/savings.png)

## Try it with 40,000 support chats

Start with the example below or enter the numbers manually. If you use AI to fill in the form, check the extracted values before accepting them. Leave out customer messages, credentials and other sensitive details.

![Meterline's optional text box filled with a sample support workload](public/demo/intake.png)

Choose **OpenAI / GPT-6.3 Astra** and **Good enough is fine**. Set the repeated input prefix to **30%** and batch eligibility to **20%**. With the [catalogue prices](PRICING_SOURCES.md) used in this example, the calculation is easy to check.

| Monthly usage | Tokens | Price per million | Cost |
| --- | ---: | ---: | ---: |
| 40,000 requests × 2,000 input tokens | 80 million | $8 | $640 |
| 40,000 requests × 500 output tokens | 20 million | $40 | $800 |
| **Current monthly bill** | | | **$1,440** |

Open **Compare models and routing** to see which options meet the selected quality threshold. For a support team, a useful first experiment is to run the cheaper model on a sample of resolved tickets and compare its answers with the accepted replies.

![Three model options and a 30% routing alternative for the same workload](public/demo/comparison.png)

In this example, switching to Mistral Small 4 accounts for **$1,416** of the estimated monthly savings. Batching saves another **$2.40**. The assumed 20% commitment discount saves **$3.84** on the remaining eligible cost. That brings the estimate to **$17.76 per month**. Without the commitment, it would be **$21.60**.

These figures estimate text API charges. A fixed monthly Copilot or Claude subscription follows a different billing model. Check current provider rates and test quality and response time before switching.

**Sharing a report** creates a snapshot that anyone with its link can read. It includes model choices, usage and savings. Email delivery is optional, and the public report excludes contact details.

## Quick start

Use Node.js 24 and npm, matching CI. From a terminal run the following commands.

```sh
git clone https://github.com/habib-design/llm-cost-optimizer.git
cd llm-cost-optimizer
npm ci
npm run dev
```

Open the local address printed by Vite. On Windows PowerShell use `npm.cmd` if script execution is restricted. Manual calculations run without credentials. The plain Vite server only serves the frontend. Use the deployed site to test the server functions with Vercel’s client IP header.

```sh
npm run test
npm run lint
npm run build
```

See [test cases and live checks](TESTS.md). The [MP4](public/demo/meterline.mp4) and screenshots were captured from the production build with sample data.

## Deploy the full application

1. In a new Supabase project, run [intake.sql](supabase/intake.sql) followed by [reports.sql](supabase/reports.sql) in the SQL Editor. Both endpoints use the same usage table.
2. Create a dedicated Groq API key and verify a transactional sender in Brevo. Configure the server variables below in the Vercel project before deployment. Keep local copies in ignored `.env.local`. Never commit credentials or prefix them with `VITE_`.
3. Import the repository in Vercel using the Vite preset at the repository root. Use `npm run build` with output directory `dist`. Deploy the root API functions and [report routes](vercel.json) with the frontend.
4. For a different domain, update the report origin in [the handler](api/report.ts), the [test expectation](tests/report.test.ts) and the links above. Redeploy after changing environment variables.
5. Review one extracted workload, confirm it and create a public link. Open the link in a private window. Append `/card.png` to check the preview. Request an email to your own address and verify inbox receipt separately.

| Server variable | Purpose |
| --- | --- |
| `GROQ_API_KEY` | Structured workload extraction |
| `SUPABASE_URL` | Project URL without a trailing slash |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only service role JWT for database functions |
| `INTAKE_SALT` | Private random string for hashing rate-limit identifiers |
| `BREVO_API_KEY` | API key with transactional email sending permission |
| `REPORT_FROM` | Verified sender email address |

## Decisions

1. **Keep arithmetic in TypeScript.** AI can extract editable fields, but a pricing function makes each charge reproducible. The trade-off is maintaining a [model catalogue](src/data/models.ts) as rates change.
2. **Filter by task before ranking by price.** The [quality matrix](MODEL_TIERS.md) can exclude a cheaper model. Its ratings require judgment and cannot guarantee accuracy for a particular team.
3. **Compare mutually exclusive plans.** A routing pilot and a full switch compete for the same traffic. Pricing the alternatives separately takes more work but avoids claiming both savings.
4. **Calculate before asking for contact details.** Local storage supports a quick return visit without signup. Users cannot sync drafts across browsers, and clearing browser data removes them.
5. **Save snapshots for sharing.** Recalculating on the server prevents submitted totals from determining the report. Readers see the original estimate after prices change, so they need a fresh report for current rates.

## Where to look in the code

| Question | Start here |
| --- | --- |
| How is the monthly bill calculated? | [Cost engine](src/lib/costEngine.ts) |
| Which models qualify for a task? | [Recommendation logic](src/lib/recommend.ts) and [tier definitions](MODEL_TIERS.md) |
| How are overlapping discounts handled? | [Optimization logic](src/lib/optimize.ts) |
| How does a description become editable fields? | [Prompts](PROMPTS.md) and [intake validation](src/lib/intake.ts) |
| How is a shareable report created? | [Report handler](api/report.ts) and [public view](server/view.ts) |

[Build log](BUILD_LOG.md) · [Retrospective](RETRO.md) · [Automated checks](.github/workflows/ci.yml)
