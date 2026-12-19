# Build Log

## Day 1 — 2026-12-15

**Hours worked:** 1.5 (approximately)

**Shipped today:** Reviewed the assignment requirements and started setting up the React and TypeScript project using Vite. Explored StackBlitz as an alternative development environment after encountering local installation issues.

**Learned:** Understood the product's purpose, how LLM API pricing works, and why separating pricing data from calculation logic would be useful.

**Stuck on:** Encountered an npm ETARGET error involving a Babel dependency during project initialization.

**Tomorrow:** Resolve the development environment issues and establish a working project locally.


## Day 2 — 2026-12-16

**Hours worked:** 2.5 (approximately)

**Shipped today:** Established a working local development environment in VS Code, initialized Git, pushed the project to GitHub, and created the initial AI model catalogue using TypeScript.

**Learned:** Learned how TypeScript types define the structure of model pricing records and how Vite creates a production build.

**Stuck on:** Faced PowerShell execution policy restrictions and dependency installation issues. Used npm.cmd to run npm commands successfully.

**Tomorrow:** Expand the model catalogue, check the workload form functionality, and begin implementing the cost calculation engine.


## Day 3 — 2026-12-17

**Hours worked:** 2.5 (approximately)

**Shipped today:** Expanded the model catalogue across six provider families. Verified multiple workload entries, form persistence across reloads, and provider-dependent model selection. Implemented the monthly cost calculation function and configured Vitest. Successfully passed the first automated cost-engine test.

**Learned:** Understood how monthly requests and average token usage translate into monthly API costs. Learned how describe(), it(), and expect() work in Vitest.

**Stuck on:** Vitest initially reported that no test suite was found because the calculation was checked using console statements and a manual conditional. Converted it into a proper automated test using Vitest assertions.

**Tomorrow:** Expand automated test coverage, verify official model pricing, and implement optimization strategies.

## Day 4 — 2026-12-18

**Hours worked:** [Enter your actual approximate hours before committing]
**Shipped today:** Added input-only and output-only tests, checked model pricing, connected the model selector and implemented a savings dashboard. All 18 optimization and pricing tests passed locally. A separate AI-assisted draft adds intake review, schema checks and CI. Live integration is still pending.
**Learned:** A full model switch and partial routing are alternative plans. Adding their savings together would overstate the result.
**Stuck on:** A nested Vitest test was missed. Separating the tests fixed discovery. Vite also detected an existing server on port 5173 when I tried to start another one.
**Tomorrow:** Verify AI intake with a live provider and database limits, then work on saving reports, email and sharing.
